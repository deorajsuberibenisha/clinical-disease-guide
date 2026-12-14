/* Male hypogonadism (testosterone deficiency) — NEW (batch N-101, 14 Dec 2026).
   Related: infertility-adult, puberty-disorders, pituitary-disorders, undescended-testis-child, gynaecomastia, osteoporosis-adult, alcohol-adult,
   cirrhosis-adult, testicular-cancer, prostate-cancer-adult.
   Sources read: Bhutan STG 2024 — no hypogonadism or testosterone content (grep 0); Bhutan NEML — testosterone not listed (grep 0).
   Merck Manual Professional, Male hypogonadism: primary (testicular) vs secondary (hypothalamic-pituitary) and mixed; causes table
   (Klinefelter, cryptorchidism, mumps, chemo/radiation, trauma, antiandrogens; Kallmann, hyperprolactinaemia, haemochromatosis, opioids,
   steroids, obesity, Cushing, cirrhosis, acute illness; ageing, alcohol, systemic disease); symptoms by age at onset; diagnosis — morning
   (before 10 am) total testosterone, normal 300–1000 ng/dL (10.4–34.7 nmol/L), repeat, FSH/LH (adult 5–15 IU/L), recheck ≥ 4 weeks after
   illness, prolactin, transferrin saturation, sella MRI criteria (age < 60 without cause, testosterone < 200 ng/dL [6.94 nmol/L],
   prolactin > 20 ng/mL, tumour symptoms), karyotype for Klinefelter, semen analysis; treatment — TRT options (gel, IM enanthate/cypionate,
   oral undecanoate, etc.), TRT impairs spermatogenesis (avoid if fertility wanted), hCG ± FSH for secondary hypogonadism fertility,
   monitoring haematocrit/PSA/testosterone quarterly in year 1 then 6-monthly, haematocrit ≥ 54% → reduce dose/phlebotomy, contraindicated
   in prostate cancer, adverse effects (erythrocytosis, VTE, acne, gynaecomastia, low sperm count), adolescent regimens. Marked: Bhutan
   availability (local), bone density/DEXA timing (expert). No image used. */
registerPage({
id: "male-hypogonadism",
title: "Male hypogonadism (low testosterone)",
subtitle: "The testes make too little testosterone, sperm or both — because the testes fail (primary) or the pituitary or hypothalamus does not drive them (secondary). It causes delayed puberty in boys and low libido, erectile problems, loss of body hair, weak bones and infertility in men. Confirm with two morning testosterone levels and measure LH and FSH before treating.",
age: "Adolescent boys and men", specs: ["endo", "medicine", "uro"],
keywords: ["male hypogonadism", "hypogonadism", "low testosterone", "testosterone deficiency", "androgen deficiency", "Klinefelter syndrome", "47 XXY", "Kallmann syndrome", "hypogonadotropic hypogonadism", "hypergonadotropic hypogonadism", "testosterone replacement", "TRT", "small testes", "low libido", "erectile dysfunction", "late-onset hypogonadism", "andropause"],
related: ["infertility-adult", "puberty-disorders", "pituitary-disorders", "undescended-testis-child", "gynaecomastia", "osteoporosis-adult", "alcohol-adult", "cirrhosis-adult", "testicular-cancer", "prostate-cancer-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnose only with <b>symptoms + low morning (before 10 am) total testosterone on two occasions</b> (&lt; 10.4 nmol/L = 300 ng/dL), at least 4 weeks after any acute illness (Merck).${r(1)} <b>High LH/FSH = primary</b> (testes); <b>low/normal LH/FSH = secondary</b> (pituitary) → prolactin, iron studies, ± MRI (Merck).${r(1)} <b>Never give testosterone to a man who wants children</b> — it stops sperm production.</p>
<div class="glance">
<div><h4>Normal</h4><p>10.4–34.7 nmol/L (300–1000 ng/dL).</p></div>
<div><h4>Sample</h4><p>Morning, repeated.</p></div>
<div><h4>Commonest genetic</h4><p>Klinefelter (47,XXY).</p></div>
<div><h4>Common reversible</h4><p>Obesity, opioids, alcohol, illness.</p></div>
<div><h4>Fertility wish</h4><p>hCG ± FSH, not testosterone.</p></div>
<div><h4>On TRT</h4><p>Hct ≥ 54% → reduce/stop.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No hypogonadism section in the Bhutan STG 2024, and testosterone is not on the Bhutan NEML ${r(2)} ${LB.loc()}. Testosterone, LH, FSH and prolactin are measured at JDWNRH; karyotype and MRI need referral planning ${LB.loc()}. Heavy alcohol use and liver disease are common causes of low testosterone and gynaecomastia in Bhutan — treat the cause first ${LB.loc()}. Unregulated testosterone and anabolic steroid use by young gym-goers is a cause of secondary hypogonadism and infertility ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Type (Merck)", "LH/FSH", "Main causes"], [
["Primary (testicular)", "High", "Klinefelter, undescended testes, mumps orchitis, chemotherapy/radiotherapy, trauma, myotonic dystrophy, antiandrogen drugs"],
["Secondary (hypothalamic-pituitary)", "Low or inappropriately normal", "Kallmann/idiopathic, pituitary tumour, hyperprolactinaemia, haemochromatosis, opioids, glucocorticoids, anabolic steroids, obesity, acute illness, Cushing, cirrhosis"],
["Mixed", "Variable", "Ageing, alcohol, chronic kidney/liver disease, severe HIV, sickle cell disease"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hypothalamic–pituitary–testis axis (Merck)", [F.e("Hypothalamus: GnRH pulses"), F.a, F.e("Pituitary: LH and FSH"), F.a, F.b([["LH → Leydig cells", F.e("Testosterone")], ["FSH → Sertoli cells", F.e("Sperm production")]]), F.a, F.e("Testosterone feeds back to lower LH")])}
<p>Exogenous testosterone suppresses LH and FSH, so sperm production stops (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Older men with low-normal testosterone", "Treat only confirmed, symptomatic deficiency", "'Andropause' testosterone for tiredness", "Do not treat without repeat low levels + symptoms"],
["Free testosterone assays", "Often inaccurate (analogue assays)", "Used widely", "Use total testosterone; calculated free T if SHBG abnormal"],
["Prostate cancer risk", "Physiological TRT not shown to cause it; contraindicated in prostate cancer", "Fear of all TRT", "Baseline PSA + exam ≥ 40 years"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Age at onset (Merck)", "Features"], [
["Before birth", "Ambiguous genitalia, micropenis, undescended testes"],
["Before puberty", "Delayed puberty, eunuchoid proportions (long arms/legs), high voice, small testes, little body hair, gynaecomastia"],
["Adult", "Low libido, erectile dysfunction, fewer morning erections, reduced shaving, small soft testes, gynaecomastia, hot flushes, low mood, poor concentration, loss of muscle, low-trauma fractures, infertility"],
["Pointers to cause", "Anosmia (Kallmann), headache/visual field loss (pituitary), galactorrhoea (prolactin), tall with small firm testes (Klinefelter), bronze skin/diabetes (haemochromatosis)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Constitutional delay of puberty", "Short, family history, low LH/FSH, bone age delayed (see puberty-disorders)"],
["Depression, sleep apnoea, hypothyroidism", "Fatigue and low libido with normal testosterone"],
["Vascular/diabetic erectile dysfunction", "Normal testosterone, vascular risk factors"],
["Acute illness, fasting, night-shift sample", "Temporarily low testosterone — repeat"],
["Anabolic steroid use", "Low LH/FSH, small testes, high haematocrit, acne"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Point (Merck)"], [
["Morning total testosterone × 2", "Before 10 am; repeat ≥ 4 weeks after acute illness"],
["LH, FSH", "Primary vs secondary (adult 5–15 IU/L)"],
["Prolactin, ferritin/transferrin saturation", "Secondary hypogonadism"],
["Other pituitary tests (TSH/FT4, cortisol)", "If pituitary disease suspected"],
["Pituitary MRI", "Secondary + age &lt; 60 without cause, testosterone &lt; 6.94 nmol/L, prolactin &gt; 20 ng/mL, headache/visual symptoms"],
["Karyotype", "Small firm testes, azoospermia, primary hypogonadism"],
["Semen analysis", "If fertility is a concern"],
["Haematocrit, PSA (≥ 40 y), bone density", "Before TRT " + LB.exp("bone density")]])}
` },

{ id: "staging", title: "Low testosterone tool", html: `
<p>Enter the morning testosterone, LH, FSH and age and tick the clinical points: the tool confirms, classifies and gives the next steps (Merck). Units: nmol/L (ng/dL ÷ 28.8).</p>
<div class="calc" data-calc="hypogonad"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Treat reversible causes</b>: weight loss, stop opioids/anabolic steroids/alcohol, control diabetes, treat hyperprolactinaemia (see pituitary-disorders), venesect haemochromatosis (Merck) ${r(1)}.</li>
<li><b>Fertility wanted</b> (secondary hypogonadism): hCG injections ± FSH, adjusted on semen analysis; primary hypogonadism: microsurgical sperm retrieval + ICSI at specialist centres (Merck). See infertility-adult.</li>
<li><b>Testosterone replacement</b> (no fertility wish, confirmed symptomatic deficiency): options — gel, IM testosterone enanthate/cypionate every 1–3 weeks, long-acting IM undecanoate every 10–14 weeks ${LB.exp("interval")}, oral undecanoate (Merck).</li>
<li><b>Contraindications</b>: prostate or breast cancer, haematocrit ≥ 54%, untreated severe sleep apnoea, uncontrolled heart failure ${LB.exp("list beyond prostate")}, planned fertility.</li>
<li><b>Monitoring</b>: haematocrit, PSA (≥ 40 y), testosterone at 3, 6, 12 months, then every 6 months (Merck). Hct ≥ 54% → lower dose, phlebotomy.</li>
<li><b>Boys with delayed puberty</b>: low-dose testosterone enanthate monthly for 4–8 months (near age 15, secondary causes excluded); induction over 18–24 months for permanent deficiency (Merck). See puberty-disorders.</li>
<li>Bone: calcium, vitamin D (${dr("cholecalciferol")}), exercise; DEXA if long-standing deficiency (see osteoporosis-adult).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
["Testosterone enanthate/cypionate IM", "100–200 mg every 2 weeks (adult) " + LB.exp(), "Peaks/troughs; erythrocytosis more common (Merck)"],
["Testosterone gel", "Daily to skin", "Avoid skin contact with women/children"],
["Testosterone undecanoate IM", "1000 mg every 10–14 weeks " + LB.exp(), "Long-acting"],
["hCG", "SC/IM 2–3 times weekly", "Fertility in secondary hypogonadism (Merck)"],
[dr("cholecalciferol"), "Per osteoporosis-adult", "Bone protection"]])}
<p>Drugs that cause low testosterone (Merck): opioids (${dr("morphine")}), glucocorticoids, ${dr("spironolactone")}, ketoconazole, ${dr("metoclopramide")} (via prolactin), antipsychotics, GnRH analogues, anabolic steroids.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Distinguish constitutional delay from true deficiency (GnRH test, follow-up) (Merck)"],
["Older men", "Testosterone falls with age; treat only clear deficiency with symptoms (Merck)"],
["Men with obesity/type 2 diabetes", "Low SHBG lowers total testosterone — use calculated free T; weight loss first"],
["Men on long-term opioids", "Common cause — consider dose reduction"],
["Athletes/gym users", "Anabolic steroid withdrawal causes months of hypogonadism " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["35-year-old, testosterone 6 nmol/L once, sample taken at 4 pm after flu", "Repeat morning sample 4+ weeks later"],
["Tall 20-year-old, small firm testes, gynaecomastia, high FSH/LH", "Klinefelter — karyotype; TRT; fertility counselling"],
["Low T, low LH, prolactin 80 ng/mL, headaches", "Pituitary MRI — prolactinoma likely"],
["Wants a baby, low T, low LH", "hCG ± FSH; no testosterone"],
["On TRT, haematocrit 56%", "Hold/reduce dose; venesection; switch to gel"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Osteoporosis, fractures", "Merck"],
["Infertility", "Merck"],
["TRT: erythrocytosis, VTE, acne, gynaecomastia, suppressed sperm count", "Merck"],
["Klinefelter: diabetes, VTE, breast cancer, learning difficulty " + LB.exp(), ""]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>On TRT: symptoms, haematocrit, PSA, testosterone at 3, 6, 12 months, then 6-monthly (Merck).</li>
<li>Secondary hypogonadism from pituitary disease: endocrinology follow-up for other hormones.</li>
<li>Reversible causes: recheck testosterone 3–6 months after correction.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptoms of low testosterone", [F.s("Morning total testosterone × 2"), F.a, F.d("Low?"), F.a, F.b([["No", F.e("Look for other causes")], ["Yes", F.d("LH/FSH")]]), F.a, F.b([["High", F.e("Primary: karyotype; TRT or sperm retrieval")], ["Low/normal", F.e("Secondary: prolactin, iron, ± MRI; hCG if fertility")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Testosterone for a man trying to conceive", "Azoospermia", "Ask about fertility plans"],
["Diagnosing on one afternoon sample", "Over-diagnosis", "Two morning samples"],
["Not measuring LH/FSH", "Missed pituitary tumour", "Always classify"],
["Ignoring haematocrit on TRT", "Thrombosis", "Monitor; act at ≥ 54%"],
["Treating obesity-related low T with testosterone only", "Root cause persists", "Weight loss first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal adult total testosterone?", "About 300–1000 ng/dL (10.4–34.7 nmol/L) (Merck).")}
${qa("Student", "Commonest genetic cause of primary hypogonadism?", "Klinefelter syndrome (47,XXY) (Merck).")}
${qa("Intern/MO", "Why measure testosterone in the morning?", "Levels peak in the early morning and fall through the day (Merck).")}
${qa("Intern/MO", "When is pituitary MRI indicated?", "Secondary hypogonadism with age < 60 and no cause, testosterone < 6.94 nmol/L, high prolactin or tumour symptoms (Merck).")}
${qa("Specialist", "How is fertility restored in secondary hypogonadism?", "hCG ± FSH (gonadotropin therapy) (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Male hypogonadism. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/male-reproductive-endocrinology-and-related-disorders/male-hypogonadism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List (no hypogonadism section; testosterone not listed).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG/NEML", "<span class='pass'>Read</span>", "Not covered"],
["Merck male hypogonadism", "<span class='pass'>Read directly</span>", "Diagnosis, MRI criteria, TRT, monitoring"],
["TRT doses/intervals, extra contraindications, bone density, anabolic steroid use, Bhutan access", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "hypogonad"]], "qc")}` }
]
});
