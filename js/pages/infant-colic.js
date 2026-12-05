/* Infant colic and the excessively crying baby. NEW disease (batch N-38, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Colic (2026: frequent extended crying for no reason in a healthy infant; starts in
   first month, peaks ~6 weeks, ends by 3–4 months; normal crying up to 3 h/day at 6 weeks; differentials — ear infection, UTI,
   meningitis, food allergy, reflux, constipation, obstruction, raised ICP, hair tourniquet, corneal abrasion, glaucoma, non-accidental
   injury; red flags — vomiting (projectile, green, bloody), constipation/diarrhoea with blood or mucus, fever or hypothermia,
   respiratory distress, lethargy, poor weight gain, bruising; no tests unless findings; reassure; holding, rocking, pacifier,
   smaller teat holes if feed < 15–20 min, swaddling for active infants, swing, white noise; lay in cot awake; hypoallergenic formula
   if cow's milk protein intolerance suspected, avoid frequent switching; maternal elimination of cow's milk or stimulants);
   Ellwood et al., BMJ Open 2020 (systematic review of reviews and guidelines, full text: Wessel 'rule of threes' ≥ 3 h/day, ≥ 3 days/wk,
   > 3 weeks, age 2 weeks–4 months; Rome IV: recurrent prolonged crying without cause, no failure to thrive, < 5 months; probiotics
   (mainly L. reuteri DSM 17938) most effective in breastfed infants, −25 to −65 min crying/day; simethicone no benefit; weaker
   favourable evidence for manual therapy; PPIs not effective). Bhutan: STG 2024 no colic section. NEML 2025: simethicone drops
   (supplied to district hospitals) — evidence shows no benefit. */
registerPage({
id: "infant-colic",
title: "Infant Colic — The Crying Baby",
subtitle: "Long bouts of crying in a healthy, well-fed baby, starting in the first weeks, peaking at about 6 weeks and gone by 3–4 months. Examine fully to rule out illness and injury, then reassure and support the parents. Soothing measures help some babies; probiotics help some breastfed babies; simethicone does not work. Never shake a baby",
age: "Infants 0–5 months", specs: ["paeds", "neo"],
keywords: ["infant colic", "colic baby", "crying baby", "excessive crying", "inconsolable crying", "rule of threes", "Wessel criteria", "Rome IV colic", "Lactobacillus reuteri", "simethicone colic", "gripe water", "shaken baby", "abusive head trauma", "cow's milk protein allergy crying", "infant reflux crying"],
related: ["breastfeeding", "otitis-child", "uti-child", "constipation-child", "child-abuse", "growth-monitoring", "gerd-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Colic is frequent, prolonged crying for no clear reason in an otherwise healthy baby who feeds and grows well. It is exhausting for families but harmless and self-limiting (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Starts in the first month, peaks around <b>6 weeks</b>, ends by <b>3–4 months</b>; often at the same time each evening.</p></div>
<div><h4>Normal crying</h4><p>Up to about 3 hours a day at 6 weeks is within the normal range (Merck).</p></div>
<div><h4>Red flags</h4><p>Green, bloody or projectile vomiting; blood in stool; fever or low temperature; breathing difficulty; lethargy; poor weight gain; bruising.</p></div>
<div><h4>Examine fully</h4><p>Undress: ears, urine, fontanelle, eyes, toes and penis (hair tourniquet), hernia, bruises.</p></div>
<div><h4>What helps</h4><p>Holding, rocking, swaddling, pacifier, white noise; probiotic for some breastfed babies; not simethicone.</p></div>
<div><h4>Protect the baby</h4><p>Tell parents it is safe to put the baby down and walk away for a few minutes — <b>never shake a baby</b>.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no colic section. NEML 2025 includes <b>simethicone drops</b> (supplied to district hospitals), but a systematic review found no benefit for colic — reassurance and soothing are better.${r(2)} Encourage continued <b>exclusive breastfeeding</b>; do not switch to formula or add water, herbs or butter tea for colic. Mothers and grandmothers caring for a crying baby need support and rest; screen the mother for postnatal depression. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definitions", html: `
${tbl(["Definition", "Criteria"], [
["Wessel 'rule of threes'", "Crying or fussing ≥ 3 hours a day, ≥ 3 days a week, for > 3 weeks, in a healthy baby aged 2 weeks to 4 months (Ellwood 2020)"],
["Rome IV", "Recurrent, prolonged crying without obvious cause, no failure to thrive or illness, in an infant under 5 months (Ellwood 2020)"],
["Merck", "Frequent, extended crying for no discernible reason in an otherwise healthy infant"]])}
<p>Despite its name, colic has no proven gut cause. Long crying can make babies swallow air, causing wind and a distended tummy (Merck).${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("The crying cycle", [F.s("Normal developmental peak in crying (around 6 weeks)"), F.a, F.e("Immature self-soothing and sleep regulation; possible gut microbiota and sensitivity factors"), F.a, F.e("Long evening crying bouts; swallowed air; tired baby"), F.a, F.e("Parental exhaustion, anxiety — risk of shaking"), F.a, F.ok("Resolves by 3–4 months")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Intervention", "Merck 2026", "Ellwood 2020 review", "This guide"], [
["Probiotics", "—", "Most effective in breastfed infants (L. reuteri)", "May offer to breastfed babies where available"],
["Simethicone", "—", "No benefit", "Do not use"],
["Diet change", "Hypoallergenic formula or maternal cow's milk exclusion if allergy suspected", "—", "Only if allergy features; time-limited trial"],
["Manual therapy (chiropractic, osteopathy)", "—", "Weaker, favourable evidence", "Not recommended routinely"]])}
` },

{ id: "presentation", title: "Clinical assessment", html: `
<p><b>History</b> (Merck): when crying started, how long, response to soothing; feeding (breast or formula, time per feed, vomiting, stools); temperature changes; cough, breathing; birth history, weight gain, development, immunisations; medicines; how the parents are coping, worries, and whether crying is really the main concern.${r(1)}</p>
<p><b>Examination</b>: vital signs and growth chart; undress completely — fontanelle, ears, eyes (corneal abrasion, glaucoma), mouth, chest, abdomen and hernial orifices, genitals and fingers/toes (hair tourniquet), skin for bruises or fractures. A colicky baby has a normal examination.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Cause", "Clue"], [
["Otitis media", "Fever, red bulging eardrum"],
["Urinary tract infection", "Fever, poor feeding — urine test"],
["Meningitis / sepsis", "Fever or low temperature, lethargy, bulging fontanelle — emergency"],
["Cow's milk protein allergy", "Eczema, vomiting, blood or mucus in stool, family atopy"],
["Gastro-oesophageal reflux disease", "Frequent vomiting with distress, poor weight gain"],
["Constipation", "Hard stools, straining"],
["Intestinal obstruction / intussusception", "Bilious vomiting, distension, blood in stool — emergency"],
["Raised intracranial pressure", "Bulging fontanelle, vomiting, large head"],
["Hair tourniquet", "Hair wrapped around toe, finger or penis"],
["Corneal abrasion, glaucoma", "Watery red eye, cloudy cornea"],
["Non-accidental injury", "Bruises, fractures, inconsistent story (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `<p><b>No tests</b> unless history or examination finds something specific (Merck). Urine test if fever or unwell; others according to findings.${r(1)}</p>
${tbl(["Finding", "Test"], [["Fever, unwell", "Urine, FBC, CRP, blood culture ± lumbar puncture"], ["Bruising", "Skeletal survey and safeguarding (see child abuse page)"], ["Poor weight gain", "Feeding assessment, growth review"]])}` },

{ id: "staging", title: "Crying baby checker", html: `
<p>Enter the baby's age and crying hours, and tick any red flags.</p>
<div class="calc" data-calc="colicplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Reassure</b>: the baby is healthy, it is not the parents' fault, and it will end on its own with no long-term harm (Merck). Show compassion.${r(1)}</li>
<li><b>Soothing</b>: holding, rocking, gentle patting; pacifier for a strong sucking urge; swaddling or sleep sack for very active babies; swing, music, white noise.</li>
<li><b>Feeding</b>: if bottle feeds take less than 15–20 minutes, a teat with smaller holes or a pacifier may help (Merck). Burp during feeds. Continue breastfeeding.</li>
<li><b>Sleep habits</b>: lay the baby in the cot while awake to learn self-soothing; tiredness worsens crying.</li>
<li><b>Probiotic</b> (Lactobacillus reuteri DSM 17938) may reduce crying in <b>breastfed</b> babies (Ellwood 2020).${r(2)}</li>
<li><b>Allergy suspected</b>: breastfeeding mother excludes cow's milk (and stimulants such as coffee, tea, cola); formula-fed — hypoallergenic formula; avoid repeated formula changes (Merck).</li>
<li><b>Parent support</b>: share care, rest, ask family for help; safe to put the baby down safely and step away; <b>never shake</b>; screen for postnatal depression.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Product", "Evidence (Ellwood 2020)", "Advice"], [
["Simethicone drops (NEML)", "No benefit or negative effect", "Do not use for colic"],
["Probiotic L. reuteri DSM 17938", "Reduced crying in breastfed infants", "Optional; not on NEML"],
["Proton pump inhibitors", "Not effective for colic", "Avoid unless proven GERD"],
["Gripe water, herbs, honey", "Not studied in the review; honey unsafe under 1 year", "Avoid"]])}
<p>Honey is unsafe under 12 months because of infant botulism.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm babies", "Use corrected age; lower threshold to investigate"],
["Mothers with depression or anxiety", "Higher stress; support and refer"],
["Formula-fed", "Check preparation and volume; avoid frequent switching"],
["Crying starts after 4 months or persists", "Not typical colic — look for another cause"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Mother in tears, 'baby cries every evening for 4 hours'", "Examine fully; if normal, reassure, soothing plan, support; screen mother's mood"],
["Crying baby with a bruise on the cheek", "Non-accidental injury until proven otherwise — safeguarding"],
["Crying with green vomit", "Malrotation/volvulus — emergency surgery"],
["Family asks for 'colic drops'", "Explain simethicone does not work; offer support and soothing"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Parental exhaustion, postnatal depression, family stress</li><li>Early stopping of breastfeeding</li><li>Shaking and abusive head trauma — the most serious risk</li><li>Unnecessary medicines and formula changes</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Offer review within days for exhausted families, and at the 6-week check. Re-examine if crying changes in character, red flags appear, weight gain falters, or crying continues beyond 4 months.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "A crying infant", src: "images/crying-infant.jpg", mod: "Photograph", ctx: "Young infant", loc: "—", find: "Intense crying, flushed face", interp: "Colic crying is intense but the baby is otherwise well; examine fully to exclude illness", by: "KAI Productions (Hà Nội, Việt Nam)", page: "https://commons.wikimedia.org/wiki/File:Crying_infant_(43101898172).jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Excessively crying baby", [F.s("History + full undressed examination + growth"), F.a, F.d("Red flag? (fever, green/bloody vomit, blood in stool, lethargy, breathing difficulty, poor weight gain, bruising)"), F.a, F.b([["Yes", F.e("Investigate and treat cause; safeguarding if injury")], ["No", F.ok("Colic: reassure, soothe, support parents; never shake")]]), F.a, F.e("Breastfed: consider probiotic; allergy features: trial cow's milk exclusion")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not undressing the baby", "Missed hair tourniquet, hernia, bruises", "Full examination"],
["Prescribing simethicone or PPIs", "No benefit, side effects", "Reassure and support"],
["Stopping breastfeeding", "Loses benefits, no gain", "Continue breastfeeding"],
["Ignoring parental exhaustion", "Shaking risk", "Ask, support, safety advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Wessel's rule of threes?", "Crying ≥ 3 hours/day, ≥ 3 days/week, for > 3 weeks.")}
${qa("Intern/MO", "Age when colic peaks and ends?", "Peaks about 6 weeks, ends by 3–4 months.")}
${qa("Intern/MO", "Which common remedy has no benefit?", "Simethicone.")}
${qa("Specialist", "Which probiotic has the best evidence and in which babies?", "Lactobacillus reuteri DSM 17938, in breastfed infants.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Colic. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/symptoms-in-infants-and-children/colic" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ellwood J, Draper-Rodi J, Carnes D. Comparison of common interventions for the treatment of infantile colic: a systematic review of reviews and guidelines. BMJ Open 2020;10(2):e035405. <a href="https://doi.org/10.1136/bmjopen-2019-035405" target="_blank" rel="noopener">doi:10.1136/bmjopen-2019-035405</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck colic 2026", "<span class='pass'>Read directly</span>", "Definition, differentials, red flags, treatment"],
["Ellwood BMJ Open 2020", "<span class='pass'>Read directly</span>", "Full text (PMC7202698)"],
["Honey/infant botulism, shaking advice, postnatal depression screening", "<span class='unv'>Not read</span>", "Standard safety advice; not in sources read"],
["Bhutan butter tea/herbs note", "<span class='unv'>Not read</span>", "Local practice"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "colicplan"]], "qc")}` }
]
});
