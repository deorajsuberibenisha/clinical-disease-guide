/* Wilson disease and iron overload (hereditary haemochromatosis; transfusional iron overload) — metabolic liver disease, children and adults.
   NEW page (batch N-33, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Wilson disease (May 2025: ~1 in 30,000; autosomal recessive, chromosome 13 (ATP7B);
   carriers ~1.1%; copper accumulates in liver from birth; low ceruloplasmin; cirrhosis; brain, kidneys, haemolytic anaemia; Kayser-Fleischer rings;
   symptoms usually age 5–35 (2–72); ~half present with hepatitis (acute, chronic active, fulminant), especially adolescents; ~40% neurological/
   psychiatric first (tremor, dystonia, dysarthria, dysphagia, chorea, drooling, incoordination); 5–10% KF rings, amenorrhoea/miscarriages, haematuria;
   suspect in < 40 with unexplained hepatic/neurological/psychiatric disorder, persistent raised transaminases, relative with WD, fulminant hepatitis;
   slit lamp, ceruloplasmin (normal 20–35 mg/dL; < 5 mg/dL highly suggestive; low + KF diagnostic), 24-h urine copper (normal ≤ 30 mcg/day; WD
   usually > 100), liver biopsy copper; screen siblings/parents/cousins incl. ATP7B; not before age 1; retest children < 6 in 5–10 y; lifelong
   penicillamine (with pyridoxine; toxicity; may worsen neuro) or trientine; zinc acetate for maintenance/intolerance — not taken at the same time as
   chelators; low-copper diet (liver, cashews, shellfish, mushrooms, cocoa); check water copper; maintenance dose after 1–5 y; adherence; transplant
   for fulminant failure; untreated fatal usually by 30; AASLD 2022). Hereditary hemochromatosis (Jan 2025: types 1–4; HFE C282Y; uncommon in
   African, rare in Asian ancestry; normal body iron 2.5 g F / 3.5 g M; symptoms when > 10–20 g; fatigue, RUQ pain, hepatomegaly, hypogonadism/ED,
   diabetes, hypothyroidism, arthropathy, cardiomyopathy, skin pigmentation; cirrhosis — 20–30% develop HCC; evaluate all chronic liver disease for
   iron; ferritin > 200 F / > 250 M; TSAT usually > 50%; TSAT < 45% NPV 97%; ferritin raised by inflammation, liver disease, cancer, obesity;
   gene test; ferritin > 1000 with raised AST/ALT and platelets < 200 → cirrhosis likely → liver biopsy/MRI; screen first-degree relatives;
   treat if symptomatic, ferritin > 1000 or TSAT > 45%; phlebotomy ~500 mL (~250 mg iron) weekly/fortnightly to ferritin 50–100; then maintenance;
   does not prevent HCC). No Bhutan STG section; NEML lists desferrioxamine/deferasirox (library entry). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "wilson-haemochromatosis",
title: "Wilson Disease and Iron Overload (Haemochromatosis)",
subtitle: "Unexplained liver disease, tremor or psychiatric change under 40 needs a ceruloplasmin and a slit-lamp; unexplained high ferritin needs a transferrin saturation",
age: "Child + adult", specs: ["gi", "medicine", "paeds", "neuro", "endo"],
keywords: ["Wilson disease", "Wilson's disease", "hepatolenticular degeneration", "copper", "ceruloplasmin", "Kayser-Fleischer ring", "24 hour urine copper", "penicillamine", "trientine", "zinc acetate", "haemochromatosis", "hemochromatosis", "iron overload", "HFE", "C282Y", "ferritin high", "transferrin saturation", "phlebotomy", "venesection", "bronze diabetes", "transfusional iron overload", "chelation"],
related: ["hepatitis-adult", "hepatitis-child", "cirrhosis-adult", "acute-liver-failure-adult", "autoimmune-hepatitis-adult", "tremor-adult", "parkinsons-adult", "psychosis-adult", "thal-child", "transfusion-adult", "cardiomyopathy-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Wilson — suspect</h4><p>Under 40 with unexplained hepatitis/raised ALT, acute liver failure, tremor, dystonia, slurred speech, drooling or psychiatric change; relative with Wilson ${r(1)}.</p></div>
<div><h4>Wilson — test</h4><p>Slit-lamp for KF rings, ceruloplasmin (low), 24-h urine copper (> 100 mcg/day) ${r(1)}.</p></div>
<div><h4>Iron — suspect</h4><p>High ferritin with liver disease, diabetes, hypogonadism, arthropathy, cardiomyopathy; or many transfusions (thalassaemia) ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Wilson: lifelong chelation (penicillamine/trientine) or zinc. Haemochromatosis: venesection to ferritin 50–100. Transfusional: chelation ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HFE haemochromatosis is rare in people of Asian ancestry ${r(2)}; in Bhutan, iron overload is more likely <b>transfusional</b> (thalassaemia) — see ${P("thal-child", "Thalassaemia")} and use ${dr("desferrioxamine")}. Ceruloplasmin and urine copper tests may need sending out; penicillamine/trientine supply may need special procurement ${LB.exp("BHUTAN TEST/DRUG AVAILABILITY")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["", "Wilson disease", "Hereditary haemochromatosis"], [
["Defect", "ATP7B (chr 13), autosomal recessive; copper not excreted in bile " + r(1), "HFE (C282Y) and others; too much iron absorbed (low hepcidin effect) " + r(2)],
["Frequency", "~1 in 30,000 " + r(1), "1 in 200 homozygous in N. Europeans; rare in Asians " + r(2)],
["Age", "Usually 5–35 " + r(1), "Later life; women after menopause " + r(2)],
["Organs", "Liver, brain, eye, kidney, red cells " + r(1), "Liver, pancreas, heart, gonads, joints, skin, thyroid " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Wilson: copper accumulates in the liver from birth → hepatitis → cirrhosis; overflow damages brain (basal ganglia), cornea (KF ring), kidneys, and causes haemolysis ${r(1)}. Haemochromatosis: iron-generated free radicals injure tissues; liver fibrosis, cirrhosis and HCC ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Penicillamine provocation test", "Useful in children; not usually done in adults (cut-offs uncertain) " + r(1)],
["Liver biopsy in haemochromatosis", "If ferritin > 1000 to stage fibrosis; MRI/MR elastography increasingly used instead " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Wilson " + r(1), "Haemochromatosis " + r(2)], [
["~Half: hepatitis — acute, chronic, or fulminant (often with haemolysis)", "Fatigue, RUQ pain, hepatomegaly; raised ALT"],
["~40%: tremor, dystonia, dysarthria, dysphagia, chorea, drooling, incoordination; psychiatric/cognitive change", "Erectile dysfunction, hypogonadism"],
["5–10%: KF rings, amenorrhoea/miscarriage, haematuria", "Diabetes ('bronze diabetes'), hypothyroidism, arthropathy, cardiomyopathy, skin pigmentation"]
])}
<h3>The typical patient</h3>
<p>A 17-year-old boy has jaundice, ALT 300 U/L, Coombs-negative haemolysis and a new hand tremor; hepatitis A, B, E negative. → Slit-lamp for KF rings, ceruloplasmin and 24-h urine copper; urgent hepatology — fulminant Wilson may need transplant ${r(1)} ${P("acute-liver-failure-adult", "Acute liver failure")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Finding", "Consider"], [
["Low ceruloplasmin without Wilson", "Carriers, viral/alcohol/drug liver disease, early infancy " + r(1)],
["KF-like rings", "Rarely biliary atresia, primary biliary cholangitis (ceruloplasmin normal) " + r(1)],
["High ferritin, normal TSAT", "Inflammation, fatty liver, alcohol, cancer, obesity, Still disease, HLH " + r(2)],
["Young tremor/dystonia", "Wilson must be excluded " + r(1) + " " + P("tremor-adult", "Tremor")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Wilson:</b> slit-lamp; serum ceruloplasmin (normal 20–35 mg/dL; < 5 mg/dL highly suggestive); 24-h urine copper (normal ≤ 30 mcg/day; Wilson usually > 100); LFTs; liver biopsy copper if unclear; ATP7B genetics ${r(1)}.</li>
<li><b>Iron:</b> ferritin (> 200 F / > 250 M), fasting iron, transferrin saturation (usually > 50%; < 45% makes overload unlikely, NPV 97%); HFE genotype; ferritin > 1000 with raised AST/ALT and platelets < 200 → likely cirrhosis — biopsy or MRI ${r(2)}.</li>
<li>Screen: siblings/parents/cousins of Wilson patients (not before age 1; retest under-6s in 5–10 years); first-degree relatives of haemochromatosis ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Copper and iron test interpreter", html: `<div class="calc" data-calc="cuiron"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Wilson disease ${r(1)}</h3>
<ul>
<li>Lifelong treatment even without symptoms: penicillamine (with ${dr("pyridoxine")}) or trientine; zinc (${dr("zinc")} acetate per Merck) for maintenance, intolerance or neurological non-response — <b>never at the same time of day as a chelator</b>.</li>
<li>Penicillamine toxicity: fever, rash, neutropenia, thrombocytopenia, proteinuria; can worsen neurological symptoms; cross-reacts with penicillin allergy.</li>
<li>Low-copper diet (avoid liver, cashews, shellfish, mushrooms, cocoa); check drinking-water copper; no copper supplements.</li>
<li>Fulminant failure or refractory severe liver disease → liver transplantation.</li>
</ul>
<h3>Iron overload ${r(2)}</h3>
<ul>
<li>Hereditary: treat if symptomatic, ferritin > 1000 or TSAT > 45%: venesection ~500 mL (~250 mg iron) weekly/fortnightly until ferritin 50–100, then maintenance.</li>
<li>Transfusional (thalassaemia): chelation with ${dr("desferrioxamine")} or deferasirox ${P("thal-child", "Thalassaemia")}.</li>
<li>HCC surveillance if cirrhotic ${P("cirrhosis-adult", "Cirrhosis")} ${LB.exp("HCC SURVEILLANCE INTERVAL")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
["Penicillamine", "Chelator; give pyridoxine; monitor FBC and urine protein " + r(1) + " " + LB.exp("MONITORING INTERVAL")],
["Trientine", "Chelator alternative " + r(1)],
[dr("zinc"), "Blocks copper absorption; separate from chelator " + r(1)],
[dr("desferrioxamine"), "Transfusional iron overload " + P("thal-child", "Thalassaemia")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> Wilson hepatitis in adolescents; screen siblings from age 1 ${r(1)} ${P("hepatitis-child", "Hepatitis — children")}.</li>
<li><b>Pregnancy (Wilson):</b> continue treatment ${LB.exp("PREGNANCY DOSE ADJUSTMENT")}; untreated Wilson causes miscarriage ${r(1)}.</li>
<li><b>Women before menopause:</b> haemochromatosis rarely clinical (menstrual loss) ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Teenager with acute liver failure + haemolysis", "Think fulminant Wilson — transplant centre " + r(1)],
["Ferritin 900, TSAT 30%, fatty liver", "Not haemochromatosis pattern; treat the cause " + r(2)],
["Wilson patient stops medicines", "Untreated Wilson is fatal; counsel; adherence is often poor " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Wilson: cirrhosis, liver failure, permanent neurological damage; good prognosis if treated before advanced disease; untreated fatal usually by 30 ${r(1)}. Haemochromatosis: cirrhosis (20–30% of cirrhotics develop HCC), diabetes, cardiomyopathy, arthropathy; venesection delays fibrosis and prolongs survival ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Wilson: urine copper and free copper guide dosing; lower maintenance dose after 1–5 years; specialist liver follow-up ${r(1)}. Haemochromatosis: keep ferritin 50–100; yearly review if untreated asymptomatic ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Unexplained liver disease", [F.b([["Age < 40 or neuro/psych signs", F.s("Ceruloplasmin + slit-lamp + 24-h urine copper")], ["High ferritin", F.s("TSAT → HFE / transfusion history")]]), F.a, F.e("Chelation / zinc  ·  venesection / chelation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Normal ceruloplasmin = no Wilson", "Can be normal in Wilson", "Add slit-lamp and urine copper " + r(1)],
["Zinc and chelator taken together", "Both inactivated", "Separate doses " + r(1)],
["High ferritin = haemochromatosis", "Usually inflammation/fatty liver", "Check TSAT " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Eye sign of Wilson disease?", "Kayser-Fleischer ring (copper in Descemet membrane).")}
${qa("Intern/MO", "Treatment of hereditary haemochromatosis?", "Venesection to ferritin 50–100.")}
${qa("Registrar", "24-h urine copper in Wilson?", "Usually > 100 mcg/day (normal ≤ 30).")}
${qa("Specialist", "Transferrin saturation that makes iron overload unlikely?", "< 45% (NPV 97%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Wilson disease. May 2025. <a href="https://www.merckmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/wilson-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Hereditary hemochromatosis. Jan 2025. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/iron-overload/hereditary-hemochromatosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck Wilson + HH", "<span class='pass'>Read</span>", "2025"], ["Bhutan STG", "<span class='unv'>No section</span>", "Availability marked"]], "qc")}` }
]
});
})();
