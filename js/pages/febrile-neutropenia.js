/* Febrile neutropenia (neutropenic sepsis) — NEW (batch N-100, 14 Dec 2026).
   Related: sepsis-adult, sepsis-child, leukaemia-lymphoma, chemo-symptoms, oncology-emergencies, pneumocystis-pneumonia, transfusion-adult.
   Sources read: Bhutan STG 2024 — no neutropenic fever section (grep 0). NICE CG151 Neutropenic sepsis (recommendations): definition
   (neutrophils ≤ 0.5 × 10⁹/L and temperature > 38 °C or signs of sepsis), empiric piperacillin-tazobactam monotherapy within 1 h, no
   aminoglycoside unless local need, risk assessment within 24 h with a validated score (MASCC), switch IV→oral after 48 h in low risk,
   outpatient care for low risk, do not change antibiotics for persistent fever alone, stop when responded regardless of neutrophil count,
   G-CSF not routine for treatment. Merck Manual Professional, Neutropenia: severity grades (mild 1000–1500, moderate 500–1000, severe < 500/µL),
   causes, febrile neutropenia work-up (≥ 2 blood cultures, sites), empiric broad-spectrum therapy, vancomycin only if resistant Gram-positive
   suspected, antifungal if fever persists after 4–7 days, G-CSF (filgrastim 5 mcg/kg SC daily; pegfilgrastim 6 mg) for prophylaxis when
   FN risk ≥ 20–30%. MASCC weights (Klastersky 2000) not read directly — marked. Marked: Bhutan referral pathway (LB.loc), oral step-down
   choices, cold-chain G-CSF availability. No image used. */
registerPage({
id: "febrile-neutropenia",
title: "Febrile neutropenia (neutropenic sepsis)",
subtitle: "A fever in a patient with a very low neutrophil count — usually 7–14 days after chemotherapy. Infection can kill within hours and the usual signs of infection (pus, consolidation, meningism) may be absent. Give IV broad-spectrum antibiotics within 1 hour, then decide on risk.",
age: "Adults and children (any age)", specs: ["onc", "emerg", "medicine", "id"],
keywords: ["febrile neutropenia", "neutropenic sepsis", "neutropenic fever", "neutropaenia", "chemotherapy fever", "low white count fever", "MASCC", "absolute neutrophil count", "ANC", "G-CSF", "filgrastim", "pegfilgrastim", "piperacillin tazobactam"],
related: ["sepsis-adult", "sepsis-child", "leukaemia-lymphoma", "chemo-symptoms", "oncology-emergencies", "pneumocystis-pneumonia", "transfusion-adult", "breast-cancer-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Any patient who had chemotherapy in the last 6 weeks and has a fever <b>&gt; 38 °C</b> or looks septic is neutropenic sepsis until proved otherwise. <b>Give ${dr("piptazo")} within 1 hour of arrival — do not wait for the blood count</b> (NICE).${r(1)} Assess risk (MASCC) within 24 h; low-risk patients can step down to oral antibiotics (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Definition</h4><p>Neutrophils ≤ 0.5 × 10⁹/L + temp &gt; 38 °C or sepsis signs (NICE).</p></div>
<div><h4>Door-to-needle</h4><p>Under 60 minutes.</p></div>
<div><h4>First drug</h4><p>Piperacillin-tazobactam alone.</p></div>
<div><h4>Cultures</h4><p>≥ 2 sets, incl. from any line (Merck).</p></div>
<div><h4>Low risk</h4><p>MASCC ≥ 21 → oral/outpatient option.</p></div>
<div><h4>Persistent fever</h4><p>Day 4–7: think fungus (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No neutropenic sepsis section in the Bhutan STG 2024 ${r(3)}. Chemotherapy is given mainly at JDWNRH (Thimphu), and patients go home to districts where the first fever will be seen at a BHU or district hospital ${LB.loc()}. Piperacillin-tazobactam and meropenem are <b>not on the Bhutan NEML 2025</b> ${r(5)}; where they are not stocked, give ${dr("ceftriaxone")} 2 g + ${dr("gentamicin")} 5 mg/kg IV (adult first doses; 2 g = 8 vials of 250 mg) (aminoglycoside for Pseudomonas cover; ${dr("vancomycin")} and liposomal amphotericin B are on the NEML) ${LB.exp()} — the first dose <b>before</b> referral, take blood cultures if possible, and phone the oncology team. Every chemotherapy patient should carry a card saying "neutropenic risk — antibiotics within 1 hour" ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Point", "Detail"], [
["Neutropenia grades (Merck)", "Mild 1.0–1.5; moderate 0.5–1.0; severe &lt; 0.5 × 10⁹/L"],
["Neutropenic sepsis (NICE)", "Neutrophils ≤ 0.5 × 10⁹/L and temperature &gt; 38 °C, or other signs/symptoms of sepsis"],
["Timing", "Nadir usually 7–14 days after a chemotherapy cycle " + LB.exp()],
["Risk rises with", "Depth (&lt; 0.1) and length (&gt; 7 days) of neutropenia, mucositis, central lines, leukaemia induction (Merck)"],
["Organisms", "Gram-negatives (E. coli, Klebsiella, Pseudomonas) and Gram-positives (staphylococci, streptococci); fungi (Candida, Aspergillus) with prolonged neutropenia (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Why neutropenic fever is dangerous (Merck)", [F.e("Chemotherapy / marrow failure → few neutrophils"), F.a, F.b([["Mucositis, lines", F.e("Gut and skin bacteria enter the blood")], ["No neutrophils", F.e("No pus, little inflammation — signs hidden")]]), F.a, F.e("Rapid bacteraemia → septic shock within hours")])}
<p>Fever may be the <b>only</b> sign. Pneumonia may show no infiltrate, urinary infection no pyuria, and meningitis no CSF cells (Merck) ${r(2)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE CG151", "Merck / IDSA-type practice", "This guide"], [
["Empiric antibiotic", "Piperacillin-tazobactam monotherapy", "Antipseudomonal beta-lactam (cefepime, carbapenem or piperacillin-tazobactam)", "Piperacillin-tazobactam; meropenem if ESBL risk or already on pip-taz"],
["Aminoglycoside", "Not in first-line empiric therapy unless local resistance", "Add for shock or resistant organisms", "Add gentamicin for shock " + LB.exp()],
["Stopping", "Stop when responded, whatever the neutrophil count", "Continue until ANC &gt; 0.5 or ≥ 7 days and afebrile 72 h (Merck)", "Afebrile ≥ 48 h + clinically well + no positive culture → stop " + LB.exp()],
["G-CSF for treatment", "Not routinely", "Selected high-risk patients", "Not routine; prophylaxis per oncology protocol"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Fever &gt; 38 °C (single reading) — or no fever but rigors, confusion, hypotension, tachypnoea, feeling "not right" (NICE) ${r(1)}.</li>
<li>Steroids and paracetamol can mask fever.</li>
<li>Look carefully at sites (Merck) ${r(2)}: mouth (mucositis, candida), perianal area (do not do a rectal exam), skin and nails, line exit site/tunnel, lungs, sinuses, abdomen (neutropenic enterocolitis — right iliac fossa pain).</li>
<li>Ask: date and drugs of last cycle, G-CSF, line, previous infections, antibiotic allergy.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause of fever", "Clue"], [
["Drug fever / blood product reaction", "Timed with infusion (cytarabine, bleomycin, transfusion)"],
["Tumour fever", "Lymphoma, renal cancer — diagnosis of exclusion"],
["Thrombosis", "Swollen limb, line-related"],
["Neutropenic enterocolitis (typhlitis)", "Fever, diarrhoea, right iliac fossa pain"],
["Fungal infection", "Persisting fever after 4–7 days, lung nodules, sinus pain (Merck)"],
["Pneumocystis", "Hypoxia, dry cough, on steroids without prophylaxis (see pneumocystis-pneumonia)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Point"], [
["FBC with differential", "Confirms neutropenia — but treat before the result"],
["Blood cultures ≥ 2 sets", "Peripheral + each lumen of a central line (Merck)"],
["Lactate, creatinine, electrolytes, LFT, CRP", "Severity and baseline (NICE)"],
["Urine culture, sputum, swabs of lesions, stool if diarrhoea", "As indicated"],
["Chest X-ray", "If respiratory symptoms; CT chest if fever persists (fungal) (Merck)"]])}
` },

{ id: "staging", title: "MASCC risk tool", html: `
<p>Enter the count, temperature and the MASCC items. The tool confirms neutropenic sepsis, gives the MASCC score (≥ 21 = low risk) and the first antibiotic plan. MASCC point weights are from Klastersky 2000 (not read directly) ${LB.exp()}.</p>
<div class="calc" data-calc="masccfn"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>First hour</h4>
<ol>
<li>Triage as an emergency; ABC; IV access; blood cultures (do not delay antibiotics).</li>
<li>${dr("piptazo")} 4.5 g IV (child: 100 mg/kg of piperacillin, max 4 g of piperacillin = one 4.5 g vial${r(6)}) — within 1 hour (NICE) ${r(1)}.</li>
<li>Sepsis signs or shock: fluids per sepsis-adult/sepsis-child; add ${dr("gentamicin")}; add ${dr("vancomycin")} if line infection, MRSA, skin/soft tissue infection or Gram-positive in blood (Merck) ${r(2)}.</li>
<li>Penicillin allergy (non-severe): ${dr("meropenem")}; severe allergy: discuss with microbiology ${LB.exp()}.</li>
</ol>
<h4>Within 24 h — risk assessment (NICE)</h4>
<ul>
<li>MASCC ≥ 21 (low risk) and clinically stable: consider oral step-down after review (often at 48 h) — e.g. ${dr("ciprofloxacin")} + ${dr("coamoxiclav")} ${LB.exp()} — and outpatient care with a 24-h contact line.</li>
<li>High risk: continue IV in hospital.</li>
</ul>
<h4>48–72 h onward</h4>
<ul>
<li>Do not change antibiotics for persistent fever alone if the patient is stable (NICE).</li>
<li>Deteriorating or positive culture: tailor or escalate (meropenem ± vancomycin).</li>
<li>Fever after 4–7 days: CT chest, consider antifungal (e.g. ${dr("fluconazole")} only if mould is unlikely; amphotericin/voriconazole at referral centres) (Merck) ${LB.exp("drug choice")}.</li>
<li>Remove an infected central line (S. aureus, Pseudomonas, fungus, tunnel infection) (Merck).</li>
</ul>
<h4>Prevention</h4>
<ul>
<li>G-CSF (filgrastim 5 mcg/kg SC daily or pegfilgrastim 6 mg once per cycle) when the regimen carries ≥ 20–30% FN risk or after a previous FN episode (Merck) ${r(2)}.</li>
<li>Quinolone prophylaxis for expected deep, prolonged neutropenia (leukaemia protocols) — oncology decision ${LB.exp()}.</li>
<li>Patient education: thermometer at home, when and where to go.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("piptazo"), "4.5 g IV every 6–8 h. Child: 100 mg/kg of piperacillin every 6 h (every 8 h under 6 months), max 4 g of piperacillin a dose. 20 kg: 2 g of piperacillin = 2.25 g of the vial powder" + r(6), "First line (NICE)"],
[dr("meropenem"), "1 g IV every 8 h (child 20 mg/kg)", "ESBL risk, allergy, deterioration"],
[dr("gentamicin"), "5–7 mg/kg IV once daily", "Shock — monitor levels/kidneys"],
[dr("vancomycin"), "15–20 mg/kg IV every 8–12 h", "Only for specific Gram-positive indications (Merck)"],
[dr("ciprofloxacin") + " + " + dr("coamoxiclav"), "500–750 mg + 625 mg orally twice/three times daily", "Low-risk oral step-down " + LB.exp()],
["Filgrastim (G-CSF)", "5 mcg/kg SC daily", "Prophylaxis per protocol (Merck); not in NEML " + LB.loc()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Same principles; weight-based dosing; paediatric oncology contact (NICE)"],
["Older adults", "May not mount fever; confusion or falls may be the sign"],
["On steroids", "Fever blunted; consider PCP, fungus"],
["Haematological cancers / stem-cell transplant", "Higher risk; longer neutropenia; specialist protocols (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 10 after breast cancer chemotherapy, 38.4 °C, well, at a district hospital", "Blood culture, pip-taz now, FBC; call oncology; MASCC likely low risk"],
["No count available, fever, last chemo 2 weeks ago", "Treat as neutropenic sepsis — do not wait"],
["Fever persists day 5, stable", "Do not just switch antibiotics; CT chest, fungal work-up"],
["Right iliac fossa pain + diarrhoea", "Neutropenic enterocolitis — CT, add anaerobic cover (pip-taz covers), surgical review"],
["Patient refuses admission", "Explain the risk of death within hours; give a first dose and a clear return plan"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Septic shock, death", "NICE/Merck"],
["Fungal infection (Candida, Aspergillus)", "Merck"],
["Line infection", "Merck"],
["Neutropenic enterocolitis, perianal abscess", "Merck"],
["Delay or dose reduction of the next chemotherapy cycle", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Inform the oncology team; G-CSF or dose change for the next cycle.</li>
<li>Low-risk outpatients: daily phone/visit until afebrile and well (NICE).</li>
<li>Re-educate the patient and family on temperature checks and early return.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever after chemotherapy", [F.s("Cultures + piperacillin-tazobactam within 1 h"), F.a, F.d("Sepsis/shock?"), F.a, F.b([["Yes", F.e("Sepsis bundle; add gentamicin ± vancomycin; HDU")], ["No", F.e("MASCC score within 24 h")]]), F.a, F.b([["≥ 21 low risk", F.e("Oral step-down after review; outpatient")], ["&lt; 21 high risk", F.e("Inpatient IV; reassess at 48–72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for the FBC before antibiotics", "Mortality rises with each hour", "Treat on history"],
["Rectal examination or thermometer", "Bacteraemia, perianal abscess", "Oral/axillary temperature"],
["Adding vancomycin for every fever", "Toxicity, resistance", "Only for specific indications"],
["Changing antibiotics daily for fever", "Broad resistance", "Stable → continue; look for fungus at day 4–7"],
["Ignoring afebrile sepsis", "Steroid-masked deaths", "Treat sepsis signs as fever"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define neutropenic sepsis (NICE).", "Neutrophils ≤ 0.5 × 10⁹/L with temperature > 38 °C or signs of sepsis.")}
${qa("Student", "When after chemotherapy is the nadir?", "Usually 7–14 days.")}
${qa("Intern/MO", "First antibiotic and time target?", "Piperacillin-tazobactam IV within 1 hour (NICE).")}
${qa("Intern/MO", "When is vancomycin added?", "Suspected line/skin infection, MRSA, Gram-positive bacteraemia, or instability (Merck).")}
${qa("Specialist", "What MASCC score is low risk and what does it allow?", "≥ 21 — oral step-down and outpatient management after review (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG151. Neutropenic sepsis: prevention and management in people with cancer. <a href="https://www.nice.org.uk/guidance/cg151/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Neutropenia. <a href="https://www.merckmanuals.com/professional/hematology/leukopenias/neutropenia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no neutropenic sepsis section).</li>
<li id="ref-4">Klastersky J, et al. The MASCC risk index. J Clin Oncol 2000;18:3038–51 (not read directly).</li>
<li id="ref-5">Department of Medical Supplies and Health Technology, Bhutan. National Essential Medicines List 2025 (piperacillin-tazobactam, meropenem, G-CSF not listed).</li>
<li id="ref-6">Royal Children's Hospital Melbourne. Clinical Practice Guideline: antimicrobial guidelines. <a href="https://www.rch.org.au/clinicalguide/guideline_index/antibiotics/" target="_blank" rel="noopener">rch.org.au</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG, NEML 2025", "<span class='pass'>Read</span>", "Not covered; pip-taz/meropenem not on NEML"],
["NICE CG151, Merck neutropenia", "<span class='pass'>Read directly</span>", "Definition, empiric therapy, G-CSF"],
["MASCC weights, oral step-down choices, Bhutan pathway", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "masccfn"]], "qc")}` }
]
});
