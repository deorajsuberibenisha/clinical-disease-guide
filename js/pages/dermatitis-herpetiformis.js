/* Dermatitis herpetiformis. NEW disease (batch N-66, 6 Dec 2026).
   Sources read: Merck Manual Professional, Dermatitis Herpetiformis (Daniel M. Peraza, full review Nov 2026: skin manifestation of coeliac
   disease; intensely itchy, burning papulovesicles symmetric on elbows, knees, sacrum, buttocks, occiput; vesicles excoriated; iodides
   worsen; adults 30–40, rare in Black and Asian people; perilesional biopsy with granular IgA in dermal papillae (sensitivity ~90–95%,
   specificity ~95–100%); tTG, epidermal TG, EMA IgA; all evaluated for coeliac disease; lifelong gluten-free diet definitive; dapsone 50 mg
   daily adults, 0.5 mg/kg children, relief in 2–3 days, increase weekly up to 300 mg/day, most 50–150 mg; haemolysis (check G6PD),
   methaemoglobinaemia, hepatitis, agranulocytosis, hypersensitivity syndrome, neuropathy; sulfapyridine 500 mg tds or sulfasalazine
   alternatives). MedlinePlus 001480 Dermatitis herpetiformis (usually ≥ 40; ~20% of coeliac patients have DH). NEML 2025 (dapsone 50 mg). */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "dermatitis-herpetiformis",
title: "Dermatitis Herpetiformis",
subtitle: "Fiercely itchy, burning clusters of tiny blisters on the elbows, knees and buttocks — coeliac disease showing in the skin. Biopsy beside a lesion confirms it; dapsone stops the itch in days, and a lifelong gluten-free diet treats the cause.",
age: "Adults (30–50); occasionally children", specs: ["derm", "gi"],
keywords: ["dermatitis herpetiformis", "Duhring disease", "itchy blisters elbows knees", "coeliac skin rash", "gluten rash", "dapsone", "IgA papillary dermis"],
related: ["bullous-skin", "coeliac-malabsorption", "generalised-pruritus", "lichen-planus"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Dermatitis herpetiformis is an intensely itchy, chronic autoimmune papulovesicular eruption — the skin manifestation of coeliac disease ${r(1)}.</p>
<div class="glance"><div><h4>Rash</h4><p>Symmetric itchy, burning papules and vesicles on elbows, knees, sacrum, buttocks, scalp ${r(1)}.</p></div><div><h4>Confirm</h4><p>Perilesional biopsy: granular IgA in dermal papillae; coeliac serology ${r(1)}.</p></div><div><h4>Quick relief</h4><p>${D("dapsone", "Dapsone")} 50 mg daily (check G6PD) ${r(1)}.</p></div><div><h4>Cure</h4><p>Strict lifelong gluten-free diet ${r(1)}.</p></div></div>
${box("bt", "Bhutan note", `<p>Dapsone 50 mg tablets are on the NEML 2025 (used for leprosy). Wheat, barley and rye contain gluten; rice, maize, buckwheat (common in Bumthang) and potatoes are naturally gluten-free — though buckwheat products may be mixed with wheat flour.</p>${LB.loc()}`)}` },
{ id: "overview", title: "The disease", html: `${tbl(["Feature", "Detail"], [["Link", "Coeliac disease (gluten sensitivity); about 20% of people with coeliac disease have DH " + r(1, 2)], ["Age", "Adults 30–40 (Merck), often ≥ 40 (MedlinePlus); children sometimes " + r(1, 2)], ["Ethnicity", "Rare in Black and Asian people " + r(1)], ["Triggers", "Iodides and iodine-containing preparations worsen it " + r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("DH", [F.s("Gluten → IgA against epidermal transglutaminase"), F.a, F.e("IgA deposits in dermal papillae → neutrophils → itchy vesicles")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck and MedlinePlus agree; only the typical age differs (30–40 vs ≥ 40) ${r(1, 2)}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Distribution", "Symmetric: extensor elbows and knees, sacrum, buttocks, occiput " + r(1)], ["Lesions", "Vesicles, papules, urticarial plaques; often only excoriations because vesicles rupture " + r(1)], ["Symptoms", "Intense itch and burning " + r(1)], ["Gut", "Often few gut symptoms"]])}<h3>The typical patient</h3><p>A 35-year-old man has had intensely itchy scratched papules on both elbows, knees and buttocks for months, not helped by antihistamines. Biopsy beside a lesion shows granular IgA; tTG IgA is positive. Check G6PD, start dapsone 50 mg daily and a strict gluten-free diet ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Scabies", "Burrows, finger webs, family itchy"], ["Eczema", "Flexural, scaly"], ["Bullous pemphigoid", "Older, large tense bullae"], ["Linear IgA disease", "Linear (not granular) IgA on biopsy"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Biopsy of normal-looking skin next to a lesion for direct immunofluorescence (granular IgA in dermal papillae) ${r(1)}.</li><li>IgA tTG, epidermal TG, endomysial antibodies; evaluate for coeliac disease ${r(1)}.</li><li>Before dapsone: G6PD, full blood count, liver tests ${r(1)}.</li></ul>` },
{ id: "staging", title: "Dapsone helper", html: `<div class="calc" data-calc="dhdapsone"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Strict lifelong gluten-free diet — the definitive treatment; slow to work ${r(1)}.</li><li>${D("dapsone", "Dapsone")}: adults 50 mg once daily; children 0.5 mg/kg; relief within 2–3 days; if no improvement raise weekly up to 300 mg/day; most need 50–150 mg/day ${r(1)}.</li><li>Monitor for haemolysis (highest risk after 1 month, worse in G6PD deficiency), methaemoglobinaemia, hepatitis, agranulocytosis, dapsone hypersensitivity syndrome, motor neuropathy ${r(1)}.</li><li>Dapsone intolerance: sulfapyridine 500 mg three times daily (up to 2 g three times daily) or sulfasalazine ${r(1)}.</li><li>Avoid iodides ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines (NEML 2025)", html: `${tbl(["Medicine", "NEML"], [[D("dapsone", "Dapsone"), "50 mg tablet"], [D("sulfasalazine", "Sulfasalazine"), "Check stock"]])}` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children: dapsone 0.5 mg/kg/day ${r(1)}.</li><li>G6PD deficiency: test first — haemolysis risk ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Dark urine and breathlessness 3 weeks into dapsone", "Haemolysis/methaemoglobinaemia — stop, check Hb and methaemoglobin"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Those of coeliac disease (anaemia, osteoporosis, intestinal lymphoma) and of dapsone ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>FBC and liver tests during dapsone; dietitian support; reduce dapsone as the diet takes effect ${LB.exp()}.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Itchy symmetric vesicles", [F.s("Perilesional biopsy + coeliac serology"), F.a, F.d("DH confirmed?"), F.a, F.ok("G6PD → dapsone + gluten-free diet")])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Biopsying a blister centre for IF", "Biopsy normal-looking skin next to the lesion"], ["Dapsone without G6PD check", "Test first"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Starting dose of dapsone in adult DH?", "50 mg once daily.")}${qa("Specialist", "Immunofluorescence finding?", "Granular IgA deposits in the dermal papillary tips of perilesional skin.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Peraza DM. Dermatitis Herpetiformis. Merck Manual Professional Version, full review November 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/bullous-diseases/dermatitis-herpetiformis" target="_blank" rel="noopener">merckmanuals.com</a></li><li id="ref-2">MedlinePlus Medical Encyclopedia. Dermatitis herpetiformis (article 001480). <a href="https://medlineplus.gov/ency/article/001480.htm" target="_blank" rel="noopener">medlineplus.gov</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content and dapsone doses", "<span class='pass'>Merck + MedlinePlus; NEML checked</span>"]], "qc")}` }
]
});
})();
