/* Biceps tendinopathy and biceps tendon rupture — NEW (batch N-117, 15 Dec 2026).
   Related: shoulder-adult, elbow-injuries, hand-elbow-tendinopathy, achilles-tendon-rupture, shoulder-dislocation.
   Sources read: Merck Manual Professional, Tendinopathy (commonly rotator cuff and long head of biceps; bicipital tendinopathy — pain aggravated
   by shoulder flexion or resisted supination, tenderness over bicipital groove by rolling the tendon; NSAIDs short-term only; glucocorticoid
   injection into sheath short-term relief, not into the tendon — rupture; fluoroquinolones increase tendinopathy and rupture). Search summaries:
   PMC reviews on distal biceps rupture (hook test sensitivity ~78–83%, negative does not exclude; repair ideally within a few weeks; delayed
   cases may need graft reconstruction; partial tears mostly non-operative) and proximal rupture (conservative, more common in older people,
   residual cosmetic deformity and cramping, limited evidence for surgery). Bhutan STG 2024: no section. Marked: rehab timelines, Bhutan
   referral (expert/local). No image used. */
registerPage({
id: "biceps-tendon",
title: "Biceps tendon problems (tendinopathy and rupture)",
subtitle: "Pain at the front of the shoulder is often biceps tendinopathy, usually alongside rotator cuff problems. A sudden 'pop' with a bulge in the mid-arm is a proximal rupture and usually needs no surgery. A pop at the elbow when lifting a heavy load is a distal rupture: in a working adult it needs orthopaedic repair within weeks.",
age: "Adults", specs: ["ortho"],
keywords: ["biceps tendinitis", "bicipital tendinopathy", "biceps tendon rupture", "distal biceps rupture", "Popeye sign", "long head biceps rupture", "hook test", "anterior shoulder pain", "biceps tear"],
related: ["shoulder-adult", "elbow-injuries", "hand-elbow-tendinopathy", "achilles-tendon-rupture", "shoulder-dislocation"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Tendinopathy</b>: pain with shoulder flexion or resisted supination, tender bicipital groove; rest, loading physiotherapy, short-term NSAIDs (Merck).${r(1)} <b>Proximal rupture</b>: usually conservative (reviews). <b>Distal rupture</b>: hook test; repair within a few weeks (reviews).${r(2)}</p>
<div class="glance">
<div><h4>Shoulder pain</h4><p>Tendinopathy.</p></div>
<div><h4>Popeye</h4><p>Conservative.</p></div>
<div><h4>Elbow pop</h4><p>Urgent ortho.</p></div>
<div><h4>Hook test</h4><p>Distal.</p></div>
<div><h4>Injection</h4><p>Not into tendon.</p></div>
<div><h4>Quinolones</h4><p>Rupture risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section ${r(3)}. Farmers, construction workers and archers load the biceps heavily ${LB.loc()}. Distal repair is done at JDWNRH and regional referral hospitals — refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Feature"], [
["Bicipital tendinopathy", "Anterior shoulder pain (Merck)"],
["Proximal (long head) rupture", "Older, 'Popeye' bulge (reviews)"],
["Distal rupture", "Pop at elbow, eccentric load, men 40–60 " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Repetitive loading and failed healing (Merck); rupture of degenerate tendon; distal rupture from forced extension against flexed elbow ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Proximal rupture in young worker", "Surgery", "Conservative", "Discuss; limited evidence (reviews)"]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Tendinopathy: groove tenderness, pain on resisted supination/flexion (Merck).</li>
<li>Distal: bruising at elbow, hook test abnormal (reviews).</li>
<li>Proximal: bulge, bruising in arm.</li>
</ul>
` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [
["Rotator cuff tendinopathy", "Painful arc (see shoulder-adult)"],
["Cervical radiculopathy", "Neck pain, dermatomal"],
["Elbow tendinopathy", "Epicondyle (see hand-elbow-tendinopathy)"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["Ultrasound", "Tendinopathy, partial tear " + LB.exp()],
["MRI", "Distal rupture uncertain " + LB.exp()]])}` },

{ id: "staging", title: "Biceps tool", html: `
<p>Choose the site and tick findings: the tool names the problem and plan (Merck; reviews).</p>
<div class="calc" data-calc="bicepsrupt"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Tendinopathy: modify activity, progressive loading, ${dr("ibuprofen")} short-term (Merck).</li>
<li>Proximal rupture: sling for comfort, early movement (reviews; expert).</li>
<li>Distal complete rupture: orthopaedic repair within weeks (reviews).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Note"], [
[dr("ibuprofen"), "Short-term (Merck)"],
[dr("diclofenac"), "Alternative"],
["Steroid injection", "Sheath only; short-term (Merck)"],
[dr("ciprofloxacin"), "Avoid in tendon disease (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `${tbl(["Group", "Point"], [
["Older adults", "Proximal rupture, cuff tear"],
["Athletes, manual workers", "Distal rupture"]])}` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["45-year-old carpenter, elbow pop lifting beam", "Hook test; urgent ortho"],
["70-year-old, painless bulge", "Reassure"],
["Shoulder pain after ciprofloxacin", "Stop drug"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Weak supination (untreated distal), cramping, cosmetic deformity (reviews).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Physiotherapy; review 6 weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Biceps problem", [F.s("Where?"), F.a, F.b([["Shoulder pain", F.e("Tendinopathy: rehab")], ["Arm bulge", F.e("Proximal: conservative")], ["Elbow pop", F.e("Distal: urgent ortho")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing distal rupture as 'sprain'", "Late repair", "Hook test"],
["Injecting the tendon", "Rupture", "Sheath only"],
["Surgery for every proximal rupture", "No benefit", "Conservative"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Popeye sign?", "Proximal long head rupture.")}
${qa("Intern/MO", "Test for distal rupture?", "Hook test.")}
${qa("Specialist", "Why repair distal early?", "Retraction; late cases need grafts (reviews).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Tendinopathy. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/bursa-muscle-and-tendon-disorders/tendinopathy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Reviews of distal and proximal biceps rupture (PMC8167284, PMC4896873; PubMed 37578400 hook test) via search summaries.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck tendinopathy", "<span class='pass'>Read directly</span>", "Tendinopathy"],
["Rupture reviews", "<span class='warn'>Search summaries</span>", "Timing"],
["Calculator", "<span class='pass'>Tested</span>", "bicepsrupt"]], "qc")}` }
]
});
