/* Sengers syndrome — NEW (batch N-454, 22 Dec 2026). Related: mitochondrial-disease, congenital-cataract, hypertrophic-cardiomyopathy, cardiomyopathy-adult, dilated-cardiomyopathy, genetic-counselling, floppy-infant, cataract, intellectual-disability-adult, short-stature. Sources (search summaries): Mol Genet Metab 2023 minireview of AGK-related disorders (biallelic AGK variants; original triad of hypertrophic cardiomyopathy, cataracts and lactic acidosis with sometimes skeletal myopathy; systematic review finding higher infant mortality and lower median age of death with homozygous nonsense variants, and no significant link between variant location within AGK domains and infant death); Orphanet J Rare Dis 10.1186/s13023-014-0119-3 and PMC4167147; Front Pediatr 2021 10.3389/fped.2021.639687 (severe neonatal form leading to infant death and a benign form with better outlook); Ital J Pediatr 2022 case report, PMC9575244 (20-year follow-up of two siblings with a benign form, described as the first longitudinal data); general encyclopedia entry (about half dying in the first year, flagged in the source as weak). Evidence limited to small series and reviews. The specificity of congenital cataract with hypertrophic cardiomyopathy and its separation between notes, the behaviour of the lactate during illness and the fluid hazard, the mildness of the myopathy with normal intellect, and the practical management principles recalled, marked. Calculator: sengerscalc. */
registerPage({
id: "sengers-syndrome",
title: "Sengers syndrome",
subtitle: "Reviews and case reports (via search summary): this is a rare recessive mitochondrial disease caused by biallelic AGK variants, the original triad being hypertrophic cardiomyopathy, cataracts and lactic acidosis, sometimes with skeletal myopathy; presentation varies widely, with the clinical manifestation showing substantial heterogeneity and both mild and severe infantile forms described, one review describing a severe neonatal form that can lead to infant death and a benign form with a better outlook; heart failure from hypertrophic cardiomyopathy is the main cause of death, and one summary says about half of patients die in the first year of life, though that figure comes from a general encyclopedia entry and the chronic-form prognosis is poorly established; in a systematic review of molecularly confirmed cases, patients with homozygous nonsense variants had higher infant mortality and a lower median age of death, while variant location within AGK domains was not significantly linked to infant death; a 20-year follow-up of two Italian siblings with a benign form is described as the first longitudinal data for the syndrome, and because the disease is rare, long-term survival into adulthood is reported but not well characterised; published evidence is limited to small case series and reviews. Recalled: the reason this syndrome deserves a chapter of its own among mitochondrial diseases is that its combination is so specific that one look settles it — a baby with CONGENITAL CATARACTS and hypertrophic cardiomyopathy has Sengers syndrome until proved otherwise, and since congenital cataract prompts an ophthalmic referral and cardiomyopathy a cardiac one, the two findings are frequently recorded in different notes and never joined; the lactate is raised at rest and rises steeply with any stress, illness or fasting, which matters because the acidosis that accompanies an intercurrent infection can be mistaken for sepsis and treated with fluids that the failing hypertrophied heart cannot take; the myopathy is usually mild, with exercise intolerance and weakness rather than the severe hypotonia of other mitochondrial cytopathies, and intellect is typically NORMAL, which is important when counselling families who assume the worst; the management principles are practical rather than curative — remove the cataracts early so vision develops, treat the cardiomyopathy as any hypertrophic cardiomyopathy with attention to the fact that it can be rapidly progressive in the infantile form, avoid fasting and provide an emergency regimen for illness, and avoid anaesthesia where possible because these children tolerate it badly; and the genotype message from the systematic review, that homozygous nonsense variants carry higher infant mortality, is the one piece of prognostic information worth having before counselling.",
age: "Newborns, children and adults", specs: ["cardio","eye","paeds"],
keywords: ["sengers syndrome","agk","congenital cataract with hypertrophic cardiomyopathy","lactic acidosis in an infant","mitochondrial cardiomyopathy","normal intellect with mitochondrial disease","emergency regimen for fasting","homozygous nonsense worse prognosis"],
related: ["mitochondrial-disease","congenital-cataract","hypertrophic-cardiomyopathy","cardiomyopathy-adult","dilated-cardiomyopathy","genetic-counselling","floppy-infant","cataract","intellectual-disability-adult","short-stature"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with CONGENITAL CATARACTS and hypertrophic cardiomyopathy has Sengers syndrome until proved otherwise — the cataract goes to the eye clinic and the heart to cardiology, so the two are recorded separately and never joined. Lactate is raised at rest and climbs with any illness, and the acidosis of an intercurrent infection is easily mistaken for sepsis and given fluids the heart cannot take.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Cataracts at birth.</p></div>
<div><h4>Heart</h4><p>Thick, failing.</p></div>
<div><h4>Blood</h4><p>Lactate up.</p></div>
<div><h4>Muscle</h4><p>Mildly weak.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Care</h4><p>Avoid fasting.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, join the two findings: any infant with congenital cataracts should have an echocardiogram, and any infant with hypertrophic cardiomyopathy should have the lenses examined. Check lactate. During illness be careful with fluid, since the hypertrophied heart tolerates volume poorly, and give an emergency regimen rather than letting the child fast. Tell families that intellect is usually normal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive mitochondrial disease from biallelic AGK variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acylglycerol kinase is part of the mitochondrial protein import machinery; its loss impairs adenine nucleotide translocator content, affecting heart, lens and muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mortality figures are weakly sourced and the chronic form's prognosis is poorly established.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Congenital or early cataracts; hypertrophic cardiomyopathy, which can be rapidly progressive in the infantile form.</li><li>Lactic acidosis at rest, rising steeply with illness, stress or fasting.</li><li>Mild skeletal myopathy with exercise intolerance; intellect typically normal; both severe infantile and benign forms occur.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other mitochondrial cardiomyopathies", "No cataracts; different gene"],["Barth syndrome", "X-linked, neutropenia, 3-methylglutaconic aciduria"],["Pompe disease", "Acid alpha-glucosidase deficiency; marked hypotonia"],["Galactosaemia", "Cataracts with liver disease and sepsis"],["Noonan syndrome", "Facies, short stature, pulmonary stenosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography for hypertrophic cardiomyopathy; electrocardiography.</li><li>Lactate at rest and during illness, blood gas, creatine kinase; ophthalmic examination for cataracts.</li><li>AGK sequencing; muscle biopsy where the diagnosis is unclear.</li></ul>
` },

{ id: "staging", title: "Sengers syndrome tool", html: `
<p>Enter lactate, age and wall thickness and note findings: the tool confirms the pattern and guides illness planning.</p>
<div class="calc" data-calc="sengerscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early cataract surgery so vision can develop.${r(1,2)}</li><li>Treat the cardiomyopathy as any hypertrophic cardiomyopathy, watching for rapid progression in infancy; be cautious with intravenous fluid.</li><li>Avoid fasting; provide a written emergency regimen for intercurrent illness.</li><li>Avoid anaesthesia where possible, as it is poorly tolerated; offer genetic counselling, noting that homozygous nonsense variants carry higher infant mortality.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No treatment corrects the defect; ${dr("propranolol")} and standard heart failure care are used as indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: the severe form progresses quickly and mortality is highest in the first year.</li><li>Older children and adults: benign forms with 20-year follow-up have been reported.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acidosis during infection", "May be the disease, not sepsis — limit fluid and check lactate"],["Cataracts referred alone", "Echocardiogram as well"],["Anaesthetic needed", "Plan carefully; it is poorly tolerated"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure and death in infancy, visual deprivation from untreated cataracts, metabolic decompensation during illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular echocardiography, lactate and growth review; annual ophthalmic assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with congenital cataracts", [F.s("Echocardiogram; lactate and blood gas; creatine kinase; AGK sequencing"), F.a, F.d("Hypertrophic cardiomyopathy with raised lactate?"), F.b([["Yes", F.e("Sengers syndrome: cataract surgery, cardiac care, emergency regimen, counselling")], ["No", F.e("Galactosaemia or another cause of congenital cataract")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Separating eye and heart findings", "Diagnosis never made", "Echo every congenital cataract"],["Fluid loading for presumed sepsis", "The hypertrophied heart fails", "Check lactate; limit fluid"],["Assuming intellectual disability", "Families misinformed", "Intellect is usually normal"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Hypertrophic cardiomyopathy, cataracts and lactic acidosis.")}
${qa("Intern/MO", "Which gene?", "AGK.")}
${qa("Specialist", "Which genotype carries higher infant mortality?", "Homozygous nonsense variants.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sengers syndrome and AGK-related disorders: minireview (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9575244" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Sengers syndrome clinical report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4167147" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene and triad, phenotypic spectrum, cause of death, genotype-mortality association, weakness of the mortality figure and of long-term data", "<span class='warn'>Search summary</span>", "2023 minireview"],["Specificity of cataract with cardiomyopathy and its separation between notes, lactate behaviour and fluid hazard, mild myopathy with normal intellect, management principles", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sengerscalc"]], "qc")}
` }
]
});
