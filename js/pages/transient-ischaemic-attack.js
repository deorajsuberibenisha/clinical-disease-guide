/* Transient ischaemic attack (TIA) — NEW (batch N-206, 22 Dec 2026). Related: stroke-adult, carotid-artery-stenosis, af-adult, lipids-adult, htn-adult, cerebral-venous-thrombosis, syncope-adult, dm-adult, stroke-rehab, tobacco-dependence. Sources (search summaries): NICE NG128 Stroke and TIA in over 16s (guidance, update information, rationale and impact, context, evidence reviews B prediction rules and 2): aspirin 300 mg daily unless contraindicated for suspected TIA (1.1.4); ABCD2/ABCD3 in isolation poor at discriminating risk; expert assessment in a TIA clinic within 24 hours irrespective of risk scores; 2019 update addressed aspirin, risk stratification and imaging after TIA; replaced CG68; April 2022 update concerned ICH blood pressure. DAPT (POINT/CHANCE, ~21 days), MRI DWI, carotid endarterectomy within 2 weeks for 50–99%, AF monitoring, statin, BP, driving 1 month (DVLA) recalled, marked. Calculator: tiacheck. */
registerPage({
id: "transient-ischaemic-attack",
title: "Transient ischaemic attack (TIA)",
subtitle: "A transient ischaemic attack is a sudden, focal neurological deficit from brain, spinal cord or retinal ischaemia that resolves completely, usually within an hour, without infarction on imaging. Typical deficits are unilateral weakness, speech disturbance or monocular visual loss. It is a medical emergency: stroke risk is highest in the first 48 hours to 7 days. NICE NG128 says to give aspirin 300 mg immediately unless contraindicated (after excluding bleeding risk). Refer for specialist assessment within 24 hours. Do not use risk scores such as ABCD2 alone to decide urgency, because they discriminate poorly. Investigations: MRI with diffusion-weighted imaging (rather than CT, unless haemorrhage is suspected), carotid imaging, ECG and ambulatory monitoring for atrial fibrillation, glucose, lipids and blood pressure. Secondary prevention: short-term dual antiplatelet therapy for high-risk TIA or minor stroke (aspirin plus clopidogrel for about 21 days, then clopidogrel alone), and anticoagulation for AF. Add a high-intensity statin, blood pressure control, carotid endarterectomy within 2 weeks for symptomatic 50–99% stenosis, smoking cessation and diabetes care. Advise patients not to drive for 1 month.",
age: "Adults", specs: ["neuro","medicine","emerg"],
keywords: ["transient ischaemic attack","TIA","mini stroke","amaurosis fugax","aspirin 300 mg TIA","ABCD2","TIA clinic","dual antiplatelet","clopidogrel TIA","carotid endarterectomy","secondary stroke prevention","diffusion-weighted MRI"],
related: ["stroke-adult","carotid-artery-stenosis","af-adult","lipids-adult","htn-adult","cerebral-venous-thrombosis","syncope-adult","dm-adult","stroke-rehab","tobacco-dependence"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Aspirin 300 mg for suspected TIA unless contraindicated;${r(1)} specialist assessment within 24 h regardless of risk score; ABCD2 used alone discriminates poorly.${r(1,2)}</p>
<div class="glance">
<div><h4>Define</h4><p>Resolves fully.</p></div>
<div><h4>Give</h4><p>Aspirin 300 mg.</p></div>
<div><h4>See</h4><p>Within 24 h.</p></div>
<div><h4>Image</h4><p>MRI DWI, carotid.</p></div>
<div><h4>Prevent</h4><p>DAPT, statin, BP.</p></div>
<div><h4>Look for</h4><p>AF.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT is available at JDWNRH and regional referral hospitals; MRI and carotid Doppler mainly at JDWNRH ${LB.loc()}. Give aspirin 300 mg at first contact (BHU/district hospital) if no bleeding concern, check glucose and BP, and refer the same day ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 1 in 10 people have a stroke within 90 days of TIA without treatment; rapid assessment cuts this by about 80% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embolism (carotid plaque, AF), small-vessel disease, low flow through stenosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of risk scores; timing of DAPT.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden weakness, numbness, dysphasia, dysarthria, hemianopia, amaurosis fugax; usually minutes.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine aura, focal seizure (Todd), hypoglycaemia, syncope, functional, vestibular disorder, subdural, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose immediately; ECG; BP.</li><li>MRI DWI (CT if haemorrhage suspected or on anticoagulants).</li><li>Carotid duplex/CTA; prolonged ECG monitoring; lipids, HbA1c.</li></ul>
` },

{ id: "staging", title: "TIA tool", html: `
<p>Tick features: the tool suggests actions.</p>
<div class="calc" data-calc="tiacheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aspirin 300 mg immediately (unless bleeding disorder/anticoagulated).${r(1)}</li><li>Specialist TIA clinic within 24 h.${r(1)}</li><li>Non-cardioembolic: aspirin + clopidogrel ~21 days then clopidogrel.</li><li>AF: anticoagulate (DOAC) after haemorrhage excluded.</li><li>Atorvastatin 80 mg; BP target &lt; 130/80; carotid endarterectomy &lt; 2 weeks if 50–99% symptomatic.</li><li>Lifestyle; driving advice.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("atorvastatin")}; ${dr("amlodipine")}; ${dr("losartan")}; ${dr("apixaban")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young: consider dissection, PFO, thrombophilia, vasculitis.</li><li>Crescendo TIAs: admit.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["TIA on warfarin", "CT to exclude bleed, specialist"],["Symptoms still present", "Treat as stroke — thrombolysis pathway"],["Isolated vertigo", "Usually not TIA — assess carefully"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, MI, vascular death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Risk factor control; adherence review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Transient focal deficit", [F.s("Glucose; symptoms resolved?"), F.a, F.d("Resolved?"), F.b([["No", F.e("Stroke pathway")], ["Yes", F.e("Aspirin 300 mg, clinic &lt; 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using ABCD2 to delay review", "Missed early stroke", "All within 24 h"],["CT normal = reassured", "CT insensitive", "MRI DWI"],["Missing AF", "Recurrent embolism", "Ambulatory ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define TIA.", "Transient focal deficit without infarction.")}
${qa("Intern/MO", "Immediate drug?", "Aspirin 300 mg.")}
${qa("Specialist", "Carotid surgery timing?", "Within 2 weeks for symptomatic 50–99%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG128. Stroke and TIA in over 16s (via search summary). <a href="https://www.nice.org.uk/Guidance/NG128" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG128 rationale and impact (via search summary). <a href="https://www.nice.org.uk/guidance/ng128/chapter/rationale-and-impact" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Aspirin 300 mg, 24 h assessment, scores", "<span class='warn'>Search summary</span>", "NICE"],["DAPT, imaging, carotid, driving", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tiacheck"]], "qc")}
` }
]
});
