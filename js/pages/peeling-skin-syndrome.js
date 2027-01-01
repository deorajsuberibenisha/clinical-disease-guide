/* Peeling skin syndrome — NEW (batch N-444, 22 Dec 2026). Related: ichthyosis, palmoplantar-keratoderma, ssti-child, erythroderma, darier-disease, hailey-hailey-disease, genetic-counselling, nail-disorders, vitiligo, zinc-deficiency. Sources (search summaries): KEGG H00737 (PSS1 CDSN, PSS2 TGM5, PSS3 CHST8, PSS4 CSTA); NORD peeling skin syndrome (localised acral type at PSS2 and PSS4; generalised non-inflammatory including PSS3; CHST8 role not completely established from a single large consanguineous family; PSS1 from loss-of-function CDSN changes with erythematous migratory patches with a peeling border, pruritus and a tendency towards atopy); DermNet acral peeling skin syndrome (diagnosis by clinical features, histopathology and confirmatory TGM5 or CSTA testing; no cure, lifelong, supportive treatment, good prognosis); Dermatology Times overview (diagnosis from history and presentation of superficial peeling and blisters exacerbated by maceration, trauma or heat); PubMed 40387456. The painlessness and absence of true erosion as the distinguishing feature, the frequent misdiagnosis as staphylococcal scalded skin syndrome, triggers of the acral form, the atopic and growth consequences of the CDSN type, and practical supportive management recalled, marked. Calculator: psscalc. */
registerPage({
id: "peeling-skin-syndrome",
title: "Peeling skin syndrome",
subtitle: "Reference sources (via search summary): gene-to-subtype mapping lists PSS1 as CDSN, PSS2 as TGM5, PSS3 as CHST8 and PSS4 as CSTA, with the localised acral type at PSS2 and PSS4 and the generalised non-inflammatory group including PSS3; the role of CHST8 has not been completely established, with a homozygous missense variant reported in multiple individuals with generalised non-inflammatory peeling skin syndrome from a single large consanguineous family; PSS1 is caused by deleterious loss-of-function changes in the corneodesmosin gene CDSN and its clinical picture is the inflammatory generalised type, characterised by erythematous migratory patches with a peeling border, pruritus and a tendency towards atopy; for the acral type, diagnosis is established by a combination of suggestive clinical features, histopathological findings and confirmatory genetic testing, with genetic testing for TGM5 or CSTA pathogenic variants necessary to confirm, while diagnosis is mainly based on personal history and clinical presentation of superficial skin peeling and blisters often exacerbated by maceration, trauma or heat; there is no cure for acral peeling skin syndrome, the disease is lifelong, treatment is supportive and the prognosis is good. Recalled: the single clinical fact that makes this diagnosis is painless spontaneous peeling of the superficial skin in sheets, which the patient or parent can often lift off with a finger, leaving a non-eroded pink surface underneath — the absence of pain and of true erosion is what separates it from epidermolysis bullosa and from staphylococcal scalded skin syndrome, which is the diagnosis these children are most often given in an emergency department and treated with antibiotics they do not need; the acral form, much the commonest, shows peeling confined to the hands and feet, worse in summer, after swimming, after sweating and with friction, and children are often thought to have recurrent fungal infection or dermatitis for years; the inflammatory generalised type from CDSN loss is different and clinically important because it comes with intense itch, high IgE, food allergies, atopic disease and growth failure, so a child with severe refractory \"eczema\" from birth with peeling skin deserves genetic assessment rather than ever-stronger topical steroids; management is supportive and practical — bland emollients, avoiding friction, heat, wet work and adhesive dressings, cotton gloves and socks for manual tasks, prompt treatment of secondary bacterial infection, and clear explanation that the condition is lifelong, not infectious, not a deficiency and not the parents' fault.",
age: "Infants, children and adults", specs: ["derm","paeds"],
keywords: ["peeling skin syndrome","acral peeling skin syndrome","tgm5","cdsn corneodesmosin","painless superficial peeling","mistaken for staphylococcal scalded skin","peeling worse with heat and friction","severe eczema from birth with peeling"],
related: ["ichthyosis","palmoplantar-keratoderma","ssti-child","erythroderma","darier-disease","hailey-hailey-disease","genetic-counselling","nail-disorders","vitiligo","zinc-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Painless spontaneous peeling of the superficial skin in sheets, which can be lifted off leaving a pink non-eroded surface, is peeling skin syndrome — the absence of pain and erosion separates it from epidermolysis bullosa and from staphylococcal scalded skin syndrome, for which these children are repeatedly given antibiotics they do not need; the acral form is worst in heat, after swimming and with friction, and treatment is supportive for life.${r(1,2)}</p>
<div class="glance">
<div><h4>Peels</h4><p>Painlessly.</p></div>
<div><h4>Under</h4><p>Pink, intact.</p></div>
<div><h4>Worse</h4><p>Heat, friction.</p></div>
<div><h4>Not</h4><p>Scalded skin.</p></div>
<div><h4>Genes</h4><p>TGM5, CDSN.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with recurrent painless peeling of the hands and feet, worse in summer and after swimming, is far more likely to have this than recurrent fungal infection — the repeated courses of ${dr("clotrimazole")} and antibiotics are unnecessary. Explain that the condition is lifelong, not infectious and not a deficiency, and give practical advice on friction, heat and emollients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive group; acral type commonest ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of the proteins that hold corneocytes together lets the upper epidermis separate spontaneously, so the split is superficial and painless.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether CHST8 is an established cause.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless superficial peeling in sheets, leaving a non-eroded pink surface.</li><li>Acral type: hands and feet, worse with heat, sweating, swimming and friction.</li><li>Inflammatory generalised type: itch, high IgE, food allergy, atopy and growth failure.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Staphylococcal scalded skin syndrome", "Acutely unwell, painful, Nikolsky positive"],["Epidermolysis bullosa simplex", "Painful blisters with erosion after trauma"],["Tinea manuum or pedis", "Scaling with a border; positive microscopy"],["Atopic dermatitis", "Itch with lichenification, no sheet peeling"],["Netherton syndrome", "Bamboo hair, ichthyosis linearis circumflexa"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis supported by histology showing a subcorneal or intracorneal split.</li><li>TGM5 or CSTA testing for the acral type; CDSN for the inflammatory generalised type.</li><li>Swabs where secondary infection is suspected; IgE and growth assessment in the inflammatory type.</li></ul>
` },

{ id: "staging", title: "Peeling skin syndrome tool", html: `
<p>Enter age and note features: the tool separates the types and guides advice.</p>
<div class="calc" data-calc="psscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Bland emollients; avoid friction, heat, wet work and adhesive dressings.${r(1,2)}</li><li>Cotton gloves and socks for manual tasks; footwear that reduces rubbing.</li><li>Treat secondary bacterial infection promptly; avoid unnecessary antibiotic and antifungal courses.</li><li>In the inflammatory type, manage itch, allergy and growth with dermatology and paediatric input.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the condition; ${dr("mupirocin")} has a place only in documented secondary infection.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with the CDSN type: severe refractory "eczema" from birth deserves genetic assessment.</li><li>Manual workers and those in hot climates: plan protection rather than escalate treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeatedly treated for scalded skin syndrome", "Reassess: the peeling here is painless and the child is well"],["Years of antifungal treatment", "Reconsider the diagnosis"],["Severe atopy with peeling from birth", "Consider CDSN-related disease and refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Secondary infection, discomfort, occupational limitation; growth failure in the inflammatory type.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review, more often in the inflammatory type.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent superficial skin peeling", [F.s("Is the peeling painless with an intact pink base?"), F.a, F.d("Painless, no erosion, child well?"), F.b([["Yes", F.e("Peeling skin syndrome: supportive care, genetic confirmation, stop unnecessary antimicrobials")], ["No", F.e("Scalded skin syndrome, epidermolysis bullosa or infection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing scalded skin syndrome", "Unnecessary antibiotics and admissions", "Painless peeling in a well child"],["Repeated antifungal courses", "Delay and cost", "Recognise the pattern and triggers"],["Escalating steroids in the inflammatory type", "No benefit", "Consider CDSN disease and refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is the peeling painful?", "No — that is the key distinction.")}
${qa("Intern/MO", "Which gene underlies the commonest acral form?", "TGM5.")}
${qa("Specialist", "What marks the CDSN type?", "Inflammatory generalised disease with itch, high IgE, atopy and growth failure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NORD. Peeling skin syndrome (via search summary). <a href="https://rarediseases.org/rare-diseases/peeling-skin-syndrome/" target="_blank" rel="noopener">NORD</a></li>
<li id="ref-2">DermNet. Acral peeling skin syndrome (via search summary). <a href="https://dermnetnz.org/topics/acral-peeling-skin-syndrome" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene-to-subtype mapping, diagnostic route, supportive treatment and prognosis", "<span class='warn'>Search summary</span>", "KEGG/NORD/DermNet"],["Painlessness as the key sign, misdiagnosis patterns, triggers, CDSN phenotype consequences", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "psscalc"]], "qc")}
` }
]
});
