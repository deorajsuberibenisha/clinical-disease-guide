/* Coarctation of the aorta — NEW (batch N-375, 22 Dec 2026). Related: chd-child, htn-child, neoshock-child, achd-adult, sex-chromosome-disorders, secondary-hypertension-approach, valvular-heart-disease, newborn-examination, hf-child, sah-adult. Sources (search summaries): Coarctation reviews (PMC3780346, PMC4710863 — gradient > 20 mmHg, echo first-line, PGE1, surgery vs balloon vs stent, long-term hypertension 25–68%, lifelong surveillance); MSD Manual coarctation; CHP coarctation review. Presentations, associations, examination tips recalled, marked. Calculator: coacalc. */
registerPage({
id: "coarctation-of-aorta",
title: "Coarctation of the aorta",
subtitle: "Arm–leg systolic gradient > 20 mmHg is the usual threshold for significant coarctation; collaterals can make the gradient look smaller; transthoracic echo is first-line, CT/MR angiography for anatomy; critical neonatal coarctation — start prostaglandin E1 to reopen the duct; surgery preferred for native coarctation in infants; balloon angioplasty for recoarctation (native balloon has more recoarctation and aneurysm); stents improve results in older children/adults; long-term hypertension in 25–68% (less if repaired early), use ambulatory BP; lifelong surveillance for recoarctation and aneurysm (reviews PMC3780346, PMC4710863, MSD; via search summary). Recalled: neonates present in shock (collapse, absent femoral pulses, acidosis) when duct closes at day 2–14; older children/adults — hypertension in arms, weak/delayed femoral pulses (radio-femoral delay), headache, leg claudication, murmur at back; associations — bicuspid aortic valve, Turner syndrome, berry aneurysms; always feel femoral pulses in newborn check and in young hypertensives; four-limb BP; pre/post-ductal saturations;",
age: "Newborns to adults", specs: ["paeds","cardio","neo"],
keywords: ["coarctation of aorta","CoA","absent femoral pulses","radio-femoral delay","neonatal shock duct closure","hypertension young person","arm leg blood pressure difference","Turner syndrome coarctation","bicuspid aortic valve coarctation","rib notching"],
related: ["chd-child","htn-child","neoshock-child","achd-adult","sex-chromosome-disorders","secondary-hypertension-approach","valvular-heart-disease","newborn-examination","hf-child","sah-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A narrowing of the aorta can make a newborn collapse in shock in the first two weeks as the duct closes (grey, breathless, no femoral pulses) — start a prostaglandin infusion and refer urgently — or show up later as high blood pressure in the arms with weak, delayed leg pulses; measure blood pressure in the right arm and a leg (a difference over 20 mmHg is significant), confirm with echo, repair surgically or with a balloon/stent, and keep checking blood pressure for life.${r(1,2)}</p>
<div class="glance">
<div><h4>Newborn</h4><p>Shock, no femorals.</p></div>
<div><h4>Older</h4><p>Arm hypertension.</p></div>
<div><h4>Test</h4><p>Arm–leg BP.</p></div>
<div><h4>&gt; 20</h4><p>Significant.</p></div>
<div><h4>Neonate</h4><p>PGE1.</p></div>
<div><h4>Lifelong</h4><p>BP checks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, feel femoral pulses at every newborn and 6-week check and measure arm and leg BP in any young person with hypertension; neonates in shock need PGE1 (where available at JDWNRH NICU) and urgent referral for surgery abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 5–8% of congenital heart disease; male predominance (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Narrowing near the ductus raises upper-body pressure and reduces lower-body flow; collaterals develop if slow onset.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Balloon versus surgery for native coarctation; stent timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neonate: poor feeding, tachypnoea, shock, metabolic acidosis, weak femorals, lower-limb saturation lower.</li><li>Child/adult: arm hypertension, headaches, nosebleeds, leg fatigue, radio-femoral delay, systolic murmur over the back.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, inborn error of metabolism, hypoplastic left heart, interrupted arch; essential or renal hypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Four-limb BP; pre- and post-ductal saturations.</li><li>Echo; CT/MR angiography; ECG (LVH); X-ray (rib notching in older).</li><li>Check for bicuspid valve; karyotype in girls (Turner).</li></ul>
` },

{ id: "staging", title: "Coarctation tool", html: `
<p>Enter BPs: the tool calculates the gradient and urgency.</p>
<div class="calc" data-calc="coacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Neonatal shock: PGE1, ventilation, inotropes, correct acidosis; urgent surgery.${r(1,2)}</li><li>Child/adult: surgical repair or balloon/stent depending on age and anatomy.</li><li>Treat hypertension (beta-blocker, ACE inhibitor).</li><li>Lifelong: BP, imaging for recoarctation/aneurysm.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alprostadil (PGE1) in neonates; ${dr("enalapril")}, ${dr("metoprolol")} for hypertension.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Turner syndrome: screen all.</li><li>Pregnancy after repair: BP and aortic monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["10-day-old grey, no femoral pulses", "PGE1, resuscitate, transfer"],["Teen BP 160/90 arms, weak femorals", "Leg BP, echo"],["Repaired adult, BP rising", "Imaging for recoarctation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, stroke, aortic dissection, aneurysm, endocarditis, premature coronary disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly BP (ambulatory if borderline); imaging every 3–5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Weak femoral pulses", [F.s("Arm and leg BP"), F.a, F.d("Gradient > 20 or neonatal shock?"), F.b([["Yes", F.e("Echo; PGE1 if neonate; refer")], ["No", F.e("Re-examine; echo if doubt")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not feeling femoral pulses", "Missed coarctation", "Every newborn check"],["Labelling young hypertension as essential", "Missed cause", "Leg BP"],["Stopping follow-up after repair", "Late hypertension, aneurysm", "Lifelong review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Radio-femoral delay.")}
${qa("Intern/MO", "Neonatal emergency drug?", "Prostaglandin E1.")}
${qa("Specialist", "Associated syndrome?", "Turner syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Coarctation of the aorta review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3780346/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual — Coarctation (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/coarctation-of-the-aorta" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gradient, echo, repair options, HTN", "<span class='warn'>Search summary</span>", "Reviews"],["Presentations, associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "coacalc"]], "qc")}
` }
]
});
