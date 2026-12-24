/* Buruli ulcer (Mycobacterium ulcerans infection) — NEW (batch N-323, 22 Dec 2026). Related: leg-ulcer-approach, yaws, leprosy, cutaneous-leishmaniasis, mycetoma-sporotrichosis, wounds, tb-adult, fever-returned-traveller, travel-medicine, necfasc-fournier. Sources (search summaries): WHO Treatment of Mycobacterium ulcerans disease (2012; AFRO PDF 9789241503402 — rifampicin 10 mg/kg od + clarithromycin 7.5 mg/kg bd 8 weeks for all forms at all levels); WHO Buruli ulcer fact sheet (IS2404 PCR, microscopy, histopathology, culture; most heal with antibiotics and dressings; surgery to speed extensive lesions; 4-week high-dose trial listed); phase 3 trial (oral regimen non-inferior to SR8; NCT01659437); StatPearls NBK553822; PMC7181188. Geography, mycolactone, painlessness, paradoxical reactions, physiotherapy, HIV recalled, marked. Calculator: burulicalc. */
registerPage({
id: "buruli-ulcer",
title: "Buruli ulcer (Mycobacterium ulcerans infection)",
subtitle: "A necrotising skin and soft-tissue infection, mainly in West and Central Africa; also Australia and Papua New Guinea (recalled). Recalled: the mycolactone toxin causes painless nodules, plaques or oedema that ulcerate with deep undermined edges, mostly on the limbs of children. Diagnosis (via search summary): IS2404 PCR (recommended), microscopy, histopathology, culture; laboratory confirmation matters because of mimics. Treatment (via search summary; WHO): Rifampicin 10 mg/kg once daily plus clarithromycin 7.5 mg/kg twice daily for 8 weeks, for all forms at all levels; The all-oral regimen is non-inferior to streptomycin-rifampicin; Most heal with antibiotics and dressings; surgery speeds healing of extensive lesions; Recalled: paradoxical worsening during treatment is not failure; physiotherapy to prevent contractures; HIV testing.",
age: "Children (5–15) mainly; any age", specs: ["id","derm","surg"],
keywords: ["Buruli ulcer","Mycobacterium ulcerans","painless undermined skin ulcer","mycolactone","nodule plaque oedema limb","IS2404 PCR","rifampicin clarithromycin 8 weeks","paradoxical reaction ulcer","contracture prevention physiotherapy","neglected tropical disease ulcer","wound care skin graft","Africa Australia ulcer"],
related: ["leg-ulcer-approach","yaws","leprosy","cutaneous-leishmaniasis","mycetoma-sporotrichosis","wounds","tb-adult","fever-returned-traveller","travel-medicine","necfasc-fournier"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painless nodule, plaque or swelling on a child's limb that breaks down into a deep ulcer with undermined edges — in someone from endemic Africa or Australia — suggests Buruli ulcer: confirm with IS2404 PCR, treat with rifampicin plus clarithromycin for 8 weeks, dress the wound, use surgery only to speed healing of large lesions, and prevent contractures with physiotherapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Painless ulcer.</p></div>
<div><h4>Edges</h4><p>Undermined.</p></div>
<div><h4>Test</h4><p>IS2404 PCR.</p></div>
<div><h4>Rx</h4><p>Rif + clari 8 wk.</p></div>
<div><h4>Surgery</h4><p>Adjunct.</p></div>
<div><h4>Prevent</h4><p>Contractures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Buruli ulcer is not known to occur (recalled); consider in travellers or workers returning from endemic regions with non-healing painless ulcers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Third commonest mycobacterial disease in immunocompetent people (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mycolactone causes necrosis and immunosuppression (painless).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>4-week vs 8-week regimens.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nodule, plaque, oedema, ulcer, osteomyelitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tropical ulcer, yaws, leishmaniasis, TB, fungal, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Swab/FNA for IS2404 PCR, AFB microscopy, histology, HIV.</li></ul>
` },

{ id: "staging", title: "Buruli tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="burulicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics + wound care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("rifampicin")}; ${dr("clarithromycin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: rifampicin + clarithromycin with caution (specialist).</li><li>HIV: higher severity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcer enlarges at week 4", "Paradoxical — continue"],["Extensive ulcer > 15 cm", "Antibiotics + surgery/graft"],["Joint involvement", "Physio, splinting"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, amputation, osteomyelitis, scarring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until healed; 12 months for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painless undermined ulcer", [F.s("IS2404 PCR"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Rifampicin + clarithromycin 8 weeks")], ["No", F.e("Other ulcer causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Early wide excision", "Unnecessary", "Antibiotics first"],["Stopping for paradoxical reaction", "Failure", "Continue"],["Ignoring joints", "Contracture", "Physio"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxin?", "Mycolactone.")}
${qa("Intern/MO", "Diagnostic test?", "IS2404 PCR.")}
${qa("Specialist", "Regimen?", "Rifampicin + clarithromycin 8 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO Buruli ulcer treatment guidance (via search summary). <a href="https://www.afro.who.int/sites/default/files/2017-06/9789241503402_eng.pdf" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO Buruli ulcer fact sheet (via search summary). <a href="https://www.who.int/en/news-room/fact-sheets/detail/buruli-ulcer-(mycobacterium-ulcerans-infection)" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Buruli ulcer review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7181188/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Regimen, diagnosis", "<span class='warn'>Search summary</span>", "WHO"],["Paradoxical, geography", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "burulicalc"]], "qc")}
` }
]
});
