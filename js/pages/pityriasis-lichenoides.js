/* Pityriasis lichenoides (PLEVA and PLC) — NEW (batch N-316, 22 Dec 2026). Related: pityriasis-rosea, pityriasis-alba, psoriasis, chickenpox-child, cutaneous-t-cell-lymphoma, eczema, vitiligo, scabies-adult, varicella-adult, linear-iga-disease. Sources (search summaries): Dermatology Practical & Conceptual 2026 paediatric narrative review (PLC, PLEVA, mixed, FUMHD; risk-matched care); DermNet (no RCTs); Bellinato 2019 systematic review; Jung 2020 (assess PLC/PLEVA separately); 41-patient paediatric study (PMC11361870 — PLC commonest; antibiotics, phototherapy, topical steroids, immunosuppressants); erythromycin series (Romaní 1998 ~70%; Truhan 1986 11/15); NB-UVB (Tay 1996). Morphology, doxycycline, MTX/FUMHD, lymphoma risk recalled, marked. Calculator: plcalc. */
registerPage({
id: "pityriasis-lichenoides",
title: "Pityriasis lichenoides (PLEVA and PLC)",
subtitle: "A spectrum of recurrent papular eruptions mainly in children and young adults (via search summary): acute PLEVA (Mucha-Habermann), chronic PLC (the commonest in children) and mixed forms. Febrile ulceronecrotic Mucha-Habermann disease (FUMHD) is a rare emergency. Clinical (recalled): PLEVA: crops of red papules evolving to haemorrhagic or necrotic crusts, leaving varioliform scars; PLC: small red-brown papules with a mica-like adherent scale, leaving hypopigmentation (notable in darker skin); Trunk and proximal limbs; Treatment (via search summary; no RCTs, small retrospective series): Oral erythromycin: about 70% response in children; Narrowband UVB: high remission in small series; Topical steroids or tacrolimus; immunosuppressants for severe disease; Assess PLC and PLEVA response separately; Recalled: doxycycline in adults over 12; methotrexate for severe disease or FUMHD (ICU, fever, necrosis); rare progression to cutaneous lymphoma, so follow chronic cases.",
age: "Children and young adults", specs: ["derm","paeds"],
keywords: ["pityriasis lichenoides","PLEVA Mucha-Habermann","pityriasis lichenoides chronica","crops necrotic papules child","varioliform scars","mica scale papules hypopigmentation","erythromycin pityriasis lichenoides","narrowband UVB child rash","febrile ulceronecrotic Mucha-Habermann","lymphomatoid papulosis differential","recurrent papular eruption trunk","methotrexate severe PLEVA"],
related: ["pityriasis-rosea","pityriasis-alba","psoriasis","chickenpox-child","cutaneous-t-cell-lymphoma","eczema","vitiligo","scabies-adult","varicella-adult","linear-iga-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Recurrent crops of small red papules that crust or necrose (PLEVA) or carry a mica-like scale and leave pale marks (PLC) on the trunk of a child or young adult suggest pityriasis lichenoides — confirm by biopsy, treat with oral erythromycin (doxycycline in older patients) and/or narrowband UVB, add topical steroids, and treat fever with ulceronecrotic lesions (FUMHD) as an emergency.${r(1,2,3)}</p>
<div class="glance">
<div><h4>PLEVA</h4><p>Necrotic crusts.</p></div>
<div><h4>PLC</h4><p>Mica scale.</p></div>
<div><h4>Who</h4><p>Children.</p></div>
<div><h4>First</h4><p>Erythromycin.</p></div>
<div><h4>Second</h4><p>NB-UVB.</p></div>
<div><h4>Emergency</h4><p>FUMHD.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, biopsy at JDWNRH; erythromycin is available; phototherapy may need referral — hypopigmented PLC in children can mimic pityriasis alba or vitiligo ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Benign course, months to years ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell lymphoproliferative reaction, possibly to infection; clonal in some.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antibiotic vs phototherapy first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Papules, crusts, scale, scars, hypopigmentation; mild itch.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Varicella, lymphomatoid papulosis, guttate psoriasis, pityriasis rosea, insect bites.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy; FBC/CRP if febrile; consider infection triggers.</li></ul>
` },

{ id: "staging", title: "PL tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="plcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotic/phototherapy; follow up.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("erythromycin")}; ${dr("doxycycline")} (≥ 12 years); ${dr("methotrexate")} (severe).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children &lt; 12: avoid tetracyclines.</li><li>Darker skin: hypopigmentation prominent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Febrile child with necrotic ulcers", "FUMHD — admit, MTX"],["Persistent PLC 2 years", "NB-UVB; biopsy for lymphoma"],["Mimics chickenpox", "Recurrent crops → biopsy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring, dyspigmentation, FUMHD, rare lymphoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review every 3–6 months; biopsy changing lesions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent papular crops", [F.s("Biopsy; check fever"), F.a, F.d("Fever + ulceronecrosis?"), F.b([["Yes", F.e("FUMHD — admit")], ["No", F.e("Erythromycin ± NB-UVB")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled recurrent chickenpox", "Missed diagnosis", "Biopsy"],["Too-short antibiotic course", "Relapse", "Weeks–months"],["No follow-up", "Missed lymphoma", "Review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acute form name?", "PLEVA (Mucha-Habermann).")}
${qa("Intern/MO", "Child first-line?", "Erythromycin.")}
${qa("Specialist", "Severe febrile variant?", "FUMHD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric PL review 2026 (via search summary). <a href="https://dpcj.org/index.php/dpc/article/download/8111/3966/118208" target="_blank" rel="noopener">DPC</a></li>
<li id="ref-2">PL in 41 children (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11361870/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">DermNet. Pityriasis lichenoides (via search summary). <a href="https://pro.dermnetnz.org/topics/pityriasis-lichenoides" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Forms, treatment evidence", "<span class='warn'>Search summary</span>", "Reviews/series"],["Morphology, FUMHD, MTX", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "plcalc"]], "qc")}
` }
]
});
