# Predicting Hotel Booking Cancellations
### Technical Report — Data Science, Integrated Final Project

**Group:** Kanya-Kanya — Johnriel Dave L. Legara, Elaine Ena B. Villaluna, Kenth Escobal, Justine Xander Reyes
**Subject:** Data Science (companion to the Business Analytics deck and report)
**Data:** Hotel Booking Demand dataset (Antonio, de Almeida and Nunes, 2019)
**Notebook:** `05_hotel_bookings_DS.ipynb` · **Companion tool:** `07_hotel_bookings_report.html`

---

## 1. Problem and objectives

The Business Analytics study established that 27.5% of bookings at the two hotels are cancelled, that cancellations are concentrated in long-lead-time, online-agency, city-hotel bookings, and that €11.48M of booked room value in the file was never realised. Those are statements about the past.

**The data science problem:** at the moment a booking is taken, estimate the probability that it will be cancelled, so the hotel can act before arrival rather than reconcile after it.

**Objectives**
1. Build a model that classifies a booking as likely to cancel or likely to stay, using only information available at the time of booking.
2. Compare three algorithms on a held-out year and choose one on evidence rather than preference.
3. Report what the model is good for — ranking and triage — and what it is not good for.
4. Package the result so a non-technical user can change an input and see the output.

**Success criterion:** better than the naive baseline on the metric that matters to the business, which is F1 on the cancellation class (Section 8).

---

## 2. Dataset

- **Source:** Hotel Booking Demand, Kaggle / *Data in Brief* 22 (2019) 41–49, DOI 10.1016/j.dib.2018.11.126.
- **Raw file:** 119,390 rows × 32 columns, arrivals from July 2015 to August 2017, two Portuguese hotels (one city, one resort).
- **Cleaned file:** 87,229 rows × 32 columns (Section 3).
- **Types:** 20 numeric, 12 categorical or date. `arrival_date_year`, `arrival_date_month`, `arrival_date_week_number` and `arrival_date_day_of_month` give the time dimension; `is_canceled` is the binary target.
- **Versions kept:** `01_hotel_bookings.csv` (original) and `02_hotel_bookings_cleaned.csv` (cleaned), both in the repository, with `03_data_dictionary.md` describing every column.

**Columns deliberately excluded from modelling**

| Column | Reason |
|---|---|
| `reservation_status`, `reservation_status_date` | They record the outcome after the fact. Using them would leak the answer and produce a model that cannot be used at booking time. |
| `agent`, `company` | Identifier codes with no ordinal meaning and heavy missingness; a model could memorise them instead of learning behaviour. |

---

## 3. Preprocessing

### 3.1 Duplicates
`drop_duplicates()` removed **31,994 exact duplicate rows** (26.8% of the file), leaving 87,396. These are export artefacts: the file was assembled from several sources and the same booking appears more than once. No information is lost, and this single step is why the cancellation rate falls from 37.0% in the raw file to 27.5% after cleaning — the duplicates were disproportionately cancelled bookings.

### 3.2 Missing values

| Column | Missing in raw | Treatment | Why |
|---|---|---|---|
| `company` | 94.3% | `"Not applicable"` | The blank means "no company booking", not an unknown value |
| `agent` | 13.7% | `"No agent"` | Same reasoning; the agent ID is not used in the model |
| `country` | 488 | `"Unknown"` | A real category; the country is still used as a feature |
| `children` | 4 | `0` | A blank in a count column means none were booked |

No row was dropped for missingness. After treatment the modelling columns contain zero missing values.

### 3.3 Impossible values
- **1 booking with a negative ADR** (room rate below zero) — removed.
- **166 bookings with zero guests** (adults + children + babies = 0) — removed. A booking with no guests cannot describe a real stay, so it was removed rather than repaired.

87,396 − 167 = **87,229 rows**.

### 3.4 Outliers
ADR values are heavily right-skewed (mean 106.52, median 98.20, standard deviation 54.89, maximum 5,400). For modelling only, ADR was **capped at the 99th percentile of the training data, 243.0**. Capping rather than deleting keeps the booking and its cancellation label while stopping a handful of extreme prices from dominating splits. The cleaned CSV keeps the original values, so the cap is reproducible and reversible.

The same logic was not applied to `lead_time` (maximum 737 days): long lead times are real, informative and central to the question.

1,643 rows in the cleaned file have ADR = 0, most likely complimentary or package stays. They were kept, and the caps and tree-based models are insensitive to them.

---

## 4. Feature engineering

Rather than invent derived columns that the data does not support, the feature work was about making the existing columns usable at booking time:

- **Country grouping.** 178 distinct countries. Only the **top 10 in the training data** are kept individually — PRT, GBR, FRA, ESP, DEU, ITA, IRL, NLD, BEL, BRA — and everything else becomes `"Other"`. This prevents rare countries from creating splits that cannot generalise.
- **Leakage removal.** Four columns dropped (Section 2). This is the most important feature decision in the project: a model that knows `reservation_status` scores close to perfectly and is worthless.
- **Feature set (19 columns → 61 encoded features):** 11 numeric — `lead_time`, `adr`, `adults`, `children`, `babies`, `stays_in_weekend_nights`, `stays_in_week_nights`, `previous_cancellations`, `booking_changes`, `total_of_special_requests`, `required_car_parking_spaces` — and 8 categorical — `hotel`, `meal`, `market_segment`, `distribution_channel`, `deposit_type`, `customer_type`, `arrival_date_month`, `country`.

Numeric features, cleaned data (n = 87,229):

| Feature | Mean | Median | SD | Min | Max |
|---|---|---|---|---|---|
| ADR | 106.52 | 98.20 | 54.89 | 0 | 5,400 |
| Lead time (days) | 79.97 | 49.0 | 86.06 | 0 | 737 |
| Week nights | 2.62 | 2.0 | 2.04 | 0 | 50 |
| Weekend nights | 1.00 | 1.0 | 1.03 | 0 | 19 |
| Special requests | 0.70 | 0 | 0.83 | 0 | 5 |
| Booking changes | 0.27 | 0 | 0.71 | 0 | 18 |

---

## 5. Encoding and scaling

- **Categorical → one-hot**, with `handle_unknown="ignore"` so an unseen category at prediction time becomes an all-zero block instead of an error. This matters for deployment: the HTML tool can be given a country the model never saw without crashing.
- **Numeric → standardised (mean 0, SD 1) for logistic regression only.** Trees split on order, so scaling cannot change them; leaving the numbers raw keeps the trees interpretable.
- **Fit on training data only.** The encoders, the scaler and the ADR cap are all fitted on 2015–2016 and then applied to 2017. Fitting them on the full file would leak test-year information into the model.

---

## 6. Exploratory findings that shaped the model

| Finding | Numbers |
|---|---|
| Lead time is the strongest single signal | 8.4% cancelled within 7 days, 25.4% at 8–30, 32.0% at 31–90, 35.0% at 91–180, 39.7% at 181–365 and 40.8% beyond a year; correlation with the target 0.185 |
| Special requests are protective | none: 33.3% (43,788 bookings, 50.2% of the file); two or more: 20.4% (14,465) |
| Parking requests are almost a guarantee of arrival | 0 of 7,306 bookings with a parking request cancelled — treat as a strong predictor, not a business rule |
| Repeat guests rarely cancel | 7.7% versus 28.3% for first-time guests |
| Online travel agents dominate and cancel more | 59.1% of bookings, 35.4% cancelled |
| Deposit type is extreme but thin | non-refundable: 94.7% cancelled, but only 1,038 bookings |
| Seasonality is real but second-order | August 32.2%, November 21.2% |

Correlations with `is_canceled`: `lead_time` +0.185, `adr` +0.127, `required_car_parking_spaces` −0.184, `total_of_special_requests` −0.121, `booking_changes` −0.093, `is_repeated_guest` −0.089. All are weak individually. That is the reason a multivariate model is needed: no single column separates the classes well enough for a threshold rule.

---

## 7. Training methodology

**Chronological split.** Train on arrivals in 2015 and 2016 (**55,597 bookings, 25.0% cancelled**), test on 2017 (**31,632 bookings, 31.9% cancelled**). A random split would let the model learn from the same season it is tested on, which overstates performance and does not match how the hotel would use it — always predicting forward.

**Class imbalance.** 27.5% positive is imbalanced but not extreme. No class weighting or resampling was applied: it was tried and it inflated predicted probabilities, which breaks the calculator that quotes a probability to a manager. The cutoff (below) handles the imbalance instead.

**Cutoff selection.** Each model outputs a probability; a cutoff turns it into a decision. The cutoff was chosen to maximise F1 **on the training year only**, with a grid from 0.05 to 0.95 in steps of 0.01. Choosing it on the test year would be tuning on the answer.

**Overfitting controls.** Trees were limited (decision tree `max_depth=8`); the forest averaged 200 trees; the logistic model was regularised by default; and the only performance numbers reported are from the untouched test year.

---

## 8. Evaluation

**Why F1 is primary.** Accuracy is misleading on this data: predicting "never cancels" for every booking already scores **72.5%**. A model with 75% accuracy can still be missing a third of the cancellations. F1 balances precision and recall on the class the hotel cares about, so it is the selection metric. Precision and recall are reported separately because the two errors cost differently: a false alarm wastes a deposit request or a reminder, a missed cancellation costs a room night.

**Results, test year 2017 (31,632 bookings)**

| Model | Cutoff | F1 | Precision | Recall | Accuracy |
|---|---|---|---|---|---|
| Logistic regression | 0.30 | **0.621** | 0.568 | **0.685** | 0.733 |
| Decision tree (depth 8) | 0.30 | 0.590 | 0.612 | 0.570 | 0.747 |
| Random forest (200 trees) | 0.42 | 0.572 | **0.650** | 0.510 | **0.756** |

**Confusion matrix, logistic regression at 0.30**

| | Predicted: stays | Predicted: cancels |
|---|---|---|
| **Actual: stayed** | 16,266 | 5,260 |
| **Actual: cancelled** | 3,182 | 6,924 |

Reading it: of 10,106 cancellations in 2017 the model catches 6,924 and misses 3,182. Of the 12,184 flags it raises, 5,260 (43%) are false alarms. That is the trade the hotel accepts when it wants to catch about two thirds of cancellations.

---

## 9. Model comparison and interpretation

**Logistic regression wins on F1 and recall.** It catches the most cancellations, and its coefficients are explainable, which matters in an oral defense.

**The random forest is the most accurate (75.6%) but the least sensitive (51.0%).** It misses about half of all cancellations. High accuracy here is the imbalance talking, not skill at the task.

**The decision tree sits in the middle** and is the easiest to draw on a slide (depth 8, 239 nodes).

**Why the demonstration quotes the forest combined with comparable bookings.** Ranking is not the only job. Quoting a probability to a manager requires the number itself to be trustworthy:

| Lead time | Forest alone | Quoted estimate | Comparable bookings actually cancelled |
|---|---|---|---|
| 10 days | 48.5% | 53.4% | 53.5% (1,766 bookings) |
| 100 days | 76.5% | 61.5% | 61.2% (2,663 bookings) |
| 300 days | 71.5% | 70.9% | 70.9% (1,119 bookings) |

The forest's own probability overshoots on an individual profile — 76.5% for the 100-day booking where comparable bookings cancelled 61.2% — because the score mixes lead time, channel, price and season while a cell of comparable bookings does not. So the quoted estimate is a weighted average of the forest's probability and the observed rate for comparable bookings (same hotel, lead-time band, deposit type, market segment and guest count), with the comparable group weighted as 40 extra bookings. Where the group is large the data dominates, so the quoted number equals what similar bookings actually did; the model only steadies thin cells. The logistic model overshoots far more on its own — about 72% where comparable bookings cancel 39% — which is why the notebook reports logistic regression as the best classifier by F1 but demonstrates with this estimate.

---

## 10. Demonstration and deployment

The notebook demonstrates the model interactively with `ipywidgets`, and `07_hotel_bookings_report.html` packages the same idea so it can be shown without Colab:

- The page runs **60 of the 200 trees** of the trained forest, packed as typed arrays (int8 features, uint16 child indices, float32 thresholds and leaf rates), gzipped and base64-encoded, then unpacked in the browser.
- Inputs: hotel, lead time, ADR, adults, deposit type, market segment. Outputs: the combined estimate, a verbal band, and the observed cancellation rate for comparable bookings (same hotel, lead-time band, deposit type, market segment and guest count).
- The page runs a self-check against the Python model on load and disables the calculator if the five reference profiles ever disagree.
- On a 100-day City Hotel online-agency booking the page reports 61.5% against 61.2% observed for the nearest comparable group, so the quoted number matches what similar bookings actually did. On the 300-day profile it reports 70.8% against 70.9% — a tenth of a point away, because it runs 60 trees instead of 200.

---

## 11. Business application

1. **Triage at booking time.** Sort arrivals by predicted risk; a 0.30 cutoff flags roughly a third of bookings for a light-touch action (confirmation email, deposit request).
2. **Deposit policy.** Apply deposits to the high-risk segment rather than to everyone, so low-risk guests are not discouraged.
3. **Overbooking cushion.** Size it from the expected cancellations in a period rather than from last year's average.
4. **Channel negotiation.** Online-agency volume is the largest and riskiest block; the model quantifies what each channel costs in cancellation exposure.
5. **Capacity planning.** Combine the probability with room value (ADR × nights) to rank by expected revenue at risk, not just headcount.

The model is a decision aid. It does not decide who is refused, and it should never be used to price individual guests (Section 12).

---

## 12. Limitations and ethics

- **Two hotels, one country, three years.** Seasonality, segments and deposit habits are local. Validate before applying to another property.
- **2017 is incomplete** (January to August) and its cancellation rate is 31.9% against 25.0% in training. The model underestimates risk on newer data; performance will drift.
- **Correlation is not cause.** Long lead times predict cancellation; forcing shorter lead times would not reduce it.
- **Thin groups with strong signals.** Non-refundable deposits (1,038 bookings, 94.7% cancelled) and parking requests (0 of 7,306 cancelled) can teach a model near-certain rules from few cases.
- **The quoted estimate leans on comparable bookings.** Where a comparable group is thin, the forest's probability carries more weight, and the forest alone overshoots at moderate risk (Section 9). Report forecasts as estimates, not as facts.
- **Excluded rows matter.** 31,994 duplicates and 167 impossible bookings were removed; if the duplicates were genuine repeat entries, the true rate would differ.
- **Fairness and privacy.** The dataset contains no names, but it does contain country and market segment. Using a risk score to refuse service, or to charge guests differently by nationality, would be unfair and legally exposed under EU rules. The score belongs in capacity and deposit policy, not in individual treatment. No personal data is stored in this project beyond the published, anonymised dataset.

---

## 13. Reproducibility

- Notebook: `05_hotel_bookings_DS.ipynb`, executed end to end on Python 3.15.2 with pandas 3.1.2, numpy 2.5.5, scikit-learn 1.9.1, matplotlib 3.11.2, seaborn 0.13.2.
- Seed: 42 for every model and split.
- The notebook regenerates `02_hotel_bookings_cleaned.csv`; the regenerated file matches the committed one in every cell value.
- The HTML report is rebuilt from the data by `build/export_web_assets.py` then `build/build_report.py`; no number in the page is typed by hand.
- All figures in this report were taken from the executed notebook and re-checked against the CSVs.

---

## 14. References

1. Antonio, N., de Almeida, A., Nunes, L. (2019). *Hotel booking demand datasets.* Data in Brief, 22, 41–49. DOI 10.1016/j.dib.2018.11.126.
2. Pedregosa, F. et al. (2011). *Scikit-learn: Machine learning in Python.* Journal of Machine Learning Research, 12, 2825–2830.
3. scikit-learn developers. *Preprocessing data*, *Model evaluation*, *Ensemble methods*. scikit-learn documentation.
4. Kaggle. Hotel Booking Demand dataset. https://www.kaggle.com/datasets
