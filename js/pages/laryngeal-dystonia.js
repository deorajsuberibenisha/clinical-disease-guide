/* Laryngeal dystonia (spasmodic dysphonia) — focal task-specific dystonia of laryngeal muscles; adductor (strained, strangled
   breaks on vowels), abductor (breathy breaks), mixed; differentiate from muscle tension dysphonia, vocal tremor; botulinum toxin.
   NEW page (batch N-76, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Laryngeal Dystonia (Spasmodic Dysphonia) (Born HL; Full Review Jul 2025): idiopathic focal dystonia of
     laryngeal muscles during specific laryngeal movements; mean onset 51 y; ~80% women (Mayo series 718); risk factors — family
     history of dystonia/tremor, recent viral illness, heavy voice use; adductor — squeezed, effortful, strained voice from
     uncontrolled closure, especially at vowel starts; abductor — less common, sudden breathy breaks with air escape; mixed;
     diagnosis clinical with laryngoscopy during phonation; confusion with muscle tension dysphonia — LD linked to specific speech
     sounds, MTD is not; speech-language pathologist assessment; adductor — botulinum toxin into adductors is standard of care, safe,
     improves most for up to 12 weeks, repeat; selective laryngeal nerve section with reinnervation in some centres; section without
     reinnervation → synkinesis, not preferred; abductor — no permanent treatment, temporary benefit with toxin to posterior
     cricoarytenoid.
   - Schuering JHC, Heijnen BJ, Sjögren EV, Langeveld APM. Adductor spasmodic dysphonia: botulinum toxin A injections or laser
     thyroarytenoid myoneurectomy? A comparison from the patient perspective. Laryngoscope 2020;130(3):741–746 (PMC7065196): adductor
     form ~85% of SD; BTX benefit lasts on average 3–6 months; optimal voice only ~30% of each injection cycle ("rollercoaster");
     22 patients (64% female, median age 50, median 5.5 years of BTX) after laser thyroarytenoid myoneurectomy — voice similar to
     best BTX voice at 3 months, some decline by 12 months; VHI change ≥ 10 points clinically relevant. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "laryngeal-dystonia",
title: "Laryngeal dystonia (spasmodic dysphonia)",
subtitle: "A strained, strangled or breaking voice in a middle-aged woman, worse on certain sounds and better when laughing or singing — a neurological voice disorder treated with botulinum toxin",
age: "Adults (mean onset ~50), ~80% women", specs: ["ent", "neuro"],
keywords: ["spasmodic dysphonia", "laryngeal dystonia", "adductor spasmodic dysphonia", "abductor spasmodic dysphonia", "strangled voice", "voice breaks", "botox voice", "muscle tension dysphonia", "vocal tremor", "focal dystonia larynx", "thyroarytenoid myoneurectomy"],
related: ["hoarseness-laryngeal", "vocal-fold-paralysis", "hemifacial-spasm", "stammering", "tic-disorders"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jul 2025",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Picture</h4><p>Adductor: squeezed, effortful voice, breaks at vowel starts; abductor: breathy breaks ${r(1)}.</p></div>
<div><h4>Who</h4><p>Mean onset 51 y; ~80% women; family history of dystonia/tremor ${r(1)}.</p></div>
<div><h4>Confirm</h4><p>Laryngoscopy during speech + speech therapist assessment ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Botulinum toxin into adductors, repeat every ~3 months ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Often mislabelled as anxiety or "stress voice" ${LB.loc()}. Laryngeal botulinum toxin is not routinely available in Bhutan — refer abroad; voice therapy helps coping ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Type", "Focal, task-specific dystonia " + r(1)],
["Forms", "Adductor (~85%), abductor, mixed " + r(1) + " " + r(2)],
["Risk factors", "Family history, viral illness, heavy voice use " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Central (basal ganglia–cortical) dystonic control causes involuntary spasms of laryngeal muscles only during speech; vocal folds are structurally normal ${r(1)} ${LB.exp("CNS")}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Surgery", "Selective denervation–reinnervation or myoneurectomy in some centres vs repeat toxin " + r(1) + " " + r(2)],
["Toxin duration", "Merck up to 12 weeks; Schuering 3–6 months " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Voice breaks tied to specific sounds (vowels for adductor; voiceless consonants for abductor) ${r(1)} ${LB.exp("SOUNDS")}.</li>
<li>Laughing, singing, whispering often normal ${LB.exp("SPARED")}.</li>
<li>Possible tremor or other focal dystonia ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Constant strain, not sound-specific", "Muscle tension dysphonia " + r(1)],
["Rhythmic wavering", "Essential voice tremor " + LB.exp("TREMOR")],
["Breathy, weak, cord immobile", "Vocal fold paralysis " + P("vocal-fold-paralysis", "VFP")],
["Lesion on cord", "Hoarseness work-up " + P("hoarseness-laryngeal", "Hoarseness")],
["Repetitions, blocks on words", "Stammering " + P("stammering", "Stammering")]
])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>Flexible laryngoscopy during connected speech ${r(1)}.</li><li>Speech-language pathologist assessment; VHI ${r(1)} ${r(2)}.</li></ul>` },

{ id: "staging", title: "Voice disorder pattern sorter", html: `<div class="calc" data-calc="ldsort"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Adductor:</b> botulinum toxin into thyroarytenoid (adductors) — standard of care ${r(1)}.</li>
<li><b>Abductor:</b> toxin into posterior cricoarytenoid — temporary ${r(1)}.</li>
<li><b>Surgery:</b> selective denervation–reinnervation; laser myoneurectomy ${r(1)} ${r(2)}.</li>
<li>Voice therapy, counselling ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Botulinum toxin type A by specialist; oral drugs have little role ${r(1)} ${LB.exp("ORAL")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Professional voice users:</b> plan injections around commitments ${r(2)} ${LB.exp("TIMING")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teacher, strangled voice, normal laugh", "Laryngoscopy; toxin " + r(1)],
["Toxin 'rollercoaster' — good voice only 30% of cycle", "Discuss surgical options " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>After toxin: breathy voice, mild swallowing difficulty early ${LB.exp("BTX AE")}.</li><li>Nerve section without reinnervation → synkinesis ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Re-inject when benefit fades (~3 months) ${r(1)} ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Strained / breaking voice", [F.s("Laryngoscopy + SLP"), F.a, F.d("Structural lesion?"), F.a, F.b([["Yes", F.s("Hoarseness pathway")], ["No", F.s("Sound-specific breaks?")]]), F.a, F.d("Adductor or abductor"), F.a, F.e("Botulinum toxin")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Labelled psychogenic", "Untreated disability", "Sound-specific pattern " + r(1)],
["Nerve section without reinnervation", "Synkinesis", "Avoid " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Commonest form?", "Adductor spasmodic dysphonia (~85%).")}
${qa("Registrar", "How to tell from muscle tension dysphonia?", "LD breaks are linked to specific speech sounds.")}
${qa("Specialist", "Muscle injected for abductor type?", "Posterior cricoarytenoid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Laryngeal dystonia (spasmodic dysphonia). Born HL. Jul 2025. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/laryngeal-disorders/laryngeal-dystonia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Schuering JHC, Heijnen BJ, Sjögren EV, Langeveld APM. Adductor spasmodic dysphonia: botulinum toxin A injections or laser thyroarytenoid myoneurectomy? A comparison from the patient perspective. Laryngoscope 2020;130(3):741–746. <a href="https://europepmc.org/article/PMC/PMC7065196" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck laryngeal dystonia", "<span class='pass'>Read</span>", "Jul 2025"],
["Schuering 2020", "<span class='pass'>Read</span>", "Toxin vs surgery"],
["Sound patterns, spared tasks, tremor", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
