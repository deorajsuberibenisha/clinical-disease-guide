/* Mitral valve prolapse (MVP) — NEW (batch N-263, 22 Dec 2026). Related: mitral-regurgitation, valvular-heart-disease, echocardiogram-interpretation, palpitations-approach, premature-ventricular-complexes, marfan-ehlers-danlos, endocarditis-prophylaxis, heart-murmur-adult, ventricular-tachycardia, af-adult. Sources: no search run for this topic this batch — content recalled from 2020 ACC/AHA Guideline for valvular heart disease, 2021 ESC/EACTS Guidelines for valvular heart disease, EHRA expert consensus on arrhythmic mitral valve prolapse and mitral annular disjunction (2022), and NICE NG208 heart valve disease (2021), marked. Calculator: mvpcalc. */
registerPage({
id: "mitral-valve-prolapse",
title: "Mitral valve prolapse (MVP)",
subtitle: "One or both mitral leaflets bulge more than 2 mm above the annulus into the left atrium in systole (parasternal long-axis echo). Affects about 2–3% of people. Usually benign. Types: Myxomatous degeneration (Barlow disease: bileaflet, redundant leaflets, younger); Fibroelastic deficiency (older people; chordal rupture, flail leaflet); Syndromic: Marfan, Ehlers–Danlos, Loeys–Dietz, osteogenesis imperfecta, polycystic kidney disease; Features: often asymptomatic. Mid-systolic click, with or without a late systolic murmur (MR): the click moves earlier on standing or Valsalva (smaller LV) and later on squatting. Palpitations, atypical chest pain, fatigue, anxiety (the \"MVP syndrome\" link is weak). Complications: Progressive mitral regurgitation (about 5–10%; the commonest cause of surgical MR in high-income countries); Chordal rupture with acute severe MR; Atrial fibrillation; heart failure; Infective endocarditis (higher risk with MR); Arrhythmic MVP: complex ventricular ectopy or VT and sudden death (rare). Risk markers: bileaflet prolapse, mitral annular disjunction, inferolateral T-wave inversion, LV fibrosis on cardiac MRI, frequent or complex PVCs, young women; Stroke (small association); Assessment: echo (prolapse, leaflet thickness, MR severity, LV size and function, LA size, pulmonary pressure); ECG; Holter if palpitations or syncope; cardiac MRI if arrhythmic risk features. Management (ACC/AHA 2020, ESC/EACTS 2021): No or mild MR: reassurance; echo every 3–5 years; beta-blocker for palpitations; Moderate MR: echo every 1–2 years. Severe MR: echo every 6–12 months; Severe primary MR: surgery (mitral valve REPAIR preferred) if symptoms, LVEF 60% or less, LVESD 40 mm or more (ESC) or 40 mm (AHA), new AF, or pulmonary hypertension (systolic PA pressure over 50 mmHg). Consider early repair in asymptomatic patients at a centre with over 95% repair success. Transcatheter edge-to-edge repair for high surgical risk; Endocarditis prophylaxis is not routinely recommended (only for prosthetic valves or previous endocarditis); good dental hygiene; Arrhythmic risk: specialist; Holter, MRI, ICD for sustained VT or survived arrest;",
age: "Adolescents and adults", specs: ["cardio"],
keywords: ["mitral valve prolapse","MVP click murmur","Barlow disease","fibroelastic deficiency","flail mitral leaflet","mitral annular disjunction","arrhythmic mitral valve prolapse","mitral valve repair","severe primary mitral regurgitation surgery","LVESD 40 mm","endocarditis prophylaxis MVP","click moves with standing"],
related: ["mitral-regurgitation","valvular-heart-disease","echocardiogram-interpretation","palpitations-approach","premature-ventricular-complexes","marfan-ehlers-danlos","endocarditis-prophylaxis","heart-murmur-adult","ventricular-tachycardia","af-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mid-systolic click ± late murmur → echo; most MVP is benign (reassure, echo every 3–5 years); follow MR severity; refer severe primary MR for repair when symptomatic, LVEF ≤ 60%, LVESD ≥ 40 mm, AF or pulmonary hypertension; watch for arrhythmic MVP (bileaflet, annular disjunction, T inversion, complex PVCs).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Prevalence</h4><p>2–3%.</p></div>
<div><h4>Sign</h4><p>Mid-systolic click.</p></div>
<div><h4>Echo</h4><p>&gt; 2 mm prolapse.</p></div>
<div><h4>Severe MR</h4><p>Repair.</p></div>
<div><h4>Triggers</h4><p>EF ≤ 60, ESD ≥ 40.</p></div>
<div><h4>Prophylaxis</h4><p>Not routine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rheumatic mitral disease is a more common cause of MR than MVP — echo distinguishes them; mitral repair surgery requires referral abroad, so time referrals before LV dysfunction develops ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, mostly benign, occasionally serious ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Myxomatous leaflet/chordal changes → prolapse → MR.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LVESD threshold; early repair in asymptomatic patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Click, murmur, palpitations.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Rheumatic MR, HCM, functional MR, innocent murmur.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, ECG, Holter, cardiac MRI if arrhythmic risk.</li></ul>
` },

{ id: "staging", title: "MVP follow-up tool", html: `
<p>Enter echo findings: the tool advises follow-up or surgical referral.</p>
<div class="calc" data-calc="mvpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surveillance; repair for severe MR triggers.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")} (palpitations); anticoagulation if AF (${dr("apixaban")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: well tolerated unless severe MR.</li><li>Marfan: aortic surveillance too.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Click, no MR, anxious student", "Reassure, echo 3–5 years"],["Severe MR, asymptomatic, LVESD 42 mm", "Refer for repair"],["Bileaflet MVP, syncope, PVCs", "Holter, MRI, EP review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe MR, AF, endocarditis, sudden death (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo by MR severity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("MVP on echo", [F.s("Grade MR, LV size/EF"), F.a, F.d("Severe MR + trigger?"), F.b([["Yes", F.e("Surgical repair referral")], ["No", F.e("Surveillance by MR grade")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Over-alarming patients", "Anxiety", "Most benign"],["Waiting for symptoms in severe MR", "Irreversible LV damage", "Use echo triggers"],["Routine antibiotic prophylaxis", "No benefit", "Dental hygiene"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical auscultation?", "Mid-systolic click.")}
${qa("Intern/MO", "Effect of standing on click?", "Moves earlier.")}
${qa("Specialist", "Preferred surgery?", "Mitral valve repair.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Otto CM, et al. 2020 ACC/AHA valvular heart disease guideline (recalled, not searched). <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000000923" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-2">Vahanian A, et al. 2021 ESC/EACTS valvular heart disease guidelines (recalled). <a href="https://academic.oup.com/eurheartj/article/43/7/561/6358470" target="_blank" rel="noopener">EHJ</a></li>
<li id="ref-3">EHRA consensus on arrhythmic MVP and MAD (2022) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/35989420/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, complications, surgery triggers", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "mvpcalc"]], "qc")}
` }
]
});
