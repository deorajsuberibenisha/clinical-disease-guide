/* Sacrococcygeal teratoma — NEW (batch N-397, 22 Dec 2026). Related: neural-tube-defects, non-immune-hydrops, amniotic-fluid-disorders, constipation-child, anorectal-child, neuroblastoma, wilms-tumour, childhood-cancer-late-effects, pilonidal-sinus, stillbirth. Sources (search summaries): 2024 global retrospective cohort (PubMed 39248311 — recurrence 10%, Altman II/III and immature histology risk factors); Altman 1973 classification (via PMC reviews PMC5223781, PMC4609489, PMC6910050); series on coccygectomy and spillage; AFP follow-up schedules (PMC11573091, PMC10578848; World J Surg Oncol 2023); 6-year follow-up, late recurrence to 15 years, surgery before 1 month. Incidence, Altman type descriptions, fetal complications, malignancy with age, neonatal risks, AFP neonatal norms, late functional problems recalled, marked. Calculator: sctcalc. */
registerPage({
id: "sacrococcygeal-teratoma",
title: "Sacrococcygeal teratoma",
subtitle: "Cohort studies and reviews (via search summary): Altman 1973 classification into 4 types by external component and pelvic/abdominal extension; recurrence after initial resection about 10% (2024 global cohort) — risk factors Altman type II or III and immature or malignant histology; completeness of resection including coccygectomy reported as a potential factor; spillage linked to recurrence; serial AFP for about 5 years after resection (schedules vary: monthly for malignant, 3-monthly for 6 months then yearly); AFP can be normal at recurrence; follow-up of about 6 years advised; late recurrences up to 15 years; surgery recommended before 1 month of age where possible. Recalled: commonest neonatal tumour (about 1 in 35,000–40,000), more in girls; Altman I mostly external, II external with pelvic part, III mostly internal extending to abdomen, IV entirely presacral (presents late with constipation, urinary retention, mass on rectal exam — higher malignancy); prenatal diagnosis on ultrasound — large vascular tumours cause high-output heart failure, hydrops, polyhydramnios, placentomegaly, maternal mirror syndrome; fetal interventions and caesarean for large tumours; malignancy risk rises with age at diagnosis (yolk sac tumour); neonatal risks — haemorrhage into tumour, rupture; AFP normally high in newborns (use age-specific ranges); late bowel/bladder dysfunction.",
age: "Fetuses and newborns (also infants with presacral masses)", specs: ["paeds","neo","surg","obg","onc"],
keywords: ["sacrococcygeal teratoma","sct","tumour at base of spine newborn","coccygeal mass baby","altman classification","presacral mass infant","fetal teratoma hydrops","neonatal teratoma","lump over buttock newborn"],
related: ["neural-tube-defects","non-immune-hydrops","amniotic-fluid-disorders","constipation-child","anorectal-child","neuroblastoma","wilms-tumour","childhood-cancer-late-effects","pilonidal-sinus","stillbirth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A lump at the base of the spine or over the buttock in a fetus or newborn is usually a sacrococcygeal teratoma — the commonest newborn tumour; large ones found on antenatal scan can cause fetal heart failure and hydrops and need fetal medicine care and planned (often caesarean) delivery; after birth, remove the tumour with the coccyx early (ideally within the first month), and follow with AFP levels and examination for at least 5–6 years because about 1 in 10 recur and delayed diagnosis increases cancer risk.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Base of spine.</p></div>
<div><h4>Fetus</h4><p>Heart failure, hydrops.</p></div>
<div><h4>Surgery</h4><p>With coccyx, early.</p></div>
<div><h4>Types</h4><p>Altman I–IV.</p></div>
<div><h4>Follow</h4><p>AFP 5–6 years.</p></div>
<div><h4>Risk</h4><p>~10% recur.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a sacral mass on antenatal ultrasound needs referral for delivery planning at JDWNRH (or abroad if fetal hydrops); newborns with a sacral lump should go to the paediatric surgery team for early excision with coccygectomy; AFP testing is available at JDWNRH for follow-up ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 35,000–40,000 births, girls more often than boys (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A germ cell tumour arising from pluripotent cells at the coccyx, containing tissues from all three germ layers; mature or immature at birth, with malignant (yolk sac) change more likely the later it is removed; vascular tumours steal blood flow, causing fetal high-output failure.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>AFP surveillance schedules and duration of follow-up vary between centres.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Altman I: mainly external; II: external with pelvic part; III: mainly internal, extending into abdomen; IV: entirely presacral (late presentation).</li><li>Fetus: mass, polyhydramnios, placentomegaly, hydrops; maternal mirror syndrome.</li><li>Newborn: visible mass, bleeding into tumour, rupture; anaemia.</li><li>Older infant (type IV): constipation, urinary retention, leg weakness, mass on rectal exam.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Myelomeningocele", "Spinal defect, neurological deficit, MRI"],["Lymphatic malformation", "Cystic, transilluminates"],["Lipoma / lipomyelomeningocele", "Skin-covered, spinal cord tethering"],["Neuroblastoma (presacral)", "Catecholamines raised"],["Rectal duplication cyst", "Imaging, mucosal lining"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Antenatal: ultrasound, Doppler, fetal echo, MRI; monitor for hydrops.</li><li>Postnatal: ultrasound/MRI pelvis and spine; AFP and β-hCG (age-adjusted AFP ranges); blood count, clotting, cross-match.</li><li>Histology of resected tumour.</li></ul>
` },

{ id: "staging", title: "SCT tool", html: `
<p>Enter age and AFP: the tool suggests urgency and follow-up.</p>
<div class="calc" data-calc="sctcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antenatal: fetal medicine surveillance; caesarean for large tumours to avoid rupture; fetal intervention in selected hydropic cases.${r(1,2)}</li><li>Complete excision with coccygectomy, ideally within the first month (sooner if bleeding/rupture).</li><li>Avoid tumour spillage; transfusion ready for vascular tumours.</li><li>Malignant histology: platinum-based chemotherapy (oncology).</li><li>Follow-up: examination including rectal exam and AFP (for example 3-monthly at first, then yearly) for at least 5–6 years.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Chemotherapy for malignant tumours per paediatric oncology protocols.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm infants with hydrops: high mortality; NICU care.</li><li>Late presentation (type IV): higher malignancy risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large SCT with hydrops at 26 weeks", "Fetal medicine — delivery/intervention decision"],["Rising AFP 2 years after surgery", "Imaging for recurrence; oncology"],["Toddler with constipation and presacral mass", "MRI, AFP — type IV SCT or recurrence"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, fetal death, recurrence, malignancy, bowel and bladder dysfunction, wound problems.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Paediatric surgery/oncology clinic with AFP and rectal exam for at least 5–6 years; continence assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sacral mass (fetus/newborn)", [F.s("Imaging, AFP, assess bleeding"), F.a, F.d("Fetal hydrops?"), F.b([["Yes", F.e("Fetal medicine: delivery/intervention")], ["No", F.e("Excision + coccygectomy within 1 month; AFP follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Leaving the coccyx", "Recurrence", "Always coccygectomy"],["Delaying surgery for months", "Malignant change", "Operate early"],["Stopping follow-up at 1 year", "Missed late recurrence", "AFP and exam for 5–6 years"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest tumour of the newborn?", "Sacrococcygeal teratoma.")}
${qa("Intern/MO", "What must be removed with the tumour?", "The coccyx.")}
${qa("Specialist", "Marker for recurrence?", "Alpha-fetoprotein (with age-adjusted ranges).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Malignant transformation and tumour recurrence in sacrococcygeal teratoma: global cohort 2024 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39248311/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Sacrococcygeal teratoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5223781" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Altman, recurrence, AFP follow-up, timing", "<span class='warn'>Search summary</span>", "Cohort/reviews"],["Fetal complications, malignancy with age", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sctcalc"]], "qc")}
` }
]
});
