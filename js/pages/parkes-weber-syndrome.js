/* Parkes Weber syndrome — NEW (batch N-443, 22 Dec 2026). Related: klippel-trenaunay-syndrome, vascular-malformations, cloves-syndrome, pik3ca-related-overgrowth, acute-heart-failure, sturge-weber-syndrome, leg-length-discrepancy, lymphoedema, genetic-counselling, infantile-haemangioma. Sources (search summaries): MedlinePlus Genetics Parkes Weber syndrome (RASA1 mutations usually autosomal dominant, most cases sporadic, capillary malformations with multiple micro-arteriovenous fistulas and overgrowth of one limb most commonly a leg, high-output heart failure from the high-flow lesion, bleeding, thrombosis and ulceration); PMC7968948 and Vascular Cell case reports (staged embolisation by femoral approach with detachable micro-coils and Histoacryl glue, four embolisations in the first 16 months, a flow-reduction strategy in another neonate); Tuleja et al. review (boris.unibe.ch 137809). The flow-based distinction from Klippel-Trenaunay syndrome and the harm of low-flow treatments, the need to palpate and auscultate and to echocardiograph, serial cardiac assessment through childhood, the staged embolisation approach and its limits, and brain and spine imaging in RASA1-positive patients recalled, marked. Calculator: pwscalc. */
registerPage({
id: "parkes-weber-syndrome",
title: "Parkes Weber syndrome",
subtitle: "Case reports and reference sources (via search summary): some cases are caused by RASA1 mutations, usually inherited in an autosomal dominant pattern, although most cases occur in people with no family history and are described as sporadic; the syndrome combines capillary malformations with multiple micro-arteriovenous fistulas, which are tiny abnormal connections between arteries and veins, and overgrowth of one limb, most commonly a leg; because a high-flow lesion is present, high-output heart failure may ensue, and related complications include bleeding, thrombosis and ulceration; the reported approach is staged embolisation, with one neonatal case undergoing staged embolisation of arteriovenous fistulas and malformations under general anaesthesia by a femoral artery approach using detachable micro-coils in the first three embolisations to reduce flow in the arterial feeder and Histoacryl glue to close several fistulas, with four consecutive embolisations in the first 16 months, and another neonate treated for high-grade arteriovenous shunting in the arm with a flow-reduction strategy; these are single case reports without outcome data, a standardised cardiac failure protocol or guidance on when to intervene. Recalled: the bedside distinction that matters is flow — Parkes Weber syndrome looks superficially like Klippel-Trenaunay syndrome, with a stained, enlarged limb, but the limb is warm, there is a palpable thrill and an audible bruit over it, and the veins are dilated because of arterial inflow rather than venous obstruction, so pressure stockings and sclerotherapy used for the low-flow condition are wrong and may be harmful; the practical consequence is that every child with a capillary-stained overgrown limb should be palpated and auscultated, and a warm limb with a thrill needs duplex ultrasound and an echocardiogram, because the heart is carrying the shunt silently until it fails; the other consequence is staging — high-output failure, limb length discrepancy, pain and ulceration progress through childhood, so these children need serial echocardiography with cardiac output assessment rather than one reassuring scan; treatment is staged transarterial embolisation of the dominant feeders by an experienced interventional radiologist, accepting that the lesion is diffuse and cannot be cured, combined with heart failure treatment, compression only if tolerated, orthopaedic management of limb length, and amputation reserved for an unsalvageable painful ulcerated limb; capillary malformation-arteriovenous malformation syndrome from RASA1 is the wider family, so the brain and spine should be imaged in RASA1-positive patients because intracranial arteriovenous malformations occur.",
age: "Newborns, children and adults", specs: ["paeds","cardio","surg"],
keywords: ["parkes weber syndrome","rasa1","capillary malformation arteriovenous malformation","warm limb with thrill and bruit","high output cardiac failure child","limb overgrowth fast flow","staged embolisation","not klippel-trenaunay"],
related: ["klippel-trenaunay-syndrome","vascular-malformations","cloves-syndrome","pik3ca-related-overgrowth","acute-heart-failure","sturge-weber-syndrome","leg-length-discrepancy","lymphoedema","genetic-counselling","infantile-haemangioma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a stained, enlarged limb that is WARM with a palpable thrill and an audible bruit has Parkes Weber syndrome, not Klippel-Trenaunay syndrome — the veins are dilated by arterial inflow, so compression and sclerotherapy used for the low-flow condition are wrong; the heart carries the shunt silently until it fails, so duplex and serial echocardiography with cardiac output assessment are essential.${r(1,2)}</p>
<div class="glance">
<div><h4>Limb</h4><p>Warm.</p></div>
<div><h4>Feel</h4><p>Thrill.</p></div>
<div><h4>Listen</h4><p>Bruit.</p></div>
<div><h4>Heart</h4><p>High output.</p></div>
<div><h4>Do not</h4><p>Sclerose it.</p></div>
<div><h4>Treat</h4><p>Staged embolisation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, palpate and auscultate every capillary-stained overgrown limb — a warm limb with a thrill is a fast-flow lesion and needs duplex ultrasound and an echocardiogram, not stockings. Repeat the echocardiogram as the child grows, since high-output failure develops gradually. Refer for staged embolisation rather than attempting sclerotherapy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; mostly sporadic, some from RASA1 (search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Numerous micro-arteriovenous fistulas shunt arterial blood directly into veins, raising limb perfusion and growth while loading the heart with the shunt volume.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to intervene; no protocol exists.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Capillary stain over an enlarged, warm limb with thrill and bruit.</li><li>Limb overgrowth, usually a leg; dilated veins from arterial inflow.</li><li>High-output cardiac failure, pain, bleeding, thrombosis, ulceration.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Klippel-Trenaunay syndrome", "Low flow, cool limb, no thrill or bruit"],["CLOVES syndrome", "Truncal fatty mass present at birth"],["Infantile haemangioma", "Proliferates then involutes; different course"],["Isolated arteriovenous malformation", "No limb overgrowth"],["Lymphoedema", "Non-pitting swelling without stain or bruit"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex ultrasound of the limb to confirm fast flow.</li><li>Echocardiography with cardiac output assessment, repeated serially.</li><li>MR or CT angiography; RASA1 testing, and brain and spine imaging if positive.</li></ul>
` },

{ id: "staging", title: "Parkes Weber tool", html: `
<p>Enter limb measurements and heart rate: the tool grades flow and cardiac load.</p>
<div class="calc" data-calc="pwscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Staged transarterial embolisation of dominant feeders by an experienced interventional radiologist.${r(1,2)}</li><li>Heart failure treatment; compression only if tolerated.</li><li>Orthopaedic management of limb length discrepancy; wound and ulcer care.</li><li>Amputation only for an unsalvageable painful ulcerated limb.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treats the shunt; heart failure medication supports the circulation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates with large shunts: embolisation may be needed in the first months.</li><li>RASA1-positive patients: image brain and spine for arteriovenous malformations.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Treated as Klippel-Trenaunay with stockings", "Reassess flow — compression may be harmful here"],["Normal early echocardiogram", "Repeat serially; failure develops over years"],["Diffuse lesion with no dominant feeder", "Embolisation is palliative; plan multidisciplinary care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>High-output cardiac failure, ulceration, haemorrhage, limb loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly with echocardiography, limb measurement and wound review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Capillary-stained enlarged limb in a child", [F.s("Palpate for thrill and warmth; auscultate; duplex ultrasound"), F.a, F.d("Fast flow confirmed?"), F.b([["Yes", F.e("Parkes Weber syndrome: echocardiography, staged embolisation, no sclerotherapy")], ["No", F.e("Klippel-Trenaunay syndrome or other low-flow malformation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not feeling for a thrill", "Fast flow missed", "Palpate and auscultate every stained limb"],["Sclerosing a fast-flow lesion", "Harm without benefit", "Confirm flow first"],["One reassuring echocardiogram", "Failure develops later", "Repeat serially"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Fast or slow flow?", "Fast flow.")}
${qa("Intern/MO", "Which bedside signs distinguish it?", "Warmth, thrill and bruit over the limb.")}
${qa("Specialist", "Why image brain and spine in RASA1-positive patients?", "Intracranial and spinal arteriovenous malformations occur in the wider RASA1 family.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Parkes Weber syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/parkes-weber-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Giant arteriovenous malformation and fistula in a newborn with Parkes Weber syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7968948/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, lesion description, cardiac risk, staged embolisation technique", "<span class='warn'>Search summary</span>", "MedlinePlus/case reports"],["Flow-based distinction and harm of low-flow treatments, serial cardiac assessment, RASA1 imaging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pwscalc"]], "qc")}
` }
]
});
