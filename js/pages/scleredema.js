/* Scleredema — NEW (batch N-452, 22 Dec 2026). Related: systemic-sclerosis, morphoea, stiff-skin-syndrome, diabetes-skin-manifestations, amyloidosis, type-1-diabetes-adult, obesity-adult, myelodysplastic-syndromes, skin-cancer, lymphoedema. Sources (search summaries): MedlinePlus Medical Encyclopedia scleredema diabeticorum (phototherapy with careful ultraviolet exposure, topical or oral glucocorticoids, electron beam therapy, immunosuppressants and physical therapy; better blood sugar control may not improve established lesions; no cure, but treatment may improve movement and breathing); UCSF Health, Mount Sinai and UF Health patient resources (clinical diagnosis with biopsy and glycated haemoglobin; UF Health stating there is no specific treatment); PMC9724717 review (tight glycaemic control recommended despite lack of proven effectiveness on established lesions; several direct skin treatments; phototherapy sometimes failing); Der Hautarzt 10.1007/s00105-011-2150-9 case report of successful ultraviolet A1 phototherapy, noting most therapies have not proven consistently effective. The cape-like distribution with sparing of hands and face, the three types and their different courses, the need for protein electrophoresis and free light chains in every adult, the functional consequences, and the need for a deep biopsy recalled, marked. Calculator: scleredemacalc. */
registerPage({
id: "scleredema",
title: "Scleredema",
subtitle: "Reference sources and a review (via search summary): scleredema diabeticorum is a type of scleredema adultorum of Buschke linked to diabetes, the condition is rare though some clinicians think it is often missed, diagnosis is made clinically with a definite diagnosis confirmed by histopathology, and investigation includes a skin biopsy alongside blood sugar tests such as glycated haemoglobin; treatment options listed include phototherapy, in which the skin is carefully exposed to ultraviolet light, along with topical or oral glucocorticoids, electron beam therapy, immunosuppressants and physical therapy, with a note that better blood sugar control may not improve the lesions once they have developed, while another source states that there is no specific treatment; a review notes that tight glycaemic control is recommended irrespective of its lack of proven effectiveness on established skin lesions, that several direct skin treatments exist, and that phototherapy sometimes fails, which is why other options are used in those cases; a case report describes successful ultraviolet A1 phototherapy, and the same article says most of the available therapies have not proven consistently effective; the condition cannot be cured, but treatment may improve movement and breathing. Recalled: the distribution is what makes the diagnosis, and it is quite unlike scleroderma — the skin of the posterior neck, upper back and shoulders becomes woody and indurated in a symmetrical cape-like distribution with no sharp border, so the examiner cannot pinch up a fold, while the hands and face are SPARED and there is no Raynaud phenomenon, no sclerodactyly and no autoantibodies; there are three recognised types and separating them matters because they behave differently, the first following a streptococcal upper respiratory infection and usually resolving spontaneously over months to two years, the second associated with a monoclonal gammopathy or myeloma and persisting, and the third, scleredema diabeticorum, occurring in long-standing poorly controlled insulin-treated type 2 diabetes and persisting indefinitely; the practical consequence is that every adult with scleredema needs serum protein electrophoresis and free light chains looking for a paraproteinaemia, which is regularly omitted and is the one test that can uncover a treatable underlying disease, and every patient needs glucose testing; the functional harm comes from restricted neck movement and limited chest expansion, so physiotherapy and attention to respiratory function matter more than any drug, and deep biopsy is needed because the mucin and thickened collagen lie in the deep dermis that a shave biopsy misses.",
age: "Adults, occasionally children after infection", specs: ["derm","endo"],
keywords: ["scleredema","scleredema adultorum of buschke","scleredema diabeticorum","woody skin of the neck and upper back","hands and face spared","check for paraproteinaemia","post-streptococcal skin induration","cannot pinch a skin fold"],
related: ["systemic-sclerosis","morphoea","stiff-skin-syndrome","diabetes-skin-manifestations","amyloidosis","type-1-diabetes-adult","obesity-adult","myelodysplastic-syndromes","skin-cancer","lymphoedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Woody, indurated skin over the posterior neck, upper back and shoulders that cannot be pinched into a fold, with the hands and face SPARED and no Raynaud phenomenon, is scleredema — and the one test regularly omitted is serum protein electrophoresis with free light chains, because the paraproteinaemic type hides a treatable underlying disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Neck, upper back.</p></div>
<div><h4>Hands</h4><p>Spared.</p></div>
<div><h4>Fold</h4><p>Cannot pinch.</p></div>
<div><h4>Check</h4><p>Paraprotein.</p></div>
<div><h4>Also</h4><p>Glucose.</p></div>
<div><h4>Biopsy</h4><p>Must be deep.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, send serum protein electrophoresis and free light chains in every adult with scleredema, and check glucose and glycated haemoglobin. Take a DEEP biopsy — a shave biopsy misses the deep dermal mucin and thickened collagen. Physiotherapy for neck movement and chest expansion does more for function than any drug ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Three types: post-infectious, paraproteinaemic and diabetes-associated ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucin and thickened collagen accumulate in the deep dermis; glycation of collagen is implicated in the diabetes-associated type.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any treatment works; sources range from several options to none.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Symmetrical, woody, non-pitting induration of the posterior neck, upper back and shoulders, without a sharp border; the skin cannot be pinched into a fold.</li><li>Hands and face spared; no Raynaud phenomenon, sclerodactyly or autoantibodies.</li><li>Restricted neck movement and limited chest expansion; type 1 follows streptococcal infection and often resolves, types 2 and 3 persist.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Systemic sclerosis", "Hands and face involved; Raynaud phenomenon and autoantibodies"],["Scleromyxoedema", "Papules with paraproteinaemia; different histology"],["Stiff skin syndrome", "Childhood onset over buttocks and thighs; FBN1"],["Nephrogenic systemic fibrosis", "Kidney failure and gadolinium exposure"],["Eosinophilic fasciitis", "Groove sign, eosinophilia, limbs"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DEEP skin biopsy showing deep dermal mucin and thickened collagen — a shave biopsy misses it.</li><li>Serum protein electrophoresis and free light chains in every adult.</li><li>Glucose and glycated haemoglobin; antistreptolysin O titre where infection is suspected; lung function where chest expansion is limited.</li></ul>
` },

{ id: "staging", title: "Scleredema tool", html: `
<p>Note the features present: the tool classifies the type and lists the tests.</p>
<div class="calc" data-calc="scleredemacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy for neck movement and chest expansion — the measure that most helps function.${r(1,2)}</li><li>Phototherapy, particularly ultraviolet A1, has been reported successful but sometimes fails.</li><li>Topical or oral glucocorticoids, immunosuppressants and electron beam therapy have been used, none consistently effective.</li><li>Tight glycaemic control is recommended, though it may not improve established lesions; treat any underlying paraproteinaemia.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>There is no cure; treatment aims at movement and breathing.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children after streptococcal infection: usually resolves within months to two years.</li><li>Patients with paraproteinaemia: refer to haematology; the skin may follow the underlying disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Biopsy reported normal", "It was probably too shallow — repeat deeply"],["No diabetes and no infection", "Look hard for a paraprotein"],["Breathlessness on exertion", "Lung function for restricted chest expansion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Restricted movement, restrictive ventilatory defect, rarely cardiac and oesophageal involvement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly skin, function and metabolic review; haematology follow-up where a paraprotein is present.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woody induration of the neck and upper back", [F.s("Deep skin biopsy; protein electrophoresis and free light chains; glucose and glycated haemoglobin"), F.a, F.d("Paraprotein found?"), F.b([["Yes", F.e("Paraproteinaemic scleredema: haematology referral")], ["No", F.e("Post-infectious or diabetes-associated scleredema: physiotherapy and metabolic control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it scleroderma", "Wrong work-up and treatment", "Hands and face are spared here"],["Omitting protein electrophoresis", "Treatable underlying disease missed", "Send it in every adult"],["Shallow biopsy", "False reassurance", "Biopsy deeply"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which sites are typically involved?", "Posterior neck, upper back and shoulders.")}
${qa("Intern/MO", "Which test is most often omitted?", "Serum protein electrophoresis with free light chains.")}
${qa("Specialist", "Which type usually resolves?", "The post-streptococcal type.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scleredema diabeticorum (via search summary). <a href="https://medlineplus.gov/ency/article/007749.htm" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Review of scleredema (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9724717" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis by clinical findings and histopathology, treatment options including phototherapy, limits of glycaemic control, absence of cure", "<span class='warn'>Search summary</span>", "MedlinePlus/review"],["Cape-like distribution with sparing of hands and face, the three types and their courses, need for protein electrophoresis, functional consequences, deep biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scleredemacalc"]], "qc")}
` }
]
});
