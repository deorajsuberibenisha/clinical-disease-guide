/* Microcytic anaemia (low MCV): approach — NEW (batch N-244, 22 Dec 2026). Related: anaemia-adult, iron-studies-interpretation, beta-thalassaemia, haemoglobin-electrophoresis, lead-poisoning, anaemia-of-ckd, coeliac-malabsorption, ugib-adult, colorectal-cancer-adult, anaemia-preg. Sources: Bosniak search query did not cover anaemia — content recalled from BSG 2021 iron deficiency anaemia guideline (ferritin thresholds, bidirectional endoscopy, coeliac serology), WHO 2020 ferritin guideline (&lt; 15, &lt; 70 with inflammation in some guidance), alternate-day iron trials (Stoffel, Lancet Haematol 2017/2020), Mentzer index and haemoglobinopathy screening references, marked. Calculator: mcvlowcalc. */
registerPage({
id: "microcytic-anaemia-approach",
title: "Microcytic anaemia (low MCV): approach",
subtitle: "Microcytic anaemia means MCV under 80 fL. Main causes: Iron deficiency: the commonest worldwide. Low ferritin, high RDW, low transferrin saturation; Thalassaemia trait: very common in South Asia. Normal or high red cell count, MCV very low for the degree of anaemia, normal ferritin, low RDW; Anaemia of chronic disease (MCV usually normal or mildly low; ferritin normal or high, low TSAT); Sideroblastic anaemia (alcohol, lead, isoniazid, congenital); Lead poisoning (basophilic stippling); Ferritin: Under 15 µg/L confirms iron deficiency; under 30 is likely iron deficiency; Ferritin is an acute-phase reactant. With inflammation, CKD or liver disease, iron deficiency is possible up to ferritin 100 (TSAT under 20%); Mentzer index (MCV ÷ RBC count in millions/µL): under 13 suggests thalassaemia trait; over 13 suggests iron deficiency. A screening aid only: confirm with haemoglobin electrophoresis or HPLC (HbA2 over 3.5% means beta-thalassaemia trait; alpha trait has normal HbA2 and needs DNA testing). Iron deficiency can lower HbA2, so replete iron before interpreting. Find the cause of iron deficiency: Women: menstrual loss, pregnancy, diet; Men and postmenopausal women: GI blood loss until proven otherwise (BSG 2021: bidirectional endoscopy, coeliac serology); Hookworm (South Asia), NSAIDs, malabsorption, blood donation; Treatment: Oral iron (ferrous sulfate 200 mg once daily or on alternate days: better absorption, fewer side effects). Expect a Hb rise of 10–20 g/L within 2–4 weeks. Continue for 3 months after Hb normalises; IV iron for intolerance, malabsorption, late pregnancy, CKD or HF; Do not give iron for thalassaemia trait. Offer genetic counselling (partner testing);",
age: "Adults", specs: ["medicine","gi","obg"],
keywords: ["microcytic anaemia","low MCV","iron deficiency ferritin 15 30","thalassaemia trait vs iron deficiency","Mentzer index 13","haemoglobin electrophoresis HbA2","anaemia of chronic disease ferritin 100","iron deficiency men GI investigation","alternate day oral iron","IV iron indications","hookworm anaemia","lead poisoning basophilic stippling"],
related: ["anaemia-adult","iron-studies-interpretation","beta-thalassaemia","haemoglobin-electrophoresis","lead-poisoning","anaemia-of-ckd","coeliac-malabsorption","ugib-adult","colorectal-cancer-adult","anaemia-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MCV &lt; 80: ferritin first — low (&lt; 15–30) = iron deficiency (find the cause: menstrual, GI loss, hookworm; men and postmenopausal women need endoscopy); normal ferritin with very low MCV and high RBC (Mentzer &lt; 13) = thalassaemia trait — electrophoresis, no iron; ferritin can be falsely normal with inflammation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Ferritin.</p></div>
<div><h4>&lt; 30</h4><p>Iron deficient.</p></div>
<div><h4>Mentzer &lt; 13</h4><p>Thal trait.</p></div>
<div><h4>Confirm</h4><p>HbA2.</p></div>
<div><h4>Men/postmenopause</h4><p>Endoscopy.</p></div>
<div><h4>Oral iron</h4><p>Alternate days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Iron deficiency (diet, hookworm, menstrual loss) and thalassaemia/HbE trait both occur in Bhutan; HPLC is available at JDWNRH — deworm with albendazole where hookworm is likely and avoid iron in confirmed trait without deficiency ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguishing iron deficiency from thalassaemia trait avoids harm ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced haem (iron) or globin chain synthesis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ferritin cut-off for iron deficiency (15 vs 30 vs 45).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, pallor, pica, koilonychia; family history of thalassaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Iron deficiency, thalassaemia trait, chronic disease, sideroblastic, lead.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, film, ferritin, TSAT, CRP.</li><li>HPLC/electrophoresis, coeliac serology, endoscopy, stool for ova.</li></ul>
` },

{ id: "staging", title: "Low MCV tool", html: `
<p>Enter FBC and ferritin: the tool calculates Mentzer index and suggests the cause.</p>
<div class="calc" data-calc="mcvlowcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Iron replacement and cause.${r(1,3)}</li><li>Counselling for trait.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ferrous")}; ${dr("iron_sucrose")}; ${dr("albendazole")}; ${dr("folic_acid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: screen for haemoglobinopathy, treat iron deficiency.</li><li>CKD/HF: IV iron.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man 62, Hb 98, ferritin 6", "Bidirectional endoscopy, coeliac serology"],["MCV 62, Hb 118, RBC 6.1, ferritin 80", "Thal trait — HPLC, no iron"],["Ferritin 60, CRP 80, TSAT 10%", "Possible iron deficiency with inflammation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, missed GI cancer, iron overload if trait treated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb at 2–4 weeks; ferritin after course.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MCV < 80", [F.s("Ferritin, CRP"), F.a, F.d("Ferritin < 30?"), F.b([["Yes", F.e("Iron deficiency: treat, find cause")], ["No", F.e("Mentzer, HPLC; chronic disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Iron for thal trait", "Overload", "Check ferritin first"],["No endoscopy in men", "Missed cancer", "BSG pathway"],["Stopping iron when Hb normal", "Relapse", "3 more months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Iron deficiency.")}
${qa("Intern/MO", "Mentzer &lt; 13 suggests?", "Thalassaemia trait.")}
${qa("Specialist", "HbA2 &gt; 3.5%?", "Beta-thalassaemia trait.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Snook J, et al. BSG guidelines for iron deficiency anaemia (Gut 2021) (recalled, not searched). <a href="https://gut.bmj.com/content/70/11/2030" target="_blank" rel="noopener">Gut</a></li>
<li id="ref-2">WHO 2020. Guideline on use of ferritin concentrations (recalled). <a href="https://www.who.int/publications/i/item/9789240000124" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Stoffel NU, et al. Alternate-day iron dosing (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29032957/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Ferritin thresholds, Mentzer, investigation, iron", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "mcvlowcalc"]], "qc")}
` }
]
});
