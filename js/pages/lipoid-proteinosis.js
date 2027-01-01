/* Lipoid proteinosis (Urbach-Wiethe disease) — NEW (batch N-452, 22 Dec 2026). Related: epilepsy-child, epilepsy-adult, amyloidosis, skin-cancer, genetic-counselling, ichthyosis, stiff-skin-syndrome, scleredema, intellectual-disability-adult, hearing-loss. Sources (search summaries): GeneReviews lipoid proteinosis NBK338540 (loss-of-function ECM1 variants with genetic testing providing definitive diagnosis, or characteristic histological and immunolabelling findings on skin biopsy; presentation with hoarseness in early childhood, skin and mucosal changes and neurological and psychiatric symptoms; no evidence-based treatment guidelines, with individualised treatment according to manifestations and the patient's wish for symptomatic and cosmetic improvement; chronic incurable slowly progressive benign course with normal life span unless laryngeal obstruction occurs; no gene therapy or recombinant ECM1); MedlinePlus Genetics; DermNet (pale eyelid papules; acitretin reported); Clin Exp Dermatol 2024 systematic review on management (findings not retrieved). Moniliform blepharosis as the pathognomonic sign, the two-stage skin evolution, tongue and frenulum findings, the laryngeal threat and its management, the bilateral medial temporal lobe calcification with amygdala involvement and impaired fear recognition, and the practical plan recalled, marked. Calculator: lipoidcalc. */
registerPage({
id: "lipoid-proteinosis",
title: "Lipoid proteinosis (Urbach-Wiethe disease)",
subtitle: "GeneReviews, DermNet and MedlinePlus (via search summary): loss-of-function variants in ECM1 underlie the condition and genetic testing provides a definitive diagnosis, which can also rest on characteristic histological or immunolabelling findings on skin biopsy; the disorder often presents with hoarseness in early childhood, skin and mucosal changes, and neurological and psychiatric symptoms, and pale eyelid papules are a recognised feature; neurological features are common, with basal ganglia and pineal involvement mentioned, though the retrieved material did not specifically confirm temporal lobe calcification; because of its rarity there are currently no evidence-based guidelines for treatment, and treatment should be individualised according to disease manifestations and the patient's desire for symptomatic and cosmetic improvement, with acitretin reported in a case report and a 2024 systematic review of management existing though its findings were not retrieved; it is a chronic, incurable disease that typically runs a slowly progressive and benign course, affected individuals have a normal life span unless they experience laryngeal obstruction, and gene therapy or recombinant ECM1 is not available. Recalled: the diagnostic sign that is pathognomonic and costs nothing is the row of small bead-like papules along the free margins of the eyelids, called moniliform blepharosis, which with a hoarse or weak cry from infancy makes the diagnosis before any test; the skin changes evolve in two stages, first blistering and erosions that heal with acneiform and pock-like scars on the face and limbs, then diffuse waxy yellowish infiltration and thickening with papules and plaques on the face, axillae and elbows, and thickening of the tongue with a shortened frenulum so the tongue cannot be protruded; the laryngeal infiltration is what actually threatens life, because progressive hoarseness can proceed to stridor and obstruction, so any patient with worsening voice or noisy breathing needs laryngoscopy rather than reassurance, and tracheostomy is occasionally required; the neurological feature that is famous and genuinely characteristic is bilateral calcification of the medial temporal lobes, classically bean-shaped above the sella on computed tomography, affecting the amygdala, which produces epilepsy and a remarkable and well-documented impairment of fear recognition and of the experience of fear; the practical plan is laryngoscopy and voice assessment, computed tomography of the head where there are seizures or psychiatric symptoms, epilepsy management, and cosmetic treatment such as dermabrasion or carbon dioxide laser where the patient wishes, with acitretin reported to help the skin and voice in some.",
age: "Children and adults", specs: ["derm","neuro","ent"],
keywords: ["lipoid proteinosis","urbach-wiethe disease","ecm1","hoarse cry from infancy","moniliform blepharosis eyelid beading","bilateral medial temporal lobe calcification","impaired fear recognition","laryngeal infiltration with stridor"],
related: ["epilepsy-child","epilepsy-adult","amyloidosis","skin-cancer","genetic-counselling","ichthyosis","stiff-skin-syndrome","scleredema","intellectual-disability-adult","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hoarse or weak cry from infancy with a row of small bead-like papules along the eyelid margins is lipoid proteinosis, and those two signs make the diagnosis before any test; the laryngeal infiltration is what threatens life, so worsening voice or noisy breathing needs laryngoscopy, and bilateral medial temporal lobe calcification explains the seizures and the striking loss of fear recognition.${r(1,2)}</p>
<div class="glance">
<div><h4>Voice</h4><p>Hoarse from birth.</p></div>
<div><h4>Eyelids</h4><p>Beaded.</p></div>
<div><h4>Tongue</h4><p>Thick, tethered.</p></div>
<div><h4>Brain</h4><p>Temporal calcification.</p></div>
<div><h4>Fear</h4><p>Not recognised.</p></div>
<div><h4>Danger</h4><p>Larynx.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, look at the eyelid margins of any child with a lifelong hoarse voice: the beaded papules are pathognomonic and cost nothing to find. Arrange laryngoscopy for worsening hoarseness or stridor rather than reassurance, and a head computed tomogram where there are seizures or psychiatric symptoms. Life expectancy is normal unless the larynx obstructs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive ECM1 disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of extracellular matrix protein 1 causes hyaline-like material to deposit in skin, mucosa, larynx and brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No evidence-based treatment guidelines exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hoarse or weak cry from infancy, progressing to hoarseness and sometimes stridor from laryngeal infiltration.</li><li>Moniliform blepharosis — bead-like papules along the eyelid margins; early blistering and pock-like scars, later waxy yellowish infiltration of face, axillae and elbows; thick tongue with short frenulum.</li><li>Bilateral medial temporal lobe calcification with epilepsy, psychiatric symptoms and impaired fear recognition.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Erythropoietic protoporphyria", "Photosensitivity; raised protoporphyrin"],["Amyloidosis", "Congo red positive deposits"],["Xanthomatosis", "Lipid profile abnormal"],["Epidermolysis bullosa", "Blistering without eyelid beading or hoarseness"],["Colloid milium", "Sun-exposed sites only"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECM1 sequencing; skin biopsy with characteristic histology and immunolabelling.</li><li>Laryngoscopy and voice assessment.</li><li>Computed tomography of the head for temporal lobe calcification where there are seizures or psychiatric symptoms; EEG.</li></ul>
` },

{ id: "staging", title: "Lipoid proteinosis tool", html: `
<p>Note the features present: the tool confirms the pattern and flags the airway and neurological issues.</p>
<div class="calc" data-calc="lipoidcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Individualise treatment according to manifestations and the patient's wish for symptomatic and cosmetic improvement.${r(1,2)}</li><li>Laryngoscopy for worsening hoarseness or stridor; tracheostomy occasionally required.</li><li>Antiseizure treatment for epilepsy; psychiatric support.</li><li>Dermabrasion or carbon dioxide laser for cosmetic improvement; acitretin has been reported to help skin and voice in some.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No cure; gene therapy and recombinant ECM1 are not available.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hoarse cry is usually the first sign.</li><li>Adults: epilepsy and psychiatric symptoms may dominate; life expectancy is otherwise normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Progressive hoarseness", "Laryngoscopy, not reassurance"],["Seizures with psychiatric symptoms", "Head computed tomography for temporal calcification"],["Patient distressed by facial scarring", "Discuss dermabrasion or laser"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Laryngeal obstruction, epilepsy, psychiatric illness, disfiguring scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual voice, airway, neurological and skin review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with a lifelong hoarse voice", [F.s("Examine eyelid margins; laryngoscopy; ECM1 sequencing; head computed tomography if seizures"), F.a, F.d("Beaded eyelid papules with hoarseness?"), F.b([["Yes", F.e("Lipoid proteinosis: airway surveillance, epilepsy care, cosmetic options")], ["No", F.e("Other causes of childhood hoarseness")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the eyelid margins", "Pathognomonic sign missed", "Look every time"],["Reassuring a hoarse patient", "Airway obstruction", "Arrange laryngoscopy"],["Missing the temporal calcification", "Epilepsy and behaviour unexplained", "Image when indicated"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ECM1.")}
${qa("Intern/MO", "What is moniliform blepharosis?", "Bead-like papules along the eyelid margins.")}
${qa("Specialist", "Which brain region calcifies?", "The medial temporal lobes, including the amygdala.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Lipoid proteinosis (via search summary). <a href="https://https.ncbi.nlm.nih.gov/books/NBK338540" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">DermNet. Lipoid proteinosis (via search summary). <a href="https://dermnetnz.org/dermal-infiltrative/lipoid-proteinosis.html" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and diagnosis, presentation with hoarseness and eyelid papules, absence of guidelines, course and life expectancy, acitretin report", "<span class='warn'>Search summary</span>", "GeneReviews/DermNet"],["Moniliform blepharosis as pathognomonic, two-stage skin evolution, tongue findings, laryngeal threat, temporal lobe calcification and fear recognition", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lipoidcalc"]], "qc")}
` }
]
});
