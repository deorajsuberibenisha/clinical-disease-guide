/* Hyperhidrosis (excessive sweating) — primary focal and secondary generalised. NEW page (batch N-28, 5 Dec 2026, scheduled run).
   Sources read directly 5 Dec 2026: Merck Manual Professional 'Hyperhidrosis' (last updated Jun 2026: focal (axillae, palms, soles, face) vs
   generalised; primary vs secondary; generalised causes — lymphoma/leukaemia (night sweats), adrenal tumours, TB, endocarditis, systemic fungal
   infection, hyperthyroidism, hypoglycaemia, GnRH agonists, carcinoid, pregnancy, menopause, anxiety, fever; drugs — antidepressants, aspirin, NSAIDs,
   hypoglycaemic agents, caffeine, theophylline, opioid withdrawal; gustatory sweating, Frey syndrome; Walling criteria for primary: ≥6 months focal
   visible sweating + ≥4 of: eccrine-predominant sites, bilateral/symmetric, no night sweats, ≥weekly episodes, onset ≤25 y, family history,
   impairs daily activities (PPV 99%, NPV 85%); asymmetric sweating suggests neurological cause; starch–iodine test; tests guided by symptoms (FBC,
   glucose, TSH); ladder — aluminium chloride hexahydrate 6–20% in alcohol nightly, wash off morning, several times/week then 1–2×/week, not on
   broken/wet/shaved skin; topical anticholinergics (glycopyrronium wipes ≥9 y); botulinum toxin A (~5 months); tap-water iontophoresis (palms/soles);
   oral glycopyrrolate/oxybutynin (anticholinergic effects; dementia risk in older adults; avoid in glaucoma etc.); clonidine; energy devices;
   sympathectomy → compensatory sweating).
   Primary hyperhidrosis review, Acta Derm Venereol 2026 (PMC13579654) read: aluminium chloride effective first-line topical (irritation common, less
   effective than anticholinergics but safer systemically); topical glycopyrronium/oxybutynin/sofpironium effective; HDSS used for outcomes (≥2-point
   improvement = response); endoscopic thoracic sympathectomy — pneumothorax, bleeding, Horner syndrome, common compensatory sweating; only for severe
   refractory cases. HDSS wording below from common use — marked.
   Bhutan STG/NEML: no hyperhidrosis entry; aluminium chloride not found in NEML; oxybutynin 2.5 mg on NEML. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hyperhidrosis",
title: "Hyperhidrosis (Excessive Sweating)",
subtitle: "Symmetric sweating of palms, soles, armpits or face that began young, never at night, is primary and treatable with aluminium chloride first; generalised or night sweating needs a search for infection (TB), cancer, thyroid or drug causes",
age: "Adolescents and adults", specs: ["derm", "medicine", "endo"],
keywords: ["hyperhidrosis", "excessive sweating", "sweaty palms", "palmar hyperhidrosis", "axillary hyperhidrosis", "night sweats", "aluminium chloride", "antiperspirant", "iontophoresis", "botulinum toxin sweating", "glycopyrrolate", "oxybutynin sweating", "sympathectomy", "Frey syndrome", "gustatory sweating", "HDSS"],
related: ["thyroid-adult", "tb-adult", "leukaemia-lymphoma", "menopause-adult", "anxiety-adult", "hypo-adult", "endocarditis-adult", "fungal-skin", "obesity-adult", "weightloss-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sweating beyond what heat or exercise needs — often embarrassing and disabling (wet handshakes, smudged exam papers, soaked clothes) ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Primary</h4><p>Focal, symmetric, onset ≤25 y, no night sweats, family history ${r(1)}.</p></div>
<div><h4>Secondary</h4><p>Generalised or nocturnal → TB, lymphoma, hyperthyroidism, hypoglycaemia, menopause, drugs ${r(1)}.</p></div>
<div><h4>First line</h4><p>Aluminium chloride 6–20% at night ${r(1)} ${r(2)}.</p></div>
<div><h4>Next</h4><p>Iontophoresis (hands/feet), botulinum toxin, oral anticholinergic; surgery last ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG/NEML entry; aluminium chloride was not found on the NEML ${LB.exp("NEML")} — it is sold over the counter as strong antiperspirant in some pharmacies ${LB.loc()}. Oxybutynin 2.5 mg is on the NEML ${r(3)}. In a patient with night sweats, think <b>TB first</b> ${P("tb-adult", "TB")}.</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features " + r(1)], [
["Primary focal", "Palms, soles, armpits, face; symmetric; starts in childhood/adolescence; emotional triggers"],
["Secondary generalised", "Whole body; often at night; due to illness or drugs"],
["Gustatory", "Face/lips with eating; Frey syndrome after parotid injury; diabetic neuropathy"],
["Compensatory", "Trunk/legs after sympathectomy"],
["Asymmetric/focal neurological", "Stroke, spinal or nerve lesions — investigate"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Overactive sympathetic cholinergic drive to normal eccrine sweat glands; eccrine gland changes are probably secondary ${r(2)}. Emotional stress increases sympathetic outflow to palms, soles, armpits and forehead ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Order after topical failure", "Merck: botulinum toxin or iontophoresis before oral drugs " + r(1) + "; review: individualised ladder " + r(2)],
["Oral oxybutynin", "Effective, but cognitive impairment/dementia risk in older adults " + r(1)],
["Sympathectomy", "Last resort; compensatory sweating common " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Sites, onset age, symmetry, night sweats, triggers, family history, impact on work/school ${r(1)}.</li>
<li>Red flags: fever, weight loss, night sweats, lymph nodes, palpitations/tremor, hypoglycaemia symptoms ${r(1)}.</li>
<li>Drugs: antidepressants, aspirin/NSAIDs, hypoglycaemics, caffeine, theophylline, opioid withdrawal ${r(1)}.</li>
<li>Exam: maceration/fissures of palms/soles; thyroid, nodes, spleen ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 17-year-old student's palms drip onto exam papers; started at 12, symmetric, never at night, mother similar; HDSS 3. → Primary palmar hyperhidrosis: aluminium chloride at night, then tap-water iontophoresis if needed ${r(1)}.</p>
` },

{ id: "ddx", title: "Secondary causes", html: `
${tbl(["Cause", "Clue " + r(1)], [
["Tuberculosis, endocarditis, fungal infection", "Fever, night sweats, weight loss " + P("tb-adult", "TB")],
["Lymphoma, leukaemia", "Night sweats, nodes, spleen " + P("leukaemia-lymphoma", "Lymphoma")],
["Hyperthyroidism", "Tremor, weight loss, tachycardia " + P("thyroid-adult", "Thyroid")],
["Hypoglycaemia", "Diabetes on insulin/sulfonylurea " + P("hypo-adult", "Hypoglycaemia")],
["Menopause, pregnancy", "Hot flushes " + P("menopause-adult", "Menopause")],
["Anxiety", "Situational " + P("anxiety-adult", "Anxiety")],
["Phaeochromocytoma/carcinoid", "Episodic, flushing, hypertension"]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Primary focal with typical history: no tests needed ${r(1)}.</li>
<li>Generalised/nocturnal: FBC, glucose, TSH; others guided by symptoms (chest X-ray/sputum for TB, HIV) ${r(1)} ${LB.exp("TB/HIV TESTS")}.</li>
<li>Starch–iodine test to map sweating before botulinum toxin or surgery ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Primary or secondary? (Walling criteria + severity)", html: `<div class="calc" data-calc="sweatcheck"></div>` },

{ id: "manage", title: "Management ladder", html: `
<ol>
<li><b>Aluminium chloride hexahydrate</b> 6–20% (in alcohol) to dry skin at night, wash off in the morning; nightly until controlled, then once or twice weekly; not on broken, wet or freshly shaved skin; irritation common ${r(1)} ${r(2)}.</li>
<li><b>Topical anticholinergic</b> (glycopyrronium wipes, ≥9 y; oxybutynin gel) for armpits ${r(1)} ${r(2)}.</li>
<li><b>Tap-water iontophoresis</b> for palms and soles ${r(1)}.</li>
<li><b>Botulinum toxin A</b> injections (armpits, palms, forehead) — lasts about 5 months; pain, temporary weakness ${r(1)}.</li>
<li><b>Oral anticholinergic</b> (glycopyrrolate, Oxybutynin) or clonidine — dry mouth, blurred vision, urinary retention; avoid in glaucoma, myasthenia; caution in older adults ${r(1)}.</li>
<li><b>Energy-based devices</b>; <b>endoscopic thoracic sympathectomy</b> only for severe refractory palmar disease — pneumothorax, Horner syndrome, compensatory sweating ${r(1)} ${r(2)}.</li>
</ol>
<p>Secondary: treat the cause; stop/replace culprit drug ${r(1)}.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Cautions"], [
["Aluminium chloride 6–20%", "First line " + r(1) + " " + r(2), "Irritant dermatitis"],
["Glycopyrronium 2.4% wipes", "Axillary, ≥9 y " + r(1), "Anticholinergic effects"],
["Oxybutynin" + " oral", "Generalised/multifocal " + r(1), "Dementia risk in older adults; dose " + LB.exp("NOT IN SOURCE")],
["Clonidine", "Sympathetic reduction " + r(1), "Hypotension; dose " + LB.exp("NOT IN SOURCE")],
["Botulinum toxin A", "Specialist injection " + r(1), "Repeat 2–3 times/year"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Adolescents:</b> peak onset; school/exam impact; topical first ${r(1)} ${P("adolescent-health", "Adolescent health")}.</li>
<li><b>Older adults:</b> new sweating is usually secondary; avoid oral anticholinergics ${r(1)}.</li>
<li><b>Diabetes:</b> gustatory sweating from neuropathy; hypoglycaemia ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["New drenching night sweats, cough, weight loss", "TB work-up (sputum, chest X-ray, HIV) " + r(1) + " " + P("tb-adult", "TB")],
["Sweating on one side of the face when eating after parotid surgery", "Frey syndrome — topical anticholinergic or botulinum toxin " + r(1)],
["Student failing exams because hands drip", "Aluminium chloride nightly; iontophoresis; counselling " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Maceration and fissuring of palms/soles, skin infection, social withdrawal, anxiety and depression ${r(1)} ${r(2)}; treatment effects: dermatitis, anticholinergic toxicity, compensatory sweating after surgery ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review after 4–6 weeks of topical treatment; use HDSS to judge response (≥2-point improvement) ${r(2)} ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Excess sweating", [F.d("Generalised, nocturnal or asymmetric?"), F.a, F.b([["Yes", F.e("Search for cause: TB, lymphoma, thyroid, glucose, drugs, neuro")], ["No", F.s("Primary focal (Walling ≥4)")]]), F.a, F.s("Aluminium chloride nightly"), F.a, F.e("→ iontophoresis / botulinum / oral anticholinergic → surgery last")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling night sweats 'hyperhidrosis'", "Misses TB/lymphoma", "Primary hyperhidrosis spares sleep " + r(1)],
["Applying aluminium chloride in the morning to sweaty skin", "Fails, irritates", "Dry skin at night " + r(1)],
["Sympathectomy early", "Irreversible compensatory sweating", "Last resort " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "First-line treatment of primary focal hyperhidrosis?", "Aluminium chloride hexahydrate solution applied at night.")}
${qa("Intern/MO", "Feature that argues against primary hyperhidrosis?", "Night sweats (also generalised or asymmetric sweating, onset after 25).")}
${qa("Registrar", "Main drawback of thoracic sympathectomy?", "Compensatory sweating (also pneumothorax, Horner syndrome).")}
${qa("Specialist", "How long does botulinum toxin control axillary sweating?", "About 5 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hyperhidrosis. Last updated Jun 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/sweating-disorders/hyperhidrosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Primary hyperhidrosis: a review of epidemiology, pathophysiology and management. Acta Derm Venereol. 2026;106:adv-2026-0770. doi:<a href="https://doi.org/10.2340/actadv.v106.adv-2026-0770" target="_blank" rel="noopener">10.2340/actadv.v106.adv-2026-0770</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck hyperhidrosis", "<span class='pass'>Read</span>", "Jun 2026"], ["Acta Derm Venereol 2026 review", "<span class='pass'>Read</span>", "PMC13579654"], ["HDSS wording", "<span class='unv'>Common use</span>", "Scale named in review; descriptors not quoted"], ["Oral drug doses", "<span class='unv'>Not in sources</span>", "Use formulary"], ["Bhutan STG/NEML", "<span class='unv'>No entry</span>", "Marked"]], "qc")}` }
]
});
})();
