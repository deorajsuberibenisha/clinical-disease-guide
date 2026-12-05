/* Routine antenatal care — visit schedule, checks, supplements, danger signs. NEW page (batch N-24, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Evaluation of the obstetric patient' (last updated Oct 2026: preconception visit; folic acid
   0.4–0.8 mg daily for all who may become pregnant, 4 mg if previous NTD from 3 months before conception to 12 weeks; first visit 6–8 weeks; follow-up
   ~4-weekly to 28 weeks, 2-weekly 28–36, weekly from 36; more often if high risk; history incl. obstetric G/P notation; BP and weight every visit; urine
   dipstick; fundal height landmarks 12 wk symphysis, 16 wk midway, 20 wk umbilicus, >20 wk cm ≈ weeks; fetal heart each visit; movements 16–20 weeks;
   EDD = LMP + 280 days (+ cycle length − 28); normal delivery −3 to +2 weeks of EDD; preterm <37, post-term >42 weeks; first-trimester ultrasound most
   accurate, redating thresholds; extra calories 0 / ~340 / ~450 kcal by trimester; weight gain concern >1.4 kg/month early or <0.9 kg/month; iron 27 mg in
   prenatal vitamins, IDA ~65 mg elemental (325 mg ferrous sulfate); alternate-day iron if GI effects; food safety (Listeria, mercury); warning symptoms).
   NICE NG201 Antenatal care (19 Aug 2021, recommendations read): pre-eclampsia risk at booking and in 2nd trimester → aspirin per NICE hypertension in
   pregnancy; BP at every visit with validated device; first hypertension ≥140/90 after 20+0 weeks → secondary care within 24 h; symphysis–fundal height at
   each visit after 24+0 weeks (not more than 2-weekly); ultrasound for growth concerns.
   Bhutan STG 2024 hypertensive disorders follow-up: low-dose aspirin 150 mg daily from 12–16 weeks to 36 weeks if 1 major or ≥2 moderate risk factors;
   anaemia in pregnancy section exists (see anaemia-preg). WHO 2016 ANC (8 contacts) NOT read — IRIS PDF blocked; marked. NEML: ferrous sulphate + folic
   acid 0.4 mg, folic acid 5 mg, aspirin listed (aspirin per existing pages). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "antenatal-care",
title: "Antenatal Care — Routine Visits and Checks",
subtitle: "First visit at 6–8 weeks, then regular checks of BP, urine, weight, fundal height and fetal heart; folic acid and iron; aspirin for pre-eclampsia risk; teach the danger signs",
age: "Adult, Adolescent", specs: ["obg", "ph"],
keywords: ["antenatal care", "ANC", "prenatal care", "booking visit", "antenatal visit schedule", "estimated date of delivery", "EDD calculator", "Naegele", "gestational age", "fundal height", "folic acid pregnancy", "iron supplement pregnancy", "aspirin pre-eclampsia prevention", "danger signs in pregnancy", "gravida para", "weight gain pregnancy"],
related: ["anaemia-preg", "preeclampsia-preg", "dm-pregnancy", "uti-preg", "hyperemesis-preg", "aph-preg", "miscarriage-preg", "ectopic-preg", "pretermlabour-preg", "labour-preg", "neural-tube-defects", "immunisation-schedule", "ppd-preg", "rhiso-preg"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Antenatal care finds and prevents problems for mother and baby: it monitors blood pressure, growth and wellbeing, gives supplements and prevention, and prepares the family for birth ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Schedule</h4><p>First visit 6–8 weeks; about 4-weekly to 28 weeks, 2-weekly 28–36, weekly from 36 ${r(1)}.</p></div>
<div><h4>Every visit</h4><p>BP, weight, urine dipstick, fundal height (after 24 weeks), fetal heart, danger-sign questions ${r(1)} ${r(2)}.</p></div>
<div><h4>Supplements</h4><p>Folic acid 0.4–0.8 mg (4 mg after a previous NTD); iron ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Aspirin 150 mg from 12–16 to 36 weeks if pre-eclampsia risk (STG) ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's national MCH programme sets its own contact schedule and booklet ${LB.exp("NATIONAL ANC PROTOCOL NOT READ")}. The STG recommends low-dose aspirin 150 mg daily from 12–16 weeks to 36 weeks for women with one major or two moderate pre-eclampsia risk factors ${r(3)}. Iron–folic acid (0.4 mg) and folic acid 5 mg tablets are on the NEML 2025 ${r(4)}. The WHO 2016 eight-contact model could not be read (download blocked) ${LB.exp("WHO ANC NOT READ")}.</p>`)}
` },

{ id: "overview", title: "What each visit includes", html: `
${tbl(["Item", "Detail"], [
["History (booking)", "Previous pregnancies (G/P), medical, psychiatric, family history, drugs, social factors " + r(1)],
["Every visit", "BP (validated device), weight, urine dipstick (protein, infection), fetal heart, ask about danger symptoms " + r(1) + " " + r(2)],
["After 24 weeks", "Symphysis–fundal height each visit (not more often than 2-weekly) " + r(2)],
["Risk review", "Pre-eclampsia risk at booking and in the second trimester " + r(2)],
["Counselling", "Diet, weight gain, food safety, mental health, birth preparedness " + r(1)]
])}
` },

{ id: "patho", title: "Dating the pregnancy", html: `${F.chart("Gestational age", [F.s("EDD = LMP + 280 days (+ cycle length − 28)"), F.a, F.s("First-trimester ultrasound most accurate; redate only from the first scan"), F.a, F.s("Fundus: 12 wk symphysis, 16 wk midway, 20 wk umbilicus, then cm ≈ weeks"), F.a, F.e("Term 37–42 weeks; preterm &lt;37; post-term &gt;42")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Number of visits", "Merck: 4-weekly → 2-weekly → weekly " + r(1) + "; WHO 2016: 8 contacts " + LB.exp("NOT READ")],
["Folic acid dose", "0.4–0.8 mg (Merck) " + r(1) + "; 0.4 mg (IMNCI/NEML tablets) " + LB.exp("SEE NTD PAGE")],
["Aspirin", "STG: 150 mg from 12–16 to 36 weeks " + r(3) + "; NICE: per hypertension-in-pregnancy guideline " + r(2)],
["Iron dose", "Merck: 27 mg in prenatal vitamins; 65 mg elemental for IDA " + r(1) + " — see " + P("anaemia-preg", "Anaemia in pregnancy")]
])}
` },

{ id: "presentation", title: "Danger signs to teach", html: `
<ul>
<li>Vaginal bleeding, leaking fluid, persistent contractions, fever, urinary symptoms ${r(1)}.</li>
<li>Reduced fetal movements ${r(1)}.</li>
<li>Severe headache, visual change, swelling of face/hands, breathlessness, faintness ${r(1)}.</li>
<li>Severe persistent pain (pelvis, abdomen, back, calves), one-sided calf swelling ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old G2P1 books at 10 weeks; her first baby was born at 34 weeks after pre-eclampsia. → Dating scan, baseline bloods and urine; pre-eclampsia risk: aspirin 150 mg nightly from 12 weeks to 36 weeks; folic acid and iron; BP every visit; teach danger signs ${r(1)} ${r(3)} ${P("preeclampsia-preg", "Pre-eclampsia")}.</p>
` },

{ id: "ddx", title: "Problems found at visits", html: `
${tbl(["Finding", "Go to"], [
["BP ≥140/90 after 20 weeks (first time)", "Same-day/24-h referral " + r(2) + " " + P("preeclampsia-preg", "Pre-eclampsia")],
["Pallor / low Hb", P("anaemia-preg", "Anaemia in pregnancy")],
["Glucose in urine, risk factors", P("dm-pregnancy", "Diabetes in pregnancy")],
["Dysuria, bacteriuria", P("uti-preg", "UTI in pregnancy")],
["Fundal height large/small", "Growth scan " + r(2)],
["Bleeding", P("aph-preg", "Antepartum haemorrhage") + ", " + P("miscarriage-preg", "Miscarriage")]
])}
` },

{ id: "invest", title: "Booking tests", html: `
<ul>
<li>Hb, blood group and Rh, syphilis, HIV, hepatitis B, urine ${LB.exp("LIST NOT IN SOURCES READ")} ${P("rhiso-preg", "Rh isoimmunisation")}.</li>
<li>Dating ultrasound (first trimester best) ${r(1)}.</li>
<li>Glucose screening per ${P("dm-pregnancy", "Diabetes in pregnancy")}.</li>
</ul>
` },

{ id: "staging", title: "EDD, gestation and visit planner", html: `<div class="calc" data-calc="anccheck"></div>` },

{ id: "manage", title: "Care plan", html: `
<ul>
<li>Folic acid daily (0.4–0.8 mg; 4 mg from 3 months before to 12 weeks after a previous NTD) ${r(1)}.</li>
<li>Iron daily (alternate days if GI upset) ${r(1)}; treat anaemia ${P("anaemia-preg", "Anaemia")}.</li>
<li>Aspirin 150 mg for pre-eclampsia risk from 12–16 to 36 weeks ${r(3)}.</li>
<li>Diet: no extra calories in 1st trimester, ~340 kcal/day 2nd, ~450 kcal/day 3rd; check weight gain (&gt;1.4 or &lt;0.9 kg/month = review) ${r(1)}.</li>
<li>Food safety: avoid raw/undercooked meat, fish, eggs, unpasteurised milk/cheese ${r(1)}.</li>
<li>Vaccination per national schedule ${P("immunisation-schedule", "Immunisation")}.</li>
<li>Birth preparedness: place of birth, transport, money, blood donor ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "NEML 2025 " + r(4)], [
["Folic acid", "0.4–0.8 mg daily; 4 mg after previous NTD " + r(1), "5 mg tab; iron + folic acid 0.4 mg"],
[dr("ferrous"), "Prophylaxis ~27 mg elemental; IDA ~65 mg elemental " + r(1), "Listed"],
[dr("aspirin"), "150 mg daily from 12–16 to 36 weeks if at risk " + r(3), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> higher risk — more support ${LB.exp("NOT IN SOURCE")} ${P("adolescent-health", "Adolescent health")}.</li>
<li><b>High-risk pregnancy:</b> more visits, specialist/perinatal centre ${r(1)}.</li>
<li><b>Previous NTD, epilepsy drugs:</b> folic acid 4 mg ${r(1)} ${P("neural-tube-defects", "NTD")}.</li>
<li><b>Mental health:</b> ask at every contact ${r(1)} ${P("ppd-preg", "Perinatal depression")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["First visit at 30 weeks, no dates", "Ultrasound dating (less accurate late); full booking now " + r(1)],
["BP 150/96 at 32 weeks in a BHU", "Refer to hospital within 24 h — same day if symptoms " + r(2)],
["Weight gain 3 kg in one month at 28 weeks", "Check BP, urine, oedema (pre-eclampsia), glucose " + r(1)]
])}
` },

{ id: "complications", title: "What ANC aims to catch", html: `<p>Pre-eclampsia, anaemia, gestational diabetes, infections, fetal growth restriction, malpresentation, preterm labour, post-term pregnancy ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "After birth", html: `<ul><li>Postnatal checks of mother and baby; contraception counselling; BP review after pre-eclampsia ${r(3)} ${P("contraception-adult", "Contraception")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Pregnancy confirmed", [F.s("Booking 6–8 wk: history, exam, tests, dating scan"), F.a, F.s("Risk review → aspirin, folic acid, iron"), F.a, F.s("Visits: 4-weekly → 28 wk → 2-weekly → 36 wk → weekly"), F.a, F.d("Danger sign or abnormal finding?"), F.a, F.e("Refer / disease page; otherwise birth plan")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Starting folic acid at booking", "Neural tube closes in the first month", "Start before conception " + r(1)],
["BP not checked at every visit", "Missed pre-eclampsia", "Every contact " + r(2)],
["Redating on a late scan", "Wrong EDD", "Use the first ultrasound " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "EDD for LMP 1 March with a 28-day cycle?", "LMP + 280 days = 6 December.")}
${qa("Intern/MO", "Fundal height at 20 weeks?", "At the umbilicus.")}
${qa("Registrar", "Aspirin regimen for pre-eclampsia prevention (STG)?", "150 mg daily from 12–16 weeks to 36 weeks.")}
${qa("Specialist", "Folic acid after a previous NTD-affected pregnancy?", "4 mg daily from 3 months before conception to 12 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Evaluation of the obstetric patient. Last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/approach-to-the-pregnant-woman-and-prenatal-care/evaluation-of-the-obstetric-patient" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE NG201. Antenatal care. 19 Aug 2021. <a href="https://www.nice.org.uk/guidance/ng201" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, hypertensive disorders in pregnancy (follow-up).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck obstetric evaluation", "<span class='pass'>Read</span>", "Oct 2026"], ["NICE NG201", "<span class='pass'>Read</span>", "BP, SFH, aspirin"], ["WHO ANC 2016", "<span class='unv'>Not read</span>", "PDF blocked"], ["Bhutan MCH protocol, booking test list", "<span class='unv'>Not read</span>", "Marked"]], "qc")}` }
]
});
})();
