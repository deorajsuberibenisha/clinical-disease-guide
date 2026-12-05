/* Childhood solid tumours: Wilms tumour, neuroblastoma, retinoblastoma — children. NEW page (batch N-33, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Wilms tumor (Oct 2026: < 5 y; 4–5% of childhood cancer; bilateral 5–10%; WT1/WT2;
   > 15% other anomalies (GU, hemihypertrophy); WAGR, Denys-Drash, Perlman; painless abdominal mass; ~20% pain, haematuria, fever, vomiting;
   hypertension; ultrasound with Doppler, MRI/CT abdomen, chest CT; FBC, liver, kidney, urine catecholamines; nephrectomy usually without prior biopsy
   (spill upstages); COG stage I–V; COG upfront surgery vs SIOP preoperative chemo > 6 months; vincristine + actinomycin D ± doxorubicin; RT by risk;
   EFS > 95% localized, < 75% to > 90% advanced by histology). Neuroblastoma (2026: commonest infant cancer; 6–10% of childhood cancer; 85% < 5 y;
   abdomen ~70% (adrenal), thorax ~15%, neck; half metastatic — marrow, bone, liver, skin; periorbital ecchymosis/proptosis, bone pain, pallor,
   petechiae, blue skin nodules, cord compression, Horner, opsoclonus-myoclonus 2–4%, watery diarrhoea, hypertension; urine VMA/HVA raised ≥ 90%;
   CT/MRI, biopsy, marrow, MIBG; MYCN amplification 18–25% unfavourable; survival low/intermediate risk 95–97%, high-risk 50–70%). Retinoblastoma
   (2026: 1/14,000–20,000 births, 2% childhood cancer, < 2 y; 40% bilateral (heritable), RB1 13q14; leukocoria, strabismus; absent red reflex; EUA
   dilated fundoscopy, orbital US/MRI; no biopsy; genetic testing and sibling screening; enucleation advanced unilateral; eye-salvage
   chemotherapy/laser/cryo; > 95% cure if intraocular; second cancers ~1/3 hereditary over 50 years). NICE NG12 (read 5 Dec 2026): 1.12.1 palpable
   abdominal mass or unexplained enlarged abdominal organ → very urgent (48 h) neuroblastoma assessment; 1.12.2 absent red reflex → suspected-cancer
   ophthalmology referral; 1.12.3 abdominal mass, enlarged organ, or unexplained visible haematuria → very urgent Wilms assessment. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "childhood-solid-tumours",
title: "Childhood Solid Tumours: Wilms, Neuroblastoma, Retinoblastoma",
subtitle: "A painless abdominal mass in a toddler or a white pupil in a baby is cancer until proven otherwise: refer within 48 hours — most are curable when found early",
age: "Child", specs: ["paeds", "onc", "surg", "eye"],
keywords: ["childhood cancer", "Wilms tumour", "nephroblastoma", "neuroblastoma", "retinoblastoma", "leukocoria", "white pupil", "absent red reflex", "abdominal mass child", "WAGR", "aniridia", "VMA HVA", "opsoclonus myoclonus", "raccoon eyes", "MIBG", "enucleation", "paediatric oncology"],
related: ["leukaemia-lymphoma", "squint-amblyopia", "bone-tumours", "brain-tumour-adult", "palliative-child", "chemo-symptoms", "htn-child", "undescended-testis-child", "cancer-warning-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Wilms tumour</h4><p>Kidney cancer, usually under 5: painless abdominal mass found while bathing; sometimes haematuria, hypertension. Cure > 95% if localised ${r(1)}.</p></div>
<div><h4>Neuroblastoma</h4><p>Commonest cancer of infants; adrenal/abdomen 70%; half already spread — bone pain, "raccoon eyes", pallor, skin nodules ${r(2)}.</p></div>
<div><h4>Retinoblastoma</h4><p>Under 2: white pupil (leukocoria) in photos, new squint, absent red reflex; 40% both eyes and inherited; > 95% cure if in the eye ${r(3)}.</p></div>
<div><h4>Refer</h4><p>Abdominal mass/enlarged organ or unexplained visible haematuria → specialist within 48 h; absent red reflex → urgent ophthalmology ${r(4)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check the red reflex at newborn and well-baby visits ${P("squint-amblyopia", "Squint and red reflex")} and palpate the abdomen in every unwell or poorly growing child ${LB.loc()}. Paediatric oncology, MIBG, and retinoblastoma eye-salvage therapy usually need referral abroad — refer early through the national referral hospital ${LB.exp("LOCAL REFERRAL PATHWAY")}. Do not biopsy a suspected Wilms or eye tumour locally ${r(1)} ${r(3)}.</p>`)}
` },

{ id: "overview", title: "Who and why", html: `
${tbl(["Tumour", "Epidemiology and genetics"], [
["Wilms", "4–5% of childhood cancer; < 5 y; bilateral 5–10%; WT1/WT2; >15% have other anomalies (GU, hemihypertrophy, aniridia — WAGR) " + r(1)],
["Neuroblastoma", "6–10% of childhood cancer; 85% < 5 y; neural crest; 1–2% inherited; MYCN amplification = poor biology " + r(2)],
["Retinoblastoma", "~1 in 14,000–20,000 births; < 2 y; RB1 gene; bilateral (40%) always heritable " + r(3)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${tbl(["Tumour", "Mechanism"], [["Wilms", "Embryonal kidney cancer (blastemal, stromal, epithelial) " + r(1)], ["Neuroblastoma", "Immature sympathetic neural crest cells; secrete catecholamines (VMA/HVA) but rarely cause severe hypertension " + r(2)], ["Retinoblastoma", "Two-hit loss of RB1 in retinal cells; germline hit → bilateral, second cancers " + r(3)]])}` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Wilms: surgery first or chemo first", "COG (USA): nephrectomy first; SIOP (Europe): preoperative chemotherapy for > 6 months " + r(1)],
["Biopsy", "Wilms: usually no biopsy (spill upstages) except bilateral/unresectable/uncertain; retinoblastoma: no biopsy " + r(1) + " " + r(3)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Tumour", "Features"], [
["Wilms " + r(1), "Smooth flank mass, well child; pain, haematuria, fever, vomiting (~20%); hypertension; look for aniridia, hemihypertrophy, genital anomalies"],
["Neuroblastoma " + r(2), "Abdominal mass/fullness, irritability, poor appetite; bone pain, limp; periorbital bruising/proptosis; pallor, petechiae; blue skin nodules (infants); hepatomegaly; cord compression (weak legs); Horner syndrome; opsoclonus-myoclonus-ataxia; watery diarrhoea"],
["Retinoblastoma " + r(3), "Leukocoria, strabismus; red painful eye, poor vision (late)"]
])}
<h3>The typical patient</h3>
<p>A 3-year-old girl's mother feels a hard lump on the left side of her tummy while bathing her. The child is well; BP 118/76; a smooth flank mass does not cross the midline. → Very urgent referral (48 h) for suspected Wilms tumour: ultrasound with Doppler, no biopsy, avoid repeated palpation ${r(1)} ${r(4)} ${LB.exp("AVOID REPEATED PALPATION STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Finding", "Consider"], [
["Abdominal mass", "Wilms, neuroblastoma, hydronephrosis, hepatoblastoma, lymphoma, faecal mass, PKD " + r(2) + " " + P("pkd-adult", "PKD")],
["Bone pain + pallor + bruising", "Neuroblastoma vs leukaemia " + P("leukaemia-lymphoma", "Leukaemia")],
["Periorbital bruising", "Neuroblastoma vs abuse " + P("child-abuse", "Child abuse")],
["White pupil", "Retinoblastoma, cataract, ROP, Coats, toxocara " + P("cataract", "Cataract") + " " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Abdominal mass:</b> ultrasound with Doppler (renal vein/IVC); MRI/CT abdomen and chest CT; FBC, renal and liver tests; urine VMA/HVA (spot urine; raised in ≥ 90% neuroblastoma) ${r(1)} ${r(2)}.</li>
<li><b>Neuroblastoma staging:</b> bone marrow from both iliac crests, MIBG or PET scan; biopsy with molecular profile (MYCN) ${r(2)}.</li>
<li><b>Retinoblastoma:</b> dilated fundoscopy under anaesthesia, orbital ultrasound/MRI; LP and brain MRI if optic nerve involved; genetic testing of child and parents, screen siblings ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Red-flag referral helper", html: `<div class="calc" data-calc="kidtumour"></div>` },

{ id: "manage", title: "Management (specialist)", html: `
<ul>
<li><b>Wilms:</b> nephrectomy with node sampling (or chemo first, SIOP); vincristine + actinomycin D ± doxorubicin; radiotherapy by stage/histology; bilateral — chemo then nephron-sparing surgery ${r(1)}.</li>
<li><b>Neuroblastoma:</b> by risk group — observation (some infants), surgery, chemotherapy, high-dose chemotherapy with stem-cell rescue, MIBG therapy, immunotherapy, isotretinoin ${r(2)}.</li>
<li><b>Retinoblastoma:</b> advanced unilateral — enucleation; smaller/bilateral — intra-arterial/intravitreal/systemic chemotherapy, laser, cryotherapy, radiotherapy ${r(3)}.</li>
<li>Primary care: control BP, pain, nutrition; vaccines and infection precautions during chemotherapy ${P("chemo-symptoms", "Chemo symptoms")} ${LB.exp("STANDARD")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Chemotherapy (vincristine, actinomycin D, doxorubicin and others) only in paediatric oncology units ${r(1)} ${r(2)}. Supportive: ${dr("paracetamol")}, ${dr("morphine")} for cancer pain, ${dr("ondansetron")} for nausea ${P("palliative-child", "Palliative care — children")} ${LB.exp("STANDARD")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Aniridia, hemihypertrophy, WAGR, Denys-Drash:</b> Wilms risk — surveillance ultrasound per specialist ${r(1)} ${LB.exp("SURVEILLANCE SCHEDULE")}.</li>
<li><b>Siblings/children of retinoblastoma patients:</b> genetic testing and regular eye exams ${r(3)}.</li>
<li><b>Infants with neuroblastoma:</b> some low-risk tumours regress ${r(2)} ${LB.exp("SPONTANEOUS REGRESSION STANDARD")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Toddler with weak legs and a back/abdominal mass", "Cord compression — emergency imaging, steroid per oncology " + r(2) + " " + LB.exp("STEROID STANDARD")],
["Parents show a phone photo with a white pupil", "Examine red reflex; urgent ophthalmology " + r(4)],
["Family declines enucleation", "Explain > 95% cure when intraocular; counsel; palliative if refused " + r(3) + " " + LB.loc()],
["Wilms with very high BP", "Treat BP; urgent surgery referral " + r(1) + " " + P("htn-child", "Hypertension — children")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Wilms: EFS > 95% localised; 5-year survival < 75% to > 90% in advanced disease by histology ${r(1)}. Neuroblastoma: 95–97% low/intermediate risk, 50–70% high risk ${r(2)}. Retinoblastoma: > 95% cured if intraocular; poor if metastatic; ~1/3 of hereditary cases develop second cancers ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Oncology long-term follow-up: recurrence (Wilms usually within 2 years), kidney function, BP, heart (doxorubicin), growth, hearing, second cancers ${r(1)} ${r(3)} ${LB.exp("LATE EFFECTS STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with red flag", [F.b([["Abdominal mass / enlarged organ / visible haematuria", F.s("Very urgent referral ≤ 48 h; ultrasound; no biopsy")], ["Absent red reflex / white pupil", F.s("Urgent ophthalmology; no biopsy")]]), F.a, F.e("Paediatric oncology: imaging, staging, surgery/chemo")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Biopsy of a renal mass", "Tumour spill — higher stage", "Refer; let oncology decide " + r(1)],
["Skipping red reflex check", "Missed retinoblastoma", "Check every infant " + r(4)],
["Calling bone pain 'growing pains' with pallor", "Missed neuroblastoma/leukaemia", "FBC, examine abdomen " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Most common presentation of Wilms tumour?", "Painless abdominal mass.")}
${qa("Intern/MO", "Urine test for neuroblastoma?", "VMA and HVA (raised in ≥ 90%).")}
${qa("Registrar", "Why is bilateral retinoblastoma important for families?", "Always heritable — genetic testing and sibling screening.")}
${qa("Specialist", "NICE timeframe for a child with a palpable abdominal mass?", "Very urgent referral — within 48 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Wilms tumor. Oct 2026. <a href="https://www.merckmanuals.com/professional/oncology/pediatric-cancers/wilms-tumor" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Neuroblastoma. 2026. <a href="https://www.merckmanuals.com/professional/oncology/pediatric-cancers/neuroblastoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Retinoblastoma. 2026. <a href="https://www.merckmanuals.com/professional/oncology/pediatric-cancers/retinoblastoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">NICE NG12. Suspected cancer: recognition and referral — 1.12.1–1.12.3. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck Wilms/neuroblastoma/retinoblastoma", "<span class='pass'>Read</span>", "2026"], ["NICE NG12 1.12", "<span class='pass'>Read</span>", "Children"], ["Local referral pathway", "<span class='unv'>Unknown</span>", "Marked"]], "qc")}` }
]
});
})();
