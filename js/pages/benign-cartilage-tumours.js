/* Enchondroma, osteochondroma and their syndromes — NEW (batch N-322, 22 Dec 2026). Related: bone-tumours, giant-cell-tumour-of-bone, fractures-child, fibrous-dysplasia, limping-child, knee-pain-adult, soft-tissue-sarcoma, genetic-counselling, hand-pain-approach, lumps-lipoma-cyst. Sources (search summaries): Enchondromatosis review (Orphanet J Rare Dis 2006, PMC1592482 — Ollier/Maffucci; nonhereditary; PTH1R ~10%; solitary rarely transform; 25–30% malignant in enchondromatosis; low-grade curettage + adjuvant; grade II–III resection); Multiple osteochondromas review (Orphanet J Rare Dis 2008, s1750-1172-3-3; PMC2276198 — AD EXT1/EXT2; 0.5–5% transformation; growth after puberty, pain, cap > 1 cm; baseline radiographs/bone scan; en bloc for secondary chondrosarcoma); PMC2907117, PMC2840003, PMC3248776. Hand predilection, symptomatic excision indications, deformities, MRI recalled, marked. Calculator: cartcalc. */
registerPage({
id: "benign-cartilage-tumours",
title: "Enchondroma, osteochondroma and their syndromes",
subtitle: "Benign cartilage tumours of bone. Enchondroma (via search summary): usually incidental, commonly in hand bones (recalled); operate only for symptoms or deformity. Solitary lesions almost never transform. Enchondromatosis (via search summary): Ollier, and Maffucci (with haemangiomas); 25–30% malignant transformation. Osteochondroma (exostosis) and multiple osteochondromas (via search summary): autosomal dominant EXT1/EXT2; 0.5–5% transform. Transformation warning signs (via search summary): growth after puberty, new pain, cartilage cap over 1 cm in adults. Management (via search summary): Low-grade chondrosarcoma: curettage with adjuvant; Grade II–III or secondary peripheral chondrosarcoma: en bloc resection at a bone tumour centre; Recalled: excise symptomatic osteochondromas (nerve or vessel compression, bursitis, deformity); forearm and leg deformities in multiple osteochondromas; MRI measures cap thickness.",
age: "Children (osteochondroma); adults", specs: ["ortho","paeds"],
keywords: ["enchondroma hand","osteochondroma exostosis","multiple hereditary exostoses EXT1 EXT2","Ollier disease","Maffucci syndrome haemangioma","cartilage cap thickness MRI","chondrosarcoma transformation","bony lump near knee child","growth after skeletal maturity pain","pathological fracture finger","forearm deformity exostoses","bone tumour referral centre"],
related: ["bone-tumours","giant-cell-tumour-of-bone","fractures-child","fibrous-dysplasia","limping-child","knee-pain-adult","soft-tissue-sarcoma","genetic-counselling","hand-pain-approach","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hard bony lump near a joint in a child or teenager is usually an osteochondroma, and a lytic lesion with stippled calcification in a finger is usually an enchondroma — both benign; remove only symptomatic lesions, but refer urgently any lesion that grows or becomes painful after skeletal maturity or has a cartilage cap over 1 cm, and survey patients with multiple osteochondromas or Ollier/Maffucci for chondrosarcoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Osteochondroma</h4><p>Bony lump.</p></div>
<div><h4>Enchondroma</h4><p>Hand lytic.</p></div>
<div><h4>Multiple</h4><p>EXT1/2.</p></div>
<div><h4>Ollier/Maffucci</h4><p>High risk.</p></div>
<div><h4>Red flag</h4><p>Adult growth/pain.</p></div>
<div><h4>Cap</h4><p>&gt; 1 cm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, X-ray diagnosis is available at district hospitals; MRI and bone tumour surgery at JDWNRH or referral for suspected transformation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Osteochondroma is the commonest benign bone tumour (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EXT loss disturbs growth plate signalling (osteochondroma); IDH1/2 mutations (enchondroma, recalled).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals for syndromes.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Painless lump, bursitis, nerve compression, fracture, deformity, short stature.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Chondrosarcoma, bone infarct, parosteal osteosarcoma, myositis ossificans.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray, MRI (cap thickness), CT; biopsy at sarcoma centre only.</li></ul>
` },

{ id: "staging", title: "Cartilage tumour tool", html: `
<p>Enter features: the tool estimates concern.</p>
<div class="calc" data-calc="cartcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe; excise symptomatic; refer suspicious.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; no drug therapy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with MO: deformity correction.</li><li>Maffucci: also screen for other tumours.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New pain in exostosis at 35", "MRI cap; sarcoma centre"],["Finger fracture through enchondroma", "Heal, then curettage"],["Child with many lumps", "MO — genetics, surveillance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chondrosarcoma, fracture, deformity, neurovascular compression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Syndromes: periodic clinical/X-ray review; self-report new pain.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cartilage tumour", [F.s("X-ray ± MRI"), F.a, F.d("Pain/growth after maturity or cap > 1 cm?"), F.b([["Yes", F.e("Sarcoma centre")], ["No", F.e("Observe; excise if symptomatic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring new adult pain", "Missed sarcoma", "Refer"],["Local biopsy", "Contamination", "Centre"],["No surveillance in Ollier", "Late detection", "Plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest benign bone tumour?", "Osteochondroma.")}
${qa("Intern/MO", "Warning sign?", "Growth after puberty.")}
${qa("Specialist", "Cap threshold?", "> 1 cm in adults.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Enchondromatosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1592482/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Multiple osteochondromas review (via search summary). <a href="https://link.springer.com/article/10.1186/1750-1172-3-3" target="_blank" rel="noopener">OJRD</a></li>
<li id="ref-3">Cartilage tumour review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2907117/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Transformation, warning signs", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, indications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cartcalc"]], "qc")}
` }
]
});
