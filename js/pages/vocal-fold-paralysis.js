/* Vocal fold paralysis — unilateral (breathy hoarse voice, aspiration; find cause along vagus/recurrent laryngeal nerve) and
   bilateral (stridor, airway emergency); laryngoscopy, CT skull base to mediastinum; injection, medialisation, reinnervation,
   tracheostomy, cordotomy/arytenoidectomy.
   NEW page (batch N-75, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Vocal Fold Paralysis (Born HL; Full Review Jul 2025, updated Nov 2026): lesion at nucleus ambiguus,
     supranuclear tracts, vagus trunk or recurrent laryngeal nerves; left twice as often as right (longer nerve course); female:male
     ~3:2; unilateral commonest — about one-third neoplastic, one-third iatrogenic, remainder idiopathic, infectious, central;
     central — tumours, stroke, demyelination; skull-base tumours and neck trauma → vagus; RLN — aortic aneurysm, mitral stenosis,
     mediastinal TB nodes, thyroid/oesophageal/lung/mediastinal tumours, thyroidectomy, lead/arsenic/mercury, diphtheria, cervical spine
     surgery, Lyme, viral; neuronitis for most idiopathic; bilateral — life-threatening, after thyroid/cervical surgery, intubation,
     trauma, neurodegenerative/neuromuscular disease; paralysed fold 2–3 mm from midline; unilateral → hoarse breathy voice, airway
     usually fine, aspiration risk; bilateral → good voice but limited, stridor and dyspnoea on moderate exertion, aspiration;
     diagnosis laryngoscopy (strobovideolaryngoscopy); seek cause — neuropathy history (heavy metals, phenytoin, vincristine, SLE,
     RA, Lyme, sarcoid, diabetes, alcohol), enhanced CT/MRI head, neck, chest, thyroid scan, barium swallow, bronchoscopy,
     oesophagoscopy; cricoarytenoid fixation (RA, trauma, prolonged intubation) — passive mobility under GA; unilateral treatment —
     injection augmentation (hyaluronic acid, collagen, fat etc.), medialisation implant under local, reinnervation; voice therapy
     adjunct; bilateral — airway first, tracheotomy (sometimes temporary during URTI), arytenoidectomy with lateralisation or posterior
     laser cordectomy (often avoids long-term tracheotomy, serviceable voice), selective reinnervation.
   - Li Y, Garrett G, Zealear D. Current treatment options for bilateral vocal fold paralysis: a state-of-the-art review. Clin Exp
     Otorhinolaryngol 2017;10(3):203–212 (PMC5545703): spontaneous recovery 40–86% if recurrent laryngeal nerves not transected —
     reversible laterofixation favoured temporarily; posterior cordotomy — over 60% decannulated, ~30% need bilateral/revision;
     re-operation 10–30% after lateralisation; botulinum toxin gives temporary (~3 months) improvement; ~70% synkinesis despite
     reinnervation. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "vocal-fold-paralysis",
title: "Vocal fold (cord) paralysis",
subtitle: "A weak, breathy voice or coughing on drinks after thyroid surgery, chest disease or a viral illness — one paralysed cord is a voice problem, two is an airway emergency; always look for the cause from skull base to chest",
age: "Adults (also neonates and children)", specs: ["ent", "surg", "neuro"],
keywords: ["vocal fold paralysis", "vocal cord palsy", "recurrent laryngeal nerve palsy", "RLN injury", "hoarseness after thyroidectomy", "breathy voice", "bilateral vocal cord paralysis", "stridor adult", "injection laryngoplasty", "medialisation thyroplasty", "posterior cordotomy", "arytenoidectomy", "Ortner syndrome", "laryngoscopy", "aspiration"],
related: ["hoarseness-laryngeal", "thyroid-cancer", "lung-cancer-adult", "oesophageal-cancer-adult", "stroke-adult", "laryngotracheal-stenosis", "goitre"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Unilateral</h4><p>Hoarse breathy voice, weak cough, aspiration; airway usually safe; left > right ${r(1)}.</p></div>
<div><h4>Bilateral</h4><p>Near-normal but weak voice, <b>stridor</b> and dyspnoea — airway emergency ${r(1)}.</p></div>
<div><h4>Causes</h4><p>One-third tumour, one-third surgery, rest idiopathic/viral/central ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Find cause (CT skull base → chest); injection/medialisation; bilateral — airway surgery ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Thyroid surgery for goitre is a common cause in the region — record a pre- and post-operative voice/laryngoscopy check ${P("goitre", "Goitre")} ${LB.loc()}. Mediastinal TB nodes and lung cancer can compress the left recurrent nerve ${r(1)}. Hoarseness > 3 weeks in a smoker needs laryngoscopy ${P("hoarseness-laryngeal", "Hoarseness")}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Fact", "Detail"], [
["Side", "Left twice as often (longer recurrent nerve) " + r(1)],
["Sex", "Female:male ~3:2 " + r(1)],
["Unilateral causes", "~1/3 neoplastic, ~1/3 iatrogenic, rest idiopathic/infectious/central " + r(1)],
["Bilateral causes", "Thyroid/cervical surgery, intubation, trauma, neuromuscular disease " + r(1)],
["Recovery", "Bilateral: 40–86% recover if nerves intact " + r(2)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Lesions anywhere from the nucleus ambiguus through the vagus to the recurrent laryngeal nerve paralyse the fold, which lies 2–3 mm from midline ${r(1)}. Unilateral: glottic gap → breathy voice, aspiration. Bilateral: both folds near midline and sucked in on inspiration (Bernoulli) → stridor ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Timing of permanent surgery", "Wait for recovery (temporary/reversible procedures) vs early definitive " + r(2)],
["Reinnervation", "Increasing use; synkinesis in ~70% (bilateral) " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Unilateral: hoarse, breathy voice; voice fatigue; cough/choke on fluids ${r(1)}.</li>
<li>Bilateral: inspiratory stridor, breathless on exertion, worse with URTI ${r(1)}.</li>
<li>Look for neck mass, chest signs, cranial nerve palsies ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Feature", "Consider"], [
["Mass on cord", "Laryngeal cancer " + P("hoarseness-laryngeal", "Hoarseness")],
["Immobile fold after long intubation, RA", "Cricoarytenoid fixation " + r(1)],
["Stridor after intubation, normal folds", "Subglottic stenosis " + P("laryngotracheal-stenosis", "Stenosis")],
["Fatigable voice, ptosis", "Myasthenia " + P("myasthenia-adult", "Myasthenia")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Flexible laryngoscopy (stroboscopy) ${r(1)}.</li>
<li>Contrast CT/MRI skull base to aortic arch ${r(1)}.</li>
<li>Thyroid imaging, barium swallow, bronchoscopy, oesophagoscopy as indicated ${r(1)}.</li>
<li>Bloods for neuropathy causes (glucose, Lyme where relevant) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Vocal fold paralysis triage and work-up", html: `<div class="calc" data-calc="vfptriage"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Unilateral:</b> voice therapy; injection augmentation (temporary or long-lasting); medialisation implant; reinnervation ${r(1)}.</li>
<li><b>Bilateral:</b> secure airway — intubation/tracheostomy; posterior laser cordotomy or arytenoidectomy; reversible laterofixation while awaiting recovery ${r(1)} ${r(2)}.</li>
<li>Treat cause (tumour, aneurysm, TB) ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>No drug restores nerve function. Botulinum toxin to adductors gives only ~3 months of airway gain in bilateral paralysis ${r(2)}. Treat aspiration pneumonia per local protocol ${dr("amoxicillin")} ${LB.exp("ABX")}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>After thyroidectomy:</b> laryngoscopy if voice changes ${r(1)} ${LB.exp("POSTOP")}.</li>
<li><b>Children:</b> reinnervation increasingly used ${r(1)}.</li>
<li><b>Neuromuscular disease:</b> bilateral paralysis risk ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 1 after total thyroidectomy, stridor", "Bilateral palsy — reintubate/tracheostomy " + r(1)],
["Smoker, left palsy, weight loss", "CT chest — lung cancer " + P("lung-cancer-adult", "Lung cancer")],
["Viral illness, then breathy voice", "Likely idiopathic; injection, wait for recovery " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Aspiration pneumonia ${r(1)}.</li><li>Airway obstruction (bilateral) ${r(1)}.</li><li>Cordotomy: voice worse, revision in ~30% ${r(2)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Repeat laryngoscopy for recovery ${LB.exp("FU")}.</li><li>Tracheostomy care and decannulation plan ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hoarse / stridor", [F.s("Laryngoscopy"), F.a, F.d("Bilateral with stridor?"), F.a, F.b([["Yes", F.s("Secure airway")], ["No", F.s("CT skull base → chest")]]), F.a, F.d("Cause found?"), F.a, F.s("Treat cause"), F.a, F.e("Voice/airway surgery")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it 'laryngitis' for months", "Missed cancer", "Laryngoscopy > 3 weeks " + P("hoarseness-laryngeal", "Hoarseness")],
["Imaging only the neck", "Missed chest lesion", "Image to aortic arch " + r(1)],
["Ignoring stridor because voice is good", "Bilateral palsy missed", "Scope " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Why is the left cord more often paralysed?", "Longer recurrent laryngeal nerve course around the aortic arch.")}
${qa("Intern/MO", "Bilateral paralysis presents with?", "Stridor with relatively good voice.")}
${qa("Registrar", "Name cardiac cause of left RLN palsy.", "Mitral stenosis (also aortic aneurysm).")}
${qa("Specialist", "Spontaneous recovery in bilateral palsy with intact nerves?", "40–86%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Vocal fold paralysis. Born HL. Jul 2025 (updated Nov 2026). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/laryngeal-disorders/vocal-fold-paralysis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Li Y, Garrett G, Zealear D. Current treatment options for bilateral vocal fold paralysis: a state-of-the-art review. Clin Exp Otorhinolaryngol 2017;10(3):203–212. <a href="https://europepmc.org/article/PMC/PMC5545703" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck vocal fold paralysis", "<span class='pass'>Read</span>", "Nov 2026"],
["Li 2017 bilateral review", "<span class='pass'>Read</span>", "Airway surgery"],
["Post-thyroidectomy scope, follow-up interval", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
