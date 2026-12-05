/* Phenylketonuria (PKU) and hyperphenylalaninaemia — newborns, children, adults and pregnancy.
   NEW page (batch N-45, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Phenylketonuria (Demczko, Mar 2024: amino acid disorder causing
   intellectual disability with cognitive and behavioural problems from raised phenylalanine; autosomal recessive; ~1/10 000 births in
   White and East Asian populations, varies by region; phenylalanine hydroxylase deficiency (BH4 cofactor) in 98–99%; brain main target
   (myelination); phenylketones in urine; BH4 synthesis/regeneration defects also cause neurotransmitter deficiency; normal at birth,
   symptoms over months; untreated — severe intellectual disability, extreme hyperactivity, gait disturbance, psychosis, mousy odour
   (phenylacetic acid), lighter skin/hair/eyes, eczema-like rash, intractable seizures; neonatal screening 24–48 h after birth, confirm with
   phenylalanine level; classic PKU often > 20 mg/dL (1.2 mmol/L); partial deficiency < 8–10 mg/dL on normal diet; > 6 mg/dL needs
   treatment; BH4 deficiency by urine/blood/CSF biopterin–neopterin — check routinely at diagnosis because standard diet does not prevent
   neurological damage; prenatal diagnosis by mutation study (CVS/amniocentesis); treatment lifelong phenylalanine restriction — natural
   protein ~4% phenylalanine; low-protein natural foods, phenylalanine-free hydrolysates/amino acid mixtures; measured natural protein for
   growth; frequent plasma phenylalanine monitoring, target 2–6 mg/dL (120–360 µmol/L) for all children; tyrosine supplementation; trial
   of sapropterin in all PAH deficiency; BH4 deficiency — tetrahydrobiopterin 1–5 mg/kg three times daily, levodopa/carbidopa,
   5-hydroxytryptophan, folinic acid 10–20 mg daily in DHPR deficiency; plan diet before pregnancy; early treatment prevents severe disease,
   mild cognitive and mental-health problems may persist; treatment after 2–3 years only helps hyperactivity and seizures; maternal PKU —
   microcephaly and developmental deficit in offspring).
   MedlinePlus Genetics — Phenylketonuria (NIH, accessed 5 Dec 2026: PAH gene; classic, variant PKU and non-PKU hyperphenylalaninaemia —
   very mild may not need treatment; phenylalanine in meat, eggs, nuts, milk, aspartame — avoid aspartame; infants need low-protein formula;
   maternal PKU — intellectual disability, low birth weight, slow growth, heart defects, microcephaly, behaviour problems, higher pregnancy
   loss; US 1 in 25 000 newborns; autosomal recessive).
   Bhutan STG 2024: no PKU or newborn metabolic screening section (grep 5 Dec 2026). NEML 2025: no sapropterin or special formula listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "phenylketonuria",
title: "Phenylketonuria (PKU)",
subtitle: "A baby who looks normal at birth but, without a screening test and a special diet, slides into severe intellectual disability, seizures and a mousy smell — PKU is the model of a disease that diet alone can prevent",
age: "Newborn + child + adult + pregnancy", specs: ["paeds", "neo", "neuro", "endo", "obg"],
keywords: ["phenylketonuria", "PKU", "hyperphenylalaninaemia", "hyperphenylalaninemia", "phenylalanine hydroxylase", "PAH deficiency", "BH4 deficiency", "tetrahydrobiopterin", "sapropterin", "newborn screening", "Guthrie test", "heel prick", "mousy odour", "musty odor", "low phenylalanine diet", "maternal PKU", "aspartame", "inborn error of metabolism", "amino acid disorder", "intellectual disability metabolic"],
related: ["devdelay-child", "epilepsy-child", "adhd-autism-child", "eczema", "thyroid-child", "antenatal-care", "ftt-child", "neuromuscular-child"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2024",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Screen</h4><p>Newborn blood spot at 24–48 h; confirm any positive with a plasma phenylalanine level. Classic PKU often &gt; 20 mg/dL (1.2 mmol/L) ${r(1)}.</p></div>
<div><h4>Untreated</h4><p>Normal at birth → over months: severe intellectual disability, hyperactivity, seizures, gait problems, psychosis, <b>mousy odour</b>, fair skin/hair, eczema-like rash ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Lifelong phenylalanine-restricted diet from the first days; Phe-free formula/amino-acid mixture; target Phe 2–6 mg/dL (120–360 µmol/L); sapropterin trial; avoid aspartame ${r(1)} ${r(2)}.</p></div>
<div><h4>Pregnancy</h4><p>Maternal PKU with high Phe → microcephaly, heart defects, intellectual disability in the baby. Start diet before conception ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section on PKU and no national newborn metabolic screening is described in the STG ${r(3)} ${LB.exp("BHUTAN NEWBORN SCREENING PROGRAMME STATUS")}. NEML 2025 does not list sapropterin or phenylalanine-free formula ${r(4)} ${LB.loc()}. Think of PKU in any child with unexplained developmental delay, seizures, fair hair and a musty smell — send plasma amino acids through the referral laboratory ${LB.exp("PLASMA AMINO ACID TESTING ROUTE")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Features"], [
["Classic PKU", "No or very low enzyme activity; untreated Phe high enough for severe brain damage " + r(2)],
["Variant PKU / non-PKU hyperphenylalaninaemia", "Some enzyme activity; lower Phe (< 8–10 mg/dL on normal diet); > 6 mg/dL needs treatment; very mild may need none " + r(1) + " " + r(2)],
["BH4 (cofactor) deficiency", "1–2% of cases; neurotransmitter deficiency — diet alone does not prevent damage " + r(1)]
])}
<p>Autosomal recessive (both parents carriers). Incidence about 1 in 10 000 births in White and East Asian populations, 1 in 25 000 in the US, and varies widely by region ${r(1)} ${r(2)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Phenylalanine hydroxylase (PAH), with tetrahydrobiopterin (BH4) as cofactor, converts dietary phenylalanine to tyrosine. When PAH is deficient, phenylalanine accumulates, some is diverted to phenylketones excreted in urine, and tyrosine becomes an essential amino acid. High phenylalanine damages the developing brain, possibly by disturbing myelination. In BH4 defects, tyrosine and tryptophan hydroxylases also fail, so dopamine and serotonin are deficient regardless of the phenylalanine level ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Treatment threshold", "Merck: > 6 mg/dL needs treatment; very mild hyperphenylalaninaemia may not " + r(1) + " " + r(2)],
["Target range", "2–6 mg/dL (120–360 µmol/L) for all children " + r(1)],
["Adults", "Lifelong diet recommended " + r(1) + "; adherence often falls " + LB.exp("ADULT PKU ADHERENCE")],
["Sapropterin", "Trial in all PAH deficiency to find responders " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Normal at birth; signs develop over months as phenylalanine builds up ${r(1)}.</li>
<li><b>Severe intellectual disability</b> (hallmark), developmental delay ${r(1)} ${r(2)}.</li>
<li>Extreme hyperactivity, behaviour problems, psychosis; gait disturbance ${r(1)}.</li>
<li><b>Seizures</b>, which become intractable if untreated ${r(1)}.</li>
<li>Musty/mousy body odour (phenylacetic acid in urine and sweat) ${r(1)}.</li>
<li>Lighter skin, hair and eyes than relatives; eczema-like rash ${r(1)} ${P("eczema", "Eczema")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["BH4 deficiency", "Raised Phe + abnormal urine/blood biopterin and neopterin; neurological signs despite diet " + r(1)],
["Other causes of developmental delay", "Normal plasma phenylalanine " + P("devdelay-child", "Developmental delay")],
["Congenital hypothyroidism", "Also on newborn screening; TSH " + LB.exp("NEWBORN SCREEN PANEL") + " " + P("thyroid-child", "Thyroid (child)")],
["Autism / ADHD", "Normal Phe " + P("adhd-autism-child", "ADHD/autism")],
["Other epilepsies", "Normal Phe " + P("epilepsy-child", "Epilepsy (child)")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Newborn screening blood test at 24–48 hours ${r(1)}.</li>
<li>Abnormal screen → <b>plasma phenylalanine</b> (with tyrosine — normal or low in PKU) ${r(1)}.</li>
<li><b>Urine (± blood, CSF) biopterin/neopterin profile at every new diagnosis</b> — BH4 defects need different treatment ${r(1)}.</li>
<li><i>PAH</i> mutation analysis to separate classic from milder forms ${r(1)} ${r(2)}.</li>
<li>Prenatal diagnosis by mutation study (CVS or amniocentesis) when familial variants are known ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Phenylalanine level helper", html: `<div class="calc" data-calc="pkuphe"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Diet (lifelong)</h4>
<ul>
<li>Start in the first days of life ${r(1)}.</li>
<li>All natural protein is about 4% phenylalanine — limit meat, eggs, dairy, nuts, tofu ${r(1)} ${r(2)}.</li>
<li>Staples: low-protein natural foods (fruit, vegetables, some cereals), phenylalanine-free protein hydrolysates or amino-acid mixtures; infants need a low-protein (Phe-free) formula ${r(1)} ${r(2)}.</li>
<li>Measured natural protein (e.g. milk) provides the phenylalanine needed for growth ${r(1)}.</li>
<li><b>Avoid aspartame</b> (diet soft drinks, low-calorie foods) ${r(2)}.</li>
<li>Tyrosine supplementation is increasingly used ${r(1)}.</li>
<li>Individual diet planned with a metabolic dietitian ${r(2)}.</li>
</ul>
<h4>Medicines</h4>
<ul>
<li><b>Sapropterin</b> (synthetic BH4) trial in all PAH deficiency to identify responders ${r(1)}.</li>
<li>BH4 deficiency: tetrahydrobiopterin 1–5 mg/kg orally three times daily, levodopa/carbidopa, 5-hydroxytryptophan; folinic acid 10–20 mg daily in DHPR deficiency ${r(1)}.</li>
</ul>
<h4>Monitoring</h4>
<ul>
<li>Frequent plasma phenylalanine; keep 2–6 mg/dL (120–360 µmol/L) ${r(1)}.</li>
<li>Growth, development, school progress, mental health ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Phenylalanine-free amino-acid formula", "Main protein source " + r(1)],
["Sapropterin", "Trial in PAH deficiency " + r(1)],
["Tetrahydrobiopterin, levodopa/carbidopa, 5-OH-tryptophan", "BH4 deficiency " + r(1)],
["Folinic acid", "10–20 mg daily in DHPR deficiency " + r(1)],
["Tyrosine", "Supplement " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Women with PKU planning pregnancy:</b> resume strict diet <b>before conception</b>; high maternal Phe causes microcephaly, low birth weight, heart defects, developmental deficit and miscarriage ${r(1)} ${r(2)} ${P("antenatal-care", "Antenatal care")}.</li>
<li><b>Late-diagnosed children:</b> treatment after 2–3 years only controls hyperactivity and seizures ${r(1)}.</li>
<li><b>Adolescents and adults:</b> mild cognitive and mental-health problems may occur even with good control ${r(1)}.</li>
<li><b>Families:</b> 25% recurrence risk for each pregnancy when both parents are carriers ${LB.exp("AR RECURRENCE COUNSELLING")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["3-year-old with delay, seizures, fair hair, musty smell; no newborn screen", "Plasma phenylalanine; diet still helps behaviour and seizures " + r(1)],
["Screen positive, Phe 14 mg/dL", "Start diet (> 6 mg/dL); biopterin profile; genetics " + r(1)],
["Good Phe control but worsening neurology", "Check for BH4 deficiency " + r(1)],
["Young woman with PKU off diet wants a baby", "Strict diet before conception; Phe monitoring " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Untreated: severe intellectual disability, intractable epilepsy, behaviour and psychiatric disorders. Treated from the first days: excellent prognosis, though mild cognitive and mental-health issues may persist ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Frequent Phe levels (more often in infancy and pregnancy) ${r(1)} ${LB.exp("PHE MONITORING FREQUENCY")}.</li>
<li>Dietitian reviews; growth; development; school; mood ${r(1)} ${r(2)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Newborn screen positive (or child with delay + seizures + musty odour)", [F.s("Plasma phenylalanine + tyrosine"), F.a, F.d("Phe > 6 mg/dL (360 µmol/L)?"), F.a, F.b([["Yes", F.s("Phe-restricted diet now · biopterin profile · PAH genetics · sapropterin trial")], ["No", F.s("Mild hyperphenylalaninaemia — monitor")]]), F.a, F.e("Target 2–6 mg/dL lifelong; diet before pregnancy")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Skipping biopterin testing", "BH4 deficiency damages the brain despite diet", "Profile at every diagnosis " + r(1)],
["Stopping diet in adolescence and becoming pregnant", "Maternal PKU syndrome", "Pre-conception counselling " + r(1)],
["Diet drinks with aspartame", "Phenylalanine load", "Teach label reading " + r(2)],
["Assuming a normal newborn exam excludes PKU", "Babies look normal at birth", "Rely on screening " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Inheritance of PKU?", "Autosomal recessive.")}
${qa("Intern/MO", "Odour in untreated PKU?", "Mousy/musty — phenylacetic acid.")}
${qa("Registrar", "Target plasma phenylalanine in children?", "2–6 mg/dL (120–360 µmol/L).")}
${qa("Registrar", "Why test biopterins at diagnosis?", "To detect BH4 deficiency, which needs neurotransmitter replacement.")}
${qa("Specialist", "Effects of maternal PKU on the fetus?", "Microcephaly, heart defects, low birth weight, intellectual disability.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Phenylketonuria (PKU). Mar 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/inherited-disorders-of-metabolism/phenylketonuria-pku" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Genetics (US National Library of Medicine). Phenylketonuria. Accessed 5 Dec 2026. <a href="https://medlineplus.gov/genetics/condition/phenylketonuria/" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — no PKU section.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck PKU", "<span class='pass'>Read</span>", "Mar 2024 — oldest source in batch"],
["MedlinePlus Genetics PKU", "<span class='pass'>Read</span>", "Forms, diet, maternal PKU"],
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "No section; no sapropterin/formula"],
["Newborn screening status in Bhutan", "<span class='warn'>Open</span>", "Marked for local review"]
])}` }
]
});
})();
