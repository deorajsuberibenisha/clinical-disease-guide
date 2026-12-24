/* Rectal foreign body — NEW (batch N-133, 16 Dec 2026). Related: anal-fissure, perianal-abscess, assault-medicolegal, swallowed-foreign-body, bowel-obstruction-adult. Sources read: Merck Manual Professional, Rectal foreign bodies (Apr 2025 — inserted or swallowed (bones, toothpicks) or eroded (pessaries, sponges); sudden excruciating pain on defecation = penetrating object; frank blood = laceration/perforation; digital examination, X-ray, upright film for free air, CT for radiolucent; image before digital exam if stable; local anaesthetic, retractor, grasp; no blind attempts; peristalsis may bring object down; endoscopic removal first-line before surgery unless unstable; WSES-AAST anorectal emergency guidelines). Marked: post-removal sigmoidoscopy, assault care (expert). No image used. */
registerPage({
id: "rectal-foreign-body",
title: "Rectal foreign body",
subtitle: "Objects in the rectum may be inserted, swallowed (bones, toothpicks) or eroded from nearby organs. Patients are often embarrassed and delay. X-ray first to protect yourself from sharp objects, remove palpable objects under local anaesthetic, never grab blindly, and look for perforation.",
age: "Adults", specs: ["surg","emerg"],
keywords: ["rectal foreign body","anal foreign body","object in rectum","retained rectal object"],
related: ["anal-fissure","perianal-abscess","assault-medicolegal","swallowed-foreign-body","bowel-obstruction-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden excruciating pain on defecation suggests a penetrating object; blood suggests laceration or perforation (Merck).${r(1)} <b>X-ray before digital exam</b>; remove palpable objects under local anaesthetic; no blind attempts; endoscopy first-line; surgery if unstable or perforated (Merck).${r(1)}</p>
<div class="glance">
<div><h4>First</h4><p>X-ray.</p></div>
<div><h4>Free air</h4><p>Surgery.</p></div>
<div><h4>Palpable</h4><p>LA + grasp.</p></div>
<div><h4>High</h4><p>Endoscopy.</p></div>
<div><h4>Never</h4><p>Blind grasp.</p></div>
<div><h4>Care</h4><p>Non-judgemental.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients may give an incomplete history because of shame — private, respectful care helps ${LB.exp()}. Endoscopy at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Sources (Merck)", html: `
${tbl(["Type", "Examples"], [["Inserted", "Bottles, toys, packets"],["Swallowed", "Bones, toothpicks"],["Eroded", "Pessaries, sponges, stones"]])}
` },

{ id: "patho", title: "Site (Merck)", html: `
<p>Usually mid-rectum, unable to pass the anterior angulation.</p>
` },

{ id: "conflicts", title: "Approach", html: `
<p>Endoscopy before surgery when stable (Merck).</p>
` },

{ id: "presentation", title: "Presentation (Merck)", html: `
<ul><li>Pain, bleeding, inability to pass stool; peritonitis if perforated.</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Sign", "Meaning"], [["Peritonism, fever", "Perforation"],["Frank blood", "Laceration"]])}
` },

{ id: "invest", title: "Imaging (Merck)", html: `
<p>Abdominal X-ray, upright film, CT if radiolucent.</p>
` },

{ id: "staging", title: "Rectal FB tool", html: `
<p>Choose object and tick findings: the tool gives the plan (Merck).</p>
<div class="calc" data-calc="rectfb"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Local anaesthetic, anal dilation, grasp.</li><li>Endoscopic removal if high.</li><li>Surgery for failure or perforation.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Local anaesthetic gel and infiltration for removal ${LB.exp()}; antibiotics for perforation (${dr("ceftriaxone")} + ${dr("metronidazole")}).</p>
` },

{ id: "populations", title: "Assault", html: `
<p>Consider non-consensual insertion — medico-legal care (see assault-medicolegal).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Bottle palpable, stable", "Remove under LA"],
["Free air on film", "Surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, sphincter injury, sepsis ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Sigmoidoscopy after removal; observe for delayed perforation ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rectal FB", [F.s("Stable? X-ray"), F.a, F.b([["Perforation", F.e("Surgery")], ["Palpable", F.e("LA removal")], ["High", F.e("Endoscopy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Digital exam before X-ray", "Injury from sharp object", "Image first"],
["Blind grasping", "Pushes higher", "Visualise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First imaging?", "X-ray with upright film (Merck).")}
${qa("Intern/MO", "Palpable object?", "Local anaesthetic, dilate, grasp (Merck).")}
${qa("Specialist", "Unpalpable?", "Endoscopy; no blind attempts (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Rectal foreign bodies. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/bezoars-and-foreign-bodies/rectal-foreign-bodies" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Post-removal care", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "rectfb"]], "qc")}
` }
]
});
