/* Dermatofibroma — NEW (batch N-345, 22 Dec 2026). Related: dermatofibrosarcoma-protuberans, skin-cancer, melanocytic-naevi, lumps-lipoma-cyst, keloid-scars, pilomatrixoma, steatocystoma-multiplex, sle-adult, actinic-keratosis, halo-naevus. Sources (search summaries): Diagnostics 2023 review (PMC9955442 — dimple sign on lateral compression; not always diagnostic; atypical patterns melanoma-, vascular-, BCC-, collision-, psoriasis-like); Dermatofibroma reappraisal (Clin Cosmet Investig Dermatol 2025 — malignant transformation rare); Zaballos dermoscopy 412 cases (PubMed 18209171 — classic central white patch + pigment network); PubMed 28927449, 23723500; dermoscopedia; MSD Manual (DFSP distinguished by rapid growth). Size, management, biopsy triggers, eruptive association recalled, marked. Calculator: dfcalc. */
registerPage({
id: "dermatofibroma",
title: "Dermatofibroma",
subtitle: "A common benign firm dermal papule, often on the legs of adults and frequently after minor trauma or insect bites (via search summary). Via search summary: Dimple sign: dimples when squeezed from the sides; Classic dermoscopy (412-case series): central white patch with peripheral delicate pigment network; Atypical patterns can mimic melanoma or BCC; Dermatofibrosarcoma protuberans resembles it but grows rapidly; Recalled: Usually under 1 cm and asymptomatic or itchy; No treatment needed; excision leaves a scar and may recur; Biopsy if: growing, over 2 cm, atypical dermoscopy, ulcerated, or the diagnosis is uncertain; Multiple eruptive dermatofibromas: check for immunosuppression or SLE;",
age: "Adults (women more often), legs", specs: ["derm"],
keywords: ["dermatofibroma","dimple sign","firm skin nodule leg","benign fibrous histiocytoma","central white patch dermoscopy","insect bite nodule","dermatofibrosarcoma protuberans differential","skin lump leg woman","multiple eruptive dermatofibromas","melanoma mimic","excision scar","skin biopsy when"],
related: ["dermatofibrosarcoma-protuberans","skin-cancer","melanocytic-naevi","lumps-lipoma-cyst","keloid-scars","pilomatrixoma","steatocystoma-multiplex","sle-adult","actinic-keratosis","halo-naevus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small, firm, brownish bump on the leg that dimples inward when pinched from the sides — with a central white scar-like patch and fine brown network on dermoscopy — is a dermatofibroma: reassure and leave it alone, but biopsy or refer if it is growing, larger than 2 cm, ulcerated, or atypical on dermoscopy (melanoma, BCC and dermatofibrosarcoma protuberans are the mimics).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lump</h4><p>Firm, leg.</p></div>
<div><h4>Sign</h4><p>Dimple.</p></div>
<div><h4>Dermoscopy</h4><p>White patch, network.</p></div>
<div><h4>Treat</h4><p>None.</p></div>
<div><h4>Biopsy</h4><p>Growing, atypical.</p></div>
<div><h4>Mimic</h4><p>DFSP, melanoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, insect bites on the legs commonly precede dermatofibromas; the pinch test reassures patients without a referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest benign skin tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reactive fibrohistiocytic proliferation after minor injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Reactive vs neoplastic.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Firm papule 5–10 mm, pink-brown, dimple sign, sometimes itchy.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Melanoma, naevus, BCC, DFSP, scar, prurigo nodule.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dermoscopy; biopsy if atypical.</li></ul>
` },

{ id: "staging", title: "Dermatofibroma tool", html: `
<p>Enter details: the tool flags features needing biopsy.</p>
<div class="calc" data-calc="dfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance; excision only if symptomatic or uncertain.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Multiple eruptive lesions: HIV, SLE, immunosuppression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Enlarging plaque on trunk", "DFSP — biopsy"],["Pigmented, asymmetric dermoscopy", "Exclude melanoma"],["Many new lesions", "Immune work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scar after excision; recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Only if changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Firm skin papule", [F.s("Dimple sign; dermoscopy"), F.a, F.d("Atypical/growing?"), F.b([["No", F.e("Reassure")], ["Yes", F.e("Biopsy/refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Excising all", "Scars", "Reassure"],["Missing DFSP", "Late sarcoma", "Ask growth"],["Ignoring atypical dermoscopy", "Missed melanoma", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bedside sign?", "Dimple sign.")}
${qa("Intern/MO", "Dermoscopy?", "Central white patch + network.")}
${qa("Specialist", "Malignant mimic?", "DFSP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dermatofibroma review 2023 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9955442/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Dermoscopy 412 cases (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18209171/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">MSD Manual dermatofibromas (via search summary). <a href="https://www.msdmanuals.com/professional/dermatologic-disorders/benign-skin-tumors-growths-and-vascular-lesions/dermatofibromas" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Signs, dermoscopy", "<span class='warn'>Search summary</span>", "Reviews"],["Biopsy triggers", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dfcalc"]], "qc")}
` }
]
});
