/* Exercise prescription — NEW (batch N-153, 22 Dec 2026, session fac334e4). Sources (search summaries): WHO 2020 Guidelines on physical activity and sedentary behaviour (Bull et al. BJSM 2020; NBK566048 — adults 150–300 min moderate or 75–150 min vigorous aerobic activity weekly or equivalent, muscle strengthening ≥ 2 days; older adults ≥ 65 add varied multicomponent activity emphasising balance and strength ≥ 3 days; children/adolescents average 60 min/day, vigorous and bone/muscle-strengthening ≥ 3 days; applies to chronic conditions and disability; reduce sedentary time; some activity better than none; recommendations for pregnancy/postpartum); WHO news release 2020 (up to 5 million deaths a year avertable); WHO Europe fact sheet (inactivity ~6% CHD, 7% type 2 diabetes, 10% breast and colon cancer burden). Bhutan STG: no section. Marked: pre-exercise screening and FITT details (expert), Bhutan context (local). */
registerPage({
id: "exercise-prescription",
title: "Exercise Prescription — Physical Activity for Health",
subtitle: "Every adult should get 150–300 minutes of moderate activity a week plus muscle strengthening twice a week; older adults add balance training. Prescribing activity like a medicine — specific, gradual, safe — prevents and treats diabetes, heart disease, depression and falls.",
age: "All ages", specs: ["medicine","rehab","ph"],
keywords: ["exercise prescription","physical activity guidelines","WHO 2020","150 minutes","moderate intensity","vigorous intensity","muscle strengthening","sedentary behaviour","FITT","older adults balance","physical inactivity"],
related: ["cardiac-rehab","dm-adult","htn-adult","obesity-adult","osteoporosis-adult","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Adults: <b>150–300 min/week moderate</b> (or 75–150 min vigorous) aerobic activity plus <b>muscle strengthening ≥ 2 days</b>.${r(1)} Older adults: add <b>balance and strength</b> training ≥ 3 days.${r(1,2)} Children: <b>60 min/day</b> on average.${r(1)} Sit less; some is better than none.${r(1)}</p>
<div class="glance">
<div><h4>Adults</h4><p>150–300 min moderate.</p></div>
<div><h4>Strength</h4><p>≥ 2 days.</p></div>
<div><h4>≥ 65</h4><p>+ balance ≥ 3 days.</p></div>
<div><h4>Children</h4><p>60 min/day.</p></div>
<div><h4>Pregnancy</h4><p>150 min if no contraindication.</p></div>
<div><h4>Start</h4><p>Low, build slowly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Walking to work, archery, farming, circumambulating chortens and prostrations can all count as moderate activity ${LB.loc()}. Urban sedentary lifestyles and rising NCDs make activity advice part of every NCD clinic visit ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Benefits", html: `
<p>Regular activity prevents and helps manage heart disease, type 2 diabetes and cancer, reduces depression and anxiety, and slows cognitive decline.${r(2)} Inactivity accounts for about 6% of coronary heart disease and 7% of type 2 diabetes burden worldwide.${r(3)}</p>
` },

{ id: "patho", title: "Intensity guide", html: `
${tbl(["Intensity", "Talk test", "Examples"], [["Moderate", "Can talk, not sing", "Brisk walking, farm work, cycling slowly"],["Vigorous", "Few words only", "Running, uphill hiking, football"]])}
<p>${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Bout length", "Older WHO: ≥ 10-minute bouts; 2020: any amount counts", "Any amount counts (2020)"]])}
` },

{ id: "presentation", title: "Who needs a prescription", html: `
<ul><li>Everyone; especially diabetes, hypertension, obesity, depression, osteoarthritis, osteoporosis, COPD, after MI (see cardiac-rehab) ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "When to check first", html: `
${tbl(["Situation", "Action"], [["Chest pain, syncope on exertion", "Cardiac assessment before vigorous exercise"],["Uncontrolled BP (e.g. ≥ 180/110)", "Control first " + LB.exp()],["Diabetes on insulin", "Hypoglycaemia plan"],["Unstable joint/acute injury", "Physiotherapy"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Assessment", html: `
<p>Current activity (minutes/week), barriers, conditions, medicines ${LB.exp()}.</p>
` },

{ id: "staging", title: "Activity prescription tool", html: `
<p>Enter age, current minutes and conditions: the tool gives the target and a starting plan.</p>
<div class="calc" data-calc="exrx"></div>
` },

{ id: "manage", title: "Writing the prescription (FITT)", html: `
<ol><li><b>Frequency</b>: most days.</li><li><b>Intensity</b>: moderate (talk test).</li><li><b>Time</b>: build to 150–300 min/week.${r(1)}</li><li><b>Type</b>: aerobic + strength ≥ 2 days (+ balance if older).${r(1)}</li><li>Increase by small steps; set goals; review at follow-up ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Diabetes on insulin/sulfonylurea: carry sugar, check glucose; adjust dose with specialist ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Advice"], [["Pregnancy/postpartum", "≥ 150 min moderate if no contraindication"],["Older adults", "Balance and strength ≥ 3 days to prevent falls"],["Disability/chronic disease", "Same targets as able"],["Children", "60 min/day average, limit screen time"]])}
<p>${r(1)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Office worker, no activity, BMI 31", "Start 10-min walks twice daily; build to 150 min"],["70-year-old with two falls", "Balance/strength programme ≥ 3 days"],["Knee osteoarthritis", "Low-impact walking, strengthening"]])}
` },

{ id: "complications", title: "Risks", html: `
<p>Musculoskeletal injury (start slow); rare cardiac events in unfit people doing sudden vigorous exercise ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ask about minutes/week at each visit ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient", [F.s("Ask minutes/week"), F.a, F.s("Red flags?"), F.a, F.e("FITT prescription, review")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Vague 'exercise more'", "No change", "Specific minutes, type, days"],["Starting too hard", "Injury, dropout", "Build gradually"],["Forgetting strength/balance", "Falls, frailty", "Include them"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Adult aerobic target?", "150–300 min moderate per week.")}
${qa("Intern/MO", "Strength training frequency?", "At least 2 days per week.")}
${qa("Specialist", "Extra for older adults?", "Multicomponent balance and strength training ≥ 3 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO Guidelines on physical activity and sedentary behaviour 2020 (Bull FC et al. Br J Sports Med 2020) — summary.</li>
<li id="ref-2">WHO news release 25 Nov 2020 — summary.</li>
<li id="ref-3">WHO Europe physical activity fact sheet — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO 2020", "<span class='warn'>Search summaries</span>", ""],["Screening thresholds", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "exrx"]], "qc")}
` }
]
});
