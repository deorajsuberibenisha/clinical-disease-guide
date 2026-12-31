/* Tardive dyskinesia — NEW (batch N-371, 22 Dec 2026). Related: antipsychotic-adverse-effects, schizophrenia, psychosis-adult, schizoaffective-disorder, dystonia, parkinsons-adult, tremor-adult, clozapine-monitoring, bipolar-adult, antipsychotic-overdose. Sources (search summaries): APA Practice Guideline for schizophrenia (guideline bundle — VMAT2 inhibitor for moderate–severe TD; consider in mild; hepatic/renal cautions; contraindications); CNS Spectrums 2025 "From assessment to intervention" (AIMS standard); PMC10941689; PubMed 34644461 (diagnostic and treatment fundamentals). Clinical features, risk factors, AIMS interval, anticholinergic harm, switching recalled, marked. Calculator: tdcalc. */
registerPage({
id: "tardive-dyskinesia",
title: "Tardive dyskinesia",
subtitle: "APA guideline (via search summary): moderate–severe or disabling antipsychotic-associated TD should be treated with a reversible VMAT2 inhibitor (valbenazine, deutetrabenazine); consider for mild TD by preference or impairment; tetrabenazine/deutetrabenazine contraindicated in hepatic impairment, valbenazine not for severe renal impairment; all VMAT2 inhibitors contraindicated with MAOIs, within 20 days of reserpine, or with active suicidality/untreated depression; AIMS is the standard screening tool. Recalled: late, often persistent involuntary movements — lip smacking, tongue protrusion, chewing, choreiform limb/trunk movements; risk — duration and dose, first-generation antipsychotics, older age, women, diabetes, metoclopramide; screen with AIMS at baseline and every 6–12 months; anticholinergics worsen TD; switching to clozapine or quetiapine can help; do not stop antipsychotic abruptly (withdrawal dyskinesia, relapse);",
age: "Adults on antipsychotics or metoclopramide", specs: ["psych","neuro"],
keywords: ["tardive dyskinesia","TD","involuntary mouth movements","lip smacking antipsychotic","orofacial dyskinesia","AIMS scale","valbenazine","deutetrabenazine","tetrabenazine","VMAT2 inhibitor","metoclopramide dyskinesia","withdrawal dyskinesia"],
related: ["antipsychotic-adverse-effects","schizophrenia","psychosis-adult","schizoaffective-disorder","dystonia","parkinsons-adult","tremor-adult","clozapine-monitoring","bipolar-adult","antipsychotic-overdose"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tardive dyskinesia is a late, often lasting movement disorder — lip smacking, chewing, tongue thrusting, grimacing, or writhing of the fingers, limbs or trunk — caused by months to years of antipsychotics or metoclopramide; examine for it with the AIMS scale before starting and every 6–12 months, stop anticholinergics (they make it worse), review the need for and choice of antipsychotic (consider clozapine or quetiapine), and refer moderate or disabling cases for a VMAT2 inhibitor such as valbenazine or deutetrabenazine.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Long antipsychotic use.</p></div>
<div><h4>Signs</h4><p>Orofacial movements.</p></div>
<div><h4>Screen</h4><p>AIMS 6–12 monthly.</p></div>
<div><h4>Stop</h4><p>Anticholinergics.</p></div>
<div><h4>Switch</h4><p>Clozapine/quetiapine.</p></div>
<div><h4>Treat</h4><p>VMAT2 inhibitor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, VMAT2 inhibitors are not available; prevention matters most — use the lowest effective antipsychotic dose, review long-term metoclopramide use, avoid routine trihexyphenidyl, and screen patients on depot antipsychotics at psychiatric clinic visits ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 20–30% of long-term first-generation and 5–7% of second-generation antipsychotic users (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Prolonged dopamine D2 blockade → receptor supersensitivity and maladaptive plasticity in the striatum.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Treating mild TD with VMAT2 inhibitors is a preference-based decision.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Orofacial: lip smacking, puckering, chewing, tongue protrusion, blinking.</li><li>Limbs and trunk: choreiform, athetoid movements, rocking.</li><li>Suppressed by voluntary action, worse with stress; absent in sleep.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute dystonia, akathisia, drug-induced parkinsonism, Huntington disease, Wilson disease, edentulous dyskinesia, stereotypies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AIMS examination; medication history (dose, duration, anticholinergics, metoclopramide).</li><li>If atypical: copper/caeruloplasmin, thyroid, glucose, family history, MRI.</li></ul>
` },

{ id: "staging", title: "TD tool", html: `
<p>Enter findings: the tool suggests next steps.</p>
<div class="calc" data-calc="tdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm diagnosis; stop anticholinergics if no parkinsonism.${r(1,2)}</li><li>Reduce antipsychotic dose if possible or switch to clozapine/quetiapine.</li><li>Moderate–severe/disabling: VMAT2 inhibitor (valbenazine, deutetrabenazine; tetrabenazine with depression monitoring).</li><li>Stop metoclopramide.</li><li>Clonazepam or Ginkgo biloba have limited evidence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Possible switch to ${dr("risperidone")}/${dr("olanzapine")} has little benefit — clozapine or quetiapine preferred; avoid ${dr("haloperidol")} where possible. VMAT2 inhibitors are specialist medicines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: higher risk even with short exposure.</li><li>Pregnancy: reassess need for antipsychotics; VMAT2 data limited.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lip smacking on haloperidol depot for 10 years", "AIMS, stop anticholinergic, consider switch"],["Dyskinesia after stopping antipsychotic", "Withdrawal dyskinesia — often settles"],["Elderly on metoclopramide for 2 years", "Stop it; monitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stigma, social withdrawal, dysphagia, dental and respiratory problems, falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>AIMS every 6–12 months (3–6 months if high risk).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal movements on antipsychotic", [F.s("AIMS; exclude other causes"), F.a, F.d("Moderate–severe or disabling?"), F.b([["Yes", F.e("VMAT2 inhibitor; review antipsychotic")], ["No", F.e("Review dose/choice; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Adding trihexyphenidyl", "Worsens TD", "Stop anticholinergics"],["Stopping antipsychotic abruptly", "Relapse, withdrawal dyskinesia", "Planned change"],["No baseline AIMS", "Cannot track", "Examine before starting"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic movements?", "Orofacial dyskinesia — lip smacking, chewing.")}
${qa("Intern/MO", "Drug class to stop?", "Anticholinergics.")}
${qa("Specialist", "First-line treatment for disabling TD?", "VMAT2 inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">APA guideline bundle — TD recommendations (via search summary). <a href="https://eguideline.guidelinecentral.com/i/1313488/3" target="_blank" rel="noopener">APA</a></li>
<li id="ref-2">Evidence-based approaches in TD, CNS Spectrums 2025 (via search summary). <a href="https://www.cambridge.org/core/product/C2BBA94D0B540DDF0DDF91ED92B7FA61" target="_blank" rel="noopener">Cambridge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["VMAT2 recommendations, cautions", "<span class='warn'>Search summary</span>", "APA"],["Prevalence, AIMS interval, switching", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tdcalc"]], "qc")}
` }
]
});
