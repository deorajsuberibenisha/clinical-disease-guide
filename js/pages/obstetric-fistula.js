/* Obstetric fistula (vesicovaginal and rectovaginal fistula) — NEW (batch N-162, 22 Dec 2026). Related: labour-preg, perineal-tears, urinary-incontinence-adult, faecal-incontinence, prolapse-adult, uti-adult, depression-adult. Sources (search summaries): WHO recommendation on duration of bladder catheterisation after surgical repair of simple obstetric urinary fistula (2018): 7–10 days as alternative to longer (practice 5–42 days; low–moderate evidence); simple = VVF from obstructed labour; complex excluded. WHO/AFRO manual obstetric fistula (Making Pregnancy Safer): cause prolonged obstructed labour; prevention — family planning, skilled birth attendance, basic and emergency obstetric care; classification annex. ICS fistula algorithm: Goh, WHO or Tafesse classification; review — prognostic value poor to fair. Early catheter after obstructed labour (2–4 weeks for small fresh fistula), dye test, iatrogenic fistula after caesarean/hysterectomy, social reintegration recalled, marked. Calculator: fistcheck. */
registerPage({
id: "obstetric-fistula",
title: "Obstetric fistula (vesicovaginal and rectovaginal fistula)",
subtitle: "An obstetric fistula is a hole between the vagina and bladder or rectum, usually caused by prolonged obstructed labour, leaving the woman constantly leaking urine or faeces. It is preventable with family planning, skilled birth attendance and timely caesarean section. Early bladder catheterisation may let small fistulas heal; most need surgical repair by a trained fistula surgeon.",
age: "Women of reproductive age", specs: ["obg","uro","ph"],
keywords: ["obstetric fistula","vesicovaginal fistula","VVF","rectovaginal fistula","RVF","obstructed labour","urine leakage after childbirth","fistula repair","genitourinary fistula"],
related: ["labour-preg","perineal-tears","urinary-incontinence-adult","faecal-incontinence","prolapse-adult","uti-adult","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Caused by prolonged obstructed labour; prevented by family planning, skilled birth attendance and emergency obstetric care.${r(1)} After repair of simple VVF, catheter 7–10 days.${r(2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Obstructed labour.</p></div>
<div><h4>Leak</h4><p>Urine/faeces constant.</p></div>
<div><h4>Early</h4><p>Catheter fresh fistula.</p></div>
<div><h4>Test</h4><p>Dye test.</p></div>
<div><h4>Repair</h4><p>Trained surgeon.</p></div>
<div><h4>Support</h4><p>Social, psychological.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With high institutional delivery rates, obstetric fistula is now rare in Bhutan; iatrogenic fistulas after caesarean section or hysterectomy are more likely ${LB.loc()}. Repair is done at JDWNRH by gynaecology/urology; complex cases may be referred abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Up to 2 million women live with untreated fistula, mostly in sub-Saharan Africa and South Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>The fetal head compresses the vaginal wall against the pelvis for many hours, causing ischaemic necrosis that sloughs 3–10 days later ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Post-repair catheter duration varies widely (5–42 days);${r(2)} several classification systems with limited prognostic value.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Continuous urinary leakage (VVF) or passage of faeces/flatus per vagina (RVF), starting days after delivery or surgery.</li><li>Often stillbirth, foot drop (nerve injury), amenorrhoea, infertility, social isolation, depression.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stress incontinence (leak with cough only), overflow, ureterovaginal fistula (leak + normal voiding), vaginal infection.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Speculum examination; dye test (methylene blue into bladder; tampon/swab) — blue = VVF, clear wet = ureteric ${LB.exp()}.</li><li>Urine culture, U&amp;E; cystoscopy/imaging for complex cases.</li></ul>
` },

{ id: "staging", title: "Fistula check", html: `
<p>Answer questions: the tool suggests the likely type and next steps.</p>
<div class="calc" data-calc="fistcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention after prolonged obstructed labour: indwelling catheter for 2–4 weeks ${LB.exp()}.</li><li>Fresh small fistula: continuous catheter drainage may close it.</li><li>Surgical repair (vaginal route mostly) by trained surgeon after tissues heal (often ~3 months) ${LB.exp()}; catheter 7–10 days after simple repair.${r(2)}</li><li>Nutrition, perineal hygiene, physiotherapy for foot drop, counselling.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Antibiotic prophylaxis at surgery (${dr("cefazolin")}); treat UTI per culture.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Future pregnancy after repair: elective caesarean section ${LB.exp()}.</li><li>Adolescent mothers: highest risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Leakage 7 days after 3-day labour", "Catheter, examine, refer fistula centre"],["Leak after hysterectomy, voiding normally", "Ureterovaginal fistula — imaging, urology"],["Repaired fistula, now pregnant", "Plan caesarean section"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Skin excoriation, UTI, stones, infertility, stigma and abandonment, depression; persistent incontinence after closure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 3 months; pelvic floor exercises; reintegration support; family planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leaking after childbirth", [F.s("Examine, dye test"), F.a, F.d("Fresh and small?"), F.b([["Yes", F.e("Continuous catheter 2–4 weeks")], ["No", F.e("Refer for surgical repair; catheter 7–10 days post-op")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No catheter after obstructed labour", "Fistula develops", "Catheterise"],["Labelling as stress incontinence", "Delay", "Examine and dye test"],["Repair by untrained surgeon", "Failed first repair (best chance)", "Refer to centre"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause of obstetric fistula?", "Prolonged obstructed labour.")}
${qa("Intern/MO", "Catheter duration after simple VVF repair (WHO)?", "7–10 days.")}
${qa("Specialist", "Dye test clear but wet?", "Ureterovaginal fistula.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Obstetric fistula: guiding principles for clinical management and programme development (via search summary). <a href="https://www.afro.who.int/sites/default/files/2017-06/mps%20Fistula2.pdf" target="_blank" rel="noopener">WHO AFRO</a></li>
<li id="ref-2">WHO recommendation on duration of bladder catheterization after surgical repair of simple obstetric urinary fistula. 2018 (via search summary). <a href="https://www.who.int/publications/i/item/9789241550192" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">ICS. Fistula algorithm (via search summary). <a href="https://www.ics.org/folder/standardisation/ici-algorithms/d/4-fistulae/download" target="_blank" rel="noopener">ICS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, prevention, catheter 7–10 d", "<span class='warn'>Search summary</span>", "WHO"],["Early catheter, dye test, timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fistcheck"]], "qc")}
` }
]
});
