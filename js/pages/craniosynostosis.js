/* Craniosynostosis versus positional head flattening — NEW (batch N-368, 22 Dec 2026). Related: plagiocephaly-torticollis, microcephaly-macrocephaly, hydrocephalus-child, developmental-regression, cleft-child, down-child, headinjury-child, icp-child, hearing-loss, growth-monitoring. Sources (search summaries): AAFP 2004 craniosynostosis review (clinical diagnosis, differentiation from deformational plagiocephaly); UNC/Weill Cornell craniofacial booklets 2022 (sagittal commonest, metopic features, surgery timing 3–12 months); PMC11190809 2024 review. Lambdoid/coronal features, syndromes, raised ICP signs recalled, marked. Calculator: csyncalc. */
registerPage({
id: "craniosynostosis",
title: "Craniosynostosis versus positional head flattening",
subtitle: "Diagnosis is mainly clinical by an experienced craniofacial surgeon; imaging (CT) when unsure; sagittal synostosis is commonest (long narrow head), metopic gives a pointed forehead with hypotelorism; positional plagiocephaly has open sutures and is treated with tummy time, repositioning and sometimes a helmet; surgery usually in the first year (3–12 months depending on technique and suture) (AAFP 2004; craniofacial centre sources; via search summary). Recalled: Positional: parallelogram head, ear pushed forward on the flat side; Lambdoid synostosis: trapezoid head, ear pulled back; Coronal: flat forehead, raised eyebrow, harlequin eye on X-ray; Syndromic (Apert, Crouzon) with multiple sutures, raised ICP; Watch for raised ICP: papilloedema, vomiting, developmental delay;",
age: "Infants and young children", specs: ["paeds","nsurg"],
keywords: ["craniosynostosis","abnormal head shape baby","sagittal synostosis","scaphocephaly","metopic synostosis","trigonocephaly","coronal synostosis","lambdoid synostosis","positional plagiocephaly","flat head","Apert","Crouzon","helmet therapy"],
related: ["plagiocephaly-torticollis","microcephaly-macrocephaly","hydrocephalus-child","developmental-regression","cleft-child","down-child","headinjury-child","icp-child","hearing-loss","growth-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most flat heads in babies are positional (from lying on one side) with normal open sutures and improve with tummy time and changing head position, but craniosynostosis — early fusion of one or more skull sutures — produces typical shapes (a long narrow head, a pointed forehead, a flat forehead with a raised eyebrow, or a trapezoid back of head) and needs referral to a craniofacial team early in the first year, because surgery works best before 12 months and some children develop raised intracranial pressure.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>Positional flattening.</p></div>
<div><h4>Commonest CS</h4><p>Sagittal.</p></div>
<div><h4>Clue</h4><p>Shape pattern.</p></div>
<div><h4>Image</h4><p>CT if unsure.</p></div>
<div><h4>Surgery</h4><p>&lt; 12 months.</p></div>
<div><h4>Watch</h4><p>Raised ICP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, craniofacial surgery is not available locally; refer suspected craniosynostosis early through the JDWNRH paediatric/neurosurgery team for referral abroad, because the best surgical window is in the first year ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 2,000–2,500 births; 15–20% syndromic (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fused suture stops growth across it; skull grows parallel to the fused suture.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Endoscopic strip craniectomy with helmet (2–4 months) versus open vault remodelling (6–12 months).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sagittal: long, narrow head (scaphocephaly), ridge along midline.</li><li>Metopic: triangular forehead, close-set eyes.</li><li>Unicoronal: flat forehead and raised eyebrow on one side, nose deviates.</li><li>Lambdoid: flat back of head with ear pulled back and down (positional pushes ear forward).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Positional plagiocephaly/brachycephaly, microcephaly, hydrocephalus, rickets.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Head circumference chart; fontanelle and suture palpation; view from above.</li><li>Low-dose CT with 3D reconstruction if diagnosis uncertain or surgery planned.</li><li>Fundoscopy; genetic testing if multiple sutures or limb anomalies.</li></ul>
` },

{ id: "staging", title: "Head shape tool", html: `
<p>Enter findings: the tool suggests likely type and action.</p>
<div class="calc" data-calc="csyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Positional: tummy time while awake, alternate head position, treat torticollis; helmet for severe cases at 4–6 months.${r(1,2)}</li><li>Craniosynostosis: craniofacial team; surgery for skull shape and raised ICP risk.</li><li>Syndromic: airway, eyes, hearing, development.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; perioperative care by surgical team.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm babies: more positional flattening.</li><li>Late presentation (&gt; 1 year) with mild shape: often observe unless raised ICP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Flat back of head, ear forward", "Positional — repositioning"],["Long narrow head at 3 months", "Sagittal synostosis — refer now"],["Headaches, vomiting in synostosis child", "Raised ICP — urgent neurosurgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Raised ICP, visual loss, developmental delay, psychosocial effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Head circumference and shape at each visit; eyes for papilloedema.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal head shape", [F.s("View from above, palpate sutures"), F.a, F.d("Typical synostosis pattern or ridge?"), F.b([["Yes", F.e("Craniofacial referral ± CT")], ["No", F.e("Positional — repositioning")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling every flat head positional", "Missed synostosis", "Look at ear position, ridge"],["Referring at 18 months", "Lost surgical window", "Refer early"],["Ordering skull X-ray only", "Unclear result", "Clinical exam ± CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest craniosynostosis?", "Sagittal.")}
${qa("Intern/MO", "Ear position in positional plagiocephaly?", "Pushed forward on the flat side.")}
${qa("Specialist", "Head shape in metopic synostosis?", "Trigonocephaly with hypotelorism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Craniosynostosis, AAFP 2004 (via search summary). <a href="https://aafp.org/pubs/afp/issues/2004/0615/p2863.pdf" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">Craniosynostosis review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11190809/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, timing, positional care", "<span class='warn'>Search summary</span>", "AAFP, centres"],["Shape details, syndromes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "csyncalc"]], "qc")}
` }
]
});
