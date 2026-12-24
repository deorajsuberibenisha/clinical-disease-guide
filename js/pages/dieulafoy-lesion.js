/* Dieulafoy lesion — NEW (batch N-328, 22 Dec 2026). Related: ugib-adult, small-bowel-bleeding, gastric-antral-vascular-ectasia, major-haemorrhage, lgib-adult, ckd-adult, antiplatelet-therapy, hht, anaemia-adult, perforated-peptic-ulcer. Sources (search summaries): GI vascular lesion endoscopic therapy reviews (PMC8366108, PMC8216786 — endoscopy first-line for vascular lesions; surgery for refractory); Clinical Endoscopy 2021 review (DOAJ). Dieulafoy anatomy, epidemiology, missed first endoscopy, combined endoscopic therapy superiority, rebleeding rates, embolisation, surgical wedge resection, CTA recalled, marked. Calculator: dieulcalc. */
registerPage({
id: "dieulafoy-lesion",
title: "Dieulafoy lesion",
subtitle: "A large-calibre submucosal artery that erodes through a tiny mucosal defect, most often in the upper stomach near the gastro-oesophageal junction but possible anywhere in the GI tract (recalled). It causes sudden, massive, recurrent painless haematemesis or melaena, often in older men with cardiovascular disease, CKD or NSAID/anticoagulant use. Recalled: Often missed at first endoscopy because the defect is tiny when not bleeding, so repeat early and look carefully at the upper stomach; Endoscopic combination therapy: adrenaline injection plus mechanical clips or band ligation, which is better than single therapy; thermal options also exist; Rebleeding 5–20%: repeat endoscopy, then angiographic embolisation (tattoo the site), then surgical wedge resection; CT angiography localises active bleeding; Haemostasis principles (via search summary): endoscopy is first line for GI vascular lesions; surgery is reserved for refractory cases.",
age: "Older adults (50+); men", specs: ["gi","surg","emerg"],
keywords: ["Dieulafoy lesion","massive painless haematemesis","upper GI bleeding normal endoscopy","submucosal calibre persistent artery","endoscopic clips adrenaline","band ligation bleeding vessel","recurrent obscure bleeding","angiographic embolisation GI bleed","CT angiography active bleeding","gastric fundus bleeding vessel","rebleeding after endoscopy","tattoo bleeding site"],
related: ["ugib-adult","small-bowel-bleeding","gastric-antral-vascular-ectasia","major-haemorrhage","lgib-adult","ckd-adult","antiplatelet-therapy","hht","anaemia-adult","perforated-peptic-ulcer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden massive, recurrent, painless haematemesis or melaena — sometimes with a normal first endoscopy — suggests a Dieulafoy lesion: resuscitate, repeat endoscopy looking carefully at the upper stomach, treat with adrenaline plus clips or band ligation, and move to angiographic embolisation or surgery if bleeding recurs.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Big artery.</p></div>
<div><h4>Site</h4><p>Upper stomach.</p></div>
<div><h4>Bleed</h4><p>Massive, painless.</p></div>
<div><h4>Trap</h4><p>Normal 1st OGD.</p></div>
<div><h4>Treat</h4><p>Adrenaline + clip.</p></div>
<div><h4>Rescue</h4><p>Embolise/surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, endoscopic clips are available at JDWNRH; embolisation may need referral — keep blood products ready and involve surgeons early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>1–2% of acute upper GI bleeding (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Artery fails to taper in the submucosa; pulsation and mucosal atrophy cause erosion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best mechanical therapy (clips vs bands).${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Haematemesis, melaena, syncope, shock; no preceding dyspepsia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Peptic ulcer, varices, Mallory-Weiss tear, angiodysplasia, GAVE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, crossmatch, coagulation, urgent OGD (repeat if negative), CT angiography.</li></ul>
` },

{ id: "staging", title: "Dieulafoy tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="dieulcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate; endoscopic combination; escalate.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")} IV; ${dr("tranexamic_acid")} not routinely; blood products.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anticoagulated: reverse per protocol.</li><li>Lesion in small bowel/colon: enteroscopy or colonoscopy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shock, first OGD normal", "Repeat OGD within 24 h; CTA"],["Rebleed after clips", "Repeat endoscopy or embolisation"],["Second failure", "Surgical wedge resection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhagic shock, death, rebleeding.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb check; no surveillance usually needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Massive painless UGIB", [F.s("Resuscitate; OGD"), F.a, F.d("Pinpoint vessel found?"), F.b([["Yes", F.e("Adrenaline + clips/bands")], ["No", F.e("Repeat OGD / CTA")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting normal OGD", "Rebleed", "Repeat"],["Adrenaline alone", "Rebleeding", "Add mechanical"],["Late IR/surgery call", "Death", "Early escalation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Upper stomach.")}
${qa("Intern/MO", "Why missed?", "Tiny defect between bleeds.")}
${qa("Specialist", "Best endoscopic therapy?", "Combined adrenaline + mechanical.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GI vascular lesion endoscopic therapy (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8366108/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Endoscopic therapy review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8216786/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Clinical Endoscopy 2021 (via search summary). <a href="https://doaj.org/article/56e2b19896f64d79b2fa720959b3a9ae" target="_blank" rel="noopener">DOAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Endoscopy first-line", "<span class='warn'>Search summary</span>", "Reviews"],["Anatomy, therapy, escalation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dieulcalc"]], "qc")}
` }
]
});
