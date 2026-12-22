/* Differences of sex development (DSD) and atypical genitalia in the newborn — NEW (batch N-163, 22 Dec 2026). Related: newborn-examination, adrenal-insufficiency, hypospadias, undescended-testis-child, puberty-disorders, male-hypogonadism, neoshock-child, neonatal-hypernatraemic-dehydration. Sources (search summaries): Endotext ambiguous genitalia in newborns: atypical genitalia is a medical emergency because of possible glucocorticoid/mineralocorticoid deficiency in CAH; karyotype with FISH for SRY and pelvic ultrasound immediately; sex assignment only after multidisciplinary evaluation. RACGP AJGP 2020 DSD: initial investigations karyotype/rapid PCR or FISH for Y, glucose, electrolytes, 17-OHP, gonadotropins, oestradiol. PES infant with ambiguous genitalia: Na, K, glucose, cortisol, 17-OHP no earlier than day 3. Stony Brook review: CAH commonest DSD, ~1 in 14,000–15,000. Chicago 2006 consensus: sex chromosome DSD, 46,XX DSD, 46,XY DSD; salt-losing crisis rare in 46,XY DSD. UK SfE initial evaluation guidance. Salt-wasting days 7–14, hydrocortisone/fludrocortisone doses, Prader staging, bilateral impalpable gonads rule recalled, marked. Calculator: dsdcheck. */
registerPage({
id: "differences-sex-development",
title: "Differences of sex development (DSD) and atypical genitalia in the newborn",
subtitle: "A baby whose genitals do not look clearly male or female needs urgent, calm assessment. The most common cause is congenital adrenal hyperplasia (CAH), which can cause a life-threatening salt-losing crisis in the first weeks. Check glucose and electrolytes, send karyotype and 17-hydroxyprogesterone, and delay sex assignment until a specialist team has assessed the baby with the family.",
age: "Newborns, children, adolescents", specs: ["neo","paeds","endo","uro"],
keywords: ["differences of sex development","DSD","disorders of sex development","ambiguous genitalia","atypical genitalia","intersex","congenital adrenal hyperplasia","CAH","17-hydroxyprogesterone","salt-wasting crisis","46,XX DSD","46,XY DSD"],
related: ["adrenal-insufficiency","hypospadias","undescended-testis-child","puberty-disorders","male-hypogonadism","neoshock-child","neonatal-hypernatraemic-dehydration"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Atypical genitalia is a medical emergency because of possible CAH;${r(1)} karyotype/SRY, pelvic ultrasound, glucose, electrolytes and 17-OHP;${r(1,2)} sex assignment only after multidisciplinary evaluation.${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>CAH (46,XX).</p></div>
<div><h4>Danger</h4><p>Salt-losing crisis.</p></div>
<div><h4>Tests</h4><p>Karyotype, 17-OHP, U&amp;E.</p></div>
<div><h4>Imaging</h4><p>Pelvic US: uterus?</p></div>
<div><h4>Language</h4><p>"Your baby", not "it".</p></div>
<div><h4>Team</h4><p>Endo, urology, psych.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Karyotype and 17-OHP are not done in Bhutan — samples are sent to referral laboratories in India via JDWNRH; electrolytes and glucose are available locally ${LB.loc()}. Hydrocortisone injection is on the essential list — any baby with suspected CAH and vomiting or poor feeding needs it promptly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CAH due to 21-hydroxylase deficiency is the commonest cause (~1 in 14,000–15,000 births).${r(3)} Classification: sex chromosome DSD, 46,XX DSD and 46,XY DSD.${r(4)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>46,XX DSD: excess androgen (CAH, maternal androgen) virilises a female fetus. 46,XY DSD: reduced testosterone production or action (gonadal dysgenesis, androgen insensitivity, 5-α-reductase deficiency). Sex chromosome DSD: 45,X/46,XY mosaicism, Klinefelter, Turner.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of 17-OHP (not before day 3 because of birth surge)${r(5)} and the age for any genital surgery remain debated; most guidance now favours deferring non-urgent surgery until the child can participate ${LB.exp()}.</p>
` },

{ id: "presentation", title: "When to suspect", html: `
<ul><li>Bilateral impalpable testes in an apparently male baby (could be a virilised 46,XX baby with CAH).</li><li>Perineal or severe hypospadias with undescended testis; micropenis.</li><li>Clitoromegaly, posterior labial fusion, inguinal/labial mass in a girl.</li><li>Genital appearance discordant with prenatal karyotype.</li><li>Later: inguinal hernia with testis in a girl, primary amenorrhoea, virilisation at puberty ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Prematurity (prominent clitoris), isolated hypospadias, isolated undescended testis, buried penis in obese infant.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Day 1: glucose, electrolytes, karyotype with rapid SRY/Y-material test, pelvic/abdominal ultrasound (uterus, gonads, adrenals).${r(1,2)}</li><li>From day 3: 17-OHP, cortisol, renin; LH, FSH, testosterone, oestradiol; AMH (testicular tissue) ${LB.exp()}.${r(5)}</li><li>Daily electrolytes and weight in the first 2 weeks if CAH possible.</li></ul>
` },

{ id: "staging", title: "DSD first-steps tool", html: `
<p>Tick findings: the tool lists urgency, tests and salt-crisis warning signs.</p>
<div class="calc" data-calc="dsdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain honestly: genital development is incomplete; tests will help; avoid guessing sex. Delay registration of sex if law permits until evaluation ${LB.exp()}.</li><li>Refer early to a paediatric endocrinologist/DSD team (endocrinology, urology, genetics, psychology).</li><li>CAH: hydrocortisone replacement; fludrocortisone and salt supplements in salt-wasting forms; stress dosing and emergency card ${LB.exp()}.</li><li>Salt-losing crisis (usually days 7–14: vomiting, poor weight gain, Na low, K high): IV saline, dextrose, hydrocortisone stat ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("hydrocortisone_iv")} for crisis; oral hydrocortisone and fludrocortisone for maintenance (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: primary amenorrhoea, virilisation or lack of puberty — karyotype and specialist review.</li><li>Gonadal tumour risk in some 46,XY DSD with Y material (dysgenetic gonads) — specialist follow-up.</li><li>Family support, privacy and cultural sensitivity throughout.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Boy' with bilateral impalpable testes", "Treat as possible CAH girl: U&amp;E, 17-OHP, ultrasound"],["Day 10, vomiting, Na 124, K 7.1", "Salt-losing crisis — saline, dextrose, IV hydrocortisone"],["Family pressing for immediate sex decision", "Explain need for tests; support; specialist team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis and death (CAH), hypoglycaemia, psychological distress, gonadal malignancy (some), infertility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong specialist care for CAH (growth, bone age, steroid dosing); psychological support for family and child; transition to adult services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Atypical genitalia at birth", [F.s("Calm explanation; no sex assignment yet"), F.a, F.s("Glucose, U&amp;E, karyotype/SRY, pelvic ultrasound"), F.a, F.d("Uterus present / 46,XX?"), F.b([["Yes", F.e("CAH likely: 17-OHP day 3, watch salt loss")], ["No", F.e("46,XY or mosaic DSD: hormones, specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assigning sex in the delivery room", "Wrong sex, distress", "Wait for team evaluation"],["Discharging possible CAH baby without electrolyte plan", "Salt-losing crisis death", "Daily U&amp;E, weight, education"],["17-OHP on day 1", "False high from birth surge", "Sample from day 3"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of atypical genitalia?", "Congenital adrenal hyperplasia (21-hydroxylase deficiency).")}
${qa("Intern/MO", "When does salt-losing crisis usually occur?", "In the second week (days 7–14).")}
${qa("Specialist", "Three DSD categories (2006 consensus)?", "Sex chromosome DSD, 46,XX DSD, 46,XY DSD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endotext. Ambiguous genitalia in newborns (via search summary). <a href="https://www.endotext.org/wp-content/uploads/pdfs/ambiguous-genitalia-in-newborns.pdf" target="_blank" rel="noopener">Endotext</a></li>
<li id="ref-2">Differences/disorders of sex development (intersex). Aust J Gen Pract 2020 (via search summary). <a href="https://www.racgp.org.au/ajgp/2020/july/differences-disorders-of-sex-development-intersex" target="_blank" rel="noopener">RACGP</a></li>
<li id="ref-3">Stony Brook Medicine. Disorders of sex development (via search summary). <a href="https://renaissance.stonybrookmedicine.edu/system/files/Disorders%20of%20Sex%20Development.pdf" target="_blank" rel="noopener">Stony Brook</a></li>
<li id="ref-4">Pragmatic approach to intersex including genital ambiguity in the newborn (PubMed 28535943) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28535943/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-5">Pediatric Endocrine Society. Infant with ambiguous genitalia (via search summary). <a href="https://pedsendo.org/wp-content/uploads/2020/09/Infant-with-Ambiguous-Genitalia-Final.pdf" target="_blank" rel="noopener">PES</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Urgency, first tests, classification", "<span class='warn'>Search summary</span>", "Endotext/RACGP/PES"],["Crisis timing, steroid regimen", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dsdcheck"]], "qc")}
` }
]
});
