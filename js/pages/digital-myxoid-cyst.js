/* Digital myxoid (mucous) cyst — NEW (batch N-340, 22 Dec 2026). Related: hand-osteoarthritis, oa-adult, nail-disorders, lumps-lipoma-cyst, hand-pain-approach, achilles-ganglion, septic-arthritis-adult, psoriatic-arthritis, chondrodermatitis-nodularis-helicis, syringoma. Sources (search summaries): Digital mucous cysts review (PubMed 20868616 — larger studies needed); StatPearls NBK559092 (steroid injection recurrence 68–100%; stalk excision ~2% vs 25–50%; osteophyte removal < 10%; DIP arthrodesis only reliable prevention; matrix → nail atrophy); AAFP 2001 office management (repeated needling high recurrence; cryosurgery freeze-thaw-freeze 10–15% recurrence; nail fold notching); J Hand Surg 2003 134 cysts (aspiration + injection 40%; nail ridging resolved 25/31). Demographics, transillumination, X-ray, home puncture risk recalled, marked. Calculator: dmccalc. */
registerPage({
id: "digital-myxoid-cyst",
title: "Digital myxoid (mucous) cyst",
subtitle: "A ganglion-like cyst on the back of a finger near the distal interphalangeal (DIP) joint or nail fold, usually with osteoarthritis and osteophytes (via search summary). It can cause a longitudinal nail groove. Recurrence by treatment (via search summary): Aspiration: about 50%; Steroid injection: 40–100%; Repeated needling: high (many no longer recommend it); Cryotherapy: 10–15%; Excision with stalk and osteophyte removal: under 10% (about 2%); 25–50% if the stalk is left; Recalled: Older women with hand OA; Transilluminates; X-ray shows osteophytes; Do not puncture repeatedly at home (septic arthritis risk); Observation is fine if asymptomatic;",
age: "Middle-aged and older adults (women > men)", specs: ["derm","ortho"],
keywords: ["digital myxoid cyst","digital mucous cyst","finger cyst near nail","DIP joint cyst","nail groove cyst","Heberden node osteophyte","hand osteoarthritis cyst","cyst aspiration recurrence","cryotherapy cyst","excision osteophyte stalk","septic arthritis risk","ganglion finger"],
related: ["hand-osteoarthritis","oa-adult","nail-disorders","lumps-lipoma-cyst","hand-pain-approach","achilles-ganglion","septic-arthritis-adult","psoriatic-arthritis","chondrodermatitis-nodularis-helicis","syringoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small, clear, dome-shaped cyst on the back of a fingertip between the end joint and the nail — often with a groove in the nail and arthritic knuckles — is a digital myxoid cyst: leave it alone if painless, avoid repeated home pricking (infection can reach the joint), and refer for excision with the stalk and osteophyte if troublesome; aspiration and steroid injection often recur.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Clear dome cyst.</p></div>
<div><h4>Site</h4><p>DIP/nail fold.</p></div>
<div><h4>Link</h4><p>Osteoarthritis.</p></div>
<div><h4>Nail</h4><p>Groove.</p></div>
<div><h4>Avoid</h4><p>Home pricking.</p></div>
<div><h4>Best</h4><p>Excision + osteophyte.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, finger cysts are often pricked with needles at home — warn about septic arthritis; orthopaedics at regional hospitals can excise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in hand OA (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Synovial fluid herniation from DIP joint (ganglion) or myxoid degeneration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best first treatment.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Translucent cyst; clear jelly if punctured; nail groove.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wart, giant cell tumour of tendon sheath, glomus tumour, SCC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray of finger (osteophytes).</li></ul>
` },

{ id: "staging", title: "Myxoid cyst tool", html: `
<p>Enter details: the tool compares options.</p>
<div class="calc" data-calc="dmccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe or treat by symptom.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics only if infected (e.g. ${dr("cefalexin")}); analgesia for OA.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/immunosuppressed: avoid repeated punctures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Red, swollen, draining", "Infection — antibiotics, consider septic arthritis"],["Nail deformity bothersome", "Excision"],["Recurrence after aspiration", "Excision + osteophyte"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, septic arthritis, nail dystrophy, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>As needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyst near DIP/nail", [F.s("X-ray; symptoms"), F.a, F.d("Troublesome?"), F.b([["No", F.e("Observe")], ["Yes", F.e("Excision with osteophyte")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated needling", "Infection, recurrence", "Advise against"],["Excision without stalk", "Recurrence", "Remove stalk"],["Missing infection", "Septic joint", "Review red cyst"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated condition?", "Osteoarthritis.")}
${qa("Intern/MO", "Aspiration recurrence?", "~50%.")}
${qa("Specialist", "Lowest recurrence?", "Excision with osteophyte.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls digital mucous cyst (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK559092/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AAFP office management (via search summary). <a href="https://www.aafp.org/afp/2001/1215/p1987.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Digital mucous cysts review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20868616/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Recurrence data", "<span class='warn'>Search summary</span>", "Reviews"],["Features, risks", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dmccalc"]], "qc")}
` }
]
});
