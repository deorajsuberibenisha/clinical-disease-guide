/* Fibrous dysplasia and McCune–Albright syndrome — NEW (batch N-171, 22 Dec 2026). Related: neurocutaneous-syndromes, paget-disease-bone, puberty-disorders, acromegaly, thyroid-adult, rickets-child, osteoporosis-adult, bone-tumours. Sources (search summaries): Javaid MK, et al. Best practice management guidelines for fibrous dysplasia/McCune-Albright syndrome: FD/MAS international consortium consensus. Orphanet J Rare Dis 2019 (&gt; 70% agreement; little high-quality evidence). GeneReviews FD/MAS (NBK274564): FGF23-mediated phosphate wasting. Endotext FD chapter: control hypophosphataemia to prevent fracture/deformity/pain; bisphosphonates may help pain but not lesion progression; control GH excess to prevent craniofacial expansion; evaluate all for extraskeletal MAS; no disease-modifying therapy. 2025 update (PMC12177257): multimodal pain management incl. denosumab investigational. Ground-glass radiology, shepherd's crook, sarcomatous transformation rare, optic nerve monitoring recalled, marked. Calculator: fdcheck. */
registerPage({
id: "fibrous-dysplasia",
title: "Fibrous dysplasia and McCune–Albright syndrome",
subtitle: "Fibrous dysplasia is a mosaic GNAS disorder in which normal bone is replaced by fibro-osseous tissue. It can affect one bone or many, causing pain, deformity and fractures, and the skull and face are often involved. McCune–Albright syndrome adds café-au-lait patches and endocrine overactivity: precocious puberty, hyperthyroidism, growth hormone excess and FGF23-mediated phosphate wasting. Screen every patient for extraskeletal features and treat phosphate wasting and growth hormone excess. Bisphosphonates can ease bone pain.",
age: "Children and adults", specs: ["ortho","endo","paeds"],
keywords: ["fibrous dysplasia","McCune-Albright syndrome","MAS","polyostotic fibrous dysplasia","monostotic fibrous dysplasia","GNAS mosaic","craniofacial fibrous dysplasia","shepherd's crook","cafe au lait coast of Maine","FGF23 phosphate wasting","precocious puberty girls"],
related: ["neurocutaneous-syndromes","paget-disease-bone","puberty-disorders","acromegaly","thyroid-adult","rickets-child","osteoporosis-adult","bone-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Consensus guidelines from the FD/MAS consortium;${r(1)} evaluate all for extraskeletal MAS;${r(3)} treat phosphate wasting and GH excess;${r(3)} bisphosphonates for pain, not progression.${r(3)}</p>
<div class="glance">
<div><h4>Bone</h4><p>Ground-glass lesions.</p></div>
<div><h4>Skin</h4><p>Jagged café-au-lait.</p></div>
<div><h4>Puberty</h4><p>Precocious (girls).</p></div>
<div><h4>Phosphate</h4><p>FGF23 wasting.</p></div>
<div><h4>GH</h4><p>Craniofacial risk.</p></div>
<div><h4>Pain</h4><p>Bisphosphonate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>X-ray and CT at JDWNRH can suggest FD; biopsy and endocrine work-up there, with complex craniofacial cases referred abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Post-zygotic activating GNAS mutation; not inherited ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Bone pain, deformity (shepherd's crook femur), fractures, limb-length discrepancy.</li><li>Craniofacial asymmetry, proptosis, hearing/vision change.</li><li>MAS: café-au-lait with jagged ("coast of Maine") borders; peripheral precocious puberty; hyperthyroidism; GH excess; Cushing (neonatal); phosphate wasting.${r(2)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence is limited; recommendations are consensus-based.${r(1)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
<p>Radiology (ground-glass, expansile lesion), bone scan for extent, biopsy/GNAS testing if atypical ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Paget disease, simple bone cyst, non-ossifying fibroma, osteofibrous dysplasia, NF1, hyperparathyroidism (brown tumour).</p>
` },

{ id: "invest", title: "Evaluation", html: `
<ul><li>Bone scan or whole-body imaging for extent.</li><li>Phosphate, ALP, PTH, vitamin D, TSH/FT4, GH/IGF-1, LH/FSH/oestradiol or testosterone, testicular ultrasound in boys.${r(1,3)}</li><li>Ophthalmology and audiology for craniofacial disease.</li></ul>
` },

{ id: "staging", title: "FD/MAS checker", html: `
<p>Tick findings: the tool suggests evaluation and treatment.</p>
<div class="calc" data-calc="fdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pain: analgesia, physiotherapy, bisphosphonates.${r(3,4)}</li><li>Hypophosphataemia: phosphate and calcitriol.${r(3)}</li><li>GH excess: somatostatin analogues/pegvisomant; avoid prophylactic optic decompression.</li><li>Precocious puberty: aromatase inhibitors (girls); hyperthyroidism: thyroidectomy/radioiodine.</li><li>Orthopaedics: fixation for fractures/deformity (intramedullary devices).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("alendronate")} or IV bisphosphonate (specialist); ${dr("calcitriol")} with phosphate; ${dr("ibuprofen")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth monitoring, puberty.</li><li>Pregnancy: lesions may enlarge.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Girl 4 y, vaginal bleeding, café-au-lait", "MAS — endocrine evaluation, bone scan"],["Rapidly growing painful lesion in adult", "Exclude sarcomatous change — biopsy"],["Craniofacial FD, normal vision", "Monitor; treat GH excess; no prophylactic surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, deformity, vision/hearing loss, malignant transformation (&lt; 1%).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Periodic endocrine labs, imaging of symptomatic lesions, ophthalmology for skull base disease.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fibrous dysplasia suspected", [F.s("Imaging + extent (bone scan)"), F.a, F.d("Café-au-lait or endocrine features?"), F.b([["Yes", F.e("MAS — full endocrine screen and treatment")], ["No", F.e("FD — pain, fracture care; check phosphate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing phosphate wasting", "Fractures, deformity", "Check phosphate"],["Untreated GH excess", "Craniofacial expansion", "Screen IGF-1"],["Prophylactic optic nerve surgery", "Vision loss risk", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene involved?", "GNAS (post-zygotic activating).")}
${qa("Intern/MO", "MAS triad?", "Fibrous dysplasia, café-au-lait, endocrine hyperfunction.")}
${qa("Specialist", "Bisphosphonates help?", "Pain, not lesion progression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Javaid MK, et al. Best practice management guidelines for FD/MAS. Orphanet J Rare Dis 2019 (via search summary). <a href="https://link.springer.com/article/10.1186/s13023-019-1102-9" target="_blank" rel="noopener">OJRD</a></li>
<li id="ref-2">GeneReviews. Fibrous dysplasia / McCune–Albright syndrome (NBK274564) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK274564/" target="_blank" rel="noopener">GeneReviews</a></li>
<li id="ref-3">Endotext. Fibrous dysplasia (PubMed 26561700) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26561700/" target="_blank" rel="noopener">Endotext</a></li>
<li id="ref-4">Update on medical management of fibrous dysplasia (PMC12177257) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12177257/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consensus, phosphate, GH, bisphosphonates", "<span class='warn'>Search summary</span>", "OJRD/Endotext"],["Radiology, malignant risk", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fdcheck"]], "qc")}
` }
]
});
