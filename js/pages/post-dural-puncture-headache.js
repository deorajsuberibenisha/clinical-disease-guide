/* Post-dural puncture headache — NEW (batch N-125, 16 Dec 2026).
   Related: headache-pregnancy, headache-adult, labour-preg, perioperative-care, cerebral-venous-thrombosis.
   Sources (search summaries): ICHD-3 7.2.1 Post-dural puncture headache (low-CSF-pressure headache within 5 days of dural puncture, not
   better accounted for by another diagnosis; remits within 2 weeks or after epidural blood patch; risk factors female, age 31–50, previous
   PDPH, bevel perpendicular; small-calibre needles reduce incidence); review (orthostatic — worse within 15 min sitting/standing, better
   within 15 min lying; most within 3 days; up to 29% headache only); review (16–18 G accidental dural puncture → PDPH 50–80%; conservative
   management often inadequate; epidural blood patch most effective, 55–75%). Marked: caffeine dosing, blood-patch timing, pencil-point needles
   (expert). No image used. */
registerPage({
id: "post-dural-puncture-headache",
title: "Post-dural puncture headache (spinal headache)",
subtitle: "After a spinal anaesthetic, epidural or lumbar puncture, a headache that is worse on sitting or standing and better lying down is usually a CSF leak. Most settle within two weeks; severe cases need an epidural blood patch. But any headache that is not clearly positional, or comes with high BP or neurological signs, needs a search for other causes.",
age: "Adults", specs: ["medicine", "obg", "neuro"],
keywords: ["post-dural puncture headache", "PDPH", "spinal headache", "post-lumbar puncture headache", "epidural blood patch", "accidental dural puncture", "low CSF pressure headache"],
related: ["headache-pregnancy", "headache-adult", "labour-preg", "perioperative-care", "cerebral-venous-thrombosis"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">PDPH starts within 5 days of dural puncture, is worse within 15 min of sitting/standing and better lying, and usually resolves within 2 weeks (ICHD-3).${r(1)} Large-needle accidental puncture → 50–80%; <b>epidural blood patch</b> is the most effective treatment (reviews).${r(2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>≤ 5 days.</p></div>
<div><h4>Postural</h4><p>Key.</p></div>
<div><h4>Usually</h4><p>&lt; 2 weeks.</p></div>
<div><h4>Severe</h4><p>Blood patch.</p></div>
<div><h4>Not postural</h4><p>Look again.</p></div>
<div><h4>Prevent</h4><p>Fine needles.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Spinal anaesthesia is widely used for caesarean section in Bhutan ${LB.loc()}. Blood patch is done by anaesthetists at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors (ICHD-3)", html: `${tbl(["Factor", "Note"], [["Female, 31–50, previous PDPH", "ICHD-3"],["Large/cutting needle", "Smaller needles reduce risk"],["Accidental epidural puncture", "50–80% (review)"]])}` },

{ id: "patho", title: "Mechanism", html: `<p>CSF leak → low pressure → traction on pain-sensitive structures and venous dilatation (ICHD-3 low-CSF-pressure group).</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["Prophylactic blood patch", "Yes", "No", "Not routine " + LB.exp()]])}` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Fronto-occipital headache, neck stiffness, nausea, tinnitus, hearing change, photophobia; diplopia (CN VI) uncommon ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Must exclude", html: `${tbl(["Condition", "Clue"], [["Pre-eclampsia", "BP"],["Cerebral venous thrombosis", "Not postural, seizures"],["Subdural haematoma", "Drowsiness — rare after PDPH"],["Meningitis", "Fever"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations", html: `<p>Clinical diagnosis; imaging only for atypical features ${LB.exp()}.</p>` },

{ id: "staging", title: "PDPH tool", html: `
<p>Enter days and needle, tick features: the tool supports diagnosis and plan (ICHD-3; reviews).</p>
<div class="calc" data-calc="pdphplan"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Conservative: fluids, ${dr("paracetamol")}, ${dr("ibuprofen")}, caffeine ${LB.exp()}.</li><li>Epidural blood patch for severe/persistent (reviews).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("paracetamol"), "Regular"],[dr("ibuprofen"), "If no contraindication"],["Caffeine", "Short-term benefit " + LB.exp()]])}` },

{ id: "populations", title: "Postpartum", html: `<p>Common after spinal/epidural; mother needs help caring for baby while flat ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Day 2 after CS, cannot sit up", "Blood patch referral"],["Day 6, headache now constant, seizure", "CVT/eclampsia — imaging"]])}` },

{ id: "complications", title: "Complications", html: `<p>Subdural haematoma, chronic headache (rare) ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review daily while in hospital ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Headache after spinal", [F.s("Postural? BP? Neuro?"), F.a, F.b([["Typical", F.e("Conservative → blood patch")], ["Atypical", F.e("Imaging, other causes")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling every postpartum headache PDPH", "Missed eclampsia/CVT", "Check posture, BP"],["Bed rest to prevent", "No benefit " + LB.exp(), "Mobilise"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Onset limit?", "Within 5 days (ICHD-3).")}
${qa("Intern/MO", "Most effective treatment?", "Epidural blood patch (review).")}
${qa("Specialist", "Risk after 16 G accidental puncture?", "50–80% (review).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">International Headache Society. ICHD-3, 7.2.1 Post-dural puncture headache (ichd-3.org; via search summary).</li>
<li id="ref-2">Reviews: PMC9039472; J Headache Pain 2024 (s10194-024-01765-8); Leiden thesis chapters (via search summaries).</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["ICHD-3, reviews", "<span class='warn'>Search summaries</span>", "Criteria"],["Caffeine, timing", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pdphplan"]], "qc")}` }
]
});
