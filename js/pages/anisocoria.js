/* Anisocoria (unequal pupils) and Horner syndrome — NEW (batch N-128, 16 Dec 2026).
   Related: eye-pain-approach, cervical-artery-dissection, lung-cancer-adult, headinjury-adult, stroke-adult, datura-poisoning, syphilis.
   Sources read: Merck Manual Professional, Overview of neuro-ophthalmologic and cranial nerve disorders (pupil examination; afferent defect;
   table of pupillary abnormalities — physiologic 1–2 mm asymmetry; Argyll Robertson/neurosyphilis; bilateral miosis — opioids, miotic drops,
   pontine haemorrhage, organophosphates; dilated with impaired response — mydriatic drops, herniation, hypoxic encephalopathy; unilateral efferent
   defect — third nerve palsy, often compressive (PCom aneurysm, herniation), iris trauma, drops; tonic Adie pupil; pilocarpine test for drops)
   and Horner syndrome (ptosis, miosis, anhidrosis; central and peripheral causes incl. Pancoast, carotid dissection, aortic aneurysm; cocaine or
   apraclonidine test; MRI/CT). Marked: dim/bright light rule, urgency (expert). No image used. */
registerPage({
id: "anisocoria",
title: "Unequal pupils (anisocoria)",
subtitle: "A small difference between pupils is normal in many people. It matters when a large pupil comes with a droopy lid and double vision (third nerve palsy, possibly an aneurysm), with drowsiness after a head injury (brain herniation), or when a small pupil comes with ptosis and neck pain (Horner syndrome from carotid dissection).",
age: "All ages", specs: ["neuro", "eye"],
keywords: ["anisocoria", "unequal pupils", "Horner syndrome", "third nerve palsy", "dilated pupil", "Adie pupil", "fixed dilated pupil", "pupil asymmetry"],
related: ["eye-pain-approach", "cervical-artery-dissection", "lung-cancer-adult", "headinjury-adult", "stroke-adult", "datura-poisoning"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Asymmetry of 1–2 mm with normal light responses and no symptoms is <b>physiological</b> (Merck).${r(1)} Dilated pupil with ptosis/ophthalmoplegia → compressive third nerve palsy; with coma → herniation; small pupil with ptosis → <b>Horner syndrome</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>≤ 1–2 mm</h4><p>Often normal.</p></div>
<div><h4>Big + ptosis</h4><p>Aneurysm?</p></div>
<div><h4>Big + coma</h4><p>Herniation.</p></div>
<div><h4>Small + ptosis</h4><p>Horner.</p></div>
<div><h4>Painful Horner</h4><p>Dissection.</p></div>
<div><h4>Drops</h4><p>Pilocarpine test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT angiography is available at JDWNRH and some regional hospitals; MRI at JDWNRH ${LB.loc()}. Datura contact and ipratropium nebulisers commonly dilate one pupil ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Patterns (Merck)", html: `${tbl(["Finding", "Cause"], [["1–2 mm, normal reactions", "Physiological"],["Large, poor reaction, ptosis, eye down/out", "Third nerve palsy"],["Large, poor reaction, no other signs", "Drops, Adie, trauma"],["Small, ptosis, anhidrosis", "Horner"],["Small, irregular, light-near dissociation", "Argyll Robertson (syphilis)"]])}` },

{ id: "patho", title: "Pathways", html: `<p>Parasympathetic (third nerve) constricts; sympathetic (three-neuron chain via carotid) dilates (Merck).</p>` },

{ id: "conflicts", title: "Note", html: `<p>Pharmacological tests (pilocarpine, apraclonidine) may be unavailable — imaging decisions rest on clinical signs ${LB.exp()}.</p>` },

{ id: "presentation", title: "Examination", html: `<ul><li>Pupils in bright and dim light, light and near reaction, swinging light test, lids, eye movements (Merck).</li></ul>` },

{ id: "ddx", title: "Horner causes (Merck)", html: `${tbl(["Level", "Causes"], [["Central", "Brainstem stroke, syrinx, tumours"],["Peripheral", "Pancoast tumour, neck nodes, trauma, carotid dissection, aortic aneurysm"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [["CT head", "Coma/trauma"],["CTA/MRA", "Third nerve palsy, painful Horner"],["Chest imaging", "Horner, smoker"],["Syphilis serology", "Argyll Robertson"]])}<p>${LB.exp()}</p>` },

{ id: "staging", title: "Anisocoria tool", html: `
<p>Choose which pupil is abnormal and tick findings: the tool gives the likely cause and urgency (Merck).</p>
<div class="calc" data-calc="anisowork"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Treat cause; urgent neurosurgery for aneurysm/herniation ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs that change pupils", html: `${tbl(["Drug", "Effect"], [[dr("pilocarpine"), "Constricts (and diagnostic)"],[dr("atropine"), "Dilates"],[dr("ipratropium"), "Dilates if sprayed in eye"],["Opioids", "Small (bilateral)"]])}` },

{ id: "populations", title: "Children", html: `<p>Congenital Horner — iris heterochromia; neuroblastoma in acquired cases ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Headache, ptosis, dilated pupil", "CTA — aneurysm"],["Neck pain after yoga, small pupil, ptosis", "Dissection"],["Nurse with dilated pupil after nebuliser", "Ipratropium"]])}` },

{ id: "complications", title: "If missed", html: `<p>Aneurysm rupture, stroke ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Physiological anisocoria needs no follow-up ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Unequal pupils", [F.s("Consciousness? Ptosis? Eye movements?"), F.a, F.b([["Large abnormal", F.e("Third nerve / drops / Adie")], ["Small abnormal", F.e("Horner")], ["≤ 1–2 mm, normal", F.e("Physiological")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing ptosis", "Missed Horner", "Look at lids"],["Assuming drops", "Missed aneurysm", "Check movements"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Horner triad?", "Ptosis, miosis, anhidrosis (Merck).")}
${qa("Intern/MO", "Dilated pupil + ptosis + ophthalmoplegia?", "Compressive third nerve palsy (Merck).")}
${qa("Specialist", "Pilocarpine fails to constrict?", "Pharmacological mydriasis (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Overview of neuro-ophthalmologic and cranial nerve disorders; Horner syndrome. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/neuro-ophthalmologic-and-cranial-nerve-disorders/overview-of-neuro-ophthalmologic-and-cranial-nerve-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Patterns"],["Light rule, urgency", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "anisowork"]], "qc")}` }
]
});
