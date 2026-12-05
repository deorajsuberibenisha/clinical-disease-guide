/* Hoarseness (dysphonia) and laryngeal cancer warning signs — adults (child notes). NEW page (batch N-21, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional — 'Overview of laryngeal disorders' (Jul 2025: dysphonia = change in sound, stability or
   effort of voice; persistent change ≥2 weeks requires visual examination of the vocal folds incl. mobility; do not attribute acute/prominent change in
   older people to ageing; mirror, flexible or rigid laryngoscopy; cites AAO-HNS Hoarseness CPG 2018); 'Laryngitis' (Jul 2025: acute ≤1–3 weeks, viral URI
   commonest, voice overuse, cough illnesses incl. pertussis/diphtheria; chronic >3 weeks: reflux, bulimia, smoke/irritants, allergy; ACE-inhibitor
   angioedema; Reinke oedema in smokers; stridor/dyspnoea rare; laryngoscopy if >2 weeks; viral self-limited); 'Vocal fold polyps, nodules and granulomas'
   (Jul 2025: trauma/irritation; dysphonia, breathy voice; >3 weeks → visualise; biopsy selected; surgery restores voice; avoid cause); 'Vocal fold
   paralysis' (Nov 2026: left twice as often; unilateral commonest; ~1/3 neoplastic, ~1/3 iatrogenic, rest idiopathic/infectious/central; causes: skull
   base tumours, neck trauma, thyroidectomy, thyroid/oesophageal/lung/mediastinal tumours, aortic aneurysm, mitral stenosis, mediastinal TB nodes,
   neurotoxins, diphtheria); 'Laryngeal cancer' (last updated Sept 2024: 90% SCC; smoking (>95% smoke; 15 pack-years → 30-fold), alcohol, male, >60;
   glottic → early hoarseness; supraglottic → dysphagia, airway obstruction, otalgia, neck mass, late hoarseness; subglottic → airway obstruction;
   hoarseness >2–3 weeks → head and neck specialist laryngoscopy; operative endoscopy + biopsy; synchronous second primary up to 10%; CT neck + chest
   imaging, often PET; T1–T2 surgery (laser) or radiotherapy; T3 radiotherapy ± chemo; T4 surgery + RT ± chemo or chemoradiation; voice rehabilitation
   after total laryngectomy).
   NICE NG12 §1.8.1 (read 4 Dec 2026): consider suspected cancer pathway referral for laryngeal cancer in people aged ≥45 with persistent unexplained
   hoarseness or an unexplained neck lump. Bhutan STG 2024: hoarseness listed only as a symptom of lung cancer (grep); no dysphonia section.
   NEML 2025: omeprazole, amoxicillin listed. Voice-rest durations, PPI trial and child causes beyond Merck marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hoarseness-laryngeal",
title: "Hoarseness and Laryngeal Cancer Warning Signs",
subtitle: "Most hoarseness is a cold or voice strain and settles within 2–3 weeks; hoarseness beyond that — especially in a smoker — needs the vocal cords looked at",
age: "Adult", specs: ["ent", "onc", "medicine"],
keywords: ["hoarseness", "hoarse voice", "dysphonia", "voice change", "laryngitis", "laryngeal cancer", "throat cancer", "vocal cord nodules", "singer's nodules", "vocal cord polyp", "vocal cord paralysis", "recurrent laryngeal nerve palsy", "Reinke oedema", "laryngopharyngeal reflux", "laryngoscopy", "laryngectomy", "smoker voice"],
related: ["urti-adult", "gerd-adult", "lung-cancer-adult", "thyroid-adult", "oesophageal-cancer-adult", "lymphnode-adult", "tb-adult", "diphtheria", "pertussis", "cancer-warning-adult", "deep-neck-infection", "allergic-rhinitis"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hoarseness (dysphonia) is a change in the voice's sound, stability or effort. Most is acute viral laryngitis or voice overuse and settles. A voice change lasting 2 weeks or more needs the vocal cords and their movement examined; glottic cancer often shows itself early this way ${r(1)} ${r(2)} ${r(4)}.</p>
<div class="glance">
<div><h4>Common</h4><p>Viral laryngitis, voice strain, reflux, smoking, nodules/polyps ${r(2)} ${r(3)}.</p></div>
<div><h4>Look at cords if</h4><p>Hoarseness ≥2–3 weeks, smoker, neck lump, stridor, dysphagia, ear pain ${r(1)} ${r(4)}.</p></div>
<div><h4>Refer urgently</h4><p>Age ≥45 with persistent unexplained hoarseness or unexplained neck lump (NICE) ${r(5)}.</p></div>
<div><h4>Emergency</h4><p>Stridor or breathing difficulty — airway first ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG 2024 has no dysphonia section; hoarseness appears only as a lung-cancer symptom ${r(6)}. Laryngoscopy is done by ENT at JDWNRH and the regional referral hospitals ${LB.loc()}. Tobacco use (including chewing tobacco) and alcohol are key risks — ask directly ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Causes"], [
["Acute (&lt;3 weeks)", "Viral URTI laryngitis, shouting/singing, cough illnesses (influenza, pertussis, diphtheria) " + r(2)],
["Chronic inflammation", "Smoking (Reinke oedema), reflux, inhaled steroids/irritants, allergy " + r(2)],
["Benign lesions", "Nodules (voice users), polyps, granulomas, papillomas " + r(3)],
["Nerve palsy", "Thyroid surgery, thyroid/lung/oesophageal/mediastinal tumour, aortic aneurysm, mitral stenosis, mediastinal TB nodes, skull-base tumour, diphtheria " + r(7)],
["Cancer", "Laryngeal SCC; hypopharyngeal, thyroid, lung cancer " + r(4) + " " + r(7)],
["Systemic", "Hypothyroidism, neurological (Parkinson, myasthenia) " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Why the voice changes", [F.s("Voice = vibrating vocal folds meeting in the midline"), F.a, F.b([["Mass/swelling", F.s("Nodule, polyp, oedema, tumour → irregular vibration")], ["Nerve palsy", F.s("Fold cannot close → breathy, weak voice, aspiration")]]), F.a, F.e("Glottic tumours cause hoarseness early; supraglottic/subglottic late")])} <p>${r(1)} ${r(4)} ${r(7)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["When to examine the cords", "Merck/AAO-HNS: ≥2 weeks (or sooner if serious cause suspected) " + r(1) + "; Merck cancer chapter: &gt;2–3 weeks " + r(4)],
["Urgent cancer referral", "NICE: age ≥45 with persistent unexplained hoarseness " + r(5)],
["Empirical PPI for hoarseness", "Not before laryngoscopy unless reflux signs " + LB.exp("AAO-HNS DETAIL NOT READ")],
["Antibiotics for laryngitis", "Viral laryngitis is self-limited " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Ask: onset, duration, URTI, voice use, smoking/tobacco, alcohol, reflux, inhalers, neck or chest surgery, weight loss ${r(1)} ${r(2)} ${r(4)}.</li>
<li>Red flags: smoker, hoarseness &gt;2–3 weeks, neck lump, stridor, dysphagia, odynophagia, referred ear pain, haemoptysis, weight loss ${r(4)} ${r(5)}.</li>
<li>Breathy weak voice, aspiration with drinks → vocal fold paralysis ${r(7)}.</li>
<li>Examine neck (nodes, thyroid), chest; laryngoscopy (mirror/flexible) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 62-year-old farmer who has smoked bidis for 40 years has had a rough voice for 6 weeks without a cold; no pain. → Persistent unexplained hoarseness at ≥45 in a heavy smoker: urgent ENT laryngoscopy ± biopsy, chest x-ray; stop smoking ${r(4)} ${r(5)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Viral laryngitis", "Recent cold, &lt;3 weeks, improving " + r(2)],
["Vocal nodules", "Teachers, singers, shouting; bilateral " + r(3)],
["Reflux laryngitis", "Heartburn, throat clearing " + r(2) + " " + P("gerd-adult", "GERD")],
["Vocal cord palsy", "Breathy voice after thyroidectomy or with chest mass " + r(7) + " " + P("thyroid-adult", "Thyroid")],
["Laryngeal/lung cancer", "Smoker, persistent, neck node " + r(4) + " " + P("lung-cancer-adult", "Lung cancer")],
["Diphtheria", "Grey membrane, unvaccinated " + P("diphtheria", "Diphtheria")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Laryngoscopy for hoarseness ≥2–3 weeks or any red flag ${r(1)} ${r(4)}.</li>
<li>Suspicious lesion: operative endoscopy + biopsy, and look for a second primary in the upper aerodigestive tract (up to 10%) ${r(4)}.</li>
<li>Confirmed cancer: contrast CT neck, chest x-ray/CT, often PET ${r(4)}.</li>
<li>Vocal fold paralysis: imaging along the whole nerve course (skull base to chest) ${r(7)}.</li>
<li>TSH if hypothyroid features ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Hoarseness triage", html: `<div class="calc" data-calc="hoarsecheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Acute laryngitis ${r(2)}</h3>
<ul><li>Self-limited: voice rest (avoid shouting and whispering), fluids, steam, stop smoking ${LB.exp("MEASURES NOT LISTED IN SOURCE")}; treat specific infections (e.g. pertussis, diphtheria) per their pages.</li></ul>
<h3>Chronic / benign ${r(2)} ${r(3)}</h3>
<ul>
<li>Remove the cause: smoking, irritants, voice misuse (voice therapy), reflux (${dr("omeprazole")} if reflux features) ${LB.exp("PPI DOSE/DURATION NOT IN SOURCE")}.</li>
<li>Nodules/polyps: voice therapy; judicious surgical removal; biopsy when malignancy possible.</li>
</ul>
<h3>Vocal fold paralysis ${r(7)}</h3><ul><li>Find and treat the cause; surgical medialisation if not recovering.</li></ul>
<h3>Laryngeal cancer ${r(4)}</h3>
<ul>
<li>Early (T1–T2): laser/endoscopic surgery or radiotherapy — both usually preserve voice.</li>
<li>T3: radiotherapy ± chemotherapy. T4: surgery (laryngectomy) + radiotherapy ± chemotherapy, or chemoradiation.</li>
<li>After total laryngectomy: voice rehabilitation; stop smoking and alcohol.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("omeprazole"), "Reflux laryngitis (with reflux features) " + LB.exp("NOT IN SOURCE"), "Listed " + r(8)],
[dr("paracetamol"), "Throat pain", "Listed " + r(8)],
["Antibiotics", "Not for viral laryngitis " + r(2), "—"],
["Inhaled corticosteroids", "Can cause laryngitis — rinse/spacer " + r(2) + " " + LB.exp("RINSE ADVICE NOT IN SOURCE"), "—"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> hoarseness usually nodules (shouting) or croup; stridor or persistent hoarseness from infancy needs ENT (papillomas, laryngomalacia) ${LB.exp("NOT IN SOURCE")} ${P("croup-child", "Croup")}.</li>
<li><b>Older adults:</b> do not blame ageing for an acute or marked voice change ${r(1)}.</li>
<li><b>Professional voice users (teachers, monks chanting, singers):</b> nodules — voice therapy ${r(3)} ${LB.loc()}.</li>
<li><b>After thyroid surgery:</b> recurrent laryngeal nerve injury ${r(7)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Hoarse smoker refuses travel to ENT", "Explain cancer risk; NICE ≥45 rule; arrange teleconsult/referral; chest x-ray locally " + r(5) + " " + LB.loc()],
["Hoarseness + stridor", "Airway emergency — oxygen, sit up, urgent ENT/anaesthesia " + r(2) + " " + P("deep-neck-infection", "Deep neck infection")],
["Breathy voice and haemoptysis in a smoker", "Left cord palsy from lung/mediastinal tumour or TB — chest imaging " + r(7)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Airway obstruction (oedema, tumour, bilateral palsy), aspiration with cord palsy, voice loss; cancer spread to neck nodes, lungs and liver ${r(2)} ${r(4)} ${r(7)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Acute laryngitis: return if not better by 2–3 weeks ${r(1)} ${r(4)}.</li><li>After cancer treatment: regular head-and-neck review, smoking cessation, thyroid function after neck radiotherapy ${LB.exp("NOT IN SOURCE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hoarse voice", [F.d("Stridor / breathing difficulty?"), F.a, F.b([["Yes", F.s("Airway emergency")], ["No", F.s("History: duration, smoking, URTI")]]), F.a, F.d("&gt;2–3 weeks or red flags (smoker, neck lump, dysphagia, ear pain)?"), F.a, F.b([["Yes", F.s("Laryngoscopy; ≥45 → urgent cancer pathway")], ["No", F.s("Voice rest, treat cause, review at 2–3 weeks")]]), F.a, F.e("Lesion → biopsy, staging, treat")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics for months of hoarseness", "Delays cancer diagnosis", "Look at the cords at 2–3 weeks " + r(4)],
["Blaming age", "Misses cancer or palsy", "Examine " + r(1)],
["Only looking at the larynx in cord palsy", "Cause may be in the chest", "Image the whole nerve path " + r(7)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Main risk factor for laryngeal cancer?", "Smoking (with alcohol).")}
${qa("Intern/MO", "When should hoarseness be examined by laryngoscopy?", "If it persists ≥2–3 weeks or there are red flags.")}
${qa("Registrar", "Why is the left vocal fold more often paralysed?", "The left recurrent laryngeal nerve loops under the aortic arch — longer course, more exposure to chest lesions.")}
${qa("Specialist", "Why examine the whole upper aerodigestive tract in laryngeal cancer?", "Synchronous second primaries occur in up to 10%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of laryngeal disorders. Last updated Jul 2025. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/laryngeal-disorders/overview-of-laryngeal-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Laryngitis. Last updated Jul 2025.</li>
<li id="ref-3">Merck Manual Professional. Vocal fold polyps, nodules and granulomas. Last updated Jul 2025.</li>
<li id="ref-4">Merck Manual Professional. Laryngeal cancer. Last updated Sept 2024. <a href="https://www.merckmanuals.com/professional/ear,-nose,-and-throat-disorders/tumors-of-the-head-and-neck/laryngeal-cancer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">NICE NG12. Suspected cancer: recognition and referral, §1.8.1 Laryngeal cancer (2015). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-6">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (lung cancer symptoms).</li>
<li id="ref-7">Merck Manual Professional. Vocal fold paralysis. Last updated Nov 2026.</li>
<li id="ref-8">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck laryngeal chapters (5)", "<span class='pass'>Read</span>", "2024–2026"], ["NICE NG12 §1.8.1", "<span class='pass'>Read</span>", "≥45"], ["AAO-HNS 2018 CPG", "<span class='unv'>Not read</span>", "Cited via Merck"], ["Bhutan STG", "<span class='unv'>No section</span>", "Lung cancer symptom only"], ["Child causes, PPI use", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
