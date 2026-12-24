/* Small bowel bleeding (formerly obscure GI bleeding) — NEW (batch N-311, 22 Dec 2026). Related: ugib-adult, lgib-adult, anaemia-adult, iron-studies-interpretation, crohns-adult, rectal-bleeding-approach, transfusion-adult, neuroendocrine-tumours, gastric-antral-vascular-ectasia, iron-deficiency-without-anaemia. Sources (search summaries): ACG guideline Diagnosis and Management of Small Bowel Bleeding (Gerson 2015; MDCalc/ACG summaries — VCE first-line once upper/lower excluded; within 48–72 h; CTE first in IBD/prior surgery/stenosis; deep enteroscopy if strong suspicion; normal second look → SB evaluation); ESGE 2022 small-bowel capsule endoscopy and device-assisted enteroscopy update (Endoscopy 2023;55:58–95 — CE ideally within 48 h; no routine second look). Causes, CTA, treatments recalled, marked. Calculator: sbbcalc. */
registerPage({
id: "small-bowel-bleeding",
title: "Small bowel bleeding (formerly obscure GI bleeding)",
subtitle: "GI bleeding with no source found on upper endoscopy and colonoscopy; about 5–10% of GI bleeds (recalled). It may be overt (melaena or maroon stool) or occult (iron deficiency anaemia, positive FIT). Causes (recalled): Over 40: angioectasias (commonest; with CKD, aortic stenosis/Heyde, LVAD), NSAID enteropathy, tumours (GIST, NET, adenocarcinoma, lymphoma); Under 40: Crohn's disease, Meckel's diverticulum, Dieulafoy lesion, tumours; Approach (via search summary; ACG 2015 Gerson, ESGE 2022): Repeat upper and lower endoscopy if indicated (ESGE does not routinely recommend a second look); Video capsule endoscopy is the first-line small bowel test, ideally within 48 hours of overt bleeding; CT enterography first if IBD, prior surgery or suspected stenosis; Deep (device-assisted) enteroscopy when suspicion is strong, for diagnosis and therapy; Recalled: CT angiography for brisk active overt bleeding, then embolisation; Meckel scan in young patients; Treatment (recalled): endoscopic therapy (APC for angioectasias), iron replacement, transfusion, stop NSAIDs/antithrombotics where possible, octreotide for recurrent angioectasia bleeding, surgery for tumours or Meckel's.",
age: "Adults (and young people: Meckel's)", specs: ["gi"],
keywords: ["small bowel bleeding","obscure gastrointestinal bleeding","negative upper endoscopy colonoscopy anaemia","video capsule endoscopy","small bowel angioectasia","device-assisted enteroscopy","CT enterography","Meckel diverticulum bleeding","NSAID enteropathy","Heyde syndrome aortic stenosis","recurrent iron deficiency anaemia GI","octreotide angiodysplasia"],
related: ["ugib-adult","lgib-adult","anaemia-adult","iron-studies-interpretation","crohns-adult","rectal-bleeding-approach","transfusion-adult","neuroendocrine-tumours","gastric-antral-vascular-ectasia","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When anaemia or bleeding persists after a normal gastroscopy and colonoscopy, think small bowel — repeat scopes only if the first were inadequate, do capsule endoscopy (within 48 hours for overt bleeding; CT enterography first if stricture risk), proceed to device-assisted enteroscopy for therapy, use CT angiography for brisk active bleeding, and replace iron.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Share</h4><p>5–10% of GI bleeds.</p></div>
<div><h4>Older</h4><p>Angioectasia.</p></div>
<div><h4>Younger</h4><p>Crohn's, Meckel's.</p></div>
<div><h4>First test</h4><p>Capsule.</p></div>
<div><h4>Therapy</h4><p>Enteroscopy.</p></div>
<div><h4>Active</h4><p>CTA → embolise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, capsule endoscopy and enteroscopy are generally unavailable — CT angiography/enterography at JDWNRH and referral abroad for small-bowel endoscopy; iron and transfusion locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A frequent cause of recurrent transfusion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vascular malformations, mucosal injury, tumours or ectopic mucosa between ligament of Treitz and ileocaecal valve.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Second-look endoscopy; capsule timing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Melaena, maroon stool, iron deficiency, fatigue.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Missed upper/colonic lesion (Cameron, GAVE, varices), haematobilia, aortoenteric fistula.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin, capsule, CTE, CTA, Meckel scan, enteroscopy.</li></ul>
` },

{ id: "staging", title: "Small bowel bleed tool", html: `
<p>Enter details: the tool suggests next test.</p>
<div class="calc" data-calc="sbbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Find and treat source; iron.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("iron_sucrose")}; ${dr("octreotide")} (refractory angioectasia).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>LVAD/aortic stenosis: angioectasia; consider valve replacement.</li><li>Young: Meckel scan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third transfusion, normal scopes", "Capsule"],["Haemodynamically unstable melaena", "CTA → embolisation"],["Known Crohn's stricture", "CTE before capsule"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Capsule retention, transfusion dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb and ferritin; repeat evaluation if rebleeding.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding, normal OGD + colonoscopy", [F.s("Overt + unstable?"), F.a, F.d("Unstable?"), F.b([["Yes", F.e("CTA → embolisation")], ["No", F.e("Capsule (CTE if stricture) → enteroscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeat colonoscopy endlessly", "Delay", "Capsule"],["Capsule with stricture", "Retention", "CTE/patency capsule"],["No iron", "Persistent anaemia", "Replace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause in elderly?", "Angioectasia.")}
${qa("Intern/MO", "First small bowel test?", "Capsule endoscopy.")}
${qa("Specialist", "Capsule timing for overt bleed?", "Within 48 hours.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACG small bowel bleeding guideline (via search summary). <a href="https://www.mdcalc.com/guidelines/acg/diagnosis-management-small-bowel-bleeding" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-2">ESGE 2022 small bowel guideline (via search summary). <a href="https://thieme-connect.com/products/ejournals/html/10.1055/a-1973-3796" target="_blank" rel="noopener">ESGE</a></li>
<li id="ref-3">ACG capsule summary (via search summary). <a href="https://webfiles.gi.org/links/virtgrandround/Week_16_ACGVGR_Leighton_Capsule.pdf" target="_blank" rel="noopener">ACG</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic pathway", "<span class='warn'>Search summary</span>", "ACG/ESGE"],["Causes, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sbbcalc"]], "qc")}
` }
]
});
