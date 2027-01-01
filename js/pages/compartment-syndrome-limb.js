/* Acute compartment syndrome of a limb — NEW (batch N-461, 22 Dec 2026). Related: rhabdomyolysis, crush-syndrome, fracture-adult, tibial-shaft-fracture, forearm-fractures-adult, burns-adult, aki-adult, fracture-nonunion, heterotopic-ossification, methotrexate-toxicity. Sources (search summaries): BOAST standard on compartment syndrome, revised July 2025 (pressure measurement when clinical signs are not convincing; delta pressure below 30 mmHg indicating increased risk; absolute pressure above 40 mmHg as a trigger to consider urgent decompression; immediate decompression after diagnosis; plastic surgery discussion within 24 hours and re-exploration within 72 hours with a documented soft tissue plan; two-incision four-compartment decompression of the lower leg); StatPearls NBK448124 (clinical diagnosis; 30 mmHg absolute and delta 30 mmHg or less as thresholds); Lancet review (no consensus on diagnosis); Springer chapter (differential pressure of 30 mmHg or less as diagnostic; earlier absolute thresholds of 30 to 40 mmHg); older literature using 45 mmHg. The primacy of pain out of proportion and on passive stretch with the late and unreliable "five Ps", the groups who cannot report pain and the caution about regional anaesthesia, splitting the cast to skin, the causal list including open fractures, and the 4 to 6 hour ischaemic window with the argument against late fasciotomy recalled, marked. Calculator: acslimbcalc. */
registerPage({
id: "compartment-syndrome-limb",
title: "Acute compartment syndrome of a limb",
subtitle: "British Orthopaedic Association standard and reviews (via search summary): the standard, revised in July 2025, holds that compartment pressure should be measured when the clinician is not fully convinced by the clinical signs, that a difference between diastolic blood pressure and compartment pressure of less than 30 mmHg suggests an increased risk of compartment syndrome, and that in the 2025 revision an absolute compartment pressure above 40 mmHg is a trigger for which urgent surgical decompression should be considered; immediate surgical decompression should follow a diagnosis, after fasciotomy the standard calls for plastic surgery discussion within 24 hours and re-exploration within 72 hours or sooner if clinically indicated with a documented plan for definitive soft tissue management, and for lower leg fasciotomy the recommended approach is a two-incision four-compartment decompression; other sources differ on thresholds, a reference resource describing the condition as generally a clinical diagnosis with an intracompartmental pressure of 30 mmHg or more as a diagnostic threshold and a delta pressure of 30 mmHg or less indicating need for fasciotomy, a Lancet review noting there is no consensus about how these syndromes should be diagnosed, a textbook chapter reporting clinical and experimental data supporting a differential pressure of 30 mmHg or less as diagnostic and that earlier work used an absolute threshold of 30 to 40 mmHg, and older literature using an absolute value of 45 mmHg in some hands and 30 mmHg in others; clinical findings should drive decisions. Recalled: the clinical teaching that saves limbs is that the diagnosis is made on PAIN OUT OF PROPORTION and pain on PASSIVE STRETCH of the muscles in the compartment, both of which appear long before any of the \"five Ps\", since pulselessness, pallor and paralysis are LATE and their absence is worthless reassurance — a limb with a good pulse and normal capillary refill can be infarcting, because compartment pressure never needs to exceed arterial pressure to stop capillary perfusion; the groups in whom the diagnosis is most often missed are those who cannot report pain — the obtunded, the intubated, the child, the patient with a regional block or epidural — and in them serial pressure measurement or a low threshold for fasciotomy replaces the history, which is why regional anaesthesia after high-risk fractures deserves caution; the other missed group is the patient whose pain is escalating under a plaster, where the instinct is to give more analgesia when the correct action is to SPLIT THE CAST AND PADDING DOWN TO SKIN immediately, which alone can relieve a substantial proportion of the pressure; the causes worth naming are tibial and forearm fractures, crush injury, reperfusion after vascular repair, burns with circumferential eschar, tight casts, prolonged lithotomy positioning and bleeding in an anticoagulated patient, and the syndrome occurs in OPEN fractures too, since the wound does not decompress the compartment; and the decisive point about timing is that muscle tolerates about 4 to 6 hours of ischaemia, so fasciotomy is an emergency measured in hours, not a next-morning case, and a delayed fasciotomy into dead muscle is harmful rather than neutral, which is the one situation where not operating may be right.",
age: "All ages", specs: ["ortho","emerg","surg"],
keywords: ["acute compartment syndrome","pain out of proportion","pain on passive stretch","pulses are late and worthless","split the cast to skin","delta pressure under 30 mmHg","four-compartment fasciotomy","happens in open fractures too"],
related: ["rhabdomyolysis","crush-syndrome","fracture-adult","tibial-shaft-fracture","forearm-fractures-adult","burns-adult","aki-adult","fracture-nonunion","heterotopic-ossification","methotrexate-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">PAIN OUT OF PROPORTION and pain on PASSIVE STRETCH make the diagnosis. Pulselessness, pallor and paralysis are LATE — a limb with a good pulse can be infarcting, so their absence reassures no one. If pain is escalating under a plaster, SPLIT THE CAST AND PADDING TO SKIN before reaching for analgesia. Muscle tolerates about 4 to 6 hours.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Out of proportion.</p></div>
<div><h4>Stretch</h4><p>Agony.</p></div>
<div><h4>Pulse</h4><p>Means nothing.</p></div>
<div><h4>Cast</h4><p>Split to skin.</p></div>
<div><h4>Delta</h4><p>Under 30.</p></div>
<div><h4>Clock</h4><p>4 to 6 hours.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where transfer takes time, split every circumferential cast and all padding down to skin at the first sign of escalating pain rather than waiting, and measure compartment pressure where the clinical picture is unclear or the patient cannot speak. Be cautious with regional blocks after tibial and forearm fractures, since they mask the one reliable sign. Fasciotomy is an emergency measured in hours ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Raised pressure within a fascial compartment causing muscle and nerve ischaemia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure need never exceed arterial pressure to stop capillary perfusion, so distal pulses persist while muscle infarcts; swelling and bleeding within a closed compartment drive the rise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds vary between 30, 40 and 45 mmHg and there is no consensus on diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pain out of proportion to the injury and pain on PASSIVE STRETCH of the compartment's muscles — the earliest and most reliable signs.</li><li>A tense, swollen compartment; paraesthesia; later paralysis, pallor and pulselessness.</li><li>Escalating analgesic requirement, particularly under a plaster.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Arterial injury", "Absent pulses EARLY, cold limb, imaging"],["Deep vein thrombosis", "Swelling without disproportionate pain on stretch"],["Cellulitis or necrotising infection", "Fever, erythema, crepitus, systemic sepsis"],["Fracture pain alone", "Settles with analgesia and splinting"],["Chronic exertional compartment syndrome", "Exercise related, resolves with rest"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>The diagnosis is CLINICAL; measure compartment pressure when the signs are not convincing or the patient cannot report pain.</li><li>Delta pressure, diastolic minus compartment pressure, below 30 mmHg indicates increased risk; an absolute pressure above 40 mmHg is a trigger to consider urgent decompression.</li><li>Creatine kinase, renal function, potassium and urine for myoglobin, since rhabdomyolysis follows.</li></ul>
` },

{ id: "staging", title: "Compartment syndrome tool", html: `
<p>Enter diastolic and compartment pressures and hours since injury, and note the signs: the tool decides on decompression.</p>
<div class="calc" data-calc="acslimbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SPLIT the cast and all padding to skin immediately; remove circumferential dressings.${r(1,2)}</li><li>Immediate surgical decompression once the diagnosis is made — a two-incision four-compartment fasciotomy for the lower leg.</li><li>Discuss with plastic surgery within 24 hours and re-explore within 72 hours or sooner, with a documented plan for definitive soft tissue management.</li><li>Treat rhabdomyolysis with ${dr("ringer_lactate")}; monitor potassium and renal function.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia does not treat the cause; escalating requirement is itself a warning sign.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obtunded, intubated, children, or patients with a block or epidural: they cannot report pain — measure pressures or keep a low threshold.</li><li>Open fractures: the wound does NOT decompress the compartment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Good pulses and refill", "Reassures no one — judge on pain and stretch"],["Pain rising under plaster", "Split to skin now"],["Presentation after many hours with dead muscle", "Late fasciotomy may be harmful — discuss senior and consider not operating"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Muscle necrosis and Volkmann contracture, nerve injury, rhabdomyolysis and acute kidney injury, infection, amputation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Wound and soft tissue management, physiotherapy, monitoring for contracture and nerve recovery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful swollen limb after injury or cast", [F.s("Split cast and padding to skin; assess pain on passive stretch; measure compartment pressure if signs unclear or patient cannot report pain"), F.a, F.d("Pain on passive stretch, or delta pressure below 30 mmHg?"), F.b([["Yes", F.e("Immediate four-compartment fasciotomy; plastics within 24 hours, re-explore within 72")], ["No", F.e("Reassess hourly; pressures again if the picture changes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for the five Ps", "They are late — the limb is already lost", "Judge on pain and passive stretch"],["Giving more analgesia under a plaster", "Masks the warning", "Split the cast to skin"],["Assuming an open fracture decompresses", "False reassurance", "It does not"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the earliest reliable sign?", "Pain on passive stretch, with pain out of proportion.")}
${qa("Intern/MO", "What is the delta pressure threshold?", "Below 30 mmHg.")}
${qa("Specialist", "What is the fasciotomy for the lower leg?", "A two-incision four-compartment decompression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BOAST: diagnosis and management of compartment syndrome of the limbs (via search summary). <a href="https://www.boa.ac.uk/resource/boast-10-pdf.html" target="_blank" rel="noopener">BOA</a></li>
<li id="ref-2">Acute compartment syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK448124/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pressure measurement advice, delta 30 mmHg and absolute 40 mmHg triggers, immediate decompression, plastics and re-exploration timings, two-incision technique, conflicting thresholds", "<span class='warn'>Search summary</span>", "BOAST 2025/StatPearls"],["Primacy of pain and passive stretch over the five Ps, groups who cannot report pain and regional anaesthesia caution, splitting the cast, causal list including open fractures, 4 to 6 hour window and late fasciotomy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "acslimbcalc"]], "qc")}
` }
]
});
