/* Early and late puberty (precocious and delayed puberty) — children/adolescents. NEW page (batch N-32, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional, Precocious puberty (2026: thelarche first in girls, menarche 2–3 y later; boys
   testes ≥ 4 mL first; traditional definition < 8 y girls, < 9 y boys, being re-evaluated (earlier thelarche with obesity); central (GnRH-dependent,
   commoner, girls, usually idiopathic; boys more often have CNS lesion 13% vs 2%; onset < 6 y in girls raises CNS risk; hamartoma, glioma,
   germinoma; NF1; post radiation/surgery) vs peripheral (ovarian cysts, granulosa tumours, McCune-Albright; CAH 21-hydroxylase commonest pathological
   androgen excess; testicular tumours, hCG tumours, familial male precocity, exposure to adult testosterone gel); premature thelarche (< 2 y) and
   adrenarche — non-progressive; bone age X-ray left hand; within 1 y of standards — no work-up; girls 7–8 y Tanner 2 breasts — serial exam; Tanner
   ≥ 3 before 8 or Tanner 2 < 7 — re-examine 4–6 months or investigate; CNS signs — refer; ultrasensitive morning LH > 0.2–0.3 IU/L pubertal; GnRH
   stimulation; MRI brain; treatment — GnRH agonist depot (leuprolide, triptorelin, histrelin) for progressive central PP to age 10–11 (girls) /
   11–12 (boys); not for slow 7–8 y girls; peripheral — treat cause, aromatase inhibitors (letrozole), spironolactone; CAH per subtype). Merck,
   Delayed puberty (2026: no breast by 13, > 3 y thelarche-to-menarche, no menses by 15; boys no testicular enlargement by 14, > 4 y genital
   growth; constitutional delay commonest (boys, family history, bone age delayed ≥ 2 y); Turner, Klinefelter, CNS tumours, Kallmann (anosmia),
   chronic disease (IBD, coeliac, CKD, diabetes, anaemia), hypothyroidism, undernutrition/eating disorders, excess exercise, mumps orchitis, torsion;
   tests TSH/T4, U&E, tTG, CRP, FBC; morning ultrasensitive LH, FSH, testosterone/oestradiol; FSH > 20 IU/L → gonadal failure → karyotype; bone
   age; pituitary MRI; pelvic ultrasound in primary amenorrhoea; boys ≥ 14 y — low-dose testosterone monthly 4–6 months, repeat once; girls —
   low-dose oestrogen increased over 18–24 months then cyclic progestin). Bhutan STG/IMNCI: no puberty section found. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "puberty-disorders",
title: "Early and Late Puberty",
subtitle: "Breasts before 8 or testes enlarging before 9 → bone age and LH; no breasts by 13 or testes by 14 → look for chronic disease, Turner/Klinefelter and constitutional delay",
age: "Child · Adolescent", specs: ["paeds", "endo"],
keywords: ["precocious puberty", "early puberty", "delayed puberty", "late puberty", "constitutional delay", "premature thelarche", "premature adrenarche", "Tanner stage", "bone age", "GnRH agonist", "leuprolide", "Turner syndrome", "Klinefelter", "Kallmann", "primary amenorrhoea", "congenital adrenal hyperplasia", "McCune-Albright", "orchidometer"],
related: ["growth-monitoring", "adolescent-health", "pituitary-disorders", "thyroid-child", "brain-tumour-adult", "eating-disorders", "ibd-child", "coeliac-malabsorption", "obesity-adult", "pcos-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Normal order</h4><p>Girls: breasts → pubic/axillary hair → menarche 2–3 years later. Boys: testes ≥ 4 mL → penis → hair ${r(1)}.</p></div>
<div><h4>Too early</h4><p>Traditionally before 8 (girls) or 9 (boys). Boys and girls under 6 more often have a brain cause ${r(1)}.</p></div>
<div><h4>Too late</h4><p>No breast development by 13, no menses by 15; no testicular enlargement by 14 ${r(2)}.</p></div>
<div><h4>First tests</h4><p>Height chart and velocity, Tanner stage, bone age X-ray (left hand); morning ultrasensitive LH, FSH, oestradiol/testosterone ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Plot height and weight on growth charts at every visit ${P("growth-monitoring", "Growth monitoring")}. Paediatric hormone assays, karyotype and GnRH agonists are referral-level ${LB.exp("LOCAL AVAILABILITY")}. Ask about undernutrition, chronic illness, heavy physical work and worms in late puberty ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Causes " + r(1) + " " + r(2)], [
["Central precocious (GnRH-dependent)", "Mostly idiopathic girls; brain lesions (hypothalamic hamartoma, glioma, germinoma), NF1, after cranial radiation/surgery; familial; obesity linked to earlier breasts"],
["Peripheral precocious", "Ovarian cyst/tumour, McCune-Albright; congenital adrenal hyperplasia (21-hydroxylase); testicular or hCG-secreting tumour; familial male precocity; exposure to adult testosterone gel"],
["Benign variants", "Premature thelarche (girls < 2 y), premature adrenarche (hair, odour, acne, no growth spurt)"],
["Delayed — functional / temporary", "Constitutional delay (commonest, boys, family history); chronic disease (IBD, coeliac, CKD, poorly controlled diabetes, anaemia), hypothyroidism, undernutrition, eating disorder, excess exercise"],
["Delayed — permanent", "Turner (girls), Klinefelter (boys), Kallmann (no smell), pituitary/hypothalamic tumours, testicular damage (mumps, torsion), radiation, autoimmune ovarian failure"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Puberty", [F.s("Hypothalamic GnRH pulses"), F.a, F.s("Pituitary LH/FSH"), F.a, F.s("Gonads: oestradiol / testosterone (gonadarche)"), F.a, F.e("Breasts, testes, growth spurt, then epiphyseal fusion")])}<p>Adrenarche (adrenal androgens → pubic/axillary hair, odour, acne) is separate. Early sex steroids fuse growth plates early → short adult height ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Age cut-off for early puberty in girls", "Traditional < 8 y; breast development now earlier — girls 7–8 with Tanner 2 can be watched " + r(1)],
["Delayed puberty criteria", "No change despite earlier puberty trends " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Central precocious:</b> normal sequence, just early; growth spurt, advanced bone age ${r(1)}.</li>
<li><b>Peripheral:</b> discordant pattern (e.g. virilisation with small testes; menses without much breast) ${r(1)}.</li>
<li><b>Red flags:</b> headache, visual change, seizures; café-au-lait spots; rapid progression; virilisation of a girl ${r(1)}.</li>
<li><b>Delayed:</b> short for family, slow growth, teasing/bullying; anosmia (Kallmann), galactorrhoea/headache (pituitary), gut symptoms (IBD), body-image concerns (eating disorder), primary amenorrhoea (Turner) ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 14.5-year-old boy is the shortest in class, testes 3 mL, father "grew late". Well, normal growth velocity on the lower centile, bone age 12 years, TSH, FBC, tTG, CRP and creatinine normal, LH/FSH low-normal. → Probable constitutional delay: reassure; offer a 4–6-month course of low-dose testosterone if distressed ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Finding", "Think of"], [
["Breast buds in a girl < 2 y, no growth spurt", "Premature thelarche — watch " + r(1)],
["Pubic hair/odour only, normal growth, bone age normal", "Premature adrenarche — watch " + r(1)],
["Fat chest in obese girl", "Lipomastia vs true breast — LH helps " + r(1)],
["Virilisation, fast growth, normal testes", "CAH or adrenal tumour " + r(1)],
["Big testes, early puberty, boy", "Central (MRI) " + r(1)],
["Late puberty + raised FSH", "Gonadal failure — karyotype (Turner/Klinefelter) " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<h3>Early puberty ${r(1)}</h3>
<ul><li>Bone age X-ray of left hand. Within 1 year of normal and benign examination — no further tests.</li><li>Morning ultrasensitive LH (&gt; 0.2–0.3 IU/L = pubertal, assay-dependent) with oestradiol or testosterone; GnRH-agonist stimulation if unclear.</li><li>Central: brain MRI (all boys; girls with onset &lt; 6 or neuro signs). Peripheral: pelvic/testicular ultrasound, 17-OH progesterone, DHEA-S, hCG ${LB.exp("PERIPHERAL PANEL STANDARD")}.</li></ul>
<h3>Late puberty ${r(2)}</h3>
<ul><li>TSH, T4; creatinine and electrolytes; tTG and CRP; FBC.</li><li>Morning LH, FSH, testosterone/oestradiol (paediatric assays). FSH &gt; 20 IU/L → gonadal failure → karyotype.</li><li>Bone age; pituitary MRI if hypogonadotropic; pelvic ultrasound in primary amenorrhoea.</li></ul>
` },

{ id: "staging", title: "Puberty timing helper", html: `<div class="calc" data-calc="pubertycheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Early puberty ${r(1)}</h3>
<ul>
<li>Within 1 year of normal, premature thelarche/adrenarche: reassure, re-examine every 4–6 months.</li>
<li>Progressive central precocious puberty (especially girls &lt; 7, boys &lt; 9): GnRH agonist depot (leuprolide, triptorelin; 3–6-monthly or implant), monitored every 3–6 months, continued to about age 10–11 (girls) / 11–12 (boys).</li>
<li>Not needed: girls 7–8 with slowly progressing puberty; children already at peak growth.</li>
<li>Peripheral: treat the cause (tumour surgery, CAH treatment); aromatase inhibitor (${dr("letrozole")}) in McCune-Albright; spironolactone + aromatase inhibitor in familial male precocity.</li>
<li>Psychosocial support — bullying, anxiety, depression risk.</li>
</ul>
<h3>Late puberty ${r(2)}</h3>
<ul>
<li>Treat cause (nutrition, IBD, coeliac, thyroid, eating disorder).</li>
<li>Constitutional delay, boys ≥ 14: low-dose testosterone monthly for 4–6 months (may repeat once); check whether own puberty continues.</li>
<li>Girls (e.g. Turner): low-dose oestrogen (transdermal preferred) increased over 18–24 months, then cyclic progestin or combined pill.</li>
<li>Permanent hypogonadism: build up to adult replacement over 18–24 months; fertility referral.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use " + r(1) + " " + r(2)], [
["Leuprolide / triptorelin depot", "Central precocious puberty (specialist)"],
[dr("letrozole"), "Peripheral precocity (McCune-Albright, familial male)"],
[dr("spironolactone"), "With aromatase inhibitor in familial male precocity"],
["Testosterone (low-dose)", "Constitutional delay, hypogonadism (boys)"],
["Oestradiol (low-dose, rising)", "Pubertal induction in girls"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Boys with early puberty:</b> MRI — brain lesions 13% vs 2% in girls ${r(1)}.</li>
<li><b>Obese girls:</b> breast development earlier; true breast vs fat ${r(1)}.</li>
<li><b>Athletes, undernourished, eating disorders:</b> functional delay ${r(2)} ${P("eating-disorders", "Eating disorders")}.</li>
<li><b>Children after cranial radiotherapy:</b> risk of both early and absent puberty ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["6-year-old girl with breasts and headaches", "Refer urgently; MRI brain " + r(1)],
["16-year-old girl, no periods, short, wide-spaced nipples", "FSH, karyotype — Turner " + r(2)],
["Boy with pubic hair at 6, father uses testosterone gel", "Stop exposure; recheck " + r(1)],
["Boy of 15 no puberty and cannot smell", "Kallmann — LH/FSH, MRI, endocrinology " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Short adult height (early epiphyseal fusion), psychological distress, bullying; missed brain tumours; delayed puberty — low bone density, infertility in permanent causes ${r(1)} ${r(2)} ${LB.exp("BONE DENSITY STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Height, velocity and Tanner stage every 4–6 months ${r(1)}.</li><li>On GnRH agonist: exam every 3–6 months; labs only if failure suspected ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Orchidometer: testes ≥ 4 mL = puberty started ${r(1)}.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Puberty timing concern", [F.d("Early (< 8 F / < 9 M) or late (no breast 13 / testes 14)?"), F.a, F.b([["Early", F.s("Bone age, LH + sex steroid; MRI if central (boys, girls < 6, neuro)")], ["Late", F.s("Screen chronic disease, TSH; LH/FSH; FSH > 20 → karyotype")]]), F.a, F.e("Early progressive → GnRH agonist; late constitutional → watch / short sex-steroid course")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling all early puberty in boys idiopathic", "Missed brain tumour", "MRI " + r(1)],
["Ignoring falling height centile", "Missed chronic disease", "Plot growth " + r(2)],
["Pubic hair alone = puberty", "Adrenarche ≠ gonadarche", "Check breasts/testes " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First sign of puberty in boys?", "Testicular enlargement (≥ 4 mL).")}
${qa("Intern/MO", "Definition of delayed puberty in girls?", "No breast development by 13, or no menses by 15, or > 3 years from breast budding to menarche.")}
${qa("Registrar", "Best first lab test for central precocious puberty?", "Morning ultrasensitive LH (> 0.2–0.3 IU/L pubertal).")}
${qa("Specialist", "FSH > 20 IU/L in a 15-year-old girl with no breasts — next test?", "Karyotype (Turner syndrome).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Precocious puberty. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/endocrine-disorders-in-children/precocious-puberty" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Delayed puberty. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/endocrine-disorders-in-children/delayed-puberty" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck precocious + delayed puberty", "<span class='pass'>Read</span>", "2026"], ["Bhutan STG/IMNCI", "<span class='pass'>Searched</span>", "No section"], ["Peripheral precocity panel", "<span class='unv'>Standard practice</span>", "Marked"]], "qc")}` }
]
});
})();
