/* Neuropathic pain: assessment and drug treatment — NEW (batch N-222, 22 Dec 2026). Related: diabetic-neuropathy, neuropathy-adult, postherpetic-neuralgia, trigeminal-neuralgia, chronic-pain, complex-regional-pain-syndrome, cancer-pain, lbp-adult, stroke-rehab, polypharmacy-deprescribing. Sources (search summaries): NICE CG173 Neuropathic pain in adults: pharmacological management in non-specialist settings (recommendations; PDF; drug treatments resource; research recommendations; NHS Wales FOI attachment 2025; NCBI Bookshelf NBK552848): offer choice of amitriptyline, duloxetine, gabapentin or pregabalin as initial treatment (except trigeminal neuralgia); if ineffective/not tolerated offer one of remaining 3 and consider switching again; capsaicin cream for localised pain if avoiding/intolerant of oral treatments; tramadol only for acute rescue (not long-term); first published 2013 replacing CG96; no 2025 revision found; NeuPSIG not retrieved. Causes, features, doses, cautions, trigeminal carbamazepine, non-drug care recalled, marked. Calculator: npcalc. */
registerPage({
id: "neuropathic-pain",
title: "Neuropathic pain: assessment and drug treatment",
subtitle: "Neuropathic pain arises from a lesion or disease of the somatosensory nervous system. Common causes: painful diabetic neuropathy, post-herpetic neuralgia, trigeminal neuralgia, radiculopathy (sciatica), post-surgical or traumatic nerve injury, HIV and chemotherapy neuropathy, central post-stroke pain, spinal cord injury, MS and phantom limb pain. Features: burning, shooting, electric or stabbing pain, pins and needles, allodynia, hyperalgesia and numbness, in a neuroanatomically plausible distribution. Screening tools: DN4, LANSS. Treat the underlying cause where possible (glycaemic control, B12). Drug treatment (NICE CG173, excluding trigeminal neuralgia): Offer a choice of amitriptyline (10 mg at night, titrating to 25–75 mg), duloxetine (60 mg), gabapentin (titrate to 900–3600 mg/day in 3 doses) or pregabalin (75 mg twice daily, up to 300 mg twice daily); If ineffective or not tolerated, switch to one of the remaining three; combination therapy (e.g. gabapentinoid plus TCA or SNRI) is sometimes used by specialists; Capsaicin cream for localised pain if oral drugs are unwanted or not tolerated (high-concentration 8% patch in specialist settings; lidocaine plasters are used per local policy); Tramadol only for acute rescue, not long term. Avoid strong opioids long term; Trigeminal neuralgia: carbamazepine first line; Titrate slowly and review at 2–4 weeks for efficacy (aim ≥ 30% pain reduction), adverse effects and function. Cautions: TCAs (anticholinergic effects, falls, cardiac toxicity in overdose; avoid in older people when possible); gabapentinoids (misuse potential, sedation, respiratory depression with opioids, renal dose adjustment); duloxetine (nausea, hyponatraemia, serotonin syndrome). Non-drug care: education, physiotherapy, psychological approaches (CBT, ACT), sleep, and pain clinic referral for refractory pain or interventions.",
age: "Adults", specs: ["neuro","medicine","pall"],
keywords: ["neuropathic pain","nerve pain","diabetic neuropathic pain","post-herpetic neuralgia","amitriptyline nerve pain","duloxetine","gabapentin","pregabalin","capsaicin cream","DN4","allodynia","NICE CG173"],
related: ["diabetic-neuropathy","neuropathy-adult","postherpetic-neuralgia","trigeminal-neuralgia","chronic-pain","complex-regional-pain-syndrome","cancer-pain","lbp-adult","stroke-rehab","polypharmacy-deprescribing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NICE: choose amitriptyline, duloxetine, gabapentin or pregabalin first; switch if ineffective; capsaicin cream for localised pain; tramadol only as short-term rescue; carbamazepine for trigeminal neuralgia.${r(1,2)}</p>
<div class="glance">
<div><h4>Spot</h4><p>Burning, shooting, allodynia.</p></div>
<div><h4>Screen</h4><p>DN4.</p></div>
<div><h4>First line</h4><p>Choice of 4.</p></div>
<div><h4>Local</h4><p>Capsaicin.</p></div>
<div><h4>Rescue</h4><p>Tramadol only.</p></div>
<div><h4>Review</h4><p>2–4 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Amitriptyline and gabapentin are on Bhutan's Essential Medicines List; start amitriptyline low (10 mg) in older people, and screen people with diabetes for painful neuropathy at annual foot checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Neuropathic pain affects 7–10% of adults ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Peripheral and central sensitisation, ectopic discharges, loss of inhibition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line order (NICE choice vs NeuPSIG ranking).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Burning, electric pain, allodynia, sensory loss in nerve distribution.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nociceptive musculoskeletal pain, vascular pain, nociplastic pain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose/HbA1c, B12, TFT, renal function.</li><li>Nerve conduction studies/imaging as indicated.</li></ul>
` },

{ id: "staging", title: "Neuropathic pain tool", html: `
<p>Enter DN4 items and context: the tool suggests options.</p>
<div class="calc" data-calc="npcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>First-line agent, titrate.${r(1)}</li><li>Switch, then specialist referral.</li><li>Non-drug therapies.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; ${dr("carbamazepine")}; ${dr("tramadol")}; duloxetine, pregabalin, capsaicin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: low doses, avoid TCA if falls/cardiac.</li><li>CKD: reduce gabapentinoids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic neuropathy, IHD", "Duloxetine or gabapentinoid over TCA"],["On opioids + pregabalin", "Respiratory depression risk — review"],["Facial electric shocks", "Trigeminal neuralgia — carbamazepine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sleep disturbance, depression, disability; drug adverse effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–4 weekly during titration, then regular review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neuropathic pain", [F.s("Treat cause, DN4"), F.a, F.d("Localised and avoiding oral drugs?"), F.b([["Yes", F.e("Capsaicin cream")], ["No", F.e("Amitriptyline/duloxetine/gabapentin/pregabalin")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term strong opioids", "Harm, little benefit", "Avoid"],["Stopping too early", "Missed benefit", "Adequate trial"],["Fast titration", "Side effects", "Start low"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening tool?", "DN4.")}
${qa("Intern/MO", "NICE first-line options?", "Amitriptyline, duloxetine, gabapentin, pregabalin.")}
${qa("Specialist", "Trigeminal neuralgia first line?", "Carbamazepine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG173. Neuropathic pain in adults (via search summary). <a href="https://www.nice.org.uk/guidance/cg173/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE. Drug treatments for neuropathic pain (via search summary). <a href="https://nice.org.uk/guidance/cg173/resources/drug-treatments-for-neuropathic-pain-248337898693" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["First-line choice, switching, capsaicin, tramadol", "<span class='warn'>Search summary</span>", "NICE CG173"],["Doses, cautions, non-drug care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "npcalc"]], "qc")}
` }
]
});
