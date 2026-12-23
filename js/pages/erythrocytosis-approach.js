/* Erythrocytosis (raised haemoglobin/haematocrit): approach — NEW (batch N-234, 22 Dec 2026). Related: mpn-polycythaemia, altitude-adult, osa-adult, copd-adult, male-hypogonadism, tobacco-dependence, achd-adult, renal-cell-carcinoma, fbc-interpretation, splenomegaly-approach. Sources (search summaries): McMullin MF, et al. A guideline for the diagnosis and management of polycythaemia vera (BSH 2018; Br J Haematol; PubMed 30426472; Cardiff ORCA/Oxford ORA copies; b-s-h.org.uk): persistently raised venous Hct (males &gt; 0.52; females &gt; 0.48) should be investigated; diagnostic pathway for erythrocytosis, PV risk stratification, management of secondary erythrocytosis; McMullin MF, et al. Management of specific situations in PV and secondary erythrocytosis (BSH, Br J Haematol 2019;184:161); secondary causes (smoker's erythrocytosis, hypoventilation incl. sleep apnoea/obesity, right-to-left shunts, diuretics, testosterone, anabolic steroids); EPO commonly high in hypoxic/exogenous causes; QUB erythrocytosis review; NNUH adult polycythaemia guideline. WHO 2016 Hb criteria, JAK2 frequencies, inappropriate EPO causes, SGLT2, venesection targets, cytoreduction criteria recalled, marked. Calculator: erycalc. */
registerPage({
id: "erythrocytosis-approach",
title: "Erythrocytosis (raised haemoglobin/haematocrit): approach",
subtitle: "Investigate a persistently raised venous haematocrit (Hct): over 0.52 in men, over 0.48 in women (BSH 2018). Hb over 165 (men) or 160 g/L (women) is the WHO 2016 PV criterion. Repeat to confirm; dehydration and diuretics cause relative (apparent) erythrocytosis. Absolute erythrocytosis: Primary: polycythaemia vera (JAK2 V617F in about 95%, exon 12 in most of the rest; low serum EPO; splenomegaly, raised WBC or platelets, aquagenic itch, thrombosis); Secondary, with appropriate EPO rise from hypoxia: smoking (carboxyhaemoglobin), COPD, obstructive sleep apnoea and obesity hypoventilation, high altitude and chronic mountain sickness (relevant in Bhutan's highlands), cyanotic heart disease and right-to-left shunts, high-affinity haemoglobin; Secondary, inappropriate EPO: renal cell carcinoma, renal cysts, post-transplant erythrocytosis, hepatocellular carcinoma, uterine fibroids, cerebellar haemangioblastoma, phaeochromocytoma; Drugs: testosterone and anabolic steroids, EPO, SGLT2 inhibitors (mild); Idiopathic erythrocytosis; Work-up: repeat FBC, film, ferritin (iron deficiency can mask PV), renal and liver function, JAK2 V617F, serum EPO, oxygen saturation (and sleep study), carboxyhaemoglobin, abdominal ultrasound. If JAK2 is negative with low EPO, test exon 12 and refer to haematology. Management: PV: venesection to Hct under 0.45, aspirin 75–100 mg, cardiovascular risk control. Cytoreduction (hydroxycarbamide) if high risk (age over 60 or prior thrombosis); Secondary: treat the cause (stop smoking, CPAP, review testosterone dose). Venesection is selective, e.g. symptomatic hyperviscosity or Hct over 0.56 in some secondary causes, or over 0.60–0.65 in cyanotic heart disease, and only to relieve symptoms. Avoid iron depletion;",
age: "Adults", specs: ["medicine","onc"],
keywords: ["erythrocytosis","polycythaemia approach","raised haematocrit","raised haemoglobin","haematocrit 0.52 0.48","JAK2 V617F","serum erythropoietin","secondary polycythaemia","smokers polycythaemia","high altitude polycythaemia","testosterone erythrocytosis","venesection target 0.45"],
related: ["mpn-polycythaemia","altitude-adult","osa-adult","copd-adult","male-hypogonadism","tobacco-dependence","achd-adult","renal-cell-carcinoma","fbc-interpretation","splenomegaly-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hct persistently &gt; 0.52 (men) / &gt; 0.48 (women) → exclude dehydration, then JAK2 V617F and serum EPO: JAK2+ = PV (venesect to Hct &lt; 0.45, aspirin); high EPO = hypoxic cause (smoking, OSA, COPD, altitude); EPO inappropriately normal/high without hypoxia → look for renal/hepatic tumours; testosterone is a common cause.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Investigate</h4><p>Hct &gt; 0.52 / 0.48.</p></div>
<div><h4>First</h4><p>Repeat, hydrate.</p></div>
<div><h4>JAK2</h4><p>PV.</p></div>
<div><h4>EPO high</h4><p>Hypoxia.</p></div>
<div><h4>PV target</h4><p>Hct &lt; 0.45.</p></div>
<div><h4>Altitude</h4><p>Bhutan highlands.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High-altitude residence (Gasa, Lunana, Haa, Bumthang) and smoking/biomass smoke are common causes of erythrocytosis in Bhutan; JAK2 testing needs referral — venesect only for symptoms or very high Hct in secondary cases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Separate PV from secondary causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal JAK-STAT activation (PV) vs EPO-driven red cell production.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Venesection thresholds in secondary erythrocytosis.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, plethora, itch, thrombosis, splenomegaly (PV).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Relative (dehydration, diuretics), PV, secondary, idiopathic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC, film, ferritin, JAK2, EPO.</li><li>SpO₂, sleep study, COHb, abdominal ultrasound.</li></ul>
` },

{ id: "staging", title: "Erythrocytosis tool", html: `
<p>Enter Hct and tick features: the tool suggests a pathway.</p>
<div class="calc" data-calc="erycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>PV: venesection + aspirin.${r(1)}</li><li>Secondary: treat cause, selective venesection.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; hydroxycarbamide (plain text) for high-risk PV.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cyanotic heart disease: avoid routine venesection, avoid iron deficiency.</li><li>Testosterone users: dose reduce if Hct &gt; 0.54.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hct 0.55, smoker, SpO2 97%", "Stop smoking, COHb, JAK2 if persists"],["Hct 0.54, JAK2+, age 65", "Venesect, aspirin, hydroxycarbamide"],["Hct 0.53 on testosterone", "Reduce/stop testosterone, recheck"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arterial/venous thrombosis, myelofibrosis/AML (PV).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PV: Hct every 4–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised Hct", [F.s("Repeat, exclude dehydration"), F.a, F.d("JAK2 positive?"), F.b([["Yes", F.e("PV: venesect, aspirin")], ["No", F.e("EPO, hypoxia, tumours, drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Venesecting all secondary cases", "Iron deficiency, worse hypoxia", "Selective"],["Missing PV in iron deficiency", "Masked Hct", "Ferritin, JAK2"],["Not asking about testosterone", "Missed cause", "Drug history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Male Hct threshold?", "&gt; 0.52.")}
${qa("Intern/MO", "PV venesection target?", "Hct &lt; 0.45.")}
${qa("Specialist", "EPO in PV?", "Low.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">McMullin MF, et al. BSH PV guideline (2018) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30426472/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BSH. Specific situations in PV and secondary erythrocytosis (via search summary). <a href="https://b-s-h.org.uk/guidelines/guidelines/management-of-specific-situations-in-polycythaemia-vera-and-secondary-erythrocytosis" target="_blank" rel="noopener">BSH</a></li>
<li id="ref-3">The diagnosis and management of erythrocytosis (via search summary). <a href="https://pureadmin.qub.ac.uk/ws/portalfiles/portal/129485931/The_diagnosis_and_management_of_erythrocytosis.pdf" target="_blank" rel="noopener">QUB</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Hct thresholds, secondary causes, EPO", "<span class='warn'>Search summary</span>", "BSH"],["JAK2, WHO criteria, venesection targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "erycalc"]], "qc")}
` }
]
});
