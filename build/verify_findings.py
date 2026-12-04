#!/usr/bin/env python3
"""Verify the Kanya-Kanya project's headline findings against the data files.

Run:  python build/verify_findings.py   (standard library only)
Exit code 0 when every check passes, 1 when any fails.

Recomputes each number quoted in the reports, the handoff and the decks from
01_hotel_bookings.csv / 02_hotel_bookings_cleaned.csv, then checks the written files
quote those same numbers. Nothing here is inferred from a previous run.
"""

from __future__ import annotations

import csv
import hashlib
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path
from statistics import mean, median, pstdev

ROOT = Path(__file__).resolve().parent.parent
PROJECT = ROOT / "Kanya-Kanya_Integrated_Final_Project"
BA = PROJECT / "Business_Analytics"
DS = PROJECT / "Data_Science"
DEFENSE = PROJECT / "Defense"

passed = failed = skipped = 0
failures: list[str] = []


def ok(label, detail=""):
    global passed
    passed += 1
    print(f"PASS  {label}" + (f"  [{detail}]" if detail else ""))


def bad(label, detail=""):
    global failed
    failed += 1
    failures.append(label)
    print(f"FAIL  {label}" + (f"  [{detail}]" if detail else ""))


def skip(label, detail=""):
    global skipped
    skipped += 1
    print(f"SKIP  {label}" + (f"  [{detail}]" if detail else ""))


def eq(label, expected, actual):
    if expected == actual:
        ok(label, f"{actual!r}")
    else:
        bad(label, f"expected {expected!r}, got {actual!r}")


def near(label, expected, actual, tol):
    if abs(expected - actual) <= tol:
        ok(label, f"{actual:.4f}")
    else:
        bad(label, f"expected {expected:g}, got {actual:.4f}")


# --------------------------------------------------------------------------
# helpers


def load(path):
    with path.open(newline="", encoding="utf-8-sig") as fh:
        reader = csv.DictReader(fh)
        rows = list(reader)
    return rows, reader.fieldnames or []


def as_float(row, key):
    value = row.get(key, "")
    if value in ("", None, "NA", "nan"):
        return 0.0
    try:
        return float(value)
    except ValueError:
        return 0.0


def as_int(row, key):
    value = row.get(key, "")
    return int(float(value)) if value not in ("", None) else 0


def cancel_rate(rows):
    if not rows:
        return float("nan")
    return 100.0 * sum(1 for r in rows if as_int(r, "is_canceled") == 1) / len(rows)


def pct(values, q):
    ordered = sorted(values)
    rank = (len(ordered) - 1) * q
    lo = int(rank)
    hi = min(lo + 1, len(ordered) - 1)
    return ordered[lo] * (1 - (rank - lo)) + ordered[hi] * (rank - lo)


def comparable(rows, hotel, lead, deposit, segment, adults, requests=0):
    """Observed rate for comparable bookings, with the report's fallback keys."""
    def band_of(lead):
        for lo, hi in [(0, 7), (8, 30), (31, 90), (91, 180), (181, 365), (366, 10 ** 6)]:
            if lo <= lead <= hi:
                return f"{lo}-{hi}" if hi < 10 ** 6 else f"{lo}+"

    def request_label(value):
        return "0" if value == 0 else "1" if value == 1 else "2+"

    target_band = band_of(lead)
    target_request = request_label(requests)
    tests = [
        lambda r: (r["hotel"] == hotel and band_of(as_float(r, "lead_time")) == target_band
                   and r["deposit_type"] == deposit and r["market_segment"] == segment
                   and as_int(r, "adults") == adults
                   and request_label(as_int(r, "total_of_special_requests")) == target_request),
        lambda r: (r["hotel"] == hotel and band_of(as_float(r, "lead_time")) == target_band
                   and r["deposit_type"] == deposit and r["market_segment"] == segment
                   and as_int(r, "adults") == adults),
        lambda r: (r["hotel"] == hotel and band_of(as_float(r, "lead_time")) == target_band
                   and r["deposit_type"] == deposit and r["market_segment"] == segment),
        lambda r: (r["hotel"] == hotel and band_of(as_float(r, "lead_time")) == target_band
                   and r["deposit_type"] == deposit),
    ]
    for test in tests:
        sub = [r for r in rows if test(r)]
        if len(sub) >= 40:
            return len(sub), sum(1 for r in sub if as_int(r, "is_canceled")) / len(sub)
    return None


def corr(xs, ys):
    mx, my = mean(xs), mean(ys)
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = (sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys)) ** 0.5
    return num / den if den else float("nan")


def md5(path):
    return hashlib.md5(path.read_bytes()).hexdigest()


def slide_count(path):
    with zipfile.ZipFile(path) as z:
        xml = z.read("ppt/presentation.xml").decode("utf-8")
    return len(re.findall(r"<p:sldId\b", xml))


def workbook_tabs(path):
    with zipfile.ZipFile(path) as z:
        xml = z.read("xl/workbook.xml").decode("utf-8")
    return re.findall(r'<sheet[^>]*name="([^"]+)"', xml)


def pptx_text(path):
    parts = []
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            if name.startswith("ppt/slides/slide") and name.endswith(".xml"):
                parts.append(re.sub(r"<[^>]+>", " ", z.read(name).decode("utf-8")))
    return " ".join(parts)


def norm(text):
    text = text.replace("\u2212", "-").replace("\u2013", "-").replace("\u2014", "-")
    return re.sub(r"\s+", " ", text.replace(",", "")).lower()


def check_tokens(label, text, tokens):
    haystack = norm(text)
    missing = [t for t in tokens if norm(t) not in haystack]
    if missing:
        bad(f"{label} quotes the canonical values", f"missing: {', '.join(missing)}")
    else:
        ok(f"{label} quotes the canonical values", f"{len(tokens)} tokens")


# --------------------------------------------------------------------------
# 1. cleaned data


def check_cleaned():
    path = BA / "02_hotel_bookings_cleaned.csv"
    if not path.exists():
        bad("cleaned CSV exists", str(path))
        return None
    rows, fields = load(path)
    n = len(rows)
    eq("cleaned row count", 87229, n)
    eq("cleaned column count", 32, len(fields))

    cancelled = sum(1 for r in rows if as_int(r, "is_canceled") == 1)
    eq("cancelled bookings", 24009, cancelled)
    near("cleaned cancellation rate %", 27.5, 100.0 * cancelled / n, 0.05)

    adr = [as_float(r, "adr") for r in rows]
    lead = [as_float(r, "lead_time") for r in rows]
    nights = [as_float(r, "stays_in_week_nights") + as_float(r, "stays_in_weekend_nights") for r in rows]
    week = [as_float(r, "stays_in_week_nights") for r in rows]
    weekend = [as_float(r, "stays_in_weekend_nights") for r in rows]
    special = [as_float(r, "total_of_special_requests") for r in rows]
    changes = [as_float(r, "booking_changes") for r in rows]

    near("ADR mean", 106.52, mean(adr), 0.004)
    near("ADR median", 98.20, median(adr), 0.004)
    near("ADR SD", 54.89, pstdev(adr), 0.005)
    near("ADR 25th percentile", 72.25, pct(adr, 0.25), 0.005)
    near("ADR 75th percentile", 134.10, pct(adr, 0.75), 0.005)
    near("ADR max", 5400.0, max(adr), 0.001)
    near("ADR min", 0.0, min(adr), 0.001)

    near("lead time mean", 79.97, mean(lead), 0.004)
    near("lead time median", 49.0, median(lead), 0.001)
    near("lead time SD", 86.06, pstdev(lead), 0.005)
    near("lead time max", 737.0, max(lead), 0.001)

    near("stay length mean nights", 3.63, mean(nights), 0.004)
    near("stay length median nights", 3.0, median(nights), 0.001)
    near("week nights mean", 2.62, mean(week), 0.004)
    near("week nights median", 2.0, median(week), 0.001)
    near("week nights SD", 2.04, pstdev(week), 0.003)
    near("week nights max", 50.0, max(week), 0.001)
    near("weekend nights mean", 1.00, mean(weekend), 0.006)
    near("weekend nights SD", 1.03, pstdev(weekend), 0.003)
    near("weekend nights max", 19.0, max(weekend), 0.001)
    near("special requests mean", 0.70, mean(special), 0.004)
    near("special requests SD", 0.83, pstdev(special), 0.003)
    near("special requests max", 5.0, max(special), 0.001)
    near("booking changes mean", 0.27, mean(changes), 0.004)
    near("booking changes SD", 0.71, pstdev(changes), 0.003)
    near("booking changes max", 18.0, max(changes), 0.001)

    kept = sum(as_float(r, "adr") * nights[i]
               for i, r in enumerate(rows) if as_int(r, "is_canceled") == 0)
    lost = sum(as_float(r, "adr") * nights[i]
               for i, r in enumerate(rows) if as_int(r, "is_canceled") == 1)
    near("revenue from non-cancelled bookings", 22967612.0, kept, 1.0)
    near("lost revenue from cancelled bookings", 11484043.0, lost, 1.0)
    near("revenue in millions", 22.97, kept / 1e6, 0.005)

    by_hotel = {}
    for r in rows:
        by_hotel.setdefault(r["hotel"], []).append(r)
    city = by_hotel.get("City Hotel", [])
    resort = by_hotel.get("Resort Hotel", [])
    eq("City Hotel bookings", 53274, len(city))
    eq("Resort Hotel bookings", 33955, len(resort))
    near("City Hotel cancellation rate %", 30.1, cancel_rate(city), 0.05)
    near("Resort Hotel cancellation rate %", 23.5, cancel_rate(resort), 0.05)
    near("City Hotel share %", 61.07, 100.0 * len(city) / n, 0.03)

    by_month = {}
    for r in rows:
        by_month.setdefault(r["arrival_date_month"], []).append(r)
    month_rates = {m: cancel_rate(v) for m, v in by_month.items()}
    near("August cancellation rate %", 32.2, month_rates["August"], 0.05)
    near("July cancellation rate %", 31.8, month_rates["July"], 0.05)
    near("January cancellation rate %", 22.1, month_rates["January"], 0.05)
    near("November cancellation rate %", 21.2, month_rates["November"], 0.05)
    month_revenue = {
        m: sum(as_float(r, "adr") * (as_float(r, "stays_in_week_nights") + as_float(r, "stays_in_weekend_nights"))
               for r in v if as_int(r, "is_canceled") == 0)
        for m, v in by_month.items()
    }
    near("August revenue ~4.61M", 4610000.0, month_revenue["August"], 15000.0)

    by_year = {}
    for r in rows:
        by_year.setdefault(r["arrival_date_year"], []).append(r)
    near("2015 cancellation rate %", 20.3, cancel_rate(by_year["2015"]), 0.05)
    near("2016 cancellation rate %", 26.5, cancel_rate(by_year["2016"]), 0.05)
    near("2017 cancellation rate %", 31.9, cancel_rate(by_year["2017"]), 0.05)
    eq("2017 bookings", 31632, len(by_year["2017"]))

    by_segment = {}
    for r in rows:
        by_segment.setdefault(r["market_segment"], []).append(r)
    online = by_segment.get("Online TA", [])
    eq("Online TA bookings", 51553, len(online))
    near("Online TA share %", 59.1, 100.0 * len(online) / n, 0.05)
    near("Online TA cancellation rate %", 35.4, cancel_rate(online), 0.05)
    near("Corporate cancellation rate %", 12.1, cancel_rate(by_segment.get("Corporate", [])), 0.05)

    by_deposit = {}
    for r in rows:
        by_deposit.setdefault(r["deposit_type"], []).append(r)
    no_deposit = by_deposit.get("No Deposit", [])
    non_refund = by_deposit.get("Non Refund", [])
    eq("No Deposit bookings", 86084, len(no_deposit))
    near("No Deposit cancellation rate %", 26.7, cancel_rate(no_deposit), 0.05)
    eq("Non Refund bookings", 1038, len(non_refund))
    near("Non Refund cancellation rate %", 94.7, cancel_rate(non_refund), 0.05)

    by_customer = {}
    for r in rows:
        by_customer.setdefault(r["customer_type"], []).append(r)
    transient = by_customer.get("Transient", [])
    near("Transient share %", 82.0, 100.0 * len(transient) / n, 0.5)
    near("Transient cancellation rate %", 30.1, cancel_rate(transient), 0.05)
    near("Group cancellation rate %", 9.8, cancel_rate(by_customer.get("Group", [])), 0.05)

    lead_bands = [
        ("0-30 days", 0, 30, 16.4),
        ("31-90 days", 31, 90, 32.0),
        ("91-180 days", 91, 180, 35.0),
        ("181+ days", 181, None, 39.7),
    ]
    for label, lo, hi, expected in lead_bands:
        if hi is None:
            sub = [r for r in rows if as_float(r, "lead_time") >= lo]
        else:
            sub = [r for r in rows if lo <= as_float(r, "lead_time") <= hi]
        near(f"lead time {label} cancellation %", expected, cancel_rate(sub), 0.05)

    tight_bands = [
        ("0-7 days", 0, 7, 8.4),
        ("8-30 days", 8, 30, 25.4),
        ("31-90 days", 31, 90, 32.0),
        ("91-180 days", 91, 180, 35.0),
        ("181-365 days", 181, 365, 39.7),
        ("366+ days", 366, None, 40.8),
    ]
    for label, lo, hi, expected in tight_bands:
        if hi is None:
            sub = [r for r in rows if as_float(r, "lead_time") >= lo]
        else:
            sub = [r for r in rows if lo <= as_float(r, "lead_time") <= hi]
        near(f"lead band {label} cancellation %", expected, cancel_rate(sub), 0.05)

    adr_bands = [("<100", 0, 99.999, 22.4), ("100-149", 100, 149.999, 31.9), ("150+", 150, None, 35.0)]
    for label, lo, hi, expected in adr_bands:
        if hi is None:
            sub = [r for r in rows if as_float(r, "adr") >= lo]
        else:
            sub = [r for r in rows if lo <= as_float(r, "adr") <= hi]
        near(f"ADR band {label} cancellation %", expected, cancel_rate(sub), 0.05)

    repeat = [r for r in rows if as_int(r, "is_repeated_guest") == 1]
    first = [r for r in rows if as_int(r, "is_repeated_guest") == 0]
    near("repeat guest cancellation %", 7.7, cancel_rate(repeat), 0.05)
    near("first-time guest cancellation %", 28.3, cancel_rate(first), 0.05)

    none_req = [r for r in rows if as_int(r, "total_of_special_requests") == 0]
    one_req = [r for r in rows if as_int(r, "total_of_special_requests") == 1]
    two_req = [r for r in rows if as_int(r, "total_of_special_requests") >= 2]
    near("no special requests cancellation %", 33.3, cancel_rate(none_req), 0.05)
    near("one special request cancellation %", 22.4, cancel_rate(one_req), 0.05)
    near("two or more requests cancellation %", 20.4, cancel_rate(two_req), 0.05)
    eq("bookings with no special requests", 43788, len(none_req))
    near("share with no special requests %", 50.2, 100.0 * len(none_req) / n, 0.05)
    eq("bookings with two or more requests", 14465, len(two_req))

    for label, lead, expected in [("10-day", 10, 53.5), ("100-day", 100, 61.2), ("300-day", 300, 70.9)]:
        hit = comparable(rows, "City Hotel", lead, "No Deposit", "Online TA", 2)
        near(f"{label} City Hotel Online TA comparable rate %", expected, 100 * hit[1], 0.05)

    parking = [r for r in rows if as_float(r, "required_car_parking_spaces") > 0]
    eq("bookings requesting parking", 7306, len(parking))
    eq("cancellations among parking requests", 0, sum(1 for r in parking if as_int(r, "is_canceled") == 1))

    zero_adr = [r for r in rows if as_float(r, "adr") == 0.0]
    eq("cleaned rows with ADR = 0", 1643, len(zero_adr))

    target = [as_int(r, "is_canceled") for r in rows]
    for column, expected in [
        ("lead_time", 0.185),
        ("adr", 0.127),
        ("required_car_parking_spaces", -0.184),
        ("total_of_special_requests", -0.121),
        ("booking_changes", -0.093),
        ("is_repeated_guest", -0.089),
    ]:
        near(f"correlation is_canceled vs {column}", expected,
             corr([as_float(r, column) for r in rows], target), 0.001)

    countries = Counter(r["country"] for r in rows)
    eq("distinct countries", 178, len(countries))
    train_countries = Counter(r["country"] for r in rows
                              if r["arrival_date_year"] in ("2015", "2016"))
    eq("top 10 countries by training bookings",
       ["PRT", "GBR", "FRA", "ESP", "DEU", "ITA", "IRL", "NLD", "BEL", "BRA"],
       [c for c, _ in train_countries.most_common(10)])

    top_countries = {c for c, _ in train_countries.most_common(10)}
    train_rows = [r for r in rows if r["arrival_date_year"] in ("2015", "2016")]
    encoded = 11  # the 11 numeric features
    for column in ["hotel", "meal", "market_segment", "distribution_channel",
                   "deposit_type", "customer_type", "arrival_date_month", "country"]:
        if column == "country":
            values = {r["country"] if r["country"] in top_countries else "Other"
                      for r in train_rows}
        else:
            values = {r[column] for r in train_rows}
        encoded += len(values)
    eq("encoded features after one-hot", 61, encoded)

    train = [r for r in rows if r["arrival_date_year"] in ("2015", "2016")]
    test = [r for r in rows if r["arrival_date_year"] == "2017"]
    eq("training bookings (2015-2016)", 55597, len(train))
    near("training cancellation rate %", 25.0, cancel_rate(train), 0.05)
    eq("test bookings (2017)", 31632, len(test))
    near("test cancellation rate %", 31.9, cancel_rate(test), 0.05)
    near("ADR cap (99th pct of training)", 243.0, pct([as_float(r, "adr") for r in train], 0.99), 0.05)

    duplicates = len(rows) - len({tuple(r[f] for f in fields) for r in rows})
    eq("duplicate rows in cleaned file", 0, duplicates)
    return rows, fields


# --------------------------------------------------------------------------
# 2. raw data


def check_raw():
    path = BA / "01_hotel_bookings.csv"
    if not path.exists():
        bad("raw CSV exists", str(path))
        return
    rows, fields = load(path)
    eq("raw row count", 119390, len(rows))
    eq("raw column count", 32, len(fields))
    eq("raw cancellation rate %", 37.0, round(cancel_rate(rows), 1))

    seen = set()
    keyed = []
    for r in rows:
        key = tuple(r[f] for f in fields)
        if key not in seen:
            seen.add(key)
            keyed.append(r)
    eq("exact duplicate rows removed", 31994, len(rows) - len(keyed))
    eq("rows after de-duplication", 87396, len(keyed))
    eq("negative ADR rows after de-duplication", 1,
       sum(1 for r in keyed if as_float(r, "adr") < 0))
    eq("zero-guest rows after de-duplication", 166,
       sum(1 for r in keyed if as_float(r, "adults") + as_float(r, "children") + as_float(r, "babies") == 0))


# --------------------------------------------------------------------------
# 3. files


def check_files(rows):
    pairs = [
        ("01_hotel_bookings.csv", BA / "01_hotel_bookings.csv", DS / "01_hotel_bookings.csv"),
        ("02_hotel_bookings_cleaned.csv", BA / "02_hotel_bookings_cleaned.csv", DS / "02_hotel_bookings_cleaned.csv"),
        ("03_data_dictionary.md", BA / "03_data_dictionary.md", DS / "03_data_dictionary.md"),
        ("04_cleaning_and_transformation.md", BA / "04_cleaning_and_transformation.md", DS / "04_cleaning_and_transformation.md"),
    ]
    for label, left, right in pairs:
        if left.exists() and right.exists():
            if md5(left) == md5(right):
                ok(f"{label} copies are identical")
            else:
                bad(f"{label} copies differ", f"{left.name} in {left.parent.name} vs {right.parent.name}")
        else:
            bad(f"both {label} copies exist", f"{left.exists()=} {right.exists()=}")

    ba_deck = BA / "07_BA_hotel_bookings.pptx"
    if ba_deck.exists():
        eq("BA deck slide count", 21, slide_count(ba_deck))
        check_tokens("BA deck", pptx_text(ba_deck), ["27.5%", "22.97", "106.52"])
    else:
        bad("BA deck exists", str(ba_deck))

    ds_deck = DS / "08_DS_hotel_bookings.pptx"
    if ds_deck.exists():
        eq("DS deck slide count", 23, slide_count(ds_deck))
        check_tokens("DS deck", pptx_text(ds_deck), ["0.621", "53.4", "70.9", "1,643"])
    else:
        bad("DS deck exists", str(ds_deck))

    workbook = BA / "06_dashboard_import_v2.xlsx"
    if workbook.exists():
        eq("workbook tabs", ["Dashboard", "Tables", "Descriptive Stats", "Cleaned"], workbook_tabs(workbook))
    else:
        bad("workbook exists", str(workbook))

    notebook = DS / "05_hotel_bookings_DS.ipynb"
    if not notebook.exists():
        bad("notebook exists", str(notebook))
    else:
        nb = json.loads(notebook.read_text(encoding="utf-8"))
        chunks = []
        for cell in nb.get("cells", []):
            for output in cell.get("outputs") or []:
                text = output.get("text", "")
                chunks.append("".join(text) if isinstance(text, list) else text)
                for key, value in (output.get("data") or {}).items():
                    if key in ("text/plain", "text/html"):
                        chunks.append("".join(value) if isinstance(value, list) else value)
        if chunks:
            check_tokens("notebook saved outputs", "\n".join(chunks),
                         ["0.621", "0.568", "0.685", "16,266", "5,260", "3,182", "6,924",
                          "243.0", "53.4", "70.9", "55,597", "31,632"])
        else:
            skip("notebook saved outputs",
                 "none stored in the file; run it to check its numbers before the demo")

    report = DS / "07_hotel_bookings_report.html"
    if report.exists():
        size_mb = report.stat().st_size / 1e6
        if size_mb > 5.0:
            ok("HTML report built", f"{size_mb:.1f} MB")
        else:
            bad("HTML report size", f"{size_mb:.1f} MB, expected about 7.5")
        check_tokens("HTML report", report.read_text(encoding="utf-8", errors="replace"),
                     ["DecompressionStream", "27.5", "106.52"])
    else:
        bad("HTML report exists", str(report))

    script = DEFENSE / "03_presentation_script.docx"
    if script.exists():
        ok("Word script exists")
        with zipfile.ZipFile(script) as z:
            doc = z.read("word/document.xml").decode("utf-8")
        check_tokens("Word script", re.sub(r"<[^>]+>", " ", doc),
                     ["53.4%", "70.9%", "0.621"])
        stale = [t for t in ("48.5", "71.5", "76.7") if t in doc]
        if stale:
            bad("Word script has no stale demo numbers", ", ".join(stale))
        else:
            ok("Word script has no stale demo numbers")
    else:
        bad("Word script exists", str(script))


# --------------------------------------------------------------------------
# 4. written findings


def check_docs():
    docs = [ROOT / "HANDOFF.md", PROJECT / "HANDOFF.md"]
    for doc in docs:
        if doc.exists():
            if doc == docs[0]:
                check_tokens("HANDOFF.md", doc.read_text(encoding="utf-8"),
                             ["87,229", "24,009", "27.5%", "106.52", "22,967,612", "55,597", "31,632",
                              "243.0", "0.621", "0.568", "0.685", "80.0", "178", "72.5%", "37%"])
        else:
            bad("HANDOFF.md exists", str(doc))
    if docs[0].exists() and docs[1].exists():
        eq("the two HANDOFF.md copies are identical", md5(docs[0]), md5(docs[1]))

    descriptive = BA / "05_descriptive_report.md"
    if descriptive.exists():
        check_tokens("05_descriptive_report.md", descriptive.read_text(encoding="utf-8"),
                     ["27.5%", "24,009", "87,229", "106.52", "98.20", "54.89", "79.97", "22.97 million",
                      "53,274", "30.1%", "33,955", "23.5%", "32.2%", "31.8%", "22.1%", "21.2%",
                      "20.3%", "26.5%", "31.9%", "51,553", "35.4%", "12.1%", "86,084", "26.7%",
                      "1,038", "94.7%", "7.7%", "28.3%", "33.3%", "22.4%", "0.18", "72.25", "134.10"])
    else:
        bad("05_descriptive_report.md exists", str(descriptive))

    technical = DS / "06_technical_report.md"
    if technical.exists():
        check_tokens("06_technical_report.md", technical.read_text(encoding="utf-8"),
                     ["119,390", "31,994", "87,229", "55,597", "31,632", "243.0", "0.621", "0.568",
                      "0.685", "16,266", "5,260", "3,182", "6,924", "72.5%", "1,643", "7,306",
                      "1,038", "94.7%", "0.185", "0.184", "0.127", "0.121", "0.093", "0.089",
                      "53.5%", "53.4%", "61.2%", "61.5%", "70.9%",
                      "8.4%", "25.4%", "32.0%", "35.0%", "39.7%", "40.8%", "43,788", "50.2%",
                      "14,465", "178", "11.48"])
    else:
        bad("06_technical_report.md exists", str(technical))

    for required in [
        PROJECT / "Business_Analytics",
        PROJECT / "Data_Science",
        DEFENSE,
        PROJECT / "00_Integrated_Final_Project_Guidelines.txt",
        ROOT / "build" / "gen_ds_deck.js",
        ROOT / "build" / "export_web_assets.py",
        ROOT / "build" / "build_report.py",
        ROOT / "build" / "report_template.html",
    ]:
        if required.exists():
            ok(f"{required.relative_to(ROOT)} exists")
        else:
            bad(f"{required.relative_to(ROOT)} exists")


# --------------------------------------------------------------------------


def main():
    print(f"verify_findings.py on Python {sys.version.split()[0]}")
    rows = check_cleaned()
    check_raw()
    if rows:
        check_files(rows)
    check_docs()

    print()
    print(f"{passed} passed, {failed} failed, {skipped} skipped")
    if failed:
        print("Fix these first:")
        for label in failures:
            print(f"  - {label}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
