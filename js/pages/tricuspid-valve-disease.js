/* Tricuspid valve disease (tricuspid regurgitation and stenosis) — NEW (batch N-199, 22 Dec 2026). Related: valvular-heart-disease, rhd-adult, endocarditis-adult, pulmonary-hypertension, af-adult, hf-adult, achd-adult, neuroendocrine-tumours, constrictive-pericarditis, ascites-approach. Sources (search summaries): Praz F, et al. 2025 ESC/EACTS Guidelines for management of valvular heart disease (Eur Heart J 2025, doi 10.1093/eurheartj/ehaf194; escardio.org guideline pages, Essential Messages, congress news; PCRonline key updates; Leiden and Liège summaries; NCHR): concomitant tricuspid repair in severe TR at left-sided surgery class I B; moderate TR + annulus ≥ 40 mm IIa B; transcatheter TR therapy IIa A to improve QoL and RV remodelling in high-risk symptomatic severe TR; mandatory Heart Team evaluation. TEER class not confirmed. Aetiology (secondary ~80–90%, atrial TR, CIED), grading (vena contracta ≥ 7 mm, EROA ≥ 40 mm², massive/torrential), isolated TR surgery before severe RV dysfunction, rheumatic TS, carcinoid, diuretics, endocarditis in PWID recalled, marked. Calculator: trcalc. */
registerPage({
id: "tricuspid-valve-disease",
title: "Tricuspid valve disease (tricuspid regurgitation and stenosis)",
subtitle: "Tricuspid regurgitation (TR) is usually secondary (functional), from annular dilatation in left-sided valve disease (often rheumatic in South Asia), pulmonary hypertension, AF (atrial TR) or pacemaker leads. Primary TR comes from endocarditis (injecting drug use), rheumatic disease, carcinoid, Ebstein anomaly or trauma. Severe TR causes fatigue, oedema, ascites, a pulsatile liver and giant v waves. Echo grades severity and RV function. ESC/EACTS 2025 strongly recommends concomitant tricuspid repair for severe TR at left-sided valve surgery (class I). It should be considered for moderate TR with an annulus ≥ 40 mm (IIa). Isolated severe symptomatic TR before advanced RV failure merits Heart Team review: surgery, or transcatheter therapy (TEER or replacement) in high-risk patients to improve quality of life. Tricuspid stenosis is rare (rheumatic, carcinoid). Medical therapy is diuretics and treating the cause.",
age: "Adults", specs: ["cardio","medicine","surg"],
keywords: ["tricuspid regurgitation","functional tricuspid regurgitation","tricuspid stenosis","tricuspid annulus 40 mm","tricuspid repair","transcatheter tricuspid","tricuspid TEER","pacemaker lead TR","right-sided endocarditis","Ebstein anomaly","carcinoid heart disease","pulsatile liver"],
related: ["valvular-heart-disease","rhd-adult","endocarditis-adult","pulmonary-hypertension","af-adult","hf-adult","achd-adult","neuroendocrine-tumours","constrictive-pericarditis","ascites-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe TR at left-sided surgery: repair (I B); moderate TR with annulus ≥ 40 mm: IIa B;${r(1,2)} transcatheter TR therapy in high-risk symptomatic severe TR improves quality of life (IIa A); Heart Team mandatory.${r(2,3)}</p>
<div class="glance">
<div><h4>Usual</h4><p>Functional.</p></div>
<div><h4>Signs</h4><p>v waves, oedema.</p></div>
<div><h4>Echo</h4><p>Grade + RV.</p></div>
<div><h4>Surgery</h4><p>With left valve.</p></div>
<div><h4>Annulus</h4><p>≥ 40 mm.</p></div>
<div><h4>High risk</h4><p>Transcatheter.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic multivalve disease with secondary TR is the commonest pattern; when referring for mitral surgery, ask the surgical team to address the tricuspid valve if annulus is dilated ${LB.loc()}. Transcatheter tricuspid therapy is not available locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Moderate–severe TR in ~4% of over-75s; independently linked to mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Annular dilatation and leaflet tethering from RV/RA enlargement; volume overload worsens RV dilatation (vicious cycle).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of isolated TR surgery; role of TEER.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, oedema, ascites, right upper quadrant pain; raised JVP with large v waves, pansystolic murmur louder on inspiration (Carvallo), pulsatile liver.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Constrictive pericarditis, RV failure from pulmonary hypertension, cirrhosis, nephrotic syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo: mechanism, vena contracta, EROA, annulus, RV size/function, PA pressure.</li><li>ECG (AF), BNP, LFT; CMR for RV; cath for pulmonary pressures.</li></ul>
` },

{ id: "staging", title: "TR tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="trcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diuretics (loop ± MRA); treat AF, pulmonary hypertension, left heart disease.</li><li>At left-sided surgery: repair severe TR (I) and moderate with annulus ≥ 40 mm (IIa).${r(1,2)}</li><li>Isolated severe symptomatic TR: surgery before severe RV dysfunction, or transcatheter in high risk.${r(2)}</li><li>Endocarditis: antibiotics; surgery for persistent infection/large vegetations.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("spironolactone")}; ${dr("apixaban")}; ${dr("warfarin")}; ${dr("benzathine_pen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: usually well tolerated unless severe RV dysfunction.</li><li>PWID: endocarditis; harm reduction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MV surgery planned, moderate TR, annulus 44 mm", "Concomitant tricuspid repair"],["Severe TR after pacemaker", "Lead assessment; Heart Team"],["Severe TR, end-stage RV failure", "Medical/palliative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>RV failure, cardiac cirrhosis, AF, renal dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 6–12 monthly for severe TR; earlier if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe TR on echo", [F.s("Mechanism, RV, PA pressure"), F.a, F.d("Left valve surgery planned?"), F.b([["Yes", F.e("Concomitant repair")], ["No", F.e("Heart Team: surgery/transcatheter/medical")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring TR at mitral surgery", "Progressive TR", "Repair if annulus ≥ 40 mm"],["Late referral", "Irreversible RV failure", "Refer when symptomatic"],["Mistaking for cirrhosis", "Wrong treatment", "Look at JVP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest TR type?", "Secondary (functional).")}
${qa("Intern/MO", "Murmur sign?", "Louder on inspiration (Carvallo).")}
${qa("Specialist", "Annulus threshold for concomitant repair?", "≥ 40 mm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2025 ESC/EACTS Guidelines for valvular heart disease (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Valvular-Heart-Disease-Guidelines" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">PCRonline. Key updates 2025 ESC/EACTS VHD guidelines (via search summary). <a href="https://www.pcronline.com/News/Congress-coverages/ESC/2025/Key-updates-in-valvular-heart-disease-management-insights-from-the-2025-ESC-EACTS-Guidelines" target="_blank" rel="noopener">PCRonline</a></li>
<li id="ref-3">ESC congress news: 2025 VHD guidelines (via search summary). <a href="https://www.escardio.org/news/news-room/congress-news/2025-guidelines-valvular-heart-disease/" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Concomitant repair I/IIa, transcatheter IIa, Heart Team", "<span class='warn'>Search summary</span>", "ESC/EACTS 2025"],["Grading thresholds, TEER class", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "trcalc"]], "qc")}
` }
]
});
