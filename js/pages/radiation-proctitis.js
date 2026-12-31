/* Radiation proctitis (chronic radiation proctopathy) — NEW (batch N-399, 22 Dec 2026). Related: proctitis, radiation-therapy-toxicity, rectal-bleeding-approach, prostate-cancer-adult, cervical-cancer-adult, colorectal-cancer-adult, haemorrhoids-adult, faecal-incontinence, anaemia-adult, gastric-antral-vascular-ectasia. Sources (search summaries): PMC4942748, PMC4575375 (treatment algorithm — conservative first), PMC4770169, PMC3225092 (endoscopic therapy, APC most effective, formalin at sigmoidoscopy), PMC4988305 (probe comparisons), PubMed 11552895 (misoprostol, sucralfate), PMC10464232 (oral drugs systematic review), StatPearls; evidence insufficient; surgery for ulcers/strictures/fistulas. Timing, symptoms, endoscopic features, exclusion of cancer, enema types, iron, biopsy caution, formalin concentration, hyperbaric details and diversion recalled, marked. Calculator: radpcalc. */
registerPage({
id: "radiation-proctitis",
title: "Radiation proctitis (chronic radiation proctopathy)",
subtitle: "Reviews (via search summary): start with conservative topical and oral agents because invasive treatments can be toxic; endoscopic therapies, particularly argon plasma coagulation (APC), seem most effective for well-defined bleeding; formalin can be instilled during flexible sigmoidoscopy; bipolar/heater probe reduced severe bleeding more than medical therapy (75% vs 33%; 67% vs 11%); misoprostol suppositories and oral sucralfate may help prevent symptoms; hyperbaric oxygen listed among options; large ulcers, strictures, fistulas, abscesses and intractable bleeding generally need surgery, with high morbidity; evidence base for therapies insufficient. Recalled: after pelvic radiotherapy (prostate, cervix, rectum, bladder); acute proctitis during/within 3 months (diarrhoea, urgency, tenesmus) usually self-limiting; chronic from 3 months to years (median ~8–12 months) — rectal bleeding, urgency, mucus, pain, incontinence; telangiectasia on endoscopy; exclude cancer recurrence and new primary; sucralfate enemas, short-chain fatty acid enemas, steroid enemas (limited benefit); iron for anaemia; avoid biopsies of anterior rectal wall after prostate brachytherapy (fistula risk); 4% formalin application; hyperbaric oxygen 30–60 sessions for refractory cases (HOT2 trial negative for some outcomes); diverting stoma for severe disease.",
age: "Adults after pelvic radiotherapy (months to years later)", specs: ["gi","onc","surg"],
keywords: ["radiation proctitis","radiation proctopathy","rectal bleeding after radiotherapy","post radiotherapy proctitis","argon plasma coagulation rectum","formalin rectum","chronic radiation proctitis","radiation colitis","bleeding after prostate radiotherapy"],
related: ["proctitis","radiation-therapy-toxicity","rectal-bleeding-approach","prostate-cancer-adult","cervical-cancer-adult","colorectal-cancer-adult","haemorrhoids-adult","faecal-incontinence","anaemia-adult","gastric-antral-vascular-ectasia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rectal bleeding, urgency, mucus or pain months to years after pelvic radiotherapy (prostate, cervix, bladder or rectum) is often chronic radiation proctitis from fragile new blood vessels; first exclude recurrent or new cancer by endoscopy, treat mild bleeding conservatively (sucralfate enemas, stool softeners, iron), use argon plasma coagulation or formalin for persistent bleeding, and reserve hyperbaric oxygen and surgery for refractory ulcers, strictures or fistulas.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Months–years after RT.</p></div>
<div><h4>Main</h4><p>Bleeding.</p></div>
<div><h4>Exclude</h4><p>Cancer.</p></div>
<div><h4>Mild</h4><p>Sucralfate, iron.</p></div>
<div><h4>Persistent</h4><p>APC/formalin.</p></div>
<div><h4>Severe</h4><p>Surgery/HBO.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many cervical cancer patients receive pelvic radiotherapy abroad and return home; rectal bleeding afterwards should be assessed with sigmoidoscopy at JDWNRH (to exclude recurrence), treated with iron (${dr("ferrous")}) and conservative measures, and referred for endoscopic therapy if persistent ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Chronic symptoms occur in about 5–20% of people after pelvic radiotherapy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Radiation damages small blood vessels causing obliterative endarteritis, ischaemia and fibrosis; fragile telangiectasias bleed, and ischaemia leads to ulcers, strictures and fistulas.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for most treatments is weak; endoscopic APC is most supported for bleeding, hyperbaric oxygen results are mixed.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Acute (during/within 3 months): diarrhoea, urgency, tenesmus — usually settles.</li><li>Chronic: rectal bleeding, urgency, frequency, mucus, pain, incontinence.</li><li>Iron-deficiency anaemia; strictures (obstructive symptoms); fistulas (rectovaginal/rectourethral).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Recurrent cancer / new colorectal cancer", "Mass, biopsy"],["Haemorrhoids", "Anal source of bleeding"],["Inflammatory bowel disease", "Continuous colitis, histology"],["Infective proctitis", "STI tests, cultures"],["Ischaemic colitis", "Watershed areas, older patients"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Flexible sigmoidoscopy: telangiectasia, friability, ulcers, strictures; careful biopsies (avoid anterior wall after prostate brachytherapy).</li><li>Blood count, ferritin; colonoscopy if age/risk for colorectal cancer.</li><li>MRI pelvis for fistula/recurrence.</li></ul>
` },

{ id: "staging", title: "Radiation proctitis tool", html: `
<p>Enter haemoglobin and findings: the tool suggests a treatment step.</p>
<div class="calc" data-calc="radpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative: stool softeners, fibre, avoid straining; sucralfate enemas; iron replacement; transfusion if needed.${r(1,2)}</li><li>Endoscopic: argon plasma coagulation (first-line for persistent bleeding); topical 4% formalin.</li><li>Hyperbaric oxygen for refractory bleeding or ulceration.</li><li>Surgery (diversion, resection) for strictures, fistulas, intractable bleeding — high morbidity.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Steroid enemas and 5-ASA have limited benefit; ${dr("metronidazole")} has been used with enemas in small studies.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anticoagulated patients: more bleeding — review indication.</li><li>After prostate brachytherapy: biopsy and APC caution (fistula).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hb 70 with ongoing bleeding 2 years after cervical RT", "Transfuse, sigmoidoscopy, APC"],["Rectovaginal fistula after RT", "MRI, colorectal/gynae surgery, diversion"],["Bleeding persists after 3 APC sessions", "Formalin or hyperbaric oxygen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, strictures, fistulas, ulcers, incontinence, reduced quality of life.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Haemoglobin and symptoms every few months; oncology surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rectal bleeding after pelvic RT", [F.s("Sigmoidoscopy — exclude cancer"), F.a, F.d("Bleeding mild?"), F.b([["Yes", F.e("Conservative: sucralfate, iron, softeners")], ["No", F.e("APC/formalin → HBO → surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blaming haemorrhoids without endoscopy", "Missed cancer/RT proctitis", "Sigmoidoscopy"],["Deep anterior biopsies after brachytherapy", "Fistula", "Careful biopsy"],["Ignoring anaemia", "Morbidity", "Iron, check Hb"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical endoscopic finding?", "Telangiectasias with friable mucosa.")}
${qa("Intern/MO", "First step before treatment?", "Exclude recurrent or new cancer by endoscopy.")}
${qa("Specialist", "Most effective endoscopic therapy for bleeding?", "Argon plasma coagulation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chronic radiation proctitis: treatment algorithm review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4575375" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Endoscopic management of radiation proctitis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4770169" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Conservative-first approach, APC, formalin, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Timing, symptoms, enemas, HBO details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "radpcalc"]], "qc")}
` }
]
});
