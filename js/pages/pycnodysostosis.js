/* Pycnodysostosis — NEW (batch N-440, 22 Dec 2026). Related: osteopetrosis, osteogenesis-imperfecta, achondroplasia, tooth-development-anomalies, cleidocranial-dysplasia, scoliosis, osteoporosis-adult, hypophosphatasia, melorheostosis, genetic-counselling. Sources (search summaries): GeneReviews Pycnodysostosis NBK563694 (PubMed 33151655 — autosomal recessive CTSK disorder on 1q21, cathepsin K essential for degrading bone matrix protein, short stature in almost 100% and acro-osteolysis of terminal phalanges in over 90%, fracture rate about 0.2 per year with first fracture around age ten, management with growth hormone, orthopaedic care of fractures and scoliosis, craniofacial and neurosurgical care, sleep apnoea management, anaesthetic consultation and dental care); 2024 systematic review of the orthopaedic literature (PMC10985529 — acro-osteolysis in 41.9%, previous fractures in 88.1%, 44.2% spontaneous or minor trauma, 82.9% treated surgically, fracture treatment controversial); PMC3113317; NORD. The facial and skeletal phenotype, the diagnostic radiographic combination, obstructive sleep apnoea and anaesthetic and dental hazards, the preserved marrow cavity and normal life expectancy, and the cathepsin K inhibitor link recalled, marked. Calculator: pycnocalc. */
registerPage({
id: "pycnodysostosis",
title: "Pycnodysostosis",
subtitle: "GeneReviews and a systematic review (via search summary): an autosomal recessive bone disorder linked to CTSK, the gene encoding cathepsin K on chromosome 1q21; cathepsin K is highly expressed in osteoclasts where it is essential for degrading the protein components of bone matrix, so the loss leaves osteoclasts able to demineralise bone but unable to degrade the organic matrix; short stature occurs in almost 100% of individuals and acro-osteolysis of the terminal phalanges in more than 90%, although a 2024 systematic review of the orthopaedic literature found acro-osteolysis of distal phalanges in 41.9% of analysed cases; the average fracture rate is about 0.2 per year with the first fracture typically around age ten, and in the systematic review 88.1% of included cases reported previous fractures, 44.2% of presenting fractures were spontaneous or caused by minor trauma, and of those treated 82.9% had surgical and 17.1% conservative management, with the authors noting that orthopaedic fracture treatment remains a controversial topic; management comprises growth hormone therapy, environmental or occupational modifications as needed, orthopaedic management of fractures and scoliosis, craniofacial and neurosurgical care, sleep apnoea management, anaesthetic consultation before surgery and dental care, and treatment is currently symptomatic with no active trials of a curative approach. Recalled: the classic picture is a short adult with a large head, a prominent forehead, open fontanelles that persist into adulthood, a small receding chin with an obtuse mandibular angle, dental crowding with retained deciduous teeth and a high-arched palate, short stubby fingers with dystrophic or absent nails, and dense but brittle bones that snap with minor force, especially the tibia and the mandible; it is remembered in examinations as the disease of the painter Toulouse-Lautrec; the radiographic combination is nearly diagnostic — generalised osteosclerosis without the \"bone within bone\" appearance of osteopetrosis, persistent wide cranial sutures with wormian bones, hypoplastic or absent lateral ends of the clavicles, an obtuse mandibular angle, and acro-osteolysis of the terminal phalanges; the practical points are that the facial structure and a relatively large tongue cause obstructive sleep apnoea, which is under-recognised and treatable, that anaesthesia is difficult because of a short neck, limited mouth opening and a fragile mandible, and that dental extraction can fracture the jaw, so dental work belongs in experienced hands; the marrow cavity remains open, which is why the anaemia and cranial nerve compression of osteopetrosis do not occur and why the prognosis for life is normal; cathepsin K inhibitors developed for osteoporosis caused a reverse phenotype, which is a useful link to remember.",
age: "Children and adults", specs: ["ortho","paeds","dental"],
keywords: ["pycnodysostosis","cathepsin k","ctsk","dense brittle bones short stature","open fontanelle adult","acro-osteolysis terminal phalanges","wormian bones","toulouse-lautrec"],
related: ["osteopetrosis","osteogenesis-imperfecta","achondroplasia","tooth-development-anomalies","cleidocranial-dysplasia","scoliosis","osteoporosis-adult","hypophosphatasia","melorheostosis","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A short adult with a large head, fontanelles still open, a receding chin, stubby fingers with poor nails and repeated fractures from minor force has pycnodysostosis; the radiographs — dense bones with wormian sutures, hypoplastic clavicle tips, an obtuse mandibular angle and acro-osteolysis of the fingertips — are nearly diagnostic, and the two things most often missed are obstructive sleep apnoea and the danger of anaesthesia and dental extraction in a fragile jaw.${r(1,2)}</p>
<div class="glance">
<div><h4>Height</h4><p>Short, always.</p></div>
<div><h4>Skull</h4><p>Sutures open.</p></div>
<div><h4>Tips</h4><p>Resorbed.</p></div>
<div><h4>Bones</h4><p>Dense but brittle.</p></div>
<div><h4>Sleep</h4><p>Apnoea.</p></div>
<div><h4>Care</h4><p>Airway, jaw.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, plain radiographs of the skull, hands and chest are enough to make this diagnosis — look for wormian bones, short clavicle tips and resorbed fingertips. Ask about snoring and daytime sleepiness, which are common and treatable. Warn any dentist or anaesthetist before a procedure: the mandible fractures easily and the airway is difficult ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive sclerosing bone dysplasia; normal life expectancy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cathepsin K loss leaves osteoclasts able to demineralise bone but unable to break down its collagen matrix, so bone is dense yet brittle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How fractures should be treated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Short stature in almost all; large head with persistent open fontanelles.</li><li>Receding chin with obtuse mandibular angle; dental crowding and retained deciduous teeth.</li><li>Short fingers with dystrophic nails; acro-osteolysis; recurrent low-trauma fractures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Osteopetrosis", "Bone within bone; marrow failure and cranial nerve palsies"],["Cleidocranial dysplasia", "Absent clavicles, supernumerary teeth, normal bone density"],["Osteogenesis imperfecta", "Blue sclerae, low bone density"],["Hypophosphatasia", "Low alkaline phosphatase, rickets-like changes"],["Idiopathic acro-osteolysis", "No osteosclerosis or skull changes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Radiographs of skull, hands, chest and spine.</li><li>CTSK sequencing.</li><li>Sleep study; dental and anaesthetic assessment before procedures.</li></ul>
` },

{ id: "staging", title: "Pycnodysostosis tool", html: `
<p>Enter age and fractures per year: the tool guides orthopaedic, airway and dental planning.</p>
<div class="calc" data-calc="pycnocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Orthopaedic management of fractures and scoliosis; treatment remains debated.${r(1,2)}</li><li>Growth hormone therapy; occupational and environmental modifications.</li><li>Sleep apnoea assessment and treatment; anaesthetic consultation before any surgery.</li><li>Careful dental care; craniofacial and neurosurgical input as needed.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drug; cathepsin K inhibitors produce the opposite phenotype.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: first fracture typically around age ten.</li><li>Adults: fontanelles may still be open; protect the skull.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Planned anaesthetic", "Expect a difficult airway; short neck, limited mouth opening, fragile mandible"],["Dental extraction needed", "Experienced operator — the jaw can fracture"],["Repeated tibial fractures", "Orthopaedic review; consider protected weight-bearing and activity advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures and malunion, mandibular fracture, obstructive sleep apnoea, scoliosis, dental disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual orthopaedic, dental and sleep review; more often in childhood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short stature with dense bones and fractures", [F.s("Radiographs of skull, hands and chest"), F.a, F.d("Wormian bones, short clavicle tips and acro-osteolysis?"), F.b([["Yes", F.e("Pycnodysostosis: CTSK testing, sleep study, dental and anaesthetic planning")], ["No", F.e("Osteopetrosis and other sclerosing dysplasias")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Confusing it with osteopetrosis", "Wrong prognosis and surveillance", "Marrow is spared here"],["Routine dental extraction", "Mandibular fracture", "Refer to an experienced operator"],["Missing sleep apnoea", "Treatable morbidity", "Ask about snoring; arrange a sleep study"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Cathepsin K.")}
${qa("Intern/MO", "Which hand radiograph finding?", "Acro-osteolysis of the terminal phalanges.")}
${qa("Specialist", "Why is there no marrow failure?", "The marrow cavity remains open, unlike in osteopetrosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Pycnodysostosis (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK563694/pdf/Bookshelf_NBK563694.pdf" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Systematic review of orthopaedic features in pycnodysostosis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10985529" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CTSK biology, feature frequencies, fracture data, management list", "<span class='warn'>Search summary</span>", "GeneReviews/systematic review"],["Phenotype detail, radiographic combination, airway and dental hazards, preserved marrow", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pycnocalc"]], "qc")}
` }
]
});
