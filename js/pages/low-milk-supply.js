/* Low breast milk supply (perceived and true) — NEW (batch N-350, 22 Dec 2026). Related: breastfeeding, nipple-pain-breastfeeding, mastitis-preg, postnatal-care, ftt-child, thyroid-adult, pcos-adult, ankyloglossia, complementary-feeding, growth-monitoring. Sources (search summaries): ABM Clinical Protocol #9 Use of galactogogues in initiating or augmenting maternal milk production (second revision 2018; Breastfeed Med — evaluate treatable causes and milk transfer first; causes list; weak evidence; galactogogues with frequent effective removal); NHS SPS Using domperidone for low milk supply (up to half worry, ~15% true low supply; domperidone only after assessment and non-medical measures); Australian Breastfeeding Association (domperidone most used; unclear who benefits); SESLHD domperidone procedure; herbal galactagogues poorly regulated. Adequacy signs, practical measures, supplementation triggers, QT caution recalled, marked. Calculator: milkcalc. */
registerPage({
id: "low-milk-supply",
title: "Low breast milk supply (perceived and true)",
subtitle: "Up to half of breastfeeding mothers worry about supply, but true low supply affects about 15% (via search summary). ABM Protocol #9 (2018): Assess milk transfer and the frequency and thoroughness of milk removal first; Look for medical causes: hypothyroidism, retained placenta, PCOS, breast surgery, glandular insufficiency, medicines, pregnancy; Galactagogues (domperidone) only after this assessment and alongside frequent effective removal; the evidence is weak; Recalled: Reliable signs of adequate intake: weight gain, 6+ wet nappies a day after day 5, stools; Fix latch and positioning; feed 8–12 times a day; breast compression; switch sides; express after feeds; Supplement with expressed or donor milk or formula if weight loss is over 10% or there is jaundice; Domperidone carries QT risk; check history;",
age: "Breastfeeding mothers and infants (especially first weeks)", specs: ["obg","neo","paeds"],
keywords: ["low milk supply","insufficient milk","perceived low supply","breastfeeding weight gain","wet nappies","latch positioning","galactagogue","domperidone breastfeeding","ABM protocol 9","expressing breast milk","supplementation infant","relactation"],
related: ["breastfeeding","nipple-pain-breastfeeding","mastitis-preg","postnatal-care","ftt-child","thyroid-adult","pcos-adult","ankyloglossia","complementary-feeding","growth-monitoring"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most mothers who fear they have "not enough milk" have a baby who is growing well — check weight, wet nappies and stools first; if intake is truly low, fix latch and positioning, feed or express 8–12 times a day, look for causes (retained placenta, hypothyroidism, PCOS, breast surgery, medicines), supplement with expressed, donor milk or formula if the baby has lost more than 10% or is jaundiced, and consider domperidone only after this assessment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Perceived</h4><p>~50% worry.</p></div>
<div><h4>True</h4><p>~15%.</p></div>
<div><h4>Check</h4><p>Weight, nappies.</p></div>
<div><h4>Fix</h4><p>Latch, frequency.</p></div>
<div><h4>Causes</h4><p>Thyroid, placenta.</p></div>
<div><h4>Drug</h4><p>Domperidone last.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, early formula top-ups are common when grandmothers or mothers worry about supply; weighing the baby at the BHU is the most reassuring step ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Perceived low supply is a leading reason for stopping breastfeeding (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Supply driven by milk removal (FIL, prolactin); poor transfer reduces production.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of galactagogues.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Poor weight gain, few wet nappies, long or very frequent feeds, unsettled baby.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Normal cluster feeding, infant illness, tongue-tie, poor latch.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Infant weight trend; feed observation; maternal TSH; hCG/retained placenta if indicated.</li></ul>
` },

{ id: "staging", title: "Milk supply tool", html: `
<p>Enter details: the tool helps separate perceived from true low supply.</p>
<div class="calc" data-calc="milkcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Effective milk removal; treat causes; supplement if needed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Domperidone (specialist/lactation advice; QT caution); ${dr("metoclopramide")} short term second-line.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm/NICU mothers: early, frequent pumping.</li><li>Previous breast surgery: monitor closely.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Weight loss > 10% or jaundice", "Supplement now + support"],["Heavy bleeding + low supply", "Retained placenta"],["Cardiac history", "Avoid domperidone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infant dehydration, hypernatraemia, early weaning.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weigh every 2–3 days until gaining.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Worried about supply", [F.s("Weight, nappies, feed observation"), F.a, F.d("True low intake?"), F.b([["No", F.e("Reassure, support")], ["Yes", F.e("Latch, frequency, causes, supplement")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting formula without assessment", "Supply falls", "Check weight"],["Domperidone first", "Unneeded risk", "Fix removal"],["Ignoring tongue-tie", "Poor transfer", "Examine baby"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "True low supply rate?", "~15%.")}
${qa("Intern/MO", "Best adequacy sign?", "Weight gain.")}
${qa("Specialist", "Protocol?", "ABM #9.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABM Protocol 9 galactogogues (via search summary). <a href="https://www.e-lactancia.org/media/papers/Galactogogues-protocol_ABMeng-BFM2018.pdf" target="_blank" rel="noopener">ABM</a></li>
<li id="ref-2">NHS SPS domperidone for low milk supply (via search summary). <a href="https://sps.nhs.uk/articles/using-domperidone-for-low-milk-supply/" target="_blank" rel="noopener">SPS</a></li>
<li id="ref-3">Australian Breastfeeding Association (via search summary). <a href="https://www.breastfeeding.asn.au/node/126" target="_blank" rel="noopener">ABA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Assessment, galactagogues", "<span class='warn'>Search summary</span>", "ABM/SPS"],["Adequacy signs, supplement", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "milkcalc"]], "qc")}
` }
]
});
