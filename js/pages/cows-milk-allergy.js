/* Cow's milk protein allergy in infants and children — NEW disease (batch N-99, 14 Dec 2026).
   Related: anaphylaxis-child, eczema, infant-colic, ge-child, ftt-child, breastfeeding, eosinophilic-oesophagitis, urticaria, coeliac-malabsorption, rickets-child.
   Sources read: Bhutan STG 2024 — no food-allergy section (one "Allergy" heading only). NEML 2025 — no specialised infant formulas
   listed (grep "formula": none relevant) → LB.loc. Saxena S, Tam JS. Separating the curds from the whey: multiple facets of milk allergy.
   J Food Allergy 2026 (PMC13795150), read via Europe PMC: prevalence 0.5–3%; IgE, non-IgE (FPIES 1–4 h vomiting, FPE, FPIAP < 6
   months often < 1 month), mixed; prognosis (most tolerant by school age); breast milk allergen levels; maternal elimination only for
   convincing history confirmed by resolution and reintroduction; eHF first line, AAF second, soy acceptable, hydrolysed rice; plant
   drinks dangerous (kwashiorkor, rickets, scurvy); calcium + vitamin D; OIT (DRACMA 2022); FPIAP observe ~1 month; FPIES strict
   avoidance, supervised challenge 12–18 months; milk ladders for mild non-IgE. Merck food allergy (IgE vs T-cell, testing with
   matching history, elimination and challenge, adrenaline auto-injector, outgrowing milk/egg/soy). Marked: soy from 6 months, eczema
   trial duration, ladder start age, local formula availability. No image used. */
registerPage({
id: "cows-milk-allergy",
title: "Cow's milk protein allergy (infants and children)",
subtitle: "An immune reaction to cow's milk proteins, usually starting in the first months of life. It may be immediate (IgE-mediated: hives, vomiting, wheeze, anaphylaxis) or delayed (non-IgE: blood in the stool, repeated vomiting hours after milk, chronic diarrhoea and poor growth). Treatment is strict milk avoidance with a safe substitute — breastfeeding, or extensively hydrolysed formula — and most children outgrow it by school age.",
age: "Infants, children", specs: ["paeds", "gi"],
keywords: ["cow's milk allergy", "cows milk protein allergy", "CMPA", "CMA", "milk allergy", "food allergy infant", "FPIES", "food protein-induced enterocolitis", "allergic proctocolitis", "blood in stool infant", "extensively hydrolysed formula", "amino acid formula", "milk ladder", "lactose intolerance vs milk allergy", "infant eczema food"],
related: ["anaphylaxis-child", "eczema", "infant-colic", "ge-child", "ftt-child", "breastfeeding", "eosinophilic-oesophagitis", "urticaria", "coeliac-malabsorption", "rickets-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Mar 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Decide the type from the timing: <b>minutes–2 h</b> (hives, swelling, vomiting, wheeze) = IgE; <b>1–4 h repeated profuse vomiting</b> = FPIES; <b>well baby with bloody mucus stools</b> = proctocolitis (Saxena & Tam 2026).${r(1)} Keep breastfeeding; if formula is needed use <b>extensively hydrolysed formula</b>; never use rice, soy, oat drinks or goat milk instead of formula.${r(1)}</p>
<div class="glance">
<div><h4>Frequency</h4><p>0.5–3% of young children.</p></div>
<div><h4>IgE type</h4><p>Skin test/IgE + story; adrenaline plan.</p></div>
<div><h4>Non-IgE</h4><p>Diagnosis by elimination and reintroduction.</p></div>
<div><h4>Formula</h4><p>eHF → amino-acid; soy acceptable.</p></div>
<div><h4>Outlook</h4><p>Most tolerant by school age.</p></div>
<div><h4>Don't forget</h4><p>Calcium and vitamin D.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No food-allergy section in the Bhutan STG 2024, and extensively hydrolysed or amino-acid formulas are not on the NEML ${r(3)}. In Bhutan, butter tea, dairy (datshi, cheese, yoghurt) and milk powder are common early foods — counsel families on hidden milk (cheese in ema datshi, milk tea, biscuits, sweets) ${LB.loc()}. Formulas are bought privately from Thimphu or India; where unaffordable, continued breastfeeding with maternal elimination (if needed) is the main strategy — involve the dietitian at JDWNRH ${LB.loc()}. Lactose intolerance after gastroenteritis is different (no immune reaction) and is far more common.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Type", "Onset after milk", "Features (Saxena & Tam 2026; Merck)"], [
["IgE-mediated", "Minutes to 2 h", "Hives, lip/eye swelling, vomiting, cough/wheeze, anaphylaxis"],
["FPIES (non-IgE)", "1–4 h", "Repetitive profuse vomiting, pallor, lethargy, diarrhoea; may look septic; starts 3–6 months"],
["Proctocolitis — FPIAP (non-IgE)", "Days", "Well, thriving baby with blood/mucus in stools; usually &lt; 6 months, often &lt; 1 month; even in breastfed babies"],
["Enteropathy — FPE (non-IgE)", "Days–weeks", "Chronic diarrhoea, malabsorption, failure to thrive"],
["Mixed (e.g. eczema, EoE)", "Variable", "Atopic dermatitis flares, eosinophilic oesophagitis"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cow's milk protein (casein 80%, whey 20%)", [F.b([["IgE pathway", F.e("Sensitisation → IgE on mast cells → histamine release within minutes")], ["T-cell pathway", F.e("Gut inflammation → delayed vomiting, colitis, enteropathy")]]), F.a, F.e("Immune tolerance develops with age in most children")])}
<p>Breast milk of a mother taking dairy contains milk protein at levels usually too low to trigger IgE reactions; non-IgE reactions in breastfed babies may need maternal elimination (Saxena & Tam 2026) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Positions", "This guide"], [
["Maternal elimination diet", "Only for convincing history, confirmed by response and relapse (Saxena & Tam) vs widely used empirically", "Only with clear symptoms, 2–4 week trial then reintroduce " + LB.exp()],
["Soy formula", "Acceptable alternative, little cross-reactivity (Saxena & Tam)", "Option from about 6 months " + LB.exp()],
["FPIAP first step", "Observe ~1 month before changes (Saxena & Tam)", "Observe if baby thriving"],
["Oral immunotherapy", "Effective for IgE CMA (DRACMA 2022, cited by Saxena & Tam)", "Specialist centres only"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Timing after milk (first formula feed, milk in cereal, yoghurt), symptoms, how many times, growth (Saxena & Tam 2026) ${r(1)}.</li>
<li>Skin: urticaria, angioedema, worsening eczema. Gut: vomiting, blood/mucus in stool, diarrhoea, poor weight gain. Chest: cough, wheeze.</li>
<li>Family history of atopy; moderate–severe eczema predicts persistence.</li>
<li>Examine: growth chart, hydration, eczema severity, signs of anaemia (blood loss) or rickets (long restriction without calcium).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Lactose intolerance (secondary)", "After gastroenteritis; watery frothy stools, no blood, no rash; resolves"],
["Infant colic / normal reflux", "Thriving, no blood, no rash (see infant-colic)"],
["Infective colitis, anal fissure", "Fever/contacts; visible fissure"],
["Intussusception, NEC, volvulus", "Ill baby, bilious vomiting, red-currant stool — surgical emergency"],
["Sepsis, metabolic disease (vs FPIES)", "Fever, persistent illness"],
["Coeliac disease", "After gluten introduction; tTG (see coeliac-malabsorption)"],
["Eosinophilic oesophagitis", "Older child, food impaction (see eosinophilic-oesophagitis)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use", "Source"], [
["Skin prick test / specific IgE", "IgE type only; positive result needs a matching history", "Merck"],
["Elimination then reintroduction", "Diagnosis of non-IgE types", "Saxena & Tam 2026"],
["Supervised oral food challenge", "Gold standard; hospital for IgE and FPIES", "Merck; Saxena & Tam"],
["Hb, ferritin, albumin", "Enteropathy, blood loss " + LB.exp(), ""],
["Stool microscopy/culture", "Exclude infection with bloody stools " + LB.exp(), ""]])}
` },

{ id: "staging", title: "Type and plan tool", html: `
<p>Choose the pattern, feeding and age: the tool gives the likely type, feeding plan and reintroduction route (Saxena & Tam 2026; Merck).</p>
<div class="calc" data-calc="cmaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Anaphylaxis:</b> IM adrenaline 0.01 mg/kg (see anaphylaxis-child); written action plan; auto-injector if available (Merck).</li>
<li><b>Strict avoidance</b> of cow's milk (and usually goat/buffalo milk); read labels (whey, casein, milk solids, ghee may contain protein) ${LB.exp()}.</li>
<li><b>Breastfed:</b> continue breastfeeding; maternal dairy elimination only for convincing non-IgE symptoms, with calcium 1 g and vitamin D for the mother (Saxena & Tam 2026).</li>
<li><b>Formula-fed:</b> extensively hydrolysed formula; amino-acid formula if eHF fails, anaphylaxis to eHF, or severe enteropathy/FPIES not responding; soy formula an affordable option (Saxena & Tam 2026).</li>
<li><b>Weaning:</b> milk-free solids with calcium (ragi, green leafy vegetables, pulses, small fish) and vitamin D; dietitian review ${LB.loc()}.</li>
<li><b>Reintroduction:</b> mild non-IgE → home milk ladder (baked milk first) after 6–12 months of avoidance; IgE and FPIES → supervised challenge (FPIES 12–18 months after last reaction) (Saxena & Tam 2026).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
[dr("adrenaline_im"), "0.01 mg/kg IM (max 0.5 mg) of 1 mg/mL", "Anaphylaxis (see anaphylaxis-child)"],
[dr("cetirizine"), "Age-based dose (from 6 months off-label " + LB.exp() + ")", "Mild hives — not for anaphylaxis"],
[dr("ondansetron"), "0.15 mg/kg IV/oral", "Acute FPIES vomiting " + LB.exp()],
[dr("calcium_carbonate"), "Elemental calcium per age; mother 1 g/day", "Milk-free diet (Saxena & Tam)"],
[dr("cholecalciferol"), "400 IU/day infant", "Milk-free diet (Saxena & Tam)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Breastfed infant", "Keep breastfeeding — reactions to breast milk are usually mild"],
["Severe eczema", "Higher risk of persistence; treat skin first (see eczema)"],
["Older child with persistent IgE CMA", "Oral immunotherapy in specialist centres (Saxena & Tam)"],
["Poor families", "Avoid costly unnecessary formula changes; diagnose properly " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-week breastfed baby, thriving, streaks of blood in stool", "FPIAP likely: exclude fissure/infection; observe ~1 month; maternal dairy-free trial if persistent"],
["5-month-old, profuse vomiting 2 h after first formula, pale and floppy", "FPIES: IV fluids, ondansetron; strict avoidance; no home reintroduction"],
["Hives within 10 min of first yoghurt", "IgE CMA: avoid milk; adrenaline plan if severe; allergy test"],
["Family switching to rice drink because formula is expensive", "Unsafe — malnutrition; continue breastfeeding or soy formula, dietitian"],
["Watery stools for 2 weeks after rotavirus", "Secondary lactose intolerance, not CMPA"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Anaphylaxis", "Merck"],
["Dehydration/shock (FPIES)", "Saxena & Tam 2026"],
["Failure to thrive, iron-deficiency anaemia", "Saxena & Tam 2026"],
["Rickets, scurvy, kwashiorkor from unsuitable milk substitutes", "Saxena & Tam 2026"],
["Feeding difficulties, family stress", "Saxena & Tam 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Growth every 1–3 months while on a milk-free diet ${LB.exp()}.</li>
<li>Plan reintroduction every 6–12 months (Saxena & Tam 2026) ${r(1)}.</li>
<li>Watch for other allergies (egg, peanut), asthma, allergic rhinitis.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with symptoms after milk", [F.d("Anaphylaxis?"), F.a, F.b([["Yes", F.e("IM adrenaline; avoid milk; refer")], ["No", F.d("Immediate or delayed?")]]), F.a, F.b([["Immediate (IgE)", F.e("Avoid; skin/IgE test; supervised challenge later")], ["Delayed (non-IgE)", F.e("Elimination 2–4 weeks → reintroduce to confirm")]]), F.a, F.e("Breastfeed / eHF; calcium + vitamin D; ladder or challenge at 9–12 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling post-gastroenteritis diarrhoea milk allergy", "Unneeded restriction", "Think lactose intolerance"],
["Stopping breastfeeding", "Loses best food", "Continue; maternal elimination if needed"],
["Plant drinks as formula substitute", "Malnutrition, rickets (Saxena & Tam)", "eHF/soy formula"],
["Lifelong avoidance without review", "Missed tolerance", "Re-challenge every 6–12 months"],
["Testing IgE in non-IgE disease", "Negative tests mislead", "Diagnose by elimination/reintroduction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line formula for cow's milk allergy?", "Extensively hydrolysed formula; amino-acid formula second line (Saxena & Tam 2026).")}
${qa("Student", "Typical onset of FPIES vomiting after milk?", "1–4 hours (Saxena & Tam 2026).")}
${qa("Intern/MO", "Thriving breastfed baby with bloody stools — first step?", "Exclude fissure/infection; FPIAP often resolves — observe about 1 month before diet changes (Saxena & Tam 2026).")}
${qa("Intern/MO", "Does a positive skin prick test prove milk allergy?", "No — it must match the clinical history (Merck).")}
${qa("Specialist", "When can FPIES be re-challenged?", "Supervised challenge 12–18 months after the last reaction (Saxena & Tam 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Saxena S, Tam JS. Separating the curds from the whey: multiple facets of milk allergy. J Food Allergy 2026. <a href="https://europepmc.org/article/PMC/PMC13795150" target="_blank" rel="noopener">PMC13795150</a></li>
<li id="ref-2">Merck Manual Professional Version. Food allergy. <a href="https://www.merckmanuals.com/professional/immunology-allergic-disorders/allergic-autoimmune-and-other-hypersensitivity-disorders/food-allergy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered; no special formulas listed"],
["Saxena & Tam 2026, Merck food allergy", "<span class='pass'>Read directly</span>", "Types, formula choice, reintroduction"],
["Soy age, trial length, label words, local foods", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cmaplan"]], "qc")}` }
]
});
