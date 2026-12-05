/* Thrombotic microangiopathies: thrombotic thrombocytopenic purpura (TTP) and haemolytic uraemic syndrome (HUS) — adults and children.
   NEW page (batch N-43, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — TTP (Jun 2026: TMA from severe ADAMTS13 deficiency (< 10%), usually acquired
   autoantibody, rarely hereditary (Upshaw-Schulman, AR); platelet–VWF microthrombi in brain, gut, kidney; severe AKI rare (unlike HUS);
   risk — female, pregnancy (can mimic severe pre-eclampsia), Black people ~7-fold (US cohort); weakness, confusion, seizures, coma,
   abdominal pain, vomiting, diarrhoea, arrhythmia; bleeding uncommon; fever usually absent; tests — FBC, film, retic, DAT, LDH, PT/PTT,
   fibrinogen, haptoglobin, bilirubin, ADAMTS13 activity + inhibitor, urinalysis, renal function; DAT-negative MAHA with schistocytes and
   NORMAL coagulation; PLASMIC score; start treatment before ADAMTS13 result if picture fits; ADAMTS13 ≥ 10% without antibody → look for DIC,
   sepsis, cancer, pre-eclampsia, SSc, SLE, malignant hypertension, transplant rejection, drugs (quinine, ciclosporin, tacrolimus, mitomycin,
   gemcitabine); untreated > 90% fatal; plasma exchange daily until platelets and LDH normal; glucocorticoids + rituximab; > 95% recover;
   caplacizumab faster platelet recovery, bleeding risk, cost, role debated; relapse ~40% with antibody; congenital — FFP or recombinant
   ADAMTS13, no PEX/immunosuppression). Merck — HUS (Jun 2026: children; ~90% after Shiga-toxin E. coli O157:H7 or Shigella dysenteriae
   bloody colitis; pneumococcal; complement mutations/autoantibodies (atypical); prodrome vomiting, abdominal pain, bloody diarrhoea, then
   ~1 week later MAHA, low platelets, AKI; neuro ~25%; fever usually absent; stool Shiga toxin/O157 culture; C3, C4; ADAMTS13 normal;
   supportive care, dialysis in > half; NO antibiotics in STEC-HUS; no PEX/steroids; complement inhibitors (eculizumab, ravulizumab,
   pegcetacoplan) for complement-mediated HUS — meningococcal vaccine). ISTH guidelines for the diagnosis of TTP 2020 (Zheng XL et al.,
   J Thromb Haemost 2020; PMC8146131): PLASMIC table — platelets < 30 ×10⁹/L, haemolysis (retic > 2.5%, undetectable haptoglobin or indirect
   bilirubin > 2 mg/dL), no active cancer, no solid-organ or stem-cell transplant, MCV < 90 fL, INR < 1.5, creatinine < 2.0 mg/dL; 0–4 → 0–4%,
   5 → 5–24%, 6–7 → 62–82% probability of ADAMTS13 < 10%; high suspicion: take plasma for ADAMTS13 BEFORE PEX or any blood product, start PEX
   + corticosteroids, consider caplacizumab if result expected within 72 h; ADAMTS13 < 10 IU/dL positive, > 20 negative, 10–20 equivocal.
   (ISTH 2025 focused update not read — PMC showed a bot check; not bypassed.) Bhutan STG / NEML: no TTP/HUS section (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "ttp-hus",
title: "TTP and HUS (Thrombotic Microangiopathy)",
subtitle: "Low platelets + fragmented red cells + normal clotting = thrombotic microangiopathy: TTP needs plasma exchange within hours; diarrhoea-associated HUS in a child needs fluids, dialysis and no antibiotics",
age: "Child + adult", specs: ["medicine", "paeds", "emerg", "neph"],
keywords: ["TTP", "thrombotic thrombocytopenic purpura", "HUS", "haemolytic uraemic syndrome", "hemolytic uremic syndrome", "thrombotic microangiopathy", "TMA", "microangiopathic haemolytic anaemia", "MAHA", "schistocytes", "fragmented red cells", "ADAMTS13", "PLASMIC score", "plasma exchange", "plasmapheresis", "caplacizumab", "rituximab TTP", "Shiga toxin", "E. coli O157", "STEC", "bloody diarrhoea kidney failure", "atypical HUS", "complement", "eculizumab", "Upshaw-Schulman", "drug-induced TMA quinine"],
related: ["haemolytic-anaemia", "itp", "dic-adult", "aki-adult", "aki-child", "ge-child", "preeclampsia-preg", "transfusion-adult", "sle-adult", "dialysis-adult"],
updated: "5 Dec 2026", review: "Jun 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Unexplained low platelets with haemolysis (high LDH, low haptoglobin), <b>schistocytes</b> on the film, negative Coombs test and <b>normal PT/APTT/fibrinogen</b> ${r(1)} ${r(2)}.</p></div>
<div><h4>TTP</h4><p>Adults; confusion, seizures, abdominal pain, little kidney failure; ADAMTS13 &lt; 10%. Take plasma for ADAMTS13, then start <b>plasma exchange + steroids</b> urgently ${r(1)} ${r(3)}.</p></div>
<div><h4>HUS</h4><p>Usually a child about a week after bloody diarrhoea (Shiga toxin E. coli); acute kidney injury dominates. Supportive care and dialysis; <b>no antibiotics</b>, no plasma exchange ${r(2)}.</p></div>
<div><h4>Score</h4><p>PLASMIC 6–7 = 62–82% chance of severe ADAMTS13 deficiency; 0–4 = 0–4% ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on TTP or HUS ${r(4)}. Look at the blood film yourself — schistocytes are the key finding. Therapeutic plasma exchange and ADAMTS13 testing are not routinely available in Bhutan ${LB.exp("BHUTAN PLASMA EXCHANGE / ADAMTS13 ACCESS")}; while arranging transfer, FFP infusion is sometimes used as a bridge in TTP ${LB.exp("FFP INFUSION AS BRIDGE IN ACQUIRED TTP")}. Bloody diarrhoea in a child followed by pallor and low urine output = check FBC, film and creatinine ${P("ge-child", "Gastroenteritis")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Feature", "TTP", "HUS"], [
["Usual patient", "Adults; women, pregnancy " + r(1), "Children " + r(2)],
["Cause", "ADAMTS13 &lt; 10%: autoantibody (most) or inherited (Upshaw-Schulman) " + r(1), "~90% Shiga-toxin E. coli O157:H7 / Shigella; pneumococcus; complement defects (atypical) " + r(2)],
["Prodrome", "Often none; gradual or abrupt " + r(1), "Vomiting, abdominal pain, bloody diarrhoea ~1 week before " + r(2)],
["Brain", "Common: confusion, seizures, coma " + r(1), "~25% " + r(2)],
["Kidney", "Severe AKI rare " + r(1), "AKI dominant; dialysis in over half " + r(2)],
["Fever", "Usually absent " + r(1), "Usually absent " + r(2)],
["Treatment", "Plasma exchange, steroids, rituximab ± caplacizumab " + r(1), "Supportive, dialysis; complement inhibitor if complement-mediated " + r(2)]
])}
<p>Untreated TTP is more than 90% fatal; with plasma exchange, steroids and rituximab more than 95% recover ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>ADAMTS13 normally cuts very large von Willebrand factor multimers. Without it, these multimers trap platelets into microthrombi at arteriole–capillary junctions in the brain, gut and kidneys. Red cells passing the thrombi are sheared into schistocytes. Platelets are consumed, yet bleeding is uncommon — the problem is clotting. Unlike DIC, coagulation factors are not consumed, so PT, APTT and fibrinogen stay normal. In HUS, Shiga toxin or uncontrolled complement damages endothelium, mainly in the kidney ${r(1)} ${r(2)} ${P("dic-adult", "DIC")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Caplacizumab", "ISTH supports it as part of treatment when ADAMTS13 results are expected within 72 h; others question routine use because of cost and bleeding risk " + r(1) + " " + r(3)],
["Starting before ADAMTS13 result", "Yes when the clinical picture and PLASMIC fit — do not wait " + r(1) + " " + r(3)],
["Eculizumab in STEC-HUS", "Merck: commonly given when dialysis is needed; mainly for complement-mediated HUS " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Anaemia: weakness, fatigue, pallor, jaundice ${r(1)}.</li>
<li>Organ ischaemia: confusion, headache, seizures, coma, stroke-like signs; abdominal pain, nausea, vomiting, diarrhoea; arrhythmias from myocardial damage ${r(1)}.</li>
<li>HUS: low urine output or anuria, haematuria, hypertension, oedema ${r(2)}.</li>
<li>Purpura and bleeding are uncommon despite low platelets ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["DIC", "Prolonged PT/APTT, low fibrinogen; sepsis, obstetric cause " + P("dic-adult", "DIC")],
["ITP", "Isolated low platelets; no schistocytes or haemolysis " + P("itp", "ITP")],
["Autoimmune haemolytic anaemia / Evans", "Positive Coombs test; spherocytes " + P("haemolytic-anaemia", "Haemolysis")],
["HELLP / severe pre-eclampsia", "Pregnancy, hypertension, liver enzymes; TTP can look identical " + r(1) + " " + P("preeclampsia-preg", "Pre-eclampsia")],
["Other TMA", "Malignant hypertension, SLE, scleroderma, cancer, transplant, drugs (quinine, ciclosporin, tacrolimus, mitomycin, gemcitabine) — normal ADAMTS13 " + r(1)],
["Malaria, leptospirosis, dengue", "Fever, travel/exposure; tests specific " + P("malaria-adult", "Malaria")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC, <b>blood film</b> (schistocytes: helmet and triangular cells), reticulocytes, LDH, haptoglobin, bilirubin, <b>direct Coombs</b>, PT/APTT, fibrinogen, creatinine, urinalysis ${r(1)} ${r(2)}.</li>
<li><b>ADAMTS13 activity and inhibitor/antibody</b> — draw before plasma exchange or any blood product. &lt; 10% positive; &gt; 20% negative; 10–20% equivocal ${r(3)}.</li>
<li>HUS: stool Shiga toxin ELISA or O157 culture (may already be negative); C3, C4; complement gene testing in atypical or recurrent cases ${r(2)}.</li>
<li>Also: pregnancy test, HIV, troponin and ECG, CT brain if neurological signs ${r(1)} ${LB.exp("TTP BASELINE SCREEN — TROPONIN/HIV")}.</li>
</ul>
` },

{ id: "staging", title: "PLASMIC score and TMA pathway", html: `<div class="calc" data-calc="plasmic"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Suspected TTP (high pretest probability)</h4>
<ul>
<li>Take plasma for ADAMTS13 first, then start <b>daily plasma exchange</b> urgently plus glucocorticoids; continue until platelets and LDH are normal ${r(1)} ${r(3)}.</li>
<li><b>Rituximab</b> is usually added in adults; more intensive for refractory or relapsing disease ${r(1)}.</li>
<li><b>Caplacizumab</b> speeds platelet recovery; consider if ADAMTS13 results expected within 72 h; stop if ADAMTS13 &gt; 20% ${r(3)} ${r(1)}.</li>
<li>Avoid platelet transfusion unless life-threatening bleeding ${LB.exp("PLATELET TRANSFUSION IN TTP")}.</li>
<li>Congenital TTP: FFP infusions or recombinant ADAMTS13 — no plasma exchange or immunosuppression ${r(1)}.</li>
</ul>
<h4>HUS</h4>
<ul>
<li>STEC-HUS in children: supportive care (fluids, electrolytes, transfusion and blood-pressure control as needed ${LB.exp("HUS SUPPORTIVE DETAILS")}), <b>dialysis</b> when needed; <b>no antibiotics</b>; no plasma exchange or steroids ${r(2)} ${P("aki-child", "AKI child")}.</li>
<li>Complement-mediated (atypical) HUS: eculizumab, ravulizumab or pegcetacoplan; give meningococcal vaccine ${r(2)}.</li>
<li>Drug-induced TMA: stop the drug; plasma exchange does not help ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("methylprednisolone") + " / " + dr("prednisolone"), "TTP, with plasma exchange " + r(1)],
[dr("folic_acid"), "Ongoing haemolysis " + LB.exp("FOLATE IN TMA")],
["Rituximab", "TTP (acquired) — add-on, relapse " + r(1)],
["Caplacizumab", "Anti-VWF nanobody — TTP " + r(1) + " " + r(3)],
["Eculizumab / ravulizumab", "Complement-mediated HUS; meningococcal vaccine first " + r(2)],
["Fresh frozen plasma", "Exchange fluid; congenital TTP infusion " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> TTP may first appear in pregnancy and can be indistinguishable from severe pre-eclampsia/HELLP; check ADAMTS13 and consider genetic testing ${r(1)}.</li>
<li><b>Children:</b> most TMA is STEC-HUS; congenital TTP presents in infancy or early childhood ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Confused woman, platelets 12, schistocytes, normal clotting; no plasma exchange on site", "Send ADAMTS13 sample, start steroids, urgent transfer; FFP as bridge per haematologist " + LB.exp("BRIDGE")],
["Child with bloody diarrhoea, parents want antibiotics", "Antibiotics are not used in STEC-HUS; monitor FBC, creatinine, urine output " + r(2)],
["Postpartum TMA", "Pre-eclampsia/HELLP vs TTP vs atypical HUS — ADAMTS13 and complement tests " + r(1) + " " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>TTP: stroke, seizures, myocardial infarction, death if untreated; relapse in about 40% of antibody-positive patients; plasma exchange line and transfusion complications ${r(1)}. HUS: dialysis-dependent kidney failure, hypertension, neurological injury; STEC-HUS usually remits spontaneously ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>TTP: platelets and LDH during taper; ADAMTS13 monitoring in remission to anticipate relapse ${LB.exp("ADAMTS13 REMISSION MONITORING")}; urgent review for any relapse symptoms ${r(1)}.</li><li>HUS: blood pressure, urine protein, kidney function long term ${LB.exp("POST-HUS RENAL FOLLOW-UP")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Low platelets + anaemia", [F.s("Film · LDH · haptoglobin · Coombs · PT/APTT/fibrinogen · creatinine"), F.a, F.d("Schistocytes, Coombs −, normal clotting?"), F.a, F.b([["Bloody diarrhoea, child, AKI", F.s("STEC-HUS: supportive, dialysis, no antibiotics")], ["PLASMIC 6–7 / neuro", F.s("TTP: ADAMTS13 sample → PEX + steroids ± rituximab/caplacizumab")], ["Abnormal clotting", F.s("DIC: treat cause")]]), F.a, F.e("ADAMTS13 > 20%: look for other TMA causes")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for ADAMTS13 before treating", "Death in hours–days", "Treat on clinical picture " + r(1)],
["Not taking the ADAMTS13 sample before plasma", "Diagnosis lost", "Draw first " + r(3)],
["Calling it ITP without looking at the film", "TTP missed", "Always check schistocytes " + r(1)],
["Antibiotics for STEC-HUS", "Not part of treatment", "Supportive care only " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Three blood findings that define TMA?", "Thrombocytopenia, Coombs-negative haemolysis with schistocytes, normal coagulation.")}
${qa("Intern/MO", "Commonest cause of HUS in children?", "Shiga-toxin-producing E. coli (O157:H7).")}
${qa("Registrar", "PLASMIC score of 6 means?", "High (62–82%) probability of ADAMTS13 < 10% — treat as TTP.")}
${qa("Specialist", "Treatment of congenital TTP?", "Plasma (FFP) infusion or recombinant ADAMTS13 — no immunosuppression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Thrombotic thrombocytopenic purpura (TTP). Jun 2026. <a href="https://www.merckmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/thrombotic-thrombocytopenic-purpura-ttp" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Hemolytic-uremic syndrome (HUS). Jun 2026. <a href="https://www.merckmanuals.com/professional/hematology/thrombocytopenia-and-platelet-dysfunction/hemolytic-uremic-syndrome-hus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. J Thromb Haemost 2020;18:2486–95. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8146131/" target="_blank" rel="noopener">PMC8146131</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List 2025 — no TTP/HUS section.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck TTP, HUS", "<span class='pass'>Read</span>", "Jun 2026"], ["ISTH diagnosis 2020 (PLASMIC table)", "<span class='pass'>Read</span>", "Full text"], ["ISTH 2025 focused update", "<span class='unv'>Not read</span>", "Bot check on PMC — not bypassed"], ["Bhutan access, FFP bridge, platelet transfusion", "<span class='unv'>Unverified</span>", "Marked"]], "qc")}` }
]
});
})();
