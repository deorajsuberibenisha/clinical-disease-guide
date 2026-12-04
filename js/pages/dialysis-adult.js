/* Dialysis (kidney replacement therapy) — indications, access, complications — adults. NEW page (batch N-17, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: Merck Manual Professional — Overview of kidney replacement therapy (Sept 2026: modalities; KRT does not correct EPO or
   vitamin D deficiency; continuous therapy mostly AKI/unstable; team care; plan before ESKD; psychosocial care; table — HD indications: fluid overload incl.
   refractory HF, hyperkalaemia, hypercalcaemia, metabolic acidosis, pericarditis, uraemic neurological symptoms that cannot otherwise be controlled, GFR
   <5–10 in CKD, some poisonings; PD same except poisonings, for poor vascular access or self-care; PD absolute contraindications — lost peritoneal function,
   adhesions, recent abdominal wounds, fistulas, wall defects; haemoperfusion for some poisonings — lithium etc.); Haemodialysis (Sept 2026: 3–5 h three
   times weekly; URR ≥65% or Kt/V ≥1.2 adequate; AV fistula preferred, create ≥6 months before need, matures 2–3 months; right internal jugular for
   catheters, non-tunnelled lines 2–6 weeks; access complications infection, stenosis, thrombosis, aneurysm; hypotension in 4–17% of sessions — commonest;
   cramps, pruritus, restless legs, nausea, headache; dysequilibrium syndrome; amyloidosis; ~17% annual mortality, 5-year survival ~40%, mostly CV);
   Peritoneal dialysis (Sept 2026: no vascular access, home-based, preferred for small children; CAPD 2–3 L 4–5 exchanges/day; IPD for AKI in
   resource-limited settings, 30–40 min dwell, multiple exchanges over 12–48 h; complications peritonitis and exit-site infection commonest, hernias,
   hyperglycaemia, hypokalaemia, hypoalbuminaemia). Bhutan STG §6.6–6.7 (AKI: dialysis for hyperkalaemia and pulmonary oedema; CKD: refer to specialist
   centre to evaluate need for dialysis). NEML 2025: erythropoietin 2000 IU, iron sucrose, calcium carbonate, calcitriol 0.25 µg, sevelamer 800 mg listed.
   Bhutan dialysis centre details are local knowledge — marked. Covers remaining-list item 'Dialysis: indications, access, complications'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "dialysis-adult",
title: "Dialysis — Indications, Access and Complications",
subtitle: "When to start (fluid, potassium, acid, pericarditis, uraemic brain, very low GFR, some poisons), haemodialysis vs peritoneal dialysis, protecting the fistula arm, and managing hypotension, line sepsis and peritonitis",
age: "Adult", specs: ["neph", "medicine", "emerg"],
keywords: ["dialysis", "haemodialysis", "hemodialysis", "peritoneal dialysis", "CAPD", "kidney replacement therapy", "renal replacement therapy", "AV fistula", "arteriovenous fistula", "dialysis catheter", "urea reduction ratio", "Kt/V", "intradialytic hypotension", "dialysis disequilibrium", "PD peritonitis", "end-stage kidney disease", "ESKD"],
related: ["ckd-adult", "aki-adult", "potassium-adult", "acidbase-adult", "pericarditis-adult", "poisoning-adult", "anaemia-adult", "calcium-adult", "pkd-adult", "sepsis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Dialysis replaces the filtering (not the hormone) work of failed kidneys. It is started for problems that cannot be controlled otherwise, or in planned CKD when GFR falls to about 5–10 ${r(1)}.</p>
<div class="glance">
<div><h4>Urgent indications</h4><p>Refractory fluid overload, hyperkalaemia, metabolic acidosis, uraemic pericarditis or encephalopathy, some poisonings ${r(1)}.</p></div>
<div><h4>Haemodialysis</h4><p>3–5 h three times a week via AV fistula (best) or catheter; adequate if urea falls ≥65% ${r(2)}.</p></div>
<div><h4>Peritoneal dialysis</h4><p>At home, no vascular access; also usable for AKI where HD is unavailable ${r(3)}.</p></div>
<div><h4>Watch for</h4><p>HD: hypotension, line infection, access clot. PD: peritonitis, exit-site infection ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG: dialysis for AKI with hyperkalaemia or pulmonary oedema; refer CKD patients to a specialist centre to evaluate need for dialysis ${r(4)}. Haemodialysis is centred at the national referral hospital and a few regional hospitals ${LB.loc()}. Kidney transplant is usually done abroad ${LB.loc()}. NEML 2025 lists erythropoietin, iron sucrose, calcium carbonate, calcitriol and sevelamer ${r(5)}.</p>`)}
` },

{ id: "overview", title: "Modalities", html: `
${tbl(["Modality", "Use", "Notes"], [
["Intermittent haemodialysis", "Chronic kidney failure, AKI, poisoning", "Needs vascular access; 3–5 h ×3/week " + r(2)],
["Continuous haemofiltration/HD", "AKI in unstable ICU patients", "Slower fluid/solute removal " + r(1)],
["Peritoneal dialysis (CAPD/APD)", "Chronic failure at home; small children; poor vascular access", "2–3 L, 4–5 exchanges/day " + r(3)],
["Intermittent PD (IPD)", "AKI in resource-limited settings", "30–40 min dwells, many exchanges over 12–48 h " + r(3)],
["Haemoperfusion", "Some poisonings (e.g. lithium, barbiturates)", "Rare " + r(1)],
["Kidney transplant", "Best long-term option for suitable patients", LB.exp("STANDARD")]
])}
<p>Dialysis does not replace erythropoietin or activated vitamin D — anaemia and bone disease still need drugs ${r(1)}.</p>
` },

{ id: "patho", title: "How it works", html: `${F.chart("Dialysis", [F.s("Blood and dialysate separated by a membrane (dialyser or peritoneum)"), F.a, F.s("Diffusion removes urea, creatinine, potassium; adds bicarbonate"), F.a, F.s("Filtration/osmosis removes excess water"), F.a, F.e("Corrects fluid, electrolytes and uraemia")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position", "Local"], [
["When to start in CKD", "Symptoms/complications not otherwise controlled; GFR &lt;5–10 " + r(1), "Late presentation common — refer early " + LB.loc()],
["Access", "Fistula ≥6 months before need " + r(2), "Most start on a catheter " + LB.exp("LOCAL PATTERN NOT VERIFIED")],
["HD vs PD", "Similar 5-year survival (~40%) " + r(2), "Choice by availability, home support"]
])}
` },

{ id: "presentation", title: "When to start — clinical clues", html: `
<ul>
<li>Breathlessness/pulmonary oedema not responding to diuretics ${r(1)}.</li>
<li>Potassium high despite medical treatment; severe acidosis ${r(1)} ${P("potassium-adult", "Potassium")} ${P("acidbase-adult", "Acid–base")}.</li>
<li>Pericardial rub/effusion; confusion, asterixis, seizures (uraemia) ${r(1)} ${P("pericarditis-adult", "Pericarditis")}.</li>
<li>Uraemic symptoms: nausea, vomiting, itching, weight loss, poor appetite ${LB.exp("STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 56-year-old with diabetic CKD (eGFR 7) has 2 weeks of vomiting, itching and breathlessness; K 6.8 mmol/L despite treatment, bicarbonate 12. → Emergency haemodialysis via right internal jugular catheter; plan an AV fistula (non-dominant arm) for long-term HD or discuss PD ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Problems in dialysis patients", html: `
${tbl(["Problem", "Think of"], [
["Fever in HD patient", "Catheter/access infection, endocarditis " + r(2) + " " + P("sepsis-adult", "Sepsis")],
["Cloudy PD fluid + abdominal pain", "PD peritonitis " + r(3)],
["Confusion/seizure during first sessions", "Dialysis dysequilibrium " + r(2)],
["Breathless between sessions", "Fluid gain, missed session, pericardial effusion " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Monitoring", html: `
<ul>
<li>Session adequacy: urea reduction ratio = (pre − post) / pre × 100 ≥65%, or Kt/V ≥1.2 ${r(2)}.</li>
<li>Pre-dialysis potassium, bicarbonate, Hb, calcium, phosphate, PTH, albumin ${LB.exp("STANDARD")}.</li>
<li>Access: thrill and bruit daily; pain, swelling, redness, skin breakdown, bleeding ${r(2)}.</li>
<li>PD: effluent appearance; cell count and culture if cloudy ${r(3)} ${LB.exp("CELL COUNT STANDARD")}.</li>
<li>Hepatitis B/C and HIV screening for HD units ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "staging", title: "Dialysis indications and URR helper", html: `<div class="calc" data-calc="dialysishelp"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Planning (CKD) ${r(1)} ${r(2)}</h3>
<ul>
<li>Educate and decide modality before dialysis is needed; involve family; psychosocial support.</li>
<li>Create an AV fistula at least 6 months before expected need (matures in 2–3 months); protect that arm — no BP cuffs, cannulas or blood draws ${LB.exp("ARM PROTECTION STANDARD")}.</li>
<li>Hepatitis B vaccination before HD ${LB.exp("STANDARD")}.</li>
</ul>
<h3>Haemodialysis ${r(2)}</h3>
<ul>
<li>Usually 3–5 h three times weekly; anticoagulate circuit (${dr("heparin_ufh")}) or saline flushes.</li>
<li>Catheter: right internal jugular preferred; non-tunnelled line lasts 2–6 weeks with strict asepsis; use only for dialysis.</li>
<li>Intradialytic hypotension: slow fluid removal, review antihypertensives, look for sepsis/cardiac cause.</li>
<li>Prevent dysequilibrium with short, gentle first sessions ${LB.exp("STANDARD")}.</li>
</ul>
<h3>Peritoneal dialysis ${r(3)}</h3>
<ul><li>Sterile technique; flush set before filling (fewer peritonitis episodes); IPD for AKI where HD is not available.</li><li>Cloudy effluent/abdominal pain: treat as peritonitis — culture and intraperitoneal antibiotics per unit protocol ${LB.exp("ANTIBIOTIC REGIMEN NOT VERIFIED")}.</li></ul>
<h3>CKD complications continue ${P("ckd-adult", "CKD")}</h3>
<ul><li>Anaemia: erythropoietin + IV iron; bone: phosphate binders, calcitriol; diet: potassium, phosphate, fluid restriction ${r(5)} ${LB.exp("STANDARD")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Erythropoietin", "Renal anaemia " + LB.exp("STANDARD"), "2000 IU inj"],
["Iron sucrose", "IV iron " + LB.exp("STANDARD"), "20 mg/mL"],
["Calcium carbonate / sevelamer", "Phosphate binders " + LB.exp("STANDARD"), "Listed"],
["Calcitriol", "Secondary hyperparathyroidism " + LB.exp("STANDARD"), "0.25 µg"],
[dr("heparin_ufh"), "Circuit anticoagulation " + r(2), "Listed"]
])}
<p>Adjust doses of renally cleared drugs; many drugs are removed by dialysis — check the drug library ${LB.exp("STANDARD")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Small children:</b> PD often preferred (vascular access difficult) ${r(3)}.</li><li><b>Diabetes:</b> hypoglycaemia on HD with insulin; hyperglycaemia from PD glucose ${r(2)}.</li><li><b>Poisoning:</b> lithium and some others are dialysable ${r(1)} ${P("poisoning-adult", "Poisoning")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["HD patient, fever and rigors on dialysis", "Blood cultures (line and peripheral), IV antibiotics, consider line removal " + r(2) + " " + LB.exp("STANDARD")],
["Fistula lost its thrill", "Thrombosis — urgent vascular/nephrology review " + r(2)],
["Missed sessions, K 7.2, ECG changes", "Calcium gluconate, insulin–glucose, urgent dialysis " + P("potassium-adult", "Potassium")]
])}
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Type", "Haemodialysis", "Peritoneal dialysis"], [
["Commonest", "Hypotension (4–17% of sessions), cramps", "Peritonitis, exit-site infection, hypotension, cramps"],
["Infection", "Bacteraemia, line infection, endocarditis", "Peritonitis"],
["Mechanical", "Fistula thrombosis/stenosis, central vein stenosis", "Catheter blockage, leaks, hernias"],
["Metabolic", "Hypoglycaemia (insulin), hypokalaemia", "Hyperglycaemia, hypoalbuminaemia, lipids"],
["Other", "Dysequilibrium, pruritus, restless legs, amyloidosis", "Peritoneal sclerosis"]
])}
<p>Annual mortality on HD ~17%; 5-year survival ~40%, mainly cardiovascular ${r(2)}.</p>
` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Monthly bloods and adequacy; access checks every session; transplant work-up where possible ${LB.exp("INTERVAL STANDARD")} ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Kidney failure", [F.d("Life-threatening K, fluid, acidosis, pericarditis, encephalopathy, poison?"), F.a, F.b([["Yes", F.s("Urgent dialysis (catheter / IPD)")], ["No, CKD G5", F.s("Plan: education, fistula or PD catheter, vaccines")]]), F.a, F.s("Maintenance HD 3×/week or PD; URR ≥65%"), F.a, F.e("Anaemia, bone, diet, transplant")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Cannulating the fistula arm for bloods", "Access thrombosis", "Protect the arm " + LB.exp("STANDARD")],
["Late referral", "Emergency catheter start, worse survival", "Refer early in CKD " + r(1) + " " + r(4)],
["Ignoring cloudy PD bag", "Peritonitis progresses", "Culture and treat same day " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Name four urgent indications for dialysis.", "Refractory hyperkalaemia, fluid overload, metabolic acidosis, uraemic pericarditis/encephalopathy (and some poisonings).")}
${qa("Intern/MO", "Commonest complication during HD?", "Hypotension.")}
${qa("Registrar", "Adequate URR?", "≥65%.")}
${qa("Specialist", "When should a fistula be created?", "At least 6 months before dialysis is expected (matures in 2–3 months).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of kidney replacement therapy. Sept 2026. <a href="https://www.merckmanuals.com/professional/nephrology/kidney-replacement-therapy/overview-of-kidney-replacement-therapy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Hemodialysis. Sept 2026. <a href="https://www.merckmanuals.com/professional/nephrology/kidney-replacement-therapy/hemodialysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Peritoneal dialysis. Sept 2026. <a href="https://www.merckmanuals.com/professional/nephrology/kidney-replacement-therapy/peritoneal-dialysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines, sections 6.6 (AKI) and 6.7 (CKD).</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck KRT, HD, PD", "<span class='pass'>Read</span>", "Sept 2026"], ["Bhutan STG / NEML", "<span class='pass'>Read</span>", "AKI, CKD; drug list"], ["PD peritonitis antibiotics, anaemia/bone targets", "<span class='unv'>Not verified</span>", "Marked"]], "qc")}` }
]
});
})();
