/* Occupational and work-related asthma — NEW (batch N-223, 22 Dec 2026). Related: asthma-adult, occupational-health, spirometry-interpretation, hypersensitivity-pneumonitis, pneumoconiosis-silicosis, allergic-rhinitis, copd-adult, food-allergy, household-air-pollution, smoke-inhalation. Sources (search summaries): Occupational asthma guidance (RCP/BOHRF concise guidance on diagnosis, management and prevention of occupational asthma; NHS Scotland Right Decisions BTS/NICE/SIGN 244 occupational asthma; ACOEM occupational asthma guideline 2020; Thorax 2007 thx.2007.083444; Prim Care Respir J pcrj2004122; CDC NIOSH diagnosing work-related asthma; PMC4954103; PMC3716794; AAFP 2001; CDC stacks 231425): serial PEF at least 4 readings/day at and away from work for at least 3 weeks, only useful while exposed; diagnosis usually without specific bronchial provocation; relocation away from exposure as soon as diagnosis confirmed, ideally within 12 months of first symptoms; ~2/3 never fully recover, ~3/4 persistent BHR, ~1/3 unemployed up to 6 years; work-aggravated asthma distinct. Proportion, agents, RADS, OASYS, prevention recalled, marked. Calculator: oacalc. */
registerPage({
id: "occupational-asthma",
title: "Occupational and work-related asthma",
subtitle: "Work-related asthma includes occupational asthma (OA: asthma caused by the workplace) and work-exacerbated asthma (pre-existing asthma worsened by work). It accounts for about 10–25% of adult-onset asthma. Sensitiser-induced OA (latent period of months to years): High-molecular-weight agents: flour and grain (bakers), latex (healthcare), animal proteins (lab workers), enzymes, wood dust (red cedar); Low-molecular-weight agents: isocyanates (spray painting, foams), glutaraldehyde, colophony (soldering), persulphates (hairdressing), acid anhydrides, platinum salts; Irritant-induced asthma (RADS) follows a single high-level exposure (chlorine, ammonia). Clues: adult-onset or worsening asthma; symptoms that improve on rest days or holidays; rhinitis or conjunctivitis preceding asthma; and the occupation. Ask every adult with new asthma about their job. Diagnosis (BOHRF/RCP, BTS/SIGN), done while still exposed: Confirm asthma (spirometry, reversibility, FeNO); Serial peak flow at least 4 times a day for 3–4 weeks, covering work and rest periods, analysed with OASYS; Specific IgE or skin prick tests for HMW agents; non-specific bronchial hyper-responsiveness at and away from work; Specific inhalation challenge in specialist centres; Management: early complete removal from exposure, ideally within 12 months of the first symptoms, gives the best chance of recovery. Respiratory protection or reduced exposure is less effective. Standard asthma treatment. Prognosis is often poor: about two-thirds never fully recover and around one-third are unemployed years later. Notify, advise on compensation, and screen co-workers. Prevention: substitution, engineering controls, health surveillance.",
age: "Adults (workers)", specs: ["resp","ph"],
keywords: ["occupational asthma","work-related asthma","work-exacerbated asthma","serial peak flow work","OASYS","isocyanates asthma","baker's asthma","latex allergy asthma","RADS","irritant-induced asthma","sensitiser","adult-onset asthma occupation"],
related: ["asthma-adult","occupational-health","spirometry-interpretation","hypersensitivity-pneumonitis","pneumoconiosis-silicosis","allergic-rhinitis","copd-adult","food-allergy","household-air-pollution","smoke-inhalation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask every adult with new or worsening asthma about work; confirm with serial peak flows (≥ 4/day for ≥ 3 weeks at and away from work); remove from exposure early (ideally within 12 months) — outcomes are otherwise poor.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Better on holidays.</p></div>
<div><h4>Agents</h4><p>Flour, isocyanates, latex.</p></div>
<div><h4>Test</h4><p>Serial PEF.</p></div>
<div><h4>Do</h4><p>Remove exposure early.</p></div>
<div><h4>Prognosis</h4><p>2/3 persist.</p></div>
<div><h4>Prevent</h4><p>Substitution, controls.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Relevant exposures in Bhutan include wood dust (carpentry, sawmills), spray painting in garages, flour in bakeries, cement and stone dust, and latex in healthcare — record occupation in every asthma assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest occupational lung disease in industrialised countries ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IgE-mediated (HMW) or non-IgE (LMW) sensitisation; irritant airway injury in RADS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of specific inhalation challenge.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Wheeze, cough, breathlessness linked to work; rhinitis first.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Work-exacerbated asthma, hypersensitivity pneumonitis, COPD, vocal cord dysfunction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spirometry, serial PEF (OASYS), FeNO.</li><li>Specific IgE/skin prick, BHR testing.</li></ul>
` },

{ id: "staging", title: "OA tool", html: `
<p>Enter PEF data: the tool estimates work effect.</p>
<div class="calc" data-calc="oacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove from exposure early.${r(1)}</li><li>Standard asthma treatment.</li><li>Occupational health, compensation, co-worker screening.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("beclometasone")}; ${dr("montelukast")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Healthcare workers: latex-free policies.</li><li>Young apprentices: early surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baker with new asthma, better on leave", "Serial PEF while working, refer"],["Worker afraid of job loss", "Discuss redeployment, rights"],["Already off work", "PEF not useful — IgE/history, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent asthma, job loss, financial hardship.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor after removal; occupational health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult-onset asthma", [F.s("Ask about occupation"), F.a, F.d("Work-related pattern?"), F.b([["Yes", F.e("Serial PEF while exposed, refer")], ["No", F.e("Standard asthma care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about job", "Missed diagnosis", "Always ask"],["Advising masks only", "Ongoing sensitisation", "Remove exposure"],["Stopping work before testing", "Hard to confirm", "Test while exposed"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key history clue?", "Improvement away from work.")}
${qa("Intern/MO", "PEF protocol?", "≥ 4/day, ≥ 3 weeks, at and away from work.")}
${qa("Specialist", "Best outcome factor?", "Early complete removal from exposure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCP/BOHRF. Concise guidance on occupational asthma (via search summary). <a href="https://www.rcp.ac.uk/media/uglet3i4/concise_guidance_diagnosis_management_and_prevention_of_occupational_asthma.pdf" target="_blank" rel="noopener">RCP</a></li>
<li id="ref-2">NHS Scotland. Occupational asthma (BTS/SIGN pathway) (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/asthma-pathway-bts-nice-sign-sign-244/occupational-asthma/" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-3">CDC NIOSH. Diagnosing work-related asthma (via search summary). <a href="https://www.cdc.gov/niosh/topics/asthma/diagnosis.html" target="_blank" rel="noopener">CDC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PEF protocol, removal timing, prognosis, WEA", "<span class='warn'>Search summary</span>", "RCP/BTS/ACOEM"],["Agents, RADS, OASYS, prevention", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "oacalc"]], "qc")}
` }
]
});
