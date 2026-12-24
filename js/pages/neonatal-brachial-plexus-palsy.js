/* Neonatal brachial plexus palsy (Erb palsy) — NEW (batch N-355, 22 Dec 2026). Related: brachial-plexopathy, clavicle-fractures, assisted-vaginal-birth, fetal-macrosomia, shoulder-dislocation, cerebral-palsy, floppy-infant, labour-preg, newborn-examination, trigger-thumb-child. Sources (search summaries): Canadian Paediatric Society position statement Neonatal brachial plexus palsy (Erb recovery 69–95%; no biceps at 3 months → consider surgery; nerve repair as early as 3 months); J Hand Ther 2020 (doi 10.1016/j.jht.2019.12.004 — refer by 1 month; assessment before 3 months); PMC2435328 (incomplete recovery at 1 month → MDT; no conclusive evidence primary surgery superior); PMC5127954 (Waters — biceps by 3 months predicts recovery); Dev Med Child Neurol 2024 (PubMed 37246332 — good long-term function conservative; early MDT referral); NCBI NBK513260 (longitudinal assessment, PT/OT, timely referral); EBSCO (surgery 3–9 months). Fracture/Horner/phrenic checks, early ROM, contracture recalled, marked. Calculator: nbppcalc. */
registerPage({
id: "neonatal-brachial-plexus-palsy",
title: "Neonatal brachial plexus palsy (Erb palsy)",
subtitle: "Birth-related stretch injury of the brachial plexus, most often C5–C6 (Erb palsy: \"waiter's tip\" arm). Risk factors: shoulder dystocia, macrosomia, assisted delivery (via search summary). Via search summary: Recovery in Erb palsy is 69–95%; Refer to a brachial plexus team by 1 month if not fully recovered; No biceps recovery by 3 months predicts incomplete recovery and is a criterion for nerve surgery (usually done at 3–9 months); Physiotherapy and occupational therapy throughout, to prevent contracture; Recalled: Check for clavicle or humerus fracture; Horner syndrome or whole-arm (C5–T1) involvement means a worse prognosis; Check for phrenic nerve palsy; Gentle range-of-motion exercises from week 1–2; Watch for internal rotation contracture and posterior shoulder subluxation;",
age: "Neonates and infants", specs: ["neo","paeds","ortho","rehab"],
keywords: ["neonatal brachial plexus palsy","Erb palsy","Klumpke palsy","shoulder dystocia injury","waiter's tip","biceps recovery 3 months","nerve grafting infant","Horner syndrome neonate","clavicle fracture newborn","phrenic nerve palsy","shoulder contracture","physiotherapy infant"],
related: ["brachial-plexopathy","clavicle-fractures","assisted-vaginal-birth","fetal-macrosomia","shoulder-dislocation","cerebral-palsy","floppy-infant","labour-preg","newborn-examination","trigger-thumb-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn who does not move one arm after a difficult delivery — arm limp at the side, internally rotated, wrist flexed (Erb palsy) — needs examination for clavicle or humerus fracture, Horner syndrome and breathing problems (phrenic nerve), gentle range-of-motion exercises from the first weeks, referral to a brachial plexus team by one month if not fully recovered, and surgical assessment if biceps function has not returned by about 3 months; most Erb palsies recover.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>C5–C6 Erb.</p></div>
<div><h4>Risk</h4><p>Shoulder dystocia.</p></div>
<div><h4>Check</h4><p>Fracture, Horner.</p></div>
<div><h4>Refer</h4><p>By 1 month.</p></div>
<div><h4>Key sign</h4><p>Biceps by 3 mo.</p></div>
<div><h4>Outcome</h4><p>Most recover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, physiotherapy at district hospitals can teach parents daily exercises; infants without biceps recovery by 3 months need referral for nerve surgery assessment abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–2 per 1,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Traction on head/neck during delivery stretches or ruptures upper roots.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Absent Moro on one side, waiter's tip posture; total plexus — flail arm, Horner.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Clavicle/humerus fracture (pseudoparalysis), septic arthritis/osteomyelitis, cerebral injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray clavicle/humerus; chest X-ray/ultrasound diaphragm; MRI/neurophysiology pre-surgery.</li></ul>
` },

{ id: "staging", title: "Brachial plexus tool", html: `
<p>Enter findings: the tool suggests the plan.</p>
<div class="calc" data-calc="nbppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy; timely surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} for fracture pain; botulinum toxin for contracture (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral palsy: consider central cause.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Horner + flail arm", "Early specialist (avulsion)"],["Breathing difficulty", "Phrenic palsy — diaphragm ultrasound"],["Shoulder stiff at 6 months", "Contracture — specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Weakness, shoulder contracture, limb shortening.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly to 6 months, then periodic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn not moving arm", [F.s("Fracture? Horner?"), F.a, F.d("Full recovery by 1 month?"), F.b([["No", F.e("Brachial plexus team; biceps at 3 months")], ["Yes", F.e("Discharge with advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Late referral", "Missed surgical window", "Refer by 1 month"],["Missing fracture", "Pain", "X-ray"],["No home exercises", "Contracture", "Teach parents"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Roots in Erb palsy?", "C5–C6.")}
${qa("Intern/MO", "Refer when?", "By 1 month if not recovered.")}
${qa("Specialist", "Surgical criterion?", "No biceps by 3 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CPS neonatal brachial plexus palsy (via search summary). <a href="https://cps.ca/documents/position/neonatal-brachial-plexus-palsy" target="_blank" rel="noopener">CPS</a></li>
<li id="ref-2">NBPP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5127954/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls brachial plexus birth injury (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK513260/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recovery, referral", "<span class='warn'>Search summary</span>", "CPS/reviews"],["Associated checks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nbppcalc"]], "qc")}
` }
]
});
