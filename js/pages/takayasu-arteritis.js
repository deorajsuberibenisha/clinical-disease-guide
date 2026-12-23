/* Takayasu arteritis — NEW (batch N-187, 22 Dec 2026). Related: giant-cell-arteritis, vasculitis-adult, renal-artery-stenosis, htn-adult, stroke-adult, aortic-aneurysm-dissection, pad-adult, anca-associated-vasculitis, tb-adult, fever-approach. Sources (search summaries): Hellmich B, et al. 2018 update of EULAR recommendations for management of large vessel vasculitis (Ann Rheum Dis 2020;79:19–30; UEA 73108; Unimore; Oxford; Bern): 3 overarching principles, 10 recommendations; suspected LVV confirmed by imaging or histology (imaging in separate EULAR document); high-dose GC 40–60 mg/day prednisone equivalent immediately for active GCA or TAK; non-biological GC-sparing agents in combination with GC in all TAK; biological agents for refractory/relapsing. TAK SLR (RMD Open 2019; PMC6803017/6803016): GCs first-line; high-quality evidence lacking; tocilizumab RCT missed primary endpoint but favoured tocilizumab. ACR/EULAR 2022 classification (age ≤ 60, imaging), methotrexate/azathioprine/mycophenolate, TNF inhibitors, elective revascularisation in remission, BP measurement in unaffected limb, latent TB screening, pregnancy, cardiac involvement recalled, marked. Calculator: takcheck. */
registerPage({
id: "takayasu-arteritis",
title: "Takayasu arteritis",
subtitle: "Takayasu arteritis is a granulomatous large-vessel vasculitis of the aorta and its main branches, mainly in women under 40, and more common in Asia. It begins with a systemic inflammatory phase (fever, weight loss, arthralgia, raised CRP), then causes stenoses or aneurysms: absent or weak pulses (\"pulseless disease\"), unequal arm BPs over 10 mmHg, bruits, limb claudication, renovascular hypertension, stroke, aortic regurgitation and heart failure. EULAR 2018 recommends confirming diagnosis with imaging (MRA, CTA, PET) or histology, high-dose glucocorticoids, non-biological steroid-sparing agents for all, and biologics for relapsing disease. Revascularise only in the quiescent phase.",
age: "Women 10–40 years (F:M ~8:1)", specs: ["rheum","cardio","medicine","surg"],
keywords: ["Takayasu arteritis","pulseless disease","large vessel vasculitis young women","arm BP difference","subclavian stenosis","renovascular hypertension young","aortitis","MR angiography","PET-CT vasculitis","aortic arch syndrome","limb claudication young","TB and Takayasu"],
related: ["giant-cell-arteritis","vasculitis-adult","renal-artery-stenosis","htn-adult","stroke-adult","aortic-aneurysm-dissection","pad-adult","anca-associated-vasculitis","tb-adult","fever-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Confirm by imaging or histology;${r(1)} start prednisolone 40–60 mg plus a non-biological steroid-sparing agent for all;${r(1)} biologics for refractory/relapsing disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young women.</p></div>
<div><h4>Clue</h4><p>Weak pulse, BP gap.</p></div>
<div><h4>Image</h4><p>MRA/CTA/PET.</p></div>
<div><h4>Treat</h4><p>GC + MTX/AZA.</p></div>
<div><h4>Biologic</h4><p>TNFi / tocilizumab.</p></div>
<div><h4>Surgery</h4><p>In remission.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Measure BP in both arms in any young woman with hypertension, unexplained fever/raised ESR, limb claudication or stroke; a weak radial pulse or bruit warrants CT/MR angiography at JDWNRH ${LB.loc()}. Screen for latent TB before immunosuppression ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most common in East and South Asia; diagnosis often delayed by years ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Granulomatous panarteritis → intimal thickening, stenosis, occlusion, aneurysm of aorta and branches (subclavian, carotid, renal, mesenteric, pulmonary).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of steroid-sparing agent and biologic (TNFi vs tocilizumab) — limited trial evidence.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, malaise, weight loss, arthralgia; arm/leg claudication, absent pulses, BP difference &gt; 10 mmHg, carotidynia, bruits; hypertension; dizziness, visual disturbance, stroke; chest pain, AR, heart failure; abdominal angina.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GCA (older), TB aortitis, syphilis, fibromuscular dysplasia, IgG4 disease, atherosclerosis, Behçet, Marfan/connective tissue disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ESR/CRP (may be normal in active disease), FBC, renal function, TB screen, syphilis serology.</li><li>MRA or CTA of aorta and branches; PET-CT for activity; Doppler of carotid/subclavian.${r(1)}</li><li>Echo (AR, LV function); renal Doppler.</li></ul>
` },

{ id: "staging", title: "Takayasu tool", html: `
<p>Enter values and tick features: the tool supports suspicion and next steps.</p>
<div class="calc" data-calc="takcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Active disease: prednisolone 40–60 mg/day, taper to ≤ 10–15 mg by ~3–6 months (expert).${r(1)}</li><li>All patients: methotrexate, azathioprine or mycophenolate.${r(1)}</li><li>Refractory/relapsing: TNF inhibitors or tocilizumab.${r(2)}</li><li>Hypertension control (BP measured in least-affected limb); antiplatelet for ischaemic disease (selected).</li><li>Revascularisation (angioplasty/bypass) in quiescent disease unless urgent.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methotrexate")}; ${dr("azathioprine")}; ${dr("infliximab")}; ${dr("aspirin")}; ${dr("amlodipine")}; tocilizumab (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: plan in remission; BP surveillance; avoid methotrexate.</li><li>Renal artery stenosis: caution with ACE inhibitors if bilateral.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["22-year-old woman, BP 170/100 right arm, 120/80 left", "Angiography — renal and subclavian involvement"],["Normal CRP but new claudication", "Imaging — disease may be active despite normal markers"],["Critical stenosis during active inflammation", "Control inflammation first unless emergency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, renovascular hypertension, AR and heart failure, aneurysm rupture, MI, mesenteric ischaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review, CRP, periodic MRA; BP both arms; cardiovascular risk control.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young patient with pulse deficit / BP gap", [F.s("ESR/CRP, MRA/CTA ± PET"), F.a, F.d("Large-vessel vasculitis confirmed?"), F.b([["Yes", F.e("GC + steroid-sparing agent; biologic if relapse")], ["No", F.e("Other arteriopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["BP taken only in affected arm", "Missed hypertension", "Measure all limbs"],["Normal CRP = inactive", "Silent progression", "Imaging"],["Surgery in active phase", "Restenosis", "Treat first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Young woman, especially Asian.")}
${qa("Intern/MO", "Key exam sign?", "Absent/weak pulse and arm BP difference &gt; 10 mmHg.")}
${qa("Specialist", "Initial therapy?", "High-dose GC + non-biological steroid-sparing agent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hellmich B, et al. 2018 update of EULAR recommendations for LVV (Ann Rheum Dis) (via search summary). <a href="https://ard.bmj.com/content/79/1/19.full" target="_blank" rel="noopener">ARD</a></li>
<li id="ref-2">Systematic literature review informing EULAR LVV recommendations — TAK (PMC6803017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6803017" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">EULAR LVV 2018 update repository copy (UEA) (via search summary). <a href="https://ueaeprints.uea.ac.uk/id/eprint/73108" target="_blank" rel="noopener">UEA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Imaging/histology confirmation, GC dose, steroid-sparing in all", "<span class='warn'>Search summary</span>", "EULAR 2018"],["Biologic choice, revascularisation, taper", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "takcheck"]], "qc")}
` }
]
});
