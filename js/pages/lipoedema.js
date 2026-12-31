/* Lipoedema — NEW (batch N-401, 22 Dec 2026). Related: lymphoedema, obesity-adult, stasis-dermatitis, erysipelas, varicose-veins-adult, eating-disorders, depression-adult, pcos-adult, oedema-adult, thyroid-adult. Sources (search summaries): PMC7949771, PMC6790573, PMC4986968 reviews (distinct from obesity/lymphoedema, feet sparing, pain/bruising, no consistent criteria, liposuction effective); Better Health Channel (Victoria); PCDS clinical guidance (Stemmer sign, tumescent liposuction, multiple sessions); Lipoedema UK / RCM leaflet (compression does not reverse fat; surgery not curative); Dovepress review. Sex/onset, arm involvement, staging, family history, conservative programme and psychological aspects recalled, marked. Calculator: lipcalc. */
registerPage({
id: "lipoedema",
title: "Lipoedema",
subtitle: "Reviews and UK guidance (PCDS, Better Health) (via search summary): often misdiagnosed as lymphoedema or obesity; distinct from both but can progress to involve venous and lymphatic systems; symmetric fat enlargement from hips down both legs, sparing feet (step or \"cuff\" at ankle); lymphoedema usually involves feet; painful, tender, easy bruising; Stemmer sign positive in lymphoedema (helps distinguish); obesity distributes fat evenly; no consistent diagnostic criteria — clinical diagnosis, imaging value unclear; compression does not reduce lipoedema fat (helps pain/oedema); tumescent liposuction appears effective, often multiple sessions, not curative; diet alone has little effect on lipoedema fat. Recalled: almost only women, onset at puberty, pregnancy or menopause; arms involved in many (hands spared); family history common; stages 1–3 by skin surface; psychological burden; management — healthy weight (prevents added obesity), exercise (aquatic), compression, manual lymphatic drainage if lipolymphoedema, psychological support; treat co-existing obesity.",
age: "Women (onset puberty, pregnancy, menopause)", specs: ["derm","surg","medicine"],
keywords: ["lipoedema","lipedema","painful fat legs","fat legs women feet spared","ankle cuff sign","lipolymphoedema","column legs","disproportionate leg fat","easy bruising fat legs"],
related: ["lymphoedema","obesity-adult","stasis-dermatitis","erysipelas","varicose-veins-adult","eating-disorders","depression-adult","pcos-adult","oedema-adult","thyroid-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A woman with symmetric, painful, easily bruised enlargement of the hips and legs (sometimes arms) that stops sharply at the ankles, with normal feet and little change despite dieting, likely has lipoedema — a fat disorder, not obesity or lymphoedema (in lymphoedema the feet swell and Stemmer sign is positive); there is no cure, but compression and exercise ease symptoms, healthy weight prevents worsening, and liposuction helps selected patients.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women.</p></div>
<div><h4>Where</h4><p>Hips, legs.</p></div>
<div><h4>Feet</h4><p>Spared.</p></div>
<div><h4>Feel</h4><p>Pain, bruising.</p></div>
<div><h4>Stemmer</h4><p>Negative.</p></div>
<div><h4>Help</h4><p>Compression, lipo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women with painful disproportionate leg fat are often told simply to lose weight; recognising lipoedema reduces stigma; compression garments and exercise advice can be provided through physiotherapy, and surgery requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Probably common but under-diagnosed; prevalence estimates vary widely (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hormonally influenced (oestrogen) abnormal subcutaneous fat expansion with inflammation and fragile capillaries; later lymphatic overload may cause secondary lymphoedema.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No agreed diagnostic criteria; evidence for liposuction is observational.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral symmetric fat from hips/thighs to ankles; feet spared (ankle cuff).</li><li>Arms in many; hands spared.</li><li>Pain, tenderness, heaviness, easy bruising.</li><li>Resistant to diet; nodular fat; knee problems and gait change later.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Lymphoedema", "Feet involved, Stemmer positive, often asymmetric"],["Obesity", "Even distribution, painless, responds to weight loss"],["Venous oedema", "Pitting, skin changes, varicose veins"],["Hypothyroidism", "Systemic features, TSH"],["Cushing syndrome", "Central fat, striae"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; Stemmer sign; BMI and waist-to-height.</li><li>TSH, glucose, lipids as relevant; duplex if venous disease suspected.</li></ul>
` },

{ id: "staging", title: "Lipoedema tool", html: `
<p>Tick the findings: the tool distinguishes lipoedema, lymphoedema and obesity.</p>
<div class="calc" data-calc="lipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education and validation; psychological support.${r(1,2)}</li><li>Healthy diet and exercise (aquatic, walking) — prevents added obesity.</li><li>Compression garments for pain and oedema; manual lymphatic drainage if lipolymphoedema.</li><li>Tumescent liposuction for selected patients (multiple sessions).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific medication; treat pain and associated conditions.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: onset at puberty — early recognition prevents distress.</li><li>Pregnancy: may worsen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman told to diet but legs unchanged", "Assess for lipoedema"],["Swollen feet appear", "Secondary lymphoedema — compression"],["Severe obesity plus lipoedema", "Treat obesity too"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lipolymphoedema, reduced mobility, knee arthritis, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Periodic review of symptoms, weight, compression and mood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Disproportionate leg enlargement", [F.s("Feet involved? Stemmer sign? Pain?"), F.a, F.d("Feet spared, painful, symmetric?"), F.b([["Yes", F.e("Lipoedema — conservative ± liposuction")], ["No", F.e("Lymphoedema/obesity/venous work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as obesity", "Stigma, no help", "Look at feet and pain"],["Diuretics for leg swelling", "Ineffective, harmful", "Avoid"],["Promising cure with diet", "Frustration", "Set realistic goals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key sign separating lipoedema from lymphoedema?", "Feet spared; Stemmer negative.")}
${qa("Intern/MO", "Does compression reduce lipoedema fat?", "No — it eases pain and oedema.")}
${qa("Specialist", "Surgical option?", "Tumescent liposuction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lipoedema review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6790573" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PCDS. Lipoedema clinical guidance (via search summary). <a href="https://www.pcds.org.uk/clinical-guidance/lipoedema" target="_blank" rel="noopener">PCDS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Distinguishing features, compression, liposuction", "<span class='warn'>Search summary</span>", "Reviews/guidance"],["Onset, staging, programme", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lipcalc"]], "qc")}
` }
]
});
