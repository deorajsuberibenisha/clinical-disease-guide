/* Cystic adventitial disease of the popliteal artery — NEW (batch N-426, 22 Dec 2026). Related: popliteal-artery-entrapment, pad-adult, thromboangiitis-obliterans, vte-adult, acute-limb-ischaemia, adnexal-mass-ultrasound, tobacco-dependence, knee-pain-adult, lipoma-arborescens, foot-pain-approach. Sources (search summaries): PMC5566729 (case series and review, Ann Transl Med); van Rutte et al. 2011 review (PubMed/katalog cmedm 21652669 — young healthy men, exarterectomy vs interposition graft, tailored treatment); PMC4539061 and PMC12150494 (MRI hourglass deformity, athlete case); 25-year review with 123 cases, 3 endovascular (PMC7969084); Maastricht CRIS publication; PMC pmid/35330899 (spontaneous resolution, recurrence); Springer chapter. Mucin pathology, Ishikawa sign, exercise ABI, duplex and angiographic appearances, differential, joint-stalk theory, aspiration recurrence recalled, marked. Calculator: cadiscalc. */
registerPage({
id: "cystic-adventitial-disease",
title: "Cystic adventitial disease of the popliteal artery",
subtitle: "Reviews and series (via search summary): MRI generally regarded as the best imaging test and classically shows an \"hourglass\" deformity of the popliteal artery; mainly affects young, otherwise healthy men and most often involves the popliteal artery; surgery is the primary treatment — removing the cyst and affected wall (exarterectomy) or replacing the segment with a venous or synthetic interposition graft, with authors arguing for patient-tailored treatment rather than default primary bypass; options range from draining the cyst to arterial reconstruction; a review of 25 years identified 123 cases, most treated by traditional open repair and only three endovascular; spontaneous resolution has been reported, supporting observation in selected patients; recurrence is rare but described; no head-to-head comparison of excision versus bypass. Recalled: mucin-filled cysts in the adventitia compress the lumen; presents with sudden-onset, rapidly progressive calf claudication in a young person with no atherosclerotic risk factors, often with preserved pulses at rest that disappear on knee flexion (Ishikawa sign); ankle-brachial index normal at rest but falls after exercise; duplex ultrasound shows anechoic/hypoechoic cystic masses in the wall with luminal narrowing; angiography — smooth \"scimitar\" or hourglass stenosis without atheroma; differential — popliteal artery entrapment syndrome (young athlete, positional occlusion, muscle anomaly), premature atherosclerosis, popliteal aneurysm with thrombus, thromboangiitis obliterans, Baker cyst, deep vein thrombosis; theories of origin — developmental inclusion of joint mucin-secreting cells, repetitive trauma, ganglion connected to the knee joint by a stalk (which must be divided to avoid recurrence); percutaneous aspiration under imaging gives short-term relief but high recurrence; prognosis good after complete excision.",
age: "Young and middle-aged adults (mostly men)", specs: ["surg","cardio","ortho"],
keywords: ["cystic adventitial disease","adventitial cystic disease popliteal","young claudication no risk factors","hourglass popliteal stenosis","calf claudication young man","mucin cyst artery wall","scimitar sign angiography","popliteal cyst artery"],
related: ["popliteal-artery-entrapment","pad-adult","thromboangiitis-obliterans","vte-adult","acute-limb-ischaemia","adnexal-mass-ultrasound","tobacco-dependence","knee-pain-adult","lipoma-arborescens","foot-pain-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person with no vascular risk factors who develops calf claudication over weeks, with normal pulses at rest that vanish on knee flexion and an ankle-brachial index that falls only after exercise, may have cystic adventitial disease — mucin-filled cysts in the popliteal artery wall producing an hourglass stenosis on MRI or angiography; duplex shows cysts in the wall, and treatment is surgical removal of the cyst and affected adventitia (dividing any stalk to the knee joint) or an interposition graft, since aspiration alone usually recurs.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Young, fit.</p></div>
<div><h4>Artery</h4><p>Popliteal.</p></div>
<div><h4>Sign</h4><p>Hourglass.</p></div>
<div><h4>Pulses</h4><p>Go on flexion.</p></div>
<div><h4>Fix</h4><p>Excision.</p></div>
<div><h4>Avoid</h4><p>Aspiration alone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, claudication in a young non-smoker should not be dismissed as musculoskeletal: check pulses before and after exercise and in knee flexion, arrange duplex ultrasound, and refer to vascular surgery (referral outside Bhutan may be needed) rather than starting long-term analgesia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; about 123 cases in 25 years of literature ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucin-secreting cells — possibly of joint origin, reaching the vessel along a stalk — form cysts within the adventitia that expand and compress the lumen without atheroma.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Excision versus bypass; whether to observe.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Subacute, rapidly progressive calf claudication.</li><li>Pulses present at rest, absent on knee flexion.</li><li>No atherosclerotic risk factors; rarely acute ischaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Popliteal entrapment", "Athlete, occlusion on plantarflexion, muscle anomaly on MRI"],["Premature atherosclerosis", "Risk factors, diffuse disease"],["Popliteal aneurysm", "Pulsatile mass, thrombus"],["Thromboangiitis obliterans", "Heavy smoker, distal vessels"],["Baker cyst/DVT", "Swelling, ultrasound"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Resting and post-exercise ankle-brachial index.</li><li>Duplex ultrasound (cysts in wall); MRI/MR angiography.</li><li>CT angiography if MRI unavailable.</li></ul>
` },

{ id: "staging", title: "Cystic adventitial disease tool", html: `
<p>Enter ankle-brachial index before and after exercise: the tool interprets the pattern.</p>
<div class="calc" data-calc="cadiscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical cyst excision with adventitia, dividing any joint stalk.${r(1,2)}</li><li>Occluded or damaged segment: interposition vein/synthetic graft.</li><li>Image-guided aspiration only as a temporary measure.</li><li>Selected mild cases: observation (spontaneous resolution reported).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antiplatelet therapy is not a substitute for surgery.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: distinguish from entrapment syndrome before surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute limb ischaemia", "Urgent vascular surgery"],["Recurrence after aspiration", "Definitive excision with stalk ligation"],["Uncertain entrapment vs cyst", "MRI with stress positions"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arterial occlusion, limb ischaemia, graft problems, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Duplex at 6 and 12 months, then as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person with calf claudication", [F.s("ABI before/after exercise; duplex"), F.a, F.d("Cysts in artery wall / hourglass stenosis?"), F.b([["Yes", F.e("Cystic adventitial disease: surgical excision")], ["No", F.e("Consider entrapment, atherosclerosis, other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal resting ABI reassurance", "Diagnosis missed", "Exercise testing"],["Aspiration as definitive care", "Recurs", "Excision with stalk ligation"],["Assuming atherosclerosis", "Wrong treatment", "Consider age and risk profile"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which artery?", "The popliteal artery.")}
${qa("Intern/MO", "Classic imaging sign?", "Hourglass/scimitar stenosis.")}
${qa("Specialist", "Why does it recur after aspiration?", "The cyst and its joint stalk remain.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cystic adventitial disease: case series and review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5566729" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cystic adventitial disease of the popliteal artery: is there a consensus in management? (via search summary). <a href="https://katalog.lib.cas.cz/KNAV/EdsRecord/cmedm,21652669" target="_blank" rel="noopener">Record</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI sign, demographics, surgical options, case count", "<span class='warn'>Search summary</span>", "Reviews/series"],["Examination signs, duplex, differential, stalk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cadiscalc"]], "qc")}
` }
]
});
