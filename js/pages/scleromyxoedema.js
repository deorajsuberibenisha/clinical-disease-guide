/* Scleromyxoedema — NEW (batch N-453, 22 Dec 2026). Related: systemic-sclerosis, scleredema, morphoea, myeloma-adult, amyloidosis, stiff-skin-syndrome, juvenile-dermatomyositis, lymphoedema, intellectual-disability-adult, skin-cancer. Sources (search summaries): Front Immunol 2023 case report 10.3389/fimmu.2022.1099918 and PMC9880447 (no standardised treatment guidelines; options of steroids, melphalan, retinoids, cyclophosphamide, high-dose intravenous immunoglobulin, thalidomide and stem cell transplantation; almost invariable monoclonal gammopathy, typically immunoglobulin G lambda; dose of 2 g/kg per month over a four to five day cycle with infusions every six weeks to maintain remission, in a patient unresponsive to steroids, retinoids and thalidomide); Blackford/Plymouth series of three (low-level highly basic immunoglobulin G lambda paraprotein with sustained cutaneous and extracutaneous response to high-dose immunoglobulin, including ureteric stricture, vocal strength and dysphagia; severe neuromuscular complications after a two-month treatment break, improving with more frequent infusions but needing oral corticosteroids for worsening myopathy); PMC3712821. The papular and sclerodermoid skin picture with leonine facies and the doughnut sign, the four diagnostic criteria including exclusion of thyroid disease, the dermato-neuro syndrome as the lethal complication needing emergency treatment, the systemic features, and the irrelevance of paraprotein size recalled, marked. Calculator: scleromyxcalc. */
registerPage({
id: "scleromyxoedema",
title: "Scleromyxoedema",
subtitle: "Case reports and reviews (via search summary): there are no standardised treatment guidelines as yet, and options listed include steroids, melphalan, retinoids, cyclophosphamide, high-dose intravenous immunoglobulin, thalidomide and stem cell transplantation; the disease is almost always accompanied by the presence of a monoclonal gammopathy, typically of the immunoglobulin G lambda type; a series of three patients reported that each had relatively low levels of a highly basic immunoglobulin G lambda paraprotein and each demonstrated a sustained response of both cutaneous and extracutaneous disease to high-dose intravenous immunoglobulin, with improvements including ureteric stricture, vocal strength and dysphagia; in another report, after an unplanned two-month break from treatment severe neuromuscular complications developed, which improved initially with more frequent infusions but oral corticosteroids were required to treat worsening myopathy; a 2023 case report of a 45-year-old woman who had not responded to steroids, retinoids and thalidomide used a dose of 2 g/kg per month over a four to five day treatment cycle, the authors recommending that immunoglobulin be administered every six weeks to maintain remission; the evidence is limited to case reports and small series and prospective comparative studies are still needed. Recalled: the skin picture is characteristic and quite different from scleroderma — firm waxy flesh-coloured or reddish papules 2 to 3 mm across in dense linear arrays, most obvious on the glabella, behind the ears, on the neck, forearms and hands, with the skin between them diffusely indurated and thickened, producing deep longitudinal furrowing of the forehead and glabella that is called the leonine facies, and a characteristic doughnut sign over the proximal interphalangeal joints with a central depression ringed by a raised rim; the diagnosis rests on four criteria that should be checked deliberately, namely the generalised papular and sclerodermoid eruption, the histological triad of dermal mucin deposition with fibroblast proliferation and fibrosis, a monoclonal gammopathy, and the ABSENCE of thyroid disease, since thyroid disease must be excluded because mucinosis also occurs there; the complication that kills, and the reason this chapter matters, is the dermato-neuro syndrome, an abrupt encephalopathy with fever, seizures and coma that can occur at any time including during remission and is frequently fatal if not treated urgently with high-dose immunoglobulin and corticosteroids, so any fever or confusion in such a patient is an emergency rather than an infection to be investigated slowly; dysphagia, proximal myopathy, arthropathy and restrictive lung disease complete the systemic picture, and the paraprotein is usually small and stable, so its size should not be used to judge whether treatment is needed.",
age: "Adults, usually middle-aged", specs: ["derm","neuro","rheum"],
keywords: ["scleromyxoedema","lichen myxoedematosus","waxy papules with leonine facies","doughnut sign over finger joints","igg lambda paraprotein with skin thickening","dermato-neuro syndrome","fever and confusion in a skin disease","intravenous immunoglobulin for mucinosis"],
related: ["systemic-sclerosis","scleredema","morphoea","myeloma-adult","amyloidosis","stiff-skin-syndrome","juvenile-dermatomyositis","lymphoedema","intellectual-disability-adult","skin-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Firm waxy 2-3 mm papules in linear arrays on the glabella, ears, neck and hands, with diffusely thickened skin between them producing deep forehead furrows, is scleromyxoedema — almost always with an immunoglobulin G lambda paraprotein; and any fever, confusion or seizure in such a patient is the dermato-neuro syndrome, an emergency needing high-dose immunoglobulin and corticosteroids, not a slow infection work-up.${r(1,2)}</p>
<div class="glance">
<div><h4>Papules</h4><p>Waxy, linear.</p></div>
<div><h4>Face</h4><p>Deep furrows.</p></div>
<div><h4>Fingers</h4><p>Doughnut sign.</p></div>
<div><h4>Blood</h4><p>IgG lambda.</p></div>
<div><h4>Thyroid</h4><p>Must be normal.</p></div>
<div><h4>Emergency</h4><p>Fever, confusion.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, write the warning in the notes and tell the patient and family: sudden fever, confusion or seizure in scleromyxoedema is the dermato-neuro syndrome, which is often fatal without urgent high-dose ${dr("ivig")} and corticosteroids. It can happen even during remission. Check thyroid function at diagnosis, since mucinosis also occurs in thyroid disease ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A generalised papular mucinosis almost always with a paraprotein ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dermal mucin deposition with fibroblast proliferation and fibrosis; the paraprotein's role is unexplained but the disease responds to treatments directed at it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No standardised treatment guidelines exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm waxy flesh-coloured or reddish 2-3 mm papules in dense linear arrays on glabella, postauricular skin, neck, forearms and hands, with diffuse induration between them.</li><li>Leonine facies from deep longitudinal forehead and glabellar furrowing; doughnut sign over the proximal interphalangeal joints.</li><li>Dysphagia, proximal myopathy, arthropathy, restrictive lung disease; dermato-neuro syndrome with fever, seizures and coma.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Systemic sclerosis", "Raynaud phenomenon, autoantibodies, nailfold changes"],["Scleredema", "Neck and upper back; no papules"],["Nephrogenic systemic fibrosis", "Kidney failure and gadolinium exposure"],["Thyroid-associated mucinosis", "Abnormal thyroid function — must be excluded"],["Amyloidosis", "Congo red positive; macroglossia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skin biopsy for dermal mucin with fibroblast proliferation and fibrosis.</li><li>Serum protein electrophoresis, immunofixation and free light chains; bone marrow examination where indicated.</li><li>THYROID FUNCTION, which must be normal for the diagnosis; swallow assessment, creatine kinase, lung function.</li></ul>
` },

{ id: "staging", title: "Scleromyxoedema tool", html: `
<p>Note the criteria met and any neurological change: the tool confirms the diagnosis and flags the emergency.</p>
<div class="calc" data-calc="scleromyxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-dose ${dr("ivig")}, typically 2 g/kg per month over a four to five day cycle, with maintenance infusions about every six weeks.${r(1,2)}</li><li>Corticosteroids where myopathy worsens; thalidomide, retinoids, melphalan, cyclophosphamide and stem cell transplantation have been used.</li><li>Do not interrupt treatment casually — severe neuromuscular deterioration followed a two-month break in a reported patient.</li><li>Treat dermato-neuro syndrome as an emergency with high-dose immunoglobulin and corticosteroids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>The paraprotein is usually small and stable; its size should not decide whether treatment is needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients in remission: the dermato-neuro syndrome can still occur.</li><li>Patients with dysphagia or hoarseness: these improved with immunoglobulin in reported cases.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever and confusion", "Treat as dermato-neuro syndrome immediately"],["Small paraprotein", "Does not mean mild disease"],["Abnormal thyroid function", "Reconsider the diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dermato-neuro syndrome with coma and death, aspiration from dysphagia, myopathy, restrictive lung disease, progression to myeloma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review with paraprotein, muscle and swallowing assessment; continuous treatment rather than interrupted courses.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Waxy papules with thickened skin and a paraprotein", [F.s("Skin biopsy; protein electrophoresis and immunofixation; THYROID FUNCTION"), F.a, F.d("Mucin with fibroblast proliferation, a paraprotein and normal thyroid function?"), F.b([["Yes", F.e("Scleromyxoedema: high-dose immunoglobulin with maintenance; warn about dermato-neuro syndrome")], ["No", F.e("Systemic sclerosis, scleredema or thyroid mucinosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating fever and confusion slowly", "Dermato-neuro syndrome is often fatal", "Treat immediately"],["Omitting thyroid function", "A diagnostic criterion unmet", "Check it"],["Stopping treatment when the skin improves", "Severe relapse", "Maintain infusions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which paraprotein is typical?", "Immunoglobulin G lambda.")}
${qa("Intern/MO", "What is the dermato-neuro syndrome?", "Abrupt encephalopathy with fever, seizures and coma.")}
${qa("Specialist", "Which condition must be excluded to meet the criteria?", "Thyroid disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Scleromyxoedema with monoclonal gammopathy treated with intravenous immunoglobulin (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9880447/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Scleromyxoedema: response to high-dose intravenous immunoglobulin (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3712821" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Absence of guidelines, treatment options, paraprotein type, immunoglobulin dosing and maintenance, deterioration after a treatment break", "<span class='warn'>Search summary</span>", "Case reports/series"],["Skin morphology with leonine facies and doughnut sign, the four diagnostic criteria, dermato-neuro syndrome as an emergency, systemic features, irrelevance of paraprotein size", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scleromyxcalc"]], "qc")}
` }
]
});
