/* Vasa praevia — NEW (batch N-277, 22 Dec 2026). Related: aph-preg, placenta-accreta-spectrum, stillbirth, caesarean-section, intrapartum-emergencies, antenatal-care, multiple-pregnancy, neonatal-anaemia, prelabour-rupture-of-membranes, pretermlabour-preg. Sources: no search run for this topic this batch — content recalled from SMFM Consult Series #37 Diagnosis and management of vasa previa (2015), RCOG Green-top Guideline 27b Vasa praevia (2018), Oyelese Y, et al. Vasa previa: the impact of prenatal diagnosis on outcomes (Obstet Gynecol 2004), ISUOG guidance, marked. Calculator: vasacalc. */
registerPage({
id: "vasa-praevia",
title: "Vasa praevia",
subtitle: "Fetal blood vessels running through the membranes, unprotected by placenta or umbilical cord, across or within about 2 cm of the internal cervical os. If the membranes rupture (spontaneously or by amniotomy), the vessels can tear, causing rapid fetal exsanguination: the fetal blood volume is only about 80–100 mL/kg. Fetal mortality is very high (about 60%) when undiagnosed, but over 95% survive when diagnosed antenatally. Incidence about 1 in 1200–2500 pregnancies. Types: type 1, velamentous cord insertion (vessels run through the membranes from the cord to the placenta); type 2, vessels connecting a bilobed or succenturiate placental lobe; type 3, a boundary vessel of the placenta. Risk factors: low-lying placenta or placenta praevia in the second trimester (even if it later resolves), velamentous cord insertion, bilobed or succenturiate placenta, IVF pregnancy, multiple pregnancy. Presentation if undiagnosed: painless vaginal bleeding at membrane rupture, with sudden fetal distress (fetal bradycardia, sinusoidal CTG), and stillbirth. Vessels may be palpable on vaginal examination. Diagnosis: transvaginal ultrasound with colour Doppler showing vessels over or near the os, with a fetal arterial waveform. Look for it in at-risk women at the mid-trimester scan (check cord insertion and placental lobes). Confirm at about 30–32 weeks, since some resolve. Management (SMFM 2015, RCOG Green-top 27b, recalled): Antenatal corticosteroids around 28–32 weeks; consider admission to hospital from about 30–34 weeks (especially if there are contractions, bleeding or a short cervix) to allow rapid caesarean; Planned caesarean delivery before labour and membrane rupture, at about 34–36 weeks (SMFM) or 34–37 weeks (RCOG); Never perform amniotomy; avoid digital vaginal examinations; Emergency: bleeding with fetal compromise at membrane rupture means immediate category 1 caesarean and neonatal resuscitation with blood transfusion (O-negative) for hypovolaemia; Kleihauer–Betke or Apt test can confirm fetal blood but should never delay delivery;",
age: "Pregnant women", specs: ["obg","neo"],
keywords: ["vasa praevia","vasa previa","velamentous cord insertion","succenturiate lobe placenta","fetal exsanguination membrane rupture","transvaginal colour Doppler vasa praevia","planned caesarean 34-36 weeks","sinusoidal CTG painless bleeding","low lying placenta IVF risk","amniotomy contraindication","antenatal corticosteroids vasa praevia","neonatal transfusion hypovolaemia"],
related: ["aph-preg","placenta-accreta-spectrum","stillbirth","caesarean-section","intrapartum-emergencies","antenatal-care","multiple-pregnancy","neonatal-anaemia","prelabour-rupture-of-membranes","pretermlabour-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Unprotected fetal vessels over the cervical os rupture with the membranes, causing rapid fetal exsanguination — screen at-risk women (low-lying placenta, velamentous cord, succenturiate lobe, IVF, twins) with transvaginal colour Doppler, give steroids, consider admission from ~30–34 weeks, and deliver by planned caesarean at 34–36 weeks before labour; never perform amniotomy; painless bleeding with fetal distress at membrane rupture = immediate caesarean and neonatal transfusion.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Fetal bleed.</p></div>
<div><h4>Screen</h4><p>TVS Doppler.</p></div>
<div><h4>At risk</h4><p>Low placenta, IVF.</p></div>
<div><h4>Deliver</h4><p>CS 34–36 wk.</p></div>
<div><h4>Never</h4><p>Amniotomy.</p></div>
<div><h4>Diagnosed</h4><p>&gt; 95% survive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check cord insertion and placental site at the anomaly scan, and refer women with suspected vasa praevia to JDWNRH or regional referral hospitals for planned caesarean; at any delivery, painless bleeding with fetal bradycardia when membranes rupture needs immediate caesarean and O-negative blood ready for the newborn ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, catastrophic, preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Velamentous/inter-lobe vessels lack Wharton's jelly protection; rupture or compression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of delivery (34–36 vs 34–37 weeks); routine admission.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic until rupture; painless bleeding with fetal distress.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Placenta praevia, abruption, show, uterine rupture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TVS colour Doppler; cervical length; Apt/Kleihauer if bleeding (do not delay delivery).</li></ul>
` },

{ id: "staging", title: "Vasa praevia plan tool", html: `
<p>Enter findings: the tool suggests surveillance and delivery plan.</p>
<div class="calc" data-calc="vasacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids, admission, planned CS.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")} or betamethasone (antenatal steroids).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Twins/IVF: higher risk; targeted scanning.</li><li>Neonate: anaemia, transfusion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low-lying placenta at 20 weeks, IVF", "TVS colour Doppler for vasa praevia"],["Diagnosed at 32 weeks", "Steroids, plan CS 34–36 weeks, counsel admission"],["Bleeding at ARM with bradycardia", "Category 1 CS, neonatal transfusion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal death, neonatal anaemia, hypoxic injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial TVS; cervical length.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Risk factor at anomaly scan", [F.s("TVS colour Doppler"), F.a, F.d("Vasa praevia?"), F.b([["Yes", F.e("Steroids, admission ~30–34 wk, CS 34–36 wk")], ["No", F.e("Routine care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking cord insertion", "Missed diagnosis", "Image at anomaly scan"],["ARM in labour with risk", "Fetal exsanguination", "Exclude vasa first"],["Delaying CS for Apt test", "Fetal death", "Deliver immediately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why lethal?", "Fetal blood loss from small blood volume.")}
${qa("Intern/MO", "Diagnostic test?", "Transvaginal colour Doppler.")}
${qa("Specialist", "Delivery timing?", "Planned CS at 34–36 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SMFM Consult Series #37: Diagnosis and management of vasa previa (2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26546851/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RCOG Green-top Guideline 27b: Vasa praevia (2018) (recalled). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-3">Oyelese Y, et al. Vasa previa: impact of prenatal diagnosis (2004) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/15051568/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors, diagnosis, delivery timing", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "vasacalc"]], "qc")}
` }
]
});
