/* Syringoma — NEW (batch N-340, 22 Dec 2026). Related: eyelid-disorders, benign-skin-growths, down-child, sebaceous-hyperplasia, dermatosis-papulosa-nigra, diabetes-skin-manifestations, lipids-adult, lichen-nitidus, digital-myxoid-cyst, halo-naevus. Sources (search summaries): Wang JI, Roenigk HH. CO2 laser for multiple facial syringomas (PubMed 10037521 — 10 patients periorbital, complete clearance, no scarring, no recurrence 1–24 months; 4 needed repeat); eruptive syringoma reviews (dermatology.cdlib 2gz9s9s1 — no agreed first line; laser preferred for numerous/eyelid; intralesional electrodesiccation reliable; recurrence 6–7 months in series); treatment review (fractional CO2 first choice; electrocoagulation second; recurrence commonest issue). Demographics, Down association, clear-cell/diabetes, differentials recalled, marked. Calculator: syringcalc. */
registerPage({
id: "syringoma",
title: "Syringoma",
subtitle: "Benign eccrine duct tumours: small skin-coloured to yellowish papules, usually on the lower eyelids of women (recalled; more common in Down syndrome). Via search summary: CO2 laser cleared periorbital lesions without scarring (some needed repeat treatment); Eruptive syringomas: no agreed first line; laser or intralesional electrodesiccation; recurrence is common; Recalled: Eruptive form on the neck, chest and genitals in young people; Associated with diabetes (clear-cell type); Differentials: milia, xanthelasma, trichoepithelioma, sebaceous hyperplasia, flat warts; Treatment is cosmetic; pigment change in darker skin;",
age: "Adolescents and adults, women more often", specs: ["derm","eye"],
keywords: ["syringoma","eyelid papules","periorbital bumps","eccrine duct tumour","eruptive syringoma","Down syndrome skin","clear cell syringoma diabetes","milia differential","xanthelasma differential","CO2 laser eyelid","electrodesiccation papules","cosmetic eyelid lesions"],
related: ["eyelid-disorders","benign-skin-growths","down-child","sebaceous-hyperplasia","dermatosis-papulosa-nigra","diabetes-skin-manifestations","lipids-adult","lichen-nitidus","digital-myxoid-cyst","halo-naevus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Small, firm, skin-coloured or yellowish bumps clustered on the lower eyelids of a woman are usually syringomas: reassure (benign sweat duct growths), check lipids if they could be xanthelasma, and refer for fractional CO2 laser or fine electrodesiccation only for cosmetic reasons, warning that recurrence is common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Look</h4><p>Tiny firm papules.</p></div>
<div><h4>Site</h4><p>Lower eyelids.</p></div>
<div><h4>Who</h4><p>Women; Down.</p></div>
<div><h4>Nature</h4><p>Benign.</p></div>
<div><h4>Treat</h4><p>CO2 laser.</p></div>
<div><h4>Issue</h4><p>Recurrence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, eyelid papules are a common cosmetic complaint — distinguish from xanthelasma (yellow plaques, check lipids) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1% of population (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign adnexal tumour of intraepidermal eccrine duct.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best treatment for eruptive type.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>1–3 mm firm papules, symmetrical.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Milia, xanthelasma, trichoepithelioma, sebaceous hyperplasia, flat warts.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; biopsy if unsure; lipids if xanthelasma possible.</li></ul>
` },

{ id: "staging", title: "Syringoma tool", html: `
<p>Enter details: the tool helps sort eyelid papules.</p>
<div class="calc" data-calc="syringcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; cosmetic removal.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None effective topically.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome: common, usually leave.</li><li>Darker skin: PIH risk with laser.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Yellow soft plaques", "Xanthelasma — lipids"],["White pearls", "Milia — extraction"],["Eruptive on chest", "Biopsy; laser"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Scarring, PIH after treatment; recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Not needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Eyelid papules", [F.s("Colour, texture"), F.a, F.d("Syringoma likely?"), F.b([["Yes", F.e("Reassure; laser if wanted")], ["No", F.e("Xanthelasma/milia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing xanthelasma", "Missed dyslipidaemia", "Check lipids"],["Deep cautery", "Scars", "Fine settings"],["Promising cure", "Recurrence", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Origin?", "Eccrine duct.")}
${qa("Intern/MO", "Typical site?", "Lower eyelids.")}
${qa("Specialist", "Treatment?", "Fractional CO2 laser.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CO2 laser facial syringomas (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/10037521/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Eruptive syringoma (via search summary). <a href="https://escholarship.org/uc/item/2gz9s9s1" target="_blank" rel="noopener">eScholarship</a></li>
<li id="ref-3">Syringoma treatment review (via search summary). <a href="https://scielo.br/j/rbcp/a/r5CNd9TWm39HGfBhKwvySTm/?lang=en" target="_blank" rel="noopener">SciELO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Laser, recurrence", "<span class='warn'>Search summary</span>", "Series"],["Demographics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "syringcalc"]], "qc")}
` }
]
});
