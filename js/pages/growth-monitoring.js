/* Growth monitoring in infants and young children — normal growth, measuring, charts, faltering. NEW page (batch N-24, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Physical growth of infants and children' (last updated Oct 2025: WHO charts from birth to 2 y
   (CDC after 2 y in US); length by supine board — average 3 measurements; standing height from ~3 y; length +30% by 5 months, >50% by 12 months, ~25 cm in
   year 1, height at 5 y ≈ double birth length; growth velocity more sensitive than single measurements; after 12 months height mostly genetic; term
   neonates lose 5–8% then regain birth weight within 2 weeks; gain 25–30 g/day to 3 months, ~4000 g between 3 and 12 months; double birth weight by
   5 months, triple by 12 months, almost quadruple by 2 y; ~2 kg/year from 2 y to puberty; head circumference ~35 cm at birth, +1 cm/month in year 1,
   +3.5 cm over next 2 years; measured to 36 months).
   Bhutan IMNCI 2024: §12.2 SAM = weight-for-height/length < −3 Z (WHO standards) or bilateral oedema or MUAC <115 mm; recovery at WHZ −1; growth faltering
   early detection prevents deaths; mild–moderate malnutrition ~2.2× and SAM 8–9× mortality risk; Annex 14 WHO growth reference cards (weight-for-length,
   weight-for-height, weight-for-age z-score charts); C4CD Plus and Bhutan Child Development Screening Tool at every growth-monitoring/immunisation visit.
   WHO z-score cut-offs for underweight/stunting (−2, −3) are standard WHO definitions NOT read in these texts — marked. The calculator does NOT compute
   z-scores (no LMS tables embedded) — it checks expected gains and SAM criteria. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "growth-monitoring",
title: "Growth Monitoring in Children",
subtitle: "Weigh and measure at every visit and plot on WHO charts: babies regain birth weight by 2 weeks, double it by 5 months and triple it by 1 year — a flattening line is the earliest warning",
age: "Newborn, Child", specs: ["paeds", "ph", "neo"],
keywords: ["growth monitoring", "growth chart", "WHO growth standards", "weight-for-age", "weight-for-height", "length-for-age", "z-score", "MUAC", "growth faltering", "failure to thrive", "stunting", "wasting", "underweight", "head circumference", "weight gain baby", "infant weight gain per day"],
related: ["ftt-child", "sam-child", "breastfeeding", "devdelay-child", "nutrition-adult", "anaemia-child", "worms-child", "ge-child", "hiv-child", "tb-child", "immunisation-schedule", "rickets-child"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Regular weighing and measuring, plotted on WHO charts, detects growth faltering early — when feeding, illness or neglect can still be corrected. Malnourished children have a much higher risk of dying from common infections ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Weight</h4><p>Regain birth weight by 2 weeks; 25–30 g/day to 3 months; ×2 by 5 months; ×3 by 12 months ${r(1)}.</p></div>
<div><h4>Length</h4><p>+25 cm in year 1; double birth length by 5 years ${r(1)}.</p></div>
<div><h4>Head</h4><p>~35 cm at birth; +1 cm/month in year 1 ${r(1)}.</p></div>
<div><h4>Danger</h4><p>SAM: weight-for-height &lt; −3 Z, MUAC &lt;115 mm, or bilateral oedema ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI 2024 uses WHO growth reference cards and asks that C4CD Plus and the Bhutan Child Development Screening Tool be done at every growth-monitoring and immunisation visit ${r(2)}. Stunting remains common in Bhutan; watch length as well as weight ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Measurements", html: `
${tbl(["Measure", "How / when"], [
["Weight", "Every visit; naked infant on calibrated scale " + LB.exp("TECHNIQUE")],
["Length / height", "Lying board under ~2–3 y (average of 3); standing after " + r(1)],
["Head circumference", "Up to 36 months " + r(1)],
["MUAC", "6–59 months; &lt;115 mm = SAM " + r(2)],
["Plot", "WHO charts (birth–2 y at least) " + r(1) + " " + r(2)]
])}
` },

{ id: "patho", title: "Normal pattern", html: `${F.chart("First 2 years", [F.s("Days 1–5: lose 5–8% of birth weight"), F.a, F.s("By 2 weeks: back to birth weight"), F.a, F.s("To 3 months: 25–30 g/day"), F.a, F.s("5 months: ×2 birth weight; 12 months: ×3; 2 years: ~×4"), F.a, F.e("Then ~2 kg/year until puberty")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Charts after 2 years", "US uses CDC charts; WHO 2–5 y standards elsewhere " + r(1) + " " + LB.exp("WHO 2–5 Y NOT READ")],
["Single measurement vs trend", "Velocity is more sensitive than one point " + r(1)]
])}
` },

{ id: "presentation", title: "Recognising faltering", html: `
<ul>
<li>Line crossing downward through centile/z-score lines, or flat for 2+ visits ${r(1)} ${LB.exp("CROSSING DEFINITION")}.</li>
<li>Not back to birth weight by 2 weeks ${r(1)}.</li>
<li>Visible wasting, oedema of both feet, MUAC &lt;115 mm ${r(2)}.</li>
<li>Head growing too fast (hydrocephalus) or too slow (microcephaly) ${r(1)} ${LB.exp("INTERPRETATION")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 9-month-old weighed 3.0 kg at birth and now weighs 6.4 kg; the line has been flat since 6 months when she started watery rice porridge. → Below the expected tripling path; feeding assessment (complementary feeding quality), check for illness (diarrhoea, worms, TB, HIV), weight-for-length and MUAC to exclude SAM, follow up in 2 weeks ${r(1)} ${r(2)} ${P("ftt-child", "Faltering growth")}.</p>
` },

{ id: "ddx", title: "Causes of faltering", html: `
${tbl(["Group", "Examples"], [
["Intake", "Breastfeeding problems, poor complementary food " + P("breastfeeding", "Breastfeeding")],
["Losses / illness", "Diarrhoea, worms, TB, HIV, UTI " + P("ge-child", "Diarrhoea") + ", " + P("worms-child", "Worms")],
["Chronic disease", "Heart disease, kidney disease, coeliac " + P("chd-child", "CHD")],
["Social", "Neglect, maternal depression, poverty " + P("child-abuse", "Child abuse")]
])}
` },

{ id: "invest", title: "Assessment", html: `
<ul>
<li>Accurate weight and length (average 3 length readings) ${r(1)}.</li>
<li>Plot weight-for-age, length-for-age, weight-for-length; MUAC ${r(2)}.</li>
<li>Feeding history, illness history, development (BCDST) ${r(2)}.</li>
<li>Tests guided by findings (Hb, urine, HIV, TB) ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Expected growth and SAM check", html: `<div class="calc" data-calc="growthcheck"></div>` },

{ id: "manage", title: "Action", html: `
<ul>
<li>Normal trend: praise, feeding advice, next visit with immunisation ${r(2)}.</li>
<li>Faltering: counsel on breastfeeding/complementary feeding, treat illness, review in 2 weeks ${LB.exp("INTERVAL")} ${P("ftt-child", "Faltering growth")}.</li>
<li>SAM (WHZ &lt; −3, MUAC &lt;115 mm or oedema): appetite test and complications → inpatient or outpatient therapeutic care ${r(2)} ${P("sam-child", "SAM")}.</li>
<li>Development screening at the same visit (C4CD Plus, BCDST) ${r(2)} ${P("devdelay-child", "Developmental delay")}.</li>
</ul>
` },

{ id: "drugs", title: "Supplements", html: `<p>Vitamin A, deworming and iron per national schedule — see ${P("vitamin-a-eye", "Vitamin A")}, ${P("worms-child", "Worms")}, ${P("anaemia-child", "Anaemia")} ${LB.exp("SCHEDULES ON THOSE PAGES")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Preterm babies:</b> plot by corrected age ${LB.exp("NOT IN SOURCE")} ${P("preterm-child", "Preterm")}.</li>
<li><b>Small-for-gestational-age:</b> may stay shorter lifelong ${r(1)}.</li>
<li><b>Overweight children:</b> rapid gain also needs attention ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Scale broken at outreach clinic", "MUAC and oedema check still detect SAM " + r(2)],
["Bilateral pitting oedema, normal weight", "SAM (kwashiorkor) regardless of weight " + r(2)],
["Short child, normal weight-for-height, short parents", "Likely genetic; check velocity over time " + r(1)]
])}
` },

{ id: "complications", title: "Why it matters", html: `<p>Mild–moderate malnutrition roughly doubles and SAM raises 8–9 times the risk of death from infections; stunting affects development ${r(2)} ${LB.exp("STUNTING EFFECT")}.</p>` },

{ id: "followup", title: "Schedule", html: `<ul><li>Weigh at every immunisation and child-health visit; more often when faltering ${r(2)} ${LB.exp("EXACT SCHEDULE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child health visit", [F.s("Weigh, measure, MUAC, oedema; plot"), F.a, F.d("SAM criteria?"), F.a, F.b([["Yes", F.s("SAM pathway (appetite, complications)")], ["No", F.d("Line rising normally?")]]), F.a, F.b([["Yes", F.s("Praise + advice")], ["No", F.s("Feeding, illness, social review; recheck 2 weeks")]]), F.a, F.e("Development screen + immunise")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["One weight, no plot", "Faltering missed", "Plot and compare " + r(1)],
["Weighing only", "Stunting missed", "Measure length too " + r(1)],
["Ignoring oedema", "Kwashiorkor missed", "Press both feet " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "When should a term baby regain birth weight?", "By 2 weeks.")}
${qa("Intern/MO", "Expected weight at 12 months for a 3 kg newborn?", "About 9 kg (triple).")}
${qa("Registrar", "IMNCI criteria for SAM?", "WHZ &lt; −3, MUAC &lt;115 mm, or bilateral oedema.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Physical growth of infants and children. Last updated Oct 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/growth-and-development/physical-growth-of-infants-and-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. IMNCI 2024, §12 Severe acute malnutrition; Annex 14 WHO growth reference charts; developmental screening (C4CD Plus, BCDST).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck physical growth", "<span class='pass'>Read</span>", "Oct 2025"], ["IMNCI 2024 SAM + charts", "<span class='pass'>Read</span>", "Cut-offs"], ["WHO z-score definitions (−2)", "<span class='unv'>Not read</span>", "Marked"], ["Z-score calculation", "<span class='unv'>Not provided</span>", "Use WHO cards"]], "qc")}` }
]
});
})();
