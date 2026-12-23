/* Diastasis recti abdominis — NEW (batch N-279, 22 Dec 2026). Related: ventral-hernia-adult, hernia-adult, postnatal-care, exercise-pregnancy, pelvic-girdle-pain-pregnancy, abdominal-wall-pain, lbp-adult, multiple-pregnancy, caesarean-section, abdominal-wall-child. Sources (search summaries): PMC9707186, PMC11023973, PTJ 2018;98:182, Int Urogynecol J 2024 scoping review (s00192-024-05727-1): no consensus cut-off; ultrasound/calipers most reliable; example ultrasound cut-offs (&gt; 1.5 cm xiphoid, &gt; 2.2 cm 3 cm above umbilicus, &gt; 1.6 cm 2 cm below), palpation ≥ 2 finger-widths; postpartum prevalence 30–68% (up to 53% at 24 h); natural recovery mainly in first 8 weeks then plateaus; exercise evidence promising but heterogeneous; unclear which non-surgical intervention is best. Risk factors, hernia distinction and surgical indications (EHS 2021) recalled, marked. Calculator: drcalc. */
registerPage({
id: "diastasis-recti",
title: "Diastasis recti abdominis",
subtitle: "Widening of the linea alba with separation of the two rectus abdominis muscles. Very common in pregnancy and after birth: about 30–68% postpartum in reported series, and up to 53% within 24 hours of delivery. Natural recovery occurs mostly in the first 8 weeks postpartum, after which spontaneous improvement plateaus. Also occurs in newborns (self-limiting), in obesity and in men with central adiposity. Definition: there is no consensus cut-off. Commonly used thresholds are inter-rectus distance (IRD) over about 1.5–2.2 cm on ultrasound depending on level (e.g. more than 2.2 cm 3 cm above the umbilicus), or two or more finger-widths on palpation during a head lift. Ultrasound and calipers are the most reliable measures. Risk factors (recalled): multiple pregnancy, multiparity, large baby, polyhydramnios, caesarean section, older age, high BMI. Features: midline bulge or \"doming\" on sitting up, abdominal laxity, cosmetic concern. Association with low back pain, pelvic girdle pain and pelvic floor dysfunction is inconsistent. It is NOT a hernia (no fascial defect), but umbilical or epigastric hernias may coexist and must be excluded (cough impulse, a discrete defect, pain, or incarceration). Management: Reassurance and education; most improve by 8 weeks to 6 months; Physiotherapy: deep core (transversus abdominis) and pelvic floor training; graded return to activity. Evidence for specific exercise types (yoga, hypopressive, suspension training) is promising but low quality and variable; it is unclear which nonsurgical interventions work best (scoping review 2024, meta-analyses); Abdominal binders or support garments early postpartum may help comfort; Weight management; Surgery (plication of the linea alba, often with abdominoplasty, or mesh repair if hernia coexists): for persistent symptomatic or cosmetic diastasis after at least 6–12 months of physiotherapy and when no further pregnancies are planned (European Hernia Society 2021 guidance, recalled);",
age: "Pregnant and postpartum women; also adults with obesity and newborns", specs: ["rehab","surg","obg"],
keywords: ["diastasis recti abdominis","rectus diastasis","inter-rectus distance","linea alba widening","postpartum abdominal separation","doming abdomen","finger width test","transversus abdominis training","plication abdominoplasty","umbilical hernia diastasis","core stability postpartum","European Hernia Society diastasis"],
related: ["ventral-hernia-adult","hernia-adult","postnatal-care","exercise-pregnancy","pelvic-girdle-pain-pregnancy","abdominal-wall-pain","lbp-adult","multiple-pregnancy","caesarean-section","abdominal-wall-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Separation of the rectus muscles along a widened linea alba is very common after pregnancy and mostly improves within 8 weeks to 6 months; measure the inter-rectus distance (finger-widths or ultrasound — no agreed cut-off), exclude a true hernia, reassure, and refer for core and pelvic floor physiotherapy; consider surgical plication only for persistent symptoms after 6–12 months of rehabilitation and when childbearing is complete.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>30–68% postpartum.</p></div>
<div><h4>Measure</h4><p>IRD / fingers.</p></div>
<div><h4>Not</h4><p>A hernia.</p></div>
<div><h4>Recovery</h4><p>Most by 8 wk.</p></div>
<div><h4>Treat</h4><p>Physiotherapy.</p></div>
<div><h4>Surgery</h4><p>After 6–12 mo.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, postnatal women returning quickly to farm work and heavy lifting may notice abdominal bulging — teach transversus and pelvic floor exercises at the postnatal visit, examine for umbilical hernia, and refer persistent cases to physiotherapy at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common postpartum musculoskeletal change ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hormonal laxity and mechanical stretch of the linea alba by the growing uterus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic cut-off; best exercise approach.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Midline doming, laxity, cosmetic concern.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Umbilical/epigastric hernia, incisional hernia, abdominal wall tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical finger-width test; ultrasound for IRD and hernia.</li></ul>
` },

{ id: "staging", title: "Diastasis assessment tool", html: `
<p>Enter measurements: the tool grades and suggests management.</p>
<div class="calc" data-calc="drcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education, physiotherapy, selective surgery.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; ${dr("paracetamol")} for associated back pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: self-limiting; no treatment.</li><li>Men with central obesity: weight loss.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 finger-widths at 6 weeks postpartum", "Physiotherapy, review at 6 months"],["Diastasis with painful umbilical lump", "Exclude hernia — surgical review"],["Persistent at 18 months, no more pregnancies planned", "Discuss plication"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Coexisting hernia; body image distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess at 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postpartum midline bulge", [F.s("Measure IRD, exclude hernia"), F.a, F.d("Hernia present?"), F.b([["Yes", F.e("Surgical referral")], ["No", F.e("Physiotherapy; surgery only if persistent > 6–12 mo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it a hernia", "Unneeded surgery", "Check for fascial defect"],["Banning all abdominal exercise", "Deconditioning", "Graded core training"],["Surgery before family complete", "Recurrence", "Delay"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Structure widened?", "Linea alba.")}
${qa("Intern/MO", "First-line treatment?", "Physiotherapy (core and pelvic floor).")}
${qa("Specialist", "Agreed diagnostic cut-off?", "None — study-dependent (≈ 1.5–2.2 cm).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diastasis recti abdominis review (PMC9707186) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9707186" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Exercise for postpartum DRA — scoping review (Int Urogynecol J 2024) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s00192-024-05727-1.pdf" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Hernandez-Granados P, et al. European Hernia Society guidelines on rectus diastasis (2021) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/33388996/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, prevalence, exercise evidence", "<span class='warn'>Search summary</span>", "Reviews"],["Surgery indications, risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "drcalc"]], "qc")}
` }
]
});
