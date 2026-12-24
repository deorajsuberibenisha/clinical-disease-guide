/* Prosthetic heart valves: anticoagulation and follow-up — NEW (batch N-365, 22 Dec 2026). Related: warfarin-inr-management, doac-management, endocarditis-adult, endocarditis-prophylaxis, valvular-heart-disease, mitral-stenosis, bicuspid-aortic-valve, rhd-adult, af-adult, aortic-regurgitation. Sources (search summaries): 2017 AHA/ACC VHD focused update clinician tool (mechanical aortic INR 2.5, or 3.0 with risk factors; On-X 1.5–2.0 after 3 months; DOACs Class III: Harm in mechanical valves); CHEST guideline via ACC 2015 article (aortic 2.5 range 2–3; mitral 3.0 range 2.5–3.5; both 3.0; mitral bioprosthesis VKA 3 months); PMC4315795 "Anticoagulation in patients with mechanical heart valves: follow the guidelines!"; MSD/Merck Overview of cardiac valvular disorders (warfarin only oral anticoagulant for mechanical; bioprosthetic 3–6 months VKA then aspirin; pregnancy trade-off); Indian consensus 2019 (aortic with risk 2.5–3.5). Prophylaxis, red flags, haemolysis, bridging recalled, marked. Calculator: valvecalc. */
registerPage({
id: "prosthetic-heart-valves",
title: "Prosthetic heart valves: anticoagulation and follow-up",
subtitle: "Mechanical valves need warfarin; DOACs are harmful (Class III: Harm). Via search summary. INR target: Mechanical aortic: 2.5, or 3.0 with risk factors (AF, previous thromboembolism, LV dysfunction, hypercoagulability); Mechanical mitral: 3.0 (2.5–3.5); On-X aortic: 1.5–2.0 may be used after 3 months; Bioprosthetic: VKA for 3–6 months (especially mitral), then aspirin. Pregnancy with a mechanical valve: balance warfarin embryopathy against valve thrombosis (specialist). Recalled: Endocarditis prophylaxis for dental procedures; New murmur, embolism or breathlessness: echo for thrombosis or dysfunction; Haemolysis; Bridging for surgery (mechanical mitral, older valves);",
age: "Adults (and children) after valve replacement", specs: ["cardio","medicine"],
keywords: ["prosthetic heart valve","mechanical valve","warfarin INR target","DOAC contraindicated","bioprosthetic valve","valve thrombosis","endocarditis prophylaxis","bridging anticoagulation","On-X valve","pregnancy mechanical valve","TAVI","haemolysis valve"],
related: ["warfarin-inr-management","doac-management","endocarditis-adult","endocarditis-prophylaxis","valvular-heart-disease","mitral-stenosis","bicuspid-aortic-valve","rhd-adult","af-adult","aortic-regurgitation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mechanical heart valves need lifelong warfarin — never a DOAC — with an INR target of about 2.5 for an aortic valve without risk factors and 3.0 for a mitral valve or an aortic valve with atrial fibrillation, previous embolism or poor ventricle; tissue valves need only a few months of anticoagulation, then aspirin; and any new breathlessness, embolism, fever or change in valve clicks needs urgent echocardiography for thrombosis or endocarditis, with antibiotic prophylaxis before dental procedures.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mechanical</h4><p>Warfarin for life.</p></div>
<div><h4>DOAC</h4><p>Never.</p></div>
<div><h4>Aortic</h4><p>INR 2.5.</p></div>
<div><h4>Mitral</h4><p>INR 3.0.</p></div>
<div><h4>Tissue</h4><p>VKA 3–6 m → aspirin.</p></div>
<div><h4>Red flag</h4><p>Fever, embolism.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, most valve replacements (often for rheumatic disease) are done in India; INR monitoring is available at district hospitals — keep a written INR target and dental prophylaxis plan with the patient ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Thromboembolism and bleeding are the main risks (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Artificial surfaces activate coagulation; mitral position higher risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>INR ranges between guidelines.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Normal crisp clicks; muffled clicks, new murmur suggest dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Valve thrombosis, pannus, endocarditis, paravalvular leak.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>INR; echo (TTE/TOE); blood cultures if febrile; LDH/haptoglobin for haemolysis.</li></ul>
` },

{ id: "staging", title: "Valve INR tool", html: `
<p>Enter details: the tool gives the INR target.</p>
<div class="calc" data-calc="valvecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation, prophylaxis, surveillance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")}; ${dr("aspirin")} (bioprosthetic or low-dose add-on); ${dr("enoxaparin")} for bridging; ${dr("amoxicillin")} 2 g before dental procedures; ${dr("vitamin_k")} for excessive INR.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: specialist plan (warfarin vs LMWH by trimester and dose).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["INR 1.4, mechanical mitral, breathless", "Urgent echo — thrombosis"],["Fever with prosthetic valve", "3 blood cultures, TOE"],["Planned surgery", "Bridging per valve type"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Valve thrombosis, stroke, bleeding, endocarditis, haemolysis, degeneration (tissue).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>INR clinic; echo baseline and as needed; tissue valves yearly after 10 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prosthetic valve patient", [F.s("Valve type and position"), F.a, F.d("Mechanical?"), F.b([["Yes", F.e("Warfarin, target 2.5–3.0")], ["No", F.e("VKA 3–6 months, then aspirin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Switching to DOAC", "Valve thrombosis", "Warfarin only"],["Antibiotics before cultures", "Culture-negative endocarditis", "Cultures first"],["Stopping warfarin for minor procedures", "Thrombosis", "Continue if possible"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anticoagulant for mechanical valve?", "Warfarin.")}
${qa("Intern/MO", "Mitral mechanical INR?", "3.0 (2.5–3.5).")}
${qa("Specialist", "On-X aortic option?", "INR 1.5–2.0 after 3 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2017 AHA/ACC VHD clinician tool (via search summary). <a href="https://www.acc.org/-/media/Non-Clinical/Files-PDFs-Excel-MS-Word-etc/Guidelines/2017/2017_VHD_Clinician_Tool.pdf" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-2">Anticoagulation in mechanical valves (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4315795/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MSD Manual valvular disorders (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/overview-of-cardiac-valvular-disorders" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["INR targets, DOAC harm", "<span class='warn'>Search summary</span>", "AHA/ACC, CHEST"],["Prophylaxis, bridging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "valvecalc"]], "qc")}
` }
]
});
