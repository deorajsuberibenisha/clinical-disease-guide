/* Sideroblastic anaemia — NEW (batch N-405, 22 Dec 2026). Related: microcytic-anaemia-approach, myelodysplastic-syndromes, iron-studies-interpretation, wilson-haemochromatosis, isoniazid-poisoning, alcohol-adult, anaemia-adult, beta-thalassaemia, zinc-deficiency, lead-poisoning. Sources (search summaries): J Blood Med 2020 (JBM.S232644 — genetics, epidemiology, overview); PMC9498732 (acquired causes and pathophysiology — copper, zinc, isoniazid, chloramphenicol, linezolid, alcohol, reversible); PubMed 18637800 (inherited forms, ALAS2, SLC25A38); PubMed 30855871; StatPearls NBK538287 (marrow diagnosis, iron stores); Patient.info. MCV patterns, film, iron overload, pyridoxine trial dose/response, copper deficiency features, chelation and MDS treatments recalled, marked. Calculator: sidcalc. */
registerPage({
id: "sideroblastic-anaemia",
title: "Sideroblastic anaemia",
subtitle: "Reviews (via search summary): defined by ring sideroblasts in the bone marrow with increased iron stores; congenital — X-linked ALAS2 (commonest, first step of haem synthesis), SLC25A38 next, mitochondrial and syndromic forms (e.g. Wolfram); acquired — clonal (myelodysplastic syndrome with ring sideroblasts, commonest) and reversible secondary causes: copper deficiency (or zinc excess), drugs (isoniazid, chloramphenicol, linezolid), excess alcohol, vitamin B6 deficiency; exclude reversible causes first; congenital forms supportive care, HSCT in selected non-syndromic cases. Recalled: microcytic (congenital, ALAS2) or macrocytic/normocytic (acquired MDS, alcohol) anaemia with dimorphic film, Pappenheimer bodies, high ferritin and transferrin saturation; iron overload is the main long-term risk; pyridoxine 50–200 mg/day trial — about half of ALAS2 cases respond; isoniazid-related — give pyridoxine; copper deficiency causes neutropenia and myeloneuropathy (after bariatric surgery, zinc supplements); iron chelation (desferrioxamine/deferasirox) or venesection if not transfusion-dependent; transfusions; MDS-RS — luspatercept, ESAs.",
age: "Congenital: males in childhood/young adulthood; acquired: older adults", specs: ["medicine","paeds"],
keywords: ["sideroblastic anaemia","ring sideroblasts","alas2","x linked sideroblastic anaemia","pyridoxine responsive anaemia","microcytic anaemia high ferritin","isoniazid anaemia","copper deficiency anaemia","mds ring sideroblasts"],
related: ["microcytic-anaemia-approach","myelodysplastic-syndromes","iron-studies-interpretation","wilson-haemochromatosis","isoniazid-poisoning","alcohol-adult","anaemia-adult","beta-thalassaemia","zinc-deficiency","lead-poisoning"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anaemia that looks like iron deficiency (small red cells) but with high ferritin and transferrin saturation, or a dimorphic blood film, suggests sideroblastic anaemia; bone marrow iron stain shows ring sideroblasts; first look for reversible causes — alcohol, isoniazid without pyridoxine, linezolid, chloramphenicol, copper deficiency/zinc excess — then consider inherited forms (try pyridoxine) or myelodysplasia in older adults, and prevent iron overload; never give iron.${r(1,2)}</p>
<div class="glance">
<div><h4>Film</h4><p>Dimorphic.</p></div>
<div><h4>Iron</h4><p>High ferritin.</p></div>
<div><h4>Marrow</h4><p>Ring sideroblasts.</p></div>
<div><h4>Reversible</h4><p>Alcohol, INH, Cu.</p></div>
<div><h4>Try</h4><p>Pyridoxine.</p></div>
<div><h4>Avoid</h4><p>Iron.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, TB treatment with isoniazid is common — ensure ${dr("pyridoxine")} is co-prescribed; microcytic anaemia not responding to iron needs ferritin and haemoglobin electrophoresis (thalassaemia) before referral for bone marrow at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Acquired forms (MDS, alcohol) are much more common than inherited ones (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective haem synthesis or mitochondrial iron use causes iron to accumulate in erythroblast mitochondria around the nucleus (ring sideroblasts), with ineffective erythropoiesis and systemic iron loading.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reported pyridoxine response rates in congenital forms vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fatigue, pallor, breathlessness.</li><li>Iron overload: hepatomegaly, diabetes, heart failure, skin pigmentation.</li><li>Copper deficiency: neuropathy, gait ataxia, neutropenia.</li><li>Syndromic: diabetes, deafness, optic atrophy (Wolfram), exocrine pancreas failure (Pearson).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Iron deficiency", "Low ferritin"],["Thalassaemia trait", "High RBC count, HbA2 raised"],["Anaemia of chronic disease", "Low transferrin saturation"],["Lead poisoning", "Basophilic stippling, high lead"],["MDS without ring sideroblasts", "Marrow findings"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, MCV, film (dimorphic, Pappenheimer bodies), ferritin, transferrin saturation.</li><li>Bone marrow with Perls stain (ring sideroblasts ≥ 15% of erythroblasts, or ≥ 5% with SF3B1).</li><li>Copper, zinc, B6, lead; drug and alcohol history; genetics (ALAS2, SLC25A38).</li></ul>
` },

{ id: "staging", title: "Sideroblastic tool", html: `
<p>Enter labs and findings: the tool suggests causes and steps.</p>
<div class="calc" data-calc="sidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove reversible causes: stop alcohol or offending drug; replace copper; ${dr("pyridoxine")} with isoniazid.${r(1,2)}</li><li>Congenital: pyridoxine trial (50–200 mg/day for 3 months), folate (${dr("folic_acid")}).</li><li>Transfusion as needed; iron chelation (${dr("desferrioxamine")}) or venesection.</li><li>MDS-RS: haematology (ESA, luspatercept); HSCT in selected congenital cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Never give iron supplements; monitor ferritin and liver/cardiac iron.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Female carriers of ALAS2: may develop anaemia later in life.</li><li>Post-bariatric surgery: copper deficiency.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Microcytic anaemia, ferritin 900", "Sideroblastic anaemia work-up"],["Anaemia + neuropathy on zinc supplements", "Copper deficiency"],["TB patient anaemic on INH", "Pyridoxine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iron overload (heart, liver, endocrine), transfusion dependence, AML progression in MDS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FBC, ferritin, organ iron assessment; haematology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anaemia with high ferritin", [F.s("Film, drugs, alcohol, copper"), F.a, F.d("Reversible cause?"), F.b([["Yes", F.e("Remove/replace")], ["No", F.e("Marrow: ring sideroblasts → congenital vs MDS")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron for microcytosis without ferritin", "Iron overload", "Check iron studies"],["Missing INH cause", "Ongoing anaemia", "Pyridoxine"],["Ignoring copper", "Neurological damage", "Check copper/zinc"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Defining marrow cell?", "Ring sideroblast.")}
${qa("Intern/MO", "Commonest congenital gene?", "ALAS2.")}
${qa("Specialist", "Drugs causing it?", "Isoniazid, chloramphenicol, linezolid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Causes and pathophysiology of acquired sideroblastic anaemia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9498732/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls. Sideroblastic anemia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK538287/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, congenital/acquired causes, diagnosis", "<span class='warn'>Search summary</span>", "Reviews/StatPearls"],["MCV, pyridoxine dose, iron overload care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sidcalc"]], "qc")}
` }
]
});
