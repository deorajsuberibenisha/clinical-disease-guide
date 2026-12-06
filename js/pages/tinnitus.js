/* Tinnitus — subjective vs objective/pulsatile; red flags; audiometry for all; MRI for unilateral with hearing loss; CTA for pulsatile;
   hearing aids, sound therapy, CBT/retraining.
   NEW page (batch N-73, 6 Dec 2026, session f75a768b).
   Source read directly 6 Dec 2026: Merck Manual Professional — Tinnitus (Formeister; Full Review Jan 2025): 10–15% of population;
   subjective (most) vs objective (rare, heard by examiner); buzzing/ringing/roaring/hissing; pulsatile vs non-pulsatile; worse in
   quiet/at bedtime; stress worsens; depression possible; subjective — abnormal auditory cortex activity after disrupted input
   (phantom-limb analogy); present in 70–85% with sensorineural hearing loss; causes — noise, presbycusis, ototoxic drugs (salicylates,
   aminoglycosides, loop diuretics, cisplatin), Ménière, migraine, infections, CNS lesions (vestibular schwannoma, meningioma, MS,
   stroke), conductive (wax, foreign body, otitis externa/media, barotrauma, ET dysfunction, otosclerosis), TMJ; objective/pulsatile —
   carotid/jugular turbulence, glomus tumours, dural AVF/AVM, venous sinus stenosis/thrombosis, idiopathic intracranial hypertension
   (bilateral), sigmoid/jugular dehiscence, superior canal dehiscence, middle-ear fluid; myoclonus (palatal, stapedius, tensor
   tympani) → clicking; history — side, pattern, pulsatile, modifiers, hearing loss, vertigo, pain, discharge, neuro symptoms,
   distress/sleep/depression, noise, pressure change, infection, trauma, head RT, weight loss (patulous ET), drugs; THI/TFI scores;
   exam — canal, TM (red/blue mass), Weber/Rinne 512 Hz, cranial nerves, auscultate neck/mastoid/ear; red flags — bruit, neurological
   signs, unilateral, objective; asymmetric hearing loss → retrocochlear (vestibular schwannoma); all patients — audiology; unilateral
   + hearing loss → gadolinium MRI; unilateral, normal hearing/exam → MRI only if > 6 months; pulsatile → CTA head and neck (arterial +
   venous, bone); DSA if CTA suggests aneurysm/dAVF/AVM or high suspicion; CTA misses ~20% → MRA/MRV; clicking → tympanometry, look
   at palate; treatment — treat cause; hearing aid relieves ~50%; masking-enabled aids; address stress/depression; reassure; reduce
   caffeine/stimulants; white-noise masking; tinnitus retraining/CBT; cochlear implant > 85% suppression in profound deafness; bimodal
   tongue-sound device ~80% improved; ~40% of 60–69-year-olds have hearing impairment. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tinnitus",
title: "Tinnitus (Ringing in the Ears)",
subtitle: "Usually a sign of hearing loss — check the ears, test hearing, review drugs and noise; one-sided tinnitus with hearing loss needs an MRI, pulsatile tinnitus needs vascular imaging; most improve with hearing aids, sound therapy and reassurance",
age: "Adults; older people; children occasionally", specs: ["ent", "neuro", "medicine", "psych"],
keywords: ["tinnitus", "ringing in the ears", "buzzing ear", "pulsatile tinnitus", "objective tinnitus", "subjective tinnitus", "unilateral tinnitus", "vestibular schwannoma", "acoustic neuroma", "noise-induced hearing loss", "ototoxic drugs", "Meniere disease", "tinnitus retraining therapy", "white noise", "hearing aid tinnitus", "Tinnitus Handicap Inventory", "idiopathic intracranial hypertension tinnitus", "glomus tumour"],
related: ["hearing-loss", "vertigo-adult", "otitis-adult", "ent-foreignbody", "tmj-joint-disorders", "headache-adult", "depression-adult", "nasopharyngeal-cancer"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Jan 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Common</h4><p>10–15% of people; 70–85% of those with sensorineural hearing loss ${r(1)}.</p></div>
<div><h4>Check</h4><p>Ear canal (wax), drum, tuning forks, cranial nerves, bruit over neck/ear; drug list ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Unilateral, pulsatile, heard by examiner, bruit, neurological signs ${r(1)}.</p></div>
<div><h4>Help</h4><p>Hearing aid (~50% relief), sound masking, CBT/retraining, less caffeine, treat anxiety/depression ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Audiometry is available at JDWNRH and some regional hospitals; MRI and CT angiography at JDWNRH ${LB.loc()}. Ear wax and chronic otitis media are common treatable causes — examine the canal first ${r(1)} ${P("otitis-adult", "Otitis")}. Ask about loud noise (machinery, firearms, music) and ototoxic drugs such as aminoglycosides (streptomycin/amikacin in TB treatment) and high-dose aspirin ${r(1)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Type", "Features", "Typical causes"], [
["Subjective (most)", "Heard only by patient; constant tone; hearing loss", "Noise, ageing, drugs, Ménière, migraine, wax, otitis " + r(1)],
["Objective / pulsatile", "In time with pulse or clicking; sometimes audible", "Vascular (carotid, dural AVF, venous sinus stenosis, IIH), glomus tumour, myoclonus " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Reduced input from the cochlea or nerve removes suppression of intrinsic activity in the auditory cortex, creating a phantom sound — like phantom limb pain. Conductive loss (wax, effusion) alters input similarly. Objective tinnitus is real sound from turbulent blood flow or muscle spasm near the ear ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["MRI for unilateral tinnitus with normal hearing", "Only if persists > 6 months " + r(1)],
["Drug treatment", "No specific medical or surgical therapy " + r(1)],
["Pulsatile tinnitus imaging", "CTA first; DSA if concern; MRA/MRV if CTA normal " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ringing, buzzing, hissing, roaring; worse in quiet and at night ${r(1)}.</li>
<li>With hearing loss, vertigo, fullness (Ménière), ear pain or discharge ${r(1)} ${P("vertigo-adult", "Vertigo")}.</li>
<li>Distress, insomnia, anxiety, depression ${r(1)}.</li>
<li>Pulsatile whooshing; clicking from myoclonus ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Causes to look for", html: `
${tbl(["Clue", "Cause"], [
["Noise exposure, high-frequency loss", "Noise-induced hearing loss " + P("hearing-loss", "Hearing loss")],
["Bilateral after new drug", "Salicylates, aminoglycosides, loop diuretics, cisplatin " + r(1)],
["Unilateral + asymmetric SNHL", "Vestibular schwannoma, meningioma " + r(1)],
["Episodic vertigo, fullness, low-frequency loss", "Ménière disease " + r(1)],
["Red/blue mass behind drum, pulsatile", "Glomus tumour " + r(1)],
["Bilateral pulsatile, headache, obese young woman", "Idiopathic intracranial hypertension " + r(1)],
["Adult unilateral effusion", "Eustachian obstruction — exclude NPC " + P("nasopharyngeal-cancer", "NPC")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Audiometry for every patient ${r(1)}.</li>
<li>Tympanometry if effusion/ET dysfunction or clicking ${r(1)}.</li>
<li>Gadolinium MRI internal auditory canals: unilateral tinnitus with hearing loss or dizziness ${r(1)}.</li>
<li>CT angiography (arterial + venous, bone) for pulsatile tinnitus; DSA if needed ${r(1)}.</li>
<li>Tinnitus Handicap Inventory / Functional Index to measure impact ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Tinnitus work-up pathway", html: `<div class="calc" data-calc="tinnplan"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Treat the cause: remove wax, treat otitis, stop ototoxic drug if possible ${r(1)}.</li>
<li>Hearing aid for hearing loss — relief in ~50%; masking-enabled aids ${r(1)}.</li>
<li>Explain and reassure; address stress, anxiety, depression ${r(1)} ${P("depression-adult", "Depression")}.</li>
<li>Reduce caffeine and stimulants ${r(1)}.</li>
<li>Sound therapy (white noise at bedtime), tinnitus retraining, CBT ${r(1)}.</li>
<li>Cochlear implant for profound deafness — &gt; 85% partial/complete suppression ${r(1)}.</li>
<li>Noise protection to prevent worsening ${LB.exp("EAR PROTECTION")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Item", "Note"], [
["No specific drug", "No proven medical therapy " + r(1)],
["Ototoxic drugs to review", "Aspirin (high dose), aminoglycosides, loop diuretics, cisplatin " + r(1)],
[dr("amitriptyline"), "For coexisting depression/insomnia only " + LB.exp("TCA")]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> ~40% aged 60–69 have hearing impairment; tinnitus common ${r(1)}.</li>
<li><b>Workers in noise:</b> hearing protection and screening ${LB.exp("OCC")}.</li>
<li><b>Patients on TB injectables or chemotherapy:</b> ask about tinnitus at each visit ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Bilateral ringing, presbycusis", "Audiogram, hearing aids, sound therapy " + r(1)],
["Right-sided tinnitus + right SNHL", "MRI IAC " + r(1)],
["Pulsatile whoosh, headache, papilloedema", "IIH — neuro-ophthalmology, imaging " + r(1)],
["Tinnitus with suicidal thoughts", "Urgent mental health support " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Insomnia, anxiety, depression ${r(1)}.</li><li>Missed tumour or vascular lesion if red flags ignored ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Unilateral, normal hearing: review; MRI if persists &gt; 6 months ${r(1)}.</li><li>Repeat audiometry if hearing changes ${LB.exp("FU AUDIO")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Tinnitus", [F.s("History, ear exam, tuning forks, auscultation"), F.a, F.d("Pulsatile or bruit?"), F.a, F.b([["Yes", F.s("CT angiography")], ["No", F.s("Audiometry")]]), F.a, F.d("Unilateral with hearing loss?"), F.a, F.b([["Yes", F.s("Gadolinium MRI")], ["No", F.s("Reassure, hearing aid, sound therapy")]]), F.a, F.e("Treat cause; support distress")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not listening over ear and neck", "Missed vascular lesion", "Auscultate " + r(1)],
["Telling patient 'nothing can be done'", "Distress", "Hearing aids, sound therapy, CBT " + r(1)],
["No audiogram", "Missed asymmetric loss", "Test all " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Which tinnitus patients need audiometry?", "All of them.")}
${qa("Intern/MO", "Two drugs that commonly cause tinnitus?", "Salicylates and aminoglycosides (also loop diuretics, cisplatin).")}
${qa("Registrar", "First imaging for pulsatile tinnitus?", "CT angiography of head and neck with arterial and venous phases.")}
${qa("Specialist", "When is MRI needed for unilateral tinnitus with normal hearing?", "If it persists more than 6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Tinnitus. Formeister EJ. Jan 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/approach-to-the-patient-with-ear-problems/tinnitus" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck tinnitus", "<span class='pass'>Read</span>", "Jan 2025, full"],
["Second source", "<span class='warn'>Open</span>", "Single source page"],
["Ear protection, TCA use", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
