/* Hydronephrosis in adults: approach — NEW (batch N-253, 22 Dec 2026). Related: stones-adult, aki-adult, acute-urinary-retention, bph-adult, retroperitoneal-fibrosis, cervical-cancer-adult, genitourinary-tuberculosis, bladder-kidney-cancer, neurogenic-bladder, uti-adult. Sources: no search run for this topic this batch — content recalled from EAU guidelines on urolithiasis (2024: urgent decompression of infected obstructed kidney; stent vs nephrostomy equivalent), NICE NG118 renal and ureteric stones, NICE NG148 AKI (urgent imaging if obstruction suspected; refer for decompression), and standard urology texts (post-obstructive diuresis, causes), marked. Calculator: hydrocalc. */
registerPage({
id: "hydronephrosis-adult",
title: "Hydronephrosis in adults: approach",
subtitle: "Hydronephrosis is dilatation of the renal pelvis and calyces, usually from urinary tract obstruction (obstructive uropathy). Non-obstructive causes: reflux, pregnancy (physiological, right more than left), overfilled bladder, extrarenal pelvis. Causes by level: Intraluminal: stone, clot, papillary necrosis, fungal ball; Mural: PUJ obstruction, ureteric stricture (TB, post-surgery, radiation), urothelial tumour; Extrinsic: pelvic malignancy (cervix: common in Bhutan; bladder, prostate, colorectal), retroperitoneal fibrosis, lymphadenopathy, aortic aneurysm, endometriosis, iatrogenic ureteric injury; Bladder outlet: BPH, urethral stricture, neurogenic bladder, clot retention (usually bilateral); Assessment: Renal ultrasound grades severity (mild, moderate, severe; cortical thinning suggests chronicity); Check bladder volume (bladder scan), creatinine and potassium, urinalysis, culture; CT KUB (stones) or CT urogram or contrast CT (cause); MAG3 renogram for function and true obstruction; EMERGENCIES: Infected obstructed kidney (fever plus obstruction): urgent decompression (nephrostomy or ureteric stent) plus antibiotics. This is a urological emergency (EAU); Bilateral obstruction or a solitary kidney with AKI: decompress; Hyperkalaemia; Lower tract obstruction: catheterise. Watch for post-obstructive diuresis (over 200 mL/h): monitor fluids and electrolytes. Specific treatment: stones (per size; see renal stones), PUJ obstruction (pyeloplasty), malignant obstruction (stent or nephrostomy: discuss prognosis), retroperitoneal fibrosis (steroids plus stents). Prolonged complete obstruction causes irreversible loss of function (after about 2–6 weeks).",
age: "Adults", specs: ["uro","neph"],
keywords: ["hydronephrosis","obstructive uropathy","hydroureter","infected obstructed kidney nephrostomy","ureteric stent","bilateral hydronephrosis AKI","post-obstructive diuresis","PUJ obstruction pyeloplasty","MAG3 renogram","malignant ureteric obstruction cervical cancer","retroperitoneal fibrosis","hydronephrosis pregnancy physiological"],
related: ["stones-adult","aki-adult","acute-urinary-retention","bph-adult","retroperitoneal-fibrosis","cervical-cancer-adult","genitourinary-tuberculosis","bladder-kidney-cancer","neurogenic-bladder","uti-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hydronephrosis on ultrasound: check the bladder (catheterise if retention), creatinine, potassium and infection; FEVER + OBSTRUCTION = urgent nephrostomy or stent plus antibiotics; bilateral or solitary-kidney obstruction with AKI needs decompression; then find the cause (stone, pelvic cancer — cervix in Bhutan — stricture, PUJ, RPF) with CT; watch for post-obstructive diuresis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bladder</h4><p>Scan, catheter.</p></div>
<div><h4>Fever</h4><p>Decompress now.</p></div>
<div><h4>Bilateral/solitary</h4><p>Decompress.</p></div>
<div><h4>Cause</h4><p>CT.</p></div>
<div><h4>Function</h4><p>MAG3.</p></div>
<div><h4>After</h4><p>Diuresis watch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Advanced cervical cancer is a common cause of bilateral hydronephrosis and AKI in Bhutanese women; nephrostomy is available at JDWNRH — discuss goals of care before decompression in terminal malignancy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A sign, not a diagnosis — find the cause ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Raised intrapelvic pressure reduces GFR and renal blood flow; tubular damage with prolonged obstruction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stent vs nephrostomy for decompression.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Loin pain (acute), none (chronic), fever, oliguria/anuria, AKI.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-obstructive dilatation (pregnancy, reflux, extrarenal pelvis), parapelvic cysts.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, K, urinalysis/culture, bladder scan.</li><li>US, CT KUB/urogram, MAG3.</li></ul>
` },

{ id: "staging", title: "Hydronephrosis tool", html: `
<p>Tick findings: the tool sets urgency and next steps.</p>
<div class="calc" data-calc="hydrocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Decompress emergencies; treat cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gentamicin")} or ${dr("ceftriaxone")} for infection; ${dr("tamsulosin")} (BPH, distal stone); analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: physiological dilatation common; stent if obstructed and infected.</li><li>Transplant kidney: urgent assessment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stone, hydronephrosis, fever 39 °C", "Emergency nephrostomy/stent + antibiotics"],["Bilateral hydronephrosis, creatinine 600, cervical mass", "Decompress after goals-of-care discussion"],["Retention 1.5 L, bilateral hydro", "Catheterise; watch diuresis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Urosepsis, AKI, CKD, hyperkalaemia, post-obstructive diuresis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat US, renal function; stent changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hydronephrosis", [F.s("Bladder full? Catheterise"), F.a, F.d("Fever or AKI (bilateral/solitary)?"), F.b([["Yes", F.e("Urgent nephrostomy/stent")], ["No", F.e("CT for cause; elective plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics alone for infected obstruction", "Septic death", "Decompress"],["Missing retention", "Avoidable AKI", "Bladder scan"],["Ignoring post-obstructive diuresis", "Dehydration", "Hourly output"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in young adults?", "Stones.")}
${qa("Intern/MO", "Infected obstructed kidney?", "Urgent decompression + antibiotics.")}
${qa("Specialist", "Function test?", "MAG3 renogram.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EAU guidelines on urolithiasis (recalled, not searched). <a href="https://uroweb.org/guidelines/urolithiasis" target="_blank" rel="noopener">EAU</a></li>
<li id="ref-2">NICE NG118. Renal and ureteric stones (recalled). <a href="https://www.nice.org.uk/guidance/ng118" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE NG148. Acute kidney injury (recalled). <a href="https://www.nice.org.uk/guidance/ng148" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, emergencies, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "hydrocalc"]], "qc")}
` }
]
});
