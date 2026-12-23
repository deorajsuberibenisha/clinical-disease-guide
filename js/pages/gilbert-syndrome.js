/* Gilbert syndrome — NEW (batch N-205, 22 Dec 2026). Related: abnormal-lfts, jaundice-adult-approach, haemolytic-anaemia, neojaundice-child, hepatitis-adult, g6pd-deficiency, hiv-adult, colorectal-cancer-adult, cholestasis-pregnancy, fatty-acid-oxidation-disorders. Sources (search summaries): StatPearls Gilbert syndrome (article 22249; NCBI NBK482483 mirror; PubMed 29262099): suspected on routine tests with raised unconjugated bilirubin; exclude liver disease and haemolysis with follow-up ≥ 6 months; genetic testing statements inconsistent between versions (A(TA)7TAA definitive vs should not be used definitively); biopsy not required, normal histology; UGT1A1 activity 10–30%, bilirubin &lt; 5 mg/dL; benign course, observation only; fasting, illness, menstruation, dehydration triggers; fasting test rarely required; irinotecan toxicity (SN-38 diarrhoea, myelosuppression); atazanavir/indinavir inhibit UGT1A1; glucuronidated drug susceptibility. MedlinePlus Genetics: UGT1A1*28 promoter, autosomal recessive, incomplete penetrance. BMJ Best Practice references; epocrates. Prevalence 5–10%, practical bilirubin threshold, Crigler–Najjar differentiation, neonatal jaundice interplay with G6PD, cardiovascular protection association recalled, marked. Calculator: gilbertcalc. */
registerPage({
id: "gilbert-syndrome",
title: "Gilbert syndrome",
subtitle: "Gilbert syndrome is a common, benign, inherited cause of mild unconjugated hyperbilirubinaemia, affecting about 5–10% of people. It is caused by reduced UGT1A1 glucuronidation activity (10–30% of normal), most often from homozygous UGT1A1*28 promoter TA-repeat variants. It presents in adolescence or adulthood as intermittent mild jaundice, triggered by fasting, intercurrent illness, dehydration, exertion or menstruation, or found incidentally on blood tests. Total bilirubin is usually < 85 µmol/L (5 mg/dL), mostly unconjugated, with normal liver enzymes, normal full blood count and no haemolysis. Diagnose after excluding haemolysis and liver disease, ideally with repeat tests over time. Genetic testing and fasting tests are rarely needed, and biopsy is unnecessary. No treatment is required: reassure, and explain that it is not liver disease. Clinically important points: increased toxicity from irinotecan (SN-38 accumulation causing diarrhoea and neutropenia), and jaundice with atazanavir or indinavir. Other glucuronidated drugs may need care. Crigler–Najjar syndrome is the severe differential.",
age: "Adolescents and adults", specs: ["gi","medicine"],
keywords: ["Gilbert syndrome","unconjugated hyperbilirubinaemia","UGT1A1*28","benign jaundice","fasting jaundice","isolated raised bilirubin","irinotecan toxicity","atazanavir jaundice","Crigler-Najjar","bilirubin conjugation","haemolysis exclusion","abnormal LFTs"],
related: ["abnormal-lfts","jaundice-adult-approach","haemolytic-anaemia","neojaundice-child","hepatitis-adult","g6pd-deficiency","hiv-adult","colorectal-cancer-adult","cholestasis-pregnancy","fatty-acid-oxidation-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Raised unconjugated bilirubin with normal LFTs; exclude haemolysis and liver disease;${r(1)} UGT1A1 activity 10–30%, bilirubin usually &lt; 5 mg/dL; benign — observation only;${r(1,2)} caution irinotecan, atazanavir.${r(1)}</p>
<div class="glance">
<div><h4>Common</h4><p>5–10%.</p></div>
<div><h4>Labs</h4><p>↑ Unconjugated.</p></div>
<div><h4>Normal</h4><p>ALT, ALP, FBC.</p></div>
<div><h4>Trigger</h4><p>Fasting, illness.</p></div>
<div><h4>Treat</h4><p>Reassure.</p></div>
<div><h4>Drugs</h4><p>Irinotecan.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Mild yellow eyes during fasting, illness or after heavy work in an otherwise well young adult with normal liver enzymes is usually Gilbert syndrome; avoid repeated unnecessary tests and traditional remedies for "jaundice" ${LB.loc()}. Check hepatitis B status if enzymes are abnormal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most often noticed in teenage years when hormonal changes reduce conjugation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Extra TA repeat in UGT1A1 promoter reduces transcription; autosomal recessive with incomplete penetrance.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of genetic testing.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Intermittent scleral icterus; fatigue or abdominal discomfort sometimes reported (not caused by bilirubin).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haemolysis (G6PD, spherocytosis), Crigler–Najjar, ineffective erythropoiesis, drug effects, early liver disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Split bilirubin (unconjugated &gt; 70–80%), ALT, ALP, GGT, albumin.</li><li>FBC, reticulocytes, LDH, haptoglobin, blood film.</li><li>Repeat after 3–6 months; genetics rarely.${r(1)}</li></ul>
` },

{ id: "staging", title: "Gilbert tool", html: `
<p>Enter results: the tool assesses whether Gilbert is likely.</p>
<div class="calc" data-calc="gilbertcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; no treatment, no follow-up needed once confirmed.${r(1)}</li><li>Avoid prolonged fasting/dehydration if jaundice is bothersome.</li><li>Alert oncology before irinotecan; HIV teams re atazanavir.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No treatment; note interactions with irinotecan, atazanavir (plain text) and ${dr("paracetamol")} (normal doses safe).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates with Gilbert + G6PD: more severe neonatal jaundice.</li><li>Cancer patients: UGT1A1 genotype before irinotecan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilirubin 45, ALT normal, Hb normal", "Gilbert likely — reassure"],["Bilirubin 60, low Hb, high reticulocytes", "Haemolysis — investigate"],["Raised conjugated fraction", "Not Gilbert — liver work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>None from Gilbert itself; drug toxicity; possible increased gallstone risk with haemolysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None once confirmed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Isolated raised bilirubin", [F.s("Split bilirubin, LFT, FBC, reticulocytes"), F.a, F.d("Unconjugated, normal others?"), F.b([["Yes", F.e("Gilbert — reassure")], ["No", F.e("Haemolysis / liver work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling liver disease", "Anxiety, insurance issues", "Explain benign"],["Not excluding haemolysis", "Missed disease", "FBC, retics"],["Ignoring irinotecan risk", "Severe toxicity", "Flag in records"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Enzyme affected?", "UGT1A1.")}
${qa("Intern/MO", "Typical trigger?", "Fasting or illness.")}
${qa("Specialist", "Chemotherapy drug with toxicity?", "Irinotecan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Gilbert syndrome (via search summary). <a href="https://www.statpearls.com/point-of-care/22249" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">MedlinePlus Genetics. Gilbert syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/gilbert-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, UGT1A1, benign, triggers, drug toxicity", "<span class='warn'>Search summary</span>", "StatPearls/MedlinePlus"],["Prevalence, thresholds", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gilbertcalc"]], "qc")}
` }
]
});
