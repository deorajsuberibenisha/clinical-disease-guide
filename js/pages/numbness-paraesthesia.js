/* Numbness and tingling (paraesthesia) in adults: an approach — NEW (batch N-114, 14 Dec 2026).
   Related: neuropathy-adult, carpal-tunnel-adult, ulnar-neuropathy-cubital, cauda-equina-syndrome, gbs-adult, stroke-adult, ms-adult, leprosy, lbp-adult.
   Sources read: Merck Manual Professional, Numbness (mechanisms — ischaemia, demyelination, compression, toxins; red flags — sudden onset,
   rapid weakness, Uhthoff, dyspnoea, cauda equina/conus signs, bilateral deficits below a segment, face and body, entire limb; pattern —
   part of one limb peripheral, hemibody brain, level myelopathy, stocking-glove axonal polyneuropathy; tests — CBC, electrolytes, renal,
   RPR, glucose/HbA1c, B12, folate, TSH; NCS/EMG for peripheral, MRI for CNS/radiculopathy). Bhutan STG 2024 leprosy and diabetes foot sections
   (checked by keyword). Marked: Bhutan causes (leprosy, isoniazid, alcohol), hyperventilation, timing of MRI (expert/local). No image used. */
registerPage({
id: "numbness-paraesthesia",
title: "Numbness and tingling (paraesthesia) in adults",
subtitle: "'Jhum jhum' in the hands or feet is a daily OPD complaint. Most is diabetic neuropathy, B12 deficiency or carpal tunnel — but sudden numbness can be a stroke, and numbness with bladder change or a sensory level can be cord compression. The pattern tells you which.",
age: "Adults", specs: ["neuro", "medicine"],
keywords: ["numbness", "tingling", "paraesthesia", "pins and needles", "burning feet", "stocking glove", "sensory loss", "jhum jhum", "hand numbness", "foot numbness", "approach to numbness"],
related: ["neuropathy-adult", "carpal-tunnel-adult", "ulnar-neuropathy-cubital", "cauda-equina-syndrome", "gbs-adult", "stroke-adult", "ms-adult", "leprosy", "lbp-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The <b>pattern localises</b>: part of one limb = peripheral nerve/root; one side of face and body = brain; level on trunk = cord; stocking-glove = polyneuropathy (Merck).${r(1)} <b>Red flags</b>: sudden onset, rapid weakness, breathlessness, saddle anaesthesia/incontinence, sensory level (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Glove</h4><p>Neuropathy.</p></div>
<div><h4>One limb</h4><p>Nerve/root.</p></div>
<div><h4>Half body</h4><p>Brain.</p></div>
<div><h4>Level</h4><p>Cord — MRI.</p></div>
<div><h4>Saddle</h4><p>Cauda equina.</p></div>
<div><h4>Tests</h4><p>Glucose, B12, TSH.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan think of diabetes, alcohol, B12 deficiency (vegetarian diets, metformin), isoniazid without pyridoxine, and <b>leprosy</b> (thickened nerves, skin patches) ${LB.loc()}. The STG leprosy section asks for sensory testing of patches and nerve palpation ${r(2)}. MRI is available only at JDWNRH and some regional hospitals — red flags need early referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Patterns (Merck)", html: `
${tbl(["Pattern", "Site of lesion"], [
["Part of one limb", "Peripheral nerve or root"],
["Hemibody ± face", "Brain"],
["Below a dermatomal level, both sides", "Spinal cord"],
["Stocking-glove", "Axonal polyneuropathy"],
["Saddle area", "Cauda equina/conus"]])}
` },

{ id: "patho", title: "Mechanisms (Merck)", html: `<p>Ischaemia (stroke), demyelination (MS, GBS), compression (disc, tumour, entrapment), metabolic/toxic damage (diabetes, alcohol, B12, drugs), infection (leprosy, HIV) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Carpal tunnel typical", "Nerve studies first", "Splint first", "Clinical diagnosis; test if surgery considered (Merck)"]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Onset (minutes vs months), distribution, weakness, bladder/bowel, pain (Merck) ${r(1)}.</li>
<li>Diabetes, alcohol, diet, drugs (isoniazid, metronidazole, chemotherapy), HIV, leprosy contacts.</li>
<li>Exam: map sensory loss, power, reflexes, palpate ulnar/peroneal nerves, skin patches, Tinel/Phalen.</li>
</ul>
` },

{ id: "ddx", title: "Common causes", html: `
${tbl(["Cause", "Clue"], [
["Diabetic neuropathy", "Feet first, burning (see neuropathy-adult)"],
["B12 deficiency", "Vegetarian, metformin, anaemia, ataxia"],
["Carpal tunnel", "Night tingling, thumb–ring (see carpal-tunnel-adult)"],
["Ulnar neuropathy", "Little finger (see ulnar-neuropathy-cubital)"],
["Radiculopathy", "Back/neck pain, dermatome (see lbp-adult)"],
["Leprosy", "Patches, thick nerves (see leprosy)"],
["Hyperventilation", "Perioral + both hands, anxiety " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations (Merck)", html: `
${tbl(["Suspected", "Tests"], [
["Polyneuropathy", "Glucose/HbA1c, B12, folate, TSH, renal, FBC, RPR, HIV"],
["Entrapment / root", "Nerve conduction/EMG; MRI if surgery considered"],
["Brain or cord", "MRI (CT if MRI delayed)"]])}
` },

{ id: "staging", title: "Numbness tool", html: `
<p>Choose pattern and onset and tick features: the tool localises and flags emergencies (Merck).</p>
<div class="calc" data-calc="numbcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Emergencies: stroke pathway; cord/cauda equina — urgent MRI and surgery; GBS — admit (Merck).</li>
<li>Treat cause: glucose control, ${dr("vitamin_b12")} replacement, stop alcohol, pyridoxine with isoniazid ${LB.exp()}.</li>
<li>Foot care for sensory loss ${LB.exp()}.</li>
<li>Painful neuropathy: see neuropathy-adult.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("vitamin_b12"), "B12 deficiency", LB.exp()],
[dr("amitriptyline") + " / " + dr("gabapentin"), "Painful neuropathy", "See neuropathy-adult"],
["Pyridoxine", "Prevent isoniazid neuropathy", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Carpal tunnel common; meralgia " + LB.exp()],
["HIV", "Distal sensory neuropathy " + LB.exp()],
["Diabetes", "Annual foot screen"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Sudden left face and arm numbness 1 h ago", "Stroke pathway"],
["Tingling feet ascending over 3 days with weak legs", "GBS — admit"],
["Monk with burning feet, vegetarian, anaemia", "B12"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Foot ulcers, Charcot joint", LB.exp()],
["Burns, injuries from loss of sensation", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review results in 2–4 weeks; re-examine for progression ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Numbness", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("Emergency: stroke, cord, GBS")], ["No", F.d("Pattern?")]]), F.a, F.b([["Glove", F.e("Neuropathy screen")], ["One limb", F.e("Entrapment/root")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Vitamin injections for every tingle", "Misses cause", "Pattern + tests"],
["Missing sensory level", "Cord compression", "Map sensation on trunk"],
["Not palpating nerves", "Missed leprosy", "Palpate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Stocking-glove numbness suggests?", "Axonal polyneuropathy (Merck).")}
${qa("Intern/MO", "First blood tests for polyneuropathy?", "Glucose/HbA1c, B12, folate, TSH, renal, FBC, RPR (Merck).")}
${qa("Specialist", "Red flags?", "Sudden onset, rapid weakness, dyspnoea, saddle anaesthesia, sensory level, face + body (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Numbness. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/symptoms-of-neurologic-disorders/numbness" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (leprosy, diabetes).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck numbness", "<span class='pass'>Read directly</span>", "Patterns, red flags, tests"],
["Bhutan STG", "<span class='pass'>Keyword check</span>", "Leprosy, diabetes"],
["Bhutan causes, treatment details", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "numbcheck"]], "qc")}` }
]
});
