/* Nasal vestibulitis and nasal furunculosis — NEW (batch N-279, 22 Dec 2026). Related: cavernous-sinus-thrombosis, skin-abscess-adult, ssti-adult, mrsa-infection, nasal-septum-disorders, epistaxis-adult, orbital-cellulitis, allergic-rhinitis, ssti-child, dm-adult. Sources: no search run for this topic this batch — content recalled from NICE CKS Boils, carbuncles and staphylococcal carriage; IDSA 2014 skin and soft tissue infection guideline; ENT texts (Scott-Brown) on nasal vestibulitis and furunculosis; oncology reviews of EGFR-inhibitor nasal vestibulitis, marked. Calculator: vestibcalc. */
registerPage({
id: "nasal-vestibulitis",
title: "Nasal vestibulitis and nasal furunculosis",
subtitle: "Infection or inflammation of the nasal vestibule, the skin-lined entrance of the nostril. Nasal vestibulitis is a diffuse superficial infection (crusting, soreness, fissuring); nasal furunculosis is a deep infection of a hair follicle (a boil). Both are usually caused by Staphylococcus aureus (MRSA in some settings). Common and usually minor. Risk factors: nose picking, plucking nasal hairs, frequent nose blowing (rhinitis, colds), nasal piercing, diabetes, immunosuppression, chemotherapy (EGFR inhibitors, taxanes), nasal cannula oxygen or CPAP, intranasal drug use. Features: tender red nostril, crusting, swelling at the tip; a furuncle forms a painful pustule or abscess, with possible cellulitis of the nasal tip and upper lip. Danger: the nose and upper lip lie in the facial \"danger triangle\", where veins drain via the ophthalmic veins to the cavernous sinus. Rare complications: cavernous sinus thrombosis (headache, fever, proptosis, ophthalmoplegia, chemosis), orbital cellulitis, septal abscess. Management (recalled): Mild vestibulitis: warm compresses, stop picking or plucking, topical antibiotic ointment (mupirocin or fusidic acid, 2–3 times daily for 5–7 days); petroleum jelly for dryness; Furunculosis or spreading cellulitis: add oral anti-staphylococcal antibiotic (flucloxacillin or cefalexin; co-amoxiclav; doxycycline or co-trimoxazole if MRSA risk; clindamycin if penicillin allergy) for 5–10 days; warm compresses; analgesia; Do not squeeze a nasal boil. Incision and drainage only if a fluctuant abscess, by an experienced clinician; Admit with IV antibiotics and imaging if systemically unwell, extensive facial cellulitis, eye signs or neurological signs (cavernous sinus thrombosis), or septal swelling (septal abscess needs drainage); Recurrent cases: decolonisation (nasal mupirocin, chlorhexidine body wash), check glucose, treat underlying rhinitis;",
age: "Children and adults", specs: ["ent","derm","id"],
keywords: ["nasal vestibulitis","nasal furunculosis","nasal boil","Staphylococcus aureus nose","danger triangle face","cavernous sinus thrombosis nasal boil","mupirocin nasal","nose picking infection","septal abscess","recurrent nasal boils decolonisation","EGFR inhibitor nasal vestibulitis","nostril crusting soreness"],
related: ["skin-abscess-adult","ssti-adult","mrsa-infection","nasal-septum-disorders","epistaxis-adult","orbital-cellulitis","allergic-rhinitis","ssti-child","dm-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A sore, crusted or swollen nostril is usually staphylococcal vestibulitis or a nasal boil — use warm compresses and topical mupirocin/fusidic acid, add oral anti-staphylococcal antibiotics for a furuncle or cellulitis, never squeeze, and admit urgently for IV antibiotics and imaging if fever with facial spread, eye signs or headache suggests cavernous sinus thrombosis or orbital cellulitis; decolonise recurrent cases.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>S. aureus.</p></div>
<div><h4>Mild</h4><p>Topical mupirocin.</p></div>
<div><h4>Boil</h4><p>Oral antibiotic.</p></div>
<div><h4>Don't</h4><p>Squeeze.</p></div>
<div><h4>Danger</h4><p>Cavernous sinus.</p></div>
<div><h4>Recurrent</h4><p>Decolonise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, treat nasal boils at BHUs with warm compresses and oral cloxacillin or flucloxacillin per the national formulary; refer urgently to hospital any patient with fever, eye swelling, double vision or severe headache ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common minor infection with rare serious complications ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Staphylococcal carriage in vestibule; minor trauma allows invasion; valveless facial veins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Topical vs oral treatment threshold.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Tender red nostril, crusts, pustule.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Herpes simplex, impetigo, rhinophyma, lupus vulgaris, basal/squamous cell carcinoma (non-healing), granulomatosis with polyangiitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Swab if recurrent/MRSA risk; glucose; CT/MRI if complications.</li></ul>
` },

{ id: "staging", title: "Nasal vestibulitis helper", html: `
<p>Tick findings: the tool suggests treatment level.</p>
<div class="calc" data-calc="vestibcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Topical ± oral antibiotics; urgent care for red flags.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("mupirocin")}; ${dr("coamoxiclav")}; ${dr("doxycycline")}; ${dr("cotrimoxazole")} (MRSA risk).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chemotherapy (EGFR inhibitors): emollients, topical antibiotics.</li><li>Diabetes: higher risk; check control.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Crusted sore nostril, afebrile", "Topical mupirocin, stop picking"],["Nasal tip boil with lip cellulitis", "Oral flucloxacillin/co-amoxiclav"],["Boil + fever, proptosis, headache", "Admit, IV antibiotics, MRI — cavernous sinus thrombosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cellulitis, septal abscess, orbital cellulitis, cavernous sinus thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not improving in 48–72 h; non-healing lesion → biopsy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sore swollen nostril", [F.s("Red flags?"), F.a, F.d("Fever/eye/neuro signs?"), F.b([["Yes", F.e("Admit, IV antibiotics, imaging")], ["No", F.e("Topical ± oral antibiotic, compresses")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Squeezing nasal boil", "Venous spread", "Warm compresses"],["Missing septal abscess", "Saddle nose", "Inspect septum"],["Non-healing 'vestibulitis'", "Missed cancer", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual organism?", "Staphylococcus aureus.")}
${qa("Intern/MO", "Why the 'danger triangle'?", "Venous drainage to cavernous sinus.")}
${qa("Specialist", "Recurrent cases?", "Decolonisation, check diabetes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CKS. Boils, carbuncles and staphylococcal carriage (recalled, not searched). <a href="https://cks.nice.org.uk/topics/boils-carbuncles-staphylococcal-carriage/" target="_blank" rel="noopener">NICE CKS</a></li>
<li id="ref-2">Stevens DL, et al. IDSA SSTI guideline (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/24973422/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">StatPearls. Nasal vestibulitis (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, management, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "vestibcalc"]], "qc")}
` }
]
});
