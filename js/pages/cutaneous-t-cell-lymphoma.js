/* Cutaneous T-cell lymphoma (mycosis fungoides and Sézary syndrome) — NEW (batch N-309, 22 Dec 2026). Related: eczema, psoriasis, non-hodgkin-lymphoma, erythroderma, skin-cancer, generalised-pruritus, kaposi-sarcoma, leukaemia-lymphoma, biologic-therapy-screening, vitiligo. Sources (search summaries): ISCL/EORTC TNMB staging reviews (PMC9364355, PMC4954104 — T1 < 10% BSA; early IA–IIA); EORTC consensus recommendations for MF/SS treatment (Trautinger 2006/2017 — skin-directed therapy preferred early); NCCN-based summary (many early patients never need systemic therapy; topical steroids, NB-UVB). Clinical picture, diagnostic steps, advanced therapies recalled, marked. Calculator: ctclcalc. */
registerPage({
id: "cutaneous-t-cell-lymphoma",
title: "Cutaneous T-cell lymphoma (mycosis fungoides and Sézary syndrome)",
subtitle: "Mycosis fungoides is the commonest primary cutaneous lymphoma: an indolent skin-homing CD4+ T-cell lymphoma (recalled). Clinical course (recalled): years of persistent, often itchy, scaly patches in sun-protected sites (buttocks, trunk, \"bathing-trunk\" distribution), often misdiagnosed as eczema or psoriasis. These progress slowly to plaques, then tumours or erythroderma. Sézary syndrome: erythroderma, lymphadenopathy and circulating clonal T cells. Staging (via search summary): ISCL/EORTC TNMB (skin T, nodes N, viscera M, blood B). T1 is patches or plaques under 10% BSA. Early stage is IA–IIA; most early-stage patients have a normal life expectancy (recalled). Diagnosis (recalled): repeated skin biopsies off steroids; immunohistochemistry; TCR gene rearrangement clonality; blood flow cytometry (Sézary count). Treatment (via search summary): early stage uses skin-directed therapy (high-potency topical corticosteroids for limited patches, phototherapy NB-UVB or PUVA); many never need systemic therapy. Recalled: Other skin-directed options: topical chlormethine, local radiotherapy; Advanced disease: systemic agents (bexarotene, interferon, methotrexate, mogamulizumab, brentuximab for CD30+, extracorporeal photopheresis) or allogeneic transplant; Manage itch and infection;",
age: "Adults (median 50s–60s)", specs: ["derm","onc"],
keywords: ["mycosis fungoides","cutaneous T-cell lymphoma","Sézary syndrome erythroderma","persistent eczema-like patches buttocks","ISCL EORTC TNMB staging","patch plaque tumour stage","NB-UVB phototherapy lymphoma","topical corticosteroids mycosis fungoides","TCR gene rearrangement skin biopsy","Sézary cells flow cytometry","chlormethine gel","mogamulizumab brentuximab bexarotene"],
related: ["eczema","psoriasis","non-hodgkin-lymphoma","erythroderma","skin-cancer","generalised-pruritus","kaposi-sarcoma","leukaemia-lymphoma","biologic-therapy-screening","vitiligo"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with years of persistent, itchy, scaly patches on the buttocks or trunk that "eczema creams" never clear may have mycosis fungoides — take (repeated) skin biopsies with clonality studies, stage by ISCL/EORTC TNMB including blood flow cytometry, and treat early-stage disease with skin-directed therapy (potent topical steroids, phototherapy), reserving systemic therapy for advanced disease or Sézary syndrome.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Skin lymphoma.</p></div>
<div><h4>Looks like</h4><p>Eczema.</p></div>
<div><h4>Sites</h4><p>Bathing-trunk.</p></div>
<div><h4>Stage</h4><p>TNMB.</p></div>
<div><h4>Early Rx</h4><p>Skin-directed.</p></div>
<div><h4>Sézary</h4><p>Erythroderma + blood.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic non-healing 'eczema' in adults should be biopsied at JDWNRH dermatology; NB-UVB phototherapy availability is limited — refer for staging and therapy where needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Indolent lymphoma, often diagnosed late ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Clonal skin-resident memory T cells; epidermotropism (Pautrier microabscesses).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sequencing of systemic agents.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Patches, plaques, tumours, erythroderma, itch, alopecia (folliculotropic).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Eczema, psoriasis, parapsoriasis, drug eruption, tinea.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy (multiple), TCR clonality, FBC, LDH, Sézary flow cytometry, CT if advanced.</li></ul>
` },

{ id: "staging", title: "CTCL stage tool", html: `
<p>Enter findings: the tool estimates stage.</p>
<div class="calc" data-calc="ctclcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stage-based therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Potent topical corticosteroid (e.g. clobetasol); ${dr("methotrexate")} (low dose, advanced).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rare, often hypopigmented MF.</li><li>Elderly: comfort-focused.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Eczema' on buttocks for 5 years", "Biopsy off steroids"],["Erythroderma + lymphadenopathy", "Sézary flow cytometry"],["Ulcerated tumour", "Local radiotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection (S. aureus), large-cell transformation, systemic spread.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Skin mapping and photographs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent atypical dermatitis", [F.s("Biopsy + clonality"), F.a, F.d("MF confirmed?"), F.b([["Yes", F.e("TNMB stage → skin-directed/systemic")], ["No", F.e("Treat as dermatitis; rebiopsy if persists")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Years of steroid creams without biopsy", "Delay", "Biopsy persistent lesions"],["Single negative biopsy reassures", "Missed MF", "Repeat"],["Ignoring erythroderma", "Missed Sézary", "Flow cytometry"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest skin lymphoma?", "Mycosis fungoides.")}
${qa("Intern/MO", "Staging system?", "ISCL/EORTC TNMB.")}
${qa("Specialist", "Sézary triad?", "Erythroderma, lymphadenopathy, circulating clonal cells.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MF staging and treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9364355/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EORTC consensus for MF/SS treatment (via search summary). <a href="https://flore.unifi.it/bitstream/2158/770879/1/EORTC%20consensus%20recommendations%20for%20the%20treatment.pdf" target="_blank" rel="noopener">EORTC</a></li>
<li id="ref-3">CTCL review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4954104/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, early therapy", "<span class='warn'>Search summary</span>", "EORTC/reviews"],["Clinical, advanced therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ctclcalc"]], "qc")}
` }
]
});
