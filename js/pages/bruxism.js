/* Bruxism (teeth grinding and clenching) — adults and children.
   NEW page (batch N-69, dental run, 6 Dec 2026, session f75a768b).
   Sources read directly 6 Dec 2026: Merck Manual Professional — Bruxism (Hennessy; Full Review Mar 2026): clenching or grinding;
   rhythmic motor behaviour in sleep (sleep bruxism) or awake; not always painful; may cause headache, neck and jaw pain; most severe in
   sleep; patients often unaware — family notices; multifactorial — sleep disorders, psychosocial (stress, anxiety), lifestyle (alcohol);
   wears enamel and dentine, damages metal/ceramic crowns, loosens teeth; may cause temporomandibular myofascial pain syndrome with pain
   in masticatory muscles and anywhere (neck, shoulders, back); treatment — conscious reduction while awake; plastic night guards
   preventing occlusal contact while sleeping (daytime too if severe); custom-made by dentists; OTC heat-mouldable guards only after
   dental evaluation if the only problem is wear; mild anxiolytics (benzodiazepines) may help until a guard is available, not long term.
   MedlinePlus Medical Encyclopedia — Bruxism (NLM): grinding day or night; sleep bruxism harder to control; cause debated — daily stress
   in many; factors — stress, duration/force, misaligned teeth, posture, ability to relax, diet, sleeping habits; symptoms — TMJ problems,
   tooth wear, noise disturbing partner, anxiety, depression, earache (referred), eating disorders, headache, morning muscle tenderness,
   hot/cold/sweet tooth sensitivity, insomnia, sore jaw; exclude dental, ear (infection) and TMJ disorders; goals — reduce pain, prevent
   tooth damage, reduce clenching; self-care — ice or damp heat, avoid hard foods (nuts, candies, steak), no gum, water, sleep, stretching
   physiotherapy, massage neck/shoulder/face trigger points, relax face and jaw through the day, stress reduction; splints protect teeth;
   symptoms may return when splint stopped, effect may wane; different splint types; botulinum toxin injections have shown some success;
   bite adjustment after splint therapy may help some; behaviour unlearning — better for daytime clenching; biofeedback, self-hypnosis
   not well studied for night.
   Bhutan STG 2024 17.10 TMD: causes include bruxism; reassurance and counselling on stress and parafunction; heat; mouth guard/splint;
   physiotherapy jaw exercises and massage; amitriptyline 25 mg at night for 1 month, maintenance 2–4 months if successful; refer if
   not helping. NEML 2025: amitriptyline, diazepam, clonazepam 0.5 mg, paracetamol, ibuprofen listed. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "bruxism",
title: "Bruxism (Teeth Grinding and Clenching)",
subtitle: "Night grinding the patient does not know about, morning jaw ache and worn teeth — protect the teeth with a night guard, relax the jaw by day, treat stress and sleep problems",
age: "All ages", specs: ["dental", "neuro", "psych", "medicine"],
keywords: ["bruxism", "teeth grinding", "tooth grinding", "jaw clenching", "sleep bruxism", "awake bruxism", "night guard", "occlusal splint", "mouth guard", "tooth wear", "attrition", "morning jaw pain", "masseter hypertrophy", "myofascial pain jaw", "botulinum masseter"],
related: ["tmj-disorders", "malocclusion", "dental-caries", "anxiety-adult", "depression-adult", "alcohol-adult", "burning-mouth-syndrome", "substance-use-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>What</h4><p>Rhythmic clenching or grinding — during sleep (worst) or awake. Often unaware; bed partner hears it ${r(1)} ${r(2)}.</p></div>
<div><h4>Effects</h4><p>Worn, sensitive or cracked teeth; broken crowns; loose teeth; morning jaw, temple or ear pain; headache; neck and shoulder myofascial pain ${r(1)} ${r(2)}.</p></div>
<div><h4>Drivers</h4><p>Stress and anxiety, sleep disorders, alcohol; methamphetamine causes heavy bruxing ${r(1)} ${r(4)}.</p></div>
<div><h4>Treat</h4><p>Dentist-fitted night guard; conscious jaw relaxation by day; heat/ice, massage, stretching; stress management; short-term anxiolytic only until a guard is ready ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG 17.10 lists bruxism as a cause of temporomandibular disorder and advises counselling on stress and clenching habits, heat to the face, a mouth guard or splint, physiotherapy jaw exercises and massage, and ${dr("amitriptyline")} 25 mg at night for 1 month (continue 2–4 months if it works) when there is TMD pain; refer if no improvement ${r(3)} ${P("tmj-disorders", "TMD")}. Night guards need a dental unit; until fitted, protect teeth by avoiding hard foods and gum ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Item", "Detail"], [
["Types", "Sleep bruxism; awake bruxism (clenching more than grinding) " + r(1) + " " + LB.exp("AWAKE MAINLY CLENCHING")],
["Cause", "Multifactorial; stress in many; sleep disorders; alcohol " + r(1) + " " + r(2)],
["Force", "Clenching in sleep can exceed 1700 kPa — far above normal chewing " + r(4)],
["Course", "Many grind without symptoms; pain depends on stress, force and duration, tooth alignment, posture, sleep " + r(2)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Bruxism is a centrally generated rhythmic jaw-muscle activity rather than a primarily dental problem. Sustained contraction of the masseter and temporalis overloads muscles (myofascial pain with trigger points referring to head, neck and shoulders), the temporomandibular joint and the teeth. Repeated tooth-to-tooth contact wears enamel and dentine (attrition), exposing dentine (sensitivity) and fracturing restorations; overload of the periodontal ligament loosens teeth ${r(1)} ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Benzodiazepines", "Merck: may help until a guard is available — not long term " + r(1)],
["Amitriptyline", "Bhutan STG for TMD pain (25 mg at night) — not specifically for bruxism " + r(3)],
["Over-the-counter guards", "Only after dental evaluation and only if wear is the sole problem " + r(1)],
["Botulinum toxin", "Some success reported (MedlinePlus) — specialist " + r(2)],
["Bite adjustment", "May help some after splint therapy; not first line " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Grinding noise at night reported by partner or parent ${r(2)}.</li>
<li>Morning jaw muscle tenderness or fatigue; sore jaw ${r(2)}.</li>
<li>Headache, earache (referred), neck and shoulder pain ${r(1)} ${r(2)}.</li>
<li>Tooth sensitivity to hot, cold, sweet; flattened, chipped or cracked teeth; broken crowns; loose teeth ${r(1)} ${r(2)}.</li>
<li>Insomnia; anxiety, depression ${r(2)}.</li>
<li>Jaw clicking or limited opening if TMD develops ${r(2)} ${P("tmj-disorders", "TMD")}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Temporomandibular joint disorder", "Joint clicking, locking, pain on opening " + r(2) + " " + P("tmj-disorders", "TMD")],
["Ear infection", "Otalgia with ear findings " + r(2)],
["Dental disease (pulpitis, cracked tooth)", "Single tooth, thermal pain " + r(2) + " " + P("pulpitis-periapical", "Pulpitis")],
["Acid erosion", "Smooth cupped wear, reflux or vomiting " + LB.exp("EROSION VS ATTRITION")],
["Drug-induced bruxism", "Methamphetamine; stimulant use " + r(4) + " " + LB.exp("SSRI BRUXISM")],
["Sleep apnoea", "Snoring, witnessed apnoeas, daytime sleepiness " + LB.exp("OSA BRUXISM")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical: wear facets, fractured restorations, masseter tenderness/enlargement, cheek ridging ${r(1)} ${LB.exp("LINEA ALBA SCALLOPED TONGUE")}.</li>
<li>Examine ears, teeth and TMJ to exclude mimics ${r(2)}.</li>
<li>Sleep history; sleep study if apnoea suspected ${r(1)} ${LB.exp("POLYSOMNOGRAPHY")}.</li>
<li>Screen for anxiety, depression, alcohol and stimulant use ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Bruxism plan builder", html: `<div class="calc" data-calc="bruxplan"></div>` },

{ id: "manage", title: "Management", html: `
<h4>Protect the teeth</h4>
<ul>
<li>Custom plastic night guard (occlusal splint) fitted by a dentist; also by day if severe ${r(1)}.</li>
<li>OTC heat-mouldable guard only after dental evaluation and only if wear is the only problem ${r(1)}.</li>
<li>If one splint type fails, another may work; symptoms may return when the splint is stopped ${r(2)}.</li>
</ul>
<h4>Reduce the behaviour</h4>
<ul>
<li>Conscious effort to keep teeth apart and jaw relaxed when awake ("lips together, teeth apart") ${r(1)} ${r(2)} ${LB.exp("LIPS TOGETHER TEETH APART")}.</li>
<li>Stress reduction, relaxation techniques; habit-reversal works better for daytime clenching; biofeedback and self-hypnosis less studied for sleep bruxism ${r(2)}.</li>
<li>Reduce alcohol; treat sleep disorders ${r(1)}.</li>
</ul>
<h4>Relieve muscle pain</h4>
<ul>
<li>Ice or damp heat to jaw muscles; massage neck, shoulders and face (trigger points); stretching physiotherapy ${r(2)} ${r(3)}.</li>
<li>Soft diet: avoid nuts, hard sweets, tough meat; no chewing gum; enough water and sleep ${r(2)}.</li>
<li>${dr("paracetamol")} or ${dr("ibuprofen")} for flare-ups ${LB.exp("ANALGESIA BRUXISM")}.</li>
</ul>
<h4>Medicines (short term / selected)</h4>
<ul>
<li>Mild anxiolytic (benzodiazepine, e.g. ${dr("diazepam")}) briefly until a guard is available — not for extended use ${r(1)}.</li>
<li>${dr("amitriptyline")} 25 mg at night for 1 month if TMD pain (STG) ${r(3)}.</li>
<li>Botulinum toxin into masseter — specialist option ${r(2)}.</li>
</ul>
<h4>Dental repair</h4>
<ul><li>Restore worn or broken teeth after guard; bite adjustment may help some ${r(1)} ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
[dr("diazepam") + " / other benzodiazepine", "Short bridge until night guard " + r(1)],
[dr("amitriptyline"), "25 mg at night, TMD pain (STG) " + r(3)],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Muscle pain " + r(3)],
["Botulinum toxin", "Specialist; masseter injection " + r(2)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> grinding is often noticed by parents; check for ear and dental problems; guards less used in growing jaws ${LB.exp("CHILD BRUXISM COURSE")}.</li>
<li><b>Methamphetamine users:</b> severe bruxing + dry mouth → rapid tooth destruction ${r(4)} ${P("substance-use-adult", "Substance use")}.</li>
<li><b>Older adults with crowns/implants:</b> grinding breaks restorations ${r(1)}.</li>
<li><b>Anxiety/depression:</b> treat the mood disorder ${r(2)} ${P("anxiety-adult", "Anxiety")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Wife reports loud night grinding; husband wakes with jaw ache and headache", "Sleep bruxism: dental night guard, stress and alcohol review " + r(1) + " " + r(2)],
["Office worker with daytime jaw clenching at the computer", "Awake bruxism: habit awareness, posture, relaxation; guard if severe " + r(1) + " " + r(2)],
["Patient wants diazepam every night for grinding", "Short bridge only; night guard is the treatment " + r(1)],
["Young man, flattened teeth, rampant decay, weight loss", "Ask about methamphetamine " + r(4)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<ul>
<li>Tooth wear through enamel into dentine, fractured teeth and crowns, tooth mobility ${r(1)}.</li>
<li>Temporomandibular myofascial pain syndrome — head, neck, shoulder, back pain ${r(1)}.</li>
<li>Symptoms often recur when splints stop ${r(2)}.</li>
</ul>` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Check guard fit and wear at dental visits ${LB.exp("GUARD REVIEW")}.</li>
<li>Review pain, sleep and stress ${r(2)}.</li>
<li>STG: refer if TMD treatment does not help ${r(3)}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Grinding / clenching", [F.s("Night noise, morning jaw ache, worn teeth"), F.a, F.d("Ear, tooth or TMJ disease?"), F.a, F.b([["Yes", F.s("Treat that cause")], ["No", F.s("Bruxism: sleep or awake")]]), F.a, F.s("Night guard + daytime relaxation + stress/alcohol/sleep review"), F.a, F.e("Persistent pain → TMD care (amitriptyline, physio); botulinum specialist")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term benzodiazepines", "Dependence", "Bridge only " + r(1)],
["OTC guard without dental check", "Severe wear or other disease missed", "Dental evaluation first " + r(1)],
["Grinding down teeth to 'fix' the bite first", "Irreversible", "Splint first; adjustment later if needed " + r(2)],
["Missing stimulant use", "Rapid tooth loss", "Ask " + r(4)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "When is bruxism most severe?", "During sleep.")}
${qa("Intern/MO", "Main dental treatment?", "Custom night guard (occlusal splint).")}
${qa("Registrar", "Role of benzodiazepines?", "Short-term bridge until a guard is available, not extended use.")}
${qa("Specialist", "Why may bruxism cause earache?", "Referred pain — TMJ and masticatory muscles lie close to the ear canal.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Bruxism. Hennessy BJ. Mar 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/bruxism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MedlinePlus Medical Encyclopedia (NLM). Bruxism. <a href="https://medlineplus.gov/ency/article/001413.htm" target="_blank" rel="noopener">medlineplus.gov</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024. 17.10 Temporomandibular disorders.</li>
<li id="ref-4">Merck Manual Professional. Xerostomia (meth mouth) and Malocclusion (bite forces). Hennessy BJ. 2026. <a href="https://www.merckmanuals.com/professional/dental-disorders/symptoms-of-dental-and-oral-disorders/malocclusion" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck bruxism; MedlinePlus", "<span class='pass'>Read</span>", "Mar 2026"],
["Bhutan STG 17.10", "<span class='pass'>Read</span>", "TMD management incl. bruxism"],
["Child course, SSRI/OSA links, guard review", "<span class='warn'>Open</span>", "Not in sources read"]
])}` }
]
});
})();
