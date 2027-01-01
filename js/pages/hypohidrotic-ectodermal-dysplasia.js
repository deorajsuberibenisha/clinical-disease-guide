/* Hypohidrotic ectodermal dysplasia — NEW (batch N-429, 22 Dec 2026). Related: tooth-development-anomalies, hyperhidrosis, eczema, ichthyosis, hair-loss, dry-eye, genetic-counselling, periodic-fever-child, dental-caries, nail-disorders. Sources (search summary): GeneReviews Hypohidrotic ectodermal dysplasia NBK1112 (PubMed 20301291 — gene proportions EDA/EDAR/EDARADD/WNT10A, dental radiographs, hyperthermia risk and environmental strategies, at-risk relative testing, pregnancy advice, dental treatment and implant age, wigs); PMC5086375 (paediatric prosthetic case); NIH rare diseases entry. Triad and prevalence, carrier female findings, full clinical feature list, sweat pore assessment, heat-avoidance measures, eye/nose/chest care, counselling and ectodysplasin replacement trials recalled, marked. Calculator: hedcalc. */
registerPage({
id: "hypohidrotic-ectodermal-dysplasia",
title: "Hypohidrotic ectodermal dysplasia",
subtitle: "GeneReviews (via search summary): usually X-linked when caused by EDA variants; a heterozygous EDA variant confirms the diagnosis in females; other causes are EDAR, EDARADD and WNT10A, with EDA about 50–60% of cases, EDAR about 10–15%, EDARADD about 2–3% and WNT10A 15–20%; dental radiographs show how many teeth are missing and help diagnose mildly affected people; reduced sweating drives overheating, and affected people must learn environmental strategies to control temperature until the individual or family gains experience with environmental modification; overheating can be life-threatening when hyperthermia causes serious health problems; genetic testing of at-risk relatives allows early diagnosis and protective measures, especially to avoid hyperthermia; affected women at risk of hyperthermia should not become overheated during pregnancy; dental treatment from restorations to dentures should begin at an early age; dental implants in the anterior mandible have proved successful only from age 7 or above, and implants in adults can support appearance and function; wigs or special hair-care formulas may help sparse, dry hair. Recalled: classic triad — hypohidrosis (few or no sweat glands), hypotrichosis (sparse, fine, fair hair) and hypodontia (few, widely spaced, conical \"peg\" teeth); about 1 in 5,000–20,000 births; affected boys severe, carrier girls variable (patchy sweating along Blaschko lines, some missing teeth); presentation — unexplained recurrent fevers in infancy with no infection (often investigated repeatedly), heat collapse in hot weather, dry skin, eczema, periorbital wrinkling and hyperpigmentation, saddle nose, full lips, thick frontal bossing, absent or scanty eyebrows and lashes, dry eyes from absent meibomian glands, thick nasal crusting and blockage, hoarseness and recurrent chest infections from absent mucous glands, reduced saliva with early dental caries; diagnosis — sweat test or skin biopsy counting sweat pores, dental radiographs, gene panel; management — avoid heat (cool clothing, water spray, air conditioning, wet vest, frequent drinks, school exemption from sport in heat), prompt tepid sponging for fever, dentures from age 2–3 with implants later, artificial tears, saline nasal spray and humidification, emollients and eczema care, wigs, speech therapy, psychological support, genetic counselling (X-linked — sons of carriers 50% risk); fetal/newborn ectodysplasin replacement therapy has been trialled; prognosis good with heat precautions but infant deaths from hyperthermia still occur.",
age: "Newborns, children and adults", specs: ["derm","paeds","ent"],
keywords: ["hypohidrotic ectodermal dysplasia","anhidrotic ectodermal dysplasia","cannot sweat child","unexplained fever baby no infection","missing teeth sparse hair","peg shaped teeth","eda gene","heat intolerance child"],
related: ["tooth-development-anomalies","hyperhidrosis","eczema","ichthyosis","hair-loss","dry-eye","genetic-counselling","periodic-fever-child","dental-caries","nail-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with repeated unexplained high fevers and no infection, dry skin, sparse fair hair and few, peg-shaped teeth has hypohidrotic ectodermal dysplasia — usually an X-linked EDA defect, so sweat glands, hair follicles and tooth buds never form; the fevers are heat, not sepsis, and the single most important treatment is active cooling and heat avoidance, alongside dentures from the toddler years (implants from about age 7), artificial tears, nasal saline and genetic counselling for the family.${r(1,2)}</p>
<div class="glance">
<div><h4>Sweat</h4><p>Absent.</p></div>
<div><h4>Fever</h4><p>From heat.</p></div>
<div><h4>Teeth</h4><p>Few, conical.</p></div>
<div><h4>Hair</h4><p>Sparse, fine.</p></div>
<div><h4>Gene</h4><p>EDA (X-linked).</p></div>
<div><h4>Key</h4><p>Keep cool.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with recurrent fevers and no source who cannot sweat should be examined for sparse hair and missing teeth before another course of antibiotics. Practical cooling — light clothing, water spray, wet cloths, shade, frequent drinks, no sport in the heat — prevents deaths; arrange dental assessment at JDWNRH and counsel the family about X-linked inheritance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 5,000–20,000 births; boys affected most severely (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ectodysplasin A signalling (EDA–EDAR–EDARADD, or WNT10A) is needed for ectodermal appendages to form, so sweat glands, hair, teeth and mucous glands are absent or reduced.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age for implants; role of replacement therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Heat intolerance, recurrent unexplained fever, no sweating.</li><li>Sparse hair and eyebrows, periorbital wrinkling and pigmentation, saddle nose.</li><li>Few conical teeth, dry eyes and nose, hoarseness, recurrent chest infection.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other ectodermal dysplasias", "Nails or sweating preserved, gene panel"],["Incontinentia pigmenti", "Blistering then swirled pigmentation, females"],["Atopic eczema", "Normal sweating, normal teeth"],["Recurrent infection/immunodeficiency", "Positive cultures, immune tests"],["Ichthyosis", "Scaling, normal teeth and hair"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Count sweat pores (skin biopsy/pilocarpine test); dental radiographs.</li><li>Gene panel (EDA, EDAR, EDARADD, WNT10A).</li><li>Eye assessment; chest imaging if recurrent infection.</li></ul>
` },

{ id: "staging", title: "Ectodermal dysplasia tool", html: `
<p>Enter age and number of teeth and note sweating: the tool sets out heat and dental priorities.</p>
<div class="calc" data-calc="hedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Heat avoidance and active cooling; written school plan.${r(1,2)}</li><li>Dental care from toddler years; dentures, implants from about age 7.</li><li>Artificial tears, saline nasal spray, humidification, emollients.</li><li>Wigs, speech therapy, genetic counselling and carrier testing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics only for proven infection — most fevers are thermal.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier women in pregnancy: avoid overheating.</li><li>Infants: highest risk of fatal hyperthermia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever of 40°C in hot weather", "Cool actively first, then assess for infection"],["Severe caries in a toddler", "Early paediatric dental care, dentures"],["Carrier mother with patchy sweating", "Confirm with EDA testing, counsel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperthermia and death in infancy, dental and speech problems, eye surface damage, psychosocial effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly dental, eye and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with recurrent unexplained fever", [F.s("Ask about sweating; examine hair and teeth"), F.a, F.d("Absent sweating with sparse hair or missing teeth?"), F.b([["Yes", F.e("Hypohidrotic ectodermal dysplasia: cooling plan, gene test")], ["No", F.e("Continue infection and immunodeficiency work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating thermal fever as sepsis", "Repeated antibiotics, diagnosis missed", "Ask whether the child sweats"],["Waiting for adult teeth", "Nutrition, speech and self-esteem suffer", "Dentures from age 2–3"],["No written school plan", "Heat collapse at school", "Cooling and activity plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the triad.", "Hypohidrosis, hypotrichosis and hypodontia.")}
${qa("Intern/MO", "Why the fevers?", "Inability to sweat, so heat is not lost.")}
${qa("Specialist", "Commonest gene?", "EDA (X-linked).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Hypohidrotic ectodermal dysplasia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1112/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Prosthetic management in a child with HED (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5086375" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and proportions, hyperthermia risk, dental timing", "<span class='warn'>Search summary</span>", "GeneReviews"],["Triad, prevalence, full features, cooling measures", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hedcalc"]], "qc")}
` }
]
});
