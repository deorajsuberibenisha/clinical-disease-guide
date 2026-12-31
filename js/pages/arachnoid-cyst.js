/* Arachnoid cyst — NEW (batch N-383, 22 Dec 2026). Related: headache-adult, headache-child, hydrocephalus-child, first-seizure-adult, ct-head-interpretation, colloid-cyst, brain-tumours-child, sports-concussion, headinjury-child, neurocysticercosis. Sources (search summaries): Arachnoid cyst reviews (PMC7495786, PMC5991924, PMC8720472, StatPearls — incidental majority, Galassi types, surgery rates, endoscopic vs microsurgical vs shunt); 2025 case series (PMC12496513 — complications SDH, intracystic haemorrhage); Springer intracranial congenital arachnoid cysts chapter. Prevalence, sites, suprasellar features, surgical indications, DWI differential, sport advice recalled, marked. Calculator: accalc. */
registerPage({
id: "arachnoid-cyst",
title: "Arachnoid cyst",
subtitle: "Reviews (via search summary): most are incidental and asymptomatic and need no surgery (only about 6.8% of large cysts needed surgery in one series); management by symptoms, size and site, conservative for most; Galassi classification of middle fossa cysts — type I small anterior temporal (usually asymptomatic), II along Sylvian fissure displacing temporal lobe, III large filling the fossa with mass effect; surgical options — endoscopic fenestration (often preferred), microsurgical fenestration, cystoperitoneal shunt; complications — subdural haematoma/hygroma and intracystic haemorrhage, including after minor trauma. Recalled: CSF-filled sacs within arachnoid, about 1–2% on MRI, middle fossa commonest, male predominance; also suprasellar (hydrocephalus, endocrine, bobble-head doll), posterior fossa, spinal; symptoms attributed often coincidental — headache common and nonspecific; surgery indications — raised ICP, hydrocephalus, focal deficits, enlarging cyst in child, macrocephaly, subdural haemorrhage, clearly related seizures; differentials — epidermoid (restricted diffusion on DWI), neuroglial cyst, porencephaly; contact sport advice individual (small absolute risk); repeat MRI in children if large;",
age: "Children and adults", specs: ["nsurg","neuro","paeds"],
keywords: ["arachnoid cyst","intracranial cyst","middle fossa cyst","Galassi","temporal arachnoid cyst","suprasellar cyst","incidental brain cyst","cyst fenestration","arachnoid cyst subdural","CSF cyst brain"],
related: ["headache-adult","headache-child","hydrocephalus-child","first-seizure-adult","ct-head-interpretation","colloid-cyst","brain-tumours-child","sports-concussion","headinjury-child","neurocysticercosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An arachnoid cyst is a fluid-filled pocket of the brain's lining, found in about 1–2% of brain scans — usually by chance and usually harmless; headache alone is rarely caused by it, so most need only reassurance, while large cysts with raised pressure, hydrocephalus, an enlarging head in a child, focal deficits or bleeding into or around the cyst need neurosurgical drainage (usually endoscopic fenestration).${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>1–2% of MRIs.</p></div>
<div><h4>Site</h4><p>Middle fossa.</p></div>
<div><h4>Most</h4><p>Leave alone.</p></div>
<div><h4>Surgery</h4><p>Pressure, deficits.</p></div>
<div><h4>Method</h4><p>Fenestration.</p></div>
<div><h4>Risk</h4><p>Subdural bleed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, arachnoid cysts are increasingly found on CT/MRI done for headache or injury; reassure patients with small incidental cysts, avoid unnecessary referral, and refer to neurosurgery at JDWNRH only for red-flag features ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rarely enlarge in adults; more dynamic in young children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Developmental splitting of the arachnoid with fluid secretion or one-way valve mechanisms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether symptoms such as headache or seizures are caused by the cyst.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often none.</li><li>Headache, macrocephaly, skull bulging, seizures, developmental delay.</li><li>Suprasellar: hydrocephalus, visual and endocrine problems.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Epidermoid, porencephalic cyst, neuroglial cyst, cystic tumour, neurocysticercosis, chronic subdural hygroma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with DWI (epidermoid restricts) and FLAIR.</li><li>Ophthalmoscopy for papilloedema; visual fields/endocrine if suprasellar.</li></ul>
` },

{ id: "staging", title: "Cyst tool", html: `
<p>Enter features: the tool advises observation or referral.</p>
<div class="calc" data-calc="accalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Incidental: reassurance; no routine follow-up in adults.${r(1,2)}</li><li>Children with large cysts: repeat MRI.</li><li>Surgery: endoscopic or microsurgical fenestration, shunt if failed.</li><li>Subdural haematoma: evacuate ± treat cyst.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Symptomatic analgesia; antiseizure drugs if seizures (${dr("levetiracetam")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: macrocephaly, developmental monitoring.</li><li>Athletes: individual advice; small absolute risk of haemorrhage.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache, small temporal cyst", "Reassure; treat headache type"],["Child with growing head and large cyst", "Neurosurgery"],["Headache after minor fall, known cyst", "CT for subdural"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Subdural haematoma/hygroma, intracystic haemorrhage, hydrocephalus.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None for small adult cysts; children with large cysts — interval MRI.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Arachnoid cyst on scan", [F.s("Red flags?"), F.a, F.d("Raised ICP, deficit, growth, bleed?"), F.b([["Yes", F.e("Neurosurgery")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming cyst for migraine", "Unneeded surgery", "Treat headache"],["Missing epidermoid", "Wrong diagnosis", "DWI"],["Ignoring new headache after trauma", "Missed SDH", "CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Middle cranial fossa.")}
${qa("Intern/MO", "Incidental cyst management?", "Reassurance.")}
${qa("Specialist", "MRI sequence to exclude epidermoid?", "DWI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Arachnoid cysts review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7495786/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Arachnoid cyst case series 2025 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12496513/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Galassi, surgery rates, options", "<span class='warn'>Search summary</span>", "Reviews"],["Indications, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "accalc"]], "qc")}
` }
]
});
