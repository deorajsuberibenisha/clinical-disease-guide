/* Sparganosis — NEW (batch N-425, 22 Dec 2026). Related: gnathostomiasis, neurocysticercosis, soil-transmitted-helminths-adult, eosinophilia-approach, brain-tumour-adult, first-seizure-adult, lumps-lipoma-cyst, wash-hygiene, orbital-cellulitis, viral-encephalitis. Sources (search summaries): Cerebral sparganosis clinical manifestations, treatment, outcome (PubMed 8929496 — complete removal favourable, praziquantel no killing effect); PLoS NTD 2018 multicentre cohort (PMC6211769 / DOAJ — praziquantel 50 mg/kg/day × 10 days monthly vs surgery); MSD/Merck Manual sparganosis (surgery primary); PMC8990059, PMC5277502, PMC9219546 (Spirometra species, case numbers, proliferative form); PMC8994396 (surgery with neuronavigation); Wikipedia summary citing Zunt. Copepod and poultice routes, clinical patterns, ocular and cerebral features, eosinophilia, serology, MRI signs, prevention, differential recalled, marked. Calculator: sparcalc. */
registerPage({
id: "sparganosis",
title: "Sparganosis",
subtitle: "Reviews and series (via search summary): infection follows eating raw infected snake, frog or pig; larvae migrate through tissue, typically forming a painful subcutaneous nodule; brain migration gives cerebral sparganosis; Merck — surgery the primary treatment, for symptomatic space-occupying lesions; 1996 J Neurosurg cerebral series — complete removal of lesion/worm/granuloma gave favourable course, praziquantel seemed to have no killing effect on live worms; 2018 PLoS NTD multicentre retrospective cohort (42 surgical vs 54 praziquantel 50 mg/kg/day for 10 days repeated monthly) — efficacy similar to surgical removal, but small and non-randomised; other reviews — anthelmintics generally ineffective, surgery with neuronavigation preferred for brain disease; > 60 Spirometra species, > 2,000 cases reported; proliferative sparganosis (S. proliferum) multi-site. Recalled: other routes — drinking water with infected copepods (cyclops), and traditional poultices of raw frog/snake flesh on wounds or eyes (East and Southeast Asia); migrating painful or painless subcutaneous lump that changes position over weeks-months, often trunk/abdominal wall/limb; ocular — periorbital swelling, proptosis, conjunctival mass, blindness; cerebral — seizures, hemiparesis, headache; eosinophilia variable; serology (ELISA) supportive, imaging — MRI \"tunnel sign\", serpiginous enhancement, migrating lesions on serial scans; definitive diagnosis by removing the worm; prevention — do not eat raw/undercooked frog, snake or wild pig, avoid raw flesh poultices, filter/boil drinking water; differential — gnathostomiasis, cysticercosis, tuberculoma, toxocariasis, soft-tissue tumour.",
age: "Any age (endemic Asia)", specs: ["id","nsurg","derm"],
keywords: ["sparganosis","spirometra","migrating lump under skin","raw frog poultice","cerebral sparganosis","tunnel sign mri worm","plerocercoid larva infection","eye swelling frog flesh"],
related: ["gnathostomiasis","neurocysticercosis","soil-transmitted-helminths-adult","eosinophilia-approach","brain-tumour-adult","first-seizure-adult","lumps-lipoma-cyst","wash-hygiene","orbital-cellulitis","viral-encephalitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A slowly migrating lump under the skin — or seizures and a serpiginous, changing brain lesion — in someone who has eaten raw frog, snake or wild pig, drunk untreated water, or applied a raw-flesh poultice, suggests sparganosis (Spirometra larvae); MRI shows a tunnel-like track that moves between scans, serology supports it, and removing the worm is both diagnostic and curative — long-course high-dose praziquantel is an alternative for brain disease where surgery is difficult.${r(1,2)}</p>
<div class="glance">
<div><h4>Source</h4><p>Raw frog/snake.</p></div>
<div><h4>Lump</h4><p>Migrates.</p></div>
<div><h4>Brain</h4><p>Seizures.</p></div>
<div><h4>MRI</h4><p>Tunnel sign.</p></div>
<div><h4>Cure</h4><p>Remove worm.</p></div>
<div><h4>Drug</h4><p>Praziquantel (high dose).</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask about eating raw or undercooked frog, snake or wild pig and about traditional raw-flesh poultices; migrating lumps or unexplained brain lesions with eosinophilia need imaging and surgical/ID review at JDWNRH; advise boiling drinking water ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; concentrated in East and Southeast Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Humans are accidental second intermediate hosts: plerocercoid (sparganum) larvae from copepods or paratenic hosts migrate through subcutaneous tissue, muscle, eye or brain, causing inflammation and granuloma without maturing.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Praziquantel efficacy in cerebral disease (no killing effect vs cohort equivalence).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Migratory subcutaneous nodule (trunk, limb), itching, pain.</li><li>Ocular: periorbital swelling, proptosis.</li><li>Cerebral: seizures, hemiparesis, headache.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gnathostomiasis", "Migratory swellings, raw fish, high eosinophils"],["Neurocysticercosis", "Cystic lesions with scolex, pork tapeworm"],["Tuberculoma", "TB exposure, other sites"],["Toxocariasis", "Children, visceral larva migrans, serology"],["Soft-tissue tumour", "Fixed mass, imaging"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI/CT (serpiginous enhancement, migrating lesions).</li><li>Eosinophil count; ELISA serology (blood/CSF).</li><li>Excision biopsy — identify worm.</li></ul>
` },

{ id: "staging", title: "Sparganosis tool", html: `
<p>Enter eosinophil count: the tool suggests work-up and treatment.</p>
<div class="calc" data-calc="sparcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical removal of the worm (definitive).${r(1,2)}</li><li>Cerebral, not resectable: high-dose praziquantel courses (specialist).</li><li>${dr("prednisolone")}/antiepileptics as needed for cerebral disease.</li><li>Health education; safe water and food.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Albendazole has limited effect.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Ocular disease: ophthalmic surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Deep brain lesion", "Praziquantel course, neurosurgical opinion"],["Lesion disappears then reappears elsewhere", "Typical migration — repeat imaging"],["Proliferative sparganosis", "Multi-site, poor prognosis — specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, epilepsy, neurological deficit, secondary infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging after treatment; watch for new lesions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Migrating lump or brain lesion + exposure", [F.s("Eosinophils, MRI, serology"), F.a, F.d("Accessible lesion?"), F.b([["Yes", F.e("Surgical removal — diagnostic and curative")], ["No", F.e("High-dose praziquantel course")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about raw frog/snake or poultices", "Missed diagnosis", "Exposure history"],["Relying on albendazole", "Ineffective", "Surgery or high-dose praziquantel"],["Single scan", "Migration missed", "Serial imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Parasite genus?", "Spirometra.")}
${qa("Intern/MO", "Main treatment?", "Surgical removal of the worm.")}
${qa("Specialist", "Drug option in cerebral disease?", "High-dose praziquantel courses.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cerebral sparganosis: manifestations, treatment and outcome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/8929496/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Praziquantel vs surgery for cerebral sparganosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6211769/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Transmission, surgery, praziquantel evidence", "<span class='warn'>Search summary</span>", "Series/cohort/Merck"],["Clinical patterns, imaging signs, prevention", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sparcalc"]], "qc")}
` }
]
});
