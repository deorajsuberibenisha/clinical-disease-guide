/* Heart murmur in adults: approach — NEW (batch N-238, 22 Dec 2026). Related: valvular-heart-disease, aortic-stenosis, mitral-regurgitation, rhd-adult, innocent-murmur, echocardiogram-interpretation, endocarditis-adult, hypertrophic-cardiomyopathy, tricuspid-valve-disease, achd-adult. Sources (search summaries): Otto CM, et al. 2020 ACC/AHA guideline for the management of patients with valvular heart disease (Circulation/JACC 2021; PubMed 33332149; AHA Top Things to Know; ACC press release; VHD Guidelines Made Simple tool; STS-endorsed PDF): stages A–D by symptoms, valve anatomy, severity, ventricular/pulmonary response; correlate history and examination with ECG, CXR, TTE (TOE, catheter if needed); intervention for regurgitation relieves symptoms and prevents LV volume-overload damage. Murmur characteristics, echo triggers, RHD context, prophylaxis, MS anticoagulation, surveillance intervals recalled, marked. Calculator: murmcalc. */
registerPage({
id: "heart-murmur-adult",
title: "Heart murmur in adults: approach",
subtitle: "A new murmur in an adult may be innocent (flow murmur: soft, early or mid systolic, grade under 3, no symptoms, normal ECG) or reflect valve disease, which is increasingly common with age (aortic stenosis, mitral regurgitation) and in rheumatic heart disease (common in South Asia, including Bhutan). Features suggesting pathology (echo needed): Any diastolic or continuous murmur; Systolic murmur grade ≥ 3/6, holosystolic or late systolic; A thrill; Abnormal S2 (soft or single, fixed splitting); Symptoms (breathlessness, angina, syncope, palpitations); Abnormal ECG or CXR; Fever (endocarditis), embolic signs; Pregnancy with symptoms, or history of rheumatic fever; Common murmurs: Aortic stenosis: ejection systolic at the right 2nd intercostal space radiating to the carotids, soft S2, slow-rising pulse. Syncope, angina or breathlessness mean severe disease; Aortic sclerosis: ejection systolic, normal S2 and pulse; Mitral regurgitation: pansystolic at the apex radiating to the axilla; Mitral stenosis (rheumatic): mid-diastolic rumble at the apex, loud S1, opening snap, AF; Aortic regurgitation: early diastolic at the left sternal edge, collapsing pulse, wide pulse pressure; Tricuspid regurgitation, HCM (louder with Valsalva or standing), VSD, ASD (fixed split S2), PDA (continuous); Investigations: ECG, CXR, transthoracic echocardiography (the key test; stage A–D per ACC/AHA 2020). Blood cultures × 3 if febrile. Management: depends on lesion and stage. Severe symptomatic valve disease goes to cardiology for intervention (TAVI/SAVR, valve repair, balloon mitral valvotomy for rheumatic MS). Secondary prophylaxis (benzathine penicillin) for RHD. Dental hygiene. Endocarditis prophylaxis only for high risk (prosthetic valve, previous IE). Anticoagulation for AF with mitral stenosis (warfarin, not DOAC). Surveillance echo by severity (e.g. moderate AS every 1–2 years).",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["heart murmur adult","new murmur echo indications","diastolic murmur always pathological","ejection systolic murmur aortic stenosis","pansystolic murmur mitral regurgitation","mid-diastolic murmur mitral stenosis","early diastolic murmur aortic regurgitation","innocent flow murmur","aortic sclerosis","rheumatic heart disease murmur","ACC/AHA 2020 valve stages","endocarditis prophylaxis"],
related: ["valvular-heart-disease","aortic-stenosis","mitral-regurgitation","rhd-adult","innocent-murmur","echocardiogram-interpretation","endocarditis-adult","hypertrophic-cardiomyopathy","tricuspid-valve-disease","achd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Echo any diastolic or continuous murmur, systolic ≥ 3/6, thrill, abnormal S2, symptoms or abnormal ECG; soft mid-systolic murmur in a well person is often innocent; think aortic stenosis in older adults and rheumatic mitral disease in younger South Asians; stage by ACC/AHA 2020.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Diastolic</h4><p>Always echo.</p></div>
<div><h4>Systolic ≥ 3/6</h4><p>Echo.</p></div>
<div><h4>Symptoms</h4><p>Echo.</p></div>
<div><h4>Older</h4><p>Aortic stenosis.</p></div>
<div><h4>Younger</h4><p>Rheumatic.</p></div>
<div><h4>Fever</h4><p>Blood cultures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic heart disease remains important in Bhutan; echocardiography is available at JDWNRH and regional hospitals — refer any diastolic murmur, and give benzathine penicillin secondary prophylaxis for confirmed RHD ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Clinical clues decide who needs echo ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Turbulent flow across stenotic or regurgitant valves or shunts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Echo for soft systolic murmurs in older adults.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timing, location, radiation, grade, S2, pulse character.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Innocent, AS/sclerosis, MR, MS, AR, HCM, shunts, endocarditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, CXR, TTE.</li><li>Blood cultures if febrile.</li></ul>
` },

{ id: "staging", title: "Murmur tool", html: `
<p>Tick features: the tool suggests likely lesion and need for echo.</p>
<div class="calc" data-calc="murmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Echo-guided staging and referral.${r(1,2)}</li><li>RHD prophylaxis; IE prevention.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzathine_pen")} (RHD); ${dr("warfarin")} (AF with MS); ${dr("furosemide")} for congestion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: flow murmurs common; echo if diastolic or symptoms.</li><li>Older adults: AS common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 78, ESM, syncope", "Urgent echo — severe AS"],["Age 25, mid-diastolic rumble, AF", "Rheumatic MS — echo, warfarin"],["Fever + new regurgitant murmur", "Blood cultures × 3, echo — endocarditis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, AF, stroke, endocarditis, sudden death (severe AS).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo surveillance by severity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Murmur", [F.s("Timing, grade, symptoms"), F.a, F.d("Diastolic/≥ 3/6/symptoms/abnormal ECG?"), F.b([["Yes", F.e("Echo, cardiology")], ["No", F.e("Likely innocent — review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring diastolic murmur", "Missed MS/AR", "Echo"],["Missing endocarditis", "Death", "Cultures if fever"],["DOAC in rheumatic MS with AF", "Stroke", "Warfarin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Murmur always needing echo?", "Diastolic.")}
${qa("Intern/MO", "AS radiation?", "Carotids.")}
${qa("Specialist", "AF anticoagulant in MS?", "Warfarin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Otto CM, et al. 2020 ACC/AHA valvular heart disease guideline (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33332149/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AHA. Top things to know: 2020 VHD guideline (via search summary). <a href="https://professional.heart.org/en/science-news/2020-acc-aha-guideline-for-the-management-of-patients-with-valvular-heart-disease/top-things-to-know" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">ACC. VHD guidelines made simple (via search summary). <a href="https://acc.org/-/media/Non-Clinical/Files-PDFs-Excel-MS-Word-etc/Guidelines/2020/VHD-Guidelines-Made-Simple-Tool-gl-vhd.pdf" target="_blank" rel="noopener">ACC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, evaluation with ECG/CXR/TTE", "<span class='warn'>Search summary</span>", "ACC/AHA 2020"],["Murmur features, echo triggers, RHD, prophylaxis", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "murmcalc"]], "qc")}
` }
]
});
