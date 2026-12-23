/* Assisted vaginal birth (vacuum and forceps) — NEW (batch N-228, 22 Dec 2026). Related: labour-preg, caesarean-section, perineal-tears, pph-preg, intrapartum-emergencies, birth-injury, breech-malpresentation, postnatal-care, obstetric-fistula, spinal-anaesthesia. Sources (search summaries): RCOG Green-top Guideline No. 26 Assisted Vaginal Birth (April 2020; Frimley ICB, HSE Ireland, Barnsley, Swansea Bay, Worcestershire local adaptations; Scribd copies): prerequisites — abdominal and vaginal examination, ≤ 1/5 head palpable, full dilatation, ruptured membranes, vertex at/below ischial spines (bone not caput); written consent for trial in theatre; ANODE trial (Knight et al., Lancet 2019; NIHR evidence): antibiotic prophylaxis reduced infection within 6 weeks (11% vs 19%) and perineal pain; WHO 2015 did not recommend routine prophylaxis; 2011 GTG insufficient data. Instrument comparison, abandonment rules, gestation limits, episiotomy, neonatal subgaleal haemorrhage recalled, marked. Calculator: avbcalc. */
registerPage({
id: "assisted-vaginal-birth",
title: "Assisted vaginal birth (vacuum and forceps)",
subtitle: "Assisted (operative or instrumental) vaginal birth uses a vacuum extractor (ventouse) or forceps to expedite birth in the second stage. Done well, it avoids second-stage caesarean, which carries more maternal morbidity. Indications: Prolonged second stage; Suspected fetal compromise; Maternal exhaustion, or medical conditions in which pushing should be avoided (cardiac disease, proliferative retinopathy); Prerequisites (RCOG GTG 26, 2020): Abdominal and vaginal examination: no more than 1/5 of the head palpable abdominally; cervix fully dilated; membranes ruptured; Leading bony point at or below the ischial spines (not caput); position known exactly; Pelvis judged adequate; Adequate analgesia (regional or pudendal block), empty bladder; Consent (written for a trial in theatre); an experienced operator; neonatal support available; willingness to abandon; Instrument choice: vacuum causes less maternal perineal trauma but fails more often and causes more cephalhaematoma or subgaleal haemorrhage and retinal haemorrhage. Forceps are more successful but cause more anal sphincter injury. Rotational births (Kielland's or rotational vacuum) need an expert. Abandon if there is no progress with each pull or birth is not imminent after 3 pulls with a correctly applied instrument, or after cup detachments. Do not use vacuum before 32 weeks (caution 32–36). Sequential instruments increase neonatal trauma. After birth: A single dose of prophylactic antibiotic (e.g. co-amoxiclav IV) halves maternal infection (ANODE trial 2019). WHO 2015 did not recommend routine prophylaxis; Examine for perineal and anal sphincter injury (OASI): mediolateral episiotomy at 60° reduces OASI with instruments, especially in nulliparous women; VTE assessment, bladder care (retention risk), analgesia, debriefing; Neonatal observation for subgaleal haemorrhage (boggy swelling crossing sutures, shock);",
age: "Pregnant women (second stage of labour)", specs: ["obg"],
keywords: ["assisted vaginal birth","operative vaginal delivery","instrumental delivery","vacuum extraction","ventouse","forceps delivery","RCOG GTG 26","prerequisites assisted birth","ANODE antibiotic","episiotomy instrumental","subgaleal haemorrhage","failed instrumental"],
related: ["labour-preg","caesarean-section","perineal-tears","pph-preg","intrapartum-emergencies","birth-injury","breech-malpresentation","postnatal-care","obstetric-fistula","spinal-anaesthesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check prerequisites (fully dilated, ≤ 1/5 palpable, spines or below, position known, analgesia, consent); choose vacuum or forceps; abandon if no progress after 3 pulls; give single-dose antibiotic (ANODE); check for OASI and neonatal subgaleal bleed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Head</h4><p>≤ 1/5 palpable.</p></div>
<div><h4>Station</h4><p>At/below spines.</p></div>
<div><h4>Position</h4><p>Known exactly.</p></div>
<div><h4>Pulls</h4><p>Max 3.</p></div>
<div><h4>Antibiotic</h4><p>Single dose.</p></div>
<div><h4>Baby</h4><p>Subgaleal watch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Vacuum extraction is a basic emergency obstetric care signal function — ensure district hospital staff are trained and maintain equipment; refer early if prerequisites are not met rather than attempting high or rotational births ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A key skill to reduce second-stage CS ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Traction augments maternal effort along the pelvic axis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine antibiotic prophylaxis (ANODE vs WHO 2015).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications as above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Malposition, cephalopelvic disproportion (→ CS).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Abdominal palpation in fifths, VE for station/position.</li><li>Ultrasound for position if unsure.</li></ul>
` },

{ id: "staging", title: "AVB tool", html: `
<p>Tick findings: the tool checks prerequisites and suggests approach.</p>
<div class="calc" data-calc="avbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prerequisites and consent.${r(1)}</li><li>Correct application and traction.</li><li>Aftercare and documentation.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("coamoxiclav")}; ${dr("lidocaine_iv")} (pudendal/perineal per protocol); ${dr("oxytocin")}; ${dr("paracetamol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm &lt; 32 weeks: no vacuum.</li><li>Cardiac disease: elective shortened second stage.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Head 2/5 palpable, fetal bradycardia", "Category 1 CS, not instrument"],["Cup detaches twice", "Abandon, reassess"],["Boggy scalp swelling after vacuum", "Subgaleal haemorrhage — monitor, resuscitate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>OASI, PPH, retention, neonatal cephalhaematoma, subgaleal haemorrhage, nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Perineal review; debrief.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Delay/compromise in second stage", [F.s("Check prerequisites"), F.a, F.d("All met?"), F.b([["Yes", F.e("Vacuum/forceps, max 3 pulls")], ["No", F.e("Caesarean section")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Misjudging caput as station", "Failure, trauma", "Abdominal fifths"],["Persisting beyond 3 pulls", "Neonatal injury", "Abandon"],["Sequential instruments", "Trauma", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Head palpable abdominally limit?", "≤ 1/5.")}
${qa("Intern/MO", "Max pulls?", "3 with correctly applied instrument.")}
${qa("Specialist", "ANODE finding?", "Single-dose antibiotic halves infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG Green-top Guideline No. 26: Assisted vaginal birth (2020) — local adaptation (via search summary). <a href="https://fhac-archive.frimley.icb.nhs.uk/media/5918/assisted-vaginal-birth.pdf" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-2">NIHR Evidence. ANODE antibiotic prophylaxis after assisted birth (via search summary). <a href="https://evidence.nihr.ac.uk/?p=39181" target="_blank" rel="noopener">NIHR</a></li>
<li id="ref-3">HSE Ireland. Assisted vaginal birth guideline (via search summary). <a href="https://www.hse.ie/eng/about/who/acute-hospitals-division/woman-infants/clinical-guidelines/assisted-vaginal-birth.pdf" target="_blank" rel="noopener">HSE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prerequisites, consent, ANODE, WHO stance", "<span class='warn'>Search summary</span>", "RCOG/NIHR"],["Instrument comparison, abandonment, episiotomy, neonatal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "avbcalc"]], "qc")}
` }
]
});
