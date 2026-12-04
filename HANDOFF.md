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
- Teacher's guidelines are committed as `00_Integrated_Final_Project_Guidelines.txt` (text extracted from the PDF; the original PDF is not in the repo)
- Commit author is currently the placeholder `Kanya-Kanya <kanya-kanya@users.noreply.github.com>`. Run `git config user.name` / `user.email` before more commits if your name should be on them

## Folder layout

The deliverables are split by subject, because each is a separate 100-point submission with its own deliverables list. Each folder is self-contained: it holds the data it needs.

```
Kanya-Kanya_Integrated_Final_Project/
├── Business_Analytics/   BA deck, descriptive report, dashboard workbook, both CSVs,
│                         cleaning documentation, data dictionary
├── Data_Science/         DS deck, notebook, HTML report, both CSVs,
│                         cleaning documentation, data dictionary, technical report
├── Defense/              defense answers, presentation plan, presentation script (docx)
├── HANDOFF.md
└── 00_Integrated_Final_Project_Guidelines.txt
```

The two CSVs and the two Markdown references exist in both subject folders on purpose: `01_hotel_bookings.csv` and `02_hotel_bookings_cleaned.csv` are required deliverables in both, and each submission has to open on its own. The copies are byte-identical; git stores one blob for each.

Rebuild paths follow the new layout: `build/gen_ds_deck.js` writes to `Data_Science/`, and both report scripts read and write inside `Data_Science/`.

## Files
| File | Purpose | Status |
|---|---|---|
| Data_Science/01_hotel_bookings.csv (copy in Business_Analytics/) | Original data, 119,390 rows, 32 columns | Done |
| Data_Science/02_hotel_bookings_cleaned.csv (copy in Business_Analytics/) | Cleaned data, 87,229 rows | Done |
| Data_Science/05_hotel_bookings_DS.ipynb | Colab notebook: cleaning, EDA, models, demo | RUNS END TO END, no errors. Verified 2 Dec 2026 on Python 3.15.2 (pandas 3.1.2, numpy 2.5.5, scikit-learn 1.9.1). Every number matches this file. Outputs were re-saved by a 4 Dec 2026 headless run (the file had been saved without them) |
| Business_Analytics/07_BA_hotel_bookings.pptx | Business Analytics deck, 21 slides | Done (slides 15 to 17 are dashboard pages, slide 20 is conclusion) |
| Data_Science/08_DS_hotel_bookings.pptx | Data Science deck, 23 slides (new) | Built with pptxgenjs, same palette as BA deck. Structure-validated, NOT visually checked (no PowerPoint/LibreOffice on the build machine) |
| build/gen_ds_deck.js | Generator script for the DS deck | Done. Re-run it instead of hand-editing slides |
| Data_Science/07_hotel_bookings_report.html | Interactive HTML report, one offline file, 7.9 MB | Built and tested in a browser: the five-profile self-check passes exactly (worst difference 0) and the slider values match the notebook |
| build/export_web_assets.py | Recomputes every number, curve and confusion matrix in the report, and packs the forest | Done. Re-run instead of editing numbers |
| build/report_template.html | Report markup, CSS and JS with two placeholders | Done |
| build/build_report.py | Injects the payload and model into the template | Done |
| 00_Integrated_Final_Project_Guidelines.txt | Teacher's project guidelines (text of the PDF) | Reference, as given |
| Business_Analytics/06_dashboard_import_v2.xlsx | Google Sheets dashboard (import this) | Done, recalculated with zero errors |
| Business_Analytics/05_descriptive_report.md | Descriptive analytics report | Done |
| Business_Analytics/04_cleaning_and_transformation.md (copy in Data_Science/) | Cleaning and transformation documentation: row counts, reason per step, modelling-only transforms, assumptions log | Done |
| Defense/01_defense_answers.md | Defense answers: the 8 BA and 7 DS questions from the guidelines, with the verified numbers | Done |
| Defense/02_presentation_plan.md | Rubric coverage map, four-person speaking split with timings, demo scripts, Q&A routing, rehearsal plan, glossary | Done |
| Defense/03_presentation_script.docx | Word script to read from: per-speaker lines for both sessions, demo clicks, Q&A routing, the 10 numbers to memorise | Done, 4 pages |
| Data_Science/06_technical_report.md | Data Science technical report (problem, preprocessing, models, evaluation, limitations) | Done, written from the verified run |
| Business_Analytics/03_data_dictionary.md (copy in Data_Science/) | 32-column data dictionary | Done |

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
- Cleaning is reproducible: the notebook's saved `02_hotel_bookings_cleaned.csv` equals the committed one in every cell value (the file hash differs only because of float text formatting)
- Confusion matrix, logistic regression at cutoff 0.30: TN 16,266, FP 5,260, FN 3,182, TP 6,924. Derived precision 0.568, recall 0.685, F1 0.621, accuracy 0.733
- Demo table output: lead time 10 days -> 53.4% (comparable 53.5%), lead time 300 days -> 70.9% (comparable 70.9%)
- Only warning: matplotlib cannot display figures in a headless run; charts still build. Harmless in Colab
- To rerun headless: `MPLBACKEND=Agg python -m nbclient 05_hotel_bookings_DS.ipynb --execute --timeout=600`

## Model results (test set, 2017)
| Model | Cutoff | F1 | Precision | Recall |
|---|---|---|---|---|
| Logistic regression | 0.30 | 0.621 | 0.568 | 0.685 |
| Decision tree | 0.30 | 0.590 | 0.612 | 0.570 |
| Random forest | 0.42 | 0.572 | 0.650 | 0.510 |

- Logistic regression has the best F1 and is reported as the best model in the table
- Demo and examples use the RANDOM FOREST because its probabilities matched real rates for similar bookings. Logistic regression overshot them (about 72% vs 39% actual for a 10-day booking)
- Demo profile: City Hotel, Online TA, no deposit, 2 adults, ADR 100, typical values for other fields (training median and mode)
- Checks: 10 days ahead, estimate 53.4% (similar bookings 53.5%). 100 days, estimate 61.5% (actual 61.2%). 300 days, estimate 70.9% (actual 70.9%)

## HTML report (`07_hotel_bookings_report.html`)
- One self-contained file, 7.9 MB. No internet, no libraries, no build step to view it. Needs Chrome/Edge/Firefox or Safari 16.4+ (it uses `DecompressionStream`)
- Sections: hero KPIs, business problem, cleaning stepper (drag 119,390 to 87,229), five EDA tabs with hover counts, cutoff explorer, model table, risk calculator, limitations, references
- The calculator runs 60 of the notebook's 200 random forest trees. Trees are packed as int8 features / uint16 children / float32 thresholds and rates, gzipped and base64'd, then unpacked in the browser. Probabilities sit within about 2 points of the full forest
- Under the calculator: the observed cancellation rate for the same hotel, lead-time band, deposit type, market segment, guest count and zero special requests
- Browser checks done: the page's own self-check against sklearn passes on five profiles (0.4667, 0.7000, 0.9333, 0.0833, 0.6722); tabs, cutoff slider, model-row selection, preset chips and the cleaning slider all respond; no console errors; no horizontal overflow at 1280 px or 390 px
- NOT checked: hover tooltips, the scroll-triggered fade-ins and print layout. The preview panel was hidden, so scroll events never fired. A 2.6 s fallback reveals everything anyway
- Rebuild: `python build/export_web_assets.py` then `python build/build_report.py` (needs pandas, numpy, scikit-learn)
- Covers two guideline items directly: the live model demonstration ("Can you modify an input and demonstrate the output?") and, partly, the interactive dashboard deliverable. The Business Analytics dashboard is still `06_dashboard_import_v2.xlsx` in Google Sheets

## Open decisions and tasks
1. ~~**Confirm the notebook in Colab.**~~ DONE locally: full execution, no errors, all numbers confirmed. Still worth one Run-All in Colab itself to be sure the hosted environment matches (same libraries, ipywidgets render).
2. ~~**Record final numbers** for the evaluation slides from the Colab output.~~ DONE: the deck uses 0.621 / 0.568 / 0.685 and the 53.4% / 70.9% demo pair, all reproduced by the run.
3. ~~**Build the Data Science deck (23 slides).**~~ DONE: `08_DS_hotel_bookings.pptx`, generated by `build/gen_ds_deck.js`. Same palette and fonts as the BA deck. Still needs a human pass in PowerPoint for visual overflow (see known issues).
4. ~~**Cleaning documentation:** row counts and reason for each step (use the cleaning section of the notebook).~~ DONE: `04_cleaning_and_transformation.md`.
5. ~~**Technical report:** preprocessing, models, evaluation, limitations.~~ DONE: `06_technical_report.md`. Convert to PDF or Word only if the teacher asks for that format.
6. ~~**Group work split:** four people, one lead per subject, everyone reviews both.~~ DONE: `02_presentation_plan.md`, Part B (per-slide speakers and timings).
7. ~~**Defense prep:** BA defense questions (8) and DS defense questions (7) from the guidelines.~~ DONE: `01_defense_answers.md`.
8. **Google Sheets dashboard:** import 06_dashboard_import_v2.xlsx, widen cut-off column labels, check KPIs.
9. **Report pass in a real browser window:** hover the charts, scroll through the fades, and print to PDF once to confirm the layout. The live report is `07_hotel_bookings_report.html`.

## Known issues and caveats
- 1,643 bookings in the CLEANED file have ADR = 0 (1,959 in the raw file). Kept, may be complimentary stays. Mention on cleaning slide and limitations.
- Non Refund deposit type: 94.7% cancelled. Unusual, verify before presenting as a finding.
- The Undefined market segment (2 bookings) was removed from the dashboard tables for the chart.
- The source paper describes 31 variables; our file has 32 because `hotel` was added.
- Data is 2015 to 2017 only. 2017 is partial (January to August).
- Demo estimates are model estimates, not exact rates. Say so on the slide.
- The Kaggle dataset citation: the paper's DOI is 10.1016/j.dib.2018.11.126.
- ~~The DS deck was never rendered.~~ Both decks have now been rendered slide by slide in PowerPoint (3 Dec 2026). DS fixes: slide 13 chart labels no longer collide with the bars, slide 21 ADR-0 count corrected to 1,643, slide 23 DOI moved to its own line. BA fix: slide 10 now states range, variance and why mode is not reported. Both decks are visually clean.
- The demo numbers on DS slide 19 (53.4% and 70.9%) come from the combined estimate and are confirmed by the 4 Dec 2026 headless run; still worth one Run-All in Colab for the hosted environment.
- `build/preview_deck.js` is an unfinished local attempt to render the pptx to HTML. Not committed, not working.
- The report is 7.9 MB because the model is embedded in it. For a smaller file change `estimators_[:60]` to `[:40]` in `build/export_web_assets.py` and rebuild (about a third smaller; the 60-tree numbers drift a little further from the 200-tree values).
- The report quotes the forest combined with comparable bookings. For a 100-day City Hotel Online TA booking the forest alone scores 76.5% and the quote is 61.5% where comparable bookings cancel 61.2%; the 40-booking weight is documented in the technical report, Section 9.


## Skills to use (now unpacked in `skills/`, committed to the repo)
Read `skills/README.md` first. Then read the SKILL.md for each task before starting it:
- pptx: Data Science deck (23 slides, done; also for edits to 07_BA_hotel_bookings.pptx)
- xlsx: any dashboard workbook change
- programmatic-eda, exploratory-data-analysis: EDA section
- data-catalog-entry: 03_data_dictionary.md
- analysis-assumptions-log: cleaning documentation
- analysis-qa-checklist: final check of deck, notebook, workbook
- peer-review-template: group review
- scikit-learn, statistical-analysis: model and results write-up

## Picking this up without the PC
- Everything is on GitHub, `main`. Clone it and read this file first; nothing important lives only on the old machine.
- Works with only a browser or a phone: reading and editing the Markdown files, viewing the decks and the HTML report (GitHub can preview it, or download and open it), reviewing numbers against this file.
- Needs a computer: running the notebook, rebuilding the decks (`bun build/gen_ds_deck.js`), rebuilding the HTML report (`python build/export_web_assets.py`, `python build/build_report.py`), and the Google Sheets import check.
- The HTML report opens straight from the repo with no install; the decks need PowerPoint, LibreOffice or Google Slides.
- Remaining work in priority order: (1) Google Sheets dashboard import check (a demo depends on it), (2) one Colab Run-All of the notebook (the other demo depends on it), (3) rehearse `02_presentation_plan.md`. Documentation, defense answers and the speaking split are written; everything else is built.

## Rules for the next AI
- Use the cleaned numbers above. Never use 37% as the cleaned rate.
- Do not report the logistic regression's individual-booking probabilities; they overshoot.
- Read the relevant skill before producing a file (the pptx skill for slides, the xlsx skill for workbooks, the docx skill for Word).
- Keep explanations plain and direct. The user prefers short, clear answers and dislikes padding.
- Ask one question at a time when something is unclear.
