/* Newborn skin: common rashes and when to worry — NEW (batch N-258, 22 Dec 2026). Related: newborn-examination, neolocal-child, birthmarks, miliaria, infantile-haemangioma, neosepsis-child, neonatal-thrombocytopenia, epidermolysis-bullosa, ssti-child, rash-approach. Sources: no search run for this topic this batch — content recalled from standard neonatal dermatology references (Rook's, AAP Red Book neonatal HSV, NICE NG195 neonatal infection), BAD patient information, and safeguarding guidance on bruising in non-mobile infants (NICE CG89), marked. Calculator: neorashcalc. */
registerPage({
id: "neonatal-rashes",
title: "Newborn skin: common rashes and when to worry",
subtitle: "Most newborn rashes are benign and self-limiting. Recognise them to reassure parents, and identify the few serious ones. Benign: Erythema toxicum neonatorum: about 50% of term babies, days 1–3. Blotchy erythema with central yellow-white papules or pustules; spares palms and soles; eosinophils on smear; resolves in a week; Transient neonatal pustular melanosis: present at birth, more common in darker skin. Fragile pustules leaving pigmented macules with a collarette; Milia: white pinpoint papules on the nose (Epstein pearls on the palate); Miliaria (crystallina or rubra): heat or overwrapping. Cool the baby; Neonatal acne (cephalic pustulosis): weeks 2–4; Seborrhoeic dermatitis (cradle cap); Sucking blisters; Mongolian blue spots (congenital dermal melanocytosis): very common in Asian babies; document to avoid confusion with bruising; Naevus simplex (salmon patch, \"stork bite\"); Harlequin colour change; cutis marmorata (mottling when cold); Physiological desquamation (post-term); Serious (urgent assessment): Vesicles or pustules in clusters, especially with fever or lethargy: neonatal HSV (IV aciclovir after swabs and LP), varicella; Pustules with spreading erythema, or bullae: staphylococcal infection, bullous impetigo, SSSS; Candida (satellite lesions in the nappy area); Petechiae or purpura: sepsis, thrombocytopenia (NAIT), congenital infection (\"blueberry muffin\": CMV, rubella, toxoplasma; or leukaemia); Widespread blistering: epidermolysis bullosa; Collodion membrane: ichthyosis; Port-wine stain on the forehead or eyelid: Sturge–Weber; Rapidly growing haemangioma; Bruising in a non-mobile infant: safeguarding;",
age: "Newborns (first 4 weeks)", specs: ["neo","derm"],
keywords: ["newborn rash","erythema toxicum neonatorum","transient neonatal pustular melanosis","milia","miliaria newborn","neonatal acne","Mongolian blue spot","salmon patch stork bite","neonatal herpes vesicles","staphylococcal scalded skin newborn","blueberry muffin rash","petechiae newborn"],
related: ["neolocal-child","birthmarks","miliaria","infantile-haemangioma","neosepsis-child","neonatal-thrombocytopenia","epidermolysis-bullosa","ssti-child","rash-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most newborn rashes are harmless — erythema toxicum, pustular melanosis, milia, miliaria, neonatal acne, blue spots, salmon patches; urgently assess clustered vesicles (HSV → IV aciclovir), spreading pustules/bullae (staph), petechiae or purpura (sepsis, low platelets, congenital infection) and unexplained bruises in a non-mobile baby.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Day 1–3</h4><p>Erythema toxicum.</p></div>
<div><h4>At birth</h4><p>Pustular melanosis.</p></div>
<div><h4>Asian</h4><p>Blue spots.</p></div>
<div><h4>Vesicles</h4><p>HSV!</p></div>
<div><h4>Petechiae</h4><p>Sepsis/platelets.</p></div>
<div><h4>Bruise</h4><p>Safeguarding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Mongolian blue spots are present in most Bhutanese newborns — record them at the newborn check; overwrapping in winter causes miliaria; traditional oils may cause irritation or infection ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reassure most; recognise the dangerous few ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immature skin, maternal hormones, eccrine duct blockage, infection.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Minimal — classification consistent.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>See tool.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection, vascular lesions, genodermatoses, NAI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Usually none; swab/PCR vesicles; FBC, cultures if unwell.</li></ul>
` },

{ id: "staging", title: "Newborn rash tool", html: `
<p>Tick features: the tool suggests the likely rash and urgency.</p>
<div class="calc" data-calc="neorashcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; urgent pathway for red flags.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")} IV (suspected HSV); ${dr("cloxacillin")} (staph); emollients.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: fragile skin, infection risk.</li><li>Darker skin: pustular melanosis, blue spots.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 2, blotchy red with pustules, well", "Erythema toxicum — reassure"],["Day 8, vesicle cluster on scalp", "Neonatal HSV — swab, LP, IV aciclovir"],["Bruise on cheek, 6-week-old", "Safeguarding assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed sepsis/HSV; unnecessary treatment of benign rashes.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Benign: none; haemangiomas monitored.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn rash", [F.s("Baby well? Red flags?"), F.a, F.d("Vesicles, purpura, bullae, bruising?"), F.b([["Yes", F.e("Urgent assessment")], ["No", F.e("Benign rash — reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling HSV 'erythema toxicum'", "Death/disability", "Vesicles = swab"],["Blue spots mistaken for abuse", "Distress", "Document at birth"],["Antibiotics for erythema toxicum", "Unnecessary", "Recognise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest newborn rash?", "Erythema toxicum.")}
${qa("Intern/MO", "Clustered vesicles?", "Treat as HSV.")}
${qa("Specialist", "Blueberry muffin?", "Congenital infection or leukaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neonatal dermatology review (recalled, not searched). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470212/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">NICE NG195. Neonatal infection (recalled). <a href="https://www.nice.org.uk/guidance/ng195" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE CG89. Child maltreatment — bruising in non-mobile infants (recalled). <a href="https://www.nice.org.uk/guidance/cg89" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rash types, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "neorashcalc"]], "qc")}
` }
]
});
