/* Osteopoikilosis and Buschke–Ollendorff syndrome — NEW (batch N-440, 22 Dec 2026). Related: melorheostosis, osteopetrosis, fibrous-dysplasia, pycnodysostosis, osteogenesis-imperfecta, camurati-engelmann-disease, osteoporosis-adult, hypophosphatasia, scoliosis, genetic-counselling. Sources (search summaries): MedlinePlus Genetics Buschke-Ollendorff syndrome and LEMD3 gene page (heterozygous loss-of-function LEMD3 mutations causing osteopoikilosis and Buschke-Ollendorff syndrome, TGF-beta and BMP signalling, osteopoikilosis as small round areas of increased density, melorheostosis as dripping candle wax surface bone, connective tissue naevi appearing in childhood, dermatofibrosis lenticularis disseminata as a synonym, families with skin or bone findings alone); PubMed 15489854 (Loss-of-function mutations in LEMD3 result in osteopoikilosis, Buschke-Ollendorff syndrome and melorheostosis); PubMed 17087626, 17622481, 19438932; PMC4921644. The radiological distribution and the crucial differential against osteoblastic metastases with its discriminating features, the value of old radiographs, the nature of the skin lesions, and the management of recognition, reassurance and clear documentation recalled, marked. Calculator: opkcalc. */
registerPage({
id: "osteopoikilosis",
title: "Osteopoikilosis and Buschke–Ollendorff syndrome",
subtitle: "Genetic reference sources (via search summary): heterozygous loss-of-function germline mutations in LEMD3, also called MAN1, were reported in 2004 to cause both osteopoikilosis and Buschke–Ollendorff syndrome, and the gene product helps control the TGF-beta and BMP signalling pathways; osteopoikilosis refers to small, round areas of increased bone density that can be seen on X-rays, while melorheostosis is the other bone finding, uncommon in Buschke–Ollendorff syndrome, characterised by excess bone growth on the surface of existing bones in a pattern resembling dripping candle wax; connective tissue naevi tend to appear in childhood and are widespread in people with Buschke–Ollendorff syndrome, and dermatofibrosis lenticularis disseminata is an older name listed among its synonyms; while most people with the syndrome have both skin and bone abnormalities, some affected families include individuals with skin abnormalities alone or bone abnormalities alone, and some people with LEMD3 mutations have osteopoikilosis and melorheostosis without connective tissue naevi; studies indicate that LEMD3 mutations do not cause melorheostosis when that bone abnormality occurs alone. Recalled: the reason this matters in everyday practice is radiological — the small round sclerotic foci cluster symmetrically around the ends of long bones, the pelvis, carpus and tarsus, spare the skull, ribs and spine, and are completely asymptomatic, and they are repeatedly mistaken for osteoblastic metastases in a patient being staged for cancer, leading to bone scans, biopsies and sometimes a change of treatment plan; the discriminating features are symmetry, a periarticular distribution, uniform small round or oval shape, sparing of the axial skeleton, no uptake or only minimal uptake on bone scan, and absolute stability on films taken years apart, whereas metastases are asymmetrical, irregular, often axial, hot on scintigraphy and change over months — old radiographs are therefore the single most valuable investigation; the skin lesions are firm, skin-coloured or yellowish papules and plaques, often on the trunk and limbs, which are either elastin-rich (dermatofibrosis lenticularis) or collagen-rich, and they are benign; inheritance is autosomal dominant with variable expression, so examining and radiographing relatives explains the pattern; management is recognition and reassurance — no treatment is needed for the bone lesions, skin lesions may be excised for cosmetic reasons, and the essential clinical act is to document the diagnosis clearly in the record so that the films are never misread again.",
age: "Children and adults", specs: ["ortho","derm"],
keywords: ["osteopoikilosis","buschke-ollendorff syndrome","lemd3","spotted bone disease","dermatofibrosis lenticularis disseminata","connective tissue naevus","mistaken for bone metastases","sclerotic foci around joints"],
related: ["melorheostosis","osteopetrosis","fibrous-dysplasia","pycnodysostosis","osteogenesis-imperfecta","camurati-engelmann-disease","osteoporosis-adult","hypophosphatasia","scoliosis","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small round sclerotic spots clustered symmetrically around the ends of long bones and in the pelvis, carpus and tarsus, sparing skull, ribs and spine, are osteopoikilosis — harmless, lifelong and unchanging; the danger is that they are read as osteoblastic metastases during cancer staging, so the discriminators are symmetry, periarticular distribution, cold bone scan and stability on old films, and when firm skin-coloured papules are also present the diagnosis is Buschke–Ollendorff syndrome.${r(1,2)}</p>
<div class="glance">
<div><h4>Spots</h4><p>Small, round.</p></div>
<div><h4>Where</h4><p>Near joints.</p></div>
<div><h4>Spine</h4><p>Spared.</p></div>
<div><h4>Scan</h4><p>Cold.</p></div>
<div><h4>Skin</h4><p>Firm papules.</p></div>
<div><h4>Do</h4><p>Reassure, record.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where a bone scan may not be quickly available, old radiographs are the cheapest and best test — lesions that are identical on films years apart are not metastases. Record the diagnosis prominently in the notes and give the patient a copy, so the same films are not re-investigated at another hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; autosomal dominant with variable expression ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>LEMD3 normally restrains TGF-beta and BMP signalling; its loss allows focal overgrowth of bone and of dermal elastin or collagen.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether isolated melorheostosis shares the gene.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Asymptomatic symmetrical round sclerotic foci around joints, pelvis, carpus and tarsus.</li><li>Firm skin-coloured or yellowish papules and plaques (connective tissue naevi) from childhood.</li><li>Occasionally melorheostosis in the same family.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteoblastic metastases", "Asymmetrical, axial, hot on bone scan, change over months"],["Tuberous sclerosis", "Sclerotic foci with other criteria; ash-leaf macules"],["Mastocytosis", "Diffuse sclerosis, urticaria pigmentosa, tryptase"],["Melorheostosis", "Flowing candle-wax cortical bone, often painful"],["Osteopathia striata", "Linear striations in metaphyses"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plain radiographs; compare with any older films.</li><li>Bone scan only if doubt persists (lesions are cold or minimally active).</li><li>LEMD3 testing and examination of relatives in familial cases; skin biopsy if the naevi are uncertain.</li></ul>
` },

{ id: "staging", title: "Osteopoikilosis tool", html: `
<p>Enter number of lesions and note distribution: the tool separates it from metastatic disease.</p>
<div class="calc" data-calc="opkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No treatment is needed for the bone lesions.${r(1,2)}</li><li>Document the diagnosis clearly so films are not misread later.</li><li>Excise skin lesions only for cosmetic reasons.</li><li>Examine and radiograph relatives where the family pattern is unclear.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None required.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with cancer: the key group in whom misdiagnosis causes harm.</li><li>Families: skin or bone findings may occur alone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Staging scan in a cancer patient", "Compare with old films before biopsy or changing treatment"],["Painful lesion", "Osteopoikilosis is painless — look for another cause or melorheostosis"],["Uncertain skin lesions", "Biopsy shows elastin-rich or collagen-rich naevus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>None from the lesions; harm comes from unnecessary investigation and treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None routinely needed once the diagnosis is documented.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Multiple sclerotic bone foci on radiograph", [F.s("Assess symmetry and distribution; find old films"), F.a, F.d("Symmetrical, periarticular, axial sparing and unchanged?"), F.b([["Yes", F.e("Osteopoikilosis: reassure, document, look for skin naevi")], ["No", F.e("Investigate for metastatic or other sclerotic disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reading the spots as metastases", "Biopsy and wrong treatment", "Check symmetry and old films"],["Not examining the skin", "Syndrome missed", "Look for firm papules"],["Leaving it out of the notes", "Repeated investigation elsewhere", "Document prominently"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "LEMD3.")}
${qa("Intern/MO", "Which part of the skeleton is spared?", "Skull, ribs and spine.")}
${qa("Specialist", "What is the skin lesion called?", "A connective tissue naevus, historically dermatofibrosis lenticularis disseminata.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Buschke-Ollendorff syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/buschke-ollendorff-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Loss-of-function mutations in LEMD3 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15489854/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["LEMD3 genetics and signalling, lesion descriptions, family variability", "<span class='warn'>Search summary</span>", "MedlinePlus/PubMed"],["Distribution and the metastasis differential, value of old films, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "opkcalc"]], "qc")}
` }
]
});
