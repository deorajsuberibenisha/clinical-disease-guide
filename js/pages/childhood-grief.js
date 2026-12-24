/* Grief in children (supporting bereaved children) — NEW (batch N-135, 16 Dec 2026). Related: last-days-of-life, palliative-child, anxiety-depression-child, ptsd-adult, suicide-self-harm, bullying-child. Sources (search summaries): East Lothian bereavement guide (developmental understanding), Lurie Children's (older children hide feelings), Haringey, Nottinghamshire, Cruse, Marie Curie, Edinburgh council guides (under 5 death not final, may ask when person returns; 5–9 grasp finality; adolescents unresolved grief; regression; honest age-appropriate communication; avoid 'sleeping'/'gone away'; reassure not their fault; most supported by family and school, some need specialist support, groups, play/drawing therapy). Marked: prolonged grief criteria, Bhutan rituals (expert/local). No image used. */
registerPage({
id: "childhood-grief",
title: "Grief in children",
subtitle: "Children grieve differently from adults — in bursts, through play and behaviour, and with ideas about death that change with age. Honest simple words, reassurance that it was not their fault, routine and inclusion in family rituals help most children; a few need specialist help.",
age: "Children and adolescents", specs: ["paeds","psych"],
keywords: ["childhood grief","bereaved child","child bereavement","death of parent child","explaining death to children","prolonged grief child"],
related: ["last-days-of-life","palliative-child","anxiety-depression-child","ptsd-adult","suicide-self-harm","bullying-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Under 5s often do not understand death is permanent; 5–9-year-olds begin to; adolescents may hide grief (guides).${r(1)} Be honest, avoid 'sleeping' or 'gone away', reassure it was not their fault; most children cope with family and school support (guides).${r(1)}</p>
<div class="glance">
<div><h4>Truth</h4><p>Simple words.</p></div>
<div><h4>Avoid</h4><p>'Sleeping'.</p></div>
<div><h4>Guilt</h4><p>Not your fault.</p></div>
<div><h4>Routine</h4><p>Keep it.</p></div>
<div><h4>Include</h4><p>Rituals.</p></div>
<div><h4>Refer</h4><p>If stuck.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Families in Bhutan grieve within Buddhist rites (prayers, 49-day observances); children can be included in age-appropriate ways ${LB.loc()}. School counsellors are available in most schools ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "By age (guides)", html: `
${tbl(["Age", "Understanding"], [["< 5", "Not permanent; may expect return"],["5–9", "Grasping finality; magical thinking, guilt"],["10+", "Adult-like; hides feelings"]])}
` },

{ id: "patho", title: "Behaviour", html: `
<p>Regression, sleep problems, school difficulty, anger (guides).</p>
` },

{ id: "conflicts", title: "Funeral attendance", html: `
<p>Offer the choice with preparation ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Signs", html: `
<ul><li>Bedwetting, clinginess, irritability, withdrawal, somatic complaints (guides).</li></ul>
` },

{ id: "ddx", title: "When it is more than grief", html: `
${tbl(["Feature", "Think"], [["Intrusive memories, avoidance", "PTSD"],["Persistent low mood", "Depression"],["Self-harm talk", "Urgent assessment"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Assessment", html: `
<p>Talk to child and carer; school report ${LB.exp()}.</p>
` },

{ id: "staging", title: "Grieving child tool", html: `
<p>Enter age and tick features: the tool gives age-appropriate advice and referral flags (guides).</p>
<div class="calc" data-calc="griefchild"></div>
` },

{ id: "manage", title: "Support", html: `
<ul><li>Honest information, routine, memory boxes, rituals (guides).</li><li>Support the surviving parent ${LB.exp()}.</li><li>Specialist bereavement support if needed (guides).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Not for normal grief; treat depression/PTSD if present ${LB.exp()}.</p>
` },

{ id: "populations", title: "Sudden or violent death", html: `
<p>Higher risk of traumatic grief ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["4-year-old asks when mother is coming back", "Gentle repeated truth"],
["Teen withdrawn 1 year after father's suicide", "Specialist support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, school failure, substance use ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Check at anniversaries and transitions ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bereaved child", [F.s("Age-appropriate truth"), F.a, F.e("Routine, inclusion, reassurance"), F.a, F.e("Refer if risk or persistent")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Euphemisms", "Fear, confusion", "Clear words"],
["Excluding child completely", "Isolation", "Include"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Under-5 understanding?", "Not permanent (guides).")}
${qa("Intern/MO", "Words to avoid?", "'Sleeping', 'gone away'.")}
${qa("Specialist", "Refer when?", "Self-harm, PTSD, disabling grief.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Child bereavement guides: East Lothian Council; Lurie Children's; Haringey; Nottinghamshire; Cruse; Marie Curie; Edinburgh — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Guides", "<span class='warn'>Search summaries</span>", "Core"],
["Referral criteria", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "griefchild"]], "qc")}
` }
]
});
