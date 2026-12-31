/* Kallmann syndrome and congenital hypogonadotropic hypogonadism — NEW (batch N-424, 22 Dec 2026). Related: puberty-disorders, male-hypogonadism, smell-loss, hypopituitarism, undescended-testis-child, amenorrhoea-approach, premature-ovarian-insufficiency, osteoporosis-adult, genetic-counselling, charge-syndrome. Sources (search summaries): Persani et al. ENDO-ERN expert opinion 2021 (UCL discovery — CHH vs CDGP differential); Boehm et al. Nat Rev Endocrinol 2015 (nrendo.2015.112 — European consensus); Minerva Pediatr (UniMi); CORE review; PMC6057016, PMC7248176 (anosmia ~50%, minipuberty, CDGP exclusion); APEM 2018 23:57; Unil. Prevalence, genes, birth clues, red flags, inhibin B threshold, MRI, differential, hormone regimens, fertility treatments, reversal rate, bone density recalled, marked. Calculator: kalcalc. */
registerPage({
id: "kallmann-syndrome",
title: "Kallmann syndrome and congenital hypogonadotropic hypogonadism",
subtitle: "Reviews and ENDO-ERN expert opinion (via search summary): congenital hypogonadotropic hypogonadism (CHH) — gonadotropin deficiency; with anosmia/hyposmia = Kallmann syndrome (~50% of CHH); constitutional delay of growth and puberty (CDGP) commonest cause of delayed puberty and a diagnosis of exclusion; CHH hard to distinguish from CDGP in early adolescence; no accurate single diagnostic test; minipuberty window for HPG axis evaluation in infancy; bone age typically delayed in CDGP; karyotype for Turner/Klinefelter; timely puberty induction benefits sexual, bone and metabolic health. Recalled: ~1 in 4,000–10,000 males, boys 3–5× more; genes ANOS1 (KAL1, X-linked), FGFR1, PROKR2, CHD7 etc.; clues — micropenis and cryptorchidism at birth (male), absent puberty by 14 (boys) or 13 (girls), primary amenorrhoea, eunuchoid proportions, testes < 4 mL, anosmia (often unrecognised — ask/test smell), red flags for CHH vs CDGP — micropenis/cryptorchidism, anosmia, testicular volume < 3 mL at 14, synkinesia (mirror movements), renal agenesis, cleft lip/palate, dental agenesis, hearing loss; labs — low testosterone/oestradiol with low/normal LH, FSH; normal other pituitary hormones; inhibin B low (< 35–50 pg/mL in boys suggests CHH); MRI brain (olfactory bulbs, exclude tumour); differential — CDGP, hypopituitarism, tumour (craniopharyngioma), functional (anorexia, chronic illness, excessive exercise), hyperprolactinaemia; treatment — testosterone (boys) or oestradiol then cyclical progestogen (girls) for puberty and maintenance; fertility — hCG ± FSH (men) or pulsatile GnRH/gonadotropins (women); ~10–20% reversal after treatment; bone density; genetic counselling.",
age: "Adolescents and adults (and infants with micropenis)", specs: ["endo","paeds"],
keywords: ["kallmann syndrome","congenital hypogonadotropic hypogonadism","delayed puberty anosmia","no sense of smell and no puberty","hypogonadotropic hypogonadism boy","micropenis undescended testes","constitutional delay vs hypogonadism","primary amenorrhoea anosmia"],
related: ["puberty-disorders","male-hypogonadism","smell-loss","hypopituitarism","undescended-testis-child","amenorrhoea-approach","premature-ovarian-insufficiency","osteoporosis-adult","genetic-counselling","charge-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenager with no signs of puberty (boys by 14, girls by 13) and a poor or absent sense of smell — or a baby boy with micropenis and undescended testes — may have Kallmann syndrome (congenital hypogonadotropic hypogonadism with anosmia); low sex steroids with low/normal LH and FSH, small testes, low inhibin B and red flags (anosmia, mirror movements, cleft, renal agenesis) favour it over constitutional delay; check other pituitary hormones and MRI, then induce puberty with sex steroids and later use gonadotropins for fertility.${r(1,2)}</p>
<div class="glance">
<div><h4>Puberty</h4><p>Absent.</p></div>
<div><h4>Smell</h4><p>Lost (~50%).</p></div>
<div><h4>Labs</h4><p>Low T, low LH.</p></div>
<div><h4>vs</h4><p>Constitutional delay.</p></div>
<div><h4>Treat</h4><p>Sex steroids.</p></div>
<div><h4>Fertility</h4><p>hCG/FSH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adolescents with absent puberty by 14 (boys) or 13 (girls) should have growth, testicular volume, smell and basic hormones assessed and be referred to paediatric endocrinology at JDWNRH; testosterone/oestrogen and gonadotropin availability may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 4,000–10,000 males), males more (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GnRH neurons fail to migrate from the olfactory placode to the hypothalamus (Kallmann) or fail to secrete/act (normosmic CHH), so LH/FSH and sex steroids stay low.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best tests to separate CHH from CDGP; timing of treatment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Absent/arrested puberty, primary amenorrhoea.</li><li>Small testes (&lt; 4 mL), micropenis, cryptorchidism.</li><li>Anosmia; mirror movements, cleft, renal agenesis, hearing loss.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Constitutional delay", "Family history, delayed bone age, testes enlarging"],["Hypopituitarism/tumour", "Other hormone deficits, MRI mass"],["Functional hypogonadism", "Low weight, illness, exercise"],["Hyperprolactinaemia", "High prolactin"],["Klinefelter/Turner", "High LH/FSH, karyotype"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>LH, FSH, testosterone/oestradiol, inhibin B, prolactin, TFTs, cortisol, IGF-1.</li><li>Bone age; karyotype if high gonadotropins.</li><li>MRI pituitary/olfactory bulbs; smell test; renal ultrasound; genetics.</li></ul>
` },

{ id: "staging", title: "Kallmann tool", html: `
<p>Enter age and testicular volume: the tool weighs CHH vs constitutional delay.</p>
<div class="calc" data-calc="kalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Puberty induction: gradually increasing testosterone (boys) or oestradiol then progestogen (girls).${r(1,2)}</li><li>Fertility: hCG ± FSH (men); pulsatile GnRH/gonadotropins (women).</li><li>Bone health: calcium, ${dr("cholecalciferol")}, DXA.</li><li>Genetic counselling; psychological support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Monitor haematocrit with testosterone.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: minipuberty testing (first 6 months) if micropenis/cryptorchidism.</li><li>Adults: reassess off treatment (reversal).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old boy, testes 3 mL", "Hormones, MRI, consider low-dose testosterone"],["Desire for fertility", "Stop testosterone, start hCG ± FSH"],["Anosmia in teen with delayed puberty", "Strongly suggests Kallmann"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteoporosis, infertility, psychosocial distress, metabolic risk.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly during induction; lifelong endocrinology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Delayed puberty", [F.s("LH, FSH, sex steroid, bone age"), F.a, F.d("Low LH/FSH + red flags (anosmia, small testes)?"), F.b([["Yes", F.e("CHH/Kallmann: MRI, induce puberty")], ["No", F.e("Likely constitutional delay — monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about smell", "Missed Kallmann", "Smell history/test"],["Waiting too long", "Bone loss, distress", "Treat by 14–15"],["Testosterone when fertility wanted", "Suppresses spermatogenesis", "Use gonadotropins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Kallmann = CHH plus?", "Anosmia/hyposmia.")}
${qa("Intern/MO", "Hormone pattern?", "Low sex steroid with low/normal LH and FSH.")}
${qa("Specialist", "Fertility treatment in men?", "hCG ± FSH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Persani L et al. ENDO-ERN expert opinion on delayed puberty (via search summary). <a href="https://discovery.ucl.ac.uk/10120761/1/Persani2021_Article_ENDO-ERNExpertOpinionOnTheDiff.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">Boehm U et al. European consensus on CHH (via search summary). <a href="https://link.springer.com/10.1038/nrendo.2015.112" target="_blank" rel="noopener">Nat Rev Endocrinol</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, anosmia frequency, CDGP differential", "<span class='warn'>Search summary</span>", "Reviews"],["Red flags, inhibin B, treatment, reversal", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kalcalc"]], "qc")}
` }
]
});
