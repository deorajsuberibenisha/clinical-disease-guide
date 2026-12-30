/* Sickle cell disease — children and adults.
   NEW page (batch N-42, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Sickle cell disease (Apr 2026: HbSS and HbS-beta0 = sickle cell anaemia; SCD
   also HbSC, HbS-beta+; ~7.74 million people living with SCD worldwide in 2021 (WHO); trait ~8% of African-ancestry Americans; valine for
   glutamic acid at beta-6; deoxygenated HbS polymerises; vaso-occlusion + haemolysis; crises precipitated by fever, viral infection, trauma;
   vaso-occlusive (pain) crisis commonest; aplastic crisis — parvovirus, retic < 1%; acute chest syndrome — fever, chest pain, infiltrate,
   hypoxaemia, common cause of death, commonest in childhood; acute multi-organ failure; splenic sequestration in children (Hb fall ≥ 2 g/dL);
   hepatic sequestration; intrahepatic cholestasis; priapism; autosplenectomy → pneumococcal and Salmonella infection/osteomyelitis; stroke,
   moyamoya, AVN, renal papillary necrosis, CKD, pulmonary hypertension, retinopathy, leg ulcers, gallstones; trait — no crises, CKD/PE risk,
   haematuria, rhabdomyolysis with extreme exercise; diagnosis — film, solubility test, Hb electrophoresis/HPLC/IEF; newborn screening, repeat
   3–6 months; solubility unreliable in early infancy; prenatal CVS 10–12 weeks; retic ≥ 10% common; admit if ill with temp > 38 °C, aplastic
   crisis, ACS, intractable pain; broad-spectrum antibiotics; opioids ± NSAIDs (caution renal), maintain normal volume, O2 if hypoxic;
   transfusion indications — sequestration with symptomatic anaemia (caution hyperviscosity), aplastic crisis, PO2 < 65 mm Hg, preoperative,
   priapism, ACS, stroke, sepsis, multi-organ failure, sometimes pregnancy; NOT for uncomplicated pain crisis; exchange transfusion for ACS and
   stroke; chronic transfusion to keep HbS < 30% for stroke prevention; folic acid 1 mg daily; hydroxyurea — ~45% fewer pain crises, less ACS
   and transfusion; recommended for all children, continued in adulthood; neutropenia/thrombocytopenia; avoid in pregnancy except high risk;
   L-glutamine, crizanlizumab — limited/conflicting data; HSCT only cure; gene therapies ≥ 12 y; pneumococcal, Hib, meningococcal, influenza,
   COVID vaccines; penicillin prophylaxis from birth to at least 5 y; TCD yearly 2–16 y; chelation with frequent transfusion; life span > 50 y).
   Bhutan STG / NEML 2025: no sickle cell section; hydroxyurea not listed (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sickle-cell-disease",
title: "Sickle Cell Disease",
subtitle: "A lifelong haemolytic anaemia with painful crises — treat pain fast, treat fever as sepsis, recognise acute chest syndrome and splenic sequestration early, and prevent with penicillin, vaccines and hydroxyurea",
age: "Child + adult", specs: ["medicine", "paeds", "emerg"],
keywords: ["sickle cell disease", "sickle cell anaemia", "sickle cell anemia", "HbSS", "HbSC", "HbS beta thalassaemia", "sickle cell trait", "vaso-occlusive crisis", "pain crisis", "acute chest syndrome", "splenic sequestration", "aplastic crisis", "parvovirus B19", "priapism", "dactylitis", "hand-foot syndrome", "hydroxyurea", "hydroxycarbamide", "exchange transfusion", "transcranial Doppler", "functional asplenia", "penicillin prophylaxis", "Salmonella osteomyelitis", "haemoglobin electrophoresis", "HPLC", "solubility test", "sickle cell", "sickle cell crisis", "SCD"],
related: ["haemolytic-anaemia", "anaemia-child", "anaemia-adult", "thal-child", "transfusion-adult", "splenectomy-asplenia", "stroke-child", "gallstones-adult", "g6pd-deficiency", "malaria-adult", "pulmonary-hypertension", "fever-approach"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Apr 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Normocytic haemolytic anaemia, mild jaundice, painful swollen hands/feet in an infant, bone pain crises, or a family history ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Blood film (sickle cells), solubility test, then <b>Hb electrophoresis or HPLC</b> — only HbS with variable HbF in HbSS ${r(1)}.</p></div>
<div><h4>Emergencies</h4><p>Fever (sepsis), acute chest syndrome, stroke, splenic sequestration (Hb fall ≥ 2 g/dL + big spleen), aplastic crisis (retic &lt; 1%), priapism ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Penicillin from birth to at least 5 years, vaccines, folic acid, <b>hydroxyurea</b> for all children, yearly transcranial Doppler 2–16 y ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Sickle cell disease is mainly a disease of African, Middle Eastern, Indian and Mediterranean ancestry; in India it is concentrated in tribal populations of central and western states ${LB.exp("INDIA SCD DISTRIBUTION — NSCAEM 2023")}. Bhutan has no STG section and hydroxyurea is not on the NEML 2025 ${r(2)} ${LB.loc()}. Thalassaemia and HbE are far commoner locally — see ${P("thal-child", "Thalassaemia")}. Hb HPLC is available at referral laboratories ${LB.exp("BHUTAN HPLC ACCESS")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sickle cell disease (SCD) includes homozygous HbSS and HbS-β⁰ thalassaemia (<b>sickle cell anaemia</b>) as well as HbSC and HbS-β⁺ thalassaemia. About 7.74 million people were living with SCD worldwide in 2021. Carriers (<b>sickle cell trait</b>, HbAS) are not anaemic and do not get pain crises ${r(1)}.</p>
${tbl(["Type of crisis", "Key features"], [
["Vaso-occlusive (pain)", "Commonest; bones, back, joints, hands and feet; often no clear trigger; sometimes fever, viral infection, trauma " + r(1)],
["Acute chest syndrome", "Fever, chest pain, new infiltrate, hypoxaemia; leading cause of death; commonest in childhood " + r(1)],
["Splenic sequestration", "Children whose spleen is not yet fibrosed; Hb falls ≥ 2 g/dL; enlarging spleen; shock " + r(1)],
["Hepatic sequestration", "RUQ pain, enlarging liver, Hb fall ≥ 2 g/dL " + r(1)],
["Aplastic crisis", "Parvovirus B19; reticulocytes &lt; 1% with Hb below baseline " + r(1)],
["Multi-organ failure", "Severe pain or ACS with falling platelets and Hb, rising LFT/creatinine; probably fat embolism " + r(1)],
["Priapism", "Young males; risk of erectile dysfunction " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>In HbS, valine replaces glutamic acid at position 6 of the β-chain. Deoxygenated HbS polymerises, distorting red cells into rigid sickles that stick to endothelium, trigger inflammation and block small vessels — causing ischaemia and infarction. Sickled cells are fragile, so haemolysis is continuous. Repeated splenic infarction leaves most adults functionally asplenic (autosplenectomy), with high risk from pneumococcus and Salmonella ${r(1)} ${P("splenectomy-asplenia", "Asplenia")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["IV fluids in pain crisis", "Keep normal volume; vigorous hydration has no proven benefit " + r(1)],
["L-glutamine and crizanlizumab", "Reduced crises in trials, but data are limited and conflicting " + r(1)],
["Hydroxyurea in pregnancy", "Usually stopped when planning pregnancy; continued only in selected high-risk cases " + r(1)],
["Transfusion", "Not for uncomplicated pain crisis; exchange for ACS and stroke " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Chronic: pallor, mild jaundice, flow murmurs, splenomegaly in young children (atrophic spleen in adults), gallstones, ankle ulcers, delayed growth ${r(1)}.</li>
<li><b>Infants:</b> painful swelling of hands and feet (dactylitis) is often the first sign ${LB.exp("DACTYLITIS AS FIRST SIGN — NHLBI")}; overwhelming pneumococcal sepsis ${r(1)}.</li>
<li><b>Pain crisis:</b> severe pain in long bones, hands, feet, back and joints ${r(1)}.</li>
<li><b>Acute chest syndrome:</b> sudden fever, chest pain, breathlessness, hypoxaemia ${r(1)}.</li>
<li><b>Stroke:</b> hemiparesis, speech loss, seizures — especially children ${r(1)} ${P("stroke-child", "Stroke in children")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How it differs"], [
["Thalassaemia / HbE", "Microcytosis; HPLC pattern differs " + P("thal-child", "Thalassaemia")],
["Other haemolytic anaemias", "Spherocytes, positive DAT, G6PD " + P("haemolytic-anaemia", "Haemolysis") + " " + P("g6pd-deficiency", "G6PD")],
["Osteomyelitis vs bone infarct", "Both cause fever and bone pain; Salmonella osteomyelitis — culture, imaging " + r(1)],
["Juvenile arthritis", "Hand/foot pain; ESR is low in SCD " + r(1)],
["Malaria", "Fever with haemolysis — test in endemic areas " + P("malaria-adult", "Malaria")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis: FBC (normocytic anaemia; microcytosis suggests co-existing thalassaemia), reticulocytes (≥ 10% common), film, solubility test, <b>Hb electrophoresis / HPLC / IEF</b> ${r(1)}.</li>
<li>Newborn screening by electrophoresis/HPLC; confirm at 3–6 months; solubility testing is unreliable in the first months ${r(1)}.</li>
<li>Prenatal diagnosis: CVS at 10–12 weeks or amniocentesis at 14–16 weeks ${r(1)}.</li>
<li><b>Acute presentation:</b> FBC, reticulocytes, metabolic panel; cultures if febrile; chest X-ray and SpO₂ if chest symptoms; consider PE if new hypoxaemia without infiltrate ${r(1)}.</li>
<li>Unexplained haematuria in anyone — consider sickle trait ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Sickle cell acute presentation helper", html: `<div class="calc" data-calc="scdcrisis"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Acute</h4>
<ul>
<li><b>Pain crisis:</b> rapid, generous analgesia — usually opioids; NSAIDs reduce opioid need (caution in kidney disease); use pethidine (meperidine) with caution; keep normal hydration; oxygen only if hypoxic ${r(1)}.</li>
<li><b>Fever:</b> ill-looking with temperature &gt; 38 °C → admit, cultures and IV broad-spectrum antibiotics at once ${r(1)} ${P("fever-approach", "Fever")}.</li>
<li><b>Acute chest syndrome:</b> broad-spectrum antibiotics, oxygen, analgesia, transfusion early; exchange transfusion if severe ${r(1)}.</li>
<li><b>Stroke:</b> urgent exchange transfusion ${r(1)}.</li>
<li><b>Splenic/hepatic sequestration:</b> transfuse with care — sequestered blood can return and cause hyperviscosity ${r(1)}.</li>
<li><b>Aplastic crisis:</b> simple transfusion ${r(1)}.</li>
<li><b>Priapism:</b> emergency — transfusion is an accepted indication; urology review ${r(1)}.</li>
</ul>
<h4>Long-term</h4>
<ul>
<li>Folic acid 1 mg daily ${r(1)}.</li>
<li><b>Hydroxyurea</b>: recommended for all children and continued in adulthood; in adults, start for recurrent pain or other complications. Dose titrated to blood counts; watch for neutropenia and thrombocytopenia ${r(1)}.</li>
<li>Oral penicillin prophylaxis from birth to at least 5 years; pneumococcal, Hib, meningococcal, influenza and COVID-19 vaccines ${r(1)}.</li>
<li>Transcranial Doppler yearly from 2 to 16 years; high-risk children get chronic transfusion to keep HbS &lt; 30% ${r(1)}.</li>
<li>Chelation for iron overload with frequent transfusion ${r(1)} ${dr("desferrioxamine")}.</li>
<li>Curative: stem cell transplant; gene therapies (age ≥ 12) in specialist centres ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("morphine"), "Severe pain crisis " + r(1)],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain; NSAIDs spare opioids (avoid in renal disease) " + r(1)],
[dr("ceftriaxone"), "Febrile, ill patient — broad-spectrum IV cover " + r(1)],
[dr("azithromycin"), "Added in acute chest syndrome for atypical cover " + LB.exp("ACS MACROLIDE — NHLBI 2014")],
[dr("folic_acid"), "1 mg daily " + r(1)],
[dr("amoxicillin"), "Prophylaxis alternative where penicillin V unavailable " + LB.exp("PENICILLIN V AVAILABILITY / DOSE")],
[dr("desferrioxamine"), "Iron overload from transfusion " + r(1)],
["Hydroxyurea (hydroxycarbamide)", "Prevents crises and ACS; all children " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants and young children:</b> highest risk of sepsis and splenic sequestration; parents should bring the child at once with fever or pallor ${r(1)}.</li>
<li><b>Pregnancy:</b> high-risk — specialist obstetric care ${LB.exp("SCD PREGNANCY RISKS")}; transfusion sometimes needed; stop hydroxyurea when planning except selected high-risk cases ${r(1)}.</li>
<li><b>Surgery:</b> preoperative transfusion is a recognised indication ${r(1)}.</li>
<li><b>Sickle cell trait:</b> avoid extreme exertion without hydration (rhabdomyolysis); haematuria; CKD and PE risk ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child pale and floppy, spleen bigger than yesterday", "Splenic sequestration — resuscitate, cross-match, cautious transfusion " + r(1)],
["Pain crisis that becomes breathless on day 2", "Acute chest syndrome — X-ray, SpO₂, antibiotics, transfusion " + r(1)],
["Hb lower than usual with no reticulocytes", "Aplastic crisis (parvovirus) — simple transfusion " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Stroke and moyamoya, seizures, avascular necrosis of the hip, renal papillary necrosis and CKD, heart failure, pulmonary hypertension ${P("pulmonary-hypertension", "PH")}, retinopathy, leg ulcers, gallstones ${P("gallstones-adult", "Gallstones")}, iron overload. Life expectancy in HbSS now exceeds 50 years; deaths are from ACS, infection, PE, organ infarction, pulmonary hypertension and CKD ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular haematology review: FBC on hydroxyurea, growth, school, vaccines ${r(1)}.</li><li>Yearly TCD (2–16 y); kidney (urine protein, creatinine), eye and lung screening in adults ${LB.exp("ADULT SCREENING SCHEDULE — NHLBI")}.</li><li>Ferritin if transfused ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Known SCD, acutely unwell", [F.s("ABC · SpO₂ · temp · spleen size · neuro exam · FBC + retic"), F.a, F.b([["Fever, ill", F.s("Cultures + IV antibiotics")], ["Chest signs/hypoxia", F.s("ACS: O₂, antibiotics, transfuse")], ["Neuro deficit", F.s("Exchange transfusion")], ["Big spleen, Hb ↓ ≥ 2", F.s("Sequestration: cautious transfusion")], ["Retic &lt; 1%", F.s("Aplastic: transfuse")]]), F.a, F.e("Pain alone: opioids ± NSAID within the hour; reassess")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Under-treating pain or labelling the patient 'drug-seeking'", "Suffering; delayed recognition of complications", "Fast, adequate analgesia " + r(1)],
["Transfusing for every pain crisis", "Iron overload, alloimmunisation, no benefit", "Transfuse only for indications " + r(1)],
["Not examining the spleen in a pale child", "Sequestration death", "Spleen size every visit " + r(1)],
["Sending home a febrile ill-looking child", "Pneumococcal sepsis", "Admit, cultures, IV antibiotics " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Test that confirms sickle cell anaemia?", "Hb electrophoresis or HPLC (only HbS with variable HbF).")}
${qa("Intern/MO", "Reticulocyte count suggesting aplastic crisis?", "Below 1%, with Hb below baseline.")}
${qa("Registrar", "Two indications for exchange transfusion?", "Acute chest syndrome and stroke.")}
${qa("Specialist", "Screening test that guides stroke prevention in children?", "Transcranial Doppler, yearly from 2 to 16 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Sickle cell disease. Apr 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/sickle-cell-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List 2025 — no sickle cell section; hydroxyurea not listed.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck sickle cell disease", "<span class='pass'>Read</span>", "Apr 2026"], ["Bhutan STG / NEML", "<span class='unv'>No section</span>", "Marked"], ["Penicillin dose, ACS macrolide, adult screening", "<span class='unv'>Not in source read</span>", "Marked LB.exp"]], "qc")}` }
]
});
})();
