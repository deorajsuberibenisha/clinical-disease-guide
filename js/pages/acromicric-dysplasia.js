/* Acromicric dysplasia — NEW (batch N-451, 22 Dec 2026). Related: geleophysic-dysplasia, myhre-syndrome, short-stature, scoliosis, genetic-counselling, 3m-syndrome, microdeletion-syndromes, silver-russell-syndrome, hearing-loss, intellectual-disability-adult. Sources (search summaries): MedlinePlus Genetics acromicric dysplasia and FBN1 gene (severely short stature, short limbs, stiff joints, distinctive facial features, short hands and feet, skin thickening; normal size at birth with slow growth; unaffected intelligence and normal life expectancy; autosomal dominant; variants altering a single amino acid in the transforming growth factor beta binding-protein-like domain 5 of fibrillin-1); Marzin et al., Genet Med 2021 10.1038/s41436-020-00994-x (clinical and radiological criteria distinguishing acromicric from geleophysic dysplasia, difficulty of early accurate diagnosis, proposed management guidelines adapted to genetic findings, differing prognosis where cardiorespiratory issues are involved); PMC7336748 case report with stiff-skin-like presentation; Chinese case series mentioning recombinant human growth hormone; Klein et al. orthopaedic follow-up of nine patients (citation only). The decisive absence of cardiac and airway disease compared with geleophysic dysplasia, the facial and radiological signs, progressive joint stiffness and carpal tunnel syndrome, the contrast with Marfan syndrome, and the honest position on growth hormone recalled, marked. Calculator: acromicalc. */
registerPage({
id: "acromicric-dysplasia",
title: "Acromicric dysplasia",
subtitle: "Reference sources and studies (via search summary): the condition is characterised by severely short stature, short limbs, stiff joints and distinctive facial features, with short hands and feet, joint limitations and skin thickening; newborns are typically normal size and slow growth over time results in short stature, intelligence is typically unaffected, and life expectancy is generally normal; it is autosomal dominant, meaning one copy of the altered gene in each cell is sufficient to cause the disorder, and most variants alter a single amino acid in the transforming growth factor beta binding-protein-like domain 5 region of fibrillin-1; diagnosis relies on clinical and radiological criteria, a retrospective cohort study from Paris that distinguished this from geleophysic dysplasia used such criteria and noted that early accurate diagnosis can be difficult because the two overlap, while genetic testing confirms the FBN1 variant, and the FBN1-related acromelic group also includes geleophysic dysplasia type 2 and Weill-Marchesani syndrome type 2, all three sharing severe short stature and brachydactyly so that a family can carry the same variant yet show different phenotypes; the Paris study proposes specific guidelines for patient management adapting medical care to genetic findings and notes that prognosis, especially where cardiorespiratory issues are involved, can differ so that appropriate follow-up is needed; a case series mentions recombinant human growth hormone among treatments without efficacy details, and an orthopaedic follow-up of nine patients was seen only as a citation. Recalled: the single most useful thing about this diagnosis is what it is NOT — it sits beside geleophysic dysplasia in the same acromelic group and looks almost identical, yet it lacks the progressive cardiac valve disease and tracheal stenosis that kill children with geleophysic dysplasia, so distinguishing them is not academic but determines whether a child needs lifelong cardiac surveillance; the features are a round face with a well-defined mouth, thick lips, an upturned nose with anteverted nostrils and long eyelashes, very short broad hands with an internal notch of the second metacarpal and an internal notch of the femoral head on radiographs, which are the classic radiological signs; the joint stiffness is progressive and affects hands, elbows and hips, causing functional loss that physiotherapy and occasional surgery address, and carpal tunnel syndrome is common and often overlooked in children; despite the same gene, this condition must not be confused with Marfan syndrome, which is the opposite phenotype from the opposite kind of FBN1 variant, and families who read about FBN1 need that explained; growth hormone has been used with little evidence of benefit, and the honest position is that adult height remains very short.",
age: "Children and adults", specs: ["ortho","paeds"],
keywords: ["acromicric dysplasia","fbn1 acromelic dysplasia","severe short stature with short broad hands","progressive joint stiffness in a child","internal notch of the femoral head","distinguishing from geleophysic dysplasia","carpal tunnel syndrome in a child","normal intelligence with dysplasia"],
related: ["geleophysic-dysplasia","myhre-syndrome","short-stature","scoliosis","genetic-counselling","3m-syndrome","microdeletion-syndromes","silver-russell-syndrome","hearing-loss","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severely short stature with very short broad hands, progressive joint stiffness, thick skin, a round face with thick lips and an upturned nose, and NORMAL intelligence, is acromicric dysplasia — the point that matters is what it lacks: unlike geleophysic dysplasia it has no progressive valve disease or tracheal stenosis, so distinguishing them decides whether lifelong cardiac surveillance is needed.${r(1,2)}</p>
<div class="glance">
<div><h4>Hands</h4><p>Very short, broad.</p></div>
<div><h4>Joints</h4><p>Stiffen.</p></div>
<div><h4>Heart</h4><p>Spared.</p></div>
<div><h4>Airway</h4><p>Spared.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Gene</h4><p>FBN1.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the practical question in a very short child with short hands and stiff joints is whether this is acromicric or geleophysic dysplasia: arrange echocardiography and airway assessment once, and if both are normal and stay normal, this condition needs far less surveillance. Look for carpal tunnel syndrome, which is common and often missed in children, and explain to families that this is not Marfan syndrome despite the same gene ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant FBN1 acromelic dysplasia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Missense variants in the transforming growth factor beta binding-protein-like domain 5 of fibrillin-1 disturb microfibril function, producing a short, stiff phenotype opposite to that of Marfan syndrome.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether growth hormone helps; evidence is minimal.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Normal size at birth with progressive growth failure to severe short stature; short limbs and very short broad hands and feet.</li><li>Progressive stiffness of hands, elbows and hips; thickened skin; carpal tunnel syndrome.</li><li>Round face with well-defined mouth, thick lips, upturned nose with anteverted nostrils, long eyelashes; normal intelligence and life expectancy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Geleophysic dysplasia", "Progressive valve disease and tracheal stenosis"],["Weill-Marchesani syndrome", "Microspherophakia and lens dislocation"],["Myhre syndrome", "Fibrosis after trauma; SMAD4"],["Mucopolysaccharidosis", "Organomegaly; urine glycosaminoglycans"],["Marfan syndrome", "Tall with long limbs — the opposite FBN1 phenotype"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Radiographs for internal notch of the second metacarpal and internal notch of the femoral head — the classic signs.</li><li>FBN1 sequencing, or an acromelic dysplasia panel.</li><li>Echocardiography and airway assessment once, to separate it from geleophysic dysplasia; nerve conduction studies if carpal tunnel symptoms.</li></ul>
` },

{ id: "staging", title: "Acromicric dysplasia tool", html: `
<p>Enter height Z and age, and note features: the tool separates it from geleophysic dysplasia and sets follow-up.</p>
<div class="calc" data-calc="acromicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy for progressive joint stiffness, with surgery where function is lost.${r(1,2)}</li><li>Treat carpal tunnel syndrome, which is common and often overlooked in children.</li><li>Adapt follow-up to the genetic and clinical findings; cardiorespiratory prognosis differs within this group.</li><li>Counsel on autosomal dominant inheritance and explain the contrast with Marfan syndrome.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Growth hormone has been used without clear evidence of benefit; adult height remains very short.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: the diagnosis may not be separable from geleophysic dysplasia at first — review.</li><li>Adults: joint stiffness and nerve entrapment are the main issues.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cannot separate from geleophysic dysplasia", "Echocardiogram and airway assessment, and review over time"],["Hand pain or numbness", "Consider carpal tunnel syndrome"],["Family has read about Marfan syndrome", "Explain the opposite phenotype"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Functional loss from joint stiffness, nerve entrapment, very short adult stature.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual growth, joint and nerve review; cardiorespiratory review as the phenotype dictates.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very short child with short broad hands and stiff joints", [F.s("Radiographs for the notch signs; FBN1 sequencing; echocardiogram and airway assessment"), F.a, F.d("Cardiac valve or airway disease present?"), F.b([["Yes", F.e("Geleophysic dysplasia: scheduled cardiac and airway surveillance")], ["No", F.e("Acromicric dysplasia: joint and nerve care, lighter surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as geleophysic dysplasia", "Unnecessary lifelong surveillance", "Assess heart and airway"],["Missing carpal tunnel syndrome", "Avoidable hand dysfunction", "Ask about numbness"],["Confusing FBN1 with Marfan syndrome", "Wrong advice to the family", "Explain the opposite phenotype"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "FBN1.")}
${qa("Intern/MO", "How does it differ from geleophysic dysplasia?", "No progressive valve disease or tracheal stenosis.")}
${qa("Specialist", "Which radiological signs are classic?", "Internal notch of the second metacarpal and of the femoral head.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Acromicric dysplasia (via search summary). <a href="https://medlineplus.gov/genetics/condition/acromicric-dysplasia" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Marzin et al. Geleophysic and acromicric dysplasias: natural history and management (via search summary). <a href="https://www.nature.com/articles/s41436-020-00994-x.pdf" target="_blank" rel="noopener">Genet Med</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core features, normal intelligence and life expectancy, inheritance and variant location, diagnostic criteria and acromelic group, differing prognosis", "<span class='warn'>Search summary</span>", "MedlinePlus/Genet Med 2021"],["The decisive absence of cardiac and airway disease, facial and radiological signs, carpal tunnel syndrome, contrast with Marfan syndrome, growth hormone position", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "acromicalc"]], "qc")}
` }
]
});
