/* Anticholinergic burden and drug-induced cognitive harm — NEW (batch N-270, 22 Dec 2026). Related: polypharmacy-deprescribing, delirium-adult, dementia-adult, falls-older-adults, anticholinergic-toxidrome, urinary-incontinence-adult, frailty, constipation-adult, xerostomia, glaucoma. Sources: no search run for this topic this batch — content recalled from AGS Beers Criteria (2023 update), STOPP/START v3 (2023), Boustani ACB scale (2008), Coupland CAC, et al. Anticholinergic drug exposure and dementia risk (JAMA Intern Med 2019), NICE NG123/CG171 (bladder antimuscarinics and cognitive impairment), marked. Calculator: acbcalc. */
registerPage({
id: "anticholinergic-burden",
title: "Anticholinergic burden and drug-induced cognitive harm",
subtitle: "Many common medicines block muscarinic acetylcholine receptors. Their effects add up (cumulative anticholinergic burden), especially in older adults and people with dementia. Effects: Central: confusion, delirium, memory impairment, falls, sedation; long-term strong use is associated with increased dementia risk (observational studies); Peripheral: dry mouth (caries), constipation, urinary retention, blurred vision, angle-closure glaucoma, tachycardia, reduced sweating (heat illness); Common culprits (strong anticholinergic activity): Bladder antimuscarinics (oxybutynin, tolterodine, solifenacin); Tricyclic antidepressants (amitriptyline, imipramine), paroxetine; First-generation antihistamines (chlorphenamine, promethazine, hydroxyzine, diphenhydramine); Antipsychotics (clozapine, olanzapine, chlorpromazine); Antispasmodics (hyoscine, dicycloverine); Antiparkinsonian anticholinergics (trihexyphenidyl, procyclidine); Some antiemetics (prochlorperazine), muscle relaxants, carbamazepine; Many others (furosemide, codeine, ranitidine, warfarin, digoxin, prednisolone) have weak activity that adds up. Tools: Anticholinergic Cognitive Burden (ACB) scale (each drug scored 1–3; total of 3 or more is clinically relevant), Anticholinergic Effect on Cognition (AEC), the Anticholinergic Drug Scale, and the medichec tool. The Beers Criteria (AGS 2023) and STOPP/START flag strong anticholinergics in older adults. Management: Review all medicines at every medication review, after falls, delirium or cognitive decline, and before a dementia diagnosis; Calculate the ACB score; Deprescribe or switch: mirabegron or vibegron for overactive bladder (or bladder training); SSRIs or mirtazapine instead of TCAs for depression; non-sedating antihistamines (cetirizine, loratadine); paracetamol or topical agents instead of amitriptyline for pain where possible; lower-burden antipsychotics; Taper drugs that can cause withdrawal (TCAs, antipsychotics) slowly; Avoid combining anticholinergics with cholinesterase inhibitors (opposing actions; the \"prescribing cascade\"); Anticholinergic toxicity (overdose) is a separate emergency (see anticholinergic toxidrome).",
age: "Older adults (all ages at risk)", specs: ["medicine","psych"],
keywords: ["anticholinergic burden","anticholinergic cognitive burden scale ACB","anticholinergic drugs dementia risk","oxybutynin confusion elderly","tricyclic antidepressant falls older adults","first generation antihistamine older adults","Beers criteria anticholinergic","STOPP START anticholinergic","deprescribing anticholinergics","mirabegron alternative","cholinesterase inhibitor anticholinergic cascade","medication review delirium falls"],
related: ["polypharmacy-deprescribing","delirium-adult","dementia-adult","falls-older-adults","anticholinergic-toxidrome","urinary-incontinence-adult","frailty","constipation-adult","xerostomia","glaucoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Add up anticholinergic load (ACB score ≥ 3 matters) in older adults: it causes confusion, delirium, falls, constipation, retention and possibly dementia; common culprits are oxybutynin, amitriptyline, paroxetine, chlorphenamine/promethazine and some antipsychotics; deprescribe or switch (mirabegron, SSRIs, non-sedating antihistamines) and never pair with cholinesterase inhibitors without good reason.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Score</h4><p>ACB ≥ 3.</p></div>
<div><h4>Brain</h4><p>Delirium, falls.</p></div>
<div><h4>Body</h4><p>Retention, constipation.</p></div>
<div><h4>Culprits</h4><p>Oxybutynin, TCAs.</p></div>
<div><h4>Switch</h4><p>Mirabegron, SSRI.</p></div>
<div><h4>Cascade</h4><p>Avoid + ChEI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chlorphenamine and promethazine (cough and cold remedies), amitriptyline and hyoscine are widely available and often used by older people — review these at NCD and geriatric clinics, especially after falls or confusion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A modifiable cause of cognitive and functional decline ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Muscarinic blockade; ageing reduces cholinergic reserve and increases blood–brain barrier permeability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which scale to use; causality for dementia risk.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Confusion, falls, dry mouth, constipation, retention, blurred vision.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dementia progression, delirium from other causes, depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Medication list (including OTC); bladder scan; cognitive screen.</li></ul>
` },

{ id: "staging", title: "ACB score calculator", html: `
<p>Enter numbers of drugs by ACB score: the tool totals and advises.</p>
<div class="calc" data-calc="acbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Review, deprescribe, switch, monitor.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Culprits: ${dr("amitriptyline")}, ${dr("promethazine")}, oxybutynin, chlorphenamine, paroxetine; alternatives: ${dr("cetirizine")}, mirabegron, SSRIs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: avoid strong anticholinergics.</li><li>Parkinson's: trihexyphenidyl worsens cognition — avoid in older patients.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["84-year-old on oxybutynin, new confusion", "Stop oxybutynin; bladder training/mirabegron"],["Donepezil plus solifenacin", "Prescribing cascade — review"],["Amitriptyline 50 mg for sleep in 78-year-old", "Taper, sleep hygiene/CBT-I"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delirium, falls, fractures, retention, heat illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual (or more frequent) medication review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older patient medication review", [F.s("Calculate ACB score"), F.a, F.d("≥ 3?"), F.b([["Yes", F.e("Deprescribe/switch highest-scoring drugs")], ["No", F.e("Monitor, avoid adding")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring OTC sleep/cold medicines", "Hidden burden", "Ask about OTC"],["Oxybutynin in dementia", "Worse cognition", "Mirabegron/behavioural"],["Abrupt TCA stop", "Withdrawal", "Taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Clinically relevant ACB total?", "≥ 3.")}
${qa("Intern/MO", "OAB drug without anticholinergic effect?", "Mirabegron.")}
${qa("Specialist", "Classic prescribing cascade?", "Cholinesterase inhibitor → incontinence → antimuscarinic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Geriatrics Society. Beers Criteria (2023) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/37139824/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Coupland CAC, et al. Anticholinergic drug exposure and dementia risk (JAMA Intern Med 2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31233095/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">O'Mahony D, et al. STOPP/START version 3 (2023) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/37256475/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Culprits, scales, alternatives", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "acbcalc"]], "qc")}
` }
]
});
