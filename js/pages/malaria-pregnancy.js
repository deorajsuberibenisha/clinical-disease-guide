/* Malaria in pregnancy — NEW (batch N-124, 16 Dec 2026).
   Related: malaria-adult, malaria-child, anaemia-preg, fever-pregnancy, antenatal-care, g6pd-deficiency.
   Sources: Bhutan STG 2024 8.3.1 Malaria (P. falciparum and P. vivax in Bhutan; refer to VDCP malaria manual) and the Bhutan 2024 malaria
   treatment protocol D as summarised in this guide's malaria-adult chapter (first trimester now 3-day ACT instead of quinine–clindamycin; vivax
   — chloroquine then weekly chloroquine until baby 6 months; no primaquine in pregnancy or breastfeeding infant < 6 months). WHO 2022/2024
   guideline via search summaries (artemether–lumefantrine preferred in first trimester; parenteral artesunate 2.4 mg/kg for severe; no
   primaquine/tafenoquine in pregnancy) and CDC pregnancy guidance. Marked: complications and monitoring (expert). No image used. */
registerPage({
id: "malaria-pregnancy",
title: "Malaria in pregnancy",
subtitle: "Malaria is more severe in pregnancy and harms the baby through anaemia, miscarriage, low birth weight and stillbirth. In Bhutan's southern districts, test every pregnant woman with fever. Treat falciparum with artemether–lumefantrine in any trimester, severe malaria with artesunate, and vivax with chloroquine — no primaquine until after breastfeeding.",
age: "Pregnant women", specs: ["obg", "id"],
keywords: ["malaria in pregnancy", "pregnancy malaria", "artemether lumefantrine pregnancy", "artesunate pregnancy", "vivax pregnancy chloroquine", "primaquine pregnancy"],
related: ["malaria-adult", "malaria-child", "anaemia-preg", "fever-pregnancy", "antenatal-care", "g6pd-deficiency"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Falciparum: <b>artemether–lumefantrine in all trimesters</b> (WHO 2022; Bhutan 2024).${r(1)} Severe: <b>IV artesunate</b> 2.4 mg/kg (WHO).${r(2)} Vivax: chloroquine, then weekly chloroquine until the baby is 6 months; <b>no primaquine</b> in pregnancy (Bhutan protocol D).${r(1)}</p>
<div class="glance">
<div><h4>Fever</h4><p>Test.</p></div>
<div><h4>Pf</h4><p>AL any trimester.</p></div>
<div><h4>Severe</h4><p>Artesunate.</p></div>
<div><h4>Pv</h4><p>Chloroquine.</p></div>
<div><h4>Primaquine</h4><p>After.</p></div>
<div><h4>Glucose</h4><p>Watch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>WHO certified Bhutan malaria-free on 16 December 2026 (<a href="https://www.who.int/news/item/16-12-2026-bhutan-certified-malaria-free-by-who" target="_blank" rel="noopener">WHO</a>); cases are now imported, many from India, so ask every febrile woman about travel. Notify the VDCP; ${dr("artemether_lumefantrine")}, ${dr("artesunate")}, ${dr("chloroquine")} come from the programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Effects", html: `${tbl(["On mother", "On baby"], [["Severe malaria, anaemia, hypoglycaemia, pulmonary oedema", "Miscarriage, preterm, low birth weight, stillbirth, congenital malaria"]])}<p>${LB.exp()}</p>` },

{ id: "patho", title: "Why worse", html: `<p>Reduced immunity in pregnancy; falciparum sequesters in the placenta ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Guidance change", html: `${tbl(["Point", "Old", "Current", "This guide"], [["First trimester Pf", "Quinine + clindamycin", "Artemether–lumefantrine (WHO 2022)", "AL"]])}` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Fever, rigors, headache, vomiting; severe — confusion, convulsions, jaundice, respiratory distress ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [["Pyelonephritis", "Loin pain"],["Dengue, scrub typhus", "Rash, eschar"],["HELLP", "BP, platelets"],["Typhoid", "Gradual"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["RDT and smear", "All febrile pregnant women in risk areas"],["Hb, glucose", "Always"],["G6PD", "Before primaquine postpartum"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "Malaria-pregnancy tool", html: `
<p>Enter weight and weeks, choose species: the tool gives treatment (Bhutan 2024; WHO).</p>
<div class="calc" data-calc="malpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>Pf uncomplicated: ${dr("artemether_lumefantrine")} 3 days (WHO; Bhutan).</li>
<li>Severe: ${dr("artesunate")} IV 2.4 mg/kg at 0, 12, 24 h then daily (WHO).</li>
<li>Pv: ${dr("chloroquine")} then weekly chloroquine (Bhutan protocol D).</li>
<li>Treat anaemia; ITN (local).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Pregnancy"], [[dr("artemether_lumefantrine"), "All trimesters"],[dr("artesunate"), "Severe, all trimesters"],[dr("chloroquine"), "Safe"],["Primaquine", "Contraindicated in pregnancy"]])}` },

{ id: "populations", title: "Postpartum", html: `<p>Primaquine only after G6PD test and once breastfed infant is 6 months (Bhutan protocol D).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Pf at 9 weeks", "AL"],["Pv at 30 weeks", "Chloroquine + weekly prophylaxis"],["Confused, Pf at 32 weeks", "IV artesunate, glucose"]])}` },

{ id: "complications", title: "Complications", html: `<p>Hypoglycaemia, pulmonary oedema, anaemia, fetal loss ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat smear day 3, 7, 28; growth scans ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Fever in pregnancy (risk area)", [F.s("RDT/smear"), F.a, F.b([["Severe", F.e("IV artesunate")], ["Pf", F.e("AL 3 days")], ["Pv", F.e("Chloroquine + weekly")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Withholding ACT in first trimester", "Untreated malaria", "AL"],["Primaquine in pregnancy", "Haemolysis", "Defer"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pf in first trimester?", "Artemether–lumefantrine (WHO 2022).")}
${qa("Intern/MO", "Severe malaria drug?", "IV artesunate.")}
${qa("Specialist", "Vivax radical cure timing?", "After pregnancy and when infant is 6 months (Bhutan).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Bhutan VDCP malaria treatment guideline 2024 — protocol D, as summarised in this guide's Malaria (adult) chapter.</li>
<li id="ref-2">WHO guidelines for malaria (2022 first-trimester update) and CDC treatment of malaria in pregnancy, via search summaries.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 8.3.1 Malaria.</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / protocol D", "<span class='pass'>Checked</span>", "Via malaria-adult"],["WHO/CDC", "<span class='warn'>Search summaries</span>", "AL, artesunate"],["Calculator", "<span class='pass'>Tested</span>", "malpreg"]], "qc")}` }
]
});
