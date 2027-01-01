/* Vanishing white matter disease — NEW (batch N-433, 22 Dec 2026). Related: metachromatic-leukodystrophy, alexander-disease, canavan-disease, krabbe-disease, hereditary-ataxias, spasticity-management, epilepsy-child, devdelay-child, cerebral-palsy, genetic-counselling. Sources (search summaries): GeneReviews Childhood ataxia with central nervous system hypomyelination / vanishing white matter NBK1258 (PubMed 20301435 — clinical features, stress-provoked onset, uneven progression, irreversible MRI change, EIF2B1–5 with ~65% in EIF2B5, physical therapy and antiseizure treatment, prenatal diagnosis); Lancet Neurol 2006 review PubMed 16632312; J Neuropathol Exp Neurol 2010 review PubMed 20838246; MedlinePlus Genetics; expert consortium opinion PMC8811717. Autosomal recessive inheritance, the 2–6 year classic onset and the stepwise deterioration after fever or minor head trauma, adult and ovarioleukodystrophy variants, the characteristic FLAIR appearance, and the preventive management list recalled, marked. Calculator: vwmcalc. */
registerPage({
id: "vanishing-white-matter",
title: "Vanishing white matter disease",
subtitle: "GeneReviews and reviews (via search summary): childhood ataxia with central nervous system hypomyelination / vanishing white matter is characterised by ataxia, spasticity and variable optic atrophy, with cognition relatively spared and mild epilepsy common; a stress-provoked episode often marks disease onset, progression is uneven with periods of relative stability interrupted by episodes of rapid decline, and the white matter changes on MRI worsen over time and never reverse; it is caused by mutations in any of the five genes encoding the five subunits of eukaryotic translation initiation factor 2B (EIF2B1 to EIF2B5), about 65% of them in EIF2B5; the mutations reduce eIF2B activity and weaken its ability to couple protein synthesis to cellular demands in basal conditions and during stress, and white matter cells are thought to respond abnormally to stress, though the selective glial vulnerability remains poorly understood; listed management is physical therapy and rehabilitation for motor dysfunction (mainly spasticity and ataxia) and antiseizure medication for seizures, with prenatal diagnosis possible when a relative's pathogenic variants are known; the search found no specific guidance on stress avoidance or disease-modifying treatment. Recalled: inheritance is autosomal recessive; the classic form begins between 2 and 6 years in a child who was developing normally, and the defining clinical feature is that illness, fever, minor head trauma or acute fright triggers an abrupt deterioration — a child who was walking becomes unable to sit, sometimes with lethargy or coma, then recovers partially but never back to baseline; this stepwise pattern separates it from most leukodystrophies; milder adult-onset forms present with progressive spasticity, ataxia and sometimes psychiatric symptoms or dementia, and in women there is an ovarioleukodystrophy variant with primary or secondary ovarian failure; infantile and antenatal-onset forms are severe and rapidly fatal; MRI is highly characteristic — diffuse white matter abnormality that progressively takes on the signal of cerebrospinal fluid on all sequences, with a rarefied or cystic appearance and relative sparing of the U-fibres early, best seen on FLAIR where the affected white matter becomes dark; practical management is therefore largely preventive — aggressive treatment of fever with antipyretics, prompt treatment of infections, avoidance of contact sports and head injury, helmets for cyclists, stress-dose care around surgery, vaccination to prevent febrile illness, plus physiotherapy, spasticity treatment, antiseizure medicines, feeding support and school planning; families need clear written advice about what to do during a febrile illness.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["vanishing white matter","cach syndrome","eif2b","deterioration after fever or head bump","leukodystrophy stepwise decline","white matter like csf on mri","ovarioleukodystrophy","childhood ataxia hypomyelination"],
related: ["metachromatic-leukodystrophy","alexander-disease","canavan-disease","krabbe-disease","hereditary-ataxias","spasticity-management","epilepsy-child","devdelay-child","cerebral-palsy","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child of two to six who was developing normally and then, after a fever or a minor bump to the head, abruptly loses the ability to walk, recovers partly but never fully, and does the same again at the next illness, has vanishing white matter disease; MRI shows white matter that progressively takes on the signal of cerebrospinal fluid, EIF2B gene testing confirms it, and since each episode costs function permanently, the practical work is preventing fever, infection and head injury.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Fever, head bump.</p></div>
<div><h4>Pattern</h4><p>Stepwise loss.</p></div>
<div><h4>Mind</h4><p>Relatively spared.</p></div>
<div><h4>MRI</h4><p>White matter like CSF.</p></div>
<div><h4>Genes</h4><p>EIF2B1–5.</p></div>
<div><h4>Work</h4><p>Prevent triggers.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, give each family a written fever plan: ${dr("paracetamol")} early and regularly for any fever, prompt review for infection, and no contact sports or unhelmeted cycling. Keeping a child's temperature down during a simple viral illness is the most effective thing that can be done for this disease here ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; one of the commoner childhood leukodystrophies; autosomal recessive ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced eIF2B activity impairs the cell's ability to match protein synthesis to stress, and white matter glia are selectively vulnerable, so episodes of physiological stress cause loss of myelin that does not recover.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Why glia are selectively vulnerable; evidence for stress avoidance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Ataxia and spasticity with relatively preserved cognition; mild epilepsy.</li><li>Abrupt deterioration after fever, infection, head trauma or fright.</li><li>Adult forms with spasticity, dementia or ovarian failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Metachromatic leukodystrophy", "Low arylsulfatase A, no stress triggers"],["Acute disseminated encephalomyelitis", "Monophasic, enhancing lesions, improves"],["Mitochondrial disease", "Lactate, multisystem involvement"],["Alexander disease", "Frontal predominance, macrocephaly, GFAP"],["Hypoglycaemic or hypoxic injury", "Event history, different distribution"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with FLAIR (white matter assuming CSF signal).</li><li>EIF2B1–EIF2B5 sequencing.</li><li>In girls and women: gonadotrophins and ovarian assessment.</li></ul>
` },

{ id: "staging", title: "Vanishing white matter tool", html: `
<p>Enter age and number of episodes: the tool sets out trigger prevention and supportive care.</p>
<div class="calc" data-calc="vwmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat fever early and vigorously; prompt treatment of infection.${r(1,2)}</li><li>Avoid contact sports; helmets; head injury precautions.</li><li>Physiotherapy, spasticity treatment, antiseizure medicines.</li><li>Feeding support, school planning and a written illness plan for the family.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; care is preventive and supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infantile and antenatal onset: severe and rapidly progressive.</li><li>Women: ovarian failure may need hormone replacement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Febrile illness at home", "Antipyretics, fluids, early medical review"],["Minor head injury", "Observe closely — deterioration may follow"],["Planned surgery", "Minimise fasting and stress; plan with the team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stepwise loss of motor function, epilepsy, ovarian failure, early death in severe forms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly neurology and rehabilitation review; sooner after any episode.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child deteriorates after fever or head bump", [F.s("MRI with FLAIR; look for white matter with CSF signal"), F.a, F.d("Characteristic white matter rarefaction?"), F.b([["Yes", F.e("Vanishing white matter: EIF2B testing, trigger avoidance plan")], ["No", F.e("Consider ADEM, metabolic or mitochondrial causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling an episode encephalitis each time", "Diagnosis delayed", "The pattern of repeated stress-triggered loss is the clue"],["Allowing contact sports", "Avoidable permanent loss", "Clear written advice"],["Waiting to treat fever", "Deterioration", "Antipyretics at the first sign"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical trigger?", "Fever or minor head trauma.")}
${qa("Intern/MO", "Which genes?", "EIF2B1 to EIF2B5.")}
${qa("Specialist", "MRI hallmark?", "White matter taking on the signal of cerebrospinal fluid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Childhood ataxia with CNS hypomyelination / vanishing white matter (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1258/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Leukoencephalopathy with vanishing white matter: a review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20838246/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, stress-provoked course, EIF2B genetics, listed management", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Age of onset, episode pattern, MRI appearance, preventive measures", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vwmcalc"]], "qc")}
` }
]
});
