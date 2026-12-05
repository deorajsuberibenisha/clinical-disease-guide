/* Pulmonary rehabilitation — COPD and other chronic lung disease — adults. NEW page (batch N-23, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Pulmonary rehabilitation' (last updated Jul 2026: supervised exercise, education, support,
   behavioural intervention; reduces dyspnoea, increases exercise tolerance; reduced hospitalisation and mortality after COPD exacerbation; starting within
   3 months of discharge reduces 1-year mortality and readmissions; hospital, clinic, home, tele- and minimal-resource programmes; combined cardiac–pulmonary;
   4 domains — assessment, components, delivery, quality; assessment: lab or field exercise test (6- or 12-minute walk, shuttle), quality of life,
   dyspnoea, nutrition, occupation; endurance + resistance training; education and self-management; indications: COPD any stage, bronchiectasis, COVID-19,
   CF, ILD, lung cancer, neuromuscular disease, pulmonary hypertension, sarcoidosis, asthma; refer within 3 weeks after COPD exacerbation discharge;
   start early — obstruction correlates weakly with symptoms; underused; pre/post lung transplant; relative contraindications untreated angina, LV
   dysfunction; no complications beyond exercise; components: exercise, inspiratory muscle training, education, nutrition, psychosocial; team; typical
   36 sessions, 2–3/week, 8–12 weeks; interval training (e.g. 30 s intense / 2 min easier)).
   Merck 'Supplemental oxygen therapy' (Jul 2026: oxygen during rehabilitation for exertional desaturation SpO2 ≤88%). Merck 'Rehabilitation for other
   disorders' (Dec 2025: COPD endurance and energy-conservation strategies; supervision motivates). Bhutan STG 2024: chest physiotherapy and postural
   drainage for bronchiectasis/COPD sputum (grep) — no rehab programme. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pulmonary-rehab",
title: "Pulmonary Rehabilitation",
subtitle: "For breathless people with COPD and other chronic lung disease: 8–12 weeks of supervised walking and strength training, breathing techniques and education — refer within 3 weeks of an exacerbation admission",
age: "Adult", specs: ["resp", "rehab", "medicine"],
keywords: ["pulmonary rehabilitation", "COPD rehabilitation", "breathlessness exercise", "6-minute walk test", "6MWT", "inspiratory muscle training", "energy conservation", "pursed lip breathing", "exercise training lung disease", "bronchiectasis exercise", "ILD rehabilitation", "post-COVID rehabilitation", "home-based pulmonary rehabilitation"],
related: ["copd-adult", "bronchiectasis-adult", "ild-adult", "asthma-adult", "pulmonary-hypertension", "covid-19", "lung-cancer-adult", "oxygen-therapy", "cardiac-rehab", "nutrition-adult", "depression-adult", "tb-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pulmonary rehabilitation — supervised exercise, education, self-management and support — reduces breathlessness, improves exercise tolerance and, after a COPD exacerbation, lowers readmissions and deaths ${r(1)}.</p>
<div class="glance">
<div><h4>Who</h4><p>COPD at any stage; also bronchiectasis, ILD, pulmonary hypertension, post-COVID, asthma, lung cancer ${r(1)}.</p></div>
<div><h4>When</h4><p>Refer within 3 weeks of discharge after a COPD exacerbation ${r(1)}.</p></div>
<div><h4>What</h4><p>Endurance + strength training, breathing-muscle training, education, nutrition, psychosocial support ${r(1)}.</p></div>
<div><h4>How long</h4><p>About 36 sessions, 2–3 per week, over 8–12 weeks ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG uses chest physiotherapy and postural drainage for sputum, but no structured pulmonary rehabilitation programme was found ${r(4)}. A minimal-resource home walking and strength programme with a 6-minute walk test at the district hospital is feasible ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Programme components", html: `
${tbl(["Component", "Detail " + r(1)], [
["Assessment", "Exercise test (6-minute walk or shuttle), dyspnoea, quality of life, nutrition, occupation"],
["Exercise training", "Aerobic (walking, cycling) + arm and leg strength; interval training (e.g. 30 s hard / 2 min easy)"],
["Inspiratory muscle training", "Handheld resistive breathing devices"],
["Education and self-management", "Inhaler technique, action plans, energy conservation " + r(3)],
["Nutrition and psychosocial", "Weight, anxiety, depression"]
])}
` },

{ id: "patho", title: "Why it works", html: `${F.chart("Breathlessness spiral", [F.s("Breathless → avoid activity"), F.a, F.s("Muscle deconditioning → more breathless at lower effort"), F.a, F.s("Training improves muscle efficiency, lowers O₂ demand"), F.a, F.e("Less dyspnoea, more activity, fewer admissions")])} <p>${r(1)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Severity threshold", "Once only severe COPD; now any stage " + r(1)],
["Setting", "Centre, home, tele- or minimal-resource programmes all acceptable " + r(1)],
["Oxygen during exercise", "If exertional SpO₂ ≤88% " + r(2)]
])}
` },

{ id: "presentation", title: "Who to refer", html: `
<ul>
<li>Breathless on daily activities despite optimal inhalers, or recently admitted with an exacerbation ${r(1)}.</li>
<li>Relative contraindications: untreated angina, LV dysfunction — other components still possible ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 66-year-old ex-smoker with COPD was discharged after an exacerbation 10 days ago; he can walk only 150 m in 6 minutes. → Refer now (within 3 weeks); 8–12 weeks of supervised walking, leg/arm strength, breathing training, inhaler and action-plan education; check exertional SpO₂ ${r(1)} ${r(2)} ${P("copd-adult", "COPD")}.</p>
` },

{ id: "ddx", title: "Breathless but not improving — check", html: `
${tbl(["Problem", "Clue"], [
["Heart disease", "Chest pain, oedema " + P("hf-adult", "Heart failure")],
["Exertional hypoxaemia", "SpO₂ ≤88% on walking " + r(2) + " " + P("oxygen-therapy", "Oxygen")],
["Anaemia", P("anaemia-adult", "Anaemia")],
["Anxiety/depression", P("depression-adult", "Depression")]
])}
` },

{ id: "invest", title: "Tests", html: `<ul><li>6-minute walk distance and SpO₂ during the walk; dyspnoea and quality-of-life scores at start and end ${r(1)}.</li></ul>` },

{ id: "staging", title: "Referral and progress helper", html: `<div class="calc" data-calc="pulmrehab"></div>` },

{ id: "manage", title: "Running a programme", html: `
<ul>
<li>Individualised prescription; regular progress review ${r(1)}.</li>
<li>Endurance: walking/cycling, building duration; interval training if very breathless ${r(1)}.</li>
<li>Strength: arms and legs; activities using upper and lower limbs reduce oxygen demand ${r(1)} ${r(3)}.</li>
<li>Energy-conservation strategies; supervision improves motivation ${r(3)}.</li>
<li>Oxygen during exercise if exertional SpO₂ ≤88% ${r(2)}.</li>
<li>Multidisciplinary team: doctor, nurse, physio, OT, respiratory therapist, psychologist/social worker ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Optimise inhalers before and during the programme — see ${P("copd-adult", "COPD")} and ${P("asthma-adult", "Asthma")}; oxygen per ${P("oxygen-therapy", "Oxygen therapy")} ${r(2)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Post-TB lung disease:</b> likely to benefit like other chronic lung disease ${LB.exp("NOT IN SOURCE")} ${P("tb-adult", "TB")}.</li>
<li><b>Pulmonary hypertension:</b> exercise-based rehab improves capacity ${r(1)}.</li>
<li><b>Before/after lung transplant:</b> recommended ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Lives far from any centre", "Home-based minimal-resource programme with phone follow-up " + r(1)],
["Desaturates to 84% walking", "Oxygen during exercise; check LTOT criteria " + r(2)],
["Angina during sessions", "Stop exercise component; cardiac review " + r(1)]
])}
` },

{ id: "complications", title: "Risks", html: `<p>No complications beyond those expected from exercise ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat 6-minute walk at the end; encourage lifelong activity; repeat programme after future exacerbations ${r(1)} ${LB.exp("REPEAT PROGRAMME")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Breathless chronic lung disease", [F.s("Optimise drugs, vaccines, stop smoking"), F.a, F.s("Baseline 6MWT + SpO₂, dyspnoea, nutrition"), F.a, F.s("8–12 weeks: endurance + strength + IMT + education"), F.a, F.e("Reassess; maintain activity")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting until COPD is severe", "Missed benefit", "Refer at any stage " + r(1)],
["No referral after an admission", "More readmissions/deaths", "Refer within 3 weeks " + r(1)],
["Rest advised for breathlessness", "Deconditioning", "Graded exercise " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical pulmonary rehab schedule?", "About 36 sessions, 2–3 per week, over 8–12 weeks.")}
${qa("Intern/MO", "When to refer after a COPD exacerbation admission?", "Within 3 weeks of discharge.")}
${qa("Registrar", "Field test used to assess and track progress?", "6-minute walk test (or shuttle walk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pulmonary rehabilitation. Last updated Jul 2026. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/pulmonary-rehabilitation/pulmonary-rehabilitation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Supplemental oxygen therapy. Last updated Jul 2026.</li>
<li id="ref-3">Merck Manual Professional. Rehabilitation for other disorders (COPD). Last updated Dec 2025.</li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (chest physiotherapy and postural drainage).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pulmonary rehab + oxygen + other", "<span class='pass'>Read</span>", "2025–2026"], ["GOLD/BTS guideline", "<span class='unv'>Not read</span>", "Cited by Merck"], ["Bhutan programme", "<span class='unv'>Not found</span>", "Marked"]], "qc")}` }
]
});
})();
