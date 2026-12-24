/* External auditory canal exostoses (surfer's ear) — NEW (batch N-336, 22 Dec 2026). Related: otitis-adult, earwax-impaction, hearing-loss, ear-pain-approach, otomycosis, eustachian-tube-dysfunction, auricular-haematoma, tinnitus, ent-foreignbody, chronic-suppurative-otitis-media. Sources (search summaries): StatPearls — Surfer's ear; CMAJ 2019;191:E396 (prevention with ear plugs, hoods, caps; surgery for severe obliteration, frequent otitis externa or conductive loss; recurrence common with continued cold exposure); Stanford Ear Institute (large exostoses need removal and canal reconstruction); UCI Health (≥ 90% blockage → hearing loss; transcanal chisels; recurrence without plugs); RNID. Bilateral/broad-based vs osteoma, observation recalled, marked. Calculator: exostcalc. */
registerPage({
id: "external-auditory-canal-exostoses",
title: "External auditory canal exostoses (surfer's ear)",
subtitle: "Benign bony growths of the ear canal caused by repeated cold water or wind exposure (via search summary). Via search summary: Prevention: earplugs, hoods and swim caps; Surgery (canal reconstruction) only when the canal is severely obliterated, otitis externa recurs, or there is conductive hearing loss; Hearing loss is significant at 90% or more occlusion; Recurrence is common with continued exposure; Recalled: Bilateral, multiple, broad-based growths (osteomas are single and pedunculated); Wax and water trapping, recurrent otitis externa; Asymptomatic growths need only observation;",
age: "Adults with cold-water or wind exposure", specs: ["ent"],
keywords: ["external auditory canal exostoses","surfer's ear","cold water ear","bony ear canal narrowing","earplugs swimming","recurrent otitis externa","conductive hearing loss canal","canaloplasty","ear canal osteoma","water trapping ear","swimmers kayakers","wetsuit hood"],
related: ["otitis-adult","earwax-impaction","hearing-loss","ear-pain-approach","otomycosis","eustachian-tube-dysfunction","auricular-haematoma","tinnitus","ent-foreignbody","chronic-suppurative-otitis-media"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hard, smooth, bilateral swellings narrowing the ear canals in swimmers, surfers or kayakers are exostoses: advise earplugs and hoods to stop progression, treat trapped wax and otitis externa, and refer for surgery only when the canal is almost closed, infections keep recurring, or hearing is reduced.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Cold water/wind.</p></div>
<div><h4>Look</h4><p>Bilateral bony lumps.</p></div>
<div><h4>Prevent</h4><p>Earplugs.</p></div>
<div><h4>Problem</h4><p>Otitis externa.</p></div>
<div><h4>Surgery</h4><p>Severe only.</p></div>
<div><h4>After</h4><p>Recurrence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, exostoses are uncommon but may occur in river rafters and kayakers in cold glacial rivers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence rises with years of cold water exposure (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cold stimulates periosteal bone growth in the medial bony canal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical approach (transcanal vs postauricular).${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Water trapping, blocked ear, recurrent infections, hearing loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteoma, cholesteatoma, tumour, foreign body.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Otoscopy; audiometry; CT if surgery planned.</li></ul>
` },

{ id: "staging", title: "Exostoses tool", html: `
<p>Enter details: the tool suggests action.</p>
<div class="calc" data-calc="exostcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevention; treat complications; surgery if severe.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Otitis externa: topical ${dr("ciprofloxacin")} drops; dry-ear precautions.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Professional surfers: custom plugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["95% occluded, infections", "Surgical referral"],["Small, asymptomatic", "Earplugs, observe"],["Unilateral single lesion", "Osteoma — imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Otitis externa, conductive loss, surgical TM injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly if progressing.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Narrowed ear canal", [F.s("Bilateral broad-based?"), F.a, F.d("Severe/symptomatic?"), F.b([["Yes", F.e("ENT surgery")], ["No", F.e("Earplugs; observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No prevention advice", "Progression", "Earplugs"],["Syringing", "Trauma", "Microsuction"],["Calling it osteoma", "Wrong plan", "Check pattern"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cause?", "Cold water.")}
${qa("Intern/MO", "Prevention?", "Earplugs, hood.")}
${qa("Specialist", "Surgery indication?", "Obliteration, recurrent OE, hearing loss.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CMAJ surfer's ear (via search summary). <a href="https://www.cmaj.ca/content/191/14/E396" target="_blank" rel="noopener">CMAJ</a></li>
<li id="ref-2">StatPearls Surfer's ear (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/29759" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-3">Stanford exostoses (via search summary). <a href="https://med.stanford.edu/ohns/OHNS-healthcare/earinstitute/conditions-we-treat/exostoses.html" target="_blank" rel="noopener">Stanford</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevention, surgery", "<span class='warn'>Search summary</span>", "CMAJ"],["Osteoma contrast", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "exostcalc"]], "qc")}
` }
]
});
