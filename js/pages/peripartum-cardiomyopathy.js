/* Peripartum cardiomyopathy (PPCM) — NEW (batch N-198, 22 Dec 2026). Related: heart-disease-pregnancy, hf-adult, dilated-cardiomyopathy, cardiomyopathy-adult, preeclampsia-preg, puerperal-preg, vte-pregnancy, contraception-adult, prescribing-pregnancy, takotsubo-cardiomyopathy. Sources (search summaries): Regitz-Zagrosek V, et al. 2018 ESC Guidelines for management of cardiovascular diseases during pregnancy: bromocriptine class IIb in PPCM. HFA/ESC position statement on pathophysiology, diagnosis and management of PPCM (new treatment recommendations) and HFA practical guidance on long-term prognosis, subsequent pregnancy, contraception: PPCM = idiopathic cardiomyopathy with HF secondary to LV systolic dysfunction toward end of pregnancy or months after delivery. JACC State-of-the-Art Review 2020 (PubMed 31948651); reviews (PMC5971672; PMC6249133; Springer 2021; Dovepress 2017; UCT thesis; ESC Textbook): subsequent pregnancy substantial relapse/death risk with incomplete recovery; persistent LV dysfunction worse outcomes; bromocriptine contraindicated in pregnancy-induced hypertension, individualised. NHLBI: delay pregnancy until recovery. LVEF &lt; 45%, BOARD (bromocriptine, OMT, anticoagulation, vasoRelaxants, Diuretics), bromocriptine 2.5 mg bd 2 wk then od 6 wk, anticoagulation EF ≤ 35%, recovery ~50%, breastfeeding, WCD, drugs safe in pregnancy/lactation recalled, marked. Calculator: ppcmcalc. */
registerPage({
id: "peripartum-cardiomyopathy",
title: "Peripartum cardiomyopathy (PPCM)",
subtitle: "Peripartum cardiomyopathy is idiopathic heart failure from left ventricular systolic dysfunction (LVEF usually < 45%) arising towards the end of pregnancy or in the months after delivery, with no other cause. Risk factors are African or South Asian ancestry, older age, multiparity, twins, pre-eclampsia and hypertension. It presents with breathlessness, orthopnoea, oedema, fatigue, palpitations or thromboembolism, often mistaken for normal pregnancy. Diagnose with echo and NT-proBNP. Treat as heart failure with pregnancy-safe drugs: in pregnancy beta-blocker, hydralazine with nitrate and diuretics, with no ACE inhibitor, ARB, ARNI or MRA. After delivery give full guideline-directed therapy. ESC 2018 gave bromocriptine IIb (the BOARD regimen with anticoagulation), and the HFA supports it in severe disease. Anticoagulate if LVEF ≤ 35% with bromocriptine, or if there is thrombus or AF. About half recover. A later pregnancy carries high relapse and death risk if LV function has not normalised.",
age: "Pregnant and postpartum women", specs: ["cardio","obg","medicine"],
keywords: ["peripartum cardiomyopathy","PPCM","pregnancy heart failure","postpartum cardiomyopathy","bromocriptine PPCM","BOARD regimen","LVEF 45% pregnancy","NT-proBNP pregnancy","subsequent pregnancy cardiomyopathy","wearable defibrillator","anticoagulation PPCM","postpartum breathlessness"],
related: ["heart-disease-pregnancy","hf-adult","dilated-cardiomyopathy","cardiomyopathy-adult","preeclampsia-preg","puerperal-preg","vte-pregnancy","contraception-adult","prescribing-pregnancy","takotsubo-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Idiopathic LV systolic dysfunction late pregnancy or months postpartum;${r(2)} bromocriptine class IIb (ESC 2018);${r(1)} subsequent pregnancy with incomplete recovery risks relapse and death.${r(3,4)}</p>
<div class="glance">
<div><h4>When</h4><p>Late preg–5 mo pp.</p></div>
<div><h4>EF</h4><p>&lt; 45%.</p></div>
<div><h4>Test</h4><p>Echo, BNP.</p></div>
<div><h4>Pregnant</h4><p>BB, hydralazine.</p></div>
<div><h4>Option</h4><p>Bromocriptine.</p></div>
<div><h4>Future</h4><p>Counsel.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Breathlessness and swelling after delivery should not be dismissed as normal — check SpO₂, JVP and arrange echo at the regional hospital ${LB.loc()}. Bromocriptine may need special procurement; ensure contraception counselling before discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~1:1000–4000 deliveries, higher in Africa and South Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oxidative stress cleaves prolactin into an angiostatic 16-kDa fragment, plus anti-angiogenic factors (sFlt-1) and genetic susceptibility (titin variants).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Routine vs selective bromocriptine; anticoagulation threshold.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspnoea, orthopnoea, PND, cough, oedema, tachycardia, gallop, crackles; arrhythmia, embolic stroke, cardiogenic shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-eclampsia with pulmonary oedema, PE, amniotic fluid embolism, pre-existing DCM, valvular disease (rheumatic MS), Takotsubo, myocarditis, anaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo (LVEF, LV thrombus); NT-proBNP; ECG; CXR (shielded).</li><li>FBC, U&E, LFT, TSH, troponin; exclude PE.</li></ul>
` },

{ id: "staging", title: "PPCM tool", html: `
<p>Enter LVEF and status: the tool suggests treatment elements.</p>
<div class="calc" data-calc="ppcmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute HF: oxygen, diuretics, vasodilators; shock → inotropes/ECMO in specialist centre (avoid dobutamine if possible).</li><li>Pregnant: beta-blocker (metoprolol), hydralazine + nitrate, diuretics; LMWH; planned delivery by MDT.</li><li>Postpartum: ACE-I/ARB/ARNI, beta-blocker, MRA, SGLT2i (avoid in breastfeeding where unsafe — enalapril, metoprolol acceptable).</li><li>Bromocriptine (stops lactation) with anticoagulation in severe cases.${r(1)}</li><li>Anticoagulate if thrombus, AF, EF ≤ 35% on bromocriptine.</li><li>Contraception and pre-pregnancy counselling.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metoprolol")}; ${dr("bisoprolol")}; ${dr("hydralazine")}; ${dr("furosemide")}; ${dr("enalapril")}; ${dr("spironolactone")}; ${dr("enoxaparin")}; bromocriptine, isosorbide dinitrate (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Breastfeeding: enalapril, metoprolol acceptable; bromocriptine stops lactation.</li><li>Twin pregnancy, pre-eclampsia: higher risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 10 postpartum, breathless, EF 25%", "PPCM: HF therapy, LMWH, consider bromocriptine"],["Wants another pregnancy, EF 40%", "Advise against — high risk"],["Recovered EF 55%", "Still higher risk; pre-pregnancy cardiology review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiogenic shock, arrhythmia/sudden death, LV thrombus, stroke, persistent HF, relapse in later pregnancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo at 6 weeks, 6 months, yearly; taper therapy cautiously after recovery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breathless late pregnancy/postpartum", [F.s("Echo, NT-proBNP"), F.a, F.d("LVEF &lt; 45%, no other cause?"), F.b([["Yes", F.e("PPCM: HF therapy ± bromocriptine, anticoagulation")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing symptoms to pregnancy", "Delay", "BNP/echo"],["ACE-I during pregnancy", "Fetotoxic", "Hydralazine/nitrate"],["No contraception plan", "High-risk pregnancy", "Counsel early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Timing of PPCM?", "End of pregnancy to months after delivery.")}
${qa("Intern/MO", "Vasodilator in pregnancy?", "Hydralazine with nitrate.")}
${qa("Specialist", "Disease-specific therapy?", "Bromocriptine (with anticoagulation).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC Textbook of Cardiovascular Medicine: PPCM (ESC 2018 bromocriptine IIb) (via search summary). <a href="https://academic.oup.com/esc/book/35489/chapter/312419474" target="_blank" rel="noopener">OUP</a></li>
<li id="ref-2">Peripartum cardiomyopathy: JACC State-of-the-Art Review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31948651/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NHLBI. Cardiomyopathy and pregnancy (via search summary). <a href="https://www.nhlbi.nih.gov/health/cardiomyopathy/pregnancy" target="_blank" rel="noopener">NHLBI</a></li>
<li id="ref-4">PPCM review (PMC5971672) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5971672/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, bromocriptine IIb, subsequent pregnancy risk", "<span class='warn'>Search summary</span>", "ESC/HFA/reviews"],["EF cut-off, BOARD doses, anticoagulation threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ppcmcalc"]], "qc")}
` }
]
});
