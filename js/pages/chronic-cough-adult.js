/* Chronic cough in adults — approach (TB first in Bhutan), common causes, red flags, treatment of cause. NEW page (batch N-26, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Cough in adults' (last updated Nov 2025: acute <3 weeks, subacute 3–8 weeks, chronic >8 weeks;
   chronic causes — upper airway cough syndrome/postnasal drip, asthma, GERD, chronic bronchitis/COPD, ACE inhibitors (less often ARBs), unexplained/
   refractory chronic cough; reflex/psychogenic component may develop; history — timing (recumbent → GERD or heart failure), triggers (cold air, odours),
   URI symptoms, fever/chest pain, night sweats/weight loss (tumour, TB), heartburn, choking with food (aspiration); past respiratory infections, allergies,
   asthma, COPD, GERD, TB/HIV risk, smoking; occupational exposures, travel; red flags — dyspnoea, haemoptysis, weight loss, persistent fever, TB/HIV risk;
   TB → IGRA, sputum AFB; tumour → CXR, CT, bronchoscopy; chest radiograph when presumptive treatment fails; treat the cause; cough suppressants little
   evidence — dextromethorphan, codeine (dependence); expectorants limited; hydration, steam, honey/demulcents soothing; ERS chronic cough guideline cited).
   Bhutan: national TB programme rule used in tb-adult page — cough ≥2 weeks (or any duration with TB symptoms) → TB testing; STG pertussis/COPD/asthma
   chapters exist (linked). ACE-inhibitor cough timing and empirical trial durations not in extract — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "chronic-cough-adult",
title: "Chronic Cough in Adults",
subtitle: "Cough for more than 8 weeks: exclude TB (test anyone coughing 2 weeks or more), lung cancer and heart failure, then work through postnasal drip, asthma, reflux, COPD/smoking and ACE inhibitors",
age: "Adult", specs: ["resp", "medicine", "id"],
keywords: ["chronic cough", "persistent cough", "cough more than 8 weeks", "subacute cough", "postnasal drip", "upper airway cough syndrome", "cough-variant asthma", "reflux cough", "ACE inhibitor cough", "smoker's cough", "TB cough 2 weeks", "refractory chronic cough", "codeine cough", "dextromethorphan", "honey cough"],
related: ["tb-adult", "asthma-adult", "copd-adult", "gerd-adult", "allergic-rhinitis", "lung-cancer-adult", "hf-adult", "bronchiectasis-adult", "ild-adult", "pertussis", "haemoptysis-adult", "occupational-health", "bronchitis-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cough is acute if under 3 weeks, subacute at 3–8 weeks and chronic beyond 8 weeks. Common chronic causes are postnasal drip, asthma, reflux, COPD/smoking and ACE inhibitors — but in Bhutan TB must be excluded early ${r(1)} ${P("tb-adult", "TB")}.</p>
<div class="glance">
<div><h4>TB first</h4><p>Cough ≥2 weeks → sputum TB test (national programme) ${P("tb-adult", "TB page")}.</p></div>
<div><h4>Red flags</h4><p>Breathlessness, haemoptysis, weight loss, persistent fever, TB/HIV risk ${r(1)}.</p></div>
<div><h4>Common causes</h4><p>Postnasal drip, asthma, GERD, COPD/bronchitis, ACE inhibitor ${r(1)}.</p></div>
<div><h4>Treat</h4><p>The cause; suppressants have little evidence ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The national TB programme tests anyone with cough for 2 weeks or more, or cough of any duration with fever, night sweats or weight loss — see ${P("tb-adult", "TB — Adults")}. Smoke from wood stoves (bukhari) and tobacco are common irritants ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Cause", "Clues " + r(1)], [
["Upper airway cough syndrome (postnasal drip)", "Rhinorrhoea, throat clearing, sinus symptoms " + P("allergic-rhinitis", "Rhinitis")],
["Asthma (incl. cough-variant)", "Night/exercise/cold-air cough, wheeze " + P("asthma-adult", "Asthma")],
["GERD", "Heartburn, cough lying down " + P("gerd-adult", "GERD")],
["Chronic bronchitis / COPD", "Smoker, sputum " + P("copd-adult", "COPD")],
["ACE inhibitor", "On enalapril/ramipril etc. (less often ARB)"],
["TB", "Fever, night sweats, weight loss, haemoptysis " + P("tb-adult", "TB")],
["Lung cancer", "Smoker, changed cough, haemoptysis " + P("lung-cancer-adult", "Lung cancer")],
["Heart failure", "Cough lying flat, oedema " + P("hf-adult", "Heart failure")],
["Post-infectious / pertussis", "After URTI; whoops " + P("pertussis", "Pertussis")],
["Bronchiectasis, ILD, aspiration", "Large sputum; crackles; choking with food " + P("bronchiectasis-adult", "Bronchiectasis")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Cough reflex", [F.s("Irritant receptors in airway, larynx, oesophagus"), F.a, F.s("Vagal afferents → brainstem cough centre"), F.a, F.s("Ongoing stimulus (mucus, inflammation, acid, drug)"), F.a, F.e("Sensitised reflex — cough can persist after the cause")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Cough suppressants", "Little evidence; reserve; codeine causes dependence " + r(1)],
["Chest x-ray timing", "Merck: when presumptive treatment fails (earlier with red flags) " + r(1) + "; Bhutan: TB testing at ≥2 weeks " + P("tb-adult", "TB")],
["Empirical trials", "Treat the likely cause (e.g. inhaled steroid, PPI, nasal steroid) " + LB.exp("TRIAL LENGTHS NOT IN SOURCE")]
])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Duration, timing (lying down → GERD or heart failure), triggers (cold air, odours), sputum, blood ${r(1)}.</li>
<li>Rhinorrhoea/postnasal drip, heartburn, choking with food, fever, night sweats, weight loss ${r(1)}.</li>
<li>Smoking, ACE inhibitor, asthma/COPD, TB contact or HIV risk, occupational exposure ${r(1)} ${P("occupational-health", "Occupational health")}.</li>
<li>Examine: respiratory distress, wasting, nodes, nose/throat, chest, heart, legs ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 55-year-old on enalapril for 4 months has a dry tickly cough for 10 weeks; no fever or weight loss; sputum TB test negative. → Likely ACE-inhibitor cough: switch to an alternative (e.g. amlodipine or ARB); review in a few weeks ${r(1)} ${LB.exp("RESOLUTION TIME")} ${P("htn-adult", "Hypertension")}.</p>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Red flag " + r(1), "Think of"], [
["Breathlessness", "COPD, heart failure, ILD, cancer"],
["Haemoptysis", "TB, cancer, bronchiectasis " + P("haemoptysis-adult", "Haemoptysis")],
["Weight loss, night sweats, persistent fever", "TB, cancer, HIV"],
["TB/HIV risk", "Sputum TB tests, HIV test"],
["Change in a smoker's usual cough", "Lung cancer"]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Sputum for TB (per national programme) in cough ≥2 weeks ${P("tb-adult", "TB")}.</li>
<li>Chest x-ray with red flags or when presumptive treatment fails ${r(1)}.</li>
<li>Spirometry (asthma/COPD); CT and bronchoscopy for suspected tumour ${r(1)}.</li>
<li>HIV test if risk ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Chronic cough sorter", html: `<div class="calc" data-calc="coughcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause: nasal treatment for postnasal drip, inhaled therapy for asthma/COPD, reflux treatment, stop ACE inhibitor, stop smoking ${r(1)}.</li>
<li>Avoid irritants: tobacco and indoor smoke ${r(1)} ${LB.loc()}.</li>
<li>Symptom relief: fluids, steam, honey/demulcents; dextromethorphan short term; avoid codeine where possible (dependence) ${r(1)}.</li>
<li>Refractory chronic cough: specialist review ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Dextromethorphan", "Short-term cough suppression " + r(1), "Limited evidence"],
["Codeine", "Antitussive " + r(1), "Dependence, constipation"],
["Guaifenesin", "Expectorant " + r(1), "Limited benefit"],
["Cause-specific drugs", "Inhalers, PPI, nasal steroid", P("asthma-adult", "Asthma") + ", " + P("gerd-adult", "GERD")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>People living with HIV:</b> TB and other infections — test early ${r(1)} ${P("hiv-adult", "HIV")}.</li>
<li><b>Smokers &gt;40:</b> chest x-ray sooner ${LB.exp("AGE NOT IN SOURCE")}.</li>
<li><b>Children:</b> asthma is more common as a cause ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sputum-negative but weight loss and night sweats", "CXR, repeat/Xpert, consider HIV, specialist " + P("tb-adult", "TB")],
["Cough only when lying down", "GERD or heart failure — check for oedema, orthopnoea " + r(1)],
["Asks for codeine syrup repeatedly", "Dependence risk — treat cause " + r(1)]
])}
` },

{ id: "complications", title: "Complications of chronic cough", html: `<p>Sleep loss, rib fractures, urinary incontinence, syncope, hernia, social embarrassment ${LB.exp("NOT IN SOURCE")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review after treating the likely cause; escalate to CXR/spirometry/specialist if no response ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Cough ≥ 2–8 weeks", [F.s("TB test if ≥2 weeks (Bhutan)"), F.a, F.d("Red flags?"), F.a, F.b([["Yes", F.s("CXR now ± CT; TB, cancer, HF")], ["No", F.s("Smoking? ACE inhibitor? Postnasal drip? Asthma? GERD?")]]), F.a, F.s("Treat likely cause"), F.a, F.e("No response → CXR, spirometry, specialist")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated cough syrups for months", "TB/cancer missed", "TB test at 2 weeks; CXR if no response " + r(1)],
["Not checking drug list", "ACE-inhibitor cough missed", "Ask about BP medicines " + r(1)],
["Codeine for chronic cough", "Dependence", "Treat cause " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Definition of chronic cough?", "Cough lasting more than 8 weeks.")}
${qa("Intern/MO", "Bhutan TB testing trigger?", "Cough for 2 weeks or more (or any duration with TB symptoms).")}
${qa("Registrar", "Name four common causes of chronic cough.", "Postnasal drip, asthma, GERD, COPD/chronic bronchitis (also ACE inhibitors).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Cough in adults. Last updated Nov 2025. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/cough-in-adults" target="_blank" rel="noopener">merckmanuals.com</a> (cites ERS chronic cough guideline).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck cough in adults", "<span class='pass'>Read</span>", "Nov 2025"], ["Bhutan TB rule", "<span class='pass'>Via TB page</span>", "≥2 weeks"], ["ERS guideline directly", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
