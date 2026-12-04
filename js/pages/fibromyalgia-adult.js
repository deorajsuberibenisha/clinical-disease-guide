/* Fibromyalgia and chronic widespread pain — adults. NEW page (batch N-18, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Fibromyalgia' (Oct 2026: chronic diffuse pain occiput, neck, shoulders, thorax, low back,
   thighs; prevalence 2–5%, women > men but missed in men, children; central sensitisation, hyperalgesia, allodynia, possible small-fibre neuropathy;
   linked to OSA, after infection/trauma — no prolonged antimicrobials; fatigue, cognitive fog, migratory paraesthesia; coexisting RA, IBS, migraine,
   TMD, depression; tender areas not swollen/red/warm (if so → other diagnosis); widespread pain ≥3 months (left+right, above+below waist, axial);
   ACR criteria: pain in ≥4 of 5 regions ≥3 months + thresholds on widespread pain index (WPI) and symptom severity score; 11/18 tender points abandoned;
   tests to exclude others per suspicion (FBC, metabolic, ESR/CRP, CK, thyroid, autoimmune/infection); ME/CFS and PMR mimic; fibromyalgia often
   coexists with rheumatic disease and is misread as a flare; treatment stretching (hold ~30 s, ×5 daily), aerobic exercise, sleep, heat, massage, stress
   management; amitriptyline 10–50 mg at night, cyclobenzaprine, duloxetine (fatigue, depression), pregabalin/gabapentin (sleep problems) as adjuncts —
   modest benefit; NSAIDs not effective; avoid opioids; occasional local anaesthetic injections not primary; chronic course, better with comprehensive
   programme; worse with untreated mood disorder). NICE NG193 (Apr 2021) recs 1.1.4–1.1.7, 1.2.1–1.2.10 (supervised group exercise; ACT/CBT; single
   acupuncture course; no TENS/ultrasound/interferential; consider amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine or sertraline ≥18 y;
   do NOT initiate gabapentinoids/antiepileptics, antipsychotics, benzodiazepines, steroid or LA trigger-point injections, ketamine, NSAIDs, opioids,
   paracetamol). Bhutan STG: no fibromyalgia entry. NEML 2025: amitriptyline, gabapentin, fluoxetine listed; duloxetine, pregabalin not found.
   WPI ≥7 + SSS ≥5 or WPI 4–6 + SSS ≥9 thresholds (ACR 2016) are not in the text read — marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "fibromyalgia-adult",
title: "Fibromyalgia — Chronic Widespread Pain",
subtitle: "Widespread pain ≥3 months with fatigue, poor sleep and fog, normal tests: make a positive diagnosis, exercise and sleep first; low-dose amitriptyline or duloxetine help modestly — no opioids or NSAIDs",
age: "Adult", specs: ["rheum", "medicine", "psych", "rehab"],
keywords: ["fibromyalgia", "fibrositis", "chronic widespread pain", "chronic primary pain", "body ache all over", "tender points", "widespread pain index", "symptom severity score", "central sensitisation", "fatigue", "fibro fog", "non-restorative sleep", "amitriptyline", "duloxetine", "pregabalin"],
related: ["somatic-symptom-adult", "depression-adult", "anxiety-adult", "insomnia-adult", "osa-adult", "ra-adult", "pmr-gca-adult", "sle-adult", "thyroid-adult", "ibs-adult", "lbp-adult", "headache-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fibromyalgia is chronic widespread pain from a sensitised pain system, usually with fatigue, unrefreshing sleep and poor concentration. Examination and tests are normal apart from tenderness. It affects 2–5% of people, mostly women ${r(1)}.</p>
<div class="glance">
<div><h4>Diagnose</h4><p>Widespread pain ≥3 months (both sides, above and below waist, spine) + fatigue/sleep/cognitive symptoms, no better explanation ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Swollen, red or warm areas, weakness, high ESR/CRP, abnormal CK or thyroid → look for another disease ${r(1)}.</p></div>
<div><h4>Treat first</h4><p>Explanation, graded aerobic exercise, stretching, sleep, stress management/CBT ${r(1)} ${r(2)}.</p></div>
<div><h4>Medicines</h4><p>Low-dose amitriptyline at night or duloxetine — modest help. No opioids; NSAIDs do not work ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG has no fibromyalgia section ${r(3)}. Amitriptyline and fluoxetine are on the NEML; duloxetine and pregabalin were not found ${r(4)}. Patients often present repeatedly with "whole-body pain" and receive injections and NSAIDs — a clear diagnosis and exercise plan saves visits ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Feature", "Detail " + r(1)], [
["Who", "Usually young or middle-aged women; also men, children, adolescents (often missed)"],
["Triggers", "May follow infection (viral, possibly COVID-19) or trauma — prolonged antivirals/antibiotics do not help"],
["Coexisting", "RA, lupus, IBS, interstitial cystitis, migraine, tension headache, TMJ pain, OSA, depression, anxiety"],
["Course", "Chronic; function good with a supportive comprehensive programme; worse with untreated mood disorder"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Central sensitisation", [F.s("Genetic, psychological, sleep and stress factors; infection or injury"), F.a, F.s("Disordered central pain processing (± small-fibre neuropathy)"), F.a, F.s("Hyperalgesia + allodynia"), F.a, F.e("Widespread pain, fatigue, poor sleep, fog")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Gabapentinoids", "Merck: pregabalin/gabapentin useful adjuncts, especially with sleep problems " + r(1) + ". NICE NG193: do NOT initiate for chronic primary pain " + r(2)],
["Antidepressants", "Both support: Merck amitriptyline 10–50 mg or duloxetine " + r(1) + "; NICE amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine or sertraline " + r(2)],
["Paracetamol/NSAIDs/opioids", "Merck: NSAIDs ineffective, avoid opioids; NICE: do not initiate any of these " + r(1) + " " + r(2)],
["Tender-point count", "Old 11/18 rule abandoned; some specialists still examine tenderness " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Gradual, diffuse, aching pain and stiffness: neck, shoulders, chest, low back, thighs, occiput; worse with fatigue and overuse ${r(1)}.</li>
<li>Fatigue, unrefreshing sleep, poor concentration ("fibro fog"), migratory tingling ${r(1)}.</li>
<li>Stress, tension, anxiety, low mood ${r(1)}.</li>
<li>Exam: tender muscle areas only — not swollen, red or warm ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 42-year-old teacher has 2 years of aching "all over", wakes unrefreshed, forgets words and has had many normal tests and injections. Joints are not swollen; strength normal; ESR, CRP, CK, TSH normal. → Fibromyalgia: explain the diagnosis, graded walking/swimming, daily stretching, sleep hygiene, screen for depression and OSA, consider amitriptyline 10 mg at night ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Polymyalgia rheumatica", "Older, shoulder/hip girdle, morning stiffness, high ESR/CRP " + P("pmr-gca-adult", "PMR")],
["Hypothyroidism", "TSH " + P("thyroid-adult", "Thyroid")],
["Inflammatory arthritis, lupus", "Synovitis, rash, raised markers " + P("ra-adult", "RA") + " " + P("sle-adult", "SLE")],
["Myositis / statin myopathy", "Weakness, high CK " + P("scleroderma-ctd", "Myositis")],
["ME/chronic fatigue syndrome", "Fatigue predominant, normal tests; overlaps " + r(1)],
["Depression, somatic symptom disorder", "Overlap; screen and treat " + P("somatic-symptom-adult", "Somatic symptoms")],
["Vitamin D deficiency, myeloma, metastases", "Bone pain, weight loss, older age " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>History and examination are the diagnosis; tests are chosen by suspicion, not all for everyone ${r(1)}.</li>
<li>Reasonable baseline: FBC, metabolic panel, ESR or CRP, CK, thyroid tests; autoimmune or infection tests only if clinically suggested ${r(1)}.</li>
<li>Ask about sleep (snoring, apnoea), mood, trauma, work and family impact ${r(1)} ${r(2)}.</li>
<li>Avoid repeated imaging and specialist referral loops once the diagnosis is clear ${LB.exp("CLINICAL JUDGEMENT")}.</li>
</ul>
` },

{ id: "staging", title: "Fibromyalgia criteria (WPI + SSS)", html: `<div class="calc" data-calc="fibrocheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Non-drug (core) ${r(1)} ${r(2)}</h3>
<ul>
<li>Explain: real pain from a sensitised nervous system; not damage, not dangerous.</li>
<li>Aerobic exercise (brisk walking, swimming, cycling), increasing slowly; supervised group exercise where available (NICE).</li>
<li>Daily stretching: hold ~30 seconds, repeat ~5 times.</li>
<li>Sleep: hygiene, treat OSA and other sleep disorders ${P("osa-adult", "OSA")} ${P("insomnia-adult", "Insomnia")}.</li>
<li>Stress management, CBT or ACT; local heat, gentle massage; a single acupuncture course may be considered (NICE).</li>
<li>No TENS, ultrasound or interferential therapy (NICE).</li>
</ul>
<h3>Medicines (adjuncts) ${r(1)} ${r(2)}</h3>
<ul>
<li>${dr("amitriptyline")} 10–50 mg at bedtime — lowest effective dose; drowsiness, dry mouth, caution in older people.</li>
<li>duloxetine — useful with fatigue and depression; NICE also allows ${dr("fluoxetine")}, sertraline, citalopram, paroxetine.</li>
<li>Pregabalin/${dr("gabapentin")}: Merck suggests for marked sleep problems; NICE advises not to start — misuse/dependence risk.</li>
<li>Avoid opioids; NSAIDs and paracetamol are not effective here.</li>
<li>Review drugs that worsen sleep; treat anxiety, depression, bipolar disorder ${P("depression-adult", "Depression")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("amitriptyline"), "10–50 mg at night " + r(1), "Listed " + r(4)],
["Duloxetine", "Fatigue/depression " + r(1) + " " + r(2), "Not found " + r(4)],
[dr("fluoxetine"), "NICE option " + r(2), "Listed " + r(4)],
[dr("gabapentin") + " / pregabalin", "Merck adjunct; NICE: do not initiate " + r(1) + " " + r(2), "Gabapentin listed; pregabalin not found " + r(4)],
["Opioids, NSAIDs", "Avoid / ineffective " + r(1), "—"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Men and adolescents:</b> often overlooked ${r(1)}; antidepressants at 16–17 y need specialist advice (NICE) ${r(2)}.</li>
<li><b>Older adults:</b> TCA side effects (falls, confusion) — very low dose or avoid ${r(1)}.</li>
<li><b>People with RA or lupus:</b> fibromyalgia can be mistaken for a flare — check for synovitis and markers before escalating immunosuppression ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Patient asks for tramadol or injections every week", "Explain opioids/injections not effective long term; agree an exercise and sleep plan " + r(1) + " " + r(2)],
["New swollen joint in a known fibromyalgia patient", "Assess as any new arthritis — do not blame fibromyalgia " + r(1)],
["Severe low mood, hopelessness", "Assess suicide risk; treat depression " + P("depression-adult", "Depression")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Disability, work loss, depression, medication harm (opioid dependence, TCA side effects, gabapentinoid misuse), repeated unnecessary investigations ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review function, sleep and mood every few weeks while starting exercise or medicines; stop drugs that do not help ${LB.exp("INTERVAL NOT IN SOURCE")}.</li><li>Re-evaluate the diagnosis if the picture changes ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Widespread pain ≥3 months", [F.s("History, exam; FBC, ESR/CRP, CK, TSH as indicated"), F.a, F.d("Synovitis, weakness, raised markers?"), F.a, F.b([["Yes", F.s("Another diagnosis — investigate")], ["No", F.s("Positive diagnosis of fibromyalgia")]]), F.a, F.s("Education, exercise, sleep, CBT"), F.a, F.e("Add amitriptyline or duloxetine if needed")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosis of exclusion after endless tests", "Anxiety, cost, delay", "Positive diagnosis from history " + r(1)],
["Opioids for widespread pain", "Dependence, no benefit", "Avoid " + r(1) + " " + r(2)],
["Ignoring sleep apnoea", "Persisting fatigue and pain", "Ask about snoring/apnoeas " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Definition of widespread pain?", "Pain on left and right sides, above and below the waist, and axial, for ≥3 months.")}
${qa("Intern/MO", "Do NSAIDs help fibromyalgia?", "No — not shown to be effective.")}
${qa("Registrar", "First-line management?", "Education, aerobic exercise, stretching, sleep and stress management; low-dose amitriptyline or duloxetine as adjuncts.")}
${qa("Specialist", "Where do NICE and Merck differ?", "Gabapentinoids: Merck uses them for sleep problems; NICE says do not initiate for chronic primary pain.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Fibromyalgia. Last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/bursa-muscle-and-tendon-disorders/fibromyalgia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE. Chronic pain (primary and secondary) in over 16s (NG193), recommendations 1.1 and 1.2. 2021. <a href="https://www.nice.org.uk/guidance/ng193" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (searched: no entry).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck fibromyalgia", "<span class='pass'>Read</span>", "Oct 2026"], ["NICE NG193", "<span class='pass'>Read</span>", "Recs 1.1–1.2"], ["ACR 2016 thresholds", "<span class='unv'>Not read</span>", "Marked in calculator"]], "qc")}` }
]
});
})();
