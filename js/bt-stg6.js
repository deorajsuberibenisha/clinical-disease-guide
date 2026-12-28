/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 6 (Renal system), pages 115 to 127. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "115–116", pdf: 138, t: "Asking and examining: kidney and bladder",
  one: ["Ask how much, how often, how it feels and what colour. Feel both flanks and above the pubis."],
  b: [
    ["tb", "Words", ["Word", "Means"], [["Dysuria", "Pain on passing urine"], ["Haematuria", "Blood in the urine, before, during or after"], ["Oliguria, anuria", "Little urine, none"], ["Polyuria", "Over **3 litres** in 24 hours"], ["Nocturia", "Often at night"], ["Frequency, urgency", "Too often; must run"], ["Incontinence", "Cannot hold"], ["Retention", "Bladder full, cannot empty"]]],
    ["s", "Pain and swelling", ["Dull pain in the loin, or colic", "Swollen face"]],
    ["do", "Examine", ["**Look** above the pubis: swelling, scar.", "**Feel** both kidneys between two hands, the bladder, pain at the kidney angle.", "**Tap** above the pubis: dull means a full bladder."]]],
  rel: [["acute-urinary-retention", "Cannot pass urine"], ["haematuria-adult", "Blood in the urine"]] },
{ id: "uti", pg: "116–118", pdf: 139, t: "Urine infection",
  one: ["Burning, often, urgent = bladder. **Fever, shaking, flank pain, vomiting = kidney: IV antibiotics, refer.** The book’s tablets are now weak; look at the antibiotic guideline."],
  b: [
    ["s", "Germs", ["**E. coli**; Klebsiella, Pseudomonas, Staphylococcus"]],
    ["tb", "Where?", ["", "Bladder (cystitis)", "Kidney (pyelonephritis)"], [["Signs", "Burning, frequent, urgent, pain above the pubis, sometimes blood", "Fever, shaking, vomiting, **flank pain**; looks ill"], ["Tests", "Urine: over 10 white cells; culture", "Also blood count, blood culture"], ["Better in", "48 to 72 hours", "48 to 72 hours"]]],
    ["dose", "Bladder, adult: 3 days", [["Amoxicillin", [["Dose", "500 mg every 8 hours"]]], ["Co-trimoxazole", [["Dose", "800 + 160 mg every 12 hours"]]]]],
    ["dose", "Kidney: 5 to 10 days, refer", [["Ampicillin + Gentamicin", [["When", "IV; gentamicin only if the kidneys work normally"]]]]],
    ["s", "Also", ["2 litres to drink a day, empty the bladder fully", "Comes back: culture and ultrasound"]]],
  cmp: [
    ["Bladder: first drug", "Amoxicillin or co-trimoxazole, 3 days", "**Nitrofurantoin**: WHO 5 days; Bhutan’s newer antibiotic guideline 7 days", "Most E. coli resist amoxicillin", "diff", ["aware22", "bturine26"]],
    ["Kidney", "Ampicillin + gentamicin", "WHO: ciprofloxacin if mild and germs respond; ceftriaxone or an aminoglycoside if severe, 7 days", "Culture before the first dose", "diff", ["aware22"]],
    ["Bacteria without signs", "Treat only with signs and test, good", "Treat only in **pregnancy** and before urinary operations", "Do not treat cloudy urine", "same", ["idsabact"]],
    ["Men", "Not separate", "At least 7 days; think of the prostate", "Culture always", "adds", ["niceuti"]]],
  flag: ["Fever is listed as usual in a bladder infection. **Fever points to the kidney or prostate.**", "No doses for ampicillin and gentamicin here."],
  rel: [["uti-adult", "Urine infection, adults"], ["uti-preg", "In pregnancy"], ["uti-child", "In children"]] },
{ id: "agn", pg: "118–119", pdf: 141, t: "Acute glomerulonephritis",
  one: ["**Cola-coloured urine, swollen face, high pressure**, 2 to 6 weeks after a sore throat or skin infection. Less salt, less fluid, treat pressure, refer."],
  b: [
    ["s", "Signs", ["Cola urine, foam, little urine", "Face swells first, then legs; high pressure", "Headache, tired, breathless, itching", "Rash, joint pain, skin sores, ascites, fluid at the lungs"]],
    ["s", "Tests", ["Urine: protein, blood", "Kidney tests, ultrasound"]],
    ["do", "Treat", ["Fluid: yesterday’s urine **+ 500 mL**.", "Little salt. Weight every day.", "Hydrochlorothiazide 25 mg once a day.", "Hydralazine 25 to 50 mg once a day.", "**Refer.** Then pressure, urine and a visit each month."]]],
  cmp: [
    ["Water tablet", "Hydrochlorothiazide 25 mg", "**Furosemide**: thiazides are weak when the kidney fails", "Furosemide for swelling and wet lungs", "diff", ["kdigogd"]],
    ["Germ", "Not treated", "Penicillin if the infection is still there", "It protects the family more than the kidney", "adds", ["kdigogd"]],
    ["Creatinine rises within days", "Not mentioned", "**Rapid form: biopsy and steroid within days**", "Refer the same day", "adds", ["kdigogd"]]],
  flag: ["Hydralazine once a day is too rare: it lasts hours, the usual is 2 to 4 times a day."],
  rel: [["glomerular-adult", "Glomerular disease"]] },
{ id: "nephrotic", pg: "120–121", pdf: 143, t: "Nephrotic syndrome",
  one: ["**Swelling + foamy urine + low albumin; over 3 g protein a day.** Furosemide, losartan, little salt. Think of clots and infection. Refer."],
  b: [
    ["tb", "Causes", ["Group", "Examples"], [["In the kidney", "Minimal change, membranous"], ["From elsewhere", "**Diabetes**, lupus, amyloid"]]],
    ["s", "Signs", ["Swollen eyes and face, later everywhere; ascites, fluid at the lungs", "Foam, tired, no appetite, nausea. Pressure high, normal or low"]],
    ["s", "Tests", ["Urine protein, 24 hours or ratio to creatinine", "Kidney, albumin, fats"]],
    ["s", "Treat", ["Little salt, less animal fat", "Loop diuretic (furosemide)", "Losartan: lowers pressure and protein", "Weight and urine every day", "Minimal change: steroid, specialist only"]],
    ["ref", "Refer", ["All. Then urine each month; children: height, weight, infections"]]],
  cmp: [
    ["Clots", "Not mentioned", "High risk, above all albumin under 2.5 g/dL", "Swollen leg, chest pain, flank pain with blood: refer now", "adds", ["kdigogd"]],
    ["Child with nephrotic signs", "Specialist", "Usually minimal change: steroid without biopsy", "Vaccines, look for peritonitis", "adds", ["kdigogd"]]],
  rel: [["nephrotic-child", "Nephrotic child"], ["glomerular-adult", "Glomerular disease"]] },
{ id: "stones", pg: "121–123", pdf: 144, t: "Urinary stones",
  one: ["Terrible loin pain into the testicle or labia, cannot lie still. Pain relief. **Stone + fever = pus under pressure: drain today.**"],
  b: [
    ["s", "Reasons", ["Little drinking, infection, blocked flow, family", "Much calcium: vitamin D, milk, parathyroid, tubular acidosis"]],
    ["s", "Signs", ["Sharp pain, blood in the urine", "Wants to pass urine every few minutes, only drops come", "Or nothing: found on ultrasound"]],
    ["s", "Tests", ["Urine and culture, ultrasound, X-ray, kidney"]],
    ["tb", "Size decides", ["Size", "What happens", "Do"], [["Under 4 mm", "**90%** go alone", "Pain relief, drink"], ["5 to 10 mm", "Less likely", "Ask the surgeon; tamsulosin may help"], ["10 mm or more", "Not alone", "**Surgeon**"]]],
    ["s", "Treat", ["Paracetamol, ibuprofen", "Infection: IV antibiotic", "Kidney tests bad: drink, test again after a few days; still bad: refer", "3 litres a day to prevent the next"]]],
  cmp: [
    ["Pain", "Paracetamol, ibuprofen", "**NSAID first** (diclofenac), then opioid; not in kidney failure", "Works better than morphine", "same", ["eau26"]],
    ["Tamsulosin", "5 to 10 mm", "The same, for stones **low in the ureter**", "Off label; dizzy on standing", "same", ["eau26"]],
    ["Fever, one kidney, or no urine", "Antibiotic", "**Tube to drain within hours**", "Antibiotic alone is not enough", "adds", ["eau26"]],
    ["Diet", "3 litres; much milk named as a cause", "2.5 to 3 L, less salt and meat, **normal** calcium in food", "Do not forbid milk", "diff", ["eau26"]]],
  flag: ["Stones between 4 and 5 mm are missing from the table of sizes."],
  rel: [["stones-adult", "Kidney stones"], ["bladder-stones", "Bladder stones"]] },
{ id: "stricture", pg: "123–124", pdf: 146, t: "Narrow urethra (stricture)",
  one: ["Thin, spraying stream, after injury, catheter or infection. **Do not force a catheter.** Surgeon."],
  b: [
    ["s", "Causes", ["Born with it, injury, inflammation, operation, catheter"]],
    ["s", "Signs", ["Thin stream, better on straining; drops after, spraying, burning", "Infections again and again, retention"]],
    ["s", "Tests", ["X-ray with contrast while passing urine", "Ultrasound: kidney, prostate, rest in the bladder", "Sexual infections"]],
    ["s", "Treat", ["No complaints: watch", "Watch for retention, stones, infection, swollen kidney", "**Refer to the surgeon**"]]],
  cmp: [["Retention and no catheter passes", "Not described", "Catheter through the skin above the pubis", "Try once gently, then call", "adds", ["auastr"]]],
  rel: [["urethral-stricture", "Stricture"]] },
{ id: "aki", pg: "124–125", pdf: 147, t: "Acute kidney injury",
  one: ["Creatinine up **0.3 mg/dL in 48 hours**, or less urine. **Dry? Blocked? Drug?** ECG for potassium. Stop gentamicin and ibuprofen."],
  b: [
    ["s", "Signs", ["Little or no urine, nausea, hiccup, confused, seizure, coma", "Low pressure, fast breathing"]],
    ["s", "Tests", ["Kidney and salts, blood count, urine", "**Ultrasound**, chest X-ray, **ECG**"]],
    ["do", "Treat", ["The cause: give fluid, or open the blockage.", "Balance water and salts.", "No gentamicin, no ibuprofen type.", "Dialysis for high potassium or water in the lungs."]]],
  cmp: [
    ["Definition", "0.3 mg/dL in 48 hours, or a rise with less urine", "KDIGO also: **1.5 times** the old value in 7 days, or under 0.5 mL/kg an hour for 6 hours", "Weigh, and measure urine", "adds", ["kdigoaki"]],
    ["High potassium", "Dialysis", "ECG changes: **calcium gluconate** first, then insulin with glucose, salbutamol", "Do this before the transfer", "adds", ["kdigoaki"]],
    ["Furosemide", "Not mentioned", "Only for too much water; it does not heal the kidney", "", "adds", ["kdigoaki"]]],
  rel: [["aki-adult", "Acute kidney injury"], ["aki-child", "In children"]] },
{ id: "ckd", pg: "125–126", pdf: 148, t: "Chronic kidney disease",
  one: ["eGFR **under 60 for 3 months**. Often no signs. Treat pressure and sugar, stop kidney poisons, refer before dialysis is needed."],
  b: [
    ["s", "Signs, late", ["No appetite, tired, headache, itching, nausea, tingling, less urine", "Pale, high pressure, dark skin"]],
    ["s", "Tests", ["Kidney, blood count, urine, **protein to creatinine ratio**, ultrasound", "Hepatitis B, C, HIV; glucose, fats"]],
    ["s", "Treat", ["Pressure, sugar", "Calcium and vitamin D; iron and folic acid", "Nausea, vomiting, bad sleep", "Refer: dialysis?"]]],
  cmp: [
    ["Definition", "eGFR under 60 for 3 months", "**Or** signs of damage with a normal eGFR: albumin 30 mg/g or more, blood, scars", "Test urine albumin in every diabetic", "adds", ["kdigo24"]],
    ["Pressure", "“Target”", "KDIGO: systolic **under 120** if tolerated; others under 130", "Standing pressure too", "adds", ["kdigo24"]],
    ["Protect the kidney", "Pressure and sugar", "Losartan or enalapril at full dose with albumin, **SGLT2 inhibitor**, statin", "Potassium and creatinine after 2 to 4 weeks", "adds", ["kdigo24"]],
    ["Calcium and vitamin D", "For all", "Not routine: too much calcium hardens the vessels", "Measure calcium, phosphate, PTH first", "diff", ["kdigombd"]]],
  rel: [["ckd-adult", "Chronic kidney disease"], ["anaemia-of-ckd", "Anaemia in kidney disease"], ["diabetic-kidney-disease", "Diabetic kidney"]] },
{ id: "bph", pg: "126–127", pdf: 149, t: "Large prostate (BPH)",
  one: ["Man over 40: slow start, weak stream, up at night. **Finger, urine, ultrasound.** Cannot pass urine: catheter now, then refer."],
  b: [
    ["tb", "Signs", ["Filling", "Emptying"], [["Often, urgent", "Slow start, weak, stops and starts"], ["At night, leaks", "Straining, not empty, blood"]]],
    ["s", "Finger in the rectum", ["Normal: like a **walnut**. Hard, uneven, lump: cancer?", "Dull above the pubis: retention"]],
    ["s", "Tests", ["Ultrasound with prostate size and rest after passing urine; urine"]],
    ["s", "Treat", ["Drink less before bed and before going out", "**Tamsulosin, finasteride at night** if the surgeon ordered them; ask about dizziness", "Retention: catheter, refer", "Over **250 mL** left: surgeon"]]],
  cmp: [
    ["Score", "Not given", "**IPSS** at each visit", "Calculator below", "adds", ["auabph"]],
    ["Tamsulosin", "By the surgeon", "Any doctor, 0.4 mg a day, if it bothers him", "Tell the eye surgeon before cataract surgery", "diff", ["auabph"]],
    ["Finasteride", "At night", "Only for a **large** prostate; works after 6 months; halves PSA", "Time of day does not matter", "adds", ["auabph"]]],
  rel: [["bph-adult", "Large prostate"], ["prostate-cancer-adult", "Prostate cancer"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg6", title: "Kidney and urine: STG 2024, chapter 6", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Urine infection, nephritis, nephrotic syndrome, stones, stricture, acute and chronic kidney disease and the prostate, compared with KDIGO, EAU, AUA and WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["uti-adult", "stones-adult", "aki-adult", "ckd-adult", "bph-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Burning, no fever</h4><p>Bladder: nitrofurantoin 5 to 7 days.</p></div>
<div><h4>Fever + flank pain</h4><p>Kidney: culture, IV antibiotic, refer.</p></div>
<div><h4>Cola urine + pressure</h4><p>Nephritis: little salt and fluid.</p></div>
<div><h4>Foam + swelling</h4><p>Nephrotic: urine protein, refer.</p></div>
<div><h4>Colic</h4><p>NSAID. Fever too: drain today.</p></div>
<div><h4>Creatinine up</h4><p>Dry, blocked, drug? ECG.</p></div>
</div>
${chart("Little or no urine", [d("Bladder full (feel, tap, ultrasound)?"), a, b([
 ["Full", e("Catheter. Does not pass: do not force, refer")],
 ["Empty", s("Creatinine, potassium, ECG, ultrasound"), a, d("Potassium high or ECG changed?"), b([["Changed", e("Calcium gluconate, insulin with glucose, refer")], ["Normal", d("What is it?"), b([["Dry, low pressure", s("Fluid in steps of 250 to 500 mL")], ["Swollen kidneys", e("Blocked: drain")], ["Blood and protein", e("Nephritis: refer the same day")], ["New drug", s("Stop it")]])]])]])])}` },
top("exam"),
top("uti", chart("Adult with burning urine", [d("Fever, flank pain, vomiting?"), a, b([
 ["Any of these", d("Low pressure, confused, stone, pregnant?"), b([["Any danger", e("Hospital: culture, IV antibiotic, ultrasound")], ["No danger", s("Culture, 7 days, see again in 48 hours")]])],
 ["None of these", d("Who?"), b([["Woman, not pregnant", ok("Nitrofurantoin 5 to 7 days, no culture needed")], ["Pregnant", s("Culture, 7 days, culture again")], ["Man", s("Culture, 7 days, examine the prostate")]])]])]),
 drugs(["nitrofurantoin", "nitrofurantoin"], ["cotrimoxazole", "co-trimoxazole"], ["amoxicillin", "amoxicillin"], ["ceftriaxone", "ceftriaxone"], ["gentamicin", "gentamicin"]) + `<p>See also <a href="#/bt/nag">the Bhutan antibiotic guideline</a>.</p>`),
top("agn", "", drugs(["furosemide", "furosemide"], ["hydrochlorothiazide", "hydrochlorothiazide"], ["hydralazine", "hydralazine"])),
top("nephrotic", "", drugs(["furosemide", "furosemide"], ["losartan", "losartan"], ["prednisolone", "prednisolone"])),
top("stones", chart("Loin colic", [s("Pain relief, urine, kidney tests, pregnancy test. Over 60: think of the aorta"), a, d("Fever, one kidney, no urine, or pain that will not stop?"), a, b([
 ["Any of these", e("Antibiotic + drainage today")],
 ["None of these", d("Size"), b([["Under 5 mm", ok("Home, drink, sieve the urine")], ["5 to 10 mm", s("Tamsulosin 0.4 mg, see again in 2 to 4 weeks")], ["Over 10 mm", s("Surgeon")]])]])]), drugs(["tamsulosin", "tamsulosin"], ["ibuprofen", "ibuprofen"])),
top("stricture"),
top("aki", "", drugs(["calcium_gluconate", "calcium gluconate"], ["insulin_soluble", "insulin"], ["dextrose", "glucose"], ["salbutamol", "salbutamol"])),
top("ckd", "", drugs(["losartan", "losartan"], ["enalapril", "enalapril"], ["calcium_carbonate", "calcium carbonate"]) + calc("egfrcalc", "Calculator: eGFR")),
top("bph", "", drugs(["tamsulosin", "tamsulosin"], ["finasteride", "finasteride"]) + calc("ipss", "Calculator: IPSS")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The international guidelines here were read as summaries; WHO AWaRe was read in the original.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Nephritic or nephrotic?", "Nephritic: blood, pressure, little urine. Nephrotic: over 3 g protein, low albumin, great swelling.")}
${qa("Student", "Most common germ in the urine?", "E. coli.")}
${qa("Student", "Three groups of causes of acute kidney injury?", "Too little blood flow, kidney itself, blocked outflow.")}
${qa("Student", "Polyuria begins at?", "3 litres in 24 hours.")}
${qa("Intern", "Old woman, catheter, cloudy urine, no fever. Antibiotic?", "No.")}
${qa("Intern", "Colic and 39 °C?", "Emergency. Pus above the stone: drain today, antibiotic now.")}
${qa("Intern", "Kidney injury, wide QRS on the ECG?", "Calcium gluconate IV at once, before any result.")}
${qa("Intern", "Nephritis: urine yesterday 400 mL. Fluid today?", "400 + 500 = 900 mL.")}
${qa("Doctor", "Creatinine up 20% after starting losartan?", "Accept up to 30%. Check potassium. More than 30%: stop, think of narrow kidney arteries.")}
${qa("Doctor", "Which medicines to stop in a dry, vomiting CKD patient?", "Losartan or enalapril, diuretics, metformin, NSAID, SGLT2 tablets, until well.")}
${qa("Doctor", "PSA 3 on finasteride for a year?", "Count it double: 6.")}
${qa("Case", "Man of 72, no urine for 14 hours, belly pain, swelling to the navel.", O(["Acute retention: catheter now, note the amount.", "Kidney tests, urine.", "Tamsulosin, treat constipation, stop cold medicine and antihistamine.", "Rectal examination.", "Measure urine each hour: very much can follow.", "Refer; try without catheter after 2 to 3 days."]))}
${qa("Case", "Farmer, 3 days diarrhoea, takes ibuprofen; 88/50, creatinine 3.4 (before 0.9), potassium 6.6, tall T waves.", O(["Dry + ibuprofen: acute kidney injury.", "Calcium gluconate IV, ECG again.", "Insulin with glucose, salbutamol nebuliser.", "Fluid in steps, urine catheter.", "Stop ibuprofen; no gentamicin.", "No urine, or potassium stays high: dialysis centre now."]))}
${qa("Case", "Boy of 9, face swollen, cola urine, 150/100, skin sores 3 weeks ago.", O(["Nephritis after Streptococcus.", "Furosemide, little salt, fluid by yesterday’s urine.", "Headache or seizure: pressure crisis, refer now.", "Penicillin if sores are still there.", "Weight, pressure, urine every day."]))}` },
refs("stg6", ["aware22", "bturine26", "idsabact", "niceuti", "kdigogd", "eau26", "auastr", "kdigoaki", "kdigo24", "kdigombd", "auabph"])
]});
})();
