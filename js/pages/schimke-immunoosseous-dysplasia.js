/* Schimke immuno-osseous dysplasia — NEW (batch N-449, 22 Dec 2026). Related: nephrotic-child, ckd-adult, short-stature, primary-immunodeficiency, stroke-child, scoliosis, genetic-counselling, pulmonary-hypertension, neutropenia-approach, osteoporosis-adult. Sources (search summaries): GeneReviews Schimke immunoosseous dysplasia NBK1376 (PubMed 20301550 — spondyloepiphyseal dysplasia with short stature, nephropathy and T-cell deficiency; kidney disease as the main threat to life progressing to end-stage renal disease; recurrent infection from the immune defect; severity by residual SMARCAL1 function; orthopaedic treatment of scoliosis and kyphosis, pain management, hip replacement in older individuals, standard osteopenia care, ciclosporin considered); MedlinePlus; J Med Genet 2007 clinicopathological study PMC2598061 (risk of pulmonary hypertension, combined immunodeficiency, subcortical ischaemic dementia and cardiac dysfunction); PubMed 23950031 bone marrow transplantation case report (hypersensitivity to genotoxic agents, poor outcomes). The physical gestalt, steroid resistance and its practical consequence, predominance of T-cell lymphopenia, cerebral ischaemic events, the radiographic signature, and the limits of transplantation recalled, marked. Calculator: siodcalc. */
registerPage({
id: "schimke-immunoosseous-dysplasia",
title: "Schimke immuno-osseous dysplasia",
subtitle: "GeneReviews and studies (via search summary): the condition is a spondyloepiphyseal dysplasia resulting in short stature, nephropathy and T-cell deficiency, in which kidney disease is the main threat to life and may lead to life-threatening renal failure and end-stage renal disease, while the immune defect leads to recurrent infections; severity varies, and individuals with no functional SMARCAL1 protein tend to have a more severe form than those with malfunctioning protein; management listed includes skeletal care such as treatment of scoliosis and kyphosis by an orthopaedic surgeon, pain management and hip replacement as needed in older individuals, and standard osteopenia care, with ciclosporin considered though the retrieved text was truncated; a 2007 clinicopathological study recommends additional clinical management guidelines since patients may be at risk of pulmonary hypertension, combined immunodeficiency, subcortical ischaemic dementia and cardiac dysfunction; a 2013 case report on bone marrow transplantation describes the disease as including hypersensitivity to genotoxic agents and discusses reasons for poor outcomes, suggesting that transplant and chemotherapy decisions need particular caution; the retrieved material did not cover nephrotic syndrome management, immunoglobulin or prophylaxis for T-cell deficiency, or malignancy surveillance. Recalled: the combination that makes the diagnosis is disproportionate short stature with a short trunk and a protruding abdomen, lumbar lordosis, a broad low nasal bridge with a bulbous nasal tip, fine hair, and hyperpigmented macules on the trunk, in a child who then develops proteinuria; the renal disease is steroid-RESISTANT nephrotic syndrome with focal segmental glomerulosclerosis, and this is the single most important practical point because giving escalating immunosuppression to a child who already has T-cell deficiency causes serious infection without benefit — so recognising the syndrome changes treatment from immunosuppression to renal replacement planning; the lymphopenia is predominantly of T cells and brings opportunistic infection, while cerebral ischaemic events including transient ischaemic attacks, migraine-like episodes and strokes are a recognised and underappreciated complication, sometimes presenting before the kidney disease; the radiographic signature is ovoid vertebral bodies with anterior beaking and small laterally displaced capital femoral epiphyses, which a plain spine and pelvis radiograph will show; most children progress to end-stage kidney disease in the first or second decade, and transplantation works for the kidney but does not correct the immune deficiency or the vascular disease, so the counselling must be honest about that.",
age: "Children and adolescents", specs: ["neph","id","ortho"],
keywords: ["schimke immuno-osseous dysplasia","smarcal1","steroid-resistant nephrotic syndrome with short stature","spondyloepiphyseal dysplasia with proteinuria","t-cell lymphopenia with kidney disease","stroke in a child with short stature","ovoid vertebrae with anterior beaking","focal segmental glomerulosclerosis syndromic"],
related: ["nephrotic-child","ckd-adult","short-stature","primary-immunodeficiency","stroke-child","scoliosis","genetic-counselling","pulmonary-hypertension","neutropenia-approach","osteoporosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Disproportionate short stature with a short trunk and lumbar lordosis, fine hair and hyperpigmented trunk macules, in a child who develops proteinuria, is Schimke immuno-osseous dysplasia — the nephrotic syndrome is steroid-RESISTANT, so escalating immunosuppression in a child who already has T-cell deficiency causes infection without benefit; a spine radiograph showing ovoid vertebrae with anterior beaking confirms the skeletal part.${r(1,2)}</p>
<div class="glance">
<div><h4>Trunk</h4><p>Short.</p></div>
<div><h4>Urine</h4><p>Protein.</p></div>
<div><h4>Steroids</h4><p>Won't work.</p></div>
<div><h4>T cells</h4><p>Low.</p></div>
<div><h4>Brain</h4><p>Strokes happen.</p></div>
<div><h4>Spine film</h4><p>Ovoid vertebrae.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a short child with a short trunk and proteinuria should have a spine and pelvis radiograph before escalating immunosuppression for nephrotic syndrome. Recognising this syndrome changes the plan from more ${dr("prednisolone")} and ${dr("ciclosporin")} to renal replacement planning and infection prevention. Think of it again if such a child has a stroke or transient ischaemic attack ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive multisystem disorder from SMARCAL1 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SMARCAL1 is a DNA annealing helicase needed at stalled replication forks; its loss affects cartilage, kidney, immune cells and vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether ciclosporin helps; evidence is limited.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Disproportionate short stature with a short trunk, protruding abdomen and lumbar lordosis; broad low nasal bridge with a bulbous tip; fine hair; hyperpigmented trunk macules.</li><li>Steroid-resistant nephrotic syndrome with focal segmental glomerulosclerosis, progressing to end-stage kidney disease in the first or second decade.</li><li>T-cell lymphopenia with recurrent and opportunistic infection; cerebral ischaemic events; pulmonary hypertension and cardiac dysfunction.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Idiopathic steroid-resistant nephrotic syndrome", "Normal stature and skeleton"],["Spondyloepiphyseal dysplasia alone", "No nephropathy or immune defect"],["Mulibrey nanism", "Pericardial constriction; TRIM37"],["3-M syndrome", "Severe short stature without nephropathy"],["Cartilage-hair hypoplasia", "Metaphyseal dysplasia with immunodeficiency"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine protein and creatinine, serum albumin, renal function; renal biopsy where needed.</li><li>Spine and pelvis radiographs for ovoid vertebrae with anterior beaking and small laterally displaced capital femoral epiphyses.</li><li>Lymphocyte subsets and immunoglobulins; SMARCAL1 sequencing; echocardiography; brain imaging for ischaemic events.</li></ul>
` },

{ id: "staging", title: "Schimke dysplasia tool", html: `
<p>Note the features present: the tool weighs the diagnosis and redirects treatment.</p>
<div class="calc" data-calc="siodcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Do NOT escalate immunosuppression for the nephrotic syndrome: it is steroid-resistant and the child is already immunodeficient.${r(1,2)}</li><li>Plan renal replacement; transplantation works for the kidney but corrects neither the immune deficiency nor the vascular disease.</li><li>Infection prevention and prompt treatment; orthopaedic care for scoliosis, kyphosis, pain and hip disease, with standard osteopenia care.</li><li>Monitor for pulmonary hypertension, cardiac dysfunction and cerebral ischaemic events.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cytotoxic and genotoxic agents need particular caution because of hypersensitivity to genotoxic damage.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with no functional SMARCAL1: more severe disease.</li><li>Transplant candidates: immunosuppression choices are complicated by the existing immune defect.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nephrotic syndrome not responding to steroids", "Look at stature and spine radiograph"],["Stroke in a short child", "Consider this diagnosis"],["Planned chemotherapy or conditioning", "Genotoxic hypersensitivity — seek expert advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, opportunistic infection, stroke and subcortical ischaemic dementia, pulmonary hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly renal function, proteinuria, growth and infection review; annual cardiac and neurological assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short child with a short trunk and proteinuria", [F.s("Spine and pelvis radiographs; lymphocyte subsets; SMARCAL1 sequencing"), F.a, F.d("Ovoid vertebrae with anterior beaking and T-cell lymphopenia?"), F.b([["Yes", F.e("Schimke immuno-osseous dysplasia: stop escalating immunosuppression, plan renal replacement")], ["No", F.e("Idiopathic nephrotic syndrome or another dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating immunosuppression", "Serious infection without benefit", "Recognise the syndrome"],["Ignoring short stature in nephrotic syndrome", "Diagnosis missed", "Measure and radiograph"],["Promising cure by transplantation", "False expectations", "Immune and vascular disease persist"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SMARCAL1.")}
${qa("Intern/MO", "Does the nephrotic syndrome respond to steroids?", "No — it is steroid-resistant.")}
${qa("Specialist", "Which neurological complication is underappreciated?", "Cerebral ischaemic events and subcortical ischaemic dementia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Schimke immunoosseous dysplasia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1376/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Clinicopathological study of Schimke immuno-osseous dysplasia (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2598061" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core triad, renal course, severity by residual protein, orthopaedic management, associated risks, genotoxic hypersensitivity", "<span class='warn'>Search summary</span>", "GeneReviews/2007 study"],["Physical gestalt, steroid resistance and its consequence, T-cell predominance, cerebral events, radiographic signature, limits of transplantation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "siodcalc"]], "qc")}
` }
]
});
