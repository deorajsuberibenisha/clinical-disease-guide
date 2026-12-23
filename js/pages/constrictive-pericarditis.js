/* Constrictive pericarditis — NEW (batch N-199, 22 Dec 2026). Related: pericarditis-adult, cardiac-tamponade, tb-adult, hf-adult, cirrhosis-adult, ascites-approach, amyloidosis, cardiomyopathy-adult, hepatomegaly-approach, valvular-heart-disease. Sources (search summaries): Constrictive pericarditis reviews (PMC5318986; PubMed 25072910 "a curable diastolic heart failure"; PMC10427095; PMC12464512; PMC5129170; PMC10936705; PMC5911773; PMC9446685; PMC9344806; PMC8395355): contemporary diagnosis clinical + echo, CMR when echo non-diagnostic; echo class I in ESC guidelines; Mayo criteria — ventricular interdependence, dissociation of intrathoracic and intracardiac pressures; contrast MRI pericardial enhancement = ongoing inflammation, aids surgical planning; pericardiectomy cures CP — distinguish from restrictive cardiomyopathy; subtypes transient, chronic, effusive-constrictive; TB most common cause in developing world; ATT then subtotal pericardiectomy case; prednisone/steroid-sparing agents for inflammatory disease. Echo specifics (septal bounce, mitral variation &gt; 25%, annulus reversus, hepatic vein reversal), IMPI trial (prednisolone reduced constriction in TB pericarditis), 2–3 month anti-inflammatory trial for transient, operative mortality 5–10%, radiation worse outcomes recalled, marked. Calculator: cpcheck. */
registerPage({
id: "constrictive-pericarditis",
title: "Constrictive pericarditis",
subtitle: "In constrictive pericarditis, a thickened, fibrotic and often calcified pericardium limits diastolic filling and causes right-sided heart failure: raised JVP with Kussmaul sign, ascites, hepatomegaly, oedema and pericardial knock. In the developing world tuberculosis is the commonest cause. Others are post-cardiac surgery, radiotherapy, viral or idiopathic pericarditis, and connective tissue disease. It is often mistaken for liver cirrhosis or restrictive cardiomyopathy. Echo is first line (septal bounce, respiratory septal shift, mitral inflow variation > 25%, preserved or increased medial e′ \"annulus reversus\", hepatic vein expiratory flow reversal). Use cardiac MRI or CT when echo is not diagnostic; catheterisation shows ventricular interdependence. Transient constriction with active inflammation (MRI enhancement, raised CRP) may resolve with anti-inflammatory therapy. Chronic constriction is curable by pericardiectomy, best done before advanced NYHA class. Give antituberculous therapy for TB.",
age: "Adults (any age)", specs: ["cardio","medicine","surg"],
keywords: ["constrictive pericarditis","pericardial constriction","tuberculous constrictive pericarditis","pericardiectomy","Kussmaul sign","pericardial knock","septal bounce","pericardial calcification","effusive-constrictive pericarditis","transient constriction","restrictive cardiomyopathy vs constriction","right heart failure ascites"],
related: ["pericarditis-adult","cardiac-tamponade","tb-adult","hf-adult","cirrhosis-adult","ascites-approach","amyloidosis","cardiomyopathy-adult","hepatomegaly-approach","valvular-heart-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnosis: clinical features + echo, CMR if echo non-diagnostic;${r(1)} pericardiectomy can cure CP — distinguish from restrictive cardiomyopathy;${r(2)} TB is the commonest cause in developing countries.${r(3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>JVP, ascites.</p></div>
<div><h4>Cause</h4><p>TB (here).</p></div>
<div><h4>Echo</h4><p>Septal bounce.</p></div>
<div><h4>MRI</h4><p>Inflammation?</p></div>
<div><h4>Transient</h4><p>Anti-inflammatory.</p></div>
<div><h4>Chronic</h4><p>Pericardiectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Young adults with ascites, raised JVP and normal liver tests may have tuberculous constriction — examine the neck veins in every patient with "cirrhosis" ${LB.loc()}. Pericardiectomy requires referral to a cardiothoracic centre in India; complete antituberculous therapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in ~20–30% of TB pericarditis without steroids; ~1–2% after cardiac surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rigid pericardium: early rapid filling stops abruptly; intrathoracic pressure changes not transmitted to the heart; ventricular interdependence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Anti-inflammatory trial duration; timing of surgery.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, dyspnoea, abdominal swelling, oedema; raised JVP with rapid y descent, Kussmaul sign, pericardial knock, hepatomegaly, ascites, AF.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Restrictive cardiomyopathy (amyloid), cirrhosis, nephrotic syndrome, RV failure, tricuspid disease, SVC obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo (septal bounce, respiratory variation, annulus reversus, IVC plethora).</li><li>CT (thickness, calcification) / CMR (enhancement = inflammation).${r(1)}</li><li>Cardiac catheterisation if uncertain.</li><li>BNP (often modestly raised), CRP, TB work-up, LFT, albumin.</li></ul>
` },

{ id: "staging", title: "Constriction tool", html: `
<p>Tick findings: the tool weighs constriction vs restriction and treatment.</p>
<div class="calc" data-calc="cpcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diuretics, salt restriction for symptoms.</li><li>Transient/inflammatory: NSAID/colchicine/corticosteroid 2–3 months.</li><li>TB: full antituberculous therapy (steroids where indicated).</li><li>Chronic constriction: radical pericardiectomy in experienced centre.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("spironolactone")}; ${dr("colchicine")}; ${dr("ibuprofen")}; ${dr("prednisolone")}; ${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-radiation: poorer surgical outcome; myocardial disease coexists.</li><li>Children: TB, post-surgical.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ascites, raised JVP, normal LFTs", "Echo for constriction"],["CMR shows enhancement, CRP high", "Trial of anti-inflammatory therapy"],["Calcified pericardium, NYHA III", "Pericardiectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiac cirrhosis, protein-losing enteropathy, AF, low output state.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo after therapy; post-pericardiectomy monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Right heart failure, preserved EF", [F.s("Echo ± CT/CMR"), F.a, F.d("Constriction?"), F.b([["Inflamed", F.e("Anti-inflammatory / ATT")], ["Chronic", F.e("Pericardiectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled as cirrhosis", "Missed curable disease", "Check JVP"],["Normal pericardial thickness excludes", "~18% have normal thickness", "Haemodynamics"],["Late surgery", "Higher mortality", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in developing countries?", "Tuberculosis.")}
${qa("Intern/MO", "Bedside sign?", "Kussmaul sign (JVP rises on inspiration).")}
${qa("Specialist", "Key differential?", "Restrictive cardiomyopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Constrictive pericarditis review (PMC5318986) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5318986" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Constrictive pericarditis — a curable diastolic heart failure (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25072910/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Constrictive pericarditis in developing world (PMC5911773) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5911773" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Pericardial disease guidance (PMC10427095) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10427095" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Echo/CMR role, subtypes, TB, cure by pericardiectomy", "<span class='warn'>Search summary</span>", "Reviews"],["Echo criteria, IMPI, surgical mortality", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cpcheck"]], "qc")}
` }
]
});
