const pptxgen = require("pptxgenjs");

const NAVY = "1B2A41";
const INK = "1F2933";
const TEAL = "028090";
const MINT = "02C39A";
const MIST = "F2F6F8";
const MUTED = "5B6770";
const WHITE = "FFFFFF";
const ICE = "CADCFC";
const PALE = "D7E3EA";

const HEAD = "Cambria";
const BODY = "Calibri";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Kanya-Kanya";
pres.company = "UC Lapu-Lapu and Mandaue";
pres.title = "Hotel Booking Cancellations - Data Science";
pres.subject = "Integrated Final Project, Part II";

// ---------- layout masters (frames only, no placeholders) ----------
pres.defineSlideMaster({
  title: "LIGHT",
  background: { color: WHITE },
  objects: [
    { text: { text: "Kanya-Kanya  |  Data Science", options: { x: 0.65, y: 7.02, w: 6, h: 0.3, fontFace: BODY, fontSize: 10, color: MUTED, margin: 0, isTextBox: true } } },
  ],
  slideNumber: { x: 12.1, y: 7.02, w: 0.55, h: 0.3, fontFace: BODY, fontSize: 10, color: MUTED, align: "right" },
});

pres.defineSlideMaster({
  title: "DARK",
  background: { color: NAVY },
  objects: [
    { text: { text: "Kanya-Kanya  |  Data Science", options: { x: 0.65, y: 7.02, w: 6, h: 0.3, fontFace: BODY, fontSize: 10, color: ICE, margin: 0, isTextBox: true } } },
  ],
  slideNumber: { x: 12.1, y: 7.02, w: 0.55, h: 0.3, fontFace: BODY, fontSize: 10, color: ICE, align: "right" },
});

// ---------- helpers ----------
const title = (s, t) => {
  s.addText(t, { x: 0.65, y: 0.42, w: 12, h: 0.7, fontFace: HEAD, fontSize: 32, bold: true, color: NAVY, margin: 0, isTextBox: true });
};
const kicker = (s, t) => {
  s.addText(t.toUpperCase(), { x: 0.65, y: 0.24, w: 9, h: 0.25, fontFace: BODY, fontSize: 10, bold: true, color: TEAL, charSpacing: 1.5, margin: 0, isTextBox: true });
};
const lead = (s, t, y = 1.2) => {
  s.addText(t, { x: 0.65, y, w: 11.9, h: 0.45, fontFace: BODY, fontSize: 15, color: MUTED, margin: 0, isTextBox: true });
};
const note = (s, t, y = 6.2) => {
  s.addText(t, { x: 0.65, y, w: 11.9, h: 0.5, fontFace: BODY, fontSize: 11, italic: true, color: MUTED, margin: 0, isTextBox: true });
};

const card = (s, x, y, w, h, fill = MIST) => {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill, width: 0 }, shadow: { type: "outer", color: "9AA5B1", opacity: 0.18, blur: 8, offset: 2, angle: 90 } });
};

const kpi = (s, x, y, w, value, label, color = NAVY, vsize = 34) => {
  s.addText(value, { x, y, w, h: 0.62, fontFace: HEAD, fontSize: vsize, bold: true, color, margin: 0, isTextBox: true });
  s.addText(label, { x, y: y + 0.6, w, h: 0.5, fontFace: BODY, fontSize: 11, color: MUTED, margin: 0, isTextBox: true });
};

const bullets = (s, x, y, w, h, items, size = 15, color = INK) => {
  s.addText(
    items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i !== items.length - 1 } })),
    { x, y, w, h, fontFace: BODY, fontSize: size, color, margin: 0, paraSpaceAfter: 10, isTextBox: true, valign: "top" }
  );
};

const chip = (s, x, y, w, text, color = TEAL) => {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h: 0.42, rectRadius: 0.2, fill: { color }, line: { color, width: 0 } });
  s.addText(text, { x, y, w, h: 0.42, fontFace: BODY, fontSize: 12, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, isTextBox: true });
};

const table = (s, x, y, w, rows, colW, fontSize = 12) => {
  s.addTable(rows, {
    x, y, w, colW,
    border: { type: "solid", color: PALE, pt: 1 },
    fontFace: BODY, fontSize, color: INK,
    fill: { color: WHITE },
    rowH: 0.34,
    valign: "middle",
    margin: 0.06,
  });
};

// =========================================================
// 1. TITLE
// =========================================================
{
  const s = pres.addSlide({ masterName: "DARK" });
  // motif: soft overlapping circles
  s.addShape(pres.ShapeType.ellipse, { x: 10.1, y: -1.4, w: 4.6, h: 4.6, fill: { color: "22364F" }, line: { color: "22364F", width: 0 } });
  s.addShape(pres.ShapeType.ellipse, { x: 11.4, y: 4.6, w: 3.4, h: 3.4, fill: { color: "123A4A" }, line: { color: "123A4A", width: 0 } });
  s.addShape(pres.ShapeType.ellipse, { x: 11.05, y: 2.35, w: 0.55, h: 0.55, fill: { color: MINT }, line: { color: MINT, width: 0 } });

  s.addText("DATA SCIENCE  ·  PART II", { x: 0.85, y: 1.05, w: 8, h: 0.3, fontFace: BODY, fontSize: 12, bold: true, color: MINT, charSpacing: 2, margin: 0, isTextBox: true });
  s.addText("Hotel Booking Cancellations", { x: 0.85, y: 1.5, w: 9.6, h: 1.0, fontFace: HEAD, fontSize: 48, bold: true, color: WHITE, margin: 0, isTextBox: true });
  s.addText("Predicting which bookings will cancel, and what that risk is worth", { x: 0.85, y: 2.55, w: 9.2, h: 1.0, fontFace: BODY, fontSize: 20, color: ICE, margin: 0, isTextBox: true });

  s.addShape(pres.ShapeType.roundRect, { x: 0.85, y: 3.75, w: 1.5, h: 0.05, rectRadius: 0, fill: { color: TEAL }, line: { color: TEAL, width: 0 } });

  s.addText("Kanya-Kanya", { x: 0.85, y: 4.05, w: 6, h: 0.4, fontFace: BODY, fontSize: 16, bold: true, color: WHITE, margin: 0, isTextBox: true });
  s.addText("Johnriel Dave L. Legara  ·  Elaine Ena B. Villaluna  ·  Kenth Escobal  ·  Justine Xander Reyes", { x: 0.85, y: 4.45, w: 10, h: 0.4, fontFace: BODY, fontSize: 12, color: ICE, margin: 0, isTextBox: true });
  s.addText("Integrated Final Project  ·  UC Lapu-Lapu and Mandaue", { x: 0.85, y: 4.85, w: 10, h: 0.4, fontFace: BODY, fontSize: 12, color: "9FB3C8", margin: 0, isTextBox: true });
}

// =========================================================
// 2. BA RECAP
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Where Part I left us");
  title(s, "The descriptive work found clear patterns");
  lead(s, "Part I measured what happened. Part II asks whether a single booking's risk can be predicted before it arrives.");

  const xs = [0.65, 3.72, 6.79, 9.86];
  const vals = [["87,229", "clean bookings"], ["27.5%", "cancelled (24,009)"], ["106.52", "average daily rate"], ["22.97M", "revenue kept"]];
  vals.forEach((v, i) => {
    card(s, xs[i], 1.85, 2.77, 1.45, i === 1 ? "E7F2F4" : MIST);
    kpi(s, xs[i] + 0.25, 2.0, 2.3, v[0], v[1], i === 1 ? TEAL : NAVY, 30);
  });

  s.addText("Risk is not spread evenly", { x: 0.65, y: 3.6, w: 5.6, h: 0.4, fontFace: HEAD, fontSize: 17, bold: true, color: NAVY, margin: 0, isTextBox: true });
  bullets(s, 0.65, 4.05, 5.8, 2.2, [
    "July and August cancel at about 32%, November at 21%",
    "Online TA books 59% of bookings and cancels at 35.4%",
    "Lead times beyond 180 days cancel at 39.7%",
    "Repeat guests cancel at 7.7%, first-timers at 28.3%",
  ], 14);

  card(s, 6.85, 3.55, 5.8, 2.55, MIST);
  s.addText("Why a model, not another chart", { x: 7.15, y: 3.75, w: 5.2, h: 0.4, fontFace: HEAD, fontSize: 17, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Every pattern above is an average. A front-desk manager cannot act on an average, they act on one booking at a time. A model turns those patterns into a risk score attached to the booking in front of them.", { x: 7.15, y: 4.2, w: 5.2, h: 1.7, fontFace: BODY, fontSize: 13.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 3. PREDICTION PROBLEM
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "The prediction problem");
  title(s, "Given a booking, how likely is it to cancel?");
  lead(s, "A supervised binary classification problem, framed at the moment the booking is made.");

  card(s, 0.65, 1.85, 6.0, 3.05, MIST);
  s.addText("What we predict", { x: 0.95, y: 2.05, w: 5.4, h: 0.4, fontFace: HEAD, fontSize: 18, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Target variable: is_canceled", { x: 0.95, y: 2.5, w: 5.4, h: 0.35, fontFace: "Consolas", fontSize: 14, bold: true, color: TEAL, margin: 0, isTextBox: true });
  bullets(s, 0.95, 2.95, 5.4, 1.8, [
    "1 = the booking was cancelled",
    "0 = the guest arrived",
    "Output is a probability from 0 to 1, not a yes or no",
  ], 14);

  card(s, 6.95, 1.85, 5.7, 3.05, "E7F2F4");
  s.addText("Why probability first", { x: 7.25, y: 2.05, w: 5.1, h: 0.4, fontFace: HEAD, fontSize: 18, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("A probability lets the hotel choose its own threshold. A cheap room at a quiet resort might tolerate 30% risk; a suite on a sold-out weekend might not. We pick a cutoff from the data, but the business keeps the dial.", { x: 7.25, y: 2.55, w: 5.1, h: 2.1, fontFace: BODY, fontSize: 13.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  s.addText("Constrain: only information a hotel has when the booking is made. Anything recorded afterwards is leakage.", { x: 0.65, y: 5.25, w: 11.9, h: 0.6, fontFace: BODY, fontSize: 13, italic: true, color: TEAL, margin: 0, isTextBox: true });
}

// =========================================================
// 4. OBJECTIVES
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Objectives");
  title(s, "Four things this analysis has to deliver");
  lead(s, "General objective: build and evaluate a model that flags high-risk bookings early enough to act on.");

  const items = [
    ["01", "Prepare", "Clean the data, justify every exclusion, and keep one honest, reproducible cleaning path."],
    ["02", "Explain", "Show which booking characteristics carry the signal, and how strongly."],
    ["03", "Predict", "Train three classifiers and test them on a later year the models have never seen."],
    ["04", "Decide", "Turn the score into a policy the hotel can run, and state what the model cannot do."],
  ];
  const xs = [0.65, 3.72, 6.79, 9.86];
  items.forEach((it, i) => {
    card(s, xs[i], 1.95, 2.77, 2.9, MIST);
    s.addText(it[0], { x: xs[i] + 0.22, y: 2.1, w: 1.0, h: 0.45, fontFace: HEAD, fontSize: 20, bold: true, color: MINT, margin: 0, isTextBox: true });
    s.addText(it[1], { x: xs[i] + 0.22, y: 2.6, w: 2.3, h: 0.4, fontFace: HEAD, fontSize: 18, bold: true, color: NAVY, margin: 0, isTextBox: true });
    s.addText(it[2], { x: xs[i] + 0.22, y: 3.05, w: 2.33, h: 1.6, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });

  s.addText("The deliverable is not the highest F1. It is a model whose mistakes the hotel can afford.", { x: 0.65, y: 5.2, w: 11.9, h: 0.5, fontFace: BODY, fontSize: 14, italic: true, color: TEAL, margin: 0, isTextBox: true });
}

// =========================================================
// 5. DATASET
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Dataset");
  title(s, "Two Portuguese hotels, 26 months of arrivals");
  lead(s, "Hotel Booking Demand (Antonio, de Almeida and Nunes, 2019), the same file used in Part I.");

  card(s, 0.65, 1.85, 6.1, 1.5, MIST);
  kpi(s, 0.9, 1.98, 2.6, "119,390", "raw rows  ·  32 columns");
  kpi(s, 3.6, 1.98, 2.9, "87,229", "rows after cleaning", TEAL);

  s.addText("One row is one booking, not one guest", { x: 0.65, y: 3.55, w: 6.1, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Arrivals run from July 2015 to August 2017. 2017 stops in August, so the last year is partial: a limitation we carry into the evaluation.", { x: 0.65, y: 3.95, w: 6.1, h: 1.2, fontFace: BODY, fontSize: 13, color: INK, margin: 0, isTextBox: true, valign: "top" });

  // split table
  s.addText("Chronological split", { x: 7.1, y: 1.85, w: 5.5, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  table(s, 7.1, 2.25, 5.5, [
    [{ text: "Set", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Arrival years", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Rows", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Cancel rate", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["Train", "2015 - 2016", "55,597", "25.0%"],
    ["Test", "2017 (Jan - Aug)", "31,632", "31.9%"],
  ], [1.2, 1.9, 1.2, 1.2], 12);

  s.addText("The test set cancels more often than the training set, so the model is judged on a harder year than it learned from.", { x: 7.1, y: 3.6, w: 5.5, h: 1.1, fontFace: BODY, fontSize: 12.5, italic: true, color: MUTED, margin: 0, isTextBox: true, valign: "top" });

  note(s, "Source: Antonio, N., de Almeida, A. and Nunes, L. (2019). Hotel booking demand datasets. Data in Brief, 22, 41-49.", 5.9);
}

// =========================================================
// 6. PREPROCESSING
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Preprocessing");
  title(s, "Cleaning: what was done, and how many rows it touched");
  lead(s, "119,390 rows became 87,229. Every step below is reproducible from the notebook.");

  const rows = [
    [{ text: "Step", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Decision", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Rows", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["Exact duplicate rows", "Removed (no booking ID to tell copies apart)", "31,994"],
    ["Missing company", 'Label "Not applicable"', "112,593"],
    ["Missing agent", 'Label "No agent"', "16,340"],
    ["Missing country", 'Label "Unknown"', "488"],
    ["Missing children", "Filled with 0", "4"],
    ["Negative ADR", "Removed (impossible price)", "1"],
    ["Zero-guest bookings", "Removed (no one to stay)", "166"],
    ["ADR of 0", "Kept (likely complimentary stays)", "1,959"],
  ];
  table(s, 0.65, 1.8, 7.9, rows, [2.5, 4.1, 1.3], 11.5);

  card(s, 8.85, 1.8, 3.8, 2.2, MIST);
  s.addText("Why label instead of drop", { x: 9.1, y: 1.98, w: 3.3, h: 0.6, fontFace: HEAD, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("A blank company usually means no company booked. Deleting those rows would remove most direct guests and bias the cancellation rate downward.", { x: 9.1, y: 2.5, w: 3.3, h: 1.4, fontFace: BODY, fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });

  card(s, 8.85, 4.2, 3.8, 1.65, "E7F2F4");
  s.addText("Duplicates are the big one", { x: 9.1, y: 4.35, w: 3.3, h: 0.35, fontFace: HEAD, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("31,994 exact copies is 27% of the file. Without a booking ID we cannot prove they are separate bookings, and keeping them would over-weight whoever duplicated most.", { x: 9.1, y: 4.72, w: 3.3, h: 1.05, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 7. FEATURE ENGINEERING / SELECTION
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Feature engineering");
  title(s, "19 predictor columns, 4 deliberately left out");
  lead(s, "Features stay close to what the hotel actually records. No invented variables, no information from the future.");

  const rows = [
    [{ text: "Numeric (11)", options: { bold: true, color: WHITE, fill: { color: TEAL } } }, { text: "Categorical (8)", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    ["lead_time, adr, adults, children, babies", "hotel, meal, market_segment"],
    ["stays_in_weekend_nights, stays_in_week_nights", "distribution_channel, deposit_type"],
    ["previous_cancellations, booking_changes", "customer_type, arrival_date_month"],
    ["total_of_special_requests, required_car_parking_spaces", "country (top 10, rest Other)"],
  ];
  table(s, 0.65, 1.8, 7.6, rows, [3.8, 3.8], 11.5);

  s.addText("Excluded, and why", { x: 8.65, y: 1.8, w: 4.0, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  const ex = [
    ["reservation_status", "records the outcome, so it leaks the answer"],
    ["reservation_status_date", "same leak, dated after arrival"],
    ["agent", "an ID code, not a behaviour"],
    ["company", "an ID code, mostly blank"],
  ];
  ex.forEach((e, i) => {
    const y = 2.2 + i * 1.02;
    card(s, 8.65, y, 4.0, 0.88, MIST);
    s.addText(e[0], { x: 8.85, y: y + 0.1, w: 3.6, h: 0.3, fontFace: "Consolas", fontSize: 11.5, bold: true, color: NAVY, margin: 0, isTextBox: true });
    s.addText(e[1], { x: 8.85, y: y + 0.38, w: 3.6, h: 0.42, fontFace: BODY, fontSize: 10.5, color: MUTED, margin: 0, isTextBox: true });
  });

  s.addText("Country is reduced to the 10 most common origins from the training set, everything else becomes \"Other\", so the encoded matrix stays manageable.", { x: 0.65, y: 4.65, w: 7.6, h: 0.8, fontFace: BODY, fontSize: 12, italic: true, color: MUTED, margin: 0, isTextBox: true });
}

// =========================================================
// 8. ENCODING
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Encoding");
  title(s, "Text categories became indicator columns");
  lead(s, "OneHotEncoder turns each category level into its own 0/1 column. No order is implied, because there is no order.");

  // before / after visual
  card(s, 0.65, 1.9, 5.0, 1.75, MIST);
  s.addText("Before", { x: 0.9, y: 2.05, w: 4.5, h: 0.3, fontFace: HEAD, fontSize: 14, bold: true, color: MUTED, margin: 0, isTextBox: true });
  s.addText("hotel = \"City Hotel\"\nmeal = \"BB\"\nmarket_segment = \"Online TA\"", { x: 0.9, y: 2.4, w: 4.5, h: 1.1, fontFace: "Consolas", fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });

  s.addText("→", { x: 5.75, y: 2.55, w: 0.6, h: 0.5, fontFace: HEAD, fontSize: 24, bold: true, color: TEAL, align: "center", margin: 0, isTextBox: true });

  card(s, 6.4, 1.9, 6.25, 1.75, "E7F2F4");
  s.addText("After", { x: 6.65, y: 2.05, w: 5.8, h: 0.3, fontFace: HEAD, fontSize: 14, bold: true, color: TEAL, margin: 0, isTextBox: true });
  s.addText("hotel_CityHotel = 1,  hotel_ResortHotel = 0\nmeal_BB = 1,  meal_HB = 0,  meal_SC = 0 ...\nsegment_OnlineTA = 1,  segment_Direct = 0 ...", { x: 6.65, y: 2.4, w: 5.8, h: 1.1, fontFace: "Consolas", fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  bullets(s, 0.65, 3.95, 5.8, 2.1, [
    "One setting matters: handle_unknown=\"ignore\"",
    "If the test year contains a category the training year never saw, the encoder outputs zeros instead of crashing",
    "That keeps the pipeline runnable in production, where new booking channels do appear",
  ], 13);

  card(s, 6.85, 3.95, 5.8, 1.85, MIST);
  s.addText("Why not label encoding", { x: 7.1, y: 4.1, w: 5.3, h: 0.35, fontFace: HEAD, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Numbering market segments 0 to 6 would tell the model that \"Direct\" is four units more than \"Corporate\". That distance is meaningless and logistic regression would use it as a real magnitude.", { x: 7.1, y: 4.5, w: 5.3, h: 1.15, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 9. SCALING
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Scaling");
  title(s, "Only one of the three models needs it");
  lead(s, "StandardScaler puts every numeric column on the same footing, and it is fitted on the training data alone.");

  card(s, 0.65, 1.9, 5.9, 2.6, "E7F2F4");
  s.addText("Logistic regression: yes", { x: 0.9, y: 2.05, w: 5.4, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: TEAL, margin: 0, isTextBox: true });
  s.addText("The model multiplies each feature by a coefficient. Lead time runs to 737 days, adr to the hundreds, babies to 10. Unscaled, the coefficients are not comparable and the solver converges slowly.", { x: 0.9, y: 2.5, w: 5.4, h: 1.8, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  card(s, 6.75, 1.9, 5.9, 2.6, MIST);
  s.addText("Trees: no", { x: 7.0, y: 2.05, w: 5.4, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("A decision tree splits on thresholds (\"lead_time <= 30\"). Rescaling a column changes nothing about where those splits fall, so the tree and the forest use the numbers as they are.", { x: 7.0, y: 2.5, w: 5.4, h: 1.8, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  s.addText("Fit on train, transform test", { x: 0.65, y: 4.75, w: 11.9, h: 0.4, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("The scaler learns the mean and standard deviation from 2015-2016 only. If it saw 2017 first, the test set would influence the training pipeline, which is a quiet form of leakage. Inside a scikit-learn Pipeline this ordering is enforced automatically.", { x: 0.65, y: 5.15, w: 11.9, h: 1.0, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 10. INTEGRATION / REDUCTION
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Integration and reduction");
  title(s, "One pipeline, from raw row to risk score");
  lead(s, "ColumnTransformer routes each column to the right step, then the model receives a single matrix.");

  const steps = [
    ["Raw booking", "19 predictor columns"],
    ["ColumnTransformer", "scale 11 numeric,\none-hot 8 categorical"],
    ["Model", "logistic / tree / forest"],
    ["Risk score", "0 to 1 per booking"],
  ];
  const xs = [0.65, 3.65, 6.65, 9.65];
  steps.forEach((st, i) => {
    card(s, xs[i], 2.0, 2.7, 1.45, i === 1 ? "E7F2F4" : MIST);
    s.addText(st[0], { x: xs[i] + 0.2, y: 2.12, w: 2.3, h: 0.35, fontFace: HEAD, fontSize: 13.5, bold: true, color: i === 1 ? TEAL : NAVY, margin: 0, isTextBox: true });
    s.addText(st[1], { x: xs[i] + 0.2, y: 2.5, w: 2.3, h: 0.85, fontFace: BODY, fontSize: 11, color: INK, margin: 0, isTextBox: true, valign: "top" });
    if (i < 3) s.addText("→", { x: xs[i] + 2.72, y: 2.55, w: 0.25, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: TEAL, margin: 0, isTextBox: true });
  });

  s.addText("Reduction happened in two places", { x: 0.65, y: 3.85, w: 6.0, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  bullets(s, 0.65, 4.25, 6.0, 1.9, [
    "Country cut from 178 levels to 11 (top 10 plus Other)",
    "Four leaky or meaningless columns dropped before any model saw them",
  ], 13);

  s.addText("Why the pipeline matters", { x: 7.0, y: 3.85, w: 5.6, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Every step is fitted in the right order on the right data, and the whole thing can be saved and reloaded. The demo and the two example bookings run through this same object, so the numbers on the next slides come from the shipped pipeline, not from a separate script.", { x: 7.0, y: 4.25, w: 5.6, h: 1.8, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 11. EDA
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Exploratory analysis");
  title(s, "Demand peaks in summer, and so does the risk");
  lead(s, "Cancellation rate by arrival month across all cleaned bookings.");

  s.addChart(pres.ChartType.line, [
    { name: "Cancellation rate", labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], values: [22.1, 23.2, 24.4, 30.5, 29.3, 30.3, 31.8, 32.2, 24.6, 23.7, 21.2, 26.9] },
  ], {
    x: 0.65, y: 1.8, w: 8.2, h: 4.5,
    showTitle: true, title: "Cancellation rate by month (%)",
    titleFontFace: "+mn-lt", titleFontSize: 13, titleColor: NAVY,
    showLegend: false,
    chartColors: [TEAL],
    lineSize: 3,
    lineDataSymbol: "circle", lineDataSymbolSize: 7,
    showValue: false,
    catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 11, catAxisLabelColor: MUTED,
    valAxisLabelFontFace: "+mn-lt", valAxisLabelFontSize: 11, valAxisLabelColor: MUTED,
    valAxisMinVal: 15, valAxisMaxVal: 35,
    valGridLine: { color: PALE, size: 1 },
    catGridLine: { style: "none" },
    valAxisLineShow: false, catAxisLineShow: false,
  });

  card(s, 9.15, 1.9, 3.5, 2.1, MIST);
  kpi(s, 9.35, 2.02, 3.1, "32.2%", "August, the peak month", TEAL, 30);
  s.addText("November sits at 21.2%, an 11-point swing across the year.", { x: 9.35, y: 3.25, w: 3.1, h: 0.7, fontFace: BODY, fontSize: 11, color: INK, margin: 0, isTextBox: true });

  s.addText("Bookings also peak then, so the two move together: more volume, more cancellations, and a higher share of them.", { x: 9.15, y: 4.25, w: 3.5, h: 1.3, fontFace: BODY, fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 12. PATTERNS
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Patterns");
  title(s, "Lead time is the strongest behavioural signal");
  lead(s, "Cancellation rate by lead-time band, all cleaned bookings. The bands are the same ones used in Part I.");

  s.addChart(pres.ChartType.bar, [
    { name: "Cancellation rate", labels: ["0-30 days", "31-90 days", "91-180 days", "180+ days"], values: [16.4, 32.0, 35.0, 39.7] },
  ], {
    x: 0.65, y: 1.85, w: 6.9, h: 4.2,
    barDir: "col",
    showTitle: true, title: "Cancellation rate by lead time (%)",
    titleFontFace: "+mn-lt", titleFontSize: 13, titleColor: NAVY,
    showLegend: false,
    chartColors: [TEAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontFace: "+mn-lt", dataLabelFontSize: 12, dataLabelColor: NAVY, dataLabelFormatCode: '0.0"%"',
    catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 11, catAxisLabelColor: MUTED,
    valAxisLabelFontFace: "+mn-lt", valAxisLabelFontSize: 11, valAxisLabelColor: MUTED,
    valAxisMinVal: 0, valAxisMaxVal: 45,
    valGridLine: { color: PALE, size: 1 }, catGridLine: { style: "none" },
    valAxisLineShow: false, catAxisLineShow: false,
  });

  const rows = [
    ["Hotel", "City 30.1%  |  Resort 23.5%"],
    ["Segment", "Online TA 35.4%  |  Corporate 12.1%"],
    ["Guest type", "Repeat 7.7%  |  First-time 28.3%"],
    ["Deposit", "No Deposit 26.7%  |  Non Refund 94.7%"],
  ];
  rows.forEach((r, i) => {
    const y = 1.95 + i * 1.02;
    card(s, 7.8, y, 4.85, 0.86, MIST);
    s.addText(r[0], { x: 8.0, y: y + 0.08, w: 4.5, h: 0.3, fontFace: BODY, fontSize: 10.5, bold: true, color: TEAL, margin: 0, isTextBox: true });
    s.addText(r[1], { x: 8.0, y: y + 0.36, w: 4.5, h: 0.42, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true });
  });

  note(s, "The Non Refund rate comes from only 1,038 bookings and is flagged in the limitations, not presented as a policy finding.", 6.35);
}

// =========================================================
// 13. CORRELATION
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Correlation");
  title(s, "No single column carries the decision");
  lead(s, "Pearson correlation of each numeric feature with is_canceled. Weak on its own, useful together.");

  s.addChart(pres.ChartType.bar, [
    { name: "Correlation with is_canceled", labels: ["lead_time", "adr", "stays_in_week_nights", "adults", "previous_cancellations", "booking_changes", "is_repeated_guest", "total_of_special_requests", "required_car_parking_spaces"], values: [0.185, 0.127, 0.084, 0.08, 0.052, -0.093, -0.089, -0.121, -0.184] },
  ], {
    x: 0.65, y: 1.8, w: 8.3, h: 4.5,
    barDir: "bar",
    showTitle: true, title: "Correlation with cancellation (linear)",
    titleFontFace: "+mn-lt", titleFontSize: 13, titleColor: NAVY,
    showLegend: false,
    chartColors: [INK],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontFace: "+mn-lt", dataLabelFontSize: 10, dataLabelColor: MUTED, dataLabelFormatCode: "0.00",
    catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 10.5, catAxisLabelColor: INK,
    valAxisLabelFontFace: "+mn-lt", valAxisLabelFontSize: 10, valAxisLabelColor: MUTED,
    valAxisMinVal: -0.3, valAxisMaxVal: 0.3,
    catAxisLabelPos: "low",
    valGridLine: { color: PALE, size: 1 }, catGridLine: { style: "none" },
    valAxisLineShow: false, catAxisLineShow: false,
  });

  card(s, 9.2, 1.95, 3.45, 2.35, MIST);
  s.addText("Read this carefully", { x: 9.4, y: 2.08, w: 3.05, h: 0.35, fontFace: HEAD, fontSize: 14, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("The strongest value is 0.19. Correlation only sees straight-line relationships, and it hides the categorical columns entirely, which is where segment and deposit sit.", { x: 9.4, y: 2.45, w: 3.05, h: 1.7, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  s.addText("Negative values are signal too: more parking requests, more special requests and repeat stays all point to arrival, not cancellation.", { x: 9.2, y: 4.5, w: 3.45, h: 1.3, fontFace: BODY, fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 14. FEATURE RELATIONSHIPS
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Feature relationships");
  title(s, "Three behaviours worth acting on");
  lead(s, "Each one is visible in the data, cheap for the hotel to observe at booking time, and reversible in policy.");

  const items = [
    ["Special requests", "No requests (43,788)", "33.3%", "Two or more (14,465)", "20.4%", "A guest who asks for a high floor or a cot is engaged with the trip."],
    ["Repeat stays", "First-time (83,866)", "28.3%", "Repeat guest (3,363)", "7.7%", "Guests with history have far less reason to walk away."],
    ["Parking request", "No spaces (79,923)", "30.0%", "One or more (7,306)", "0.0%", "A guest planning to park has already committed to arriving by car."],
  ];
  items.forEach((it, i) => {
    const x = 0.65 + i * 4.05;
    card(s, x, 1.95, 3.75, 3.3, MIST);
    s.addText(it[0], { x: x + 0.25, y: 2.1, w: 3.25, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true });
    s.addText(it[1], { x: x + 0.25, y: 2.55, w: 3.25, h: 0.3, fontFace: BODY, fontSize: 10.5, color: MUTED, margin: 0, isTextBox: true });
    s.addText(it[2], { x: x + 0.25, y: 2.82, w: 3.25, h: 0.5, fontFace: HEAD, fontSize: 26, bold: true, color: INK, margin: 0, isTextBox: true });
    s.addText(it[3], { x: x + 0.25, y: 3.35, w: 3.25, h: 0.3, fontFace: BODY, fontSize: 10.5, color: MUTED, margin: 0, isTextBox: true });
    s.addText(it[4], { x: x + 0.25, y: 3.62, w: 3.25, h: 0.5, fontFace: HEAD, fontSize: 26, bold: true, color: TEAL, margin: 0, isTextBox: true });
    s.addText(it[5], { x: x + 0.25, y: 4.2, w: 3.25, h: 0.95, fontFace: BODY, fontSize: 11, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });

  s.addText("Associations across history, not causal effects. All 7,306 parking-request bookings arrived, which is suspiciously absolute and is treated as a predictor, not a rule. The model only needs the pattern to hold, not the reason.", { x: 0.65, y: 5.5, w: 11.9, h: 0.7, fontFace: BODY, fontSize: 12, italic: true, color: MUTED, margin: 0, isTextBox: true });
}

// =========================================================
// 15. MODEL SELECTION
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Model selection");
  title(s, "Three models, chosen to disagree in useful ways");
  lead(s, "Broadly different assumptions, so a good result is not an artefact of one algorithm.");

  const models = [
    ["Logistic regression", "A linear baseline. Coefficients are readable, and if the data were mostly linear this would win outright."],
    ["Decision tree", "Depth capped at 8. Produces human-readable rules, and shows where a single tree overfits."],
    ["Random forest", "200 trees voting. Handles interactions and non-linearity without scaling or hand-built features."],
  ];
  models.forEach((m, i) => {
    const x = 0.65 + i * 4.05;
    card(s, x, 1.95, 3.75, 2.15, i === 2 ? "E7F2F4" : MIST);
    s.addText(m[0], { x: x + 0.25, y: 2.1, w: 3.25, h: 0.4, fontFace: HEAD, fontSize: 15, bold: true, color: i === 2 ? TEAL : NAVY, margin: 0, isTextBox: true });
    s.addText(m[1], { x: x + 0.25, y: 2.55, w: 3.25, h: 1.45, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });

  card(s, 0.65, 4.3, 11.9, 1.5, "F7F1E8");
  s.addText("A decision we reversed: no class weighting", { x: 0.9, y: 4.45, w: 11.4, h: 0.35, fontFace: HEAD, fontSize: 14, bold: true, color: "7A4A12", margin: 0, isTextBox: true });
  s.addText("Weighting the minority class raised recall but distorted the probabilities: bookings that cancel 39% of the time were scored above 70%. Since the deliverable is a probability the hotel can price against, we removed the weighting and let the cutoff do that job instead.", { x: 0.9, y: 4.82, w: 11.4, h: 0.85, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 16. TRAINING / TESTING
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Training and testing");
  title(s, "Test on the future, not on a random slice");
  lead(s, "Random splits let a model learn from 2017 bookings while being scored on other 2017 bookings. Hotels never get that.");

  // timeline
  s.addShape(pres.ShapeType.roundRect, { x: 1.0, y: 3.05, w: 11.3, h: 0.16, rectRadius: 0.08, fill: { color: PALE }, line: { color: PALE, width: 0 } });
  s.addShape(pres.ShapeType.roundRect, { x: 1.0, y: 3.05, w: 7.0, h: 0.16, rectRadius: 0.08, fill: { color: TEAL }, line: { color: TEAL, width: 0 } });
  s.addShape(pres.ShapeType.roundRect, { x: 8.0, y: 3.05, w: 4.3, h: 0.16, rectRadius: 0.08, fill: { color: NAVY }, line: { color: NAVY, width: 0 } });

  const marks = [
    [1.0, "Jul 2015", "train begins"],
    [8.0, "Jan 2017", "test begins"],
    [12.3, "Aug 2017", "last arrival"],
  ];
  marks.forEach((m) => {
    s.addShape(pres.ShapeType.ellipse, { x: m[0] - 0.09, y: 2.98, w: 0.3, h: 0.3, fill: { color: WHITE }, line: { color: NAVY, width: 2 } });
    s.addText(m[1], { x: Math.min(m[0] - 0.6, 11.2), y: 3.35, w: 1.5, h: 0.3, fontFace: BODY, fontSize: 11, bold: true, color: NAVY, margin: 0, isTextBox: true });
    s.addText(m[2], { x: Math.min(m[0] - 0.6, 11.2), y: 3.62, w: 1.5, h: 0.3, fontFace: BODY, fontSize: 10, color: MUTED, margin: 0, isTextBox: true });
  });

  s.addText("TRAIN  55,597 bookings", { x: 1.4, y: 2.6, w: 5, h: 0.3, fontFace: BODY, fontSize: 11, bold: true, color: TEAL, margin: 0, isTextBox: true });
  s.addText("TEST  31,632 bookings", { x: 8.6, y: 2.6, w: 4, h: 0.3, fontFace: BODY, fontSize: 11, bold: true, color: NAVY, margin: 0, isTextBox: true });

  card(s, 0.65, 4.3, 5.85, 1.6, MIST);
  s.addText("Cutoffs tuned on training data only", { x: 0.9, y: 4.45, w: 5.35, h: 0.35, fontFace: HEAD, fontSize: 13.5, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("For each model we searched 0.05 to 0.95 and kept the threshold with the best training F1. The test set is scored once, at the end.", { x: 0.9, y: 4.8, w: 5.35, h: 1.0, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  card(s, 6.7, 4.3, 5.85, 1.6, MIST);
  s.addText("What this split costs us", { x: 6.95, y: 4.45, w: 5.35, h: 0.35, fontFace: HEAD, fontSize: 13.5, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("2017 runs only to August, and it cancels more often (31.9%) than the training years. The test score is therefore a harder test than a random split would give, which is the honest direction to err in.", { x: 6.95, y: 4.8, w: 5.35, h: 1.0, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 17. EVALUATION METRICS
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Evaluation");
  title(s, "F1 is the headline, precision and recall explain it");
  lead(s, "Accuracy would be a trap: predicting \"never cancels\" for every booking already scores 72.5% on this data.");

  const trio = [
    ["Precision", "Of the bookings we flag, how many actually cancel?", "Wrong flags cost goodwill: a good guest gets a stricter deposit rule."],
    ["Recall", "Of the bookings that cancel, how many did we catch?", "Missed flags cost an empty room at short notice."],
    ["F1", "The balance of the two, as one number.", "Chosen as the primary metric because both errors matter."],
  ];
  trio.forEach((t, i) => {
    const x = 0.65 + i * 4.05;
    card(s, x, 1.95, 3.75, 2.35, i === 2 ? "E7F2F4" : MIST);
    s.addText(t[0], { x: x + 0.25, y: 2.1, w: 3.25, h: 0.4, fontFace: HEAD, fontSize: 16, bold: true, color: i === 2 ? TEAL : NAVY, margin: 0, isTextBox: true });
    s.addText(t[1], { x: x + 0.25, y: 2.55, w: 3.25, h: 0.75, fontFace: BODY, fontSize: 11.5, bold: true, color: INK, margin: 0, isTextBox: true });
    s.addText(t[2], { x: x + 0.25, y: 3.35, w: 3.25, h: 0.8, fontFace: BODY, fontSize: 11, color: MUTED, margin: 0, isTextBox: true });
  });

  card(s, 0.65, 4.5, 11.9, 1.3, MIST);
  s.addText("The cutoff is the policy dial", { x: 0.9, y: 4.62, w: 4.0, h: 0.35, fontFace: HEAD, fontSize: 13.5, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Lower it and recall rises while precision falls: more true cancellations caught, more good guests flagged. Raise it and the opposite happens. The F1-optimal cutoff is a starting point, not a rule; a hotel with cheap rooms can move it down, one protecting premium inventory can move it up.", { x: 0.9, y: 4.98, w: 11.4, h: 0.75, fontFace: BODY, fontSize: 12, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 18. MODEL COMPARISON
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Results");
  title(s, "Logistic regression wins on F1, narrowly");
  lead(s, "Test set: 31,632 bookings from 2017. Cutoffs were fixed on training data before any test score was seen.");

  const rows = [
    [{ text: "Model", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Cutoff", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "F1", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Precision", options: { bold: true, color: WHITE, fill: { color: NAVY } } }, { text: "Recall", options: { bold: true, color: WHITE, fill: { color: NAVY } } }],
    [{ text: "Logistic regression", options: { bold: true, color: TEAL, fill: { color: "E7F2F4" } } }, { text: "0.30", options: { fill: { color: "E7F2F4" } } }, { text: "0.621", options: { bold: true, fill: { color: "E7F2F4" } } }, { text: "0.568", options: { fill: { color: "E7F2F4" } } }, { text: "0.685", options: { fill: { color: "E7F2F4" } } }],
    ["Decision tree", "0.30", "0.590", "0.612", "0.570"],
    ["Random forest", "0.42", "0.572", "0.650", "0.510"],
  ];
  table(s, 0.65, 1.9, 7.7, rows, [2.7, 1.1, 1.0, 1.45, 1.45], 12.5);

  card(s, 8.65, 1.9, 4.0, 1.55, MIST);
  s.addText("Gap between first and third", { x: 8.9, y: 2.02, w: 3.5, h: 0.3, fontFace: BODY, fontSize: 10.5, bold: true, color: MUTED, margin: 0, isTextBox: true });
  s.addText("0.049 F1", { x: 8.9, y: 2.32, w: 3.5, h: 0.55, fontFace: HEAD, fontSize: 26, bold: true, color: NAVY, margin: 0, isTextBox: true });
  s.addText("Small enough that no model is disqualified on score alone.", { x: 8.9, y: 2.9, w: 3.5, h: 0.5, fontFace: BODY, fontSize: 10.5, color: INK, margin: 0, isTextBox: true });

  card(s, 8.65, 3.6, 4.0, 2.3, "F7F1E8");
  s.addText("Read the trade-off, not just the row order", { x: 8.9, y: 3.72, w: 3.5, h: 0.6, fontFace: HEAD, fontSize: 12.5, bold: true, color: "7A4A12", margin: 0, isTextBox: true });
  s.addText("The random forest is the most precise (0.650) and the least sensitive (0.510). The logistic model catches 685 of every 1,000 cancellations but flags more innocent bookings. Which is better depends on the cost of an empty room versus a wrongly treated guest.", { x: 8.9, y: 4.3, w: 3.5, h: 1.5, fontFace: BODY, fontSize: 10.5, color: INK, margin: 0, isTextBox: true, valign: "top" });

  note(s, "Full comparison, confusion matrix and per-model output are in the notebook (section 7-8).", 6.4);
}

// =========================================================
// 19. LIVE DEMO
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Live demo");
  title(s, "Same booking, one field changed");
  lead(s, "Notebook section 9: sliders for hotel, lead time, ADR, adults, deposit and segment. The demo below pairs the random forest with the rate for comparable bookings.");

  const ex = [
    ["Booking A", "Lead time 10 days", "53.4%", "Similar bookings actually cancelled 53.5% of the time", TEAL],
    ["Booking B", "Lead time 300 days", "70.9%", "Similar bookings actually cancelled 70.9% of the time", NAVY],
  ];
  ex.forEach((e, i) => {
    const x = 0.65 + i * 6.05;
    card(s, x, 1.95, 5.85, 2.5, i === 1 ? "E7F2F4" : MIST);
    s.addText(e[0], { x: x + 0.3, y: 2.1, w: 5.25, h: 0.35, fontFace: BODY, fontSize: 12, bold: true, color: MUTED, margin: 0, isTextBox: true });
    s.addText(e[1], { x: x + 0.3, y: 2.4, w: 5.25, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: NAVY, margin: 0, isTextBox: true });
    s.addText(e[2], { x: x + 0.3, y: 2.8, w: 2.6, h: 0.8, fontFace: HEAD, fontSize: 40, bold: true, color: e[4], margin: 0, isTextBox: true });
    s.addText("cancellation risk", { x: x + 0.3, y: 3.55, w: 2.6, h: 0.3, fontFace: BODY, fontSize: 11, color: MUTED, margin: 0, isTextBox: true });
    s.addText(e[3], { x: x + 3.0, y: 2.95, w: 2.6, h: 1.1, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });

  s.addText("Profile held constant in both: City Hotel, Online TA, no deposit, 2 adults, ADR 100, typical values elsewhere. Only lead time changes.", { x: 0.65, y: 4.65, w: 11.9, h: 0.45, fontFace: BODY, fontSize: 12.5, color: INK, margin: 0, isTextBox: true });
  s.addText("The estimate combines the forest's probability with the observed rate for comparable bookings, so the pair on stage matches what similar bookings actually did. The notebook shows the live widget; this slide is a fixed pair for the presentation.", { x: 0.65, y: 5.15, w: 11.9, h: 0.45, fontFace: BODY, fontSize: 12, italic: true, color: MUTED, margin: 0, isTextBox: true });

  card(s, 0.65, 5.7, 11.9, 1.05, "F7F1E8");
  s.addText("Why the forest is on stage, not the winning model", { x: 0.9, y: 5.78, w: 11.4, h: 0.3, fontFace: BODY, fontSize: 11, bold: true, color: "7A4A12", margin: 0, isTextBox: true });
  s.addText("On its own the forest overshoots too: a 100-day City Hotel online-agency booking scores about 77% where comparable bookings cancelled 61%. So the estimate combines the model with those comparable bookings. The logistic model still wins on F1, and both statements are true: F1 measures ranking at one cutoff, not the number a demo needs.", { x: 0.9, y: 6.06, w: 11.4, h: 0.6, fontFace: BODY, fontSize: 11, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 20. BUSINESS APPLICATION
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Business application");
  title(s, "What a risk score changes on Monday morning");
  lead(s, "The model is only worth its training time if it changes a decision that costs money.");

  const acts = [
    ["Deposit policy", "Score above the cutoff and the booking moves to a partial prepayment. Applied to Online TA and long-lead bookings first, where the volume and the risk are both high."],
    ["Reminder and re-confirm", "A nudge 30 days out is cheap and targets the exact risk the model sees: forgotten far-future bookings. Re-confirmation also frees inventory earlier."],
    ["Overbooking level", "City Hotel can carry more oversale in July, when the rate is 30.1% and the season is short, than in November, when rooms are easier to refill."],
    ["Pricing review", "High-ADR bookings cancel more (35.0% above 150). Before trimming rates, test whether a small discount or a flexible-cancellation upsell performs better than the discount."],
  ];
  acts.forEach((a, i) => {
    const x = 0.65 + (i % 2) * 6.05;
    const y = 1.9 + Math.floor(i / 2) * 2.15;
    card(s, x, y, 5.85, 1.9, i === 0 ? "E7F2F4" : MIST);
    s.addText(a[0], { x: x + 0.3, y: y + 0.15, w: 5.25, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: i === 0 ? TEAL : NAVY, margin: 0, isTextBox: true });
    s.addText(a[1], { x: x + 0.3, y: y + 0.55, w: 5.25, h: 1.25, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
  });

  s.addText("The model does not set policy. It tells the hotel which bookings are worth a conversation.", { x: 0.65, y: 6.35, w: 11.9, h: 0.4, fontFace: BODY, fontSize: 12, italic: true, color: TEAL, margin: 0, isTextBox: true });
}

// =========================================================
// 21. LIMITATIONS AND ETHICS
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "Limitations and ethics");
  title(s, "What this model must not be used for");
  lead(s, "Known weaknesses, stated before anyone asks.");

  s.addText("Limitations", { x: 0.65, y: 1.85, w: 5.85, h: 0.35, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true });
  bullets(s, 0.65, 2.25, 5.85, 3.4, [
    "2015-2017 only, and 2017 stops in August: any drift after 2017 is untested",
    "Two Portuguese hotels: a chain in another market may not transfer",
    "The 1,038 Non Refund bookings cancel 94.7% of the time; this is unusual and unverified as policy",
    "1,643 bookings with ADR 0 are kept as likely comps; their cancellation behaviour may differ",
    "Associations, not causes. The model cannot say a deposit rule would reduce cancellation",
  ], 12.5);

  s.addText("Ethics", { x: 6.95, y: 1.85, w: 5.6, h: 0.35, fontFace: HEAD, fontSize: 16, bold: true, color: NAVY, margin: 0, isTextBox: true });
  bullets(s, 6.95, 2.25, 5.6, 3.4, [
    "Country is a feature. Using it to price or refuse bookings risks proxying nationality, which is discriminatory",
    "A risk score should change the contract, not the welcome: no guest is treated worse at the desk for a number",
    "Probabilities are estimates from one dataset, not a verdict on a person",
    "If the score drives deposits, guests deserve to know the rule",
  ], 12.5);

  card(s, 0.65, 5.75, 11.9, 0.85, "F7F1E8");
  s.addText("Before production: revalidate on 2018+ data, monitor the score distribution monthly, and run a fairness check by country and customer type.", { x: 0.9, y: 5.88, w: 11.4, h: 0.6, fontFace: BODY, fontSize: 11.5, color: INK, margin: 0, isTextBox: true, valign: "top" });
}

// =========================================================
// 22. CONCLUSION
// =========================================================
{
  const s = pres.addSlide({ masterName: "DARK" });
  s.addShape(pres.ShapeType.ellipse, { x: 10.6, y: -1.6, w: 4.2, h: 4.2, fill: { color: "22364F" }, line: { color: "22364F", width: 0 } });
  s.addShape(pres.ShapeType.ellipse, { x: 11.5, y: 5.0, w: 2.8, h: 2.8, fill: { color: "123A4A" }, line: { color: "123A4A", width: 0 } });

  kicker(s, "Conclusion");
  s.addText("Cancellation is predictable, and the prediction is modest", { x: 0.65, y: 0.75, w: 10.5, h: 1.1, fontFace: HEAD, fontSize: 32, bold: true, color: WHITE, margin: 0, isTextBox: true });

  const pts = [
    ["0.621", "best F1, logistic regression, 2017 test set"],
    ["0.685", "recall: about two in three cancellations caught"],
    ["0.30", "cutoff chosen on training data only"],
  ];
  pts.forEach((p, i) => {
    const x = 0.65 + i * 3.05;
    s.addText(p[0], { x, y: 2.25, w: 2.8, h: 0.7, fontFace: HEAD, fontSize: 34, bold: true, color: MINT, margin: 0, isTextBox: true });
    s.addText(p[1], { x, y: 3.0, w: 2.8, h: 0.9, fontFace: BODY, fontSize: 12, color: ICE, margin: 0, isTextBox: true, valign: "top" });
  });

  s.addText("What we would say to the hotel", { x: 0.65, y: 4.05, w: 6, h: 0.35, fontFace: HEAD, fontSize: 15, bold: true, color: WHITE, margin: 0, isTextBox: true });
  s.addText("Score every booking at creation, act only on the top band, and start with the two levers the data supports: deposits for long-lead Online TA bookings, and re-confirmation 30 days out.", { x: 0.65, y: 4.45, w: 7.6, h: 1.2, fontFace: BODY, fontSize: 13, color: ICE, margin: 0, isTextBox: true, valign: "top" });

  s.addText("The honest caveat: this is a 2015-2017 sample of two hotels. The method travels; the exact cutoff does not.", { x: 0.65, y: 5.85, w: 11.0, h: 0.6, fontFace: BODY, fontSize: 12, italic: true, color: "9FB3C8", margin: 0, isTextBox: true });
}

// =========================================================
// 23. REFERENCES
// =========================================================
{
  const s = pres.addSlide({ masterName: "LIGHT" });
  kicker(s, "References");
  title(s, "Sources and tools");
  lead(s, "Everything used here is public.");

  const refs = [
    ["Antonio, N., de Almeida, A. and Nunes, L. (2019).", "Hotel booking demand datasets. Data in Brief, 22, 41-49.\nhttps://doi.org/10.1016/j.dib.2018.11.126"],
    ["Hotel Booking Demand dataset.", "Kaggle. https://www.kaggle.com/datasets (search \"Hotel Booking Demand\")"],
    ["scikit-learn developers.", "scikit-learn: machine learning in Python. https://scikit-learn.org"],
    ["Pedregosa, F. et al. (2011).", "Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12, 2825-2830."],
    ["Integrated Final Project guidelines.", "Business Analytics and Data Science, UC Lapu-Lapu and Mandaue."],
  ];
  refs.forEach((r, i) => {
    const y = 1.9 + i * 0.95;
    s.addText(`${i + 1}.`, { x: 0.65, y, w: 0.4, h: 0.35, fontFace: BODY, fontSize: 13, bold: true, color: TEAL, margin: 0, isTextBox: true });
    s.addText(r[0], { x: 1.1, y, w: 11.2, h: 0.35, fontFace: BODY, fontSize: 13, bold: true, color: INK, margin: 0, isTextBox: true });
    s.addText(r[1], { x: 1.1, y: y + 0.32, w: 11.2, h: 0.6, fontFace: BODY, fontSize: 12, color: MUTED, margin: 0, isTextBox: true });
  });

  s.addText("Reproducible from: 01_hotel_bookings.csv, 05_hotel_bookings_DS.ipynb, and the project skills folder.", { x: 0.65, y: 6.5, w: 11.9, h: 0.4, fontFace: BODY, fontSize: 11, italic: true, color: MUTED, margin: 0, isTextBox: true });
}

pres.writeFile({ fileName: process.env.DECK_OUT || "Kanya-Kanya_Integrated_Final_Project/Data_Science/08_DS_hotel_bookings.pptx" }).then((f) => console.log("WROTE", f));
