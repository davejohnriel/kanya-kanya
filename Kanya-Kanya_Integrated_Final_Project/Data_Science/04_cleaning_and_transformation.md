# Cleaning and Transformation Documentation

**Project:** Hotel booking cancellations, Kanya-Kanya Integrated Final Project
**Dataset:** Hotel Booking Demand (Antonio, de Almeida and Nunes, 2019, *Data in Brief* 22, 41-49, doi:10.1016/j.dib.2018.11.126)
**Files:** `01_hotel_bookings.csv` (original, 119,390 rows) → `02_hotel_bookings_cleaned.csv` (87,229 rows)
**Reproduce with:** `05_hotel_bookings_DS.ipynb`, cell 6 (cleaning), cell 19 (modelling transformations). Every count below is printed by that cell.
**Analyst:** Kanya-Kanya (Johnriel Dave L. Legara, Elaine Ena B. Villaluna, Kenth Escobal, Justine Xander Reyes)

---

## 1. Row arithmetic

| Stage | Rows | Change |
|---|---|---|
| Original file | 119,390 | — |
| After removing exact duplicates | 87,396 | −31,994 |
| After removing impossible values | 87,229 | −167 |
| **Cleaned file** | **87,229** | −32,161 total (26.9%) |

The cleaned file keeps all 32 original columns. No column was dropped, renamed or reordered, so the dashboard, the report and the notebook all read the same shape.

## 2. Step by step

| # | Step | Rows affected | Rows after | Reason |
|---|---|---|---|---|
| 1 | Load with `NULL` and `NA` read as missing | — | 119,390 | The export writes missing values as the text `NULL` (and `NA` in `children`). Read as text they would become fake categories. |
| 2 | Remove exact duplicate rows | 31,994 | 87,396 | 26.8% of the file. The dataset has no booking ID, so an identical row in every one of the 32 columns cannot be told apart from a second export of the same booking. Keeping them inflates every count and pushes the cancellation rate to the well-known 37%, which is a duplicate artefact, not a business fact. |
| 3 | Blank `company` → label "Not applicable" | 112,593 labelled | 87,396 | A blank company means the booking was not made through a company, which is information. Dropping those rows would delete most direct and online bookings and bias the cancellation rate downwards. |
| 4 | Blank `agent` → label "No agent" | 16,340 labelled | 87,396 | Same logic: no agent is a channel, not a gap. |
| 5 | Blank `country` → label "Unknown" | 488 labelled | 87,396 | 0.4% of rows; too few to justify dropping, too many to guess. A separate level keeps them visible. |
| 6 | Blank `children` → 0 | 4 rows | 87,396 | If no child count is recorded, the party has none. Four rows out of 87,396 cannot move any statistic. |
| 7 | Remove negative ADR | 1 row | 87,395 | A negative price is impossible. It is one row, so removal is cheaper than repair, and there is no source to repair it from. |
| 8 | Remove bookings with zero guests | 166 rows | 87,229 | No adults, children or babies means nobody to stay. These rows cannot describe a real stay and would add noise to capacity and revenue figures. |

Step 8 is counted after de-duplication, so the total removed by steps 7 and 8 is 167, not 180. The original file has 180 zero-guest rows, 14 of which were duplicates.

## 3. What the cleaned file contains

| Check | Result |
|---|---|
| Rows × columns | 87,229 × 32 |
| Cancelled bookings | 24,009 (27.5%) |
| Negative ADR | 0 |
| Zero-guest bookings | 0 |
| Empty cells anywhere | 0 |
| `company` = "Not applicable" | 81,992 |
| `agent` = "No agent" | 12,141 |
| `country` = "Unknown" | 447 |
| `country` distinct levels | 178 |
| ADR maximum | 5,400 |
| ADR = 0 (kept) | 1,643 |

The cleaned file is the version used for the Business Analytics report and the dashboard. It is deliberately *not* model-ready: the modelling transformations in section 4 are applied inside the notebook only, so nothing is lost if the modelling choices change.

## 4. Transformations applied for modelling only

These are applied in the notebook and are not written back to `02_hotel_bookings_cleaned.csv`.

| Transformation | Value | Why |
|---|---|---|
| Chronological split | train = arrivals in 2015–2016 (55,597 rows, 25.0% cancelled); test = 2017 (31,632 rows, 31.9% cancelled) | A hotel predicts future bookings, never random ones. A random split would let the model learn from 2017 and then be scored on 2017. |
| ADR cap | 243.0 (99th percentile of the **training** data) | ADR reaches 5,400, roughly 50× the median. Capping keeps the model from fitting the tail. Using the training percentile means the test set never informs the cap. The cleaned file keeps the original values. |
| Country grouping | Top 10 countries from the **training** data (PRT, GBR, FRA, ESP, DEU, ITA, IRL, NLD, BEL, BRA), everything else → "Other" | 178 levels would create hundreds of sparse dummy columns. Grouping is learned on training data only. |
| Encoding | One-hot encoding for categorical columns | No false ordering between hotel types or segments. |
| Scaling | StandardScaler on numeric columns, fitted inside the pipeline | Logistic regression needs comparable scales; fitting inside the pipeline keeps the test set out of the calculation. |
| Target | `is_canceled` | The business question is whether a booking will cancel. |
| Excluded features | `reservation_status`, `reservation_status_date` | They record the outcome itself. Including them would leak the answer. |
| Excluded features | `agent`, `company` | Numeric codes with no meaning as numbers; kept as text labels in the cleaned file for description. |
| Class weighting | None | Weighting raised recall but distorted probabilities: bookings that cancel 39% of the time were scored above 70%. The deliverable is a probability the hotel can price against, so the cutoff does that job instead. |
| Cutoff | Chosen per model on **training** F1 (search 0.05–0.95) | The test set is scored once, at the end. |

## 5. What we deliberately did not do

- **No imputation of ADR or lead time.** Both are complete in this file; there was nothing to impute.
- **No capping or winsorising in the cleaned file.** Outlier treatment belongs to the model, not to the business report. The report states the raw maximum of 5,400.
- **No dropping of ADR = 0 rows.** 1,643 bookings have a zero rate, most likely complimentary or staff stays. They are real bookings and removing them would quietly change the cancellation rate.
- **No removal of the 2017 partial year.** It stops in August. It is used as the test year and the limitation is stated on the slides.
- **No resampling.** See class weighting above.

## 6. Verification

1. Row arithmetic closes: 119,390 − 31,994 − 167 = 87,229.
2. The cleaned file has no negative ADR, no zero-guest booking and no empty cell.
3. Re-running the cleaning cell reproduces 87,229 rows; the committed `02_hotel_bookings_cleaned.csv` matches the notebook output in every cell value (the file hash differs only because of float text formatting).
4. The cancelled count (24,009) and rate (27.5%) in the cleaned file match the KPIs in the report, the dashboard and both decks.

## 7. Assumptions log

| # | Assumption | Rationale | Confidence | Impact if wrong | Validated |
|---|---|---|---|---|---|
| 1 | An identical row in all 32 columns is a duplicate export, not a repeated identical booking | No booking ID exists; two genuinely separate bookings would differ in at least one field (dates, lead time, price) | High | High — the 37% vs 27.5% rate depends on it | Yes — all 32 columns compared on every row |
| 2 | A blank company or agent means "none", not "unknown" | Direct and online bookings normally have neither; the labels are mutually exclusive | High | Medium — affects segment and channel analysis | Partly — cross-checked against market segment |
| 3 | Blank country is genuinely unknown, not a default | 488 rows, 0.4% | Medium | Low — one level, visible in the dashboard | No |
| 4 | Missing child count means zero children | 4 rows; a booking with children almost always records them | High | Low | No |
| 5 | Zero-guest bookings are data errors, not day-use or no-show artefacts | A stay with no guest cannot be fulfilled | Medium | Low — 166 rows, 0.2% | No |
| 6 | ADR = 0 means complimentary or staff stay, so it is kept | Rate is a price, not a validity flag; removing them would change the base | Medium | Medium — 1,643 rows, 1.9% | No |
| 7 | The 99th-percentile cap from training data generalises to the test year | Prices drift upward, so a training cap under-caps 2017 slightly, which is the conservative direction | Medium | Low — affects model inputs only | Partly — model scores stable across cutoffs |
| 8 | The Non Refund 94.7% rate (1,038 bookings) is a real pattern, not a data error | Small group, extreme rate; the deposit column is otherwise consistent | Low | Medium — quoted only as a limitation, never as a recommendation | No |
| 9 | 2015–2017 data from two Portuguese hotels transfers to the reader's context | Same source paper documents the collection method | Low | High — the reason the deck is explicit about scope | Not possible with this dataset |

Assumptions 8 and 9 are the two open items. Both are stated as limitations in the DS deck (slide 21) and in `06_technical_report.md` rather than presented as findings.
