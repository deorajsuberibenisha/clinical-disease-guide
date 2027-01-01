/* Jeune syndrome (asphyxiating thoracic dystrophy) — NEW (batch N-454, 22 Dec 2026). Related: short-stature, scoliosis, nephronophthisis, ckd-child, genetic-counselling, cartilage-hair-hypoplasia, polycystic-liver-disease, retinitis-pigmentosa, primary-ciliary-dyskinesia, microcephalic-osteodysplastic-primordial-dwarfism. Sources (search summaries): Review of 118 published cases (renal and hepatic abnormalities in about 30%, renal failure in 38% of those with kidney involvement; renal transplantation at 10 years in a case report); Mount Sinai VEPTR cohort of 43 with Jeune or Jarcho-Levin syndrome (deaths from respiratory complications in two, renal failure in one, liver failure in one; life-threatening adverse events in 9%); Children's Hospital of Philadelphia summary of a Journal of Pediatric Orthopaedics paper (survival improved to nearly 70% against a reported 70-80% mortality without treatment, in 24 patients at a mean age of 23 months; expansions continuing until growth stops between 10 and 16 years; regular kidney and liver monitoring), flagged in the source as a press-style summary; Eur J Pediatr 10.1007/s00431-009-0991-3 follow-up protocol; Eur J Pediatr Surg 10.1055/s-0030-1267222 case report. The newborn physical picture, the constrained rather than diseased lung and the urgency of distinguishing truly lethal dysplasias, the relative improvement of the chest with growth, the trident acetabulum, and the silent renal disease requiring lifelong annual testing recalled, marked. Calculator: jeunecalc. */
registerPage({
id: "jeune-syndrome",
title: "Jeune syndrome (asphyxiating thoracic dystrophy)",
subtitle: "Reviews, a cohort and a centre resource (via search summary): a review of 118 published cases found renal and hepatic abnormalities in approximately 30% of cases, with renal failure occurring in 38% of those with kidney involvement, and a case report describes a patient who underwent renal transplantation for chronic renal failure at 10 years of age; in a study of 43 patients with Jeune or Jarcho-Levin syndrome treated with a vertical expandable prosthetic titanium rib, causes of death included respiratory complications in two, renal failure in one and liver failure in one, with an additional four of the 43, or 9%, having life-threatening adverse events; a centre summary of a Journal of Pediatric Orthopaedics paper reports that this treatment improved survival to nearly 70% compared with a 70 to 80% mortality rate without treatment, describing 24 patients at an average age of 23 months, though this is a press-style summary that should be checked against the primary paper; the same centre states that long-term outcomes for children undergoing the surgery are generally good, that expansion surgeries continue until growth stops, generally between 10 and 16 years of age, and that kidney and liver function are monitored regularly; a further paper proposes a follow-up protocol and a case report emphasises preserving thoracic function, and no analysis of renal outcomes specifically in surgically treated patients was found. Recalled: the newborn picture is unmistakable once seen — a long narrow bell-shaped chest with horizontally set short ribs, so the abdomen protrudes and the chest barely moves, with short limbs, short fingers and often postaxial polydactyly, and the baby works hard to breathe with recurrent chest infections; the critical early decision is respiratory, because the lungs are not primarily diseased but are constrained by a chest that cannot expand, so these babies look much worse than their lung parenchyma warrants and may be written off as having lethal lung disease when thoracic expansion surgery could save them — the distinction from thanatophoric dysplasia and other truly lethal skeletal dysplasias is therefore urgent and rests on radiographs and genetics; the chest narrowing characteristically IMPROVES relatively with growth in survivors, so a child who survives the first two years often breathes much better later, which is the argument for aggressive early support; the pelvis has a characteristic trident appearance of the acetabular roof on radiograph, which is the single most useful diagnostic image; and the thing that kills the survivors is the kidney, since the nephronophthisis-like tubulointerstitial disease is silent and progresses to renal failure in childhood or adolescence, so renal function must be checked at least annually for life even in a child breathing normally, along with liver function for hepatic fibrosis and retinal assessment.",
age: "Newborns, children and adolescents", specs: ["resp","ortho","neph"],
keywords: ["jeune syndrome","asphyxiating thoracic dystrophy","narrow bell-shaped chest in a newborn","trident acetabular roof","thoracic expansion surgery","chest improves with growth","silent kidney failure in a survivor","short ribs with polydactyly"],
related: ["short-stature","scoliosis","nephronophthisis","ckd-child","genetic-counselling","cartilage-hair-hypoplasia","polycystic-liver-disease","retinitis-pigmentosa","primary-ciliary-dyskinesia","microcephalic-osteodysplastic-primordial-dwarfism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with a long narrow bell-shaped chest, short horizontal ribs and a protruding abdomen has Jeune syndrome — the LUNGS are not primarily diseased, they are constrained, so these babies look worse than their lung tissue warrants and thoracic expansion surgery can save them; the chest improves relatively with growth, and what then kills survivors is silent kidney failure.${r(1,2)}</p>
<div class="glance">
<div><h4>Chest</h4><p>Narrow, bell.</p></div>
<div><h4>Ribs</h4><p>Short, flat.</p></div>
<div><h4>Pelvis</h4><p>Trident roof.</p></div>
<div><h4>Lungs</h4><p>Constrained.</p></div>
<div><h4>Later</h4><p>Chest improves.</p></div>
<div><h4>Watch</h4><p>Kidneys.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, do not write off a baby with a narrow chest as having lethal lung disease: radiograph the chest and pelvis looking for short horizontal ribs and the trident acetabular roof, because this chest improves relatively with growth and early support buys years. In every survivor, check creatinine, liver function and the retina at least yearly for life — the kidney disease gives no warning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive short-rib skeletal ciliopathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective intraflagellar transport impairs chondrocyte growth, giving short ribs and limbs, and causes tubulointerstitial kidney disease, hepatic fibrosis and retinal dystrophy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Survival figures come partly from a press summary; no renal outcome analysis of operated patients was found.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Long narrow bell-shaped chest with short horizontal ribs, protruding abdomen, poor chest movement, respiratory distress and recurrent infection.</li><li>Short limbs and fingers, often postaxial polydactyly; trident appearance of the acetabular roof on radiograph.</li><li>Renal and hepatic abnormalities in about 30%, with renal failure in 38% of those affected; retinal dystrophy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Thanatophoric dysplasia", "Truly lethal; telephone-receiver femora; FGFR3"],["Ellis-van Creveld syndrome", "Polydactyly with nail and tooth defects, heart disease"],["Short-rib polydactyly syndromes", "More severe, usually lethal"],["Cartilage-hair hypoplasia", "Sparse hair, immune defect; RMRP"],["Achondroplasia", "Normal chest; characteristic facies"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest and pelvic radiographs for short horizontal ribs and the trident acetabular roof.</li><li>Blood gas, oxygen saturation and lung function as age allows; chest imaging for infection.</li><li>Creatinine, urine concentrating ability, liver function, abdominal ultrasound and retinal assessment at diagnosis and at least annually; gene panel.</li></ul>
` },

{ id: "staging", title: "Jeune syndrome tool", html: `
<p>Enter age and creatinine and note findings: the tool sets the respiratory and surveillance plan.</p>
<div class="calc" data-calc="jeunecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Respiratory support in infancy, with referral for thoracic expansion surgery where the chest is severely constraining.${r(1,2)}</li><li>Expansion procedures continue until growth stops, generally between 10 and 16 years; life-threatening adverse events occurred in 9% of one cohort.</li><li>Prompt treatment of chest infections; vaccination; physiotherapy.</li><li>Lifelong annual kidney and liver function monitoring and retinal assessment, with renal replacement planning where function declines.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the skeletal disease; care is respiratory, surgical and surveillance-based.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: the decision not to treat should not be made on chest appearance alone.</li><li>Survivors beyond two years: the chest improves relatively; the kidney becomes the main risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby labelled lethal lung disease", "Radiograph and distinguish a constrained chest"],["Child breathing normally at 10", "Still check kidneys and liver yearly"],["Rising creatinine", "Plan renal replacement therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure and infection, chronic kidney disease, hepatic fibrosis, retinal dystrophy, surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent respiratory review in infancy; annual renal, hepatic and retinal assessment for life.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with a narrow chest and short limbs", [F.s("Chest and pelvic radiographs; blood gas; gene panel; renal, liver and retinal assessment"), F.a, F.d("Short horizontal ribs with a trident acetabular roof?"), F.b([["Yes", F.e("Jeune syndrome: respiratory support, consider thoracic expansion, lifelong organ surveillance")], ["No", F.e("Thanatophoric or another skeletal dysplasia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming lethal lung disease", "A treatable constrained chest missed", "Radiograph and seek the trident pelvis"],["Discharging a well survivor", "Silent renal failure", "Annual kidney and liver testing for life"],["Ignoring the eyes", "Retinal dystrophy missed", "Assess the retina"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What shape is the chest?", "Long, narrow and bell-shaped with short horizontal ribs.")}
${qa("Intern/MO", "Which radiographic pelvic sign helps?", "The trident appearance of the acetabular roof.")}
${qa("Specialist", "What threatens survivors?", "Progressive kidney disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Jeune syndrome overview and thoracic expansion surgery (via search summary). <a href="https://www.chop.edu/conditions-diseases/jeune-syndrome" target="_blank" rel="noopener">CHOP</a></li>
<li id="ref-2">Mortality and life-threatening events after vertical expandable prosthetic titanium rib surgery (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21465651/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Renal and hepatic frequencies, cohort mortality and adverse events, survival figures and their press-summary origin, duration of expansion surgery, monitoring advice", "<span class='warn'>Search summary</span>", "Reviews/cohort"],["Newborn physical picture, constrained rather than diseased lung, relative improvement with growth, trident acetabulum, lifelong renal surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "jeunecalc"]], "qc")}
` }
]
});
