/* Netherton syndrome — NEW (batch N-430, 22 Dec 2026). Related: ichthyosis, erythroderma, eczema, food-allergy, sepsis-child, moderate-acute-malnutrition, asthma-child, hyperhidrosis, palmoplantar-keratoderma, genetic-counselling. Sources (search summaries): Frontiers in Pediatrics 2021 review 10.3389/fped.2021.645259 (no specific therapy, individualised care, early diagnosis); PMC8141839; PMC pmid/40607310 (classic triad, dupilumab with IVIG and diet, IgE fall); Biologics: Targets and Therapy 2026 10.2147/BTT.S638248 (six-patient long-term dupilumab series, hypothesis-generating); J Allergy Clin Immunol Pract 2026 (PubMed 41611084 — secukinumab best for scaling, dupilumab for pruritus, temporary effects and rebound); PubMed 36694447 and PMC9822572 (paediatric dupilumab case reports). Inheritance and mechanism, neonatal barrier complications including drug absorption, eyebrow hair microscopy, ichthyosis linearis circumflexa, allergy burden, differential, practical neonatal care and prognosis recalled, marked. */
registerPage({
id: "netherton-syndrome",
title: "Netherton syndrome",
subtitle: "Reviews and case series (via search summary): a rare, severe genodermatosis caused by SPINK5 variants, which encode the LEKTI protein; the classic triad is congenital ichthyosiform erythroderma, trichorrhexis invaginata and severe atopy; a 2021 paediatric review states there are no specific therapies currently available, so management is tailored to each patient and early diagnosis matters; a 2026 six-patient retrospective series of long-term dupilumab described benefits beyond eczema control as hypothesis-generating and needing larger multicentre studies, concluding dupilumab may be a valuable long-term option where type 2 inflammation is prominent while management remains challenging; a 2026 J Allergy Clin Immunol Pract study found secukinumab most effective for scaling in scaly erythroderma while dupilumab was more effective for pruritus, and that dupilumab and infliximab effects were temporary with rebound lesions during follow-up; paediatric case reports describe dupilumab with IVIG and dietary change, with large falls in serum IgE. Recalled: autosomal recessive, about 1 in 200,000; LEKTI normally restrains kallikrein proteases in the stratum corneum, so loss of it causes over-desquamation and a leaky barrier; newborns present as \"collodion-like\" or red scaly babies with a defective barrier — hypernatraemic dehydration, temperature instability, failure to thrive, recurrent staphylococcal sepsis and skin infection, and drug absorption through the skin (topical tacrolimus and steroids can reach toxic levels, so check levels); hair shafts show trichorrhexis invaginata (\"bamboo hair\", ball-and-socket intussusception) best seen in eyebrow hairs — the diagnostic sign, which may take months to appear; later childhood — ichthyosis linearis circumflexa (migratory serpiginous plaques with a double-edged scale); severe atopy with very high IgE, eosinophilia, food allergies and anaphylaxis, asthma, angioedema; short stature, enteropathy, aminoaciduria; differential — atopic eczema, other congenital ichthyoses, immunodeficiency (Omenn, hyper-IgE syndrome), psoriasis, acrodermatitis enteropathica; diagnosis — light microscopy of eyebrow hairs, LEKTI immunostaining of skin, SPINK5 sequencing; management — intensive emollients (bland, without urea or salicylic acid in babies), careful antiseptic bathing, prompt antibiotics, nutritional support and growth monitoring, allergy assessment, avoid potent topicals and calcineurin inhibitors on large areas in infants, IVIG for recurrent infection, biologics in specialist centres; prognosis — high infant mortality, improving with age.",
age: "Newborns, children and adults", specs: ["derm","paeds","id"],
keywords: ["netherton syndrome","bamboo hair","trichorrhexis invaginata","red scaly newborn","ichthyosis linearis circumflexa","spink5","severe eczema with high ige","collodion baby failure to thrive"],
related: ["ichthyosis","erythroderma","eczema","food-allergy","sepsis-child","moderate-acute-malnutrition","asthma-child","hyperhidrosis","palmoplantar-keratoderma","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A red, scaly newborn with a leaking skin barrier — hypernatraemic dehydration, poor weight gain and repeated staphylococcal infections — who later develops migratory plaques with a double-edged scale and very high IgE has Netherton syndrome; the diagnosis is made by finding bamboo hairs (trichorrhexis invaginata) on eyebrow microscopy, and because absorbed drugs reach toxic levels through this skin, potent steroids and calcineurin inhibitors must be avoided over large areas, leaving bland emollients, infection control and nutrition as the mainstays, with biologics reserved for specialist centres.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Red and scaly.</p></div>
<div><h4>Hair</h4><p>Bamboo shafts.</p></div>
<div><h4>Gene</h4><p>SPINK5.</p></div>
<div><h4>IgE</h4><p>Very high.</p></div>
<div><h4>Risk</h4><p>Sepsis, salt loss.</p></div>
<div><h4>Careful</h4><p>Drug absorption.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a persistently red, scaly newborn who is not gaining weight needs sodium, temperature and weight monitoring and a low threshold for blood cultures and antibiotics at JDWNRH. Pluck a few eyebrow hairs and examine under the microscope — bamboo hairs confirm the diagnosis without genetic testing. Use plain emollients only ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in 200,000); high mortality in infancy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of LEKTI leaves kallikrein proteases unchecked in the stratum corneum, so corneocytes are shed too early; the barrier leaks water, salt and heat and lets allergens, microbes and drugs through.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which biologic to use; durability of dupilumab.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neonatal erythroderma and scaling, dehydration, poor growth.</li><li>Trichorrhexis invaginata (bamboo hair), sparse brittle hair.</li><li>Ichthyosis linearis circumflexa, severe atopy, very high IgE.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Severe atopic eczema", "Normal hair shafts, normal neonatal period"],["Omenn syndrome", "Lymphadenopathy, immunodeficiency, oligoclonal T cells"],["Hyper-IgE syndrome", "Cold abscesses, pneumatoceles, retained teeth"],["Other congenital ichthyoses", "Collodion membrane, no bamboo hair"],["Acrodermatitis enteropathica", "Perioral/perianal rash, low zinc"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Light microscopy of eyebrow and scalp hairs.</li><li>LEKTI immunostaining of skin; SPINK5 sequencing.</li><li>Sodium, weight, IgE, eosinophils, cultures; drug levels if topicals used.</li></ul>
` },

{ id: "staging", title: "Netherton syndrome tool", html: `
<p>Enter sodium, weight gain and IgE: the tool sets out neonatal and long-term priorities.</p>
<div class="calc" data-calc="nethcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Bland emollients; avoid urea and salicylic acid in babies.${r(1,2)}</li><li>Antiseptic bathing; prompt antibiotics for infection.</li><li>Nutrition and growth monitoring; allergy assessment.</li><li>Avoid potent topical steroids and calcineurin inhibitors over large areas; biologics in specialist centres.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Drugs are absorbed through the defective barrier — check levels when topicals are unavoidable.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: highest risk of death from sepsis and salt loss.</li><li>Children with anaphylaxis: adrenaline auto-injector and allergy plan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hypernatraemia in a red baby", "Careful rehydration, humidified care, emollients"],["Recurrent staphylococcal sepsis", "Antiseptic regimen, consider IVIG"],["No bamboo hair found", "Repeat later — it may take months to appear"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, dehydration, growth failure, anaphylaxis, chronic skin disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent in infancy; then 3–6-monthly dermatology, allergy and growth review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Erythrodermic newborn", [F.s("Sodium, weight, cultures; eyebrow hair microscopy"), F.a, F.d("Trichorrhexis invaginata seen?"), F.b([["Yes", F.e("Netherton syndrome: bland care, infection control, SPINK5 test")], ["No", F.e("Other ichthyosis or immunodeficiency work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Potent topicals over large areas", "Systemic toxicity", "Use bland emollients; check levels"],["Only examining scalp hair", "Diagnosis missed", "Pluck eyebrow hairs"],["Treating as eczema alone", "Sepsis and salt loss missed", "Monitor sodium and weight"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Diagnostic hair sign?", "Trichorrhexis invaginata (bamboo hair).")}
${qa("Intern/MO", "Why avoid potent topicals?", "They are absorbed through the defective barrier.")}
${qa("Specialist", "Gene and protein?", "SPINK5, encoding LEKTI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Netherton syndrome paediatric review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8141839" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Long-term dupilumab in Netherton syndrome (via search summary). <a href="https://www.tandfonline.com/doi/abs/10.2147/BTT.S638248" target="_blank" rel="noopener">Biologics</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, SPINK5/LEKTI, no specific therapy, biologic data", "<span class='warn'>Search summary</span>", "Reviews/series"],["Neonatal complications, hair microscopy, practical care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nethcalc"]], "qc")}
` }
]
});
