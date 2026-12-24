/* Routine newborn examination — NEW (batch N-150, 22 Dec 2026, session fac334e4). Sources (search summaries): Merck Professional Physical examination of the newborn (complete within 24 h; parents present; heart and lungs first then head-to-toe; New Ballard for gestational age; femoral vs brachial pulses; transitional murmur usually gone within 3 days; hand hygiene); UK NIPE programme handbook (Mar 2025: screen eyes, heart, hips, testes before or at 72 h; second check 6–8 weeks); GOV.UK screening leaflet (red reflex for cataract; most murmurs in babies are innocent); patient.info neonatal examination (NICE: within 72 h with history review; radio-femoral delay; spine and skin); USP teaching notes (opportunistic order; hip risk factors → ultrasound). Bhutan IMNCI 2024 (newborn care, danger signs, follow-up items) read from imnci2024.txt. Marked: Bhutan timing of examination (local adaptation). */
registerPage({
id: "newborn-examination",
title: "Routine Newborn Examination",
subtitle: "A calm head-to-toe check in the first day or two, with the parents present, finds the problems a baby cannot tell us about: cataract, heart disease, hip dysplasia, undescended testes, cleft palate, spinal and skin markers, jaundice and early infection.",
age: "Newborns", specs: ["neo","paeds"],
keywords: ["newborn examination","neonatal examination","baby check","NIPE","red reflex","newborn hips","Barlow Ortolani","newborn heart murmur","femoral pulses","undescended testes newborn","discharge check newborn"],
related: ["neolocal-child","hip-child","chd-child","cataract","undescended-testis-child","neojaundice-child","sacral-dimple","cleft-child","newborn-hearing-screening"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Examine every baby within 24–72 hours of birth, and again at 6–8 weeks, with the parents present.${r(1,2)} Four screening targets: <b>eyes (red reflex — cataract), heart (murmur, femoral pulses, colour), hips (Barlow/Ortolani), testes</b>.${r(2)} Be opportunistic: listen to the heart while the baby is quiet; look at the eyes when they open.${r(3)}</p>
<div class="glance">
<div><h4>When</h4><p>Before discharge; 6–8 weeks.</p></div>
<div><h4>Eyes</h4><p>Red reflex both eyes.</p></div>
<div><h4>Heart</h4><p>Murmur, femorals, SpO₂.</p></div>
<div><h4>Hips</h4><p>Barlow, Ortolani, risk factors.</p></div>
<div><h4>Testes</h4><p>Both in scrotum?</p></div>
<div><h4>Also</h4><p>Palate, spine, jaundice, feeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan IMNCI 2024 newborn module covers essential newborn care, danger signs and follow-up (growth monitoring, immunisation, development).${r(4)} Many mothers are discharged within 24 h; do the full examination before discharge and teach danger signs; home births need the same check at the first BHU contact ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "What the check is for", html: `
${tbl(["Area", "Looking for"], [["General", "Colour, tone, cry, dysmorphic features, birth weight, gestation"],["Head and face", "Fontanelle, sutures, cephalhaematoma, cleft lip/palate (look and feel)"],["Eyes", "Red reflex (cataract, retinoblastoma), discharge"],["Heart and lungs", "Rate, murmur, femoral pulses, recession, SpO₂"],["Abdomen and cord", "Masses, hernias, cord, anus patent"],["Genitalia", "Testes, hypospadias, ambiguous genitalia"],["Hips and limbs", "DDH, club foot, extra digits, brachial plexus"],["Back and skin", "Sacral dimple/tuft, birthmarks, jaundice"],["Neurology", "Tone, suck, Moro, grasp"]])}
` },

{ id: "patho", title: "Why it matters", html: `
<p>Cataract, critical heart disease, DDH and undescended testes have better outcomes with early detection; many babies look well at first.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Timing", "Merck: within 24 h; NIPE/NICE: by 72 h", "Before discharge, and by 72 h at latest"],["Pulse oximetry screening", "Used widely for critical CHD; not in sources read", "Use where oximeter available " + LB.exp()]])}
` },

{ id: "presentation", title: "Findings that need action", html: `
${tbl(["Finding", "Action"], [["Absent/abnormal red reflex", "Same-week ophthalmology"],["Murmur with poor feeding, cyanosis or weak femorals", "Urgent paediatric review, SpO₂, echo"],["Isolated soft murmur, well baby", "Re-examine before discharge/day 3"],["Unstable hip (Barlow/Ortolani)", "Ultrasound and orthopaedics by 2 weeks"],["Undescended testis", "Review 6–8 weeks; surgery referral by 3 months if still undescended"],["Jaundice within 24 h", "Urgent bilirubin"]])}
<p>${r(1,2)} ${LB.exp()}</p>
` },

{ id: "ddx", title: "Normal variants", html: `
${tbl(["Variant", "Note"], [["Milia, erythema toxicum", "Benign"],["Mongolian spots", "Record — not bruises"],["Breast swelling, vaginal bleeding", "Maternal hormones"],["Moulding, caput", "Resolves in days"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [["SpO₂ (right hand and foot)", "Murmur or as screening " + LB.exp()],["Hip ultrasound", "Abnormal exam or risk factors (breech, family history)"],["Bilirubin", "Visible jaundice in first 24 h"],["Glucose", "Small, large, infant of diabetic mother"],["Hearing screen", "All (see newborn-hearing-screening)"]])}
` },

{ id: "staging", title: "Newborn check tool", html: `
<p>Tick abnormal findings: the tool lists what needs urgent action and what can wait.</p>
<div class="calc" data-calc="newborncheck"></div>
` },

{ id: "manage", title: "Doing the examination well", html: `
<ol><li>Wash hands; warm room and hands; parents present.${r(1)}</li><li>Review maternal, family and birth history (infection risk, hip risk, antenatal scan findings).${r(3)}</li><li>Heart and lungs first if quiet; then head-to-toe.${r(1)}</li><li>Weigh; plot on a growth chart.</li><li>Counsel on breastfeeding, warmth, cord care, vitamin K, vaccines and danger signs (IMNCI).${r(4)}</li><li>Document and arrange follow-up of any finding.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("vitamin_k"), "1 mg IM at birth (0.5 mg if < 1.5 kg) " + LB.exp()],[dr("hepb_vaccine"), "Birth dose"],[dr("chloramphenicol_eye"), "Eye prophylaxis per local policy " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Preterm and small babies: same check plus temperature, glucose and feeding (see preterm-child). Home births: examine at first contact ${LB.loc()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Day 1 discharge, soft murmur, pink, feeding", "SpO₂; if normal, review at day 3–5; teach warning signs"],["White pupil on red reflex", "Same-week eye referral (cataract/retinoblastoma)"],["Breech girl, hips stable", "Hip ultrasound at 4–6 weeks " + LB.exp()],["Weak femorals", "Urgent — coarctation"]])}
` },

{ id: "complications", title: "If missed", html: `
<p>Late DDH, amblyopia/blindness from cataract, collapse from duct-dependent heart disease, kernicterus.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8-week check (repeat eyes, heart, hips, testes); growth monitoring and immunisation (IMNCI).${r(2,4)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn check", [F.s("History + head-to-toe"), F.a, F.s("Eyes · heart · hips · testes"), F.a, F.b([["Normal", F.e("Counsel, 6–8 wk check")], ["Abnormal", F.e("Refer by urgency")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Feeling the palate only with a finger tip", "Missed posterior cleft", "Look with a light"],["Skipping femoral pulses", "Missed coarctation", "Always compare with brachial"],["No red reflex check", "Missed cataract", "Ophthalmoscope every baby"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four NIPE screening targets?", "Eyes, heart, hips, testes.")}
${qa("Intern/MO", "Absent red reflex — action?", "Urgent ophthalmology.")}
${qa("Specialist", "Why repeat at 6–8 weeks?", "Some conditions (murmurs, DDH, testes) appear or change later.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Physical examination of the newborn — via search summary.</li>
<li id="ref-2">UK NHS NIPE screening programme handbook (Mar 2025); GOV.UK screening leaflet — summaries.</li>
<li id="ref-3">patient.info Neonatal examination; USP teaching notes — summaries.</li>
<li id="ref-4">Ministry of Health Bhutan. Hospital-based IMNCI, 3rd edition, 2024.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Merck, NIPE"],["Bhutan IMNCI", "<span class='pass'>Read</span>", "Newborn module"],["Referral timings, oximetry", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "newborncheck"]], "qc")}
` }
]
});
