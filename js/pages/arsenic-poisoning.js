/* Arsenic poisoning (acute and chronic arsenicosis) — NEW (batch N-122, 16 Dec 2026).
   Related: lead-poisoning, poisoning-adult, poisoning-child, skin-cancer, neuropathy-adult, bladder-kidney-cancer, lung-cancer-adult.
   Sources read: WHO fact sheet Arsenic: naturally high in groundwater of several countries (incl. Bangladesh, India, China, Pakistan, Viet Nam,
   Cambodia); inorganic arsenic highly toxic; drinking water, food preparation and irrigated crops greatest threat; industrial uses; tobacco;
   inorganic arsenic a confirmed carcinogen and most significant chemical contaminant of drinking water; organic (seafood) less harmful;
   acute — vomiting, abdominal pain, diarrhoea, then numbness/tingling, cramps, death in extreme cases; chronic — skin first: pigmentation
   changes, skin lesions, palmar/plantar hyperkeratosis after ~5 years, precursor to skin cancer; also bladder and lung cancer (IARC group 1),
   developmental effects, diabetes, pulmonary and cardiovascular disease, adverse pregnancy outcomes, impaired cognition; ~140 million people
   in ≥ 70 countries drink water above the WHO provisional guideline 10 µg/L; no universal case definition; key action = safe water.
   Marked: Mees lines, QT prolongation, urine arsenic testing and speciation, chelation (dimercaprol, DMPS, DMSA), arsenic in traditional
   remedies, Bhutan groundwater situation (local), 50 µg/L national standards in some South Asian countries (expert). */
registerPage({
id: "arsenic-poisoning",
title: "Arsenic poisoning (acute and chronic arsenicosis)",
subtitle: "Arsenic in well water poisons millions in the Bengal basin next door: years of drinking it cause dark-and-light skin spots, thick palms and soles, then skin, bladder and lung cancer. Acute poisoning (pesticides, some traditional remedies, deliberate) causes violent vomiting and diarrhoea, shock, arrhythmia and neuropathy. The cure for chronic disease is safe water.",
age: "All ages", specs: ["medicine", "emerg", "derm", "ph"],
keywords: ["arsenic", "arsenic poisoning", "arsenicosis", "arsenical keratosis", "groundwater arsenic", "tube well arsenic", "Mees lines", "raindrop pigmentation", "dimercaprol arsenic", "heavy metal poisoning", "Bowen disease arsenic"],
related: ["lead-poisoning", "poisoning-adult", "poisoning-child", "skin-cancer", "neuropathy-adult", "bladder-kidney-cancer", "lung-cancer-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Inorganic arsenic is highly toxic and is the most significant chemical contaminant of drinking water worldwide; about 140 million people drink water above the WHO guideline of <b>10 µg/L</b> (WHO).${r(1)} Long-term exposure first shows in the skin — <b>pigmentation changes, skin lesions and hard patches on palms and soles</b> after about 5 years — and causes skin, bladder and lung cancer (WHO).${r(1)} Acute poisoning causes vomiting, abdominal pain, diarrhoea, then numbness, cramps and death in extreme cases (WHO).${r(1)} The key action is a <b>safe water supply</b> (WHO).${r(1)}</p>
<div class="glance">
<div><h4>Source</h4><p>Groundwater.</p></div>
<div><h4>Limit</h4><p>10 µg/L.</p></div>
<div><h4>Chronic sign</h4><p>Spotty skin, hard palms.</p></div>
<div><h4>Cancers</h4><p>Skin, bladder, lung.</p></div>
<div><h4>Acute</h4><p>Vomiting, shock.</p></div>
<div><h4>Fix</h4><p>Safe water.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's mountain water supply is mainly springs and streams, so groundwater arsenic is not a recognised national problem; but people who lived in arsenic-affected areas of West Bengal, Assam or Bangladesh, and households in the southern plains using tube wells, may be exposed ${LB.loc()}. Ask about traditional or imported remedies, which may contain arsenic ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Sources", html: `
${tbl(["Source", "Note (WHO)"], [
["Groundwater/tube wells", "Bangladesh, India, China, Pakistan, Viet Nam, Cambodia and others"],
["Food", "Crops irrigated with contaminated water; rice " + LB.exp()],
["Industry", "Glass, pigments, wood preservatives, pesticides, smelting"],
["Tobacco", "Natural soil arsenic"],
["Remedies", "Some traditional medicines " + LB.exp()],
["Deliberate/accidental ingestion", "Pesticides, rodenticides " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Arsenic binds sulfhydryl groups and substitutes for phosphate, disrupting cellular respiration; it damages capillaries (GI fluid loss, shock), myocardium (QT prolongation, torsades) and nerves (axonal neuropathy) ${LB.exp()}. Chronic exposure causes DNA damage and cancer (WHO: confirmed carcinogen).${r(1)}</p>` },

{ id: "conflicts", title: "Where standards differ", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Water limit", "WHO 10 µg/L (provisional)", "Some national standards 50 µg/L", "Aim for < 10 " + LB.exp()],
["Chelation in chronic arsenicosis", "Used", "Little proven benefit", "Safe water first; chelation mainly acute " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Acute", "Chronic"], [
["Vomiting, abdominal pain, rice-water diarrhoea (WHO)", "Raindrop hyper/hypopigmentation (WHO: pigmentation changes)"],
["Shock, QT prolongation, arrhythmia " + LB.exp(), "Palmar/plantar hyperkeratosis (WHO)"],
["Garlic breath " + LB.exp(), "Bowen disease, skin cancer (WHO)"],
["Delayed sensorimotor neuropathy (numbness, tingling — WHO)", "Peripheral neuropathy, diabetes, vascular disease (WHO)"],
["Mees lines on nails after weeks " + LB.exp(), "Bladder, lung cancer (WHO)"]])}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Cholera/gastroenteritis", "Outbreak, no neuropathy"],
["Guillain–Barré syndrome", "Ascending weakness without GI prodrome"],
["Lead or thallium poisoning", "Anaemia/basophilic stippling; alopecia"],
["Pigmentation disorders, psoriasis, palmar keratoderma", "No exposure"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [
["24-h urine arsenic (± speciation)", "Main test; avoid seafood 2–3 days before " + LB.exp()],
["Blood arsenic", "Only very early acute " + LB.exp()],
["ECG (QTc), electrolytes, renal, LFT", "Acute " + LB.exp()],
["Abdominal X-ray", "Radio-opaque ingested arsenic " + LB.exp()],
["Hair/nail arsenic", "Chronic exposure, contamination risk " + LB.exp()],
["Test the drinking water", "Field kit or laboratory " + LB.exp()]])}` },

{ id: "staging", title: "Arsenic exposure tool", html: `
<p>Enter the water arsenic level and tick features: the tool interprets against the WHO guideline and flags acute danger (WHO; actions expert).</p>
<div class="calc" data-calc="arsenicchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Chronic</b>: stop exposure — arsenic-safe water source (WHO); treat keratoses; skin cancer surveillance; nutrition ${LB.exp()}.</li>
<li><b>Acute</b>: resuscitation, aggressive IV fluids, cardiac monitoring; avoid QT-prolonging drugs; correct K⁺/Mg²⁺ ${LB.exp()}.</li>
<li>Chelation in acute symptomatic poisoning: dimercaprol (BAL) IM or DMPS IV, then oral DMSA — via poison centre ${LB.exp()}.</li>
<li>Activated charcoal binds arsenic poorly; whole-bowel irrigation if radio-opaque material seen ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Dimercaprol (BAL)", "Acute severe", "IM; specialist " + LB.exp()],
["DMPS (unithiol)", "Acute", LB.exp()],
["DMSA (succimer)", "Oral step-down", LB.exp()],
["Avoid", "QT-prolonging drugs", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Adverse pregnancy outcomes (WHO)"],
["Children", "Impaired cognition (WHO); later-life mortality"],
["Smokers", "Additional exposure and cancer risk (WHO)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Migrant worker from Bengal plains with spotty pigmentation and thick soles", "Arsenicosis — urine arsenic, skin cancer check, safe water"],
["Pesticide ingestion: vomiting, shock, long QT", "Resuscitate, chelation via poison centre"],
["Long-term use of a 'tonic' with neuropathy", "Test remedy and urine for heavy metals"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Skin, bladder, lung cancer", "WHO"],
["Cardiovascular disease, diabetes", "WHO"],
["Chronic neuropathy", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Chronic exposure: yearly skin examination; watch for haematuria and respiratory symptoms ${LB.exp()}. Acute: neuropathy may evolve over weeks ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected arsenic", [F.d("Acute GI illness + shock/QT?"), F.a, F.b([["Yes", F.e("Resuscitate, ECG, chelation via poison centre")], ["No", F.e("Chronic — urine arsenic, test water, safe source")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling keratoses 'corns'", "Cancer missed", "Ask water history"],
["Testing urine after seafood", "False positive", "Speciation/avoid seafood"],
["Chelation without stopping exposure", "No benefit", "Safe water first (WHO)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "WHO guideline value for arsenic in water?", "10 µg/L (WHO).")}
${qa("Intern/MO", "Earliest chronic signs?", "Skin pigmentation changes and palmar/plantar hyperkeratosis (WHO).")}
${qa("Specialist", "Cancers linked to arsenic?", "Skin, bladder, lung (WHO).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">World Health Organization. Arsenic — fact sheet. <a href="https://www.who.int/news-room/fact-sheets/detail/arsenic" target="_blank" rel="noopener">who.int</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["WHO arsenic fact sheet", "<span class='pass'>Read directly</span>", "Sources, effects, limit"],
["Acute management/chelation", "<span class='warn'>Expert</span>", "Use poison centre"],
["Calculator", "<span class='pass'>Tested</span>", "arsenicchk"]], "qc")}` }
]
});
