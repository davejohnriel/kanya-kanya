# Defense Answers

**Project:** Hotel booking cancellations, Kanya-Kanya
**Source of questions:** `00_Integrated_Final_Project_Guidelines.txt` (Business Analytics defense questions 1-8, Data Science defense questions 1-7)
**Rule for answers:** every number here is from the cleaned file of 87,229 bookings. Never quote 37% as the cleaned rate; that is the original file with duplicates.

---

## Business Analytics (8 questions)

### 1. Why did you select this dataset?

It is a real operational dataset from two Portuguese hotels covering July 2015 to August 2017 — 119,390 rows and 32 columns — published in *Data in Brief* with full documentation. It fits the topic the guidelines suggest for hotel bookings: occupancy and cancellations. Three things made it usable rather than just available: it has a clean binary target (`is_canceled`), it has dates so time-based analysis is possible, and it is about money — a cancelled room is revenue the hotel planned on and did not get. It is also public and citable: Antonio, de Almeida and Nunes (2019), doi:10.1016/j.dib.2018.11.126.

If asked why not a Philippine hotel: this is what was accessible and authorized. The method transfers; the exact rate does not, and we say so.

### 2. How did you assess data reliability?

Four checks, all in the notebook:

- **Source:** peer-reviewed data paper with a documented collection method, not a scraped file of unknown origin.
- **Completeness:** only three columns had meaningful gaps — `company` (112,593 blank), `agent` (16,340), `country` (488) — plus 4 missing `children`. Everything the analysis depends on (dates, ADR, lead time, status) is complete.
- **Uniqueness:** 31,994 exact duplicate rows, 26.8% of the file. We removed them, which is why our rate is 27.5% and not the widely quoted 37%. That 37% is a duplicate artefact.
- **Validity:** one negative ADR and 166 zero-guest bookings after de-duplication — both impossible, both removed. ADR = 0 appears 1,643 times; we kept those as likely complimentary stays and flagged them.

### 3. How did you handle missing values and outliers?

**Missing values** — labelled or filled, never silently dropped: `company` → "Not applicable", `agent` → "No agent", `country` → "Unknown", `children` → 0. Dropping blank-company rows would have deleted 112,593 rows, most of them direct and online bookings, and biased the cancellation rate downward.

**Outliers** — separated by purpose. The cleaned file keeps the real values, because a hotel report should show the real maximum ADR of 5,400. For modelling only, ADR is capped at 243.0, the 99th percentile of the **training** data, so the test year never influences the cap. Lead time is left uncapped: a 737-day booking is unusual but real and informative.

**Impossible values** — 1 negative ADR and 166 zero-guest bookings removed.

### 4. Why did you select these KPIs?

Each KPI answers a question a hotel manager actually asks, and each is computable from the data without assumptions:

| KPI | Value | Question it answers |
|---|---|---|
| Total bookings | 87,229 | How much demand is there? |
| Cancelled bookings | 24,009 | How much of it disappears? |
| Cancellation rate | 27.5% | How serious is the problem? |
| ADR (average daily rate) | 106.52 | What is a room night worth? |
| Revenue from non-cancelled bookings | 22,967,612 | What did we actually earn? |
| Average lead time | 79.97 days | How early do these bookings arrive? |

We deliberately excluded occupancy percentage and RevPAR: the dataset has no room inventory, so any occupancy figure would be invented. Revenue is ADR × nights stayed for non-cancelled bookings only, which is why it moves with the cancellation rate; we say that on the slide rather than presenting it as independent.

### 5. What is the most significant dashboard insight?

Cancellation is concentrated, not spread evenly. Online travel agents are 59% of bookings (51,553) and cancel at 35.4%, against 12.1% for corporate bookings. Long lead times do the same thing: 16.4% for 0-30 days, rising to 39.7% beyond 180 days. City Hotel runs at 30.1% against Resort Hotel's 23.5%.

The practical reading: a small, identifiable slice of bookings carries most of the lost revenue, so a blanket policy is the wrong response. If asked for one number: 27.5% of 87,229 bookings cancelled, which is €11.48 million of booked room value that was never realised.

### 6. What evidence supports your recommendations?

Every recommendation traces to a measured difference, not an opinion:

- **Deposits for long-lead Online TA bookings** — Online TA cancels at 35.4% versus 12.1% corporate; lead time above 180 days cancels at 39.7% versus 16.4% under 30 days.
- **Re-confirmation 30 days out** — the same lead-time gradient: risk climbs steadily with time to arrival, so the nudge is aimed at the window where risk is already high.
- **Overbooking in July and August** — August is the highest-cancellation month at 32.2%, July 31.8%, against 21.2% in November.
- **Prioritise repeat guests** — repeat guests cancel at 7.7% versus 28.3% first-time.
- **Watch the high-price band** — ADR 150 and above cancels at 35.0% versus 22.4% under 100.

What the data cannot show is that a deposit policy *causes* fewer cancellations. These are associations. We say that explicitly rather than promising a result.

### 7. How would management benefit from the dashboard?

It replaces a monthly report with a self-service view: one page showing bookings, cancellations, revenue, ADR and lead time, filterable by hotel, month and segment. Three concrete benefits:

1. **Same numbers, one source.** Report, dashboard and deck all read `02_hotel_bookings_cleaned.csv`, so a meeting cannot start with two different cancellation rates.
2. **Faster diagnosis.** When a month looks bad, the manager sees whether it is one segment, one hotel or one lead-time band instead of asking for a new extract.
3. **Policy testing before commitment.** Because the drivers are visible, a deposit or overbooking change can be argued with numbers instead of intuition.

The dashboard shows what happened; it does not predict. That is the Data Science part.

### 8. What business decision would you prioritize?

**Apply a deposit or prepayment rule to high-risk Online TA bookings with long lead times, and add a re-confirmation nudge 30 days before arrival.**

Why this one: it targets the largest concentration of risk (Online TA, 35.4%, and lead time above 180 days, 39.7%), it is cheap to run, and it is reversible — unlike refusing bookings or raising prices across the board. Revenue at stake is roughly €11.48 million of booked value lost to cancellations across the period.

If asked for a second: raise overbooking tolerance for July and August at City Hotel, where cancellation is highest (32.2% and 31.8%) and the season is short enough to refill.

---

## Data Science (7 questions)

### 1. How did the Business Analytics findings influence your project?

The BA work chose the target and the features. Because cancellation was concentrated in lead time, segment and deposit, the model was built to use exactly those, and the evaluation was framed as "can we rank bookings by risk", not "can we explain the past". The BA analysis also set the honest baseline: predicting "never cancels" for every booking already scores 72.5% accuracy, so accuracy alone would have been a misleading metric — we report F1, precision and recall, with the confusion matrix.

The BA cleaning is reused unchanged: 87,229 rows, same exclusions, same definitions, so the two subjects cannot disagree.

### 2. Why did you select these features and algorithms?

**Features:** everything available at the moment of booking — lead time, ADR, adults/children/babies, nights, previous cancellations, booking changes, special requests, parking spaces, deposit type, market segment, customer type, hotel, country (grouped to the top 10 plus "Other"). Two fields were excluded because they leak the outcome: `reservation_status` and `reservation_status_date`. `agent` and `company` were excluded as bare ID codes.

**Algorithms:** three, chosen to disagree usefully —
- **Logistic regression**: linear baseline, readable coefficients, defensible in a defense.
- **Decision tree** (depth capped at 8): shows where a single tree overfits.
- **Random forest** (200 trees): handles interactions and non-linearity without hand-built features.

No class weighting: it inflated probabilities badly (bookings that cancel 39% of the time were scored above 70%), and the deliverable is a probability, not just a ranking.

### 3. How did you divide training and testing data?

Chronologically, not randomly. Train on arrivals in 2015 and 2016 (55,597 bookings, 25.0% cancelled); test on 2017 (31,632 bookings, 31.9% cancelled). A random split would let the model learn from 2017 bookings and then be scored on other 2017 bookings — something a hotel never gets to do.

The cost: 2017 runs only to August, and it cancels more often than the training years, so the test is harder than a random split would be. That is the honest direction to err in. Cutoffs were also chosen on training data only, and the test set was scored once.

### 4. How did you prevent leakage and overfitting?

**Leakage:** the two status columns were excluded. ADR cap and country grouping were computed on the training data only, then applied to the test set. All preprocessing — encoding and scaling — sits inside a scikit-learn `Pipeline` / `ColumnTransformer`, so it is fitted on training folds and applied to test data, never fitted on test data.

**Overfitting:** the chronological split is the main defence. The decision tree is depth-capped at 8. The random forest averages 200 trees. Cutoffs are tuned on training F1, not test F1. And no class weighting was used: the demo's estimate combines the forest with the rate for comparable bookings, and a weighted model would have inflated both.

### 5. Which model performed best and why?

On the test year, logistic regression wins on F1, narrowly:

| Model | Cutoff | F1 | Precision | Recall |
|---|---|---|---|---|
| Logistic regression | 0.30 | 0.621 | 0.568 | 0.685 |
| Decision tree | 0.30 | 0.590 | 0.612 | 0.570 |
| Random forest | 0.42 | 0.572 | 0.650 | 0.510 |

At its cutoff the logistic model catches 6,924 of 10,106 cancellations while wrongly flagging 5,260 bookings.

Why it wins: the strongest signals are close to monotonic — longer lead time, higher price, more previous cancellations — which is exactly the shape a linear model captures once the categorical columns are one-hot encoded. The random forest is the most precise (0.650) but the least sensitive (0.510), so it misses more cancellations.

The gap between first and third is 0.049 F1, which is small enough that no model is disqualified on score alone — so we also consider calibration. That is why the live demo quotes the forest combined with the rate for comparable bookings: the quoted estimate matches what similar bookings actually did (53.4% against 53.5% at 10 days, 70.9% against 70.9% at 300 days), while either model alone would be off on some profiles (the forest alone scores 76.5% where comparable 100-day bookings cancelled 61.2%; the logistic model alone about 72% against 39%). F1 measures ranking at one cutoff; the demo needs a number the hotel can trust. Both statements are true, and we say both.

### 6. Can you modify an input and demonstrate the output?

Yes — three ways, depending on the room.

- **Notebook:** section 9 has ipywidgets sliders for hotel, lead time, ADR, adults, deposit and segment; the estimate updates as you move them.
- **HTML report** (`07_hotel_bookings_report.html`): the "Score a booking" calculator runs 60 of the forest's 200 trees in the browser, offline. Default profile — City Hotel, Online TA, no deposit, 2 adults, ADR 100, 100 days out — returns 61.5%, the same as the notebook, and comparable bookings actually cancelled 61.2%. The 300-day case is 70.8% on the page against 70.9% in the notebook.
- **Slides:** DS slide 19 holds one booking fixed and changes only lead time: 10 days → 53.4%, 300 days → 70.9%. Similar bookings cancelled 53.5% and 70.9% of the time.

Say "estimate" while demonstrating. The quoted number combines the forest's probability with the rate for comparable bookings, so on these profiles it matches what similar bookings actually did.

**If they ask why the two numbers differ by 0.3 points** (61.5% against 61.2%): they measure slightly different things. The 61.5% is the forest's score for one specific booking — the model also knows the country, month, price and guest count. The 61.2% is the average outcome of 2,663 similar bookings, not one booking. Those are not the same group, so a third of a point apart is expected rather than an error, and both round to about 61%. The cutoff and F1 use the model's ranking, not this number. If the panel wants one figure, say "about 61%" — it is right either way.

### 7. How can the organization use the model?

Four uses, all of which change a decision rather than just describing one:

1. **Score every booking at creation** and route the top band to a deposit or partial prepayment rule.
2. **Trigger re-confirmation** 30 days before arrival for bookings that were high risk at creation.
3. **Set overbooking levels** per month by combining the score with room value (ADR × nights), so capacity follows expected revenue, not headcount.
4. **Rank by expected value at risk**, so a €300 room night and a €70 room night are not treated the same.

Boundaries to state out loud: the model is an estimate from two hotels in 2015-2017, not a verdict on a guest; country is a feature, so using it to price or refuse bookings risks proxying nationality, which is discriminatory; and a risk score should change the contract, not the welcome. Before production it needs revalidation on newer data, monthly monitoring of the score distribution, and a fairness check by country and customer type.

---

## Numbers to have ready

| Item | Value |
|---|---|
| Original → cleaned | 119,390 → 87,229 (31,994 duplicates, 1 negative ADR, 166 zero-guest) |
| Cancellation rate | 27.5% (24,009 of 87,229) |
| Hotel | City 30.1% (53,274) · Resort 23.5% (33,955) |
| Segment | Online TA 35.4% (59% of bookings) · Corporate 12.1% |
| Lead time bands | 16.4% · 32.0% · 35.0% · 39.7% |
| ADR bands | 22.4% · 31.9% · 35.0% |
| Repeat vs first-time | 7.7% vs 28.3% |
| Special requests | none 33.3% · two or more 20.4% |
| Monthly high / low | August 32.2% · November 21.2% |
| Revenue (non-cancelled) | 22,967,612 · ADR mean 106.52 · median 98.20 |
| Train / test | 55,597 @ 25.0% · 31,632 @ 31.9% (2017) |
| Best model | Logistic regression, F1 0.621 / P 0.568 / R 0.685 at cutoff 0.30 |
| Demo estimate | 10 days 53.4% (actual 53.5%) · 300 days 70.9% (actual 70.9%) |
| Never-cancels baseline | 72.5% accuracy — the number any model must beat |
