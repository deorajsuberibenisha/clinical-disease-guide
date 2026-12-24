/* Dermatofibrosarcoma protuberans (DFSP) — NEW (batch N-309, 22 Dec 2026). Related: soft-tissue-sarcoma, lumps-lipoma-cyst, skin-cancer, keloid-scars, kaposi-sarcoma, cutaneous-t-cell-lymphoma, uveal-melanoma, rhabdomyosarcoma, wounds, erythroderma. Sources (search summaries): Surgical management of DFSP review 2023 (PubMed 36999599 — NCCN prefers Mohs); European consensus-based interdisciplinary guideline (Saiag 2015, PubMed 26189684; 2024/2025 update EJC — Mohs/variants treatment of choice; 2–3 cm margins if standard excision; imatinib for inoperable/recurrent/metastatic); COL1A1-PDGFB in nearly all; recurrence WLE ~30.8% vs Mohs 3% (case-cited). Clinical features, CD34, radiotherapy, follow-up recalled, marked. Calculator: dfspcalc. */
registerPage({
id: "dermatofibrosarcoma-protuberans",
title: "Dermatofibrosarcoma protuberans (DFSP)",
subtitle: "A rare, locally aggressive, low-grade dermal sarcoma, mostly on the trunk and proximal limbs of young and middle-aged adults (recalled). Clinical (recalled): starts as an indurated, skin-coloured to red-brown plaque that is slow and often misdiagnosed as a scar, keloid or lipoma. Later it becomes protuberant and nodular. Pathology: CD34+ storiform spindle cells (recalled). The COL1A1-PDGFB fusion is present in nearly all (via search summary). Metastasis is rare, mostly after fibrosarcomatous transformation. Treatment (via search summary): Mohs micrographic surgery (or variants) is preferred (NCCN, European guideline), with lower recurrence than wide local excision (e.g. 3% vs up to ~30% in older series); If Mohs is unavailable: wide excision with 2–3 cm margins and full margin assessment, delaying reconstruction until clearance; Imatinib (targets PDGFB) for inoperable, recurrent or metastatic disease, or neoadjuvant; Recalled: radiotherapy for positive margins; Follow up with clinical examination for recurrence, as most recur within 3–5 years (recalled).",
age: "Adults (20–50 years)", specs: ["derm","onc","surg"],
keywords: ["dermatofibrosarcoma protuberans","DFSP skin sarcoma","slow-growing plaque trunk misdiagnosed keloid","CD34 storiform spindle cells","COL1A1-PDGFB fusion","Mohs micrographic surgery sarcoma","wide local excision 2-3 cm margin","imatinib DFSP","local recurrence sarcoma skin","fibrosarcomatous transformation","protuberant nodule chest wall","reconstruction after margin clearance"],
related: ["soft-tissue-sarcoma","lumps-lipoma-cyst","skin-cancer","keloid-scars","kaposi-sarcoma","cutaneous-t-cell-lymphoma","uveal-melanoma","rhabdomyosarcoma","wounds","erythroderma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A slow-growing, firm, scar-like or nodular plaque on the trunk of a young adult that keeps enlarging should be biopsied for dermatofibrosarcoma protuberans — treat with Mohs micrographic surgery (or wide excision with 2–3 cm margins and full margin assessment, delaying reconstruction), consider imatinib for inoperable or recurrent disease, and follow up for local recurrence.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Scar/keloid.</p></div>
<div><h4>Marker</h4><p>CD34+.</p></div>
<div><h4>Fusion</h4><p>COL1A1-PDGFB.</p></div>
<div><h4>Surgery</h4><p>Mohs preferred.</p></div>
<div><h4>Margins</h4><p>2–3 cm.</p></div>
<div><h4>Drug</h4><p>Imatinib.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Mohs surgery is unavailable — wide excision with margin assessment at JDWNRH, with referral for imatinib or complex reconstruction ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of soft tissue sarcomas (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PDGFB overexpression drives autocrine growth; finger-like infiltration explains recurrence.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Recurrence rates after WLE.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Firm plaque, nodules, slow growth, rarely painful.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Keloid, dermatofibroma, lipoma, morphoea, other sarcomas.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Deep incisional biopsy, CD34, FISH/RT-PCR for fusion, MRI for large lesions.</li></ul>
` },

{ id: "staging", title: "DFSP tool", html: `
<p>Enter details: the tool suggests management.</p>
<div class="calc" data-calc="dfspcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Margin-controlled surgery; imatinib selected.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Imatinib (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare, often misdiagnosed.</li><li>Pregnancy: may grow faster.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Keloid' growing without trauma", "Biopsy"],["Positive margins after excision", "Re-excision/Mohs ± radiotherapy"],["Unresectable shoulder DFSP", "Neoadjuvant imatinib"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Local recurrence, disfigurement, rare metastasis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 monthly exam for 5 years, then yearly (recalled).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Enlarging firm trunk plaque", [F.s("Deep biopsy, CD34"), F.a, F.d("DFSP?"), F.b([["Yes", F.e("Mohs / WLE 2–3 cm")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Shave biopsy", "Non-diagnostic", "Deep biopsy"],["Immediate flap reconstruction", "Hidden positive margins", "Delay until clear"],["Narrow excision", "Recurrence", "Adequate margins"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Marker?", "CD34.")}
${qa("Intern/MO", "Preferred surgery?", "Mohs micrographic surgery.")}
${qa("Specialist", "Targeted drug?", "Imatinib.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Surgical management of DFSP (2023) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36999599/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">European DFSP guideline (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26189684/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">DFSP review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5614636/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, imatinib, fusion", "<span class='warn'>Search summary</span>", "Guidelines"],["Clinical, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dfspcalc"]], "qc")}
` }
]
});
