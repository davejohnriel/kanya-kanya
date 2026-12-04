"""Build the data payload for 07_hotel_bookings_report.html.

Runs the same cleaning and modelling as 05_hotel_bookings_DS.ipynb, then writes
  build/web_payload.json   - aggregates, cutoff curves, confusion matrices, vocab
  build/web_model.json     - gzip+base64 of 60 trees from the notebook's random forest
Everything the page shows is recomputed here from the CSVs; nothing is typed in.
"""
import json
import gzip
import base64
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score, precision_score, recall_score, confusion_matrix

ROOT = Path(__file__).resolve().parent.parent
PROJ = ROOT / "Kanya-Kanya_Integrated_Final_Project" / "Data_Science"
SEED = 42
MONTHS = ["January", "February", "March", "April", "May", "June", "July",
          "August", "September", "October", "November", "December"]
NUMERIC = ["lead_time", "adr", "adults", "children", "babies",
           "stays_in_weekend_nights", "stays_in_week_nights",
           "previous_cancellations", "booking_changes",
           "total_of_special_requests", "required_car_parking_spaces"]
CATEGORICAL = ["hotel", "meal", "market_segment", "distribution_channel",
               "deposit_type", "customer_type", "arrival_date_month", "country"]
FEATURES = NUMERIC + CATEGORICAL
BANDS = [(0, 7), (8, 30), (31, 90), (91, 180), (181, 365), (366, 10 ** 6)]


def band_of(lead):
    for lo, hi in BANDS:
        if lo <= lead <= hi:
            return f"{lo}-{hi}" if hi < 10 ** 6 else f"{lo}+"
    return "366+"


# ---------------------------------------------------------------- cleaning
raw = pd.read_csv(PROJ / "01_hotel_bookings.csv", na_values=["NULL"])
raw_rows = len(raw)
dupes = int(raw.duplicated().sum())
df = raw.drop_duplicates().copy()
after_dedupe = len(df)
neg_adr = int((df["adr"] < 0).sum())
zero_guests = int(((df["adults"] + df["children"] + df["babies"]) == 0).sum())

df["company"] = df["company"].apply(lambda v: "Not applicable" if pd.isna(v) else str(int(v)))
df["agent"] = df["agent"].apply(lambda v: "No agent" if pd.isna(v) else str(int(v)))
df["country"] = df["country"].fillna("Unknown")
df["children"] = df["children"].fillna(0)
df = df[(df["adr"] >= 0) & ((df["adults"] + df["children"] + df["babies"]) > 0)].copy()
clean_rows = len(df)
cancelled = int(df["is_canceled"].sum())

# ---------------------------------------------------------------- splits
train_df = df[df["arrival_date_year"] < 2017].copy()
test_df = df[df["arrival_date_year"] == 2017].copy()
adr_cap = float(train_df["adr"].quantile(0.99))
train_df["adr"] = train_df["adr"].clip(upper=adr_cap)
test_df["adr"] = test_df["adr"].clip(upper=adr_cap)
top_countries = list(train_df["country"].value_counts().head(10).index)
train_df["country"] = train_df["country"].where(train_df["country"].isin(top_countries), "Other")
test_df["country"] = test_df["country"].where(test_df["country"].isin(top_countries), "Other")

X_train, y_train = train_df[FEATURES], train_df["is_canceled"]
X_test, y_test = test_df[FEATURES], test_df["is_canceled"]


def make_pipeline(model, scale_numeric):
    numeric_step = Pipeline([("scale", StandardScaler())]) if scale_numeric else "passthrough"
    preprocess = ColumnTransformer([
        ("num", numeric_step, NUMERIC),
        ("cat", OneHotEncoder(handle_unknown="ignore"), CATEGORICAL),
    ])
    return Pipeline([("preprocess", preprocess), ("model", model)])


models = {
    "Logistic regression": make_pipeline(
        LogisticRegression(max_iter=1000, random_state=SEED), scale_numeric=True),
    "Decision tree": make_pipeline(
        DecisionTreeClassifier(max_depth=8, random_state=SEED), scale_numeric=False),
    "Random forest": make_pipeline(
        RandomForestClassifier(n_estimators=200, random_state=SEED, n_jobs=-1), scale_numeric=False),
}


def best_cutoff(y_true, prob):
    grid = np.arange(0.05, 0.95, 0.01)
    scores = [f1_score(y_true, prob >= t) for t in grid]
    return float(grid[int(np.argmax(scores))])


grid = np.round(np.arange(0.05, 0.951, 0.01), 2)
model_rows = []
for name, pipe in models.items():
    pipe.fit(X_train, y_train)
    cutoff = best_cutoff(y_train, pipe.predict_proba(X_train)[:, 1])
    prob = pipe.predict_proba(X_test)[:, 1]
    pred = (prob >= cutoff).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_test, pred).ravel()
    curve = []
    for t in grid:
        p = (prob >= t).astype(int)
        curve.append([
            round(float(t), 2),
            round(float(precision_score(y_test, p, zero_division=0)), 4),
            round(float(recall_score(y_test, p, zero_division=0)), 4),
            round(float(f1_score(y_test, p, zero_division=0)), 4),
        ])
    model_rows.append({
        "name": name,
        "cutoff": round(cutoff, 2),
        "f1": round(float(f1_score(y_test, pred)), 3),
        "precision": round(float(precision_score(y_test, pred)), 3),
        "recall": round(float(recall_score(y_test, pred)), 3),
        "accuracy": round(float((pred == y_test.values).mean()), 3),
        "cm": {"tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp)},
        "curve": curve,
    })
model_rows.sort(key=lambda r: -r["f1"])

# ---------------------------------------------------------------- EDA
monthly = []
for m in MONTHS:
    sub = df[df["arrival_date_month"] == m]
    monthly.append({"month": m, "n": int(len(sub)), "rate": round(float(sub["is_canceled"].mean()), 4)})

lead_bands = []
for lo, hi in BANDS:
    sub = df[(df["lead_time"] >= lo) & (df["lead_time"] <= hi)]
    label = f"{lo}–{hi}" if hi < 10 ** 6 else f"{lo}+"
    lead_bands.append({"label": label, "n": int(len(sub)), "rate": round(float(sub["is_canceled"].mean()), 4)})

segments = [{"label": k, "n": int(v["n"]), "rate": round(float(v["rate"]), 4)}
            for k, v in (df.groupby("market_segment")["is_canceled"].agg(n="size", rate="mean")
                         .sort_values("n", ascending=False).head(8).iterrows())]

hotels = [{"label": k, "n": int(v["n"]), "rate": round(float(v["rate"]), 4)}
          for k, v in df.groupby("hotel")["is_canceled"].agg(n="size", rate="mean").iterrows()]

corr_cols = ["lead_time", "required_car_parking_spaces", "adr", "total_of_special_requests",
             "booking_changes", "is_repeated_guest", "previous_cancellations", "days_in_waiting_list"]
corr = df[NUMERIC + ["is_repeated_guest", "days_in_waiting_list", "is_canceled"]].corr()["is_canceled"]
correlations = [{"label": c.replace("_", " "), "value": round(float(corr[c]), 3)} for c in corr_cols]

deposits = [{"label": k, "n": int(v["n"]), "rate": round(float(v["rate"]), 4)}
            for k, v in df.groupby("deposit_type")["is_canceled"].agg(n="size", rate="mean").iterrows()]
requests = []
for lo, hi, label in [(0, 0, "0 requests"), (1, 1, "1 request"), (2, 99, "2+ requests")]:
    sub = df[(df["total_of_special_requests"] >= lo) & (df["total_of_special_requests"] <= hi)]
    requests.append({"label": label, "n": int(len(sub)), "rate": round(float(sub["is_canceled"].mean()), 4)})

# ---------------------------------------------------------------- lookup for the calculator
banded = df["lead_time"].apply(band_of)
sr = df["total_of_special_requests"].map(lambda v: "0" if v == 0 else "1" if v == 1 else "2+")
lookup = {}
wide = df.assign(band=banded, sr=sr)
# progressively coarser groups so the calculator always has something to compare against
for cols in (["hotel", "band", "deposit_type", "market_segment", "adults", "sr"],
             ["hotel", "band", "deposit_type", "market_segment", "adults"],
             ["hotel", "band", "deposit_type", "market_segment"],
             ["hotel", "band", "deposit_type"]):
    for key, series in wide.groupby(cols, observed=True)["is_canceled"]:
        parts = [str(p) for p in (key if isinstance(key, tuple) else (key,))]
        parts += ["*"] * (6 - len(parts))
        lookup["|".join(parts)] = {"n": int(series.size), "rate": round(float(series.mean()), 5)}

# ---------------------------------------------------------------- forest export (60 of 200)
rf = models["Random forest"].named_steps["model"]
trees = rf.estimators_[:60]


def pack(tree):
    t = tree.tree_
    return {
        "f": np.asarray(t.feature, dtype=np.int8),
        "t": np.asarray(t.threshold, dtype=np.float32),
        "l": np.asarray(t.children_left, dtype=np.uint16),
        "r": np.asarray(t.children_right, dtype=np.uint16),
        "v": np.asarray(t.value[:, 0, 1] / np.maximum(t.value.sum(axis=(1, 2)), 1), dtype=np.float32),
    }


packed = {}
for field in ("f", "t", "l", "r", "v"):
    blob = b"".join(pack(e)[field].tobytes() for e in trees)
    packed[field] = base64.b64encode(gzip.compress(blob, 9)).decode("ascii")
offsets = [0]
for e in trees:
    offsets.append(offsets[-1] + e.tree_.node_count)

# ---------------------------------------------------------------- vocab for the browser
pre = models["Random forest"].named_steps["preprocess"]
categories = {c: list(map(str, cats)) for c, cats in zip(CATEGORICAL, pre.named_transformers_["cat"].categories_)}
defaults = {c: (round(float(X_train[c].median()), 2) if c in NUMERIC else str(X_train[c].mode()[0]))
            for c in FEATURES}

selftest = []
profiles = [
    {"hotel": "City Hotel", "lead_time": 10, "adr": 100.0, "adults": 2,
     "deposit_type": "No Deposit", "market_segment": "Online TA"},
    {"hotel": "City Hotel", "lead_time": 300, "adr": 100.0, "adults": 2,
     "deposit_type": "No Deposit", "market_segment": "Online TA"},
    {"hotel": "Resort Hotel", "lead_time": 120, "adr": 180.0, "adults": 2,
     "deposit_type": "Non Refund", "market_segment": "Offline TA/TO"},
    {"hotel": "Resort Hotel", "lead_time": 5, "adr": 90.0, "adults": 1,
     "deposit_type": "No Deposit", "market_segment": "Direct"},
    {"hotel": "City Hotel", "lead_time": 200, "adr": 60.0, "adults": 4,
     "deposit_type": "Refundable", "market_segment": "Groups"},
]
base = X_train.iloc[[0]].copy()
for c in NUMERIC:
    base[c] = X_train[c].median()
for c in CATEGORICAL:
    base[c] = X_train[c].mode()[0]
for prof in profiles:
    row = base.copy()
    for k, v in prof.items():
        row[k] = v
    full = float(models["Random forest"].predict_proba(row)[0, 1])
    sub = float(np.mean([e.predict_proba(pre.transform(row))[0, 1] for e in trees]))
    selftest.append({"profile": prof, "expected": round(full, 4), "expected60": round(sub, 4)})

nights = df["stays_in_weekend_nights"] + df["stays_in_week_nights"]
room_value = df["adr"] * nights
revenue = float(room_value[df["is_canceled"] == 0].sum())
revenue_lost = float(room_value[df["is_canceled"] == 1].sum())

payload = {
    "meta": {
        "raw": raw_rows, "afterDedupe": after_dedupe, "dupes": dupes,
        "negAdr": neg_adr, "zeroGuests": zero_guests,
        "clean": clean_rows, "cancelled": cancelled,
        "rate": round(cancelled / clean_rows, 4),
        "train": int(len(train_df)), "test": int(len(test_df)),
        "trainRate": round(float(y_train.mean()), 4), "testRate": round(float(y_test.mean()), 4),
        "adrCap": round(adr_cap, 2),
        "avgAdr": round(float(df["adr"].mean()), 2),
        "avgLead": round(float(df["lead_time"].mean()), 1),
        "revenue": round(revenue, 2),
        "revenueLost": round(revenue_lost, 2),
        "topCountries": top_countries,
        "trees": len(trees), "treesTotal": len(rf.estimators_),
        "nodes": int(offsets[-1]),
        "features": int(len(pre.get_feature_names_out())),
    },
    "monthly": monthly, "leadBands": lead_bands, "segments": segments,
    "hotels": hotels, "correlations": correlations, "deposits": deposits,
    "requests": requests, "models": model_rows, "lookup": lookup,
    "vocab": {"numeric": NUMERIC, "categorical": CATEGORICAL,
              "categories": categories, "defaults": defaults},
    "bands": [{"lo": lo, "hi": min(hi, 3650), "label": band_of(lo)} for lo, hi in BANDS],
    "selftest": selftest,
    "offsets": offsets,
}

build = ROOT / "build"
(build / "web_payload.json").write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")
(build / "web_model.json").write_text(json.dumps({"offsets": offsets, **packed}), encoding="utf-8")

size = (build / "web_model.json").stat().st_size / 1024 / 1024
print(f"payload ok: {clean_rows} rows, {len(model_rows)} models, {len(trees)} trees, {offsets[-1]} nodes")
print(f"model blob: {size:.2f} MB (json incl. base64)")
for row in model_rows:
    print(f"  {row['name']:<20} cut {row['cutoff']:.2f}  F1 {row['f1']:.3f}  P {row['precision']:.3f}  R {row['recall']:.3f}  acc {row['accuracy']:.3f}")
print("selftest:", json.dumps(selftest[:2]))
