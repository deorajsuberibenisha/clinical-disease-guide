/* G6PD deficiency — all ages. NEW page (batch N-32, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, G6PD deficiency (Nov 2026: X-linked, most common RBC enzyme disorder; males mostly,
   some females (homozygous or skewed lyonisation); African > 10% of African-American males, Mediterranean, Asian; classes I–V; haemolysis after
   fever, infections, DKA; drugs/substances: rasburicase, primaquine, salicylates, sulfonamides, nitrofurans, phenacetin, naphthalene, some vitamin K
   derivatives, dapsone, phenazopyridine, nalidixic acid, methylene blue, fava beans; usually < 25% RBC mass, jaundice, dark urine, back/abdominal
   pain; severe → haemoglobinuria, AKI; DAT-negative haemolysis; smear blister/bite cells, Heinz bodies; assay falsely normal during/after haemolysis
   (reticulocytes) — repeat several weeks later; point-of-care qualitative tests, confirm quantitatively; test in neonatal jaundice, unexplained
   haemolysis, before certain drugs in high-risk populations, family members; supportive, transfuse only severe anaemia; avoid triggers; rasburicase
   contraindicated). Bhutan IMNCI 3rd ed (Oct 2024) malaria section: primaquine 0.25 mg/kg single dose for falciparum without G6PD testing; vivax
   0.5 mg/kg × 7 days — rule out G6PD deficiency; if untested, decide on risk/benefit. Bhutan STG leprosy: G6PD before MDT (if available). This app's
   malaria page (Bhutan national malaria guideline): G6PD-deficient vivax — primaquine 0.75 mg/kg weekly × 8 weeks. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "g6pd-deficiency",
title: "G6PD Deficiency",
subtitle: "Sudden pallor, jaundice and dark (cola) urine after an infection, primaquine, dapsone, sulfonamide or fava beans: stop the trigger, support, transfuse if severe — test G6PD before primaquine",
age: "All ages", specs: ["medicine", "paeds", "neo", "id"],
keywords: ["G6PD deficiency", "glucose-6-phosphate dehydrogenase", "favism", "haemolytic anaemia", "oxidant drugs", "primaquine haemolysis", "dapsone haemolysis", "bite cells", "Heinz bodies", "haemoglobinuria", "dark urine", "neonatal jaundice G6PD", "rasburicase", "methylene blue", "G6PD", "G6PD deficiency anaemia"],
related: ["malaria-adult", "malaria-child", "neojaundice-child", "anaemia-child", "anaemia-adult", "leprosy", "aki-adult", "transfusion-adult", "uti-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">G6PD deficiency is the most common inherited red-cell enzyme disorder. Red cells cannot cope with oxidative stress, so infections and certain drugs or foods cause sudden haemolysis ${r(1)}.</p>
<div class="glance">
<div><h4>Recognise</h4><p>Days after a trigger: pallor, jaundice, dark/cola urine, back or abdominal pain; severe — haemoglobinuria and AKI ${r(1)}.</p></div>
<div><h4>Triggers</h4><p>Infection, fever, DKA; primaquine, dapsone, sulfonamides, nitrofurantoin, nalidixic acid, methylene blue, rasburicase, high-dose salicylate, naphthalene, fava beans ${r(1)}.</p></div>
<div><h4>Test</h4><p>FBC, smear (bite/blister cells), DAT negative; G6PD assay — may be falsely normal during haemolysis, repeat in weeks ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Stop trigger, fluids, monitor Hb and urine; transfuse only for severe anaemia ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p><b>Malaria:</b> falciparum — single low-dose primaquine 0.25 mg/kg can be given without G6PD testing; vivax — 0.5 mg/kg for 7 days needs G6PD deficiency ruled out ${r(2)}; G6PD-deficient vivax: 0.75 mg/kg once weekly for 8 weeks under supervision ${P("malaria-adult", "Malaria — adults")}. G6PD kits are held at referral hospitals ${P("malaria-adult", "Malaria")}. Leprosy: test G6PD (if available) before dapsone-containing MDT ${r(3)} ${P("leprosy", "Leprosy")}.</p>`)}
` },

{ id: "overview", title: "Genetics and who is affected", html: `
<ul>
<li>X-linked: mostly males; females affected if homozygous or with skewed X-inactivation ${r(1)}.</li>
<li>Common in African, Mediterranean and Asian ancestry; many variants, classes I–V by enzyme activity ${r(1)}. Local Bhutanese prevalence ${LB.exp("BHUTAN PREVALENCE — NOT FOUND IN SOURCES READ")}.</li>
</ul>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("G6PD deficiency", [F.s("Low G6PD → low NADPH → low reduced glutathione"), F.a, F.s("Oxidant stress (infection, drug, fava)"), F.a, F.s("Haemoglobin oxidised → Heinz bodies; spleen 'bites' cells"), F.a, F.e("Acute intravascular + extravascular haemolysis; self-limited as young cells (rich in G6PD) replace old")])}<p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Primaquine without test", "Falciparum single 0.25 mg/kg: no test needed (WHO, IMNCI) " + r(2) + "; vivax 7-day course: test first; untested — risk–benefit decision " + r(2)],
["Drug lists", "Lists differ between sources; Merck gives core oxidants " + r(1) + " — check a current list for others " + LB.exp("CHECK FULL DRUG LIST")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Usually well between episodes ${r(1)}.</li>
<li>Acute episode 1–3 days after trigger: fatigue, pallor, jaundice, dark urine, back/abdominal pain, tachycardia ${r(1)} ${LB.exp("TIMING STANDARD")}.</li>
<li>Severe: haemoglobinuria, AKI, heart failure in anaemia ${r(1)}.</li>
<li>Newborn: early or severe jaundice — risk of kernicterus ${r(1)} ${P("neojaundice-child", "Neonatal jaundice")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 9-year-old boy treated for vivax malaria with chloroquine and primaquine 0.5 mg/kg develops dark urine and pallor on day 3; Hb 6.8 g/dL (was 11), DAT negative, smear with bite cells. → Stop primaquine, fluids, monitor urine output and Hb, transfuse if symptomatic; G6PD test now and repeat after recovery; later primaquine 0.75 mg/kg weekly × 8 weeks if deficient ${r(1)} ${r(2)} ${P("malaria-child", "Malaria — children")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Severe malaria haemolysis / blackwater", "Parasites, fever " + P("malaria-adult", "Malaria")],
["Autoimmune haemolysis", "DAT positive, spherocytes " + LB.exp("STANDARD")],
["Hepatitis", "High ALT, conjugated bilirubin " + P("hepatitis-adult", "Hepatitis")],
["Rhabdomyolysis", "Dark urine, high CK, no anaemia " + LB.exp("STANDARD")],
["Thalassaemia, sickle cell", "Chronic anaemia, Hb electrophoresis " + P("thal-child", "Thalassaemia")],
["HUS/TTP", "Low platelets, schistocytes " + LB.exp("STANDARD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC, reticulocytes, smear (blister and bite cells, Heinz bodies on special stain), DAT (negative), bilirubin, LDH ${r(1)}.</li>
<li>Urine dipstick: blood positive without red cells = haemoglobinuria ${LB.exp("STANDARD")}. Creatinine, potassium.</li>
<li>G6PD assay: point-of-care/qualitative screen, confirm with quantitative assay; falsely normal during and just after haemolysis — repeat several weeks later ${r(1)}.</li>
<li>Test before primaquine (vivax), dapsone, rasburicase in high-risk groups; in neonatal jaundice; family members ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "G6PD and drug safety helper", html: `<div class="calc" data-calc="g6pdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop the trigger drug/food; treat the infection ${r(1)}.</li>
<li>Supportive: oral/IV fluids to maintain urine output, monitor Hb, urine colour, creatinine ${r(1)} ${LB.exp("FLUIDS STANDARD")}.</li>
<li>Transfuse only for severe or symptomatic anaemia ${r(1)} ${P("transfusion-adult", "Transfusion")}.</li>
<li>AKI: manage as AKI; dialysis if needed ${P("aki-adult", "AKI")}.</li>
<li>Neonates: phototherapy/exchange by bilirubin charts ${P("neojaundice-child", "Neonatal jaundice")}.</li>
<li>Give the family a written list of drugs/foods to avoid ${r(1)}.</li>
</ul>
<h3>Malaria in G6PD deficiency ${r(2)}</h3>
<ul><li>Vivax radical cure: ${dr("primaquine")} 0.75 mg/kg once weekly for 8 weeks with supervision, if deficient; 0.5 mg/kg × 7 days only if G6PD normal ${P("malaria-adult", "Malaria")}.</li><li>Falciparum: single 0.25 mg/kg primaquine acceptable without testing.</li></ul>
` },

{ id: "drugs", title: "Medicines to avoid or use with care", html: `
${tbl(["Drug / substance", "Note " + r(1)], [
[dr("primaquine"), "Main local trigger — test before 7-day course " + r(2)],
["Dapsone", "Leprosy MDT, PCP prophylaxis — test where possible " + r(3)],
["Sulfonamides (" + dr("cotrimoxazole") + ")", "Haemolysis risk"],
["Nitrofurantoin, nalidixic acid", "UTI drugs — choose alternatives"],
["Methylene blue", "Do not use for methaemoglobinaemia in G6PD deficiency"],
["Rasburicase", "Contraindicated"],
["Salicylates (high dose), phenazopyridine, naphthalene (mothballs), fava beans", "Avoid"]
])}
<p>${dr("paracetamol")} at normal doses is generally used for fever ${LB.exp("PARACETAMOL SAFETY STANDARD")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Neonates:</b> severe jaundice; avoid naphthalene-stored clothes ${r(1)} ${LB.exp("NAPHTHALENE CLOTHES STANDARD")}.</li>
<li><b>Female heterozygotes:</b> variable — may haemolyse ${r(1)}.</li>
<li><b>Pregnancy/breastfeeding:</b> no primaquine in pregnancy or when breastfeeding an infant under 6 months ${P("malaria-adult", "Malaria")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["G6PD test normal during acute haemolysis", "False normal possible — repeat in several weeks " + r(1)],
["Vivax malaria, no G6PD test available", "Risk–benefit decision; close supervision, stop for dark urine " + r(2)],
["Child with UTI and known G6PD deficiency", "Avoid nitrofurantoin/co-trimoxazole; choose cefalexin " + LB.exp("ALTERNATIVE STANDARD") + " " + P("uti-child", "UTI")],
["Methaemoglobinaemia from dapsone in G6PD deficiency", "Methylene blue contraindicated — specialist " + r(1) + " " + LB.exp("ALTERNATIVE — SPECIALIST")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Severe anaemia, haemoglobinuric AKI, neonatal kernicterus; rarely chronic haemolysis ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat Hb at 1–2 weeks; confirm diagnosis with quantitative assay after recovery ${r(1)} ${LB.exp("TIMING STANDARD")}.</li><li>Record in notes/card; test siblings and mother of affected boys ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dark urine + pallor after trigger", [F.s("FBC, retics, smear, DAT, urine, creatinine"), F.a, F.d("DAT negative, bite/blister cells?"), F.a, F.b([["Yes", F.s("Likely G6PD — stop trigger, fluids")], ["No", F.s("Other haemolysis")]]), F.a, F.d("Severe anaemia / AKI?"), F.a, F.e("Transfuse / AKI care; repeat G6PD test in weeks")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["7-day primaquine without G6PD test", "Severe haemolysis", "Test first; weekly regimen if deficient " + r(2)],
["Trusting a normal test during haemolysis", "Missed diagnosis", "Repeat weeks later " + r(1)],
["Methylene blue for methaemoglobinaemia", "Worse haemolysis", "Check G6PD " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Inheritance of G6PD deficiency?", "X-linked.")}
${qa("Intern/MO", "Smear finding?", "Bite and blister cells; Heinz bodies on supravital stain.")}
${qa("Registrar", "Why can the G6PD assay be normal during haemolysis?", "Old deficient cells are destroyed; reticulocytes have more enzyme.")}
${qa("Specialist", "Primaquine for vivax in G6PD deficiency (Bhutan)?", "0.75 mg/kg once weekly for 8 weeks, supervised.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Glucose-6-phosphate dehydrogenase (G6PD) deficiency. Nov 2026. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/glucose-6-phosphate-dehydrogenase-g6pd-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. IMNCI chart booklet, 3rd ed, Oct 2024 — malaria (primaquine and G6PD); Bhutan national malaria guideline as summarised on this app's malaria page.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines — leprosy (G6PD before MDT, if available).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck G6PD", "<span class='pass'>Read</span>", "Nov 2026"], ["Bhutan IMNCI malaria", "<span class='pass'>Read</span>", "Oct 2024"], ["Bhutan prevalence", "<span class='unv'>Not found</span>", "Marked"]], "qc")}` }
]
});
})();
