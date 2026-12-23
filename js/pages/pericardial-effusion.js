/* Pericardial effusion: approach — NEW (batch N-239, 22 Dec 2026). Related: pericarditis-adult, cardiac-tamponade, tb-pericarditis, constrictive-pericarditis, echocardiogram-interpretation, oncology-emergencies, ckd-adult, thyroid-adult, sle-adult, myocarditis. Sources (search summaries): 2025 ESC guidelines for the management of myocarditis and pericarditis (Eur Heart J, doi 10.1093/eurheartj/ehaf192; ESC slide set; Rev Esp Cardiol insights 2025; ESC pocket guidelines): first integrated ESC myocarditis/pericarditis guidance, inflammatory myopericardial syndrome concept, largely expert consensus; clinical forms include effusive and tamponade-associated pericarditis; high-risk features include large effusion, tamponade and failure of aspirin/NSAID; dedicated algorithm and scoring for definite cardiac tamponade. Size categories, aetiology list, tamponade signs, pericardiocentesis indications, ADA threshold, management recalled, marked. Calculator: periefcalc. */
registerPage({
id: "pericardial-effusion",
title: "Pericardial effusion: approach",
subtitle: "A pericardial effusion is fluid in the pericardial space. It is usually found on echo. Size (echo, end-diastolic echo-free space): small under 10 mm, moderate 10–20 mm, large over 20 mm. Causes: Idiopathic or viral pericarditis; Tuberculosis: the leading cause of large effusions in South Asia and Africa; Malignancy (lung, breast, lymphoma); Uraemia or dialysis; Hypothyroidism; Post-MI or post-cardiac surgery; Autoimmune disease (SLE, RA); Trauma or iatrogenic (procedures), aortic dissection; Heart failure, cirrhosis, pregnancy (usually small transudates); Drugs (minoxidil, hydralazine); Tamponade (the clinical diagnosis): Clinical signs: dyspnoea, tachycardia, hypotension, raised JVP, pulsus paradoxus over 10 mmHg, muffled heart sounds (Beck triad), electrical alternans and low voltage on ECG; Echo signs: RA or RV diastolic collapse, plethoric IVC, respiratory variation in mitral inflow; Rate of accumulation matters more than size; Management: urgent pericardiocentesis (echo-guided) or surgical drainage. Give IV fluid as a bridge. Avoid diuretics, vasodilators and positive-pressure ventilation where possible; Without tamponade: Treat the cause: NSAID or aspirin plus colchicine if there is inflammation (raised CRP, pericarditis features); Treat TB (anti-TB therapy; steroids are not routine, consider in effusive-constrictive disease); Dialysis for uraemia; thyroxine for hypothyroidism; Drain for suspected bacterial, TB or malignant effusion (diagnostic), or a large symptomatic effusion not responding; Investigations: CRP, U&E, TFT, FBC, ANA if indicated, TB testing (pericardial fluid adenosine deaminase over 40 U/L suggests TB, Xpert), cytology, CXR, CT; Large idiopathic chronic effusions (over 3 months) carry a risk of progression to tamponade. Follow up with echo.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["pericardial effusion","pericardial effusion size echo 10 20 mm","cardiac tamponade signs","Beck triad","pulsus paradoxus","electrical alternans","pericardiocentesis indications","tuberculous pericardial effusion ADA","malignant pericardial effusion","uraemic pericarditis","hypothyroid pericardial effusion","ESC 2025 pericarditis guideline"],
related: ["pericarditis-adult","cardiac-tamponade","tb-pericarditis","constrictive-pericarditis","echocardiogram-interpretation","oncology-emergencies","ckd-adult","thyroid-adult","sle-adult","myocarditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Grade by echo (small &lt; 10, moderate 10–20, large &gt; 20 mm); tamponade is clinical (hypotension, raised JVP, pulsus paradoxus) plus echo chamber collapse — drain urgently; otherwise treat the cause (viral, TB, cancer, uraemia, hypothyroidism) and drain for diagnosis or large symptomatic effusions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Small</h4><p>&lt; 10 mm.</p></div>
<div><h4>Large</h4><p>&gt; 20 mm.</p></div>
<div><h4>Tamponade</h4><p>Drain now.</p></div>
<div><h4>Signs</h4><p>Pulsus, JVP.</p></div>
<div><h4>South Asia</h4><p>Think TB.</p></div>
<div><h4>Inflamed</h4><p>NSAID + colchicine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Tuberculosis is a leading cause of large pericardial effusion in Bhutan; echo and pericardiocentesis are available at JDWNRH — send fluid for Xpert, ADA and cytology; start anti-TB therapy per National TB Programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cause and haemodynamic impact guide management ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rising pericardial pressure impairs diastolic filling; speed matters more than volume.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine drainage of large asymptomatic effusions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; dyspnoea, chest discomfort, tamponade signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pleural effusion, epicardial fat, constrictive pericarditis, cardiomyopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, ECG, CXR, CRP, U&amp;E, TFT.</li><li>Pericardial fluid: ADA, Xpert, cytology, culture.</li></ul>
` },

{ id: "staging", title: "Effusion tool", html: `
<p>Enter size and features: the tool grades and flags tamponade.</p>
<div class="calc" data-calc="periefcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Tamponade: pericardiocentesis.${r(1)}</li><li>Cause-directed therapy.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("aspirin")}; ${dr("colchicine")}; ${dr("thyroxine")}; anti-TB therapy per programme.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-cardiac surgery: may be loculated.</li><li>Pregnancy: small effusions normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Large effusion, BP 85, JVP up", "Tamponade — urgent pericardiocentesis"],["Large effusion, fever, weight loss", "TB likely — drain, ADA, Xpert, ATT"],["Moderate effusion, dialysis patient", "Intensify dialysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tamponade, constriction (TB), recurrence (malignancy).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo surveillance by size and cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pericardial effusion", [F.s("Echo size, haemodynamics"), F.a, F.d("Tamponade?"), F.b([["Yes", F.e("Urgent pericardiocentesis")], ["No", F.e("Find cause; drain if diagnostic/large")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diuretics in tamponade", "Collapse", "Fluids, drain"],["Not testing for TB", "Constriction", "ADA, Xpert"],["Relying on size alone", "Missed rapid tamponade", "Clinical + echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Beck triad?", "Hypotension, raised JVP, muffled heart sounds.")}
${qa("Intern/MO", "Large effusion size?", "&gt; 20 mm.")}
${qa("Specialist", "ADA cut-off for TB?", "&gt; 40 U/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2025 myocarditis and pericarditis guidelines (via search summary). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Guidelines-derivative-products/Pocket-Guidelines/Pericardial-Diseases" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC 2025 official slides (via search summary). <a href="https://www.escardio.org/static-file/Escardio/Guidelines/Products/Slide%20sets/2025/2025%20official%20slides_MyoPeri.pdf" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">Rev Esp Cardiol. Insights into 2025 ESC guidelines (via search summary). <a href="https://www.revespcardiol.org/index.php/en-insights-into-the-2025-esc-guidelines-fo-articulo-S1885585725003226" target="_blank" rel="noopener">REC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline scope, high-risk features, tamponade algorithm", "<span class='warn'>Search summary</span>", "ESC 2025"],["Size grading, causes, ADA, drainage indications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "periefcalc"]], "qc")}
` }
]
});
