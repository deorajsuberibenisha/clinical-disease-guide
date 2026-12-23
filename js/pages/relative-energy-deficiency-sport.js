/* Relative energy deficiency in sport (REDs) — NEW (batch N-250, 22 Dec 2026). Related: amenorrhoea-approach, eating-disorders, stress-fractures, osteoporosis-adult, bone-density-dxa-interpretation, athletic-groin-pain, male-hypogonadism, vitamin-d-deficiency, iron-deficiency-without-anaemia, exercise-prescription. Sources: the batch search did not return REDs content — content recalled from IOC 2023 consensus statement on relative energy deficiency in sport (Mountjoy et al., BJSM 2023; REDs CAT2), Female Athlete Triad Coalition 2014 consensus, Endocrine Society 2017 functional hypothalamic amenorrhoea guideline (transdermal oestradiol, COC not for bone), marked. Calculator: redscalc. */
registerPage({
id: "relative-energy-deficiency-sport",
title: "Relative energy deficiency in sport (REDs)",
subtitle: "REDs is impaired physiological and psychological function from low energy availability (LEA): energy intake insufficient for the energy spent in exercise. It replaces and extends the \"female athlete triad\" (low energy availability, menstrual dysfunction, low BMD) and occurs in men too. At risk: endurance, aesthetic (gymnastics, dance), weight-class and jumping sports; disordered eating; rapid growth. Effects: Menstrual dysfunction (functional hypothalamic amenorrhoea) or low testosterone and libido in men; Bone stress injuries and low BMD (Z-score under −1 in athletes is a concern); Reduced performance, fatigue, recurrent illness; Bradycardia and hypotension, GI problems; Low mood and anxiety, impaired growth; Screening and assessment (IOC 2023 consensus, REDs CAT2): history (diet, training load, weight change, menstrual history), eating-disorder screen, weight and BMI. Tests: FBC, ferritin, TFT (low T3); LH, FSH, oestradiol or testosterone; prolactin and hCG to exclude other causes; Glucose, electrolytes, 25-OH vitamin D; ECG if bradycardic; DXA if amenorrhoea 6 months or more, or bone stress injuries; Management: a multidisciplinary team (sports physician, dietitian, psychologist). Increase energy intake and/or reduce training to restore energy availability. Return of menses may take 6–12 months; Calcium and vitamin D; Treat eating disorders; manage high risk (severe bradycardia under 40, electrolyte disturbance, orthostasis) as an inpatient; The oral contraceptive pill does NOT restore bone or treat the cause; it masks menstrual status. Transdermal oestradiol with cyclic progestogen may be considered for bone protection if non-pharmacological measures fail; Sport participation by risk category (green, yellow, red);",
age: "Adolescents and adults", specs: ["rehab","endo","psych"],
keywords: ["relative energy deficiency in sport","REDs","female athlete triad","low energy availability","functional hypothalamic amenorrhoea athlete","bone stress injury athlete","IOC 2023 REDs consensus","REDs CAT2","disordered eating athletes","oral contraceptive does not protect bone","transdermal oestradiol athletes","male athlete low testosterone"],
related: ["amenorrhoea-approach","eating-disorders","stress-fractures","osteoporosis-adult","bone-density-dxa-interpretation","athletic-groin-pain","male-hypogonadism","vitamin-d-deficiency","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Low energy availability harms hormones, bone, performance and mood in both sexes; screen athletes with amenorrhoea, stress fractures, weight loss or recurrent illness; exclude other causes (hCG, prolactin, TFT); treat by increasing intake and reducing training with a dietitian and psychologist; the pill does not protect bone.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Low energy availability.</p></div>
<div><h4>Women</h4><p>Amenorrhoea.</p></div>
<div><h4>Men</h4><p>Low testosterone.</p></div>
<div><h4>Bone</h4><p>Stress fractures.</p></div>
<div><h4>Treat</h4><p>Eat more, train less.</p></div>
<div><h4>Pill</h4><p>Doesn't help bone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Relevant for national athletes, archers and students in boarding schools with restricted diets — ask about menstrual history in all female athletes; dietitian services are available at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>An underdiagnosed syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>LEA suppresses the hypothalamic–pituitary axes, reducing oestrogen, testosterone, T3 and IGF-1.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Energy availability thresholds (30 kcal/kg FFM/day).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Amenorrhoea, fractures, fatigue, illness, mood change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pregnancy, PCOS, hyperprolactinaemia, thyroid disease, coeliac, eating disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>hCG, LH/FSH, oestradiol, prolactin, TFT, FBC, ferritin, vit D.</li><li>DXA, ECG.</li></ul>
` },

{ id: "staging", title: "REDs tool", html: `
<p>Tick features: the tool estimates risk and actions.</p>
<div class="calc" data-calc="redscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Restore energy availability; MDT.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("calcium_vitd")}; ${dr("cholecalciferol")}; ${dr("ferrous")} if iron deficient; transdermal oestradiol (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: peak bone mass at risk.</li><li>Men: cyclists, rowers, jockeys.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Runner 19, amenorrhoea 8 months, tibial stress fracture", "REDs — DXA, dietitian, reduce load"],["HR 36, orthostatic, electrolytes low", "Red category — admit"],["Athlete on COC, 'normal periods'", "Withdrawal bleeds mask REDs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteoporosis, fractures, infertility, cardiac risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Menses, weight, DXA in 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Athlete with amenorrhoea/fracture", [F.s("Exclude other causes"), F.a, F.d("Low energy availability?"), F.b([["Yes", F.e("REDs: MDT, energy, bone")], ["No", F.e("Investigate other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing COC for bone", "Masks problem", "Treat LEA"],["Missing men", "Untreated", "Ask about libido, fractures"],["Not screening eating disorders", "Progression", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Triad components?", "LEA, menstrual dysfunction, low BMD.")}
${qa("Intern/MO", "Does the pill protect bone?", "No.")}
${qa("Specialist", "Bone-protective hormone option?", "Transdermal oestradiol + cyclic progestogen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mountjoy M, et al. IOC 2023 consensus on REDs (BJSM 2023) (recalled, not searched). <a href="https://bjsm.bmj.com/content/57/17/1073" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-2">De Souza MJ, et al. Female Athlete Triad Coalition consensus (2014) (recalled). <a href="https://bjsm.bmj.com/content/48/4/289" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-3">Gordon CM, et al. Functional hypothalamic amenorrhea — Endocrine Society guideline (2017) (recalled). <a href="https://academic.oup.com/jcem/article/102/5/1413/3077281" target="_blank" rel="noopener">JCEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, assessment, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "redscalc"]], "qc")}
` }
]
});
