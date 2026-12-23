/* Anal pain: approach — NEW (batch N-243, 22 Dec 2026). Related: anal-fissure, haemorrhoids-adult, perianal-abscess, levator-syndrome, pilonidal-sinus, anal-cancer, crohns-adult, genital-herpes, rectal-foreign-body, rectal-bleeding-approach. Sources: no search run for this topic — content recalled from ASCRS clinical practice guidelines (anal fissure 2023; haemorrhoids 2018; anorectal abscess and fistula 2022), Rome IV functional anorectal pain criteria, and standard surgical texts, marked. Calculator: analcalc. */
registerPage({
id: "anal-pain-approach",
title: "Anal pain: approach",
subtitle: "Anal pain is common. Most causes are diagnosed by history and examination. Causes: Anal fissure: the commonest. Sharp tearing pain on and after defecation lasting minutes to hours, bright red blood on the paper, posterior midline tear. Lateral or multiple fissures suggest Crohn disease, HIV, syphilis, TB or cancer; Thrombosed external haemorrhoid: sudden painful bluish perianal lump. Excision if within about 72 hours, otherwise conservative; Perianal abscess: constant throbbing pain, swelling, fever. Needs incision and drainage; antibiotics alone fail. Fistula follows in about a third; Prolapsed or strangulated internal haemorrhoids; Pilonidal abscess (natal cleft); Proctalgia fugax: brief, sudden, severe pain lasting seconds to minutes, often at night; normal examination; Levator ani syndrome: dull ache lasting 20 minutes or more, tender puborectalis; Anal cancer (persistent pain, mass, bleeding: HPV, HIV); Infection: herpes, syphilis, gonorrhoea or chlamydia proctitis (LGV); Crohn perianal disease; Rectal foreign body; Pruritus ani (itch rather than pain); Assessment: gentle inspection (a fissure may be visible on parting the buttocks), DRE and proctoscopy if tolerated (avoid with an acute fissure; examination under anaesthesia if needed), STI tests, and lower GI investigation if there are red flags (age, bleeding change, weight loss). Treatment: Fissure: soften stool (fibre, fluids, lactulose), sitz baths, analgesia, topical diltiazem 2% or GTN 0.4% for 6–8 weeks. Chronic or refractory: botulinum toxin or lateral internal sphincterotomy; Abscess: urgent drainage; Proctalgia fugax: reassurance (salbutamol inhaler may help); Levator syndrome: biofeedback, physiotherapy;",
age: "Adults", specs: ["surg","gi"],
keywords: ["anal pain","perianal pain","anal fissure posterior midline","topical diltiazem GTN fissure","thrombosed external haemorrhoid 72 hours","perianal abscess drainage","proctalgia fugax","levator ani syndrome","atypical fissure Crohn HIV","anal cancer pain","herpes proctitis","sitz bath"],
related: ["anal-fissure","haemorrhoids-adult","perianal-abscess","levator-syndrome","pilonidal-sinus","anal-cancer","crohns-adult","genital-herpes","rectal-bleeding-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain on defecation with bleeding = fissure (posterior midline; lateral suggests Crohn/HIV/STI/cancer) — stool softeners plus topical diltiazem or GTN; sudden painful blue lump = thrombosed haemorrhoid (excise within ~72 h); constant throbbing with swelling or fever = abscess (drain); fleeting nocturnal pain with normal exam = proctalgia fugax.${r(1,2,3)}</p>
<div class="glance">
<div><h4>On defecation</h4><p>Fissure.</p></div>
<div><h4>Blue lump</h4><p>Thrombosed pile.</p></div>
<div><h4>Throbbing</h4><p>Abscess.</p></div>
<div><h4>Seconds</h4><p>Proctalgia fugax.</p></div>
<div><h4>Lateral fissure</h4><p>Think Crohn/HIV.</p></div>
<div><h4>Persistent</h4><p>Exclude cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fissures and haemorrhoids are common with low-fibre diets and dehydration; topical diltiazem may not be stocked — GTN ointment and stool softeners are alternatives; abscess drainage is done at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Timing and character of pain identify most causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sphincter spasm and ischaemia (fissure), thrombosis, gland infection, functional spasm.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Botulinum vs sphincterotomy for chronic fissure.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain timing, bleeding, lump, fever, discharge, bowel habit.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fissure, haemorrhoids, abscess, pilonidal, functional, STI, Crohn, cancer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Inspection, DRE/proctoscopy.</li><li>STI tests; EUA, MRI pelvis for complex fistula.</li></ul>
` },

{ id: "staging", title: "Anal pain tool", html: `
<p>Tick features: the tool suggests diagnosis and treatment.</p>
<div class="calc" data-calc="analcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diltiazem")} (topical); ${dr("lactulose")}; ${dr("ispaghula")}; ${dr("paracetamol")}; ${dr("aciclovir")} (herpes); ${dr("salbutamol")} (proctalgia fugax).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum: fissures, thrombosed haemorrhoids.</li><li>HIV: atypical ulcers, cancer.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful lateral fissure, weight loss", "Crohn/HIV/TB work-up, EUA"],["Fever, tender fluctuant swelling", "Incision and drainage"],["Blue lump 24 h, severe pain", "Excise thrombosed haemorrhoid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic fissure, fistula, sepsis, missed cancer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review fissure at 6–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Anal pain", [F.s("Timing, lump, fever"), F.a, F.d("Fever/swelling?"), F.b([["Yes", F.e("Abscess: drain")], ["No", F.e("Fissure, haemorrhoid, functional")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics alone for abscess", "Progression", "Drain"],["Forcing DRE with acute fissure", "Severe pain", "Inspect only"],["Ignoring atypical fissure", "Missed Crohn/cancer", "Investigate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest fissure site?", "Posterior midline.")}
${qa("Intern/MO", "Fissure topical therapy?", "Diltiazem or GTN.")}
${qa("Specialist", "Abscess treatment?", "Incision and drainage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASCRS clinical practice guideline: anal fissure (recalled, not searched). <a href="https://fascrs.org/healthcare-providers/education/clinical-practice-guidelines" target="_blank" rel="noopener">ASCRS</a></li>
<li id="ref-2">ASCRS anorectal abscess and fistula guideline (recalled). <a href="https://fascrs.org/healthcare-providers/education/clinical-practice-guidelines" target="_blank" rel="noopener">ASCRS</a></li>
<li id="ref-3">Rome IV functional anorectal disorders (recalled). <a href="https://theromefoundation.org/rome-iv/rome-iv-criteria/" target="_blank" rel="noopener">Rome</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, features, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "analcalc"]], "qc")}
` }
]
});
