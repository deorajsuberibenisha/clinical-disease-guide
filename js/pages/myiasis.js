/* Myiasis — NEW (batch N-289, 22 Dec 2026). Related: cutaneous-larva-migrans, wounds, pressure-ulcer, malignant-fungating-wounds, diabeticfoot-adult, elder-abuse, tetanus-adult, ssti-adult, travel-medicine, orbital-cellulitis. Sources: no search run for this topic this batch — content recalled from Francesconi F, Lupi O. Myiasis (Clin Microbiol Rev 2012), CDC DPDx Myiasis, Manson's Tropical Diseases (Chrysomya bezziana in South Asia; ivermectin use), case series of nasal and orbital myiasis in South Asia, marked. Calculator: myiasiscalc. */
registerPage({
id: "myiasis",
title: "Myiasis",
subtitle: "Infestation of living tissue by fly larvae (maggots). Forms (recalled): Furuncular: Dermatobia hominis (human botfly, Latin America) or Cordylobia anthropophaga (tumbu fly, Africa). A boil-like papule with a central pore; patients feel movement; serous discharge; Wound (traumatic) myiasis: Chrysomya bezziana (Old World screwworm, common in South and Southeast Asia including the Himalayan region), Cochliomyia (New World screwworm), and other flies. Larvae in neglected wounds, ulcers, fungating tumours, or the scalp, nose or ears of debilitated patients. Tissue destruction can be severe; Cavitary: nasal, aural, ophthalmic (ophthalmomyiasis) or oral, especially in elderly, neglected, diabetic or comatose patients. Orbital and nasal myiasis can erode into the sinuses and brain; Intestinal or urinary (accidental, rare); Risk factors: poor hygiene, open wounds, old age, immobility, diabetes, alcohol use, mental illness, homelessness, psychiatric disability, travel to the tropics. Management: Furuncular: occlude the pore (petroleum jelly, paraffin, or tape) to suffocate the larva, which then emerges or can be expressed with lateral pressure; surgical excision under local anaesthesia if needed (remove intact; do not squeeze too hard, which leaves fragments and causes inflammation); Wound myiasis: remove all larvae mechanically (forceps, irrigation), debride, and dress daily; repeat over several days. Oral ivermectin (200 micrograms/kg single dose, with or without repeat) or topical ivermectin helps with extensive or cavity myiasis (recalled). Look for an underlying cause (cancer, diabetes, neglect); Nasal, aural or orbital myiasis: urgent ENT or ophthalmology; CT to assess destruction; larval removal under anaesthesia; ivermectin; Tetanus prophylaxis; antibiotics for secondary infection; Address social care, nutrition and safeguarding (adult neglect); Prevention: wound care, covering wounds, fly control, hygiene support for vulnerable people;",
age: "All ages (elderly, neglected, debilitated people)", specs: ["derm","id","surg","ent"],
keywords: ["myiasis","maggots in wound","furuncular myiasis botfly tumbu fly","wound myiasis screwworm Chrysomya bezziana","nasal myiasis","aural myiasis ear maggots","ophthalmomyiasis orbital","ivermectin myiasis","occlusion petroleum jelly larva","neglected wound elderly","fungating tumour myiasis","tetanus prophylaxis wound larvae"],
related: ["cutaneous-larva-migrans","wounds","pressure-ulcer","malignant-fungating-wounds","diabeticfoot-adult","elder-abuse","tetanus-adult","ssti-adult","travel-medicine","orbital-cellulitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Maggots in a wound, boil-like lesion, nose, ear or eye are myiasis — remove all larvae (occlusion for furuncular, mechanical removal and debridement for wounds), consider ivermectin for extensive or cavity disease, get urgent ENT or eye review for nasal, aural or orbital involvement (CT), give tetanus prophylaxis, and address the neglect, diabetes or cancer that allowed it.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Furuncle</h4><p>Occlude.</p></div>
<div><h4>Wound</h4><p>Remove, debride.</p></div>
<div><h4>Cavity</h4><p>ENT/eye, CT.</p></div>
<div><h4>Drug</h4><p>Ivermectin.</p></div>
<div><h4>Tetanus</h4><p>Prophylaxis.</p></div>
<div><h4>Cause</h4><p>Neglect, cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Wound and nasal myiasis occur in Bhutan among elderly, bedridden or neglected people and in fungating cancers, especially in the warm monsoon months — remove larvae, debride, give ivermectin where available, refer nasal or orbital cases urgently, and involve social and community health workers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable infestation marking neglect ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Flies lay eggs in wounds or orifices; larvae feed on tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ivermectin route and dosing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Visible larvae, movement, pain, discharge, odour, bleeding.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Furuncle, abscess, tungiasis, foreign body.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; CT for cavity myiasis; glucose; wound swab if infected.</li></ul>
` },

{ id: "staging", title: "Myiasis management tool", html: `
<p>Tick findings: the tool suggests management.</p>
<div class="calc" data-calc="myiasiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Larval removal, debridement, ivermectin, tetanus.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ivermectin")}; flucloxacillin for secondary infection; tetanus vaccine/immunoglobulin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/bedridden: safeguarding.</li><li>Cancer patients: palliative wound care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elderly man, maggots in leg ulcer", "Remove, debride, ivermectin, social care"],["Nasal bleeding with larvae", "ENT urgently, CT, ivermectin"],["Boil with pore after travel", "Occlude pore, express larva"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Tissue destruction, secondary infection, intracranial spread, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily wound checks until no larvae.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Larvae found", [F.s("Site?"), F.a, F.d("Nose/ear/orbit?"), F.b([["Yes", F.e("Urgent ENT/eye, CT, ivermectin")], ["No", F.e("Remove/occlude, debride, tetanus")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Partial larval removal", "Ongoing destruction", "Repeat daily"],["Missing underlying cancer", "Delay", "Biopsy suspicious wounds"],["Ignoring neglect", "Recurrence", "Social care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define myiasis?", "Fly larvae infesting living tissue.")}
${qa("Intern/MO", "Furuncular treatment?", "Occlude pore, extract larva.")}
${qa("Specialist", "Oral drug for extensive myiasis?", "Ivermectin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Francesconi F, Lupi O. Myiasis (Clin Microbiol Rev 2012) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/22232373/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">CDC DPDx. Myiasis (recalled). <a href="https://www.cdc.gov/dpdx/myiasis/" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-3">Manson's Tropical Diseases (recalled). <a href="https://www.elsevier.com/" target="_blank" rel="noopener">Elsevier</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "myiasiscalc"]], "qc")}
` }
]
});
