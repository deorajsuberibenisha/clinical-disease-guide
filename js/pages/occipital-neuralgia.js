/* Occipital neuralgia. NEW disease (batch N-86, 9 Dec 2026). Headache approach: headache-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: gabapentin 300 mg, amitriptyline 25 mg, lidocaine, dexamethasone.
   Cleveland Clinic, Occipital neuralgia (reviewed May 2022: inflamed/irritated occipital nerves; aching, burning, electric-shock,
   sharp, throbbing pain from back of head, may start behind an eye; commonest cause pinched nerves or muscle tightness; head/neck
   injury; risks — degenerative disc disease, diabetes, gout, upper-spine osteoarthritis, vasculitis; no single test — CT/MRI of
   spine, occipital nerve block to confirm source; heat, massage, physiotherapy, nerve block with local anaesthetic + steroid,
   botulinum toxin, anticonvulsants, muscle relaxants, NSAIDs; surgery — occipital nerve or spinal cord stimulation; mild–moderate
   improve in 1–2 weeks, intense may take 4–6 weeks; steroid injection effect may wear off after 3–6 months; not life-threatening;
   seek urgent care with fever, double vision, vision loss, weakness, numbness, speech problems, sudden confusion).
   Nguyen AT, Galiano RD, Ellis MF. Plast Reconstr Surg Glob Open 2026;14:e7551 (PMC13002153; systematic review: paroxysmal
   shock-like pain in distribution of greater, lesser or third occipital nerves; overlap with migraine and cervicogenic headache;
   ICHD-3 hard to apply; treatments — blocks, botulinum toxin, radiofrequency, decompression, neurectomy, stimulation, variable
   success; decompression improvement 70–96% across studies; occipital nerve stimulation last-line; older algorithms — diagnostic
   block → steroid injection → pulsed radiofrequency → stimulation). Merck Approach to headache (Feb 2025): red flags. */
registerPage({
id: "occipital-neuralgia",
title: "Occipital Neuralgia",
subtitle: "Sharp, shooting, electric-shock pains that start at the base of the skull and run up over the back of the head, caused by irritation of the occipital nerves. The scalp may be tender and even brushing the hair hurts. It is painful but not dangerous; heat, massage, physiotherapy and nerve-pain tablets often help, and a local anaesthetic nerve block both confirms the diagnosis and relieves pain.",
age: "Adults", specs: ["neuro", "medicine"],
keywords: ["occipital neuralgia", "greater occipital nerve", "lesser occipital nerve", "back of head pain", "shooting scalp pain", "occipital nerve block", "cervicogenic headache", "neuralgia scalp", "Arnold neuralgia"],
related: ["headache-adult", "trigeminal-neuralgia", "cluster-headache", "neckpain-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Paroxysmal, shock-like pain in the territory of the greater, lesser or third occipital nerve is occipital neuralgia; relief after an occipital nerve block supports the diagnosis (Nguyen 2026; Cleveland Clinic).${r(2)}${r(1)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Shooting, electric, back of head (Cleveland Clinic).</p></div>
<div><h4>Nerves</h4><p>Greater, lesser, third occipital (Nguyen 2026).</p></div>
<div><h4>Cause</h4><p>Pinched nerve, tight muscles, neck injury (Cleveland Clinic).</p></div>
<div><h4>Test</h4><p>Nerve block relieves it (Cleveland Clinic).</p></div>
<div><h4>Treat</h4><p>Heat, physio, nerve-pain tablets, block (Cleveland Clinic).</p></div>
<div><h4>Red flags</h4><p>Fever, weakness, vision loss — urgent (Cleveland Clinic).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has gabapentin 300 mg, amitriptyline 25 mg, lidocaine and dexamethasone; occipital nerve blocks can be done by trained doctors at referral hospitals. Look carefully for red flags before labelling a new back-of-head pain as neuralgia (fever, weakness, numbness, vision or speech problems, sudden confusion — Cleveland Clinic; new headache after 50 — Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["What", "Irritated or inflamed occipital nerves (Cleveland Clinic)"],
["Nerves", "Greater, lesser or third occipital (Nguyen 2026)"],
["Causes", "Pinched nerves, muscle tightness, head/neck injury (Cleveland Clinic)"],
["Risk factors", "Degenerative disc disease, diabetes, gout, upper-spine osteoarthritis, vasculitis (Cleveland Clinic)"],
["Course", "Not life-threatening (Cleveland Clinic)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Occipital neuralgia", [F.s("Compression or irritation of an occipital nerve"), F.a, F.e("Nerve fires abnormally"), F.a, F.e("Paroxysmal shooting pain over scalp")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Cleveland Clinic", "Nguyen 2026", "This guide"], [
["Diagnosis", "Nerve block helps confirm", "ICHD-3 hard to apply; overlaps migraine", "Clinical + block"],
["Surgery", "Nerve or spinal cord stimulation", "Decompression first-line surgery in some algorithms; stimulation last-line", "Specialist only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Pain quality", "Aching, burning, electric shock, sharp, throbbing (Cleveland Clinic)"],
["Site", "Back of head; may start behind one eye (Cleveland Clinic)"],
["Pattern", "Paroxysmal, shock-like (Nguyen 2026)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Migraine", "Throbbing, nausea, light sensitivity; overlaps (Nguyen 2026)"],
["Cervicogenic headache", "Neck movement provokes; overlaps (Nguyen 2026)"],
["Posterior fossa lesion, meningitis", "Red flags (Merck)"],])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Clinical diagnosis", "No single conclusive test (Cleveland Clinic)"],
["Occipital nerve block", "Relief supports diagnosis (Cleveland Clinic)"],
["CT/MRI cervical spine or brain", "If red flags or atypical (Cleveland Clinic; Merck)"]])}
` },

{ id: "staging", title: "Occipital pain check", html: `
<p>Tick the features; the tool flags red flags and suggests the next step (Cleveland Clinic; Merck).</p>
<div class="calc" data-calc="onheadcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Heat, massage, physiotherapy (Cleveland Clinic).${r(1)}</li>
<li>Medicines: NSAIDs, muscle relaxants, anticonvulsants (Cleveland Clinic) — e.g. ${dr("gabapentin")} (NEML); dose per drug card.</li>
<li>Occipital nerve block with local anaesthetic ± steroid — diagnostic and therapeutic; effect may last 3–6 months (Cleveland Clinic).</li>
<li>Botulinum toxin, pulsed radiofrequency (Cleveland Clinic; Nguyen 2026).</li>
<li>Refractory: decompression (improvement 70–96% in studies) or occipital nerve stimulation (Nguyen 2026).${r(2)}</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["NSAIDs", "Pain (Cleveland Clinic)", ""],
[dr("gabapentin"), "Anticonvulsant class (Cleveland Clinic)", "NEML; dose not in sources read"],
["Lidocaine ± steroid", "Nerve block (Cleveland Clinic)", "Trained operator"],
["Botulinum toxin", "Refractory (Cleveland Clinic)", "Specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After head/neck injury", "Common trigger (Cleveland Clinic)"],
["Diabetes, gout, arthritis", "Risk factors (Cleveland Clinic)"],
["Over 50 with new headache", "Red flag — investigate (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["35-year-old desk worker: zaps of pain over left back of head", "Heat, physio, gabapentin; consider block"],
["Occipital pain + fever + neck stiffness", "Meningitis until proven otherwise"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Chronic pain, poor sleep", "Recurrence after blocks wear off (Cleveland Clinic)"],
["Missed serious cause", "If red flags ignored"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 2–6 weeks; mild cases improve in 1–2 weeks, severe in 4–6 (Cleveland Clinic). Refer refractory cases to pain or neurosurgery services.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Posterior divisions of the upper cervical nerves", src: "images/occipital-nerves-gray.png", mod: "Anatomical drawing (Gray's Anatomy, 1918)", ctx: "Anatomy", loc: "Suboccipital region", find: "The posterior primary divisions of the first three cervical nerves emerging below the skull", interp: "The occipital nerves arise from these upper cervical roots; irritation along their course causes the shooting pain of occipital neuralgia (Nguyen 2026)", by: "Henry Vandyke Carter (Gray's Anatomy)", page: "https://commons.wikimedia.org/wiki/File:Gray800.png", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Shooting back-of-head pain", [F.d("Red flags?"), F.a, F.b([["Yes", F.e("Urgent imaging / assessment")], ["No", F.e("Heat, physio, NSAID or gabapentin")]]), F.a, F.d("Still severe?"), F.a, F.e("Occipital nerve block → refer if refractory")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelling every occipital headache 'neuralgia'", "Misses serious causes", "Red-flag check"],
["Repeated steroid blocks without review", "Limited benefit, side effects", "Plan escalation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which nerves?", "Greater, lesser or third occipital (Nguyen 2026).")}
${qa("Intern/MO", "Test that supports diagnosis?", "Relief with occipital nerve block (Cleveland Clinic).")}
${qa("Specialist", "Last-line treatment?", "Occipital nerve stimulation (Nguyen 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cleveland Clinic. Occipital neuralgia. Reviewed May 2022. <a href="https://my.clevelandclinic.org/health/diseases/23072-occipital-neuralgia" target="_blank" rel="noopener">clevelandclinic.org</a></li>
<li id="ref-2">Nguyen AT, Galiano RD, Ellis MF. Approaches to occipital neuralgia treatment: a systematic review. Plast Reconstr Surg Glob Open 2026;14:e7551. PMC13002153. <a href="https://europepmc.org/article/PMC/PMC13002153" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-3">Merck Manual Professional. Approach to the patient with headache. Feb 2025. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/headache/approach-to-the-patient-with-headache" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Cleveland Clinic, Nguyen 2026, Merck", "<span class='pass'>Read directly</span>", ""],
["Drug doses", "<span class='unv'>Not read</span>", "Sources name classes only"],
["Calculator", "<span class='pass'>Tested</span>", "onheadcheck"]], "qc")}` }
]
});
