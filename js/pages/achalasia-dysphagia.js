/* Dysphagia approach and achalasia — adults. NEW page (batch N-33, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Dysphagia (Feb 2026: oropharyngeal vs oesophageal; causes tables — stroke, Parkinson,
   MS, MND, myasthenia, dermatomyositis, muscular dystrophy; motility (achalasia, Chagas, distal spasm, systemic sclerosis, EoE) vs mechanical (peptic
   stricture, cancer, rings, webs, radiation, extrinsic compression, caustic); red flags — complete obstruction/drooling, weight loss, new focal
   neurological deficit, recurrent aspiration pneumonia; solids only suggests mechanical; nasal regurgitation suggests oropharyngeal; symptom-sign
   table; all patients with dysphagia should have upper endoscopy with oesophageal biopsies (EoE); barium swallow if endoscopy not possible or
   negative; then motility studies; complete obstruction → emergency endoscopy; oropharyngeal → rehabilitation/swallow therapy). Achalasia (Feb 2026:
   mean age > 50; loss of myenteric ganglion cells; Chagas; dysphagia to solids and liquids, slow progression; heartburn up to ~40%; nocturnal
   regurgitation, aspiration, bronchiectasis; chest pain; marked weight loss/rapid onset in older adults → pseudoachalasia (GOJ cancer); PPI
   non-responders evaluated; high-resolution manometry preferred, Chicago types I–III; barium bird's beak; endoscopy; FLIP; pneumatic dilation,
   laparoscopic Heller myotomy with fundoplication, POEM all first-line; POEM superior for type III; POEM 81% vs dilation 40% success at 5 y with more
   reflux; botulinum toxin 70–80% initial response lasting 6 months to > 1 year for non-candidates; nitrates/CCB not shown effective; type II best,
   type III worst prognosis; increased oesophageal SCC risk). NICE NG12 §1.2 (as cited in oesophageal-cancer-adult): dysphagia → suspected cancer
   pathway referral / urgent endoscopy. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "achalasia-dysphagia",
title: "Dysphagia and Achalasia",
subtitle: "Every adult with new difficulty swallowing needs an endoscopy to exclude cancer; slowly progressive dysphagia to both solids and liquids with regurgitation is achalasia",
age: "Adult", specs: ["gi", "medicine", "surg", "ent", "neuro"],
keywords: ["dysphagia", "difficulty swallowing", "achalasia", "oropharyngeal dysphagia", "oesophageal dysphagia", "esophageal dysphagia", "food sticking", "regurgitation", "bird's beak", "manometry", "Heller myotomy", "POEM", "pneumatic dilation", "botulinum toxin", "pseudoachalasia", "eosinophilic oesophagitis", "oesophageal stricture", "globus", "food bolus impaction"],
related: ["oesophageal-cancer-adult", "gerd-adult", "stroke-adult", "stroke-rehab", "parkinsons-adult", "myasthenia-adult", "scleroderma-ctd", "myositis-adult", "pneumonia-adult", "weightloss-adult", "hoarseness-laryngeal", "nutrition-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Where?</h4><p>Trouble starting a swallow, coughing, nasal regurgitation → <b>oropharyngeal</b> (neuro/muscle). Food sticking behind the sternum → <b>oesophageal</b> ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Cannot swallow saliva/drooling, weight loss, new focal weakness, recurrent aspiration pneumonia ${r(1)}.</p></div>
<div><h4>Test</h4><p>Upper endoscopy with biopsies for <b>all</b> new dysphagia; urgent (suspected-cancer pathway) ${r(1)} ${r(3)}.</p></div>
<div><h4>Achalasia</h4><p>Solids <b>and</b> liquids, slowly worse, regurgitation of undigested food at night; manometry; dilation, Heller myotomy or POEM ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Upper GI endoscopy is available at the national and regional referral hospitals; manometry, POEM and Heller myotomy usually need referral abroad ${LB.exp("BHUTAN MANOMETRY/POEM AVAILABILITY")}. Oesophageal and gastric cancers are important in Bhutan — never treat new dysphagia with PPI alone without endoscopy ${P("oesophageal-cancer-adult", "Oesophageal cancer")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Causes"], [
["Oropharyngeal — neurological", "Stroke, Parkinson disease, MS, motor neuron disease, bulbar polio " + r(1)],
["Oropharyngeal — muscular", "Myasthenia gravis, dermatomyositis, muscular dystrophy, cricopharyngeal incoordination " + r(1)],
["Oesophageal — motility", "Achalasia, Chagas disease, distal oesophageal spasm, systemic sclerosis, eosinophilic oesophagitis " + r(1)],
["Oesophageal — mechanical", "Peptic stricture, oesophageal cancer, rings, webs, radiation stricture, caustic injury, extrinsic compression (left atrium, aortic aneurysm, thyroid, thoracic tumour) " + r(1)]
])}
<p>Globus (a lump in the throat without impaired swallowing) is not dysphagia ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology of achalasia", html: `<p>Loss of ganglion cells in the oesophageal myenteric plexus (cause unknown — viral/autoimmune suspected; tumours and Chagas disease can mimic) → aperistalsis and a lower oesophageal sphincter (LES) that does not relax → food retention and progressive dilatation ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Achalasia first-line procedure", "ACG/ASGE: pneumatic dilation, Heller myotomy and POEM all first-line; POEM preferred for type III; POEM more durable but more reflux " + r(2)],
["Barium first or endoscopy first", "Merck dysphagia: endoscopy for all; barium if endoscopy not possible or normal. Achalasia chapter: barium often early when cause unknown " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Pattern", "Suggests"], [
["Solids only, progressive", "Mechanical obstruction; rapidly progressive without neuro signs → cancer " + r(1)],
["Solids and liquids from the start, slow over months–years, nocturnal regurgitation", "Achalasia " + r(2)],
["Intermittent", "Lower oesophageal ring, distal spasm " + r(1)],
["Food bolus impaction", "Eosinophilic oesophagitis " + r(1)],
["Heartburn history", "Peptic stricture " + r(1)],
["Fatigable ptosis/speech", "Myasthenia gravis " + r(1) + " " + P("myasthenia-adult", "Myasthenia")],
["Heliotrope rash, proximal weakness", "Dermatomyositis " + P("myositis-adult", "Myositis")],
["Raynaud, tight finger skin", "Systemic sclerosis " + P("scleroderma-ctd", "Scleroderma")]
])}
<h3>The typical patient</h3>
<p>A 38-year-old teacher has had 2 years of food and water "sticking" low in the chest, regurgitates undigested rice at night and coughs on lying down. PPIs did not help. Endoscopy: dilated oesophagus with food residue, no tumour. → Manometry for achalasia ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis of achalasia", html: `
${tbl(["Condition", "Clue"], [
["Pseudoachalasia (GOJ cancer)", "Older, rapid onset, marked weight loss — CT/EUS with biopsy " + r(2)],
["Peptic stricture in systemic sclerosis", "Raynaud, reflux; manometry can also show aperistalsis " + r(2)],
["GERD", "Heartburn; achalasia should be considered if PPI fails " + r(2) + " " + P("gerd-adult", "GERD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ol>
<li><b>Upper endoscopy with oesophageal biopsies</b> in every patient with dysphagia — excludes cancer, detects eosinophilic oesophagitis ${r(1)}.</li>
<li>Barium swallow (with solid bolus) if endoscopy impossible or normal; achalasia shows dilated oesophagus with a beak-like LES ${r(1)} ${r(2)}.</li>
<li>High-resolution manometry — preferred test for achalasia; types I (classic), II (pan-oesophageal pressurisation), III (spastic) ${r(2)}.</li>
<li>Oropharyngeal dysphagia: neurological work-up, videofluoroscopic/modified barium swallow, swallow assessment ${r(1)} ${LB.exp("VFSS STANDARD")}.</li>
</ol>
` },

{ id: "staging", title: "Dysphagia triage helper", html: `<div class="calc" data-calc="dysphag"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Complete obstruction / bolus impaction:</b> emergency endoscopy (perforation risk) ${r(1)}.</li>
<li><b>Strictures, rings, webs:</b> careful endoscopic dilation ${r(1)}; treat reflux with ${dr("omeprazole")} ${P("gerd-adult", "GERD")}.</li>
<li><b>Oropharyngeal:</b> speech/swallow therapy, posture and diet modification; treat the cause ${r(1)} ${P("stroke-rehab", "Stroke rehabilitation")}.</li>
<li><b>Achalasia</b> (not curative; reduces LES pressure) ${r(2)}:
<ul><li>Pneumatic balloon dilation, laparoscopic Heller myotomy with fundoplication, or POEM — all first-line; POEM best for type III.</li>
<li>Botulinum toxin injection into the LES for poor procedure candidates — 70–80% respond initially, lasting 6 months to over a year.</li>
<li>Nitrates and calcium channel blockers have not been shown effective.</li></ul></li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>${dr("omeprazole")} for reflux/peptic stricture and after POEM/myotomy-related reflux ${r(2)} ${LB.exp("POST-POEM PPI STANDARD")}. Botulinum toxin type A (endoscopic) ${r(2)}. ${dr("nifedipine")} — not shown effective in achalasia ${r(2)}.</p>` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older patient with rapid dysphagia and weight loss:</b> cancer first ${r(1)} ${r(2)}.</li>
<li><b>After stroke:</b> screen swallow before oral intake ${P("stroke-adult", "Stroke")} ${LB.exp("STANDARD")}.</li>
<li><b>Frail elderly:</b> aspiration pneumonia, malnutrition ${r(1)} ${P("pneumonia-adult", "Pneumonia")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Meat bolus stuck, drooling", "Emergency endoscopy; nil by mouth " + r(1)],
["Achalasia patient, recurrent night cough and pneumonia", "Aspiration — expedite definitive LES therapy; sleep propped up " + r(2) + " " + LB.exp("POSITIONING")],
["Elderly, unfit for surgery", "Botulinum toxin injection; repeat as needed " + r(2)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Weight loss, malnutrition, aspiration pneumonia, bronchiectasis, food impaction, perforation ${r(1)} ${r(2)}. Achalasia: type II best, type III worst prognosis; dilated tortuous oesophagus is a poor sign; increased (still low) risk of oesophageal squamous cell carcinoma ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Symptom and weight review after achalasia therapy; reflux after POEM/myotomy; re-treatment if symptoms recur ${r(2)} ${LB.exp("SURVEILLANCE ENDOSCOPY INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Dysphagia", [F.b([["Cannot swallow saliva", F.s("Emergency endoscopy")], ["Nasal regurgitation / cough on swallowing", F.s("Oropharyngeal: neuro exam, swallow study")], ["Food sticks in chest", F.s("Urgent endoscopy + biopsies")]]), F.a, F.d("Endoscopy normal?"), F.a, F.s("Barium swallow → manometry"), F.a, F.e("Achalasia: dilation / Heller / POEM / botulinum")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["PPI trial without endoscopy", "Missed oesophageal cancer", "Endoscopy for all new dysphagia " + r(1)],
["Calling achalasia 'refractory GERD'", "Years of delay", "Manometry if PPI fails " + r(2)],
["Relying on absent gag reflex", "Gag may be absent normally", "Formal swallow assessment " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Dysphagia to solids only, rapidly progressive, weight loss?", "Oesophageal cancer until proven otherwise — urgent endoscopy.")}
${qa("Intern/MO", "Achalasia swallow pattern?", "Solids and liquids, slowly progressive, with regurgitation of undigested food.")}
${qa("Registrar", "Preferred diagnostic test for achalasia?", "High-resolution oesophageal manometry.")}
${qa("Specialist", "Which achalasia subtype does POEM particularly suit?", "Type III (spastic).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Dysphagia. Feb 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/dysphagia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Achalasia. Feb 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/esophageal-and-swallowing-disorders/achalasia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">NICE NG12. Suspected cancer: recognition and referral — oesophageal and stomach cancers. <a href="https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer" target="_blank" rel="noopener">nice.org.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck dysphagia + achalasia", "<span class='pass'>Read</span>", "Feb 2026"], ["Bhutan services", "<span class='unv'>Unverified</span>", "Marked"]], "qc")}` }
]
});
})();
