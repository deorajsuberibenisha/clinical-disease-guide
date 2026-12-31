/* Tension-type headache — NEW (batch N-376, 22 Dec 2026). Related: headache-adult, headache-child, medication-overuse-headache, cluster-headache, other-primary-headaches, neckpain-adult, tmj-disorders, depression-adult, anxiety-adult, insomnia-adult. Sources (search summaries): NICE CG150 Headaches in over 12s (acute aspirin/paracetamol/NSAID, no opioids, acupuncture for chronic TTH, medication-overuse thresholds, chronic migraine overlap); NHS Tension headaches (amitriptyline sometimes used); PMC3722827 review. Diagnostic features, triggers, red flags, non-drug care recalled, marked. Calculator: tthcalc. */
registerPage({
id: "tension-type-headache",
title: "Tension-type headache",
subtitle: "NICE CG150: acute treatment — aspirin, paracetamol or an NSAID (no aspirin under 16; no opioids); chronic TTH (≥ 15 days/month) — consider a course of up to 10 acupuncture sessions over 5–8 weeks; medication-overuse risk with simple analgesics on ≥ 15 days/month (≥ 10 days for triptans, opioids, combination analgesics); if any migraine features in chronic headache, diagnose chronic migraine; amitriptyline is used in practice for prevention (NHS) though NICE does not recommend drug prophylaxis (via search summary). Recalled: commonest primary headache; bilateral pressing/tightening, mild–moderate, not worse with routine activity, no nausea, at most one of photo-/phonophobia; episodic (< 15 days) vs chronic; triggers — stress, poor sleep, posture, missed meals, eye strain; headache diary; red flags (new after 50, thunderclap, fever, neurological signs, papilloedema, worse lying/coughing, cancer, immunosuppression, pregnancy); non-drug care — sleep, exercise, stress management, CBT, physiotherapy;",
age: "Adolescents and adults", specs: ["neuro","medicine"],
keywords: ["tension headache","tension-type headache","TTH","band-like headache","stress headache","pressure headache","chronic daily headache","muscle contraction headache","headache diary","bilateral headache"],
related: ["headache-adult","headache-child","medication-overuse-headache","cluster-headache","other-primary-headaches","neckpain-adult","tmj-disorders","depression-adult","anxiety-adult","insomnia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The common "band around the head" headache — both sides, pressing, mild to moderate, not made worse by walking and without vomiting — is tension-type headache; after checking for red flags, treat attacks with paracetamol, aspirin or ibuprofen (never opioids), limit painkillers to fewer than 15 days a month to avoid medication-overuse headache, keep a diary, improve sleep, exercise and stress, and consider acupuncture or amitriptyline for chronic daily headache.${r(1,2)}</p>
<div class="glance">
<div><h4>Feel</h4><p>Band, pressing.</p></div>
<div><h4>Sides</h4><p>Both.</p></div>
<div><h4>Treat</h4><p>Paracetamol/NSAID.</p></div>
<div><h4>No</h4><p>Opioids.</p></div>
<div><h4>Limit</h4><p>&lt; 15 days/month.</p></div>
<div><h4>Chronic</h4><p>Acupuncture, TCA.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, painkiller overuse from pharmacies is common; ask how many days a month analgesics are taken, and offer lifestyle advice and physiotherapy before prophylactic drugs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifetime prevalence up to 80%; chronic TTH in about 2–3% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Peripheral pericranial muscle tenderness and central pain sensitisation, worsened by stress and poor sleep.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug prophylaxis (amitriptyline) for chronic TTH.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral pressing/tightening, mild–moderate, 30 min to 7 days.</li><li>No nausea/vomiting; at most one of light or sound sensitivity.</li><li>Pericranial tenderness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine, medication-overuse headache, cervicogenic headache, raised intracranial pressure, sinusitis, temporal arteritis (older), depression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; BP, fundoscopy, neurological exam.</li><li>Imaging only with red flags.</li></ul>
` },

{ id: "staging", title: "Headache tool", html: `
<p>Enter days and features: the tool classifies and flags overuse.</p>
<div class="calc" data-calc="tthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain, reassure, diary.${r(1,2)}</li><li>Acute: paracetamol 1 g, ibuprofen 400 mg or aspirin 600–900 mg (not under 16).</li><li>Chronic: acupuncture up to 10 sessions; amitriptyline 10–25 mg at night (off-label); CBT, physiotherapy, exercise.</li><li>Withdraw overused analgesics.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("aspirin")}; ${dr("amitriptyline")} for prevention.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: paracetamol/ibuprofen; school stress.</li><li>Pregnancy: paracetamol; avoid NSAIDs in third trimester.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Daily headache, painkillers 25 days/month", "Medication overuse — withdraw"],["New headache age 60 with jaw pain", "Not TTH — check ESR/CRP for GCA"],["Headache worse lying down, vomiting", "Raised ICP — imaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Medication-overuse headache, NSAID gastropathy, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review diary at 6–8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Headache", [F.s("Red flags?"), F.a, F.d("Bilateral pressing, no nausea?"), F.b([["Yes", F.e("TTH — simple analgesia, lifestyle")], ["No", F.e("Migraine/secondary work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing codeine", "Overuse, dependence", "No opioids"],["Missing migraine features", "Wrong treatment", "Ask nausea, photophobia"],["Routine CT", "Radiation, cost", "Image only for red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical character?", "Bilateral, pressing, mild–moderate.")}
${qa("Intern/MO", "Analgesic days threshold for overuse?", "≥ 15 days/month simple analgesics.")}
${qa("Specialist", "NICE prophylaxis for chronic TTH?", "Up to 10 acupuncture sessions.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG150 Headaches in over 12s (via search summary). <a href="https://www.nice.org.uk/guidance/cg150/chapter/1-Guidance" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NHS — Tension headaches (via search summary). <a href="https://www.nhs.uk/conditions/tension-headaches/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Acute drugs, acupuncture, overuse", "<span class='warn'>Search summary</span>", "NICE CG150"],["Features, red flags", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tthcalc"]], "qc")}
` }
]
});
