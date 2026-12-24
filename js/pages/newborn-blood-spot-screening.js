/* Newborn blood spot (heel prick) screening — NEW (batch N-357, 22 Dec 2026). Related: phenylketonuria, cystic-fibrosis, inborn-errors-metabolism, sickle-cell-disease, beta-thalassaemia, thyroid-child, congenital-adrenal-hyperplasia, newborn-hearing-screening, cchd-pulse-oximetry-screening, newborn-examination. Sources (search summaries): UK NHS Newborn blood spot screening — health professional handbook (repeat samples), pathway requirements specification and Guidelines for newborn blood spot sampling (day 5 sampling, day of birth = day 0; repeat for < 32 weeks CHT and SCD; ≥ 3 clear days after last transfusion for CF, CHT, IMD; avoidable repeat within 72 h; borderline CHT repeat 7–10 days); Minnesota and Vermont collection timing guidance (24–48 h; repeat if < 24 h at 48–72 h; transfusion rules); Alberta (24–72 h, close to 24 h); NHS Scotland bloodspot sampling guidelines 2026. Confirmatory action, symptomatic infant, technique, consent recalled, marked. Calculator: nbscalc. */
registerPage({
id: "newborn-blood-spot-screening",
title: "Newborn blood spot (heel prick) screening",
subtitle: "Dried blood spot screening for congenital hypothyroidism, PKU and other inherited metabolic disorders, cystic fibrosis, sickle cell disease and others (panels vary by country) (via search summary). Timing: England: day 5; Many US and Canadian programmes: 24–48 or 24–72 h; Repeat a sample: If taken before 24 h; If preterm under 32 weeks (CHT, sickle cell); 3 clear days after the last transfusion (CF, CHT, IMD); For a borderline TSH: 7–10 days after the first sample; Recalled: A positive screen is not a diagnosis; act quickly on confirmatory tests (CHT: start levothyroxine within 2 weeks); A normal screen does not exclude disease in a symptomatic infant; Fill all circles fully from one drop each; Obtain consent and give parents information;",
age: "Newborns", specs: ["neo","paeds","ph"],
keywords: ["newborn blood spot","heel prick test","Guthrie test","congenital hypothyroidism screening","phenylketonuria screening","cystic fibrosis screening","sickle cell screening","MCAD deficiency","repeat sample preterm","transfusion repeat","dried blood spot","inherited metabolic disease"],
related: ["phenylketonuria","cystic-fibrosis","inborn-errors-metabolism","sickle-cell-disease","beta-thalassaemia","thyroid-child","congenital-adrenal-hyperplasia","newborn-hearing-screening","cchd-pulse-oximetry-screening","newborn-examination"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Take the heel-prick blood spot at the time your programme sets (day 5 in England, 24–72 hours in many others) after consent, filling each circle with one free-flowing drop, and arrange a repeat when the first sample was early (before 24 hours), the baby was born before 32 weeks, or received a transfusion (wait 3 clear days); a positive screen needs same-week confirmatory testing and referral, and a normal screen never excludes disease in an unwell baby.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>Day 5 / 24–72 h.</p></div>
<div><h4>Preterm</h4><p>&lt;32 wk repeat.</p></div>
<div><h4>Transfused</h4><p>3 clear days.</p></div>
<div><h4>Early</h4><p>&lt;24 h repeat.</p></div>
<div><h4>Positive</h4><p>Confirm fast.</p></div>
<div><h4>Unwell baby</h4><p>Test anyway.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, newborn screening coverage is still developing (congenital hypothyroidism has been the main target) — check current availability and send symptomatic infants for direct testing rather than waiting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Panels range from a few to over 30 conditions (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early detection before irreversible harm (brain damage in CHT/PKU, metabolic crisis in MCADD).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sampling day and panel.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Most affected babies look well at screening.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>False positives (prematurity, TPN, transfusion, early sample).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Confirmatory: venous TFT, amino acids, sweat test/genetics, Hb electrophoresis.</li></ul>
` },

{ id: "staging", title: "Blood spot tool", html: `
<p>Enter sampling details: the tool says whether a repeat is needed.</p>
<div class="calc" data-calc="nbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent referral on positive screen.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Levothyroxine for confirmed CHT (specialist dosing).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>NICU babies: protocolised repeats.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Parents decline", "Document informed decision"],["Transfused before sample", "Take pre-transfusion sample if possible; repeat"],["Unwell neonate, normal screen", "Investigate directly"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed results, missed babies (transfer, home birth).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Track results for every baby.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blood spot screening", [F.s("Consent; sample at set age"), F.a, F.d("Early, preterm or transfused?"), F.b([["Yes", F.e("Schedule repeat")], ["No", F.e("Track result")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Layering drops", "Invalid sample", "One drop per circle"],["No repeat after transfusion", "False negative", "3 clear days"],["Falsely reassured by normal screen", "Missed disease", "Test if unwell"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "England sampling day?", "Day 5.")}
${qa("Intern/MO", "After transfusion?", "Repeat after 3 clear days.")}
${qa("Specialist", "Preterm < 32 weeks?", "Repeat for CHT and SCD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS newborn blood spot repeat samples (via search summary). <a href="https://www.gov.uk/government/publications/health-professional-handbook-newborn-blood-spot-screening/4-repeat-blood-samples" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-2">NHS blood spot pathway requirements (via search summary). <a href="https://www.gov.uk/government/publications/newborn-blood-spot-screening-pathway-requirements-specification/newborn-blood-spot-screening-pathway-requirements-specification" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-3">Minnesota newborn screening collection (via search summary). <a href="https://www.health.state.mn.us/people/newbornscreening/providers/collection.html" target="_blank" rel="noopener">MDH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Timing, repeats", "<span class='warn'>Search summary</span>", "UK/US programmes"],["Confirmation, technique", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nbscalc"]], "qc")}
` }
]
});
