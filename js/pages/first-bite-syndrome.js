/* First bite syndrome — NEW (batch N-411, 22 Dec 2026). Related: salivary-gland-disorders, salivary-gland-tumours, frey-syndrome, head-neck-paraganglioma, trigeminal-neuralgia, toothache, anisocoria, neck-lump-adult, oral-cancer, tmj-disorders. Sources (search summaries): J Laryngol Otol 2024 systematic review (botulinum vs watch-and-wait); Gland Surg 2022 systematic review (gs.amegroups 97525/97917 — no controlled studies, 45.5% repeat injection at 3.8 months); PubMed 23890788 (2013 case series, 75 units); Curr Pain Headache Rep 2021 (s11916-021-00950-7 — great auricular neuropathy, Horner); Head Neck (hed.23150). Mechanism, surgical settings, idiopathic tumour warning, timing, food triggers, conservative measures, neuropathic drugs, natural course recalled, marked. Calculator: fbscalc. */
registerPage({
id: "first-bite-syndrome",
title: "First bite syndrome",
subtitle: "Systematic reviews and case series (via search summary): pain in the parotid region with the first bite of a meal, easing with subsequent bites; often concurrent great auricular neuropathy and/or Horner syndrome; 2024 systematic review — repeated intraparotid botulinum toxin gave complete resolution in all 6 studies, watch-and-wait effective in 4 (symptoms eventually resolve; toxin faster); 2022 review — no controlled studies, 45.5% (10/22) needed a second injection at mean 3.8 months; 2013 case series 75 units, 2/3 complete relief 4–6 months. Recalled: mechanism — loss of sympathetic innervation to parotid (injury to cervical sympathetic chain/superior cervical ganglion) with denervation hypersensitivity of myoepithelial cells to parasympathetic stimulation; after parapharyngeal space, deep lobe parotid, submandibular, carotid/neck surgery, skull base; idiopathic cases may indicate parapharyngeal/skull base tumour — image (MRI) if no surgery history; onset days to weeks after surgery; worse with sour/salivagogue foods; management — reassurance, avoid strongly flavoured first bites, start meals with bland food, massage, carbamazepine/gabapentin/amitriptyline, botulinum toxin; tends to improve over months to years.",
age: "Adults after neck/parotid/parapharyngeal surgery", specs: ["ent","surg"],
keywords: ["first bite syndrome","parotid pain first bite","pain when start eating","salivary pain after surgery","post parapharyngeal surgery pain","jaw pain first bite","cervical sympathetic chain injury"],
related: ["salivary-gland-disorders","salivary-gland-tumours","frey-syndrome","head-neck-paraganglioma","trigeminal-neuralgia","toothache","anisocoria","neck-lump-adult","oral-cancer","tmj-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sharp cramping pain in the parotid/angle-of-jaw region with the first bite of each meal, settling with further bites, after parapharyngeal, deep parotid, neck or skull-base surgery is first bite syndrome (from sympathetic denervation of the parotid); if there has been no surgery, image for a parapharyngeal or skull-base tumour; manage with reassurance, starting meals with bland food, neuropathic agents and intraparotid botulinum toxin, as it usually improves with time.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>First bite.</p></div>
<div><h4>Site</h4><p>Parotid.</p></div>
<div><h4>After</h4><p>Neck surgery.</p></div>
<div><h4>No surgery</h4><p>MRI.</p></div>
<div><h4>Treat</h4><p>Botulinum.</p></div>
<div><h4>Course</h4><p>Improves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients after neck or parotid surgery reporting first-bite pain should be reassured and given ${dr("gabapentin")} or ${dr("carbamazepine")} trials; botulinum injection needs ENT referral; idiopathic cases need MRI at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reported in roughly 10–40% after parapharyngeal space surgery (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of sympathetic supply to the parotid with intact parasympathetic input causes exaggerated myoepithelial contraction at the first salivary stimulus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Botulinum vs watchful waiting — no controlled trials.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe brief pain at first bite, eases with chewing.</li><li>Worse with sour/strong-flavoured food.</li><li>Horner syndrome, great auricular numbness may coexist.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sialolithiasis", "Swelling with meals, stone on imaging"],["Frey syndrome", "Gustatory sweating/flushing"],["Glossopharyngeal neuralgia", "Throat/ear pain with swallowing"],["TMJ disorder", "Pain with chewing throughout, clicking"],["Parapharyngeal tumour", "No surgery history, mass on MRI"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis after surgery.</li><li>MRI skull base/parapharyngeal space if idiopathic.</li></ul>
` },

{ id: "staging", title: "First bite tool", html: `
<p>Tick findings: the tool suggests diagnosis and management.</p>
<div class="calc" data-calc="fbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance; start meals with bland food, small bites, massage.${r(1,2)}</li><li>${dr("carbamazepine")}, ${dr("gabapentin")} or ${dr("amitriptyline")}.</li><li>Intraparotid botulinum toxin (repeat ~3–6 months if needed).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Neuropathic drugs: sedation, dizziness; carbamazepine — sodium/blood count checks.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients after skull base tumour surgery: counsel preoperatively.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First-bite pain without surgery", "MRI for tumour"],["Pain returns after toxin", "Repeat injection"],["Weight loss from fear of eating", "Dietitian, active treatment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Reduced oral intake, weight loss, distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review every 3–6 months until improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Parotid pain on first bite", [F.s("Surgery history?"), F.a, F.d("Recent neck/parotid surgery?"), F.b([["Yes", F.e("FBS: reassure, drugs, botulinum")], ["No", F.e("MRI parapharyngeal/skull base")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing tumour in idiopathic case", "Delayed cancer diagnosis", "MRI"],["Labelled TMJ pain", "Wrong treatment", "Ask about first bite"],["No preoperative counselling", "Distress", "Warn patients"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When is pain worst?", "First bite of a meal.")}
${qa("Intern/MO", "Typical cause?", "Parapharyngeal/deep parotid surgery.")}
${qa("Specialist", "Injection treatment?", "Intraparotid botulinum toxin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Botulinum toxin A for first bite syndrome — systematic review (via search summary). <a href="https://gs.amegroups.org/article/view/97525/html" target="_blank" rel="noopener">Gland Surg</a></li>
<li id="ref-2">First bite syndrome case series (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23890788/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptom, associations, botulinum, natural course", "<span class='warn'>Search summary</span>", "Systematic reviews"],["Mechanism, surgical settings, idiopathic warning", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fbscalc"]], "qc")}
` }
]
});
