/* Diabetic neuropathy (peripheral and autonomic) — NEW (batch N-208, 22 Dec 2026). Related: dm-adult, diabeticfoot-adult, neuropathy-adult, gastroparesis, orthostatic-hypotension-pots, ed-adult, chronic-pain, carpal-tunnel-adult, anaemia-adult, charcot-marie-tooth. Sources (search summaries): ADA Standards of Care (2025 summary; 2026 Retinopathy, Neuropathy and Foot Care section dc26-S012) and ADA 2017 position statement (dc16-2042): exam includes history, small- and large-fibre tests and 10-g monofilament annually for ulcer risk; up to 50% DPN asymptomatic. AAFP 2024 Diabetic peripheral neuropathy (Am Fam Physician; PMID 38574212): duloxetine and pregabalin first line, also gabapentin and amitriptyline; guidelines recommend against opioids. Reviews (PMC6092893 and table; PMC12690177; Drugs Aging s40266-025-01267-5): 10-g monofilament alone detects advanced neuropathy and identifies ulcer/amputation risk. RACGP diabetes-related neuropathy. Screening timing (T2 at diagnosis, T1 after 5 years), forms, B12 on metformin, glycaemic control effects, autonomic management recalled, marked. Calculator: dpncalc. */
registerPage({
id: "diabetic-neuropathy",
title: "Diabetic neuropathy (peripheral and autonomic)",
subtitle: "Diabetic neuropathy is the commonest chronic complication of diabetes, affecting up to half of people with long-standing disease, and up to 50% are asymptomatic. Distal symmetric polyneuropathy causes \"stocking-glove\" numbness, tingling, burning pain, loss of protective sensation, and foot ulcers and amputations. Other forms include autonomic neuropathy (postural hypotension, resting tachycardia, gastroparesis, erectile dysfunction, bladder dysfunction, hypoglycaemia unawareness), mononeuropathies (cranial III, carpal tunnel), radiculoplexus neuropathy (diabetic amyotrophy) and treatment-induced neuropathy. ADA: screen at diagnosis of type 2 diabetes and 5 years after type 1, then annually. Screening includes history, small-fibre tests (pinprick, temperature), large-fibre tests (vibration with a 128 Hz tuning fork) and the 10 g monofilament for ulcer risk. Exclude B12 deficiency (especially on metformin), hypothyroidism, alcohol, CKD and paraproteinaemia. Management: optimise glucose (prevents progression in type 1, modest effect in type 2), blood pressure and lipids, foot protection and education. For painful neuropathy, first-line options are pregabalin or gabapentin, duloxetine, or amitriptyline (tricyclic); avoid opioids. Treat autonomic features specifically.",
age: "Adults with diabetes", specs: ["endo","neuro"],
keywords: ["diabetic neuropathy","diabetic peripheral neuropathy","painful diabetic neuropathy","monofilament test","loss of protective sensation","duloxetine pregabalin","amitriptyline neuropathic pain","autonomic neuropathy","diabetic amyotrophy","vibration tuning fork","B12 metformin neuropathy","diabetic foot risk"],
related: ["dm-adult","diabeticfoot-adult","neuropathy-adult","gastroparesis","orthostatic-hypotension-pots","ed-adult","chronic-pain","carpal-tunnel-adult","anaemia-adult","charcot-marie-tooth"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Annual screening with history, small- and large-fibre tests and 10-g monofilament; up to 50% asymptomatic;${r(1)} painful DPN: duloxetine, pregabalin, gabapentin or amitriptyline; avoid opioids.${r(2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Yearly.</p></div>
<div><h4>Test</h4><p>Monofilament.</p></div>
<div><h4>Also</h4><p>Vibration, pinprick.</p></div>
<div><h4>Exclude</h4><p>B12, thyroid.</p></div>
<div><h4>Pain</h4><p>Gabapentinoid/TCA.</p></div>
<div><h4>Protect</h4><p>Feet.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Monofilaments and 128 Hz tuning forks are cheap — use them at every annual diabetes review in BHUs and NCD clinics; amitriptyline and gabapentin are on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>DPN is the main driver of diabetic foot ulcers and amputations ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hyperglycaemia → polyol pathway, AGEs, oxidative stress, microvascular injury of nerves; length-dependent axonal loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ranking of first-line agents.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Numbness, burning, shooting pain worse at night, allodynia, unsteady gait, painless ulcers; autonomic symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>B12 deficiency, alcohol, hypothyroidism, CKD, chemotherapy, paraprotein, CIDP, lumbar stenosis, PAD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Monofilament, vibration, pinprick, ankle reflexes.</li><li>B12, TSH, U&E, HbA1c; SPEP if atypical.</li><li>Nerve conduction if atypical/asymmetric.</li></ul>
` },

{ id: "staging", title: "DPN tool", html: `
<p>Enter findings: the tool grades risk and suggests treatment.</p>
<div class="calc" data-calc="dpncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Glycaemic, BP, lipid control; stop smoking/alcohol.</li><li>Foot care education, footwear, podiatry.</li><li>Painful DPN: pregabalin/gabapentin, duloxetine or amitriptyline; combine if partial.${r(2)}</li><li>No opioids (including tramadol long-term).${r(2)}</li><li>Autonomic: treat orthostatic hypotension, gastroparesis, ED, bladder.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; ${dr("metformin")} (check B12); duloxetine, pregabalin, capsaicin cream (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: low-dose TCA risk (falls, anticholinergic).</li><li>Rapid glucose lowering can cause treatment-induced neuropathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Asymmetric weakness thigh, weight loss", "Diabetic amyotrophy — exclude other causes"],["Insensate foot with hot swollen midfoot", "Charcot foot — offload"],["Severe pain despite gabapentin", "Add/switch to duloxetine or TCA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulcers, infection, Charcot foot, amputation, falls, silent MI, sudden death (autonomic).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual screening; foot checks every visit if high risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetes review", [F.s("Monofilament + vibration"), F.a, F.d("Neuropathy?"), F.b([["Yes", F.e("Foot protection, pain treatment, exclude B12")], ["No", F.e("Recheck yearly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining feet", "Missed risk", "Every review"],["Opioids for pain", "Dependence", "Gabapentinoid/TCA/SNRI"],["Missing B12 deficiency", "Treatable cause missed", "Check on metformin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening tool?", "10-g monofilament.")}
${qa("Intern/MO", "First-line painful DPN drugs?", "Pregabalin/gabapentin, duloxetine, amitriptyline.")}
${qa("Specialist", "Drug causing B12 deficiency?", "Metformin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADA Standards of Care: retinopathy, neuropathy and foot care (summary) (via search summary). <a href="https://knowt.com/note/377d256f-b9bd-4def-b3f0-9f0e915575c8/ADA-Standards-of-Care-2025--Retinopathy" target="_blank" rel="noopener">Summary</a></li>
<li id="ref-2">AAFP. Diabetic peripheral neuropathy: prevention and treatment (2024) (via search summary). <a href="https://www.aafp.org/afp/2024/0300/diabetic-peripheral-neuropathy" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">Diabetic neuropathy review (PMC6092893) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6092893" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">RACGP. Diabetes-related neuropathy (via search summary). <a href="https://www.racgp.org.au/clinical-resources/clinical-guidelines/key-racgp-guidelines/view-all-racgp-guidelines/management-of-type-2-diabetes/complications/diabetes-related-neuropathy" target="_blank" rel="noopener">RACGP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screening components, asymptomatic 50%, first-line drugs, no opioids", "<span class='warn'>Search summary</span>", "ADA/AAFP"],["Timing, forms, autonomic care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dpncalc"]], "qc")}
` }
]
});
