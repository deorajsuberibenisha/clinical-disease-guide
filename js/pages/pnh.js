/* Paroxysmal nocturnal haemoglobinuria (PNH) — NEW (batch N-222, 22 Dec 2026). Related: haemolytic-anaemia, pancytopenia-aplastic, myelodysplastic-syndromes, budd-chiari-syndrome, cerebral-venous-thrombosis, mesenteric-ischaemia, vte-adult, anaemia-adult, meningitis-adult, peripheral-blood-film. Sources (search summaries): PNH sources (MSD/Merck Manual professional PNH; PMC12468474 review; Bologna immuno-PNH review; PMC6893893; PMC9291300): flow cytometry gold standard detecting GPI-deficient granulocytes, monocytes and RBCs; FLAER assays improve sensitivity and detect small clones; diagnosis needs deficiency of ≥ 2 GPI proteins (CD55, CD59) in 2 lineages; thrombosis from complement activation, unusual sites (portal, cerebral venous sinus), may occur on eculizumab; C5 inhibitors eculizumab, ravulizumab (longer half-life, less frequent infusions); iptacopan oral factor B inhibitor; treatment reserved for symptomatic anaemia/transfusion/thrombosis, small clones &lt; 30% asymptomatic usually untreated; meningococcal vaccination for all on eculizumab (life-threatening neisserial infection). PIGA, features, testing indications, proximal inhibitors, HSCT, pregnancy recalled, marked. Calculator: pnhcalc. */
registerPage({
id: "pnh",
title: "Paroxysmal nocturnal haemoglobinuria (PNH)",
subtitle: "PNH is a rare acquired clonal haematopoietic stem cell disorder. A somatic PIGA mutation causes deficiency of GPI-anchored proteins, including the complement regulators CD55 and CD59, so red cells undergo complement-mediated intravascular haemolysis. It is closely linked to aplastic anaemia (small PNH clones are common there) and occasionally MDS. Features: Haemolytic anaemia: fatigue, dark morning urine (haemoglobinuria, though only in a minority), raised LDH (often very high), low haptoglobin, reticulocytosis, negative DAT, haemosiderinuria and iron deficiency; Thrombosis: the leading cause of death, often at unusual sites (hepatic veins/Budd–Chiari, portal and mesenteric veins, cerebral venous sinuses, dermal), sometimes despite anticoagulation; Smooth muscle dystonia from nitric oxide scavenging: abdominal pain, dysphagia, erectile dysfunction; Bone marrow failure (cytopenias). CKD; Diagnosis: high-sensitivity flow cytometry of granulocytes and monocytes (FLAER plus CD24/CD14) and red cells (CD59), showing GPI deficiency in ≥ 2 lineages. Test for PNH in: Coombs-negative intravascular haemolysis, unusual-site thrombosis, aplastic anaemia or MDS, unexplained cytopenias with haemolysis. Treatment for symptomatic haemolysis, transfusion dependence or thrombosis (usually clone > 10–30%): C5 inhibitors: eculizumab every 2 weeks, or ravulizumab every 8 weeks; Proximal inhibitors for extravascular haemolysis or as an alternative: iptacopan (oral factor B), pegcetacoplan (C3), danicopan (add-on factor D); Complement inhibition carries a 1000–2000-fold risk of meningococcal infection: give MenACWY and MenB vaccines ≥ 2 weeks before (or antibiotic cover), often continuous penicillin prophylaxis, plus a patient alert card and urgent care for fever; Also: anticoagulation for thrombosis, folate and iron, transfusion. Allogeneic HSCT for marrow failure or refractory disease. Pregnancy is high risk and needs complement inhibition and LMWH.",
age: "Adults (young adults commonly)", specs: ["medicine","onc"],
keywords: ["paroxysmal nocturnal haemoglobinuria","PNH","haemoglobinuria","complement-mediated haemolysis","CD55 CD59","FLAER flow cytometry","Budd-Chiari PNH","eculizumab","ravulizumab","iptacopan","meningococcal vaccine complement","Coombs negative haemolysis"],
related: ["haemolytic-anaemia","pancytopenia-aplastic","myelodysplastic-syndromes","budd-chiari-syndrome","cerebral-venous-thrombosis","mesenteric-ischaemia","vte-adult","anaemia-adult","meningitis-adult","peripheral-blood-film"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Coombs-negative intravascular haemolysis ± unusual-site thrombosis ± marrow failure → flow cytometry (FLAER); C5 inhibitors (eculizumab, ravulizumab) or oral iptacopan; meningococcal vaccination is mandatory.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Haemolysis</h4><p>LDH high, DAT −.</p></div>
<div><h4>Thrombosis</h4><p>Unusual sites.</p></div>
<div><h4>Marrow</h4><p>Aplastic link.</p></div>
<div><h4>Test</h4><p>Flow cytometry.</p></div>
<div><h4>Treat</h4><p>Complement inhibitor.</p></div>
<div><h4>Vaccinate</h4><p>MenACWY + MenB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PNH flow cytometry and complement inhibitors are not available in Bhutan — refer suspected cases (unexplained haemolysis with thrombosis or cytopenias) abroad; supportive care with transfusion, folate, iron and anticoagulation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Complement inhibition transformed PNH survival ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PIGA mutation → no GPI anchors → no CD55/CD59 → complement lysis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Clone size thresholds for treatment.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Anaemia, dark urine, abdominal pain, dysphagia, thrombosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AIHA, TTP/HUS, G6PD deficiency, MAHA, aplastic anaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, retics, LDH, bilirubin, haptoglobin, DAT, urine haemosiderin.</li><li>Flow cytometry; marrow if cytopenic.</li></ul>
` },

{ id: "staging", title: "PNH tool", html: `
<p>Enter results: the tool suggests testing and treatment.</p>
<div class="calc" data-calc="pnhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Complement inhibitor if indicated.${r(1,3)}</li><li>Vaccination/prophylaxis.</li><li>Anticoagulate thrombosis; supportive care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")}; ${dr("enoxaparin")}; ${dr("folic_acid")}; eculizumab, ravulizumab, iptacopan (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high thrombosis risk.</li><li>Aplastic anaemia: monitor clone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever on eculizumab", "Emergency — meningococcal sepsis, IV antibiotics"],["Budd–Chiari in young adult", "Test for PNH"],["Breakthrough haemolysis", "Check timing, infection; specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Thrombosis, CKD, pulmonary hypertension, marrow failure, MDS/AML.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haematology; LDH, clone size monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("DAT-negative haemolysis", [F.s("LDH, haptoglobin, film"), F.a, F.d("Thrombosis/cytopenia/unexplained?"), F.b([["Yes", F.e("PNH flow cytometry")], ["No", F.e("Other haemolysis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ham test today", "Obsolete", "Flow cytometry"],["Complement inhibitor without vaccines", "Fatal meningococcal sepsis", "Vaccinate"],["Missing PNH in unusual thrombosis", "Recurrence", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Missing proteins?", "CD55 and CD59.")}
${qa("Intern/MO", "Diagnostic test?", "Flow cytometry (FLAER).")}
${qa("Specialist", "Key infection risk on C5 inhibitors?", "Neisseria meningitidis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual. Paroxysmal nocturnal hemoglobinuria (via search summary). <a href="https://www.msdmanuals.com/professional/hematology-and-oncology/anemias-caused-by-hemolysis/paroxysmal-nocturnal-hemoglobinuria-pnh" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">PNH review (PMC12468474) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12468474" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">PNH review (PMC9291300) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9291300" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, thrombosis, C5/factor B inhibitors, vaccination", "<span class='warn'>Search summary</span>", "MSD/reviews"],["PIGA, testing indications, proximal inhibitors, HSCT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pnhcalc"]], "qc")}
` }
]
});
