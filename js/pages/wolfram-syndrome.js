/* Wolfram syndrome (DIDMOAD, WFS1 spectrum) — NEW (batch N-308, 22 Dec 2026). Related: monogenic-diabetes-mody, diabetes-insipidus, hearing-loss, neurogenic-bladder, low-vision, leber-hereditary-optic-neuropathy, type-1-diabetes-adult, genetic-counselling, psychosis-adult, dm-child. Sources (search summaries): GeneReviews WFS1 spectrum disorder (NBK4144 — classic biallelic vs nonclassic heterozygous); Urano F (Curr Diab Rep 2016, PMC4705145); Delvecchio M review (PMC8124476 — optic atrophy after diabetes < 16 triggers suspicion; differentials; Sanger WFS1 confirms); La Valle urinary review (PMC8624443 — urinary 60–90%); Italian SID/SIEDP expert consensus (J Endocrinol Invest 2024). Ages of onset, management details recalled, marked. Calculator: wolframcalc. */
registerPage({
id: "wolfram-syndrome",
title: "Wolfram syndrome (DIDMOAD, WFS1 spectrum)",
subtitle: "A rare autosomal recessive neurodegenerative disorder from biallelic WFS1 variants (rarely CISD2). Heterozygous or dominant WFS1 variants cause milder \"nonclassic\" disease (e.g. low-frequency hearing loss) (via search summary). Features, roughly in order (recalled; DIDMOAD): Non-autoimmune insulin-dependent diabetes (around age 6); Optic atrophy (around age 11); Diabetes insipidus; Sensorineural deafness; Urinary tract problems (neurogenic bladder, hydronephrosis) in 60–90% (via search summary); Later: ataxia, brainstem dysfunction (central apnoea, dysphagia) and psychiatric illness; Suspect it in anyone with diabetes before age 16 followed by optic atrophy (via search summary). Confirm by WFS1 sequencing. Differentials: mitochondrial disease, dominant optic atrophy, Friedreich ataxia, Bardet–Biedl and Alström syndromes. Management (no disease-modifying therapy; via search summary; Italian SID/SIEDP consensus 2024): multidisciplinary care. Recalled: Insulin; desmopressin for DI; Hearing aids or cochlear implants; low-vision support; Urology: clean intermittent catheterisation, renal ultrasound; Swallow and sleep studies; psychiatric support; genetic counselling; Prognosis is poor; many die prematurely from neurological complications (via search summary).",
age: "Children and young adults", specs: ["endo","paeds","neuro"],
keywords: ["Wolfram syndrome","DIDMOAD","WFS1 gene","diabetes optic atrophy child","diabetes insipidus deafness diabetes","non-autoimmune type 1 diabetes child","neurogenic bladder diabetes child","optic atrophy after diabetes under 16","brainstem atrophy central apnoea","monogenic diabetes syndrome","CISD2 Wolfram 2","neurodegeneration endocrine"],
related: ["monogenic-diabetes-mody","diabetes-insipidus","hearing-loss","neurogenic-bladder","low-vision","leber-hereditary-optic-neuropathy","type-1-diabetes-adult","genetic-counselling","psychosis-adult","dm-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with non-autoimmune insulin-requiring diabetes who later develops optic atrophy (falling vision, pale discs) has Wolfram syndrome until proven otherwise — confirm with WFS1 testing, then screen for diabetes insipidus, hearing loss, bladder dysfunction and brainstem problems, and coordinate lifelong multidisciplinary care; there is no disease-modifying therapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>WFS1 (AR).</p></div>
<div><h4>First</h4><p>Diabetes ~6 y.</p></div>
<div><h4>Then</h4><p>Optic atrophy.</p></div>
<div><h4>Also</h4><p>DI, deafness.</p></div>
<div><h4>Bladder</h4><p>60–90%.</p></div>
<div><h4>Outlook</h4><p>Neurodegenerative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with type 1 diabetes and negative antibodies who develop poor vision should be examined for optic atrophy at JDWNRH; genetic testing requires referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 160,000–770,000 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Wolframin deficiency → ER stress → beta-cell and neuronal death.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening schedules.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As listed; often antibody-negative diabetes with lower insulin needs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Type 1 diabetes, mitochondrial diabetes (MIDD), LHON, Alström.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>WFS1 genetics, ophthalmology/OCT, audiometry, water deprivation test, renal US, urodynamics, MRI brain.</li></ul>
` },

{ id: "staging", title: "Wolfram tool", html: `
<p>Tick features: the tool rates suspicion.</p>
<div class="calc" data-calc="wolframcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic multidisciplinary care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Insulin; ${dr("desmopressin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Nonclassic heterozygous: hearing loss, milder.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["T1D child, antibody-negative, vision falling", "Fundoscopy — optic atrophy?"],["Polyuria with good glucose control", "DI testing"],["Recurrent UTI + hydronephrosis", "Neurogenic bladder — CIC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, deafness, renal failure, respiratory failure, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual multisystem review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Early diabetes + optic atrophy", [F.s("WFS1 testing"), F.a, F.d("Biallelic WFS1?"), F.b([["Yes", F.e("Wolfram — screen DI, hearing, bladder")], ["No", F.e("Mitochondrial/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing vision loss to retinopathy", "Missed diagnosis", "Look at disc"],["Ignoring polyuria", "Missed DI", "Test"],["No bladder assessment", "Renal damage", "Renal US"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acronym?", "DIDMOAD.")}
${qa("Intern/MO", "Gene?", "WFS1.")}
${qa("Specialist", "Common urological issue?", "Neurogenic bladder.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. WFS1 spectrum disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK4144/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Urano F. Wolfram syndrome (2016) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4705145/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Delvecchio M. Wolfram review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8124476/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, suspicion, urinary, prognosis", "<span class='warn'>Search summary</span>", "Reviews"],["Onset ages, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wolframcalc"]], "qc")}
` }
]
});
