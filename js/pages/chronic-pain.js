/* Chronic pain in adults (chronic primary and secondary pain; opioid stewardship) — NEW (batch N-114, 14 Dec 2026).
   Related: fibromyalgia-adult, lbp-adult, neuropathy-adult, oa-adult, complex-regional-pain-syndrome, somatic-symptom-adult, depression-adult, palliative-care.
   Sources read: NICE NG193 (2021) Chronic pain (primary and secondary): assessment (person-centred, impact on life, mood, work, sleep,
   trauma, substance use), supervised group exercise programme, psychological therapy (ACT/CBT), single course of acupuncture; do not offer
   biofeedback, TENS, ultrasound, interferential; consider antidepressant (amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine,
   sertraline) ≥ 18 y; specialist advice 16–17 y; do not initiate antiepileptics incl. gabapentinoids, antipsychotics, benzodiazepines,
   steroid/LA trigger-point injections, ketamine, NSAIDs, opioids, paracetamol for chronic primary pain; shared decisions on stopping with
   discussion of withdrawal). Merck Chronic widespread (centralized/nociplastic) pain (> 3 months; central sensitisation; multimodal therapy;
   education, CBT, physical therapy; pain programmes with tapering). Bhutan STG 2024 Table 1.9 analgesics (paracetamol, ibuprofen, diclofenac,
   morphine, pethidine — acute). NEML 2025: amitriptyline 25 mg, fluoxetine 20 mg, gabapentin 300 mg, morphine, tramadol injection (checked).
   Marked: amitriptyline titration, taper rate, neuropathic choices (NICE CG173, not read), Bhutan context (expert/local). No image used. */
registerPage({
id: "chronic-pain",
title: "Chronic pain in adults",
subtitle: "Pain lasting more than 3 months is common, disabling and often over-treated with tablets that do little. The most effective treatments are understanding the pain, staying active, psychological support and — for some — an antidepressant. Opioids and gabapentinoids should not be started for chronic primary pain.",
age: "Adults (16+)", specs: ["medicine", "rehab", "psych"],
keywords: ["chronic pain", "chronic primary pain", "persistent pain", "nociplastic pain", "central sensitisation", "chronic widespread pain", "opioid tapering", "pain management programme", "NICE NG193", "amitriptyline pain", "body pain all over"],
related: ["fibromyalgia-adult", "lbp-adult", "neuropathy-adult", "oa-adult", "complex-regional-pain-syndrome", "somatic-symptom-adult", "depression-adult", "palliative-care"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic pain persists or recurs for <b>&gt; 3 months</b> (Merck).${r(2)} For chronic primary pain: <b>exercise programme, psychological therapy</b>, consider acupuncture and an <b>antidepressant</b> (NICE NG193).${r(1)} <b>Do not start</b> opioids, gabapentinoids, NSAIDs, paracetamol, benzodiazepines or trigger-point injections for chronic primary pain (NICE NG193).${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>&gt; 3 months.</p></div>
<div><h4>Explain</h4><p>Sensitised system.</p></div>
<div><h4>Move</h4><p>Exercise.</p></div>
<div><h4>Mind</h4><p>CBT/ACT.</p></div>
<div><h4>Drug</h4><p>Antidepressant.</p></div>
<div><h4>Avoid</h4><p>Opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG analgesic table covers acute pain (paracetamol, ibuprofen, diclofenac, morphine, pethidine) ${r(3)}; there is no chronic-pain section ${r(3)}. Repeated diclofenac injections for 'body ache' in OPD are common and harmful ${LB.loc()}. ${dr("amitriptyline")} 25 mg, ${dr("fluoxetine")} and ${dr("gabapentin")} are on the NEML ${r(3)}. Physiotherapy units exist at district hospitals; traditional medicine (sowa rigpa) is often used alongside ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Examples", "Source"], [
["Chronic primary pain", "Fibromyalgia, chronic widespread pain, non-specific back pain, IBS-type pain", "NICE NG193"],
["Chronic secondary — musculoskeletal", "Osteoarthritis, RA", "NICE NG193"],
["Neuropathic", "Diabetic, post-herpetic, trigeminal", LB.exp()],
["Cancer pain", "See palliative-care", "—"]])}
` },

{ id: "patho", title: "Why pain persists", html: `
${F.chart("Central sensitisation (Merck)", [F.e("Injury or no clear injury"), F.a, F.e("Nervous system amplifies signals"), F.a, F.e("Pain, fatigue, poor sleep, low mood"), F.a, F.e("Inactivity, fear → more pain")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Old practice", "NICE NG193", "This guide"], [
["Paracetamol/NSAIDs", "First line", "Do not initiate for primary pain", "NICE"],
["Gabapentinoids", "Widely used", "Do not initiate (primary pain)", "NICE; neuropathic pain is different " + LB.exp()],
["Opioids", "Escalate", "Do not initiate", "NICE"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Pain story; impact on work, sleep, relationships, mood; past trauma; substance use (NICE NG193) ${r(1)}.</li>
<li>Red flags (weight loss, fever, night pain, neurological deficit, cancer history) ${LB.exp()}.</li>
<li>Medication history: opioids, tramadol, diazepam, injections.</li>
<li>Screen PHQ-9, GAD-7 ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Inflammatory arthritis", "Morning stiffness > 30 min, swelling"],
["Polymyalgia rheumatica", "> 50 y, shoulders/hips, raised ESR"],
["Hypothyroidism, vitamin D deficiency", "Fatigue, myalgia"],
["Malignancy, myeloma", "Night pain, weight loss"],
["Depression", "Low mood, anhedonia (see depression-adult)"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Targeted only: FBC, ESR/CRP, TSH, calcium, vitamin D, HbA1c if indicated ${LB.exp()}. Avoid repeated imaging without red flags.</p>` },

{ id: "staging", title: "Chronic pain tool", html: `
<p>Choose the pain type and tick features: the tool gives a plan in line with NICE NG193.</p>
<div class="calc" data-calc="cpainplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Shared care and support plan; validate the pain (NICE NG193).</li>
<li>Supervised group exercise; gradual activity (NICE NG193).</li>
<li>CBT/ACT; one course of acupuncture (NICE NG193).</li>
<li>Antidepressant ≥ 18 y: ${dr("amitriptyline")} 10–25 mg at night, ${dr("fluoxetine")}, duloxetine, sertraline (NICE NG193).</li>
<li>Review opioids, gabapentinoids, benzodiazepines; taper slowly with consent (NICE NG193).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("amitriptyline"), "10 mg nocte, titrate to 25–50 mg", "Sedation, dry mouth; avoid overdose risk " + LB.exp()],
[dr("fluoxetine"), "20 mg daily", "NICE option"],
[dr("gabapentin"), "Neuropathic pain only", "Not for primary pain (NICE NG193)"],
[dr("tramadol") + ", " + dr("morphine"), "Not for chronic primary pain", "NICE NG193"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older people", "Low-dose amitriptyline risks falls, confusion " + LB.exp()],
["Pregnancy", "Specialist advice"],
["Substance use history", "Avoid opioids, gabapentinoids"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer wanting a diclofenac injection monthly for 'body ache'", "Explain harm; exercise, amitriptyline"],
["On tramadol for 2 years without benefit", "Agree a slow taper"],
["Widespread pain, fatigue, poor sleep, normal tests", "Fibromyalgia — see fibromyalgia-adult"]])}
` },

{ id: "complications", title: "Harms of poor management", html: `${tbl(["Harm", "Note"], [
["Opioid dependence, overdose", LB.exp()],
["NSAID kidney injury, GI bleed", LB.exp()],
["Injection abscess, nerve injury", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review 2–4 weeks after a new drug; stop if no benefit (NICE NG193; interval expert).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain > 3 months", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("Investigate cause")], ["No", F.d("Primary or secondary?")]]), F.a, F.b([["Primary", F.e("Exercise, psychology, antidepressant; no opioids")], ["Secondary", F.e("Treat cause + same principles")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Escalating opioids", "Dependence, no gain", "NICE NG193"],
["Repeated scans", "Reinforces fear", "Explain"],
["Stopping opioid abruptly", "Withdrawal", "Taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of chronic pain?", "> 3 months (Merck).")}
${qa("Intern/MO", "Drug classes NICE says not to start for chronic primary pain?", "Opioids, gabapentinoids, NSAIDs, paracetamol, benzodiazepines (NICE NG193).")}
${qa("Specialist", "Which non-drug treatments are recommended?", "Group exercise, psychological therapy, single course of acupuncture (NICE NG193).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG193. Chronic pain (primary and secondary) in over 16s: assessment of all chronic pain and management of chronic primary pain (2021). <a href="https://www.nice.org.uk/guidance/ng193" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Chronic widespread (centralized) pain. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/pain/chronic-pain" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (Table 1.9); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG193", "<span class='pass'>Read directly</span>", "Recommendations"],
["Merck chronic pain", "<span class='pass'>Read directly</span>", "Definition, multimodal"],
["Doses, taper rate, neuropathic choices", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cpainplan"]], "qc")}` }
]
});
