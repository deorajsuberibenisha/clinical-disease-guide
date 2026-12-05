/* High haemoglobin and high platelets — polycythaemia vera, secondary erythrocytosis, essential thrombocythaemia (myeloproliferative neoplasms). NEW page (batch N-27, 4–5 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Polycythemia vera' (last updated Sept 2025: panmyelosis; JAK2 V617F ~90%, exon 12 ~5%,
   rarely CALR/LNK; suspect if Hb >16.5 g/dL men / >16.0 g/dL women; Hct may be normal (plasma expansion) and Hb normal with iron deficiency — microcytic
   erythrocytosis is a hallmark; EPO low/low-normal (high suggests secondary); Budd-Chiari in young women, portal vein thrombosis in men; aquagenic
   pruritus, erythromelalgia, plethora, splenomegaly >30%, GI bleeding ~10%; myelofibrosis 10–15%, AML 1.5–7%; acquired von Willebrand if platelets
   >1000 ×10⁹/L; hyperuricaemia, gout; phlebotomy mainstay — target Hct <45% men, <42% women, <35% pregnancy; 500 mL every other day initially (200–300 mL
   twice weekly in older/cardiac/cerebrovascular disease); aspirin 81–100 mg for microvascular symptoms (Merck: not for asymptomatic patients);
   hydroxyurea only by specialists (leukaemogenic concern), peginterferon/ropeginterferon or ruxolitinib preferred when more than phlebotomy needed;
   allopurinol 300 mg if symptomatic hyperuricaemia or cytoreduction).
   Merck 'Secondary erythrocytosis' (Sept 2025): smoking (carboxyhaemoglobin), chronic hypoxaemia (SpO2 <92%: lung disease, shunts, high altitude,
   hypoventilation), EPO-secreting tumours (kidney, liver, cerebellar haemangioblastoma, fibroids), androgens/testosterone, EPO, SGLT2 inhibitors,
   post-kidney transplant; spurious (dehydration, burns, diarrhoea, diuretics); tests SpO2, EPO, P50; treat cause; phlebotomy only to relieve symptoms.
   Merck 'Essential thrombocythemia' (Apr 2026): platelets >450 ×10⁹/L after excluding reactive causes; JAK2 ~50%; risk groups very low/low/
   intermediate/high (age >60, thrombosis, JAK2); aspirin for vasomotor symptoms; platelet-lowering for high risk; extreme thrombocytosis >1000 bleeding.
   ELN 2018 recommendations (Barbui T, et al. Leukemia 2018; PMC5986069) read: all PV — phlebotomy to Hct <45% plus daily low-dose aspirin; induction
   300–450 mL weekly or twice weekly; cytoreduction if age >60 or previous thrombosis, poor phlebotomy tolerance, symptomatic/progressive splenomegaly,
   platelets >1500, leucocytes >15 ×10⁹/L; hydroxyurea or interferon first-line at any age; ruxolitinib/interferon second line; CYTO-PV Hct <45% vs
   45–50% (2.7% vs 9.8% CV death/thrombosis); ET high risk — hydroxyurea or interferon first line; anagrelide no consensus first line.
   Bhutan STG 2024: no PV/ET chapter found. NEML 2025: aspirin 300 mg soluble/effervescent (low-dose strength not found); hydroxyurea not found — marked.
   High-altitude residence in Bhutan → physiological/secondary erythrocytosis is common (local fact, marked). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "mpn-polycythaemia",
title: "High Haemoglobin and Platelets — Polycythaemia Vera, Secondary Erythrocytosis, Essential Thrombocythaemia",
subtitle: "A high haemoglobin is usually secondary (smoking, lung disease, altitude, testosterone, dehydration); suspect polycythaemia vera when white cells or platelets are also high, the spleen is big, there is itch after bathing or an unusual clot — test JAK2 and refer",
age: "Adults", specs: ["onc", "medicine"],
keywords: ["polycythaemia", "polycythemia vera", "PV", "erythrocytosis", "secondary polycythaemia", "high haemoglobin", "high hematocrit", "JAK2", "essential thrombocythaemia", "thrombocytosis", "high platelets", "myeloproliferative neoplasm", "MPN", "phlebotomy", "venesection", "aquagenic pruritus", "erythromelalgia", "Budd-Chiari", "hydroxyurea", "altitude polycythaemia"],
related: ["copd-adult", "osa-adult", "altitude-adult", "achd-adult", "bladder-kidney-cancer", "hcc-adult", "stroke-adult", "vte-adult", "gout-adult", "leukaemia-lymphoma", "pulmonary-hypertension", "kidney-transplant-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Too many red cells (erythrocytosis) or platelets thicken the blood and cause clots. Most high haemoglobins are <b>secondary</b>; a few are clonal bone-marrow diseases (myeloproliferative neoplasms) ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Suspect PV</h4><p>Hb &gt;16.5 g/dL (men) / &gt;16.0 (women) with high WBC/platelets, splenomegaly, itch after hot bath, red painful hands/feet, unusual-site clot ${r(1)}.</p></div>
<div><h4>Secondary</h4><p>Smoking, COPD/OSA, cyanotic heart disease, high altitude, testosterone, SGLT2 inhibitors, kidney/liver tumours, dehydration ${r(2)}.</p></div>
<div><h4>Test</h4><p>FBC + film, SpO2, EPO, JAK2 ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat PV</h4><p>Venesection to Hct &lt;45%; low-dose aspirin (ELN: all; Merck: if symptoms); cytoreduction if &gt;60 y or prior clot ${r(1)} ${r(4)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG chapter was found ${LB.exp("NOT IN STG")}. Many people live above 2500 m, so mild erythrocytosis is common and usually physiological — interpret Hb against altitude, smoking and lung disease before calling it PV ${LB.loc()} ${P("altitude-adult", "Altitude")}. NEML lists aspirin 300 mg soluble only; low-dose aspirin and hydroxyurea were not found ${r(5)} ${LB.exp("NEML")}. JAK2 testing needs referral (JDWNRH or abroad) ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "The three conditions", html: `
${tbl(["Condition", "Blood count", "Key features"], [
["Polycythaemia vera (PV)", "↑ RBC ± ↑ WBC, ↑ platelets; often microcytic", "JAK2 ~95%; EPO low/normal; splenomegaly; thrombosis; → myelofibrosis 10–15%, AML 1.5–7% " + r(1)],
["Secondary erythrocytosis", "↑ RBC only", "EPO high or inappropriately normal; cause found " + r(2)],
["Essential thrombocythaemia (ET)", "Platelets &gt;450 ×10⁹/L", "JAK2 ~50% (or CALR/MPL); vasomotor symptoms, clots; bleeding if &gt;1000 " + r(3)],
["Spurious (relative)", "Hct ↑, red cell mass normal", "Dehydration, diuretics, burns, diarrhoea " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Polycythaemia vera", [F.s("Acquired JAK2 mutation in a stem cell"), F.a, F.s("Signalling on without EPO → excess RBC, WBC, platelets"), F.a, F.s("Hyperviscosity + activated platelets"), F.a, F.e("Arterial/venous clots, microvascular symptoms; later marrow fibrosis or leukaemia")])}<p>Increased iron absorption with iron deficiency makes small cells — so Hb can look normal while the red cell count is high ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck " + r(1), "ELN 2018 " + r(4)], [
["Aspirin in PV", "Only for microvascular symptoms (erythromelalgia, ocular migraine, TIA)", "Daily low-dose aspirin for all PV patients"],
["Hct target", "&lt;45% men, &lt;42% women", "&lt;45% (CYTO-PV)"],
["Hydroxyurea", "Avoid except by specialists; prefer interferon or ruxolitinib", "Hydroxyurea or interferon first-line cytoreduction at any age"],
["Risk stratification", "Age/platelet criteria not validated", "High risk = age &gt;60 or prior thrombosis → cytoreduction"],
["Phlebotomy volume", "500 mL every other day (200–300 mL twice weekly if frail)", "300–450 mL weekly or twice weekly"]
])}
<p>This guide follows ELN for aspirin and cytoreduction (most widely used) but shows Merck's caution ${LB.exp("CHOICE")}.</p>
` },

{ id: "presentation", title: "Symptoms and signs", html: `
<ul>
<li>Headache, dizziness, visual disturbance, fatigue, breathlessness ${r(1)}.</li>
<li><b>Aquagenic pruritus</b> (itch after hot bath) — may be first symptom ${r(1)}.</li>
<li>Plethoric face, engorged retinal veins, <b>erythromelalgia</b> (red, hot, painful hands/feet), splenomegaly (&gt;30%) ${r(1)}.</li>
<li>Thrombosis: stroke/TIA, MI, DVT, retinal vein occlusion, <b>Budd-Chiari</b> (young women), portal vein thrombosis ${r(1)}.</li>
<li>Bleeding (GI ~10%), gout, urate stones ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old non-smoker from a low-lying district has Hb 18.2 g/dL, WBC 13, platelets 620, SpO2 98%, spleen tip palpable and itch after bathing. → Likely PV: JAK2, EPO; venesection to Hct &lt;45%, low-dose aspirin, refer to haematology ${r(1)} ${r(4)}.</p>
` },

{ id: "ddx", title: "Causes of a high haemoglobin", html: `
${tbl(["Cause", "Clue"], [
["Smoking", "Carboxyhaemoglobin; reverses after stopping " + r(2)],
["COPD, OSA, hypoventilation", "SpO2 &lt;92%, snoring, obesity " + r(2) + " " + P("copd-adult", "COPD") + " " + P("osa-adult", "OSA")],
["Cyanotic heart disease / shunts", "Cyanosis, clubbing " + r(2) + " " + P("achd-adult", "ACHD")],
["High altitude", "Living at altitude; transient on acclimatisation " + r(2)],
["Testosterone, anabolic steroids, EPO, SGLT2 inhibitors", "Drug history " + r(2)],
["EPO-secreting tumour", "Kidney cancer/cysts, HCC, cerebellar haemangioblastoma, fibroids; haematuria " + r(2) + " " + P("bladder-kidney-cancer", "Kidney cancer")],
["Post-kidney transplant", r(2) + " " + P("kidney-transplant-adult", "Transplant")],
["Dehydration (relative)", "Diuretics, diarrhoea, burns " + r(2)]
])}
<p><b>High platelets:</b> reactive causes (iron deficiency, infection, inflammation, bleeding, cancer, post-splenectomy) are far commoner than ET — exclude them first ${r(3)} ${LB.exp("REACTIVE LIST")}.</p>
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>FBC with red cell count, MCV, film; repeat to confirm ${r(1)}.</li>
<li>SpO2 (and overnight oximetry/sleep study if OSA suspected), smoking history ${r(2)}.</li>
<li><b>Serum EPO:</b> low/low-normal → PV likely; high → secondary ${r(1)} ${r(2)}.</li>
<li><b>JAK2 V617F</b> (then exon 12; CALR/MPL in ET) ${r(1)} ${r(3)}.</li>
<li>Ferritin (iron deficiency masks PV), creatinine, urate, LFT ${r(1)}.</li>
<li>Abdominal ultrasound (spleen, kidney/liver lesion); urine for haematuria ${r(2)}.</li>
<li>Bone marrow: supportive, not diagnostic alone ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Erythrocytosis work-up and PV risk", html: `<div class="calc" data-calc="pvcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Secondary erythrocytosis ${r(2)}</h3>
<ul><li>Treat the cause: stop smoking, oxygen/CPAP for hypoxaemia, review testosterone/SGLT2 inhibitor, remove EPO-secreting tumour.</li><li>Venesection only to relieve hyperviscosity symptoms — the high Hct may be compensatory (do not normalise).</li></ul>
<h3>Polycythaemia vera</h3>
<ul>
<li><b>Venesection</b> to Hct &lt;45% (Merck: &lt;42% in women; &lt;35% in pregnancy) ${r(1)} ${r(4)}. Start 300–450 mL weekly/twice weekly (ELN) or 500 mL alternate days (Merck); smaller volumes (200–300 mL) in older or cardiovascular patients ${r(1)} ${r(4)}. Then check Hct monthly ${r(1)}.</li>
<li><b>Low-dose aspirin</b> (${dr("aspirin")} 81–100 mg daily) — ELN for all; Merck for microvascular symptoms; avoid if platelets &gt;1000–1500 with acquired von Willebrand disease ${r(1)} ${r(4)}.</li>
<li><b>Cytoreduction</b> (specialist): age &gt;60 or previous thrombosis, poor venesection tolerance, symptomatic splenomegaly, platelets &gt;1500 or WBC &gt;15 ×10⁹/L → hydroxycarbamide or interferon first line; ruxolitinib second line ${r(4)}; Merck prefers interferon/ruxolitinib ${r(1)}.</li>
<li>Control cardiovascular risk factors (BP, smoking, lipids, diabetes) ${LB.exp("CV RISK")}.</li>
<li>Do not give iron unless severe symptomatic deficiency (it raises Hct) ${r(4)}.</li>
<li>${dr("allopurinol")} 300 mg daily if symptomatic hyperuricaemia or on cytoreduction ${r(1)}; itch: antihistamine, interferon/ruxolitinib ${r(1)}.</li>
</ul>
<h3>Essential thrombocythaemia ${r(3)} ${r(4)}</h3>
<ul><li>Very low risk (≤60 y, no clot, JAK2-negative): observe (aspirin if vasomotor symptoms).</li><li>Low/intermediate: low-dose aspirin, especially JAK2-positive or CV risk factors.</li><li>High risk (prior thrombosis, or &gt;60 y with JAK2): aspirin + hydroxycarbamide or interferon; anagrelide alternative.</li><li>Platelets &gt;1000: check for acquired von Willebrand before aspirin or surgery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose / use", "Notes"], [
[dr("aspirin"), "81–100 mg once daily " + r(1) + " " + r(4), "NEML has 300 mg soluble only " + r(5)],
["Hydroxycarbamide", "Cytoreduction (specialist) " + r(4), "Leukaemogenic concern (Merck) " + r(1) + "; dose " + LB.exp("NOT IN SOURCES READ")],
["Peginterferon / ropeginterferon alfa", "Cytoreduction; safe in pregnancy " + r(1) + " " + r(4), "Specialist"],
["Ruxolitinib", "Start 10 mg twice daily (PV) " + r(1) + "; second line " + r(4), "Specialist; single source for dose"],
[dr("allopurinol"), "300 mg once daily " + r(1), "Symptomatic hyperuricaemia / cytoreduction"],
["Anagrelide", "ET platelet lowering " + r(1) + " " + r(4), "Cardiac/renal toxicity, anaemia"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> Hct &lt;35%; interferon if cytoreduction needed; specialist obstetric-haematology care ${r(1)}.</li>
<li><b>Young women with Budd-Chiari or portal vein thrombosis:</b> test JAK2 even if Hb normal ${r(1)}.</li>
<li><b>Highlanders:</b> physiological erythrocytosis; excessive erythrocytosis (chronic mountain sickness) needs specialist review ${r(2)} ${LB.exp("CMS")}.</li>
<li><b>Cyanotic heart disease:</b> avoid routine venesection (iron deficiency, stroke risk) ${r(2)} ${LB.exp("CHD VENESECTION")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Hb 19 in a heavy smoker with COPD, SpO2 86%", "Secondary: oxygen assessment, stop smoking, venesection only for symptoms " + r(2)],
["Hb normal, platelets 900, Budd-Chiari", "Masked PV/MPN — JAK2, haematology " + r(1)],
["PV patient needs urgent surgery", "Hct and platelets controlled first; check vWF if platelets &gt;1000 " + r(1) + " " + LB.exp("PERI-OP")],
["No JAK2 test available locally", "Treat as probable PV if clear features (high RBC + WBC/platelets, spleen, low EPO); venesect; refer sample " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Arterial and venous thrombosis (main cause of death), bleeding, acquired von Willebrand disease, gout and urate stones, myelofibrosis (10–15%), acute myeloid leukaemia (1.5–7%), iron deficiency from venesection ${r(1)} ${P("stroke-adult", "Stroke")} ${P("vte-adult", "VTE")} ${P("gout-adult", "Gout")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Hct monthly once at target ${r(1)}; FBC, spleen size, symptoms at each visit; watch for rising WBC, falling need for venesection with anaemia or growing spleen (myelofibrosis) ${r(1)} ${P("leukaemia-lymphoma", "Leukaemia")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hb &gt;16.5 (M) / &gt;16.0 (F) on repeat", [F.d("Dehydration / diuretics?"), F.a, F.b([["Yes", F.s("Rehydrate, repeat")], ["No", F.d("WBC/platelets high, spleen, itch, unusual clot?")]]), F.a, F.b([["Yes", F.s("JAK2 + EPO → PV likely: venesect, aspirin, haematology")], ["No", F.s("SpO2, smoking, drugs, altitude, EPO, ultrasound")]]), F.a, F.e("High EPO → treat secondary cause; venesect only for symptoms")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normal Hb rules out PV", "Iron deficiency or plasma expansion masks it", "Look at red cell count, MCV, platelets " + r(1)],
["Venesecting secondary erythrocytosis to normal", "Removes compensation", "Symptom relief only " + r(2)],
["Giving iron in PV", "Hct rises", "Only for severe symptomatic deficiency " + r(4)],
["Calling every high platelet count ET", "Reactive causes commoner", "Ferritin, CRP, look for infection/cancer " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hb thresholds that suggest PV?", ">16.5 g/dL in men, >16.0 g/dL in women.")}
${qa("Intern/MO", "Haematocrit target in PV?", "Below 45% (Merck: below 42% in women; below 35% in pregnancy).")}
${qa("Registrar", "EPO in PV vs secondary erythrocytosis?", "Low or low-normal in PV; high or inappropriately normal in secondary.")}
${qa("Specialist", "ELN indications for cytoreduction in PV?", "Age >60 or prior thrombosis; also poor venesection tolerance, symptomatic/progressive splenomegaly, platelets >1500 or WBC >15 ×10⁹/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Polycythemia vera. Last updated Sept 2025. <a href="https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/polycythemia-vera" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Secondary erythrocytosis. Last updated Sept 2025. <a href="https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/secondary-erythrocytosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Essential thrombocythemia. Last updated Apr 2026. <a href="https://www.merckmanuals.com/professional/hematology/myeloproliferative-disorders/essential-thrombocythemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Barbui T, et al. Philadelphia chromosome-negative classical myeloproliferative neoplasms: revised management recommendations from European LeukemiaNet. Leukemia. 2018;32:1057–69. doi:<a href="https://doi.org/10.1038/s41375-018-0077-1" target="_blank" rel="noopener">10.1038/s41375-018-0077-1</a></li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck PV, secondary, ET", "<span class='pass'>Read</span>", "2025–2026"], ["ELN 2018", "<span class='pass'>Read</span>", "PMC5986069"], ["Hct target, aspirin dose", "<span class='pass'>Two sources</span>", "Merck + ELN (aspirin indication differs)"], ["Hydroxycarbamide dose", "<span class='unv'>Not read</span>", "Specialist"], ["Ruxolitinib dose", "<span class='unv'>One source</span>", "Merck"], ["BSH PV guideline", "<span class='unv'>Not read</span>", "Not found open access"], ["Bhutan STG", "<span class='unv'>No chapter</span>", "Marked"]], "qc")}` }
]
});
})();
