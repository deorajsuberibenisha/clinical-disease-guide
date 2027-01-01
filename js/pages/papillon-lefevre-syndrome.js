/* Papillon–Lefèvre syndrome — NEW (batch N-429, 22 Dec 2026). Related: palmoplantar-keratoderma, tooth-development-anomalies, necrotising-gingivitis-noma, gingival-enlargement, liverabscess-adult, pachyonychia-congenita, hyperhidrosis, ichthyosis, oral-lesions, genetic-counselling. Sources (search summaries): Papillon-Lefèvre syndrome reviews (PMC4507741 / Clin Cosmet Investig Dent 10.2147/CCIDE.S76080 — keratolytics with oral retinoids, periodontal strategy, amoxicillin with metronidazole, early extraction); "Papillon-Lefèvre syndrome: from then until now" 10.20517/2573-0002.2018.22; PMC11096607 and PMC11337848 (CTSC-related periodontal disorders, Haim–Munk as allelic variant); 2024 comprehensive paediatric review (extraction of primary teeth with antibiotics, removable partial denture); Nature BDJ s41432-023-00932-1; J Transl Med 2024. Prevalence and consanguinity, age of onset and tooth loss timeline, liver abscess and other associations, neutrophil mechanism, differential including hypophosphatasia, investigations and long-term dental plan recalled, marked. Calculator: plefcalc. */
registerPage({
id: "papillon-lefevre-syndrome",
title: "Papillon–Lefèvre syndrome",
subtitle: "Reviews (via search summary): rare autosomal recessive disorder caused by variants in CTSC, which encodes cathepsin C; CTSC variants are also associated with other disorders of severe periodontal disease including Haim–Munk syndrome and aggressive periodontitis, and Haim–Munk syndrome is considered an allelic variant of Papillon–Lefèvre syndrome; skin treatment includes keratolytics such as urea and/or salicylic acid combined with oral retinoids, with acitretin evidence limited to individual cases; periodontal management is directed at halting periodontal destruction by eliminating the reservoir of causative organisms, using conventional periodontal treatment, oral hygiene instruction, antiseptic mouth rinses and systemic antibiotics, with active gingivitis treated by combined amoxicillin and metronidazole; early extraction of periodontally involved permanent teeth has been considered a treatment to preserve alveolar bone, and local debridement and/or systemic antibiotics alone or combined have shown only transient improvement; a 2024 comprehensive review concludes that extraction of primary teeth with antibiotics is a successful strategy and a removable partial denture the best option for paediatric patients; most evidence is case series and narrative reviews with no head-to-head trials. Recalled: about 1–4 per million; consanguinity is common; onset between ages 1 and 4 — well-demarcated red scaly thickening of palms and soles (often spreading to knees, elbows and dorsa) appearing at the same time as severe gum inflammation; the primary teeth erupt normally then are lost by about age 5, and permanent teeth follow by the mid-teens unless treated, so patients can be edentulous as teenagers; other features — pyogenic liver abscess (a recognised and serious association), recurrent pyoderma, nail dystrophy, intracranial calcification of the choroid plexus and dura, hyperhidrosis with malodour; neutrophil and immune function is abnormal because cathepsin C activates serine proteases in neutrophils; differential — Haim–Munk (with arachnodactyly, acro-osteolysis and onychogryphosis), other keratodermas with periodontitis, hypophosphatasia (low alkaline phosphatase, loss of primary teeth with intact roots), acrodermatitis enteropathica, Langerhans cell histiocytosis, leukaemia; investigations — dental panoramic radiograph (alveolar bone loss), CTSC testing, alkaline phosphatase to exclude hypophosphatasia, neutrophil count, liver ultrasound if febrile; management — intensive oral hygiene with an oral health team from diagnosis, chlorhexidine rinses, scaling, antibiotic courses around extractions, retinoids for skin and possibly for periodontal preservation, dentures then implants in adulthood, genetic counselling.",
age: "Children (onset age 1–4) and adults", specs: ["derm","paeds","dental"],
keywords: ["papillon lefevre syndrome","thick palms and soles with gum disease","premature loss of teeth child","aggressive periodontitis child","cathepsin c ctsc","haim munk","teeth fall out young child keratoderma","liver abscess keratoderma"],
related: ["palmoplantar-keratoderma","tooth-development-anomalies","necrotising-gingivitis-noma","gingival-enlargement","liverabscess-adult","pachyonychia-congenita","hyperhidrosis","ichthyosis","oral-lesions","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young child whose palms and soles turn thick and red at the same time as the gums become severely inflamed, and who then loses the baby teeth by about age 5, has Papillon–Lefèvre syndrome — a cathepsin C (CTSC) defect that cripples neutrophil function; intensive dental care from the moment of diagnosis, antibiotic courses (amoxicillin with metronidazole) around extractions, chlorhexidine and oral retinoids can preserve bone and delay edentulism, and any fever needs a liver ultrasound because pyogenic liver abscess is a recognised complication.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Thick palms/soles.</p></div>
<div><h4>Gums</h4><p>Severe disease.</p></div>
<div><h4>Teeth</h4><p>Lost by 5.</p></div>
<div><h4>Gene</h4><p>CTSC.</p></div>
<div><h4>Watch</h4><p>Liver abscess.</p></div>
<div><h4>Act</h4><p>Dental team now.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child losing teeth early with thick palms and soles needs urgent referral to dental services at JDWNRH — intensive hygiene and ${dr("amoxicillin")} with ${dr("metronidazole")} around treatment can save alveolar bone. Ask about consanguinity, check alkaline phosphatase to exclude hypophosphatasia, and arrange liver ultrasound for any unexplained fever ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–4 per million; commoner where consanguinity is frequent (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cathepsin C normally activates neutrophil serine proteases; without it, neutrophils cannot control periodontal pathogens, so aggressive periodontitis destroys alveolar bone, while keratinocyte protease imbalance causes the keratoderma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether retinoids protect the periodontium; timing of extractions.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Red scaly thickening of palms and soles from age 1–4, spreading to knees and elbows.</li><li>Severe gingivitis, deep pockets, mobile teeth; primary teeth lost by about age 5.</li><li>Hyperhidrosis and malodour; recurrent pyoderma; occasional liver abscess.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Haim–Munk syndrome", "Arachnodactyly, acro-osteolysis, onychogryphosis"],["Hypophosphatasia", "Low alkaline phosphatase, teeth shed with intact roots"],["Acrodermatitis enteropathica", "Perioral and perianal rash, low zinc"],["Langerhans cell histiocytosis", "Bone lesions, rash, biopsy"],["Leukaemia", "Gingival infiltration, blood film"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Panoramic dental radiograph (alveolar bone loss).</li><li>CTSC genetic testing; alkaline phosphatase; full blood count.</li><li>Liver ultrasound if febrile; skin swabs if infected.</li></ul>
` },

{ id: "staging", title: "Papillon–Lefèvre tool", html: `
<p>Enter age and teeth lost: the tool sets dental and medical priorities.</p>
<div class="calc" data-calc="plefcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Intensive oral hygiene, scaling, chlorhexidine rinses from diagnosis.${r(1,2)}</li><li>${dr("amoxicillin")} with ${dr("metronidazole")} for active disease and around extractions.</li><li>Keratolytics (urea, salicylic acid) and oral retinoid for skin.</li><li>Dentures in childhood, implants in adulthood; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Retinoids are teratogenic and need monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings: examine and test (autosomal recessive).</li><li>Teenagers: denture and implant planning, psychological support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever with right upper quadrant pain", "Liver ultrasound — pyogenic abscess"],["All primary teeth lost", "Dentures; protect permanent teeth with intensive care"],["Poor adherence to hygiene", "Dental team support, family education"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Edentulism, liver abscess, recurrent skin infection, psychosocial effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly dental review; yearly dermatology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with keratoderma and gum disease", [F.s("Dental radiograph, alkaline phosphatase, CTSC test"), F.a, F.d("Alveolar bone loss with normal alkaline phosphatase?"), F.b([["Yes", F.e("Papillon–Lefèvre: intensive dental care, antibiotics, retinoid")], ["No", F.e("Consider hypophosphatasia and other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating the skin only", "Teeth lost", "Dental referral at diagnosis"],["Missing hypophosphatasia", "Wrong management", "Check alkaline phosphatase"],["Ignoring fever", "Liver abscess missed", "Ultrasound early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two key features?", "Palmoplantar keratoderma and early severe periodontitis.")}
${qa("Intern/MO", "Which antibiotics are used?", "Amoxicillin with metronidazole.")}
${qa("Specialist", "Gene and protein?", "CTSC, encoding cathepsin C.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Papillon-Lefèvre syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4507741" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Papillon-Lefèvre syndrome: from then until now (via search summary). <a href="https://doi.org/10.20517/2573-0002.2018.22" target="_blank" rel="noopener">Journal</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CTSC, Haim–Munk, antibiotics, extraction strategy", "<span class='warn'>Search summary</span>", "Reviews"],["Timeline of tooth loss, liver abscess, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "plefcalc"]], "qc")}
` }
]
});
