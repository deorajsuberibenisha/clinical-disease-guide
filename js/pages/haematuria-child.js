/* Haematuria in children — NEW (batch N-132, 16 Dec 2026). Related: agn-child, uti-child, nephrotic-child, hsp-child, alport-syndrome, haematuria-adult. Sources (search summaries): Approach to the child with hematuria (Pediatr Clin North Am 2019, PubMed 30454740), Kidney360 2020 (Kallash & Rheault — persistent microscopic haematuria), PMC6097192, Hospital Medicine 2021 review, NHS GGC paediatric haematuria guideline, PubMed 7800423 (glomerular clues — brown urine, casts, dysmorphic RBC, proteinuria, hypertension, renal insufficiency; non-glomerular — red urine, clots; gross haematuria series — urethrorrhagia 15%, UTI 14%, trauma 14%; post-infectious GN commonest; persistent microscopic — thin basement membrane, IgA, hypercalciuria; nephritic emergency; ~1% two positive dipsticks, one-third persist at 6 months; biopsy at 6–12 months; AAP no routine screening). Marked: Wilms tumour, HSP follow-up, tests (expert). No image used. */
registerPage({
id: "haematuria-child",
title: "Blood in the urine in children",
subtitle: "Red or brown urine in a child is frightening but usually due to infection, injury or a passing kidney inflammation after a sore throat. Brown urine with swelling and high BP is acute nephritis — an emergency. Microscopic blood found by chance usually disappears on repeat testing.",
age: "Children", specs: ["paeds","neph"],
keywords: ["haematuria child","blood in urine child","red urine child","cola urine","microscopic haematuria child","glomerulonephritis child","IgA nephropathy child"],
related: ["agn-child","uti-child","nephrotic-child","hsp-child","alport-syndrome","haematuria-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glomerular clues: <b>brown urine, RBC casts, proteinuria, high BP</b>; non-glomerular: red urine, clots (reviews).${r(1)} Haematuria with oedema, oliguria and hypertension is a <b>nephrological emergency</b>; isolated microscopic haematuria often clears on repeat testing (reviews).${r(1)}</p>
<div class="glance">
<div><h4>Colour</h4><p>Brown vs red.</p></div>
<div><h4>Check</h4><p>BP, protein.</p></div>
<div><h4>Nephritic</h4><p>Emergency.</p></div>
<div><h4>UTI</h4><p>Common.</p></div>
<div><h4>Mass</h4><p>Wilms?</p></div>
<div><h4>Microscopic</h4><p>Repeat.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Post-streptococcal glomerulonephritis after sore throat or skin sores remains common in Bhutanese children ${LB.loc()}. Urine microscopy is available at district hospitals; C3 and ASO at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (reviews)", html: `
${tbl(["Group", "Causes"], [["Glomerular", "Post-infectious GN, IgA, HSP, Alport/thin membrane"],["Non-glomerular", "UTI, trauma, stones/hypercalciuria, urethrorrhagia, anomalies, tumour"]])}
` },

{ id: "patho", title: "Glomerular vs not", html: `
<p>Dysmorphic cells and casts indicate glomerular bleeding (reviews).</p>
` },

{ id: "conflicts", title: "Screening", html: `
<p>Routine screening urinalysis is no longer recommended (AAP via summary).</p>
` },

{ id: "presentation", title: "History", html: `
<ul><li>Recent sore throat/skin sores, cold, trauma, dysuria, rash, joint pain, family history, deafness ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Red urine without blood", html: `
${tbl(["Cause", "Clue"], [["Beetroot, rifampicin", "Dipstick negative"],["Myoglobin/haemoglobin", "Dipstick +, no RBC"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [["Urine microscopy, culture", "All"],["Urine protein:creatinine", "Glomerular"],["Creatinine, C3, ASO", "Nephritic"],["Ultrasound", "Non-glomerular, mass, trauma"]])}
` },

{ id: "staging", title: "Haematuria tool", html: `
<p>Choose type and tick features: the tool suggests the source and next steps (reviews).</p>
<div class="calc" data-calc="haemchild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Nephritic: fluid/salt restriction, ${dr("furosemide")}, BP control, admit ${LB.exp()}.</li><li>UTI: antibiotics (see uti-child).</li><li>Persistent: nephrology (reviews).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("benzylpenicillin"), "Strep eradication in PSGN " + LB.exp()],[dr("nifedipine"), "Hypertension " + LB.exp()]])}
` },

{ id: "populations", title: "Adolescents", html: `
<p>Exercise and menstruation cause transient positive dipsticks ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["8-year-old, cola urine, puffy eyes, BP 140/90, sore throat 2 weeks ago", "PSGN — admit"],
["Visible haematuria with each cold", "IgA — refer"],
["Dipstick 1+ blood at school check", "Repeat ×2"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, hypertensive encephalopathy, CKD in persistent glomerular disease ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat urinalysis and BP until normal; HSP — 6 months ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematuria in a child", [F.s("BP, oedema, protein"), F.a, F.b([["Nephritic", F.e("Admit")], ["Red, clots", F.e("Culture, ultrasound")], ["Isolated micro", F.e("Repeat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Missing BP", "Hypertensive encephalopathy", "Measure"],
["Antibiotics for every haematuria", "Missed GN", "Culture first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest childhood GN?", "Post-infectious (review).")}
${qa("Intern/MO", "Glomerular clues?", "Brown urine, casts, proteinuria, high BP.")}
${qa("Specialist", "When biopsy?", "Persistent 6–12 months (review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Approach to the child with hematuria (PubMed 30454740); Kallash & Rheault, Kidney360 2020; NHS GGC paediatric haematuria guideline; PubMed 7800423 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Approach"],
["Tests, Wilms", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "haemchild"]], "qc")}
` }
]
});
