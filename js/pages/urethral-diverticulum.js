/* Female urethral diverticulum — NEW (batch N-294, 22 Dec 2026). Related: dyspareunia-approach, urinary-incontinence-adult, uti-adult, vaginal-discharge-approach, haematuria-adult, dysuria-approach, bladder-stones, urethral-stricture, benign-cervical-lesions, genitourinary-syndrome-menopause. Sources: no search run this batch — recalled from Campbell-Walsh Urology (female urethral diverticulum), AUA Update series, EAU Female non-neurogenic LUTS guideline (2022), Greenwell TJ et al. (MRI and surgical series, recurrence ~10%), marked. Calculator: udivcalc. */
registerPage({
id: "urethral-diverticulum",
title: "Female urethral diverticulum",
subtitle: "A periurethral sac connected to the urethra, usually arising from infected, obstructed periurethral (Skene's) glands. Typically found in women aged 30–60 (recalled; AUA/EAU texts). Classic \"3 Ds\": dysuria, dyspareunia and post-void dribbling. Also recurrent UTIs, frequency, urgency, pain, an anterior vaginal wall mass (tender; pus may be expressed from the meatus), haematuria and incontinence. It is often misdiagnosed for years as recurrent UTI or interstitial cystitis. Complications: stones within the diverticulum, and carcinoma (rare: adenocarcinoma). Diagnosis: MRI pelvis (gold standard: shows configuration, e.g. circumferential or saddle-shaped); transvaginal or translabial ultrasound; cystourethroscopy; VCUG has lower sensitivity. Differential: Skene's gland cyst or abscess, Gartner duct cyst, vaginal wall cyst, urethral caruncle, prolapse, urethral carcinoma, leiomyoma. Management: Asymptomatic: observe; Symptomatic: transvaginal diverticulectomy (excise the sac, close the urethra in layers, consider a Martius flap). Risks: stress urinary incontinence, urethrovaginal fistula, recurrence (10–20%), stricture; Treat UTI before surgery; consider concurrent anti-incontinence surgery in selected patients; Pregnancy: defer surgery; aspirate if painful;",
age: "Adult women", specs: ["uro","obg"],
keywords: ["urethral diverticulum female","three Ds dysuria dyspareunia dribbling","anterior vaginal wall mass","recurrent UTI women misdiagnosis","post-void dribbling","Skene's gland","MRI pelvis urethral diverticulum","transvaginal diverticulectomy","Martius flap","urethrovaginal fistula","urethral caruncle differential","stress incontinence after diverticulectomy"],
related: ["dyspareunia-approach","urinary-incontinence-adult","uti-adult","vaginal-discharge-approach","haematuria-adult","dysuria-approach","bladder-stones","urethral-stricture","benign-cervical-lesions","genitourinary-syndrome-menopause"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A woman with dysuria, dyspareunia and post-void dribbling, recurrent UTIs and a tender anterior vaginal wall swelling may have a urethral diverticulum — examine (pus from the meatus on pressure), image with MRI, observe if asymptomatic, and refer for transvaginal diverticulectomy if symptomatic, with counselling about incontinence, fistula and recurrence.${r(1,2,3)}</p>
<div class="glance">
<div><h4>3 Ds</h4><p>Dysuria, dyspareunia, dribble.</p></div>
<div><h4>Exam</h4><p>Anterior wall mass.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Missed</h4><p>As recurrent UTI.</p></div>
<div><h4>Treat</h4><p>Diverticulectomy.</p></div>
<div><h4>Risks</h4><p>SUI, fistula.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women with recurrent UTI and dyspareunia should have a vaginal examination looking for an anterior wall mass before repeated antibiotic courses; MRI is available at JDWNRH for confirmation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed, prevalence ~1–6% in symptomatic women (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Periurethral gland obstruction → abscess → rupture into urethral lumen → epithelialised sac.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Concurrent sling at diverticulectomy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dysuria, dyspareunia, dribbling, pain, mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Skene's cyst, Gartner cyst, caruncle, prolapse, carcinoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Examination, urine culture, MRI pelvis, cystourethroscopy.</li></ul>
` },

{ id: "staging", title: "Urethral diverticulum tool", html: `
<p>Tick features: the tool estimates likelihood and advises.</p>
<div class="calc" data-calc="udivcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observation or diverticulectomy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nitrofurantoin")}/${dr("cefalexin")} for UTI episodes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: defer surgery.</li><li>Postmenopausal: consider carcinoma if solid component.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6 UTIs/year, painful sex", "Vaginal exam, MRI"],["Solid component on MRI", "Biopsy — carcinoma"],["Leakage after surgery", "SUI assessment; fistula exclusion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stones, carcinoma, fistula, incontinence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-op voiding and continence review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent UTI + dyspareunia", [F.s("Vaginal exam"), F.a, F.d("Anterior wall mass?"), F.b([["Yes", F.e("MRI; urology")], ["No", F.e("Other causes of recurrent UTI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless antibiotics", "Missed diagnosis", "Examine"],["Relying on VCUG", "Low sensitivity", "MRI"],["Incision and drainage only", "Fistula", "Formal excision"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Dysuria, dyspareunia, dribbling.")}
${qa("Intern/MO", "Best imaging?", "MRI pelvis.")}
${qa("Specialist", "Operation?", "Transvaginal diverticulectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Campbell-Walsh Urology (recalled, not searched). <a href="https://www.elsevier.com/" target="_blank" rel="noopener">Elsevier</a></li>
<li id="ref-2">EAU. Female non-neurogenic LUTS guideline (recalled). <a href="https://uroweb.org/" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-3">Greenwell TJ et al. Urethral diverticulum series (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "udivcalc"]], "qc")}
` }
]
});
