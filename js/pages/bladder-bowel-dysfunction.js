/* Bladder and bowel dysfunction in children (daytime wetting) — NEW (batch N-355, 22 Dec 2026). Related: enuresis-child, constipation-child, uti-child, vesicoureteric-reflux, neurogenic-bladder, neural-tube-defects, adhd, posterior-urethral-valves, labial-adhesions, child-abuse. Sources (search summaries): Pediatr Nephrol review (s00467-014-2791-x — urotherapy basic strategy; constipation treated before and during); EAU-ESPU daytime LUT conditions guideline (PubMed 32472266; uroweb chapter 13 — urotherapy initial except UTI/constipation-dominant; drugs for refractory OAB, recurrent UTI; weak evidence; ICCS terminology); PMC5332240 (BBD up to 40% of paediatric urology consults; underdiagnosed); Frontiers Pediatr 2022 (constipation 5–27%, 90% functional; bladder symptoms up to 64%; Bristol scale, diaries); PMC4240910, PMC9671946. Tests, red flags, ADHD/abuse association recalled, marked. Calculator: bbdcalc. */
registerPage({
id: "bladder-bowel-dysfunction",
title: "Bladder and bowel dysfunction in children (daytime wetting)",
subtitle: "Daytime lower urinary tract symptoms (urgency, frequency, holding, daytime wetting, recurrent UTI) with constipation. Accounts for up to 40% of paediatric urology visits (via search summary). Via search summary: First line: urotherapy — education, regular voiding, fluids, posture; Treat constipation before and throughout; Bladder and bowel diaries; Bristol stool scale; Drugs (anticholinergics) only for refractory overactive bladder (EAU-ESPU, ICCS); Recalled: Urinalysis; ultrasound (post-void residual, bladder wall); Red flags (continuous dribbling, spinal signs, poor stream) suggest ectopic ureter, neurogenic bladder or posterior urethral valves; Associated with ADHD and with abuse;",
age: "Children over 5 years", specs: ["paeds","uro","neph"],
keywords: ["bladder bowel dysfunction","daytime wetting","daytime urinary incontinence","overactive bladder child","voiding postponement","urotherapy","constipation child","recurrent UTI child","bladder diary","ICCS","EAU-ESPU","dysfunctional voiding"],
related: ["enuresis-child","constipation-child","uti-child","vesicoureteric-reflux","neurogenic-bladder","neural-tube-defects","adhd","posterior-urethral-valves","labial-adhesions","child-abuse"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A school-age child with daytime wetting, urgency, holding manoeuvres, frequent or infrequent voiding, or recurrent UTIs very often also has constipation — together called bladder and bowel dysfunction: dipstick the urine, look for red flags (continuous dribbling, poor stream, spinal or neurological signs), treat constipation thoroughly, and start urotherapy (regular timed voiding, adequate fluids, good toilet posture, diaries) before considering anticholinergic medicine for refractory overactive bladder.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pair</h4><p>Bladder + bowel.</p></div>
<div><h4>Check</h4><p>Urine dipstick.</p></div>
<div><h4>Treat</h4><p>Constipation.</p></div>
<div><h4>First line</h4><p>Urotherapy.</p></div>
<div><h4>Diary</h4><p>Bladder, stool.</p></div>
<div><h4>Red flag</h4><p>Constant dribble.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, poor school toilet facilities lead children to hold urine and stool all day; advise regular voiding breaks with teachers' support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, underdiagnosed (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rectal distension compresses bladder and alters pelvic floor; learned holding.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Order of treating wetting vs constipation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Urgency, squatting (Vincent curtsy), frequency, wet underwear, hard stools, soiling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>UTI, ectopic ureter, neurogenic bladder, PUV, diabetes (polyuria), vaginal reflux, labial adhesions.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis; frequency-volume chart; ultrasound with post-void residual; uroflowmetry.</li></ul>
` },

{ id: "staging", title: "BBD tool", html: `
<p>Enter diary data: the tool suggests a plan.</p>
<div class="calc" data-calc="bbdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Constipation treatment; urotherapy; then drugs.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Macrogol or ${dr("lactulose")}; anticholinergic (oxybutynin) for refractory OAB (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>ADHD: more BBD, needs structured routines.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Continuous dribbling in girl", "Ectopic ureter — ultrasound"],["Sacral dimple, leg signs", "Spinal MRI"],["Recurrent febrile UTI", "Ultrasound, VUR assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent UTI, VUR, renal scarring, low self-esteem.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–8 weeks with diaries.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Daytime wetting", [F.s("Dipstick; red flags?"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Ultrasound, specialist")], ["No", F.e("Treat constipation + urotherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring constipation", "Failure", "Ask/treat"],["Drugs first", "Avoidable", "Urotherapy"],["Missing constant dribble", "Missed ectopic ureter", "Ask carefully"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Linked condition?", "Constipation.")}
${qa("Intern/MO", "First line?", "Urotherapy.")}
${qa("Specialist", "Continuous dribbling girl?", "Ectopic ureter.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU-ESPU daytime LUT conditions (via search summary). <a href="https://uroweb.org/guidelines/paediatric-urology/chapter/daytime-lower-urinary-tract-conditions" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">Urotherapy review (via search summary). <a href="https://link.springer.com/article/10.1007/s00467-014-2791-x" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">BBD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5332240/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Urotherapy, constipation", "<span class='warn'>Search summary</span>", "EAU/ICCS"],["Red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bbdcalc"]], "qc")}
` }
]
});
