/* Placenta accreta spectrum — NEW (batch N-186, 22 Dec 2026). Related: aph-preg, pph-preg, intrapartum-emergencies, multiple-pregnancy, transfusion-adult, stillbirth, induction-prolonged-pregnancy, ovarian-hyperstimulation. Sources (search summaries): RCOG Green-top Guideline 27a Placenta praevia and placenta accreta: diagnosis and management (2018; NHS England PDF; SGUL accepted version): TVS at 32 weeks to confirm persistent low-lying/praevia; additional TVS ~36 weeks; late preterm delivery 34+0–36+6 considered for praevia with bleeding/risk factors; uncomplicated praevia 36+0–37+0. FIGO consensus guidelines on PAS (SGUL; Oxford ORA): PAS undiagnosed before delivery in half to two-thirds. Bhide review (BPOBGYN 2023, SGUL 115600): screen praevia/prior caesarean; sensitivity/specificity &gt; 90–95% when done well. UCL YBEOG review; NICE NG192 draft (colour Doppler 32–34 weeks; scan by 28 weeks). Local NHS praevia guidelines (MKUH, Frimley). Ultrasound signs (lacunae, loss of clear zone, bridging vessels), MRI adjunct, PAS delivery 35+0–36+6, specialist MDT centre, cell salvage, interventional radiology, tranexamic acid, leave placenta in situ, conservative management risks, consent for hysterectomy recalled, marked. Calculator: pascheck. */
registerPage({
id: "placenta-accreta-spectrum",
title: "Placenta accreta spectrum",
subtitle: "Placenta accreta spectrum (accreta, increta, percreta) is abnormally adherent or invasive placentation into or through the myometrium. It is rising worldwide with caesarean rates. The strongest risk factors are placenta praevia combined with one or more previous caesareans, plus other uterine surgery, IVF and older age. It can cause catastrophic haemorrhage at delivery, and half to two-thirds of cases are still undiagnosed before birth. Screen women with praevia or a prior caesarean using targeted ultrasound by an experienced operator. Plan a caesarean, often caesarean hysterectomy with the placenta left in situ, at a specialist centre with blood products ready.",
age: "Pregnant women, especially with previous caesarean", specs: ["obg","surg"],
keywords: ["placenta accreta spectrum","PAS","placenta accreta","placenta increta","placenta percreta","morbidly adherent placenta","placenta praevia previous caesarean","caesarean hysterectomy","massive obstetric haemorrhage","placental lacunae ultrasound","RCOG green-top 27a","FIGO PAS"],
related: ["aph-preg","pph-preg","intrapartum-emergencies","multiple-pregnancy","transfusion-adult","stillbirth","induction-prolonged-pregnancy","ovarian-hyperstimulation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Half to two-thirds of PAS is undiagnosed before delivery;${r(2)} targeted ultrasound in praevia/prior caesarean is &gt; 90% accurate in expert hands;${r(3)} plan delivery in a specialist centre.${r(1)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Praevia + prior CS.</p></div>
<div><h4>Scan</h4><p>Expert ultrasound.</p></div>
<div><h4>Plan</h4><p>MDT, blood, ICU.</p></div>
<div><h4>Timing</h4><p>~35–37 weeks.</p></div>
<div><h4>Surgery</h4><p>CS hysterectomy.</p></div>
<div><h4>Never</h4><p>Pull placenta.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Every woman with a previous caesarean should have placental location checked at the anomaly scan; if low-lying over the scar, refer for expert ultrasound and plan delivery at JDWNRH with senior obstetrician, anaesthetist, surgeon and blood bank ${LB.loc()}. Avoid delivering suspected PAS at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~1–3 per 1000 deliveries and rising; risk with praevia rises with each prior caesarean (≈ 3%, 11%, 40% after 1, 2, 3) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective decidua (scar) lets trophoblast invade myometrium (increta) or beyond serosa to bladder/parametrium (percreta).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Delivery timing for PAS (34–36 vs 35–37 weeks) and conservative (placenta left in situ) vs hysterectomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic antenatally; painless APH (with praevia); haematuria (bladder invasion); failure of placental separation and massive haemorrhage at delivery.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Placenta praevia without accreta, retained placenta, uterine rupture, abruption.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Targeted ultrasound (loss of clear zone, lacunae, bladder wall interruption, bridging vessels on Doppler).${r(3)}</li><li>MRI as adjunct for depth/lateral extent.</li><li>Hb, group and antibody screen, iron stores; correct anaemia.</li></ul>
` },

{ id: "staging", title: "PAS planning tool", html: `
<p>Enter details: the tool estimates risk and gives planning steps.</p>
<div class="calc" data-calc="pascheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer to specialist PAS MDT; counsel including hysterectomy consent.${r(1)}</li><li>Planned caesarean ~35–36+6 weeks (earlier if bleeding); fundal/classical incision avoiding placenta.</li><li>Caesarean hysterectomy with placenta left in situ (do not attempt removal); or conservative management in selected women.</li><li>Prepare: cross-matched blood, massive haemorrhage protocol, cell salvage, tranexamic acid, ICU, interventional radiology, urology.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("oxytocin")}; ${dr("carboprost")}; ${dr("misoprostol")}; iron (antenatal).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women wanting fertility: conservative options carry infection/haemorrhage risk.</li><li>Jehovah's Witness: detailed advance planning.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anterior praevia over 2 previous CS scars", "Expert scan, MDT, planned delivery in tertiary centre"],["Unexpected adherent placenta at CS", "Do not pull; call senior help; hysterectomy if bleeding"],["APH at 33 weeks with suspected PAS", "Resuscitate, steroids, emergency delivery prepared"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Massive haemorrhage, DIC, bladder/ureteric injury, hysterectomy, ICU admission, maternal death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief, contraception and future pregnancy counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low-lying placenta + previous caesarean", [F.s("Expert ultrasound ± MRI"), F.a, F.d("PAS suspected?"), F.b([["Yes", F.e("Specialist MDT → planned CS hysterectomy ~35–37 weeks")], ["No", F.e("Praevia pathway; rescan 32 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking placenta site after prior CS", "Missed PAS", "Targeted scan"],["Manual removal of adherent placenta", "Torrential bleeding", "Leave in situ"],["Delivery without blood ready", "Maternal death", "Plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Strongest risk factor?", "Placenta praevia with previous caesarean.")}
${qa("Intern/MO", "Ultrasound sign?", "Placental lacunae / loss of clear zone.")}
${qa("Specialist", "Standard surgical approach?", "Caesarean hysterectomy with placenta left in situ.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG Green-top Guideline 27a: placenta praevia and accreta (2018) (via search summary). <a href="https://www.england.nhs.uk/midlands/wp-content/uploads/sites/46/2019/07/RCOG-Greentop-guideline-Sept-18.pdf" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-2">FIGO consensus guidelines on PAS disorders (via search summary). <a href="https://openaccess.sgul.ac.uk/109602/1/FIGO%2Bas%2Bsubmitted.pdf" target="_blank" rel="noopener">FIGO</a></li>
<li id="ref-3">Bhide A. Screening and diagnosis of PAS (BPOBGYN 2023) (via search summary). <a href="https://openaccess.sgul.ac.uk/id/eprint/115600/1/1-s2.0-S1521693423001001-main.pdf" target="_blank" rel="noopener">SGUL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Undiagnosed proportion, screening accuracy, praevia scans/timing", "<span class='warn'>Search summary</span>", "RCOG/FIGO"],["PAS delivery timing, surgery, risk by CS number", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pascheck"]], "qc")}
` }
]
});
