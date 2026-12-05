/* Idiopathic intracranial hypertension (IIH, pseudotumour cerebri) — adults; notes for children and pregnancy.
   NEW page (batch N-43, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Idiopathic intracranial hypertension (Feb 2025, updated Oct 2025: raised ICP
   without mass or hydrocephalus, normal CSF; women of childbearing age; incidence 1/100,000 normal-weight vs 20/100,000 women with obesity;
   ICP > 250 mm H2O; probably venous outflow obstruction; children — after steroid withdrawal or growth hormone; tetracyclines, vitamin A;
   daily generalised headache, transient visual obscurations, diplopia (VI palsy), pulsatile tinnitus; peripheral field loss first, often
   unnoticed; permanent vision loss the main danger; bilateral papilloedema (a few unilateral/none); MRI + MR venography normal except
   transverse sinus narrowing; LP raised opening pressure, normal CSF; mimics — CVST, jugular thrombosis, Addison, chronic meningitis, COPD,
   hypoparathyroidism, severe iron-deficiency anaemia, PCOS, renal failure, RV failure/pulmonary hypertension, sleep apnoea; drugs — anabolic
   steroids, steroid withdrawal, GH, nalidixic acid, nitrofurantoin, tetracyclines, vitamin A; treatment — acetazolamide or topiramate, weight
   loss, migraine preventives, NSAIDs; serial LPs controversial; quantitative visual fields — acuity not sensitive enough; vision worsening →
   optic nerve sheath fenestration, LP/VP shunt, venous sinus stenting; bariatric surgery may cure). Mollan SP et al. Idiopathic intracranial
   hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry 2018;89:1088–100 (PMC6166610): three principles — treat the
   disease, protect vision, minimise headache; MRI within 24 h (CT if unavailable) + mandatory CT/MR venography; LP lateral decubitus,
   relaxed, legs extended; pressure > 25 cm CSF plus other features; document acuity, pupils, IOP, formal perimetry, dilated fundus, BMI;
   weight loss the only disease-modifying therapy; counsel all with BMI > 30; 5–15% weight gain precedes diagnosis; up to 15% loss needed
   for remission in one cohort; acetazolamide start 250–500 mg twice daily and titrate (IIHTT max 4 g/day; most tolerate 1 g/day; 48% stopped
   at mean 1.5 g); side effects — paraesthesia, dysgeusia, fatigue, nausea, diarrhoea, tinnitus, depression, rarely stones; topiramate 25 mg
   escalating weekly to 50 mg bd — reduces hormonal contraceptive efficacy; declining vision = surgical emergency; lumbar drain as bridge;
   no corticosteroids for fulminant IIH; medication-overuse headache — simple analgesics > 15 days/month, opioids/triptans/combinations > 10
   days/month; avoid opioids; pregnancy — risk-benefit discussion for acetazolamide (rodent teratogenicity). Bhutan STG 2024: no IIH section
   (fundoscopy for papilloedema listed only under §7.4 meningitis); acetazolamide 250 mg on NEML 2025 (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "idiopathic-intracranial-hypertension",
title: "Idiopathic Intracranial Hypertension (Pseudotumour Cerebri)",
subtitle: "Daily headache with papilloedema in a young woman who has gained weight — scan the brain and veins first, then measure CSF pressure, and above all test the visual fields: sight is what IIH steals",
age: "Adult (also children)", specs: ["neuro", "eye", "medicine"],
keywords: ["idiopathic intracranial hypertension", "IIH", "pseudotumour cerebri", "pseudotumor cerebri", "benign intracranial hypertension", "papilloedema", "papilledema", "swollen optic discs", "transient visual obscurations", "pulsatile tinnitus", "sixth nerve palsy", "raised CSF opening pressure", "acetazolamide", "topiramate", "optic nerve sheath fenestration", "venous sinus stenting", "lumboperitoneal shunt", "headache obesity women", "visual field loss", "vitamin A toxicity", "tetracycline headache"],
related: ["headache-adult", "headache-child", "obesity-adult", "sudden-vision-loss", "pcos-adult", "osa-adult", "brain-tumour-adult", "anaemia-adult", "icp-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Oct 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Suspect</h4><p>Daily headache, brief greying-out of vision on standing, double vision, whooshing pulsatile tinnitus — especially in women of reproductive age with recent weight gain. Bilateral papilloedema ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Urgent MRI brain (CT if MRI not available within 24 h) <b>plus venography</b> to exclude tumour and venous sinus thrombosis; then LP: opening pressure &gt; 25 cm CSF with normal CSF ${r(2)} ${r(1)}.</p></div>
<div><h4>Protect sight</h4><p>Formal visual fields, acuity, pupils and dilated fundi at diagnosis and every review — acuity alone is not enough. Falling vision = surgical emergency ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Weight loss (the only disease-modifying therapy); acetazolamide 250–500 mg twice daily, titrated; or topiramate. Avoid analgesic overuse ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on IIH ${r(3)}. Acetazolamide 250 mg is on the NEML 2025 ${r(4)}. MRI and venography are at the national referral hospital; formal perimetry at the eye department ${LB.exp("BHUTAN MRI/MRV AND PERIMETRY ACCESS")}. Any patient with papilloedema needs imaging before LP ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
<p>IIH is raised intracranial pressure with no mass, hydrocephalus or CSF abnormality. It mainly affects women of childbearing age with obesity: incidence is about 1 per 100,000 in normal-weight women but 20 per 100,000 in women with obesity. Weight gain of 5–15% often precedes diagnosis ${r(1)} ${r(2)}.</p>
${tbl(["Associated causes (secondary intracranial hypertension)", "Examples"], [
["Venous outflow obstruction", "Cerebral venous sinus thrombosis, jugular vein thrombosis " + r(1)],
["Medical disorders", "Addison disease, chronic meningitis, COPD, hypoparathyroidism, severe iron-deficiency anaemia, PCOS, renal failure, right heart failure/pulmonary hypertension, sleep apnoea " + r(1) + " " + P("pcos-adult", "PCOS") + " " + P("osa-adult", "OSA")],
["Drugs", "Tetracyclines, vitamin A excess, anabolic steroids, steroid withdrawal, growth hormone, nalidixic acid, nitrofurantoin " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>The mechanism is not fully known. Narrowing of the transverse venous sinuses is common and may create a vicious cycle: raised CSF pressure compresses the sinuses, which further impairs venous drainage and CSF absorption. The raised pressure is transmitted along the optic nerve sheath, causing papilloedema and progressive optic neuropathy that starts in the peripheral field ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Acetazolamide", "Modest benefit on visual fields with diet in mild visual loss (IIHTT); many stop because of side effects; not all UK clinicians use it " + r(2)],
["Serial lumbar punctures", "Controversial; sometimes used to protect vision while awaiting definitive treatment " + r(1)],
["Surgery for visual loss", "UK preference CSF diversion (shunt); others use optic nerve sheath fenestration first, especially asymmetric loss; venous stenting in selected cases " + r(2) + " " + r(1)],
["Steroids in fulminant IIH", "Not recommended (weight gain, little evidence) " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>Headache</b> in almost all — daily or near-daily, generalised, fluctuating, sometimes with nausea ${r(1)}.</li>
<li><b>Transient visual obscurations</b> (seconds of dimming, often on standing or bending), diplopia from sixth-nerve palsy, <b>pulsatile tinnitus</b> ${r(1)}.</li>
<li>Visual field loss begins peripherally and is often unnoticed until late; lost vision usually does not return ${r(1)}.</li>
<li>Signs: bilateral papilloedema (sometimes asymmetric or absent), partial sixth-nerve palsy; otherwise normal neurology ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "How to separate"], [
["Cerebral venous sinus thrombosis", "Must be excluded with venography — can look identical " + r(1) + " " + r(2)],
["Brain tumour, hydrocephalus", "MRI " + P("brain-tumour-adult", "Brain tumour")],
["Chronic meningitis (TB, cryptococcal)", "Abnormal CSF cells, protein, glucose " + r(1)],
["Pseudopapilloedema (drusen, crowded discs)", "No raised pressure; ophthalmology/OCT " + r(2)],
["Migraine or medication-overuse headache", "No papilloedema; IIH without papilloedema needs strict criteria " + r(2) + " " + P("headache-adult", "Headache")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Eye examination</b> for anyone with papilloedema: visual acuity, pupils, intraocular pressure, formal perimetry, dilated fundal examination with grading; photographs/OCT if available; record BMI ${r(2)}.</li>
<li><b>MRI brain within 24 h</b> (urgent CT then MRI if not available) <b>plus CT or MR venography</b> (mandatory) ${r(2)}.</li>
<li><b>Lumbar puncture</b> after normal imaging: lateral decubitus, patient relaxed with legs extended; opening pressure &gt; 25 cm CSF with normal CSF contents ${r(2)} ${r(1)}.</li>
<li>Bloods: FBC (anaemia), renal function; review drugs (tetracyclines, vitamin A) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "IIH work-up and treatment helper", html: `<div class="calc" data-calc="iihplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>1. Treat the disease</h4>
<ul>
<li>Counsel every patient with BMI &gt; 30 about weight loss, sensitively and early; refer to a weight-management programme. Up to 15% weight loss was needed for remission in one cohort ${r(2)} ${P("obesity-adult", "Obesity")}.</li>
<li>Stop causative drugs; treat associated conditions (anaemia, sleep apnoea) ${r(1)}.</li>
<li>Bariatric surgery may cure IIH in people with obesity who cannot lose weight otherwise ${r(1)}.</li>
</ul>
<h4>2. Protect vision</h4>
<ul>
<li><b>Acetazolamide</b>: start 250–500 mg twice daily and titrate; most tolerate about 1 g/day (trial maximum 4 g/day). Warn about tingling, taste change, fatigue, nausea, diarrhoea, tinnitus, low mood, rarely stones ${r(2)}.</li>
<li><b>Topiramate</b>: 25 mg, increased weekly up to 50 mg twice daily; helps weight and headache; reduces efficacy of hormonal contraception ${r(2)}.</li>
<li><b>Declining vision</b> is a surgical emergency: CSF shunt or optic nerve sheath fenestration; lumbar drain as a bridge; venous sinus stenting in selected patients ${r(2)} ${r(1)}.</li>
</ul>
<h4>3. Minimise headache</h4>
<ul>
<li>Short-term simple analgesia; avoid opioids. Medication-overuse headache: simple analgesics on &gt; 15 days a month or opioids/triptans/combinations on &gt; 10 days a month for &gt; 3 months ${r(2)}.</li>
<li>Migraine preventives for persistent headache; NSAIDs as needed ${r(1)} ${r(2)}.</li>
<li>Shunting is not done for headache alone ${LB.exp("CSF DIVERSION FOR HEADACHE ALONE")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("acetazolamide"), "250–500 mg twice daily, titrate " + r(2)],
[dr("ibuprofen") + ", " + dr("paracetamol"), "Short-term headache relief; limit days per month " + r(2)],
[dr("amitriptyline"), "Headache prevention (migraine preventive) " + LB.exp("AMITRIPTYLINE IN IIH HEADACHE")],
["Topiramate", "25 mg, weekly increase to 50 mg twice daily " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> discuss risks and benefits of acetazolamide (teratogenic in rodents); topiramate is generally avoided; vision monitoring continues ${r(2)} ${LB.exp("TOPIRAMATE IN PREGNANCY")}.</li>
<li><b>Children:</b> may follow steroid withdrawal or growth hormone; obesity is not always present before puberty ${r(1)} ${LB.exp("PREPUBERTAL IIH")}.</li>
<li><b>Men:</b> less common; screen for sleep apnoea ${LB.exp("IIH IN MEN — OSA")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Young woman with headache and disc swelling; LP planned before imaging", "Image first (MRI/CT + venography) — exclude mass and venous thrombosis " + r(2)],
["Acuity 6/6 but fields shrinking", "This is progression — acuity is not sensitive; escalate " + r(1)],
["Daily codeine for 'IIH headache'", "Medication-overuse headache — wean opioids over a month " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Permanent visual field loss or blindness is the main risk; lost vision usually does not return. Headache persists in many even after pressure falls. IIH sometimes resolves without treatment; weight regain can cause relapse ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>At every review: acuity, pupils, formal visual fields, dilated fundi with papilloedema grade, BMI, headache diary and analgesic days ${r(2)}.</li><li>Expedite review if fields or papilloedema worsen ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Headache + papilloedema", [F.s("Acuity · fields · pupils · fundi · BMI · drug history"), F.a, F.s("MRI brain ≤ 24 h + venography"), F.a, F.b([["Lesion / CVST", F.s("Treat cause")], ["Normal", F.s("LP: opening pressure, CSF")]]), F.a, F.d("Vision threatened?"), F.a, F.b([["Yes", F.s("Urgent surgery (shunt/ONSF); lumbar drain bridge")], ["No", F.s("Weight loss + acetazolamide/topiramate; headache plan")]]), F.a, F.e("Serial visual fields")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping venography", "CVST missed", "Venography is mandatory " + r(2)],
["Following acuity only", "Silent field loss", "Formal perimetry " + r(1)],
["Opioids for headache", "Medication-overuse headache", "Avoid opioids " + r(2)],
["Steroids for fulminant IIH", "Weight gain, no evidence", "Surgery instead " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Imaging needed before LP in suspected IIH?", "MRI (or CT) brain plus venography.")}
${qa("Intern/MO", "Opening pressure supporting IIH in adults?", "Above 25 cm CSF, with normal CSF contents.")}
${qa("Registrar", "Only disease-modifying therapy?", "Weight loss.")}
${qa("Specialist", "Management of rapidly falling vision?", "Urgent CSF diversion or optic nerve sheath fenestration; lumbar drain as a bridge.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Idiopathic intracranial hypertension. Feb 2025 (updated Oct 2025). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/headache/idiopathic-intracranial-hypertension" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Mollan SP, Davies B, Silver NC, et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry 2018;89:1088–1100. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6166610/" target="_blank" rel="noopener">PMC6166610</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no IIH section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck IIH", "<span class='pass'>Read</span>", "Oct 2025"], ["UK consensus 2018", "<span class='pass'>Read</span>", "Full text PMC"], ["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; acetazolamide listed"], ["Pregnancy, children, men specifics", "<span class='unv'>Partly unverified</span>", "Marked"]], "qc")}` }
]
});
})();
