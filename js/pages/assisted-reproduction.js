/* Assisted reproduction (IVF/ICSI) and pregnancy after fertility treatment — NEW (batch N-361, 22 Dec 2026). Related: infertility-adult, male-infertility, ovarian-hyperstimulation, multiple-pregnancy, ectopic-preg, preeclampsia-preg, dm-pregnancy, aph-preg, advanced-maternal-age, pretermlabour-preg. Sources (search summaries): HFEA Risks of fertility treatment (multiple births, OHSS, ectopic; slightly increased pre-eclampsia, GDM, hypertension); NHS IVF risks; Guy's and St Thomas' Risks of IVF; J Ovarian Res 2025 (s13048-025-01692-5); systematic review/meta-analysis PubMed 28322775 (IVF/ICSI singletons and multiples increased hypertensive disorders); PMC8577493, PMC5097409 (IVF 2% of US births but 5.1% preterm; 26.1% preterm; placenta praevia, abruption, LBW); donor egg pre-eclampsia association. Heterotopic pregnancy, age, aspirin, dating scan recalled, marked. Calculator: artcalc. */
registerPage({
id: "assisted-reproduction",
title: "Assisted reproduction (IVF/ICSI) and pregnancy after fertility treatment",
subtitle: "Via search summary. Risks of treatment: OHSS; Multiple pregnancy (the main driver of complications; single embryo transfer reduces it); Ectopic pregnancy; Pregnancy risks, even in singletons: Preterm birth: IVF was 2% of US births but 5.1% of preterm births; Hypertensive disorders and pre-eclampsia (more with donor eggs); Gestational diabetes; Placenta praevia and abruption; Low birth weight; Recalled: Heterotopic pregnancy (intrauterine plus ectopic) is more common after IVF, so do not be falsely reassured by an intrauterine sac; Older maternal age adds risk; Consider low-dose aspirin by risk factors; Early dating scan;",
age: "Women undergoing fertility treatment and their pregnancies", specs: ["obg"],
keywords: ["IVF","ICSI","assisted reproduction","fertility treatment pregnancy","OHSS","multiple pregnancy IVF","single embryo transfer","heterotopic pregnancy","donor eggs pre-eclampsia","IVF preterm birth","placenta praevia IVF","frozen embryo transfer"],
related: ["infertility-adult","male-infertility","ovarian-hyperstimulation","multiple-pregnancy","ectopic-preg","preeclampsia-preg","dm-pregnancy","aph-preg","advanced-maternal-age","pretermlabour-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pregnancies after IVF or ICSI carry higher risks of multiple pregnancy, ectopic and heterotopic pregnancy, preterm birth, pre-eclampsia (especially with donor eggs), gestational diabetes and placental problems even when singleton: arrange an early scan, think of a coexisting ectopic in pain or bleeding even when an intrauterine sac is seen, assess for low-dose aspirin, screen for diabetes, and recognise ovarian hyperstimulation (bloating, abdominal pain, breathlessness) in the days after egg collection or early pregnancy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Early</h4><p>OHSS, ectopic.</p></div>
<div><h4>Heterotopic</h4><p>Don't be fooled.</p></div>
<div><h4>Multiples</h4><p>Main risk.</p></div>
<div><h4>Singletons</h4><p>↑ preterm, PE.</p></div>
<div><h4>Donor eggs</h4><p>↑ PE.</p></div>
<div><h4>Plan</h4><p>Aspirin? GDM screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, IVF is not available locally and couples travel to India or Thailand — returning women should have early ultrasound, records of embryo transfer and risk-based antenatal care at a referral hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Millions of births via ART worldwide (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ovarian stimulation, embryo culture/transfer, underlying infertility factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Frozen vs fresh transfer outcomes.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>OHSS: bloating, pain, nausea, ascites, dyspnoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain after transfer: OHSS, ectopic/heterotopic, torsion, appendicitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Early TVUS, hCG, FBC/haematocrit and electrolytes in OHSS.</li></ul>
` },

{ id: "staging", title: "ART pregnancy tool", html: `
<p>Enter details: the tool lists risks and plan.</p>
<div class="calc" data-calc="artcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-based antenatal care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")} 150 mg nightly from 12 weeks if pre-eclampsia risk factors; ${dr("folic_acid")}; ${dr("enoxaparin")} in severe OHSS.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Age ≥ 40, donor eggs: higher obstetric risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pain + intrauterine sac after IVF", "Look for heterotopic ectopic"],["Breathless, distended after egg collection", "Severe OHSS — admit"],["Triplets", "Specialist counselling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Preterm birth, PE, haemorrhage, thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Consultant-led antenatal care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnancy after IVF", [F.s("Early scan, number, location"), F.a, F.d("Pain/bleeding?"), F.b([["Yes", F.e("Exclude ectopic/heterotopic, OHSS")], ["No", F.e("Risk-based ANC: aspirin, GDM screen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by IU sac", "Missed heterotopic", "Check adnexa"],["Routine low-risk care", "Missed PE/GDM", "Risk-based"],["Missing OHSS", "Thrombosis, renal failure", "Ask about stimulation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main driver of IVF complications?", "Multiple pregnancy.")}
${qa("Intern/MO", "Pain + IU sac after IVF?", "Consider heterotopic.")}
${qa("Specialist", "Donor egg risk?", "Pre-eclampsia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HFEA risks of fertility treatment (via search summary). <a href="https://www.hfea.gov.uk/treatments/explore-all-treatments/risks-of-fertility-treatment" target="_blank" rel="noopener">HFEA</a></li>
<li id="ref-2">IVF and hypertensive disorders meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28322775/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ART perinatal outcomes review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8577493/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pregnancy risks", "<span class='warn'>Search summary</span>", "HFEA/reviews"],["Heterotopic, aspirin", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "artcalc"]], "qc")}
` }
]
});
