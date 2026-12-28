/* Bhutan guidelines: the three one-page protocols (hypertension v3.5, diabetes v3.5, stroke v2.0). Our own summary; format in js/bt.js */
CDG_BT.add("htn", [
{ id: "protocol", pg: "1", pdf: 1, t: "High blood pressure: protocol v3.5",
  one: ["Treat at **140/90**. Treat at **130/80** if the patient has stroke, diabetes, kidney or coronary disease, or is 65 or older. Start **hydrochlorothiazide 25 mg**, then add **losartan 25 mg**. Target 120–130 over 70–80."],
  b: [
    ["p", "Who to check", "Every adult from 18 years. At least 2 readings, one week apart."],
    ["tb", "What the number means", ["Blood pressure", "Do"], [
      ["Under 130/80", "Check again every 6 months"],
      ["130/80 or more, **no** high-risk condition", "Follow up with readings and lifestyle advice"],
      ["130/80 or more, **with** a high-risk condition", "Start treatment"],
      ["140/90 or more", "Start treatment"],
      ["160/100 or more at first", "See again within **one week**"]]],
    ["s", "High-risk conditions", ["Stroke, diabetes, chronic kidney disease, coronary disease", "Age 65 or older"]],
    ["do", "Treatment steps", ["Hydrochlorothiazide 25 mg once a day.", "Within 1 month: fasting and after-meal glucose, lipids, kidney and liver tests, ECG, urine, eye check.", "Not at target after a month: add losartan 25 mg once a day.", "Still not at target: ask the higher centre.", "At target: every 2 months. Not at target: every month.", "Aim to reach the target within 3 months, falling by at least 20/10 each month."]],
    ["red", "Refer at once", ["Any reading of **180/110 or more**", "Seizure, confusion, new severe headache", "Breathless, lasting chest pain, swelling", "Paralysis", "**Pregnancy**"]],
    ["ref", "Refer to a specialist centre", ["Stroke, heart disease, eye damage", "Raised creatinine or protein in the urine", "Not controlled on 3 medicines, or a second cause suspected"]],
    ["s", "Say it at every visit", ["Do not stop the medicine unless a doctor says so", "Under 5 g of salt a day: less ezay and pickle, dry fish, processed food", "Fruit and vegetables; 30 minutes of activity, 5 days a week", "Stop smoking and alcohol; keep a normal weight"]],
    ["p", "Every year", "ECG, eye check, urine albumin."]],
  cmp: [
    ["When to treat", "140/90; or 130/80 at high risk", "WHO: 140/90, or systolic 130 with heart disease. Europe: 130 to 139 at high risk, after lifestyle change", "Nearly the same", "same", ["whohtn21", "eschtn24"]],
    ["First drug", "Hydrochlorothiazide", "Any of three groups: thiazide, ACE inhibitor or ARB, long-acting calcium blocker", "A thiazide is a sound first choice. Prefer losartan or enalapril in diabetes with albumin in the urine, or kidney disease", "same", ["whohtn21"]],
    ["One drug or two", "One, then add", "Europe: two drugs in one tablet for most", "Consider two early if 160/100 or more", "diff", ["eschtn24"]],
    ["Emergency", "180/110 or more: refer", "**Organ damage**, not the number, makes it an emergency", "High number and well: tablets and early review. High number with symptoms: emergency", "adds", ["eschtn24"]]],
  flag: ["Losartan 25 mg is a **starting** dose. The protocol does not say how to raise it; the high blood pressure chapter does.", "Check sodium and potassium in older patients on hydrochlorothiazide. The protocol lists kidney tests but not salts."],
  rel: [["htn-adult", "High blood pressure"], ["hypertensive-emergency", "Hypertensive emergency"]] }
]);
CDG_BT.add("dm", [
{ id: "protocol", pg: "1", pdf: 1, t: "Diabetes: protocol v3.5",
  one: ["Screen from **40 years**, or earlier with risk. Diabetes is fasting **126 mg/dL** or more, or 2-hour **200 mg/dL** or more. Start **metformin 500 mg twice a day**. Target HbA1c under 7%."],
  b: [
    ["s", "Who to screen", ["Thirst, passing much urine, hunger, weight loss", "Age 40 or older; high blood pressure; high lipids", "BMI over 25", "Parent, brother or sister with diabetes, if over 30 years", "Past diabetes in pregnancy"]],
    ["do", "How", ["Fasting finger-prick glucose.", "Under 126 mg/dL: check every year.", "126 mg/dL or more: refer to a secondary centre for a laboratory test."]],
    ["tb", "Laboratory result (mg/dL)", ["", "Fasting", "2 hours after 75 g glucose or a meal", "Do"], [
      ["Normal", "Under 100", "**and** under 140", "Every year"],
      ["Before diabetes", "100 to 125", "or 140 to 199", "Every 6 months, with lifestyle advice"],
      ["Diabetes", "126 or more", "or 200 or more", "Treat"]]],
    ["p", "Random glucose", "200 mg/dL or more **with symptoms** is diabetes. Without symptoms, do the fasting and 2-hour tests."],
    ["do", "Treatment steps", ["Metformin 500 mg twice a day.", "Lipids, kidney and liver tests, ECG, urine and eye check as early as possible.", "Not at target: the doctor adds pioglitazone, glipizide or insulin.", "At target: every 2 months. Not at target: every month."]],
    ["tb", "Targets", ["Test", "Target"], [["Fasting", "80 to 130 mg/dL"], ["2 hours after a meal", "140 to 180 mg/dL"], ["HbA1c", "Under 7%"]]],
    ["red", "High sugar emergency: random over 250 mg/dL with any of these", ["Breathless, fever, vomiting or belly pain", "Little urine, confusion", "Pressure under 90/60", "Pregnancy", "**Do:** saline 1 L over 2 hours, then 1 L every 4 hours, and refer"]],
    ["red", "Low sugar: under 70 mg/dL", ["Dizzy, sweating, hungry, fits, odd behaviour, unconscious", "**Awake:** 1 to 2 teaspoons of sugar, or sweets", "**Not awake:** IV dextrose 25% until the glucose is normal", "Then call the secondary hospital"]],
    ["ref", "Refer to a specialist centre", ["Stroke, heart disease, eye damage", "Raised creatinine or protein in the urine", "Not controlled on tablets and insulin"]],
    ["p", "Every year", "ECG, urine albumin, eye check."]],
  cmp: [
    ["Age to start screening", "40 years", "America: 35 years for everyone, earlier with risk. For Asians, BMI from **23**", "Screen a heavy patient earlier: diabetes comes at a lower weight here", "diff", ["ada26"]],
    ["Drugs for heart or kidney disease", "Metformin, then pioglitazone, glipizide or insulin", "An SGLT2 inhibitor and/or GLP-1 drug **whatever the HbA1c**, if there is heart failure, heart or kidney disease", "Ask the doctor about dapagliflozin early. Avoid pioglitazone in heart failure", "diff", ["ada26", "kdigo22"]],
    ["HbA1c target", "Under 7%", "Under 7% for most adults, looser for the frail", "The same; relax it in old, frail patients", "same", ["ada26"]],
    ["Sugar by mouth when low", "1 to 2 teaspoons of sugar", "**15 g** of quick sugar, test again after 15 minutes, repeat", "1 to 2 teaspoons is only about 4 to 8 g. **Give 3 to 4 teaspoons and test again**", "diff", ["msdhypo"]]],
  flag: ["The saline rate has no version for children or for heart or kidney failure. In a child with diabetic ketoacidosis, 1 litre over 2 hours can be dangerous.", "It calls anything below 70 mg/dL “severe”. In most guidelines, severe means the patient needs help from others.", "Foot examination is missing from the yearly checks."],
  rel: [["dm-adult", "Diabetes, adults"], ["dka-adult", "Diabetic ketoacidosis, adults"], ["hypoglycaemia-adult", "Hypoglycaemia, adults"]] }
]);
CDG_BT.add("stroke", [
{ id: "protocol", pg: "1", pdf: 1, t: "Stroke: protocol v2.0",
  one: ["Face, arm, speech: note **when it started** and phone the nearest centre with a **CT scanner**. Under **4.5 hours** the transfer is urgent."],
  b: [
    ["s", "Recognise it", ["Face pulled to one side", "Weak arm or leg", "Slurred speech", "Blurred or double vision, dizziness, trouble walking, loss of consciousness"]],
    ["tb", "First steps", ["Check", "Do"], [
      ["Time", "Write down when the patient was last well. Call the CT centre"],
      ["GCS and pupils", "Record"],
      ["Head", "Raise it 30°"],
      ["SpO₂", "Oxygen if 94% or less"],
      ["Glucose", "Under 50 mg/dL: IV dextrose 25%"],
      ["Pressure", "Lower it **only if above 220/110**"],
      ["Line", "IV line, 0.9% saline"],
      ["Mouth", "Nothing by mouth; stomach tube if possible"]]],
    ["tb", "Where to send", ["Since the start", "Do"], [["Under 4.5 hours", "**Urgent** transfer to the nearest CT centre"], ["4.5 hours or more", "Transfer to a CT centre as early as possible"]]],
    ["s", "Afterwards, at the health centre", ["Check what the patient can do, and continue rehabilitation", "Never let the medicines run out: pressure, diabetes, aspirin, atorvastatin", "Stop smoking and alcohol, less salt, 30 minutes of activity on 5 days a week"]]],
  cmp: [
    ["Pressure before a clot-dissolving drug", "Treat only above 220/110", "**Under 185/110** before, and under 180/105 after thrombolysis. Otherwise treat only above 220/120", "Tell the CT centre the pressure when you call. They will say if it must come down", "adds", ["ahastr26", "eso21"]],
    ["Low glucose", "Treat under 50 mg/dL", "Low glucose starts at 70 mg/dL and can look exactly like a stroke", "Treat under 70 in a patient with stroke signs, then examine again", "diff", ["msdhypo"]],
    ["Later than 4.5 hours", "Transfer as early as possible", "Clot removal by catheter up to 24 hours in chosen patients", "Late does not mean hopeless. Still send early", "adds", ["ahastr26"]],
    ["Aspirin before the scan", "Not mentioned", "Only after a scan has ruled out bleeding", "**No aspirin before the CT**", "adds", ["ahastr26"]]],
  flag: ["The glucose limit here is 50 mg/dL, but the diabetes protocol of the same ministry says 70."],
  rel: [["stroke-adult", "Stroke"], ["stroke-rehab", "Stroke rehabilitation"]] }
]);
