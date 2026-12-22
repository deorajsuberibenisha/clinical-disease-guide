/* Hypernatraemic dehydration in breastfed newborns — NEW (batch N-145, 22 Dec 2026). Related: breastfeeding, neojaundice-child, hyponatraemia-child, sodium-adult, aki-child, newborn-examination, neoseizure-child, ge-child. Sources (search summaries): RCH Melbourne Hypernatraemia guideline (correction ≤ 0.5 mmol/L/h, 10–12 mmol/L/day; deficit over 48 h with maintenance; 0.9% saline + 5% glucose; inadequate breast milk supply as cause); systematic review of term neonates (PMC6945909): &gt; 10% weight loss in ~15% of exclusively breastfed infants, about a third hypernatraemic; experts aim 0.5 mEq/L/h over 48 h; no consensus guideline. Worcestershire neonatal pathway (U&amp;E 4-hourly, target 0.5 mmol/L/h; slow fluids if faster); NHS Lothian (≤ 1 mmol/L/h). Neonatal maintenance volumes and weighing schedule recalled, marked. Calculator: hypernat. */
registerPage({
id: "neonatal-hypernatraemic-dehydration",
title: "Hypernatraemic dehydration in breastfed newborns",
subtitle: "A breastfed baby who loses more than 10% of birth weight in the first week may have high sodium from too little milk. Restore circulation if shocked, then correct slowly over 48 hours (sodium falling no faster than about 0.5 mmol/L per hour) to avoid brain swelling and seizures, and fix breastfeeding.",
age: "Newborns (first 2 weeks)", specs: ["neo","paeds","nicu"],
keywords: ["hypernatraemic dehydration","neonatal hypernatraemia","breastfeeding dehydration","excess weight loss newborn","high sodium newborn","neonatal weight loss"],
related:["breastfeeding","neojaundice-child","sodium-adult","aki-child","neoseizure-child","ge-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">More than 10% weight loss affects ~15% of exclusively breastfed babies, and about a third of these are hypernatraemic.${r(2)} Correct over <b>48 h</b>, sodium falling ≤ <b>0.5 mmol/L/h</b>; check U&amp;E 4-hourly.${r(1,3)}</p>
<div class="glance">
<div><h4>&gt; 10%</h4><p>Weight loss.</p></div>
<div><h4>Na &gt; 145</h4><p>Hypernatraemia.</p></div>
<div><h4>Shocked?</h4><p>10 mL/kg bolus.</p></div>
<div><h4>48 h</h4><p>Correct slowly.</p></div>
<div><h4>≤ 0.5/h</h4><p>Sodium fall.</p></div>
<div><h4>Feed</h4><p>Support breastfeeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Early postnatal discharge and home visits make day 3–5 weighing important; health assistants should weigh and refer babies with poor feeding, jaundice or few wet nappies ${LB.loc()}. Blood gas and electrolytes are available at regional and referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<ul><li>Serum sodium &gt; 145 mmol/L with weight loss, typically day 3–10 in a breastfed baby ${LB.exp()}.</li><li>Severe: sodium ≥ 160 mmol/L ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Low milk intake (poor attachment, delayed lactogenesis, maternal factors) causes water loss greater than sodium loss; breast milk sodium is also high when supply is low. Water shifts out of brain cells; rapid correction swells them.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Most use ≤ 0.5 mmol/L/h (10–12 mmol/L/day);${r(1,3)} NHS Lothian allows ≤ 1 mmol/L/h.${r(4)} There is no consensus guideline.${r(2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Weight loss &gt; 10%, few wet nappies, dark urine, urate crystals, delayed meconium/stool change.</li><li>Jaundice, lethargy or irritability, high-pitched cry, doughy skin; signs of dehydration underestimated.</li><li>Fever from dehydration; seizures in severe cases.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Fever, poor tone, unwell", "Sepsis"],["Vomiting, diarrhoea", "Gastroenteritis"],["Polyuria, persistent hypernatraemia", "Diabetes insipidus"],["Formula wrongly made up", "Salt excess"],["Ambiguous genitalia, vomiting, low Na", "CAH (low Na, not high)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum sodium, urea, creatinine, glucose, calcium, bilirubin; blood gas.</li><li>Septic screen if unwell.</li><li>Urine output and specific gravity; weigh naked on same scale.</li><li>Cranial ultrasound if neurological signs or severe hypernatraemia ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Fluid and correction tool", html: `
<p>Enter birth and current weight, sodium and age: the tool gives weight loss, deficit, a 48-hour plan and the slowest safe time to normal sodium (rates per RCH; maintenance volumes recalled).</p>
<div class="calc" data-calc="hypernat"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Shock: 10 mL/kg 0.9% sodium chloride, repeat as needed ${LB.exp()}.</li><li>Mild (well, Na &lt; 150): supervised breastfeeding with expressed milk/formula top-ups, weigh daily ${LB.exp()}.</li><li>Moderate–severe: deficit plus maintenance over 48 h; enteral (NG) feeds if tolerated, otherwise IV 0.9% sodium chloride with glucose.${r(1)}</li><li>U&amp;E every 4 h; if sodium falls faster than 0.5 mmol/L/h, slow the rate or increase fluid sodium.${r(3)}</li><li>Monitor glucose, calcium, bilirubin; treat jaundice.</li><li>Lactation support; express to build supply.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Fluids are the treatment (0.9% sodium chloride with 5–10% glucose). Seizures: treat as neonatal seizures and check sodium fall rate (cerebral oedema). No routine medication.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>First-time mothers, caesarean birth, late preterm babies: higher risk.</li><li>Maternal breast surgery, retained placenta, PCOS: low supply.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 4, 12% weight loss, Na 152, alert, feeding", "NG/cup top-ups, lactation support, U&amp;E 12–24 h"],["Day 6, 18% loss, Na 168, lethargic", "NICU: bolus if shocked, 48 h correction, U&amp;E 4-hourly"],["Na fell 14 mmol/L in 8 h", "Too fast — slow fluids, watch for seizures"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cerebral oedema and seizures (fast correction), intracranial haemorrhage, cerebral venous sinus and renal vein thrombosis, AKI, gangrene, death.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weigh daily until gaining; regain birth weight by about 2 weeks; neurodevelopmental follow-up after severe cases ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breastfed baby, weight loss &gt; 10%", [F.s("Na, glucose, bilirubin, U&amp;E"), F.a, F.d("Shocked or Na ≥ 150?"), F.b([["Yes", F.e("Bolus if shocked → 48 h correction, Na fall ≤ 0.5/h, U&amp;E 4-hourly")], ["No", F.e("Supervised feeding, top-ups, daily weight")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Rapid hypotonic fluids", "Cerebral oedema, seizures", "48 h correction"],["Relying on clinical signs", "Underestimated dehydration", "Weigh, check Na"],["Stopping breastfeeding", "Lost supply", "Top-up and express"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Weight loss threshold to investigate?", "&gt; 10% of birth weight.")}
${qa("Intern/MO", "Target sodium fall rate?", "≤ 0.5 mmol/L per hour (10–12/day).")}
${qa("Specialist", "Main risk of fast correction?", "Cerebral oedema and seizures.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal Children's Hospital Melbourne. Clinical practice guideline: Hypernatraemia (via search summary). <a href="https://www.rch.org.au/clinicalguide/guideline_index/Hypernatraemia/" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-2">Hypernatraemic dehydration in term neonates: systematic review (PMC6945909) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6945909" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Worcestershire Acute Hospitals NHS Trust neonatal hypernatraemic dehydration guideline (via search summary). <a href="https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/3491" target="_blank" rel="noopener">link</a></li>
<li id="ref-4">NHS Lothian neonatal guideline: Hypernatraemic dehydration and large weight loss (via search summary). <a href="https://rightdecisions.scot.nhs.uk/nhs-lothian-neonatal-guidelines/medical-and-nursing-guidelines/fluids-nutrition-gi/hypernatraemic-dehydration-and-large-weight-loss-on-pnw-or-community" target="_blank" rel="noopener">link</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Correction rate", "<span class='warn'>Search summary</span>", "RCH/review"],["Maintenance volumes, severity bands", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypernat"]], "qc")}
` }
]
});
