/* Haemolytic anaemia: approach, autoimmune haemolytic anaemia (warm, cold agglutinin, PCH), hereditary spherocytosis/elliptocytosis — children and adults.
   NEW page (batch N-34, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Overview of hemolytic anemia (Apr 2026: RBC life < 120 days; compensated vs
   uncompensated; extrinsic (drugs — quinine, beta-lactams, methyldopa, co-trimoxazole; oxidants — dapsone; IVIG; AIHA, TTP, transfusion reactions;
   infections — malaria, Clostridium, EBV, mycoplasma, HUS; MAHA, valves; hypersplenism; lead, copper, venom; burns) vs intrinsic (HS, PNH, G6PD,
   sickle, thalassaemia); pallor, fatigue, jaundice, splenomegaly, thrombosis; haemolytic crisis — chills, fever, back/abdominal pain, shock,
   dark urine; smear + reticulocytes most important; bilirubin, LDH, haptoglobin; DAT; HPLC; urinalysis — Hb on dipstick without RBCs; low retic
   (renal failure, infection, marrow failure) = emergency transfusion; spherocytes → HS or AIHA (DAT separates); schistocytes → MAHA).
   Autoimmune hemolytic anemia (Apr 2026, updated Oct 2026: warm commonest, IgG, spleen; primary or secondary — SLE, lymphoma, CLL, drugs; cold
   agglutinin IgM — mycoplasma, EBV, lymphoproliferative; acrocyanosis, Raynaud; PCH in children after viral illness; VTE common; DAT IgG ± C3 warm,
   C3 cold; ~5% DAT-negative; false positives; transfusion never withheld for lack of 'compatible' units; drug withdrawal; prednisone 1 mg/kg first-line,
   2/3–80% respond; rituximab second-line (375 mg/m² weekly × 4); azathioprine, MMF, cyclophosphamide; splenectomy 1/3–1/2 sustained; folic acid;
   cold — avoid cold, treat cause; PCH — often self-resolving in children). Hereditary spherocytosis and elliptocytosis (Apr 2026: AD, spectrin/ankyrin/
   band 3/4.2; 25% sporadic or recessive; mild anaemia, jaundice, splenomegaly almost invariable; parvovirus aplastic crisis; pigment gallstones;
   osmotic fragility + negative DAT; genetic testing; splenectomy rarely, symptomatic < 45). Bhutan STG: no haemolytic anaemia section (grep). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "haemolytic-anaemia",
title: "Haemolytic Anaemia: Autoimmune and Hereditary Spherocytosis",
subtitle: "Anaemia with jaundice, dark urine and a high reticulocyte count is haemolysis — look at the film, do a Coombs test, and never withhold blood from a patient who is crashing",
age: "Child + adult", specs: ["medicine", "paeds", "onc"],
keywords: ["haemolytic anaemia", "hemolytic anemia", "haemolysis", "autoimmune haemolytic anaemia", "AIHA", "warm AIHA", "cold agglutinin disease", "paroxysmal cold haemoglobinuria", "Coombs test", "direct antiglobulin test", "DAT", "spherocytes", "hereditary spherocytosis", "elliptocytosis", "osmotic fragility", "reticulocytes", "LDH haptoglobin", "aplastic crisis parvovirus", "dark urine", "drug-induced haemolysis", "MAHA schistocytes"],
related: ["anaemia-adult", "anaemia-child", "g6pd-deficiency", "thal-child", "transfusion-adult", "splenectomy-asplenia", "malaria-adult", "sle-adult", "leukaemia-lymphoma", "gallstones-adult", "neojaundice-child", "dic-adult", "wilson-haemochromatosis"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Anaemia + jaundice + dark urine ± splenomegaly; high reticulocytes, high LDH and indirect bilirubin, low haptoglobin ${r(1)}.</p></div>
<div><h4>Look</h4><p>Blood film: spherocytes (AIHA or HS), schistocytes (MAHA), bite cells/Heinz (G6PD), malaria parasites ${r(1)}.</p></div>
<div><h4>Separate</h4><p>Direct Coombs (DAT): positive = immune (AIHA, drugs, transfusion); negative + spherocytes + family history = HS ${r(1)} ${r(3)}.</p></div>
<div><h4>Treat</h4><p>Transfuse if life-threatening; stop the drug; prednisolone 1 mg/kg for warm AIHA; folic acid; avoid cold in cold AIHA ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan first exclude malaria (in endemic districts), G6PD deficiency after primaquine/dapsone, and thalassaemia ${P("g6pd-deficiency", "G6PD")} ${P("thal-child", "Thalassaemia")} ${P("malaria-adult", "Malaria")}. DAT, LDH and reticulocyte counts are available at referral laboratories ${LB.exp("BHUTAN LAB AVAILABILITY")}. Rituximab is not on the NEML — specialist procurement ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["Immune", "Warm AIHA (primary; SLE, lymphoma, CLL, drugs), cold agglutinin disease (mycoplasma, EBV, lymphoma), PCH, transfusion reaction, drug-induced " + r(1) + " " + r(2)],
["Infection", "Malaria, Clostridium, HUS (Shiga toxin E. coli), EBV, mycoplasma " + r(1)],
["Mechanical (MAHA)", "TTP/HUS, DIC, HELLP, prosthetic valve, severe hypertension " + r(1) + " " + P("dic-adult", "DIC")],
["Toxins/oxidants", "Dapsone, naphthalene, lead, copper (Wilson), snake venom, burns " + r(1) + " " + P("wilson-haemochromatosis", "Wilson")],
["Inherited membrane", "Hereditary spherocytosis, elliptocytosis " + r(3)],
["Inherited enzyme/haemoglobin", "G6PD, pyruvate kinase; sickle cell, thalassaemia, HbE " + r(1)],
["Acquired membrane", "PNH, spur cell (liver disease), severe hypophosphataemia " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Red cells normally live ~120 days. Shortened survival causes anaemia when the marrow cannot compensate. Extravascular haemolysis (spleen/liver: AIHA, HS) gives jaundice and splenomegaly; intravascular haemolysis (MAHA, PCH, G6PD crisis) gives haemoglobinuria and very low haptoglobin ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Rituximab timing in warm AIHA", "Second-line after steroids; many experts add it first-line in severe cases " + r(2)],
["Splenectomy in HS", "Rarely needed — symptomatic disease, usually < 45 y " + r(3) + " " + P("splenectomy-asplenia", "Asplenia")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pallor, fatigue, breathlessness; jaundice; splenomegaly; thrombosis risk ${r(1)}.</li>
<li>Haemolytic crisis: fever, chills, back/abdominal pain, red-brown urine, shock ${r(1)}.</li>
<li>Cold agglutinin: acrocyanosis, Raynaud in the cold. PCH (children after a viral illness): back/leg pain, dark urine after cold exposure ${r(2)}.</li>
<li>HS: lifelong mild anaemia/jaundice, splenomegaly, family history, pigment gallstones; aplastic crisis with parvovirus ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 34-year-old woman with SLE has 2 weeks of fatigue and yellow eyes. Hb 6.2 g/dL, reticulocytes 12%, LDH high, film spherocytes, DAT IgG positive. → Warm AIHA: prednisolone 1 mg/kg, folic acid, VTE prophylaxis, transfuse if decompensating ${r(2)} ${P("sle-adult", "SLE")} ${LB.exp("VTE PROPHYLAXIS STANDARD")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Mimic", "Clue"], [
["Hepatitis / obstructive jaundice", "Conjugated bilirubin, high ALT/ALP, no reticulocytosis"],
["Haematuria / myoglobinuria", "Dipstick blood with RBCs on microscopy (haematuria) " + r(1)],
["Gilbert syndrome", "Isolated unconjugated bilirubin, normal Hb " + LB.exp("STANDARD")],
["Bleeding with reticulocytosis", "Low ferritin, no rise in bilirubin/LDH"]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ol>
<li>FBC, reticulocyte count, <b>blood film</b> — most important ${r(1)}.</li>
<li>Indirect bilirubin, LDH, haptoglobin; urinalysis (haemoglobinuria, haemosiderin) ${r(1)}.</li>
<li>Direct antiglobulin test (IgG/C3): warm IgG ± C3; cold C3 only; ~5% of AIHA DAT-negative ${r(2)}.</li>
<li>Malaria test, G6PD, HPLC for haemoglobinopathy; osmotic fragility/EMA test for HS ${r(1)} ${r(3)}.</li>
<li>Secondary causes of AIHA: ANA, HIV, lymph nodes/spleen imaging, drug history ${r(2)}.</li>
<li>Low reticulocytes despite haemolysis (renal failure, infection, parvovirus, marrow failure) = emergency ${r(1)}.</li>
</ol>
` },

{ id: "staging", title: "Haemolysis pattern helper", html: `<div class="calc" data-calc="haemolysis"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Transfusion</b> for severe/symptomatic anaemia — never withhold it in life-threatening AIHA because no 'compatible' unit is found ${r(2)} ${P("transfusion-adult", "Transfusion")}.</li>
<li><b>Drug-induced:</b> stop the drug — methyldopa-type stops within 3 weeks ${r(2)}.</li>
<li><b>Warm AIHA:</b> ${dr("prednisolone")} 1 mg/kg/day, then slow taper by Hb and reticulocytes (2/3–80% respond); relapse → rituximab; others — ${dr("azathioprine")}, mycophenolate, ${dr("cyclophosphamide")}; splenectomy (1/3–1/2 sustained response); ${dr("folic_acid")} ${r(2)}.</li>
<li><b>Cold agglutinin disease:</b> keep warm (warm IV fluids/blood), treat mycoplasma/EBV/lymphoma; rituximab ± chemotherapy or complement inhibitors in chronic disease ${r(2)}.</li>
<li><b>PCH:</b> avoid cold; often self-limiting in children; treat syphilis if present ${r(2)}.</li>
<li><b>HS:</b> folic acid; transfusion for aplastic crisis; cholecystectomy for symptomatic stones; splenectomy only for symptomatic severe disease (vaccinate first) ${r(3)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("prednisolone"), "Warm AIHA 1 mg/kg/day " + r(2)],
[dr("folic_acid"), "Chronic haemolysis " + r(2) + " " + r(3)],
[dr("azathioprine") + ", " + dr("cyclophosphamide"), "Refractory AIHA " + r(2)],
[dr("ivig"), "Drug-induced AIHA (second-line) " + r(2)],
["Rituximab", "375 mg/m² weekly × 4 (standard) " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Newborn:</b> haemolytic disease (ABO/Rh), HS, G6PD → early jaundice ${P("neojaundice-child", "Neonatal jaundice")}.</li>
<li><b>Children:</b> PCH after viral illness; HS presenting with gallstones or aplastic crisis ${r(2)} ${r(3)}.</li>
<li><b>Pregnancy:</b> HELLP/pre-eclampsia causes MAHA ${r(1)} ${P("preeclampsia-preg", "Pre-eclampsia")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Hb 4, cross-match 'incompatible' because of autoantibody", "Transfuse ABO/Rh-matched least-incompatible units slowly; do not delay " + r(2)],
["Child with HS: sudden worse pallor, low reticulocytes after fever", "Parvovirus aplastic crisis — transfuse " + r(3)],
["Fragments on film, low platelets, fever, confusion", "TTP — emergency haematology (plasma exchange) " + r(1) + " " + LB.exp("TTP STANDARD")]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Severe anaemia, heart failure, venous thromboembolism (warm and cold AIHA), pigment gallstones, aplastic crisis, steroid adverse effects ${r(1)} ${r(2)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Hb and reticulocytes during steroid taper; monitor for relapse and secondary causes (lymphoma) ${r(2)}. HS: growth, gallstones, folic acid ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Anaemia + reticulocytosis + jaundice", [F.s("Film · LDH · bilirubin · haptoglobin · malaria · DAT"), F.a, F.b([["DAT +", F.s("AIHA (warm/cold) or drug/transfusion")], ["DAT − spherocytes", F.s("HS")], ["Schistocytes", F.s("MAHA: TTP/HUS/DIC")], ["Bite cells", F.s("G6PD")]]), F.a, F.e("Treat cause; transfuse if unstable")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Withholding blood because cross-match is incompatible", "Death from anaemia", "Transfuse least-incompatible " + r(2)],
["Assuming spherocytes = HS", "AIHA missed", "DAT separates them " + r(1)],
["No VTE prophylaxis in AIHA", "Thrombosis common", "Assess VTE risk " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two most important tests to diagnose haemolysis?", "Blood film and reticulocyte count.")}
${qa("Intern/MO", "Test separating AIHA from HS?", "Direct antiglobulin (Coombs) test.")}
${qa("Registrar", "First-line treatment for warm AIHA?", "Prednisolone 1 mg/kg/day with slow taper.")}
${qa("Specialist", "Infection causing cold agglutinins?", "Mycoplasma pneumoniae (anti-I) and EBV (anti-i).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of hemolytic anemia. Apr 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/overview-of-hemolytic-anemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Autoimmune hemolytic anemia. Apr 2026 (updated Oct 2026). <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/autoimmune-hemolytic-anemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Hereditary spherocytosis and hereditary elliptocytosis. Apr 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/hereditary-spherocytosis-and-hereditary-elliptocytosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck haemolysis, AIHA, HS", "<span class='pass'>Read</span>", "2026"], ["Bhutan STG", "<span class='unv'>No section</span>", "Lab availability marked"]], "qc")}` }
]
});
})();
