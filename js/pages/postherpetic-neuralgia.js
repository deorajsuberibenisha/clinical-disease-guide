/* Postherpetic neuralgia (PHN) — NEW (batch N-209, 22 Dec 2026). Related: viral-skin, herpes-zoster-ophthalmicus, varicella-adult, chronic-pain, trigeminal-neuralgia, adult-immunisation, diabetic-neuropathy, depression-adult, frailty, cancer-pain. Sources (search summaries): NICE CG173 Neuropathic pain in adults: pharmacological management in non-specialist settings (introduction) and Patient.info professional PHN summary: offer choice of amitriptyline, duloxetine, gabapentin or pregabalin as initial treatment; if ineffective or not tolerated offer one of the remaining three; topical lidocaine 5% patches considered if oral treatment unsuitable/not tolerated, not first line; refer if not controlled after 4–6 weeks; Shingrix (recombinant) replaced Zostavax in UK programme 2023, ~76% effectiveness against PHN (other sources ~90%); NHS 111 Wales eligibility includes 65+ from Sept 2023, 70–79, 50+ severely immunosuppressed. PHN definition review (PMC3479946): definitions vary (4 weeks to 6 months); ≥ 3 months widely adopted; acute &lt; 30 days, subacute 30–120 days. NHS conditions page. Risk factors, capsaicin 8%, opioids, antiviral effect recalled, marked. Calculator: phncalc. */
registerPage({
id: "postherpetic-neuralgia",
title: "Postherpetic neuralgia (PHN)",
subtitle: "Postherpetic neuralgia is neuropathic pain persisting or recurring at least 3 months after herpes zoster (shingles) in the affected dermatome. Pain within 30 days of the rash is acute herpetic neuralgia, and 30–120 days is subacute. It is the commonest complication of shingles. Risk rises steeply with age (over 50), severe acute pain or rash, a prodrome, ophthalmic involvement and immunosuppression. It causes burning, stabbing or itching pain, allodynia (pain from light touch or clothing), sensory loss and scarring, with major effects on sleep, mood and function in older people. Diagnosis is clinical. Management follows NICE CG173 neuropathic pain guidance: offer amitriptyline, duloxetine, gabapentin or pregabalin first line, and if one is ineffective or not tolerated, switch to another of the four. Topical lidocaine 5% plasters can be considered when oral treatment is unsuitable or not tolerated; a capsaicin 8% patch is a specialist option. Avoid long-term strong opioids, and refer to pain services if pain is not controlled after 4–6 weeks. Prevention: recombinant zoster vaccine (Shingrix, 2 doses) reduces shingles and PHN in older and immunosuppressed adults. Prompt antivirals within 72 hours of rash onset reduce acute pain, though evidence that they prevent PHN is limited.",
age: "Older adults", specs: ["neuro","pall","derm","medicine"],
keywords: ["postherpetic neuralgia","PHN","pain after shingles","herpes zoster pain","allodynia","neuropathic pain","amitriptyline neuropathic pain","gabapentin pregabalin","lidocaine plaster","capsaicin patch","Shingrix zoster vaccine","acute herpetic neuralgia"],
related: ["viral-skin","herpes-zoster-ophthalmicus","chronic-pain","trigeminal-neuralgia","adult-immunisation","diabetic-neuropathy","depression-adult","frailty","cancer-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PHN = pain ≥ 3 months after shingles;${r(3)} first line amitriptyline, duloxetine, gabapentin or pregabalin — switch if ineffective; lidocaine 5% plaster if oral unsuitable; refer if uncontrolled at 4–6 weeks;${r(1,2)} Shingrix prevents.${r(2)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 3 months.</p></div>
<div><h4>Risk</h4><p>Age &gt; 50.</p></div>
<div><h4>Sign</h4><p>Allodynia.</p></div>
<div><h4>Treat</h4><p>TCA/gabapentinoid/SNRI.</p></div>
<div><h4>Topical</h4><p>Lidocaine 5%.</p></div>
<div><h4>Prevent</h4><p>Zoster vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Amitriptyline and gabapentin are available in Bhutan; zoster vaccine is not in the national programme — give aciclovir early for shingles in older people and treat pain promptly ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PHN affects roughly 1 in 5 older adults after shingles ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>VZV reactivation damages dorsal root ganglion and peripheral nerve → ectopic firing, central sensitisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Time definition; vaccine effectiveness figures.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dermatomal burning/stabbing pain, allodynia, itch, scarring, poor sleep, low mood.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Trigeminal neuralgia, radiculopathy, recurrent zoster, malignancy, post-surgical pain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; check renal function before gabapentinoids.</li><li>Screen mood, sleep, falls risk.</li></ul>
` },

{ id: "staging", title: "PHN tool", html: `
<p>Enter details: the tool suggests a drug and dose limits.</p>
<div class="calc" data-calc="phncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Choose amitriptyline, duloxetine, gabapentin or pregabalin; titrate; switch if ineffective.${r(2)}</li><li>Lidocaine 5% plaster if oral unsuitable.${r(2)}</li><li>Avoid long-term strong opioids; tramadol only short-term rescue.</li><li>Refer to pain clinic if not controlled at 4–6 weeks.${r(2)}</li><li>Sleep, mood, protective clothing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; ${dr("lignocaine_gel")}; ${dr("aciclovir")} (acute zoster); duloxetine, pregabalin, capsaicin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly: low-dose TCA at night (10 mg); falls.</li><li>CKD: reduce gabapentin dose.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Severe allodynia, cannot wear clothes", "Lidocaine plaster + oral agent"],["Falls on gabapentin", "Reduce/switch"],["Ophthalmic PHN with eye pain", "Ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, insomnia, loss of independence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2–4 weeks after each change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain &gt; 3 months after shingles", [F.s("Choose first-line agent"), F.a, F.d("Effective at 4–6 weeks?"), F.b([["Yes", F.e("Continue, review")], ["No", F.e("Switch agent / refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Paracetamol/NSAID only", "Ineffective", "Neuropathic agents"],["High TCA dose in elderly", "Falls, confusion", "Start 10 mg"],["Not offering vaccine", "Missed prevention", "Shingrix where available"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PHN definition?", "Pain ≥ 3 months after zoster.")}
${qa("Intern/MO", "First-line drugs?", "Amitriptyline, duloxetine, gabapentin, pregabalin.")}
${qa("Specialist", "Topical option?", "Lidocaine 5% plaster; capsaicin 8%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG173. Neuropathic pain in adults (via search summary). <a href="https://www.nice.org.uk/guidance/CG173/chapter/introduction" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Patient.info. Postherpetic neuralgia (professional) (via search summary). <a href="https://patient.info/doctor/postherpetic-neuralgia-pro" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">PHN definition review (PMC3479946) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3479946" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, NICE drugs, lidocaine, referral, vaccine", "<span class='warn'>Search summary</span>", "NICE/Patient.info"],["Risk factors, capsaicin, opioids", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "phncalc"]], "qc")}
` }
]
});
