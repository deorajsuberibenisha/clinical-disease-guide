/* Tall stature in children — NEW (batch N-112, 14 Dec 2026).
   Related: growth-monitoring, puberty-disorders, marfan-ehlers-danlos, sex-chromosome-disorders, acromegaly, thyroid-child, obesity-child.
   Sources read: AAFP 2015 (Am Fam Physician 92(1):43) Short and tall stature: a new paradigm emerges (tall stature > 2 SD/97th centile;
   evaluation — history, examination, growth velocity, midparental height, bone age; projected height > 10 cm from midparental suggests
   pathology; bone age > 2 SD likely pathological). Search summaries of AAFP 2015/2025 and AMBOSS: common causes familial, obesity,
   Klinefelter, Marfan, precocious puberty; body proportions/arm span; Klinefelter — karyotype; Marfan — reduced upper:lower ratio;
   advanced bone age in non-obese → precocious puberty/GH excess; reassurance for familial. Marked: midparental formula and range,
   syndromes list, Bhutan context (expert/local). No image used. */
registerPage({
id: "tall-stature",
title: "Tall stature in children",
subtitle: "Most tall children have tall parents. A few are tall because of early puberty, Marfan or Klinefelter syndrome, hyperthyroidism or excess growth hormone. Plotting growth over time and comparing with the parents' heights separates them.",
age: "Children and adolescents", specs: ["paeds", "endo"],
keywords: ["tall stature", "tall child", "overgrowth", "familial tall stature", "midparental height", "Marfan child", "Klinefelter", "precocious puberty tall", "gigantism", "Sotos syndrome", "bone age"],
related: ["growth-monitoring", "puberty-disorders", "marfan-ehlers-danlos", "sex-chromosome-disorders", "acromegaly", "thyroid-child", "obesity-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Tall stature = height <b>&gt; 2 SD (97th centile)</b> (AAFP).${r(1)} Evaluate with growth velocity, <b>midparental height</b> and bone age; a projected height &gt; 10 cm from target suggests pathology (AAFP).${r(1)} Common causes: familial, obesity, Klinefelter, Marfan, precocious puberty ${r(2)}.</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 97th centile.</p></div>
<div><h4>Plot</h4><p>Over time.</p></div>
<div><h4>Parents</h4><p>Target height.</p></div>
<div><h4>Velocity</h4><p>Accelerating?</p></div>
<div><h4>Puberty</h4><p>Early?</p></div>
<div><h4>Familial</h4><p>Reassure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan uses WHO growth charts in the MCH handbook ${LB.loc()}. Bone age X-rays and hormone tests are done at JDWNRH; paediatric endocrinology review is there ${LB.loc()}. Tall stature is a rare referral — most concern is about short stature ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples", "Clue"], [
["Normal", "Familial tall stature", "Tall parents, normal velocity (AAFP)"],
["Nutritional", "Obesity", "Advanced bone age, early puberty"],
["Endocrine", "Precocious puberty, hyperthyroidism, GH excess, CAH", "Accelerating velocity"],
["Genetic", "Klinefelter (47,XXY), Marfan, homocystinuria, Sotos, Beckwith–Wiedemann, fragile X", "Proportions, dysmorphism " + LB.exp()]])}
` },

{ id: "patho", title: "Growth assessment", html: `
<ul>
<li>Midparental height: boys (father + mother + 13)/2; girls (father + mother − 13)/2, ± 8.5 cm ${LB.exp()}.</li>
<li>Growth velocity: normal children track along a centile (AAFP).</li>
<li>Arm span vs height; upper:lower segment ratio (Marfan, Klinefelter) ${r(2)}.</li>
</ul>
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Old practice", "Current", "This guide"], [
["Oestrogen/testosterone to limit height", "Used for very tall familial", "Rarely, side effects", "Not recommended " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical assessment", html: `
<ul>
<li>Previous heights, birth size, pubertal signs, headaches, vision, school performance.</li>
<li>Parents' measured heights.</li>
<li>Exam: Tanner stage, testes volume, thyroid, dysmorphism, arm span, joint laxity, scoliosis, eyes.</li>
</ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Flag", "Think"], [
["Crossing centiles upward", "Precocious puberty, hyperthyroidism, GH excess"],
["Early puberty", "See puberty-disorders"],
["Long limbs, lens dislocation, murmur", "Marfan/homocystinuria"],
["Small testes, learning difficulty", "Klinefelter"],
["Overgrowth from birth, delay", "Sotos, Beckwith–Wiedemann"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Familial pattern, normal velocity (AAFP)"],
["Bone age X-ray", "Most referrals (AAFP)"],
["TSH/FT4, LH/FSH, oestradiol/testosterone, IGF-1", "Endocrine suspicion"],
["Karyotype", "Klinefelter features"],
["Echo, slit-lamp", "Marfan features"]])}
` },

{ id: "staging", title: "Tall stature tool", html: `
<p>Enter sex, parents' heights and projected height and tick features: the tool calculates target height and flags causes (AAFP 2015).</p>
<div class="calc" data-calc="tallstat"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Familial: reassure; regular monitoring (AAFP).</li>
<li>Pathological: treat cause — e.g. GnRH analogue for central precocious puberty, antithyroid drugs, pituitary surgery (specialist) ${LB.exp()}.</li>
<li>Marfan: cardiology, ophthalmology, genetics.</li>
<li>Psychosocial support for very tall adolescents ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Cause-specific only; no routine treatment for familial tall stature ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Obese children", "Tall early, normal adult height (AAFP)"],
["Boys with learning difficulties", "Consider Klinefelter, fragile X"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["9-year-old girl on 99th centile, both parents tall, steady velocity", "Familial — reassure"],
["6-year-old girl with breast buds, height jumping up", "Precocious puberty — bone age, refer"],
["Tall thin 14-year-old boy with long fingers and chest deformity", "Marfan — echo, eyes, genetics"]])}
` },

{ id: "complications", title: "Complications of causes", html: `${tbl(["Cause", "Risk"], [
["Marfan", "Aortic dissection"],
["Precocious puberty", "Short final height"],
["Klinefelter", "Infertility, learning difficulty"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Measure every 6–12 months ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tall child", [F.s("Plot heights; parents' heights"), F.a, F.d("Within target, normal velocity, no red flags?"), F.a, F.b([["Yes", F.e("Familial — reassure")], ["No", F.e("Bone age, hormones, karyotype; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Single measurement", "No velocity", "Serial plotting"],
["Missing early puberty", "Short final height", "Tanner stage"],
["Not measuring parents", "Unreliable target", "Measure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of tall stature?", "> 2 SD/97th centile (AAFP).")}
${qa("Intern/MO", "Midparental height for a boy?", "(Father + mother + 13)/2.")}
${qa("Specialist", "What projected-target difference suggests pathology?", "> 10 cm (AAFP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Family Physician 2015;92(1):43–50. Short and tall stature: a new paradigm emerges. <a href="https://www.aafp.org/pubs/afp/issues/2015/0701/p43.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-2">AMBOSS / AAFP 2025 Evaluation of short and tall stature (via search summaries).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAFP 2015", "<span class='pass'>Read directly</span>", "Definition, evaluation"],
["Causes list", "<span class='warn'>Search summaries</span>", "AMBOSS, AAFP"],
["Midparental formula, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "tallstat"]], "qc")}` }
]
});
