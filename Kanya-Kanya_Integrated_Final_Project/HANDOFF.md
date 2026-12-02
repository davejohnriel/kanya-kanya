# HANDOFF: Integrated Final Project, Kanya-Kanya

Read this file first. It summarises everything done so far, the decisions made, and what remains.

## Project
- **Group:** Kanya-Kanya
- **Members:** Johnriel Dave L. Legara, Elaine Ena B. Villaluna, Kenth Escobal, Justine Xander Reyes
- **Course:** Integrated Final Project, Business Analytics and Data Science (UC Lapu-Lapu and Mandaue)
- **Topic:** Hotel bookings, cancellation analysis
- **Dataset:** Hotel Booking Demand (Antonio, de Almeida, and Nunes, 2019, Data in Brief 22, 41-49, https://doi.org/10.1016/j.dib.2018.11.126)
- **Grading:** Two 100-point subjects, each with a 30-minute presentation (15 talk, 5 demo, 10 questions)

## Repo
- GitHub: https://github.com/davejohnriel/kanya-kanya (branch `main`)
- Everything below is committed and pushed. Local working copy: `C:\Users\User\.config\freebuff-desktop\local-projects\53678b27-...`
- `skills/` is committed as a folder; the source `.zip` files are NOT tracked (`.gitignore`), so they exist on the original PC only
- `node_modules/` and `.freebuff/` are ignored. Rebuild the deck with `bun install` then `bun build/gen_ds_deck.js`
- Commit author is currently the placeholder `Kanya-Kanya <kanya-kanya@users.noreply.github.com>`. Run `git config user.name` / `user.email` before more commits if your name should be on them

## Files
| File | Purpose | Status |
|---|---|---|
| hotel_bookings.csv | Original data, 119,390 rows, 32 columns | Done |
| hotel_bookings_cleaned.csv | Cleaned data, 87,229 rows | Done |
| hotel_bookings_DS.ipynb | Colab notebook: cleaning, EDA, models, demo | RUNS END TO END, no errors. Verified 2 Dec 2026 on Python 3.15.2 (pandas 3.1.2, numpy 2.5.5, scikit-learn 1.9.1). Every number matches this file |
| BA_hotel_bookings.pptx | Business Analytics deck, 21 slides | Done (slides 15 to 17 are dashboard pages, slide 20 is conclusion) |
| DS_hotel_bookings.pptx | Data Science deck, 23 slides (new) | Built with pptxgenjs, same palette as BA deck. Structure-validated, NOT visually checked (no PowerPoint/LibreOffice on the build machine) |
| build/gen_ds_deck.js | Generator script for the DS deck | Done. Re-run it instead of hand-editing slides |
| dashboard_import_v2.xlsx | Google Sheets dashboard (import this) | Done, recalculated with zero errors |
| descriptive_report.md | Descriptive analytics report | Done |
| data_dictionary.md | 32-column data dictionary | Done |

## Key numbers (cleaned data, use these)
- Bookings: 87,229. Cancelled: 24,009. Cancellation rate: 27.5%
- ADR mean: 106.52. Revenue (non-cancelled): 22,967,612. Average lead time: 80.0 days
- City Hotel 30.1% cancelled (53,274 bookings). Resort Hotel 23.5% (33,955)
- Online TA 35.4% cancelled. Repeat guests 7.7%, first-time 28.3%
- Split: train (2015-2016) 55,597 bookings at 25.0% cancelled. Test (2017) 31,632 at 31.9%
- Special requests: none 33.3% cancelled (43,788 bookings); two or more 20.4% (14,465)
- Parking spaces requested: none 30.0%; one or more 0.0% (0 of 7,306 cancelled - treat as a predictor, not a rule)
- Correlation with is_canceled: lead_time 0.185, adr 0.127, required_car_parking_spaces -0.184, total_of_special_requests -0.121, booking_changes -0.093, is_repeated_guest -0.089
- Baseline to beat: predicting "never cancels" for every booking already scores 72.5% accuracy
- Country has 178 distinct levels in the cleaned file
- Note: 37% is the rate in the ORIGINAL file (with duplicates). Do not use it as the cleaned rate.

## Decisions (settled)
- Target: is_canceled
- Excluded from model: reservation_status, reservation_status_date (leak the outcome), agent, company (ID codes)
- Split: chronological. Train on arrival years 2015 and 2016, test on 2017
- Cleaning: remove exact duplicates (31,994), label blank company "Not applicable", agent "No agent", country "Unknown", fill children with 0, remove negative ADR (1) and zero-guest bookings (166 after de-duplication)
- Outliers: ADR capped at 99th percentile of TRAINING data for modelling only. Cleaned file keeps the original value
- Country: top 10 from training data, rest "Other"
- Models: logistic regression, decision tree, random forest. NO class weighting (it inflated probabilities)
- Cutoffs: chosen per model on TRAINING data only
- Metric: F1 primary, with precision, recall, confusion matrix

## Notebook run (verified, full execution)
- 119,390 rows loaded. Duplicates 31,994 removed -> 87,396. Negative ADR 1 and zero-guest 166 removed -> 87,229
- Train (55597, 32) at 25.0% cancelled. Test (31632, 32) at 31.9%
- ADR cap, 99th percentile of training data: 243.0
- Top 10 countries: PRT, GBR, FRA, ESP, DEU, ITA, IRL, NLD, BEL, BRA
- Cleaning is reproducible: the notebook's saved `hotel_bookings_cleaned.csv` equals the committed one in every cell value (the file hash differs only because of float text formatting)
- Confusion matrix, logistic regression at cutoff 0.30: TN 16,266, FP 5,260, FN 3,182, TP 6,924. Derived precision 0.568, recall 0.685, F1 0.621, accuracy 0.733
- Demo table output: lead time 10 days -> 48.5%, lead time 300 days -> 71.5% (so the DS deck slide 19 numbers are confirmed)
- Only warning: matplotlib cannot display figures in a headless run; charts still build. Harmless in Colab
- To rerun headless: `MPLBACKEND=Agg python -m nbclient hotel_bookings_DS.ipynb --execute --timeout=600`

## Model results (test set, 2017)
| Model | Cutoff | F1 | Precision | Recall |
|---|---|---|---|---|
| Logistic regression | 0.30 | 0.621 | 0.568 | 0.685 |
| Decision tree | 0.30 | 0.590 | 0.612 | 0.570 |
| Random forest | 0.42 | 0.572 | 0.650 | 0.510 |

- Logistic regression has the best F1 and is reported as the best model in the table
- Demo and examples use the RANDOM FOREST because its probabilities matched real rates for similar bookings. Logistic regression overshot them (about 72% vs 39% actual for a 10-day booking)
- Demo profile: City Hotel, Online TA, no deposit, 2 adults, ADR 100, typical values for other fields (training median and mode)
- Checks: 10 days ahead, RF 48.5% (similar bookings actually 42%). 100 days, RF 76.5% (actual 67% for 91-180 days). 300 days, RF 71.5% (actual 71%)

## Open decisions and tasks
1. ~~**Confirm the notebook in Colab.**~~ DONE locally: full execution, no errors, all numbers confirmed. Still worth one Run-All in Colab itself to be sure the hosted environment matches (same libraries, ipywidgets render).
2. ~~**Record final numbers** for the evaluation slides from the Colab output.~~ DONE: the deck uses 0.621 / 0.568 / 0.685 and the 48.5% / 71.5% demo pair, all reproduced by the run.
3. ~~**Build the Data Science deck (23 slides).**~~ DONE: `DS_hotel_bookings.pptx`, generated by `build/gen_ds_deck.js`. Same palette and fonts as the BA deck. Still needs a human pass in PowerPoint for visual overflow (see known issues).
4. **Cleaning documentation:** row counts and reason for each step (use the cleaning section of the notebook).
5. **Technical report:** preprocessing, models, evaluation, limitations.
6. **Group work split:** four people, one lead per subject, everyone reviews both.
7. **Defense prep:** BA defense questions (8) and DS defense questions (7) from the guidelines.
8. **Google Sheets dashboard:** import dashboard_import_v2.xlsx, widen cut-off column labels, check KPIs.

## Known issues and caveats
- 1,959 bookings have ADR = 0 (kept, may be complimentary stays). Mention on cleaning slide and limitations.
- Non Refund deposit type: 94.7% cancelled. Unusual, verify before presenting as a finding.
- The Undefined market segment (2 bookings) was removed from the dashboard tables for the chart.
- The source paper describes 31 variables; our file has 32 because `hotel` was added.
- Data is 2015 to 2017 only. 2017 is partial (January to August).
- Demo estimates are model estimates, not exact rates. Say so on the slide.
- The Kaggle dataset citation: the paper's DOI is 10.1016/j.dib.2018.11.126.
- The DS deck was never rendered. No PowerPoint, LibreOffice or PDF tools on the build machine, so layout was checked by geometry (all shapes in bounds, all XML valid) but nobody has seen the slides. Check slides 2, 10, 14 and 20 first: they have the densest cards.
- The demo numbers on DS slide 19 (48.5% and 71.5%) come from the earlier write-up, not from a fresh run. Confirm them in Colab.
- `build/preview_deck.js` is an unfinished local attempt to render the pptx to HTML. Not committed, not working.


## Skills to use (now unpacked in `skills/`, committed to the repo)
Read `skills/README.md` first. Then read the SKILL.md for each task before starting it:
- pptx: Data Science deck (23 slides, done; also for edits to BA_hotel_bookings.pptx)
- xlsx: any dashboard workbook change
- programmatic-eda, exploratory-data-analysis: EDA section
- data-catalog-entry: data_dictionary.md
- analysis-assumptions-log: cleaning documentation
- analysis-qa-checklist: final check of deck, notebook, workbook
- peer-review-template: group review
- scikit-learn, statistical-analysis: model and results write-up

## Rules for the next AI
- Use the cleaned numbers above. Never use 37% as the cleaned rate.
- Do not report the logistic regression's individual-booking probabilities; they overshoot.
- Read the relevant skill before producing a file (the pptx skill for slides, the xlsx skill for workbooks, the docx skill for Word).
- Keep explanations plain and direct. The user prefers short, clear answers and dislikes padding.
- Ask one question at a time when something is unclear.
