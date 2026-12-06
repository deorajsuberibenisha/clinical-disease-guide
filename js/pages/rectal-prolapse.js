/* Rectal prolapse and procidentia — adults and children. NEW disease (batch N-62, 6 Dec 2026).
   Sources read: Merck Manual Professional, Rectal Prolapse and Procidentia (Parswa Ansari, full review Jan 2025: painless protrusion;
   procidentia = full thickness; transient mucosal prolapse in normal infants; adults persists; most procidentia in women > 60;
   protrusion with straining/walking, bleeding, frequent incontinence; examine standing/squatting and straining; circumferential folds vs
   radial haemorrhoid folds; reduced sphincter tone; sigmoidoscopy/colonoscopy/barium enema; consider spinal cord lesions; children —
   remove causes of straining, strapping buttocks; adults usually surgery: mucosal excision, rectopexy, perineal Delorme/Altemeier).
   MedlinePlus 001132 Rectal prolapse (causes incl. cystic fibrosis, worms, long-term diarrhoea in children < 6; manual reduction with warm
   wet cloth in knee-chest position; colonoscopy, anaemia test, defecography; adults cure is surgery). NEML 2025; STG worm treatment. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "rectal-prolapse",
title: "Rectal Prolapse & Procidentia",
subtitle: "The rectum protrudes through the anus — common and usually self-limiting in young children (look for worms, diarrhoea and cystic fibrosis), but in adults, especially older women, it persists and usually needs surgery.",
age: "Children under 6 and older adults", specs: ["surg", "gi", "paeds"],
keywords: ["rectal prolapse", "procidentia", "prolapsed rectum", "something coming out of the anus", "rectopexy", "Delorme", "prolapse in children worms"],
related: ["faecal-incontinence", "haemorrhoids-adult", "worms-child", "cystic-fibrosis", "constipation-child", "solitary-rectal-ulcer"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rectal prolapse is painless protrusion of the rectum through the anus; procidentia is full-thickness prolapse ${r(1)}.</p>
<div class="glance">
<div><h4>Children</h4><p>Usually under 6; treat the cause (straining, diarrhoea, worms, cystic fibrosis) ${r(2)}.</p></div>
<div><h4>Adults</h4><p>Mostly women over 60; persists and worsens; usually surgery ${r(1)}.</p></div>
<div><h4>Tell from piles</h4><p>Circumferential mucosal folds (haemorrhoids have radial folds) ${r(1)}.</p></div>
<div><h4>Now</h4><p>Reduce gently with a warm wet cloth, patient on the side or knee-chest ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutanese children, worm infestation and diarrhoea are common causes — treat with ${D("albendazole", "albendazole")} as in the worms page and correct the diarrhoea. Rectopexy is done at JDWNRH and regional referral hospitals.</p>${LB.loc()}`)}
` },
{ id: "overview", title: "Types and causes", html: `${tbl(["Type", "Detail"], [
["Mucosal (partial)", "Only the lining protrudes; transient in normal infants " + r(1, 2)],
["Procidentia (complete)", "Whole thickness of the rectum; cause unclear; mostly women > 60 " + r(1)],
["Child causes", "Straining with hard stools, long-term diarrhoea, worms, cystic fibrosis, birth defects " + r(2)],
["Adult causes", "Constipation, pelvic-floor muscle or nerve problems, chronic cough " + r(2) + "; consider spinal cord lesions " + r(1)]
])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Prolapse", [F.s("Weak pelvic floor and sphincter, straining"), F.a, F.e("Rectum telescopes through the anus"), F.a, F.e("Bleeding, mucus, incontinence")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Point", "Merck", "MedlinePlus", "This guide"], [
["Children", "Remove causes of straining; strap buttocks together between stools", "Treat the cause; laxatives for dry stools; surgery if it continues", "Treat cause; strapping optional"],
["Adults", "Usually surgery (rectopexy or perineal operation)", "Surgery is the only cure", "Refer for surgery"]
])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Protrusion", "On straining, walking or standing " + r(1)], ["Appearance", "Reddish mass after a bowel movement " + r(2)], ["Bleeding, incontinence", "Frequent " + r(1)], ["Pain", "Uncommon unless incarcerated " + r(1)]])}
<h3>The typical patient</h3><p>A 3-year-old from Dagana has a red mass from the anus after stools for 2 weeks, with diarrhoea and worms seen in the stool. Reduce it with a warm wet cloth, treat the worms and diarrhoea, avoid straining; most resolve ${r(2)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Prolapsed haemorrhoids", "Radial folds, separate cushions " + r(1)], ["Rectal polyp", "Pedunculated mass, not circumferential"], ["Intussusception", "Ill child, abdominal pain, red-currant stool"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Examine standing or squatting while straining ${r(1)}.</li><li>Sigmoidoscopy or colonoscopy to look for other disease (adults) ${r(1, 2)}.</li><li>Haemoglobin if bleeding; defecography in selected cases ${r(2)}.</li><li>Children with recurrent prolapse: stool for worms; sweat test for cystic fibrosis ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Plan by age", html: `<div class="calc" data-calc="prolapseplan"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Reduce the prolapse gently: warm, wet cloth, patient on the side in knee-chest position ${r(2)}.</li><li>Children: remove causes of straining (laxative for hard stools, treat diarrhoea and worms); strapping the buttocks between stools helps ${r(1, 2)}.</li><li>Adults: mucosal prolapse — excision; procidentia — rectopexy if fit for laparotomy, otherwise perineal operations (Delorme, Altemeier) ${r(1)}.</li><li>Urgent surgical review if it cannot be reduced or turns dark (incarceration) ${LB.exp()}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `<ul><li>${D("lactulose", "Lactulose")} for hard stools; ${D("albendazole", "albendazole")} for worms.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children: worms, diarrhoea, cystic fibrosis ${r(2)}.</li><li>Older women: procidentia with incontinence ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Recurrent prolapse in a thin child with chest infections", "Sweat test (cystic fibrosis)"], ["70-year-old woman with prolapse and soiling", "Colonoscopy; surgical referral"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Bleeding, ulceration, incontinence, incarceration ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Children: review after treating the cause; refer if it persists ${r(2)}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Rectal prolapse", [F.s("Reduce gently"), F.a, F.b([["Child", F.ok("Treat straining, diarrhoea, worms; CF if recurrent")], ["Adult", F.e("Colonoscopy; surgery")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Calling it haemorrhoids", "Look for circumferential folds"], ["Operating on children first", "Treat the cause"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "How do you distinguish procidentia from haemorrhoids?", "Procidentia has circumferential mucosal folds.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Ansari P. Rectal Prolapse and Procidentia. Merck Manual Professional Version, full review January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/rectal-prolapse-and-procidentia" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Rectal prolapse (article 001132). <a href="https://medlineplus.gov/ency/article/001132.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck + MedlinePlus</span>"], ["CF sweat test advice", "<span class='unv'>Expert opinion</span>"]], "qc")}` }
]
});
})();
