/* Stress urinary incontinence in women — NEW (batch N-388, 22 Dec 2026). Related: urinary-incontinence-adult, prolapse-adult, postnatal-care, nocturia-approach, uti-adult, genitourinary-syndrome-menopause, menopause-adult, faecal-incontinence, obesity-adult, chronic-cough-adult. Sources (search summaries): NICE NG123 urinary incontinence and pelvic organ prolapse in women (digital PFM assessment, review statement on surgical SUI, 2018 mesh restriction); NICE QS77 (supervised PFMT ≥ 3 months first-line); DULOXING trial protocol (PMC7015553); NICE CG171 appendix (historical duloxetine cost-effectiveness). Symptoms, risk factors, assessment, lifestyle, PFMT regimen, oestrogen, duloxetine, surgical options, devices, urodynamics, red flags recalled, marked. Calculator: suicalc. */
registerPage({
id: "stress-urinary-incontinence",
title: "Stress urinary incontinence in women",
subtitle: "NICE NG123 and QS77 (via search summary): offer supervised pelvic floor muscle training (PFMT) of at least 3 months as first-line for stress or mixed incontinence; digital assessment to confirm pelvic floor contraction before supervised PFMT; since July 2018 a high-vigilance restriction on vaginal mesh/tape procedures for SUI and prolapse in England — NICE will not update surgical SUI recommendations. Recalled: leakage with cough, sneeze, laugh, exercise; risk factors — vaginal births, obesity, menopause, chronic cough, constipation, heavy lifting; assessment — bladder diary 3 days, urine dipstick, post-void residual if voiding symptoms, vaginal exam (prolapse, atrophy, PFM strength); lifestyle — weight loss (if BMI > 30), reduce caffeine, normal fluid intake (1.5–2 L), treat cough and constipation; PFMT ≥ 8 contractions 3 times daily; vaginal oestrogen for atrophy; duloxetine second-line if surgery not wanted (nausea); surgery after failed PFMT — colposuspension, autologous rectus fascial sling, urethral bulking agents, (mid-urethral tapes restricted in some countries); pessaries/devices; urodynamics before surgery if mixed or previous surgery; red flags — haematuria, recurrent UTI, pain, voiding difficulty, neurological symptoms, fistula (continuous leakage after obstructed labour);",
age: "Women (any age; peak after childbirth and menopause)", specs: ["uro","obg"],
keywords: ["stress urinary incontinence","leaking urine when coughing","urine leak sneezing","pelvic floor exercises","Kegel exercises","incontinence after childbirth","bladder weakness","colposuspension","urethral sling","stress incontinence women"],
related: ["urinary-incontinence-adult","prolapse-adult","postnatal-care","nocturia-approach","uti-adult","genitourinary-syndrome-menopause","menopause-adult","faecal-incontinence","obesity-adult","chronic-cough-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Leaking urine with coughing, sneezing, laughing or exercise is stress incontinence — very common after childbirth and menopause and very treatable: rule out infection, check for prolapse and red flags, keep a bladder diary, advise weight loss and treating cough and constipation, and offer supervised pelvic floor muscle training for at least 3 months (it helps most women); vaginal oestrogen, devices, duloxetine or surgery (colposuspension, fascial sling, bulking agents) come next.${r(1,2)}</p>
<div class="glance">
<div><h4>Leak with</h4><p>Cough, sneeze.</p></div>
<div><h4>Check</h4><p>Urine, prolapse.</p></div>
<div><h4>First</h4><p>PFMT ≥ 3 months.</p></div>
<div><h4>Lifestyle</h4><p>Weight, cough.</p></div>
<div><h4>Next</h4><p>Surgery/devices.</p></div>
<div><h4>Red flag</h4><p>Constant leak.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many women do not report incontinence; ask at postnatal and menopause visits, teach pelvic floor exercises at the BHU, refer to physiotherapy and gynaecology at JDWNRH or regional hospitals, and urgently refer continuous leakage after a long labour (possible obstetric fistula) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Affects about a quarter to a third of adult women to some degree (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Weak urethral support (pelvic floor, endopelvic fascia) and intrinsic sphincter deficiency: urethral pressure falls below bladder pressure during exertion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of mid-urethral mesh tapes (restricted in some countries).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Small leaks with exertion, no urgency (pure SUI).</li><li>Mixed: also urgency/urge leaks.</li><li>Prolapse symptoms (bulge, dragging).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Overactive bladder/urge incontinence, overflow (retention), fistula, UTI, neurological bladder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine dipstick/culture; bladder diary 3 days.</li><li>Vaginal exam: prolapse, atrophy, PFM strength; cough test.</li><li>Post-void residual if voiding symptoms; urodynamics before surgery if mixed/complex.</li></ul>
` },

{ id: "staging", title: "SUI tool", html: `
<p>Enter details: the tool suggests a stepwise plan.</p>
<div class="calc" data-calc="suicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle: weight loss, caffeine reduction, normal fluids, treat cough/constipation.${r(1,2)}</li><li>Supervised PFMT ≥ 3 months (≥ 8 contractions three times daily).</li><li>Vaginal oestrogen for atrophy; continence devices/pessaries.</li><li>Surgery: colposuspension, autologous sling, bulking agents; duloxetine if surgery not wanted.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Duloxetine (second-line, nausea common); vaginal oestrogen; avoid anticholinergics for pure SUI.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postnatal: PFMT in pregnancy and after birth prevents and treats.</li><li>Athletes: devices during sport.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Leaks on coughing after 3 deliveries", "Diary, PFMT, weight"],["Failed 3 months PFMT", "Urogynaecology for surgery options"],["Continuous dribbling after obstructed labour", "Fistula — refer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin irritation, social isolation, depression; surgical voiding dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months of PFMT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leak with exertion", [F.s("Dipstick, diary, exam"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Refer")], ["No", F.e("Lifestyle + PFMT 3 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Leaflet only, no supervision", "Poor technique", "Supervised PFMT"],["Anticholinergic for SUI", "Ineffective", "Classify type"],["Missing prolapse/fistula", "Wrong plan", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line treatment?", "Supervised PFMT ≥ 3 months.")}
${qa("Intern/MO", "Key initial tests?", "Urine dipstick and bladder diary.")}
${qa("Specialist", "Surgical options?", "Colposuspension, autologous sling, bulking agents.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG123 (via search summary). <a href="https://www.nice.org.uk/guidance/NG123" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE QS77 (via search summary). <a href="https://nice.org.uk/guidance/qs77/resources/urinary-incontinence-in-women-pdf-2098853147077" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PFMT, mesh restriction", "<span class='warn'>Search summary</span>", "NICE"],["Assessment, surgery, duloxetine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "suicalc"]], "qc")}
` }
]
});
