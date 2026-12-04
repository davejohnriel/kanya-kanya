# Presentation Plan and Rubric Check

**Project:** Hotel booking cancellations, Kanya-Kanya
**Two separate 30-minute defenses:** 15 minutes talk, 5 minutes live demo, 10 minutes questions. All four members must participate, and any member can be asked to explain any chart, calculation or number.
**What this file is for:** to turn a finished project into four people who can each defend their part. Read your own section twice. Do not memorise the whole deck.

---

# Part A. Rubric check

Both rubrics are in `00_Integrated_Final_Project_Guidelines.txt`. Below is every scoring line, where it is answered, and whether it is safe.

## A1. Business Analytics (100 points)

| Rubric item | Points | Where it is | Status |
|---|---|---|---|
| Business problem and objectives | 10 | BA slides 2, 3, 4 | Safe. Problem is "cancelled rooms lose revenue at short notice", objectives split into general and specific. |
| Dataset quality and documentation | 10 | BA slides 6, 7; `03_data_dictionary.md`; `04_cleaning_and_transformation.md` | Safe. Five quality dimensions on slide 7 (accuracy, completeness, consistency, validity, uniqueness). |
| Data cleaning and transformation | 15 | BA slides 8, 9; `04_cleaning_and_transformation.md` | Safe. Row counts and a reason per step: 31,994 duplicates, 1 negative ADR, 166 zero-guest. |
| Statistical and business analysis | 15 | BA slides 10, 11, 12, 13 | Safe, with one gap to know about (see A3). |
| Data visualization | 10 | BA slides 11, 12, 14 (6 native charts) plus dashboard pages 15-17 | Safe. Requirement is six visualizations; there are six charts plus three dashboard screens. |
| Dashboard design and functionality | 15 | `06_dashboard_import_v2.xlsx` imported to Google Sheets; BA slides 15-17 show it | **Action needed.** The workbook is built and recalculated, but nobody has imported it into Sheets yet. Do this before the defense. |
| Business insights | 10 | BA slide 18 (five insights) | Safe. |
| Business recommendations | 5 | BA slide 19 (five recommendations) | Safe. |
| Presentation and oral defense | 10 | This file, `01_defense_answers.md` | Prepared, not yet rehearsed. |

Required BA slide list from the guidelines (19 items) maps to the 21 slides one-for-one: slides 1-19 are the required content in order, 20 is the conclusion, 21 references. Nothing is missing and nothing is padded.

Required BA deliverables: original dataset ✓, cleaned dataset ✓, data dictionary ✓, cleaning and transformation documentation ✓, analytics report ✓ (`05_descriptive_report.md`), interactive dashboard ⚠ (import pending), slides ✓, live dashboard demonstration ⚠ (same import).

## A2. Data Science (100 points)

| Rubric item | Points | Where it is | Status |
|---|---|---|---|
| Problem and objectives | 5 | DS slides 2, 3, 4 | Safe. |
| Data preprocessing | 10 | DS slide 6; `04_cleaning_and_transformation.md` | Safe. |
| Feature engineering and transformation | 10 | DS slides 7, 8, 9, 10 | Safe. 19 predictors, 4 excluded, encoding, scaling, one pipeline. |
| Exploratory data analysis | 15 | DS slides 11, 12, 13, 14 | Safe. Month, lead-time bands, correlation, three feature relationships. |
| Algorithm selection and justification | 10 | DS slide 15 | Safe. Three models, each justified, plus the class-weighting reversal. |
| Model implementation | 15 | `05_hotel_bookings_DS.ipynb`; DS slides 16, 18 | Safe. |
| Model evaluation and comparison | 15 | DS slides 17, 18 | Safe. F1 primary, precision/recall/confusion matrix, three models compared. |
| Business application and interpretation | 10 | DS slides 19, 20, 21 | Safe. |
| Presentation and oral defense | 10 | This file, `01_defense_answers.md` | Prepared, not yet rehearsed. |

Required DS slide list (23 items) maps one-for-one to the 23 slides, in the required order.

Required DS deliverables: original and preprocessed datasets ✓, Colab notebook ✓, preprocessing documentation ✓, EDA results ✓ (slides 11-14 and the notebook), model implementation ✓, evaluation and comparison ✓ (slides 17-18), technical report ✓ (`06_technical_report.md`), slides ✓, live model demonstration ⚠ (notebook must be run once in Colab first).

## A3. Three things that could cost points, and the fix

1. **Slide 10 shows mean, median, standard deviation, min and max — not mode, range or variance.** The rubric says "as appropriate", which gives cover, but be ready:
   - Range = max − min. ADR range is 5,400 (0 to 5,400); lead-time range is 737 (0 to 737).
   - Variance = standard deviation squared. ADR: 54.89² = 3,013. Lead time: 86.06² = 7,406.
   - Mode: not meaningful for a continuous price with thousands of distinct values. Say exactly that.

2. **"Measures of association" in the BA rubric.** The correlation work sits on DS slide 13, not in the BA deck. If asked, say: lead time correlates 0.185 with cancellation, parking spaces −0.184, special requests −0.121, ADR 0.127 — all weak individually, which is why the analysis uses bands, not straight lines. That is in `05_descriptive_report.md` section 6.

3. **Two demos depend on things that are not yet proven to work on the defense laptop.** See Part D. Both have an offline fallback, so nothing can fail live.

---

# Part B. Who does what

Four people, and every person speaks in **both** sessions. Two sessions of 15 minutes means about 3.5 minutes each, which is roughly 4-6 slides.

| Person | BA session (Part I) | DS session (Part II) |
|---|---|---|
| Johnriel | Opener: slides 1-4 · Closer: 18-20 | Modelling: slides 15-19 · runs the DS demo |
| Elaine | Data: slides 5-9 | EDA: slides 11-14 |
| Kenth | Analysis: slides 10-13 · closes the Q&A log | Opener: slides 1-5 · Closer: 20-22 |
| Justine | Visuals: slides 14-17 · runs the dashboard demo | Pipeline: slides 6-10 |

Swap names if you prefer. What matters is that the **dashboard demo operator is not the same person as the DS demo operator**, so neither of you has to switch tools mid-session, and that each person's slides are next to each other.

## B1. Business Analytics, 15 minutes

| Minute | Speaker | Slides | What you say (one line each) |
|---|---|---|---|
| 0:00 | Johnriel | 1-2 | Who we are, and that two Portuguese hotels are the case. |
| 1:00 | Johnriel | 3-4 | A cancelled room is revenue the hotel planned on and lost; the objective is to explain where it happens. |
| 2:00 | Elaine | 5-6 | Five questions, one dataset, 119,390 rows and 32 columns from a published source. |
| 3:30 | Elaine | 7-9 | Two-thirds of the rows were usable; duplicates were the big issue and we removed 31,994 of them. |
| 5:00 | Kenth | 10-11 | Averages and spread, then the seasonal pattern: July and August cancel at about 32%, November at about 21%. |
| 6:30 | Kenth | 12-13 | The drivers: lead time, price, segment. Then the five KPIs. |
| 8:00 | Justine | 14-17 | Where risk concentrates, then walk the dashboard: filters by hotel, month, segment. |
| 11:00 | Justine | demo | 5-minute dashboard demonstration (script in Part D). |
| 16:00 | Johnriel | 18-19 | Five insights, five recommendations, each tied to a number. |
| 18:00 | Johnriel | 20 | 27.5% cancelled; the fix is targeting, not a blanket policy. |

Note: the 15 minutes of talking ends at 15:00. Treat 11:00-16:00 as the demonstration block, which is timed separately from the talk in the guidelines. Rehearse to 14 minutes so you have slack.

## B2. Data Science, 15 minutes

| Minute | Speaker | Slides | What you say |
|---|---|---|---|
| 0:00 | Kenth | 1-2 | Part I measured what happened; Part II asks whether one booking's risk can be predicted before arrival. |
| 1:00 | Kenth | 3-5 | Binary classification, framed at the moment of booking, on the same 87,229 rows. |
| 2:30 | Justine | 6-7 | Cleaning recap, then 19 predictors and the 4 we deliberately left out. |
| 4:00 | Justine | 8-10 | Encoding, scaling, and one pipeline from raw row to score. |
| 5:30 | Elaine | 11-12 | Summer risk, and lead time as the strongest behavioural signal. |
| 7:00 | Elaine | 13-14 | Correlations are weak, so the pattern is in combinations — three behaviours worth acting on. |
| 8:30 | Johnriel | 15-16 | Three models chosen to disagree; test on the future, never a random slice. |
| 10:00 | Johnriel | 17-18 | Why F1, and the result: logistic 0.621, tree 0.590, forest 0.572. |
| 12:00 | Johnriel | 19 | The demo slide, then hand over to the live demonstration. |
| 13:00 | Johnriel | demo | 5-minute model demonstration (script in Part D). |
| 18:00 | Kenth | 20-22 | What a risk score changes on Monday, what it must not be used for, and the one-number conclusion. |

---

# Part C. What each person must be able to explain

You will be asked about **your own slides**, not the whole project. These are the things you cannot hand off to someone else.

## Johnriel
- Why 27.5% and not the 37% that appears online (duplicates).
- Why the report recommends targeting Online TA and long lead time rather than a blanket deposit rule.
- Why logistic regression wins on F1 but the demo runs the random forest. One sentence: *"F1 ranks bookings at a cutoff; the demo needs a number the hotel can trust, so it quotes the forest combined with the rate for comparable bookings."*
- The demo numbers: 10 days → 53.4%, 300 days → 70.9%, actual rates 53.5% and 70.9%.

## Elaine
- The five cleaning steps and how many rows each touched.
- Why blank company is labelled, not dropped (112,593 rows would disappear and most direct bookings with them).
- Why ADR = 0 is kept (1,643 bookings, likely complimentary).
- The association numbers on DS slide 14: no requests 33.3%, two or more 20.4%; first-time 28.3%, repeat 7.7%; parking 0.0% of 7,306 — and that parking is a pattern, not a rule.

## Kenth
- Descriptive statistics: ADR mean 106.52, median 98.20, SD 54.89. Median below mean means right-skewed, which is why we cap for modelling and not for reporting.
- The KPI definitions, especially revenue = ADR × nights, non-cancelled only.
- The lead-time gradient: 16.4% → 32.0% → 35.0% → 39.7%.
- Why accuracy is a trap (72.5% by always saying "no cancellation").
- The limitations, all of them: 2015-2017, 2017 stops in August, two hotels, Non Refund 94.7% from 1,038 bookings, associations not causes, fairness.

## Justine
- The six visualizations and what each one is for (trend, comparison, distribution, relationship).
- How the dashboard is filtered and what changes when you filter.
- Encoding: one-hot because there is no order between categories.
- Scaling: only the logistic regression needs it; trees split on thresholds and do not.
- Why `reservation_status` and `reservation_status_date` are excluded (they contain the answer).

---

# Part D. The two live demonstrations

## D1. Business Analytics dashboard (5 minutes)

**Before the defense:** import `06_dashboard_import_v2.xlsx` into Google Sheets, confirm four tabs (Dashboard, Tables, Descriptive Stats, Cleaned), widen the cutoff labels, and check that the five KPIs read 87,229 / 27.5% / 106.52 / 22.97M / 80. Do this once, then leave the tab open and pinned.

**Script (Justine drives, Kenth narrates the first half if you prefer two voices):**

1. "This is the same 87,229 cleaned bookings, in one dashboard." *(point at the KPI row)*
2. Filter to City Hotel. "City Hotel is 61% of bookings and cancels at 30.1%, against 23.5% for Resort." *(2 of 5 minutes)*
3. Filter to July and August. "This is the summer risk: 32.2% in August, 31.8% in July."
4. Filter to Online TA. "35.4% — the highest segment. Corporate is 12.1%."
5. Clear the filters. "One dataset, one set of numbers, and any manager can do this without asking for a new extract."

**If Sheets will not open:** the same dashboard numbers are in `05_descriptive_report.md`, and the offline HTML report has every chart. Say "the workbook is available, and here is the same view offline" and use the report. Do not debug in front of the panel.

## D2. Data Science model demonstration (5 minutes)

**Before the defense:** open the notebook in Colab and Run All once. It takes a few minutes; do it the night before, not in the room. Section 9 has the sliders.

**Script (Johnriel drives):**

1. "One booking: City Hotel, Online Travel Agent, no deposit, two adults, ADR 100, 100 days out. The estimate says 61.5%." *(2 of 5)*
2. Drag lead time to 10 days. "53.4%. Similar bookings actually cancelled 53.5% of the time."
3. Drag to 300 days. "70.9%. Similar bookings cancelled 70.9%."
4. Change deposit to Non Refund. "Risk climbs sharply; this group is 1,038 bookings and cancels 94.7% of the time, which is why we call it a limitation, not a policy."
5. Say the caveat out loud: "These are estimates from comparable bookings, not guarantees."

**If Colab will not load:** open `07_hotel_bookings_report.html` — it works offline, has the same calculator, and its numbers match the notebook's to within about 0.1 points (100 days 61.5%, 10 days 53.4%, 300 days 70.8%, computed from 60 of the 200 trees). Say "this is the same forest, trimmed for the browser."

---

# Part E. The 10 minutes of questions

## E1. Who answers what

| If the question is about... | Answer | Backup |
|---|---|---|
| Dataset, source, missing values, duplicates | Elaine | `04_cleaning_and_transformation.md` |
| Cleaning steps, transformations, row counts | Elaine | `04_cleaning_and_transformation.md` |
| KPIs, averages, seasonality, charts, dashboard | Kenth / Justine | `05_descriptive_report.md` |
| Recommendations, business decision, management value | Johnriel | `01_defense_answers.md` BA 6-8 |
| Features, models, split, leakage, overfitting, F1 | Johnriel | `01_defense_answers.md` DS 1-5 |
| Ethics, limitations, fairness, what the model must not do | Kenth | DS deck slide 21 |
| "Show me again" during a demo | whoever is driving | — |

## E2. The five sentences that answer most questions

1. "The cleaned file is 87,229 bookings; 24,009 cancelled, so 27.5%."
2. "We removed 31,994 exact duplicates; that is why our rate is 27.5% and not the 37% quoted online."
3. "We split by time, not at random: train on 2015-2016, test on 2017."
4. "Logistic regression had the best F1, 0.621; the demo quotes the forest combined with comparable bookings, which is why the forest is on stage."
5. "These are associations from two hotels in 2015-2017, not proof that a policy would change the outcome."

## E3. When you do not know

Say: **"I don't have that number in front of me — it's in the notebook, and the answer is in our technical report."** Then stop. Do not invent a figure. A wrong number costs more than an honest deferral, and the panel is scoring your defense, not your memory.

If the question is about someone else's slide: **"That's [name]'s section — [name], do you want to take it?"** Hand it over. That is what the guideline means by "all members must participate"; it is not a penalty to pass a question.

---

# Part F. Rehearsal plan

Three sessions, one hour each, and none of them is about memorising slides.

| Rehearsal | What you do | Pass condition |
|---|---|---|
| 1. Solo read (30 min, each person alone) | Read your own slides, then your section of Part C. Say each slide out loud once, in your own words, with the deck closed. | You can state your slides' main number without looking. |
| 2. Timing run (60 min) | Full BA session with a timer, then full DS session. Demos included. | BA ends under 14:00, DS under 14:00, demos under 5:00. |
| 3. Hostile run (45 min) | Someone reads `01_defense_answers.md` and asks the 15 questions in random order, plus "why?" after every answer. | Nobody says "I don't know" without adding where the answer is. |

**Memorise only these ten numbers:** 87,229 · 24,009 · 27.5% · 31,994 · 106.52 · 22.97M · 55,597 / 31,632 · 0.621 · 53.4% / 70.9% · 72.5% baseline.

Everything else can be read off the slide.

---

# Part G. Day-of checklist

1. Both decks open in PowerPoint, `07_hotel_bookings_report.html` open in a browser tab, dashboard open in a Sheets tab, notebook already run in Colab.
2. Laptop at 100% and charger with you; the HTML report needs no internet, so it is your safety net for both sessions.
3. One person owns the clicker, one owns the time (phone timer at 14:00 as the warning).
4. Print `01_defense_answers.md` "Numbers to have ready" table once, for the four of you to share.
5. Agree before you walk in: who answers the first question, and who says the closing sentence if time runs out.

---

# Part H. Plain-language glossary

If someone on the panel asks "explain that in simple terms", these are the two-sentence versions.

- **ADR (average daily rate):** the average price paid per room per night. Ours is 106.52, but the median is 98.20 — a few very expensive bookings pull the average up.
- **Duplicate rows:** identical copies of the same booking. 31,994 of them, which is why anyone quoting 37% is counting the same booking twice.
- **Lead time:** days between booking and arrival. The longer it is, the more likely the guest cancels: 16% under 30 days, 40% beyond 180.
- **Correlation:** how much one number moves with another on a straight line. Ours are all weak (0.19 at most), which is why no single column predicts cancellation.
- **One-hot encoding:** turning "Online TA / Corporate / Direct" into separate yes/no columns, so the model does not think Corporate is "bigger" than Direct.
- **Scaling:** putting numbers on a common range so a lead time of 300 days does not drown out a guest count of 2.
- **Leakage:** letting the model see the answer. `reservation_status` literally records "Canceled", so it is excluded.
- **Chronological split:** train on past years, test on the next year. Random splitting would let the model peek at the future.
- **Precision:** of the bookings we flag, how many really cancelled. **Recall:** of the bookings that cancelled, how many we caught.
- **F1:** one number balancing precision and recall. We use it because accuracy is misleading when 72.5% of bookings never cancel.
- **Calibration:** whether "70% risk" really means about 70 out of 100 such bookings cancel. The quoted estimate combines the forest with the rate for comparable bookings, which is why the numbers on stage match what similar bookings did.
- **Overfitting:** learning the training data by heart, including its noise, so it fails on new bookings.

---

*Companion files: `01_defense_answers.md` (the 15 questions answered in full), `04_cleaning_and_transformation.md` (every cleaning decision), `05_descriptive_report.md` and `06_technical_report.md` (the two written reports).*
