/* Acute hepatic porphyrias (AIP, variegate, hereditary coproporphyria, ALAD deficiency) and porphyria cutanea tarda — adolescents and adults.
   NEW page (batch N-44, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Acute Porphyrias (Bonkovsky & Rudnick, Jan 2025, updated Mar 2026: AIP
   commonest, then VP, HCP, ALAD-deficiency porphyria (very rare, recessive); autosomal dominant with low penetrance — clinical expression in
   a minority of heterozygotes, rare before puberty; women more often; triggers — luteal phase/progestogens, porphyrinogenic drugs
   (barbiturates, hydantoins, many antiseizure drugs, sulfonamides/trimethoprim, others; check drugs-porphyria.org / American Porphyria
   Foundation database), fasting/low-carbohydrate diets, alcohol, smoking, organic solvents, infection, surgery, stress; attack = severe
   abdominal pain out of proportion to a non-tender abdomen, vomiting, constipation, tachycardia, hypertension, red-brown urine, motor
   neuropathy that can progress to bulbar and respiratory paralysis, seizures, psychiatric symptoms, hyponatraemia (vomiting + hypotonic
   fluids or SIADH), hypomagnesaemia; VP/HCP may also have blistering photosensitivity; late — persistent weakness, cirrhosis, HCC,
   hypertension, CKD; diagnosis — rapid qualitative urine PBG, then quantitative ALA, PBG and creatinine on the same random sample; PBG and
   ALA > 10 mg/g creatinine = attack (unless known carrier with high baseline); normal ratios → another diagnosis; raised ALA + coproporphyrin
   with near-normal PBG → lead poisoning, ALAD deficiency, tyrosinaemia; genetic testing confirms type and finds carrier relatives;
   treatment — remove triggers, admit to quiet dark room, monitor HR, BP, fluids, electrolytes, neurological, bladder, respiratory function
   and SpO2; non-porphyrinogenic symptom drugs; dextrose 300–500 g/day (3 L 10% via central line over 24 h = 125 mL/h, or 1 L 50% to avoid
   overhydration and hyponatraemia); IV heme (hematin or heme arginate 3–4 mg/kg once daily × 4 days, ideally with albumin; phlebitis)
   immediately in severe attacks, electrolyte imbalance or weakness — delay worsens nerve damage; tolvaptan anecdotal for hyponatraemia;
   levetiracetam appears safe for seizures; givosiran 2.5 mg/kg SC monthly for adults with recurrent attacks (LFT rise, creatinine,
   homocysteine, possible pancreatitis, fatigue); liver transplant for refractory disease (5-year survival 82% in a European series); patients
   must not be liver donors; prevention — avoid drugs, heavy alcohol, smoking, stress, solvents, crash diets, fasting; gradual weight loss only
   in remission; sun protection (zinc/titanium oxide) in VP/HCP carriers; carrier card / medical alert; high-carbohydrate diet; treat
   hypertension aggressively with safe drugs; HCC surveillance with liver ultrasound yearly or twice yearly from > 49 years; premenstrual
   attacks — givosiran, prophylactic heme, or GnRH agonist + low-dose oestrogen; progestin-containing pills may worsen).
   Merck — Porphyria Cutanea Tarda (Jan 2025, updated Apr 2025: commonest porphyria overall ~1/10 000; hepatic UROD deficiency; type 1
   acquired 75–80%, type 2 familial 20–25%; triggers iron overload, alcohol, smoking, oestrogens, hepatitis C, HIV, halogenated
   hydrocarbons; acute-porphyria drugs do NOT trigger PCT; blisters, erosions, milia, scarring, hypertrichosis on sun-exposed skin; cirrhosis
   ≤ 35%, HCC 7–24%; diagnosis raised plasma porphyrins, urine uroporphyrin + heptacarboxyl porphyrin, faecal isocoproporphyrin, urine
   PBG normal; test all for hepatitis C, HIV, iron studies ± HFE; must be distinguished from VP/HCP; pseudoporphyria — ESKD, UVA,
   furosemide, tetracyclines, sulfonamides, naproxen/NSAIDs; treatment — stop alcohol and smoking; phlebotomy 1 unit every 1–2 weeks
   until ferritin just below normal (usually 6–10 sessions); or low-dose chloroquine/hydroxychloroquine 100–125 mg twice a week (higher
   doses harm the liver); treat hepatitis C with DAAs first; stop oestrogens; pregnancy — phlebotomy ± low-dose chloroquine; monitor ferritin
   and urine porphyrins every 2–3 months; sun protection with zinc/titanium oxide).
   Bhutan STG 2024: no porphyria section (grep 5 Dec 2026). NEML 2025: dextrose 10% and 50%, hydroxychloroquine 200 mg (specialist),
   chloroquine, levetiracetam; no hemin/heme arginate or givosiran listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "acute-porphyria",
title: "Porphyrias — Acute Attacks and Porphyria Cutanea Tarda",
subtitle: "Severe abdominal pain with a soft belly, vomiting, dark urine, weakness or confusion in a young woman — test the urine for PBG before the drug chart makes it worse; blistering fragile hands in a drinker — think PCT",
age: "Adolescent + adult", specs: ["medicine", "gi", "neuro", "derm", "emerg"],
keywords: ["porphyria", "acute porphyria", "acute intermittent porphyria", "AIP", "variegate porphyria", "hereditary coproporphyria", "ALAD deficiency porphyria", "acute hepatic porphyria", "porphobilinogen", "PBG", "ALA", "aminolevulinic acid", "hemin", "haem arginate", "heme arginate", "givosiran", "porphyria cutanea tarda", "PCT", "blistering photosensitivity", "dark red urine", "abdominal pain unexplained", "SIADH abdominal pain", "porphyrinogenic drugs", "unsafe drugs porphyria", "phlebotomy porphyria", "hydroxychloroquine low dose", "pseudoporphyria"],
related: ["acute-abdomen-adult", "sodium-adult", "gbs-adult", "epilepsy-adult", "psychosis-adult", "hcc-adult", "hepatitis-adult", "hiv-adult", "wilson-haemochromatosis", "bullous-skin", "alcohol-adult", "ckd-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Severe abdominal pain with a non-tender abdomen, vomiting, constipation, tachycardia, hypertension, red-brown urine, limb weakness, confusion or seizures — especially a woman after puberty, after a new drug, fasting or alcohol ${r(1)}.</p></div>
<div><h4>Test</h4><p>Rapid urine PBG screen; then quantitative PBG, ALA and creatinine on the <b>same random sample</b>. PBG and ALA &gt; 10 mg/g creatinine = attack. Check sodium and magnesium ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Stop triggers; dextrose 300–500 g/day; <b>IV heme 3–4 mg/kg daily × 4 days</b> at once if severe, weak or hyponatraemic; opioids and ondansetron for symptoms; levetiracetam for seizures ${r(1)}.</p></div>
<div><h4>PCT</h4><p>Blisters, erosions, milia and scars on backs of hands; urine PBG normal. Test HCV, HIV, ferritin. Phlebotomy or low-dose hydroxychloroquine; stop alcohol, smoking, oestrogen ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on porphyria ${r(3)}. NEML 2025 lists dextrose 10% and 50%, chloroquine, hydroxychloroquine (specialist) and levetiracetam; hemin, heme arginate and givosiran are not listed ${r(4)} ${LB.loc()}. Urine PBG and porphyrin testing and genetic testing need a referral laboratory ${LB.exp("BHUTAN / INDIA PORPHYRIN LAB ACCESS")}. Until heme can be obtained, give dextrose, stop every possible trigger and watch breathing and sodium closely.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Key points"], [
["Acute intermittent porphyria (AIP)", "Commonest acute porphyria; neurovisceral attacks only " + r(1)],
["Variegate porphyria (VP)", "Attacks <b>and</b> blistering photosensitivity " + r(1)],
["Hereditary coproporphyria (HCP)", "Attacks ± blistering skin " + r(1)],
["ALAD-deficiency porphyria", "Very rare, recessive; urine ALA high, PBG near normal " + r(1)],
["Porphyria cutanea tarda (PCT)", "Commonest porphyria overall (~1 in 10 000); skin only, no attacks; usually acquired " + r(2)]
])}
<p>The acute porphyrias are autosomal dominant with low penetrance: most carriers never have an attack, attacks are rare before puberty and commoner in women. Treatment of an attack is the same whatever the type; typing matters mainly to find carrier relatives ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Each porphyria is a partial deficiency of one enzyme in haem synthesis. In the acute porphyrias, anything that switches on hepatic ALA synthase-1 — drugs that induce cytochrome P450, progesterone, fasting — overwhelms the weak step, and the neurotoxic precursors ALA and PBG pour out, causing autonomic, peripheral and central nerve dysfunction. Glucose and haem both switch ALA synthase-1 off, which is why dextrose and IV heme work; givosiran silences the same enzyme ${r(1)}.</p>
<p>In PCT, hepatic uroporphyrinogen decarboxylase activity falls below about a quarter of normal, usually because iron, alcohol, oestrogen, hepatitis C, HIV or smoking increase oxidative stress in the liver. Porphyrins build up and reach the skin, where light makes them toxic ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Dextrose vs heme first", "Heme is more effective; dextrose alone only for mild attacks or while heme is obtained " + r(1)],
["Which drugs are safe", "Lists change; check drugs-porphyria.org or the American Porphyria Foundation database for every new drug " + r(1)],
["Combined oral contraceptives", "Low-dose pills sometimes used, but the progestogen may provoke attacks " + r(1)],
["PCT with hepatitis C", "Cure HCV with direct-acting antivirals first, then decide on phlebotomy or hydroxychloroquine " + r(2)],
["Red-cell PBG deaminase", "No longer routine — ~5% of AIP have normal values; genetic testing preferred " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h4>Acute attack</h4>
<ul>
<li><b>Abdominal pain</b> — severe, poorly localised, out of proportion to a soft, non-tender abdomen; vomiting, constipation, distension ${r(1)}.</li>
<li><b>Autonomic:</b> tachycardia, hypertension; paralytic ileus; a minority develop acute pancreatitis ${r(1)}.</li>
<li><b>Red or red-brown urine</b> not present before the attack ${r(1)}.</li>
<li><b>Motor neuropathy</b> — weakness usually starting in the limbs, can reach tetraplegia; bulbar involvement causes respiratory failure; back or thigh pain and paraesthesia ${r(1)}.</li>
<li><b>CNS:</b> insomnia, anxiety, apathy, delirium, agitation, hallucinations, psychosis, seizures (worse with low sodium or magnesium); posterior reversible encephalopathy ${r(1)}.</li>
<li><b>Electrolytes:</b> hyponatraemia (vomiting plus hypotonic fluids, or SIADH) and low magnesium ${r(1)}.</li>
<li>VP and HCP: blisters and fragile skin on sun-exposed areas as well ${r(1)}.</li>
</ul>
<h4>Porphyria cutanea tarda</h4>
<ul>
<li>Fragile skin on backs of hands, forearms, face, ears; tense blisters (some haemorrhagic) after minor trauma, erosions, slow healing, atrophic scars and milia ${r(2)}.</li>
<li>Facial hypertrichosis, patchy pigmentation, scleroderma-like plaques; phototoxicity is delayed so patients may not link it to the sun ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Surgical acute abdomen", "Tenderness, guarding, raised inflammatory markers, imaging findings " + P("acute-abdomen-adult", "Acute abdomen")],
["Guillain–Barré syndrome", "Ascending weakness without the abdominal pain and dark urine; CSF protein " + P("gbs-adult", "GBS")],
["Lead poisoning", "Raised ALA and coproporphyrin with near-normal PBG; blood lead " + r(1)],
["Primary psychiatric illness", "No abdominal pain, autonomic signs or dark urine " + P("psychosis-adult", "Psychosis")],
["Pancreatitis, renal colic, bowel obstruction", "Lipase, urinalysis, imaging " + P("pancreatitis-adult", "Pancreatitis")],
["Pseudoporphyria (skin)", "PCT-like blisters with normal porphyrins — end-stage kidney disease, UVA, furosemide, tetracyclines, sulfonamides, NSAIDs " + r(2)],
["Other blistering disease", "Bullous pemphigoid, epidermolysis bullosa acquisita " + P("bullous-skin", "Bullous disease")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h4>Suspected acute attack</h4>
<ul>
<li>Rapid qualitative urine PBG in any unexplained severe abdominal pain with constipation, vomiting, tachycardia, weakness, bulbar or psychiatric symptoms ${r(1)} ${LB.exp("URINE PBG KIT AVAILABILITY")}.</li>
<li>Positive or high suspicion → quantitative <b>PBG, ALA and creatinine on the same random urine</b>; a 24-h collection is not needed ${r(1)}.</li>
<li>PBG and ALA &gt; 10 mg/g creatinine = acute attack (known carriers may have high baseline values) ${r(1)}.</li>
<li>Normal ratios → look for another diagnosis; urine porphyrin profile if needed ${r(1)}.</li>
<li>Sodium, magnesium, renal and liver function; FBC; ECG ${r(1)}.</li>
<li>Monitor vital capacity/respiratory function, power, bladder ${r(1)} ${LB.exp("VITAL CAPACITY THRESHOLD FOR ICU")}.</li>
<li>Genetic testing confirms the type and allows testing of relatives ${r(1)}.</li>
</ul>
<h4>Suspected PCT</h4>
<ul>
<li>Plasma porphyrins raised; urine uroporphyrin and heptacarboxyl porphyrin raised; faecal isocoproporphyrin; urine PBG normal ${r(2)}.</li>
<li>Every patient: hepatitis C, HIV, serum iron, ferritin, TIBC; HFE testing if iron overloaded ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Porphyria attack helper", html: `<div class="calc" data-calc="porphplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Acute attack</h4>
<ol>
<li>Admit (unless mild) to a quiet, darkened single room. Stop every possible trigger — check each drug against a porphyria drug database ${r(1)}.</li>
<li>Monitor heart rate, BP, fluid balance, electrolytes including magnesium, neurological status, bladder, muscle power, reflexes, respiratory function and SpO2 continuously ${r(1)}.</li>
<li><b>Carbohydrate:</b> dextrose 300–500 g/day — orally if not vomiting; otherwise 3 L of 10% over 24 h (125 mL/h) via a central line, or 1 L of 50% to avoid fluid overload and hyponatraemia ${r(1)}.</li>
<li><b>IV heme</b> (hematin or heme arginate) <b>3–4 mg/kg once daily for 4 days</b> — start immediately in severe attacks, electrolyte imbalance or any weakness; delay means worse and slower nerve recovery. Give with albumin where possible to reduce phlebitis ${r(1)}.</li>
<li>Symptoms: opioids for pain, ondansetron for vomiting — non-porphyrinogenic drugs only ${r(1)}.</li>
<li>Seizures: correct sodium and magnesium; levetiracetam appears safe — many other antiseizure drugs worsen attacks ${r(1)}.</li>
<li>Hyponatraemia: avoid hypotonic fluids; tolvaptan has anecdotal support ${r(1)} ${P("sodium-adult", "Sodium")}.</li>
<li>Bulbar involvement can cause respiratory failure — rising weakness or bulbar signs need a setting that can ventilate ${r(1)} ${LB.exp("ICU REFERRAL THRESHOLD")}.</li>
</ol>
<h4>Recurrent attacks</h4>
<ul>
<li>Adults: <b>givosiran 2.5 mg/kg SC monthly</b>; or prophylactic heme before predictable (e.g. premenstrual) attacks ${r(1)}.</li>
<li>Premenstrual attacks: GnRH agonist plus low-dose oestrogen; progestogen pills may worsen ${r(1)}.</li>
<li>Refractory disease: liver transplantation can cure AIP ${r(1)}.</li>
</ul>
<h4>Porphyria cutanea tarda</h4>
<ul>
<li>Stop alcohol and smoking; stop oestrogen during treatment ${r(2)}.</li>
<li><b>Phlebotomy</b> one unit every 1–2 weeks until ferritin is just below normal — usually 6–10 sessions ${r(2)}.</li>
<li>Or <b>low-dose</b> ${dr("hydroxychloroquine")} or ${dr("chloroquine")} 100–125 mg twice a week until remission; higher doses damage the liver ${r(2)}.</li>
<li>Hepatitis C: direct-acting antivirals first; treat HIV ${r(2)} ${P("hepatitis-adult", "Hepatitis")}.</li>
<li>Monitor ferritin and urine porphyrins every 2–3 months until remission ${r(2)}.</li>
<li>Sun protection with clothing, hats and zinc or titanium oxide creams; ordinary UVB sunscreens do not help ${r(2)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Hemin / heme arginate", "3–4 mg/kg IV daily × 4 days for attacks " + r(1)],
[dr("dextrose") + " 10% or 50%", "300–500 g/day carbohydrate loading " + r(1)],
[dr("morphine"), "Pain in attacks " + r(1)],
[dr("ondansetron"), "Vomiting " + r(1)],
[dr("levetiracetam"), "Seizures during attacks " + r(1)],
["Givosiran", "2.5 mg/kg SC monthly — recurrent attacks, adults " + r(1)],
[dr("hydroxychloroquine") + " / " + dr("chloroquine"), "PCT: 100–125 mg twice weekly " + r(2)],
["Barbiturates, hydantoins (phenytoin), other antiseizure drugs, trimethoprim, progesterone and related steroids", "<b>Avoid</b> — named triggers; check every other drug in the database " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Young women:</b> attacks cluster in the luteal phase; plan contraception with a specialist ${r(1)}.</li>
<li><b>Pregnancy (PCT):</b> phlebotomy, adding low-dose chloroquine if refractory; skin often improves as pregnancy advances ${r(2)}.</li>
<li><b>Children:</b> attacks rare before puberty — test at-risk children before puberty so precautions can start ${r(1)}; PCT in children is rare (small-volume phlebotomy or weight-based chloroquine) ${r(2)}.</li>
<li><b>Dialysis patients:</b> PCT-like disease; hydroxychloroquine ineffective; erythropoietin may allow phlebotomy; desferrioxamine adjunct ${r(2)}.</li>
<li><b>Surgery and anaesthesia:</b> surgery and fasting are triggers — avoid prolonged fasting, give dextrose, check every drug ${r(1)} ${LB.exp("PERIOPERATIVE PORPHYRIA PROTOCOL")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Third admission with 'non-specific abdominal pain', normal scans, dark urine", "Send urine PBG during pain " + r(1)],
["Seizure in an attack", "Check sodium and magnesium; levetiracetam — avoid phenytoin, barbiturates and other antiseizure drugs " + r(1)],
["Weakness spreading to arms on day 3", "Start heme now; monitor respiratory function closely " + r(1) + " " + LB.exp("ICU REFERRAL THRESHOLD")],
["Known AIP carrier needs antibiotics", "Check the database — trimethoprim is a named trigger " + r(1)],
["Blistering hands, heavy drinker, HCV positive", "PCT: HCV treatment, stop alcohol, then phlebotomy or low-dose HCQ " + r(2)],
["PCT-like blisters on haemodialysis", "Pseudoporphyria vs true PCT — measure porphyrins " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Respiratory paralysis, seizures, severe hyponatraemia; persistent weakness and muscle wasting after attacks ${r(1)}.</li>
<li>Later life: cirrhosis, <b>hepatocellular carcinoma</b>, hypertension and chronic kidney disease, especially after previous attacks ${r(1)} ${P("hcc-adult", "HCC")}.</li>
<li>PCT: cirrhosis in up to 35%, HCC 7–24% ${r(2)}.</li>
<li>Acute porphyria patients must never donate their liver ${r(1)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Carrier card and medical alert; flag in the record; trigger list given to the patient ${r(1)}.</li>
<li>High-carbohydrate diet; no crash diets or fasting; gradual weight loss only in remission ${r(1)}.</li>
<li>Treat hypertension aggressively with safe drugs; renal function; nephrology if impaired ${r(1)}.</li>
<li>Liver ultrasound yearly or twice yearly from age &gt; 49 ${r(1)}.</li>
<li>Offer genetic testing to first-degree relatives ${r(1)}.</li>
<li>Givosiran: liver enzymes, creatinine, homocysteine; watch for pancreatitis ${r(1)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained severe abdominal pain ± weakness, confusion, dark urine", [F.s("Urine PBG screen"), F.a, F.d("Positive?"), F.a, F.b([["Yes", F.s("Quantitative ALA/PBG/creatinine · Na, Mg · stop triggers · dextrose · heme if severe/weak/low Na")], ["No", F.s("Other cause — surgical, metabolic, lead, neurological")]]), F.a, F.e("Carrier card · trigger list · test relatives")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Laparotomy for pain with a soft abdomen", "Surgery and fasting worsen the attack", "Urine PBG first " + r(1)],
["Phenytoin or a barbiturate for the seizure", "Fuels the attack", "Levetiracetam " + r(1)],
["Large volumes of 5% dextrose", "Severe hyponatraemia", "10% via central line or 50% " + r(1)],
["Waiting for weakness before heme", "Permanent nerve damage", "Early heme " + r(1)],
["Treating PCT like an acute porphyria (and missing VP)", "VP gets dangerous drugs", "Urine PBG + porphyrin pattern " + r(2)],
["Full-dose hydroxychloroquine in PCT", "Hepatitis and worse porphyria", "100–125 mg twice weekly " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Cardinal urine sign in an acute porphyria attack?", "Red or red-brown urine; screen for porphobilinogen.")}
${qa("Intern/MO", "Which value confirms an acute attack?", "Urine PBG and ALA > 10 mg/g creatinine on the same sample.")}
${qa("Registrar", "Dose of IV heme?", "3–4 mg/kg once daily for 4 days.")}
${qa("Registrar", "Safe antiseizure drug in an attack?", "Levetiracetam.")}
${qa("Specialist", "Four associations to test in PCT?", "Hepatitis C, HIV, iron overload (HFE), alcohol/oestrogen/smoking exposure.")}
${qa("Specialist", "Mechanism of givosiran?", "siRNA that down-regulates hepatic ALA synthase-1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Acute Porphyrias. Jan 2025, updated Mar 2026. <a href="https://www.merckmanuals.com/professional/hematology/the-porphyrias/acute-porphyrias" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Porphyria Cutanea Tarda. Jan 2025, updated Apr 2025. <a href="https://www.merckmanuals.com/professional/hematology/the-porphyrias/porphyria-cutanea-tarda" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no porphyria section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck acute porphyrias", "<span class='pass'>Read</span>", "Mar 2026 update"],
["Merck PCT", "<span class='pass'>Read</span>", "Apr 2025 update"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; dextrose, HCQ, levetiracetam listed"],
["Unsafe-drug list", "<span class='warn'>Partial</span>", "Only drug classes named by Merck listed; always check drugs-porphyria.org"],
["Perioperative and ICU thresholds", "<span class='warn'>Open</span>", "Marked for local expert review"]
])}` }
]
});
})();
