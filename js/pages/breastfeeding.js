/* Breastfeeding support and common problems. NEW disease (batch N-9, 4 Dec 2026).
   Sources read directly: Bhutan Hospital IMNCI 2024 (§4.7 initiate within 1 hour, no prelacteal feeds; Annexure 3 breastfeeding
   assessment — four signs of good attachment and positioning, effective sucking, thrush; Annexure 4 hand expression, at least 8 times
   in 24 h, storage 6 h room / 24 h fridge / 3 months at −20 °C, cup or spoon not bottle; §7 LBW feeding); Bhutan HIV guideline 2024
   (breastfeeding NOT recommended for HIV-exposed infants; government supplies formula for 2 years; lactation suppression with
   pyridoxine 100 mg daily for 5 days); WHO 2017 guideline Protecting, promoting and supporting breastfeeding in facilities providing
   maternity and newborn services (recommendations 1–15, read from the IRIS PDF); ABM Protocol #36 2022 (mastitis spectrum, already in
   the mastitis page). */
registerPage({
id: "breastfeeding",
title: "Breastfeeding Support & Common Problems",
subtitle: "Breast milk is the best food for every baby, but many mothers stop early because of pain, worry about 'not enough milk' or poor support. Start within the first hour, check attachment, feed on demand, and solve problems early — sore nipples, engorgement, low supply, separation and return to work",
age: "Mothers & infants", specs: ["paeds", "neo", "obg", "ph"],
keywords: ["breastfeeding", "breast feeding", "lactation", "attachment", "latch", "positioning", "exclusive breastfeeding", "colostrum", "early initiation", "skin-to-skin", "rooming-in", "responsive feeding", "sore nipples", "cracked nipples", "engorgement", "low milk supply", "insufficient milk", "expressed breast milk", "hand expression", "milk storage", "cup feeding", "nipple thrush", "tongue-tie", "HIV and breastfeeding", "lactation suppression", "breastfeeding and medicines"],
related: ["mastitis-preg", "preterm-child", "neojaundice-child", "hypo-child", "ftt-child", "hiv-child", "contraception-adult", "ppd-preg"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Exclusive breastfeeding for 6 months and continued breastfeeding with other foods into the second year protects babies from diarrhoea, pneumonia and malnutrition. Most breastfeeding problems come from poor attachment or too few feeds, and most can be fixed with skilled help in a few minutes.</p>
<div class="glance">
<div><h4>First hour</h4><p>Skin-to-skin and breastfeed <b>within 1 hour</b>; no prelacteal feeds — no sugar water, honey, butter or water (Bhutan IMNCI, WHO).</p></div>
<div><h4>Good attachment (IMNCI)</h4><p>Mouth wide open · lower lip turned out · chin touching the breast · more areola above than below.</p></div>
<div><h4>Good position (IMNCI)</h4><p>Body supported · head, neck and body in line · whole body facing mother · tummy to tummy.</p></div>
<div><h4>Enough milk?</h4><p>Feeds 8 or more times in 24 h; 6 or more wet nappies a day after day 5; regains birth weight by 10–14 days.</p></div>
<div><h4>Expressing</h4><p>By hand at least <b>8 times in 24 h</b> if separated; store 6 h room, 24 h fridge, 3 months frozen; feed by cup (IMNCI).</p></div>
<div><h4>Bhutan HIV rule</h4><p>Mothers living with HIV are advised <b>not</b> to breastfeed; the government supplies formula for 2 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan Hospital IMNCI 2024 asks staff to start breastfeeding within the first hour, check positioning and attachment at the first feed, avoid prelacteal feeds and artificial teats, and not separate babies born by caesarean or instrumental delivery; it teaches hand expression and cup or spoon feeding. The Bhutan HIV guideline 2024 does <b>not</b> recommend breastfeeding for HIV-exposed infants: the government supplies infant formula for 2 years and the mother's lactation is suppressed (pyridoxine 100 mg daily for 5 days, firm bra, paracetamol). Civil-service mothers in Bhutan have extended maternity leave; counselling on expressing before return to work helps keep exclusive breastfeeding. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Why it matters and what helps", html: `
${tbl(["Practice", "WHO 2017 recommendation"], [
["Early, uninterrupted skin-to-skin contact", "Recommended (moderate)"],
["Breastfeeding within the first hour", "Recommended (high)"],
["Practical help to start and manage difficulties", "Recommended (moderate)"],
["Teach hand expression for separation", "Recommended (very low)"],
["Rooming-in day and night", "Recommended (moderate)"],
["Responsive feeding, recognising cues", "Recommended (very low / high)"],
["No other food or fluid unless medically indicated", "Recommended (moderate)"],
["Preterm infants: cup or spoon rather than bottle; non-nutritive sucking", "Recommended (moderate / low)"],
["Antenatal counselling; written policy; trained staff; planned discharge with follow-up", "Recommended"]])}
<p>WHO 2017 recommendations 1–15.${r(2)}</p>
` },

{ id: "patho", title: "How milk supply works", html: `
${F.chart("Supply and demand", [F.s("Baby sucks → nerve signals to the brain"), F.a, F.s("Prolactin makes milk; oxytocin squeezes it out (let-down)"), F.a, F.ok("More effective emptying → more milk made"), F.a, F.e("Poor attachment, few feeds, formula top-ups, pain or stress → less emptying → less milk"), F.a, F.e("Milk stays in the breast → engorgement, blocked ducts, mastitis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan", "WHO", "This guide"], [
["<b>Mother living with HIV</b>", "Breastfeeding not recommended; government formula for 2 years; suppress lactation (HIV guideline 2024)", "WHO advises breastfeeding with maternal ART where formula is not safe", "<b>Follow the Bhutan national policy</b>"],
["Bottles and teats for term babies needing supplements", "Discourage bottles; cup or spoon (IMNCI)", "Cups, spoons or bottles may be used for term infants in facility (rec 10)", "Cup or spoon (safer to clean, protects breastfeeding)"],
["Expressed milk storage", "6 h room, 24 h fridge, 3 months at −20 °C (IMNCI)", "—", "IMNCI times"]])}
<p>Bhutan HIV guideline;${r(3)} Bhutan IMNCI;${r(1)} WHO 2017.${r(2)}</p>
` },

{ id: "presentation", title: "Assessing a breastfeed (Bhutan IMNCI)", html: `
<ol><li>Ask: has the baby fed in the last hour? How often? Any pain? Other drinks or formula?</li><li>If not fed in the last hour, ask the mother to feed and <b>watch for a few minutes</b>.</li><li>Check <b>attachment</b>: wide open mouth, lower lip turned out, chin touching breast, more areola above than below.</li><li>Check <b>position</b>: baby's body supported, head-neck-body in line, facing the mother, tummy to tummy.</li><li>Check <b>sucking</b>: slow deep sucks with pauses. If not sucking well, look in the mouth for ulcers or white patches (thrush).</li><li>Examine the breasts: nipple shape, cracks, engorgement, lumps, redness.</li><li>Weigh the baby and plot.</li></ol>
<p>Poor attachment causes sore nipples, engorgement, an unsettled baby, low supply and poor weight gain (IMNCI).${r(1)}</p>
<h3>The typical patient</h3>
<p>Pem, a first-time mother in Paro, brings her 5-day-old daughter because her nipples are cracked and bleeding and she believes she has "no milk"; her mother-in-law has started bottles of formula. The baby has 4 wet nappies a day and has lost 9% of birth weight. Watching a feed, the baby's mouth is small and the chin is off the breast. <b>Poor attachment with reduced milk removal</b>: the nurse helps her bring the baby tummy-to-tummy with a wide mouth and the chin into the breast; feeding is painless at once. She feeds 10–12 times a day, applies expressed milk to the nipples, stops bottles, and gives any extra expressed milk by cup. At day 10 the baby has regained birth weight.</p>
` },

{ id: "ddx", title: "Common problems", html: `
${tbl(["Problem", "Usual cause", "What to do"], [
["<b>Sore, cracked nipples</b>", "Poor attachment", "Correct attachment; expressed milk on nipples; check for thrush or tongue-tie"],
["<b>Engorgement</b> (days 3–5)", "Infrequent or ineffective feeds", "Feed often; express a little to soften the areola before latch; cold compresses; paracetamol/ibuprofen"],
["<b>Blocked duct / mastitis</b>", "Poor drainage, pressure, over-pumping", "See mastitis page (keep feeding, ice, NSAID; antibiotics if bacterial)"],
["<b>'Not enough milk'</b>", "Usually perceived; real low supply from too few feeds or top-ups", "Check weight and wet nappies; more frequent effective feeds; skin-to-skin; reduce formula gradually"],
["<b>Baby not sucking well</b>", "Prematurity, illness, sedation, mouth problem", "Look for sepsis, jaundice, thrush, tongue-tie; express and cup-feed"],
["<b>Nipple or oral thrush</b>", "Candida", "Treat mother and baby together (nystatin/miconazole)"],
["<b>Inverted or flat nipples</b>", "Anatomy", "Good attachment takes the breast, not the nipple; shape before feeding; express if needed"],
["<b>Separation, work</b>", "Mother away", "Hand expression 8 times/24 h; store safely; cup feeding by carer"]])}
` },

{ id: "invest", title: "When to look further", html: `
<ul><li>Weight loss over 10% in the first week, or not back to birth weight by 2 weeks: full feeding assessment, check jaundice, glucose, sepsis signs.</li><li>Fewer than 6 wet nappies a day after day 5, dark urine, few stools.</li><li>Breast lump that does not settle: ultrasound (abscess, galactocele); persistent lump after lactation — cancer screening.</li></ul>
` },

{ id: "staging", title: "Breastfeeding check tool", html: `
<p>Tick the findings to see whether feeding is going well and what to do next.</p>
<div class="calc" data-calc="bfcheck"></div>
` },

{ id: "manage", title: "Supporting breastfeeding", html: `
<h3>Around birth</h3>
<ul><li>Antenatal counselling on benefits and practice (WHO rec 14).</li><li>Skin-to-skin immediately and uninterrupted for at least an hour, with safe observation for 2 hours (WHO).</li><li>First breastfeed within 1 hour; colostrum first; no prelacteal feeds (IMNCI).</li><li>Rooming-in day and night; do not separate after caesarean or instrumental birth (IMNCI, WHO).</li></ul>
<h3>First weeks</h3>
<ul><li>Feed on demand (responsive feeding), usually 8–12 times a day; let the baby finish the first breast before offering the second.</li><li>Check attachment at every contact; no bottles, teats or dummies while breastfeeding is establishing.</li><li>Discharge with a follow-up plan and a contact for help (WHO rec 15).</li></ul>
<h3>Exclusive breastfeeding to 6 months, then continued with complementary foods to 2 years or beyond</h3>
<ul><li>No water, honey or other drinks needed before 6 months, even in hot weather.</li></ul>
<h3>Mother and baby separated (sick or preterm baby)</h3>
<ul><li>Start hand expression within hours of birth, then at least 8 times in 24 h including at night (IMNCI).</li><li>Feed expressed milk by tube, cup or spoon (see preterm page).</li></ul>
<h3>Medicines and illness</h3>
<ul><li>Most medicines are safe; check each one. Breastfeeding continues during mastitis, colds, diarrhoea and most maternal illness.</li><li>HIV: follow Bhutan's no-breastfeeding policy with free formula; teach safe formula preparation.</li><li>Active untreated TB: mother treated, baby given TB preventive therapy — breastfeeding continues (see TB pages).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Pain, engorgement, after birth", "Safe in breastfeeding"],
[dr("ibuprofen"), "Pain, inflammation", "Safe in breastfeeding"],
[dr("nystatin", "Nystatin"), "Oral thrush in baby (oral suspension where available)", "Treat mother's nipples at the same time"],
["Pyridoxine 100 mg daily for 5 days", "Lactation suppression for mothers with HIV (Bhutan HIV guideline)", "With firm bra and paracetamol"],
[dr("cefalexin"), "Bacterial mastitis", "See mastitis page"]])}
<p>Lactation suppression regimen: Bhutan HIV guideline 2024.${r(3)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Preterm and low-birth-weight babies</b>", "Expressed milk by tube or cup; KMC; non-nutritive sucking at the breast (WHO rec 9, 11; preterm page)"],
["<b>Twins</b>", "Both can be fed — together or one after the other; supply rises with demand"],
["<b>Caesarean birth</b>", "Skin-to-skin in theatre if possible; side-lying or football hold; no routine separation"],
["<b>Mothers with diabetes</b>", "Early and frequent feeds prevent neonatal hypoglycaemia; check baby's glucose"],
["<b>Adolescent mothers</b>", "Extra support and follow-up"],
["<b>Postnatal depression</b>", "Screen; most antidepressants compatible with breastfeeding (see postpartum depression)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Family insists on butter or honey for the newborn", "Explain colostrum protects the baby; prelacteal feeds harm; involve the elders respectfully"],
["Mother returning to work at 6 months", "Practise expression weeks before; store milk; carer gives it by cup"],
["Baby jaundiced and sleepy", "More frequent feeds; check bilirubin; express and cup-feed if not sucking"],
["Mother on a medicine she was told to stop breastfeeding for", "Check: most are compatible — avoid needless weaning"]])}
` },

{ id: "complications", title: "Complications of feeding problems", html: `
<ul><li>Baby: poor weight gain, dehydration, hypernatraemia, jaundice, hypoglycaemia.</li><li>Mother: nipple trauma, engorgement, mastitis, abscess, early weaning, anxiety and low mood.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Check feeding within 2–3 days of discharge and at every postnatal and immunisation visit.</li><li>Weigh at each visit; regain birth weight by 10–14 days.</li><li>Ask about pain, nipples, supply worries and mood.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Breastfeeding", src: "images/breastfeeding-infant.jpg", mod: "Photograph", ctx: "Mother and infant", loc: "—", find: "Baby close to the mother, facing the breast", interp: "Check the four signs of good attachment and the four signs of good position (IMNCI)", by: "Ken Hammond (USDA)", page: "https://commons.wikimedia.org/wiki/File:Breastfeeding_infant.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breastfeeding concern", [F.s("Watch a feed: attachment, position, sucking"), F.a, F.d("Good attachment?"), F.a, F.b([["No", F.e("Correct position and attachment; recheck")], ["Yes", F.d("Weight and wet nappies OK?")]]), F.a, F.b([["Yes", F.ok("Reassure; continue on demand")], ["No", F.e("More frequent feeds, skin-to-skin, express and cup-feed extra; look for illness")]]), F.a, F.d("Breast pain, lump, fever?"), F.a, F.e("Engorgement / blocked duct / mastitis — see mastitis page")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Advising formula for 'not enough milk' without watching a feed", "Supply falls further", "Assess attachment and weight first"],
["Prelacteal feeds", "Infection, delayed breastfeeding", "Colostrum first"],
["Stopping breastfeeding for mastitis", "Abscess risk rises", "Keep feeding"],
["Giving water in hot weather", "Less milk intake; infection", "Breast milk alone to 6 months"],
["Bottle teats while breastfeeding is establishing", "Nipple confusion, less demand", "Cup or spoon"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List the four signs of good attachment.", "Mouth wide open; lower lip turned out; chin touching the breast; more areola visible above than below (Bhutan IMNCI).")}
${qa("Student", "When should breastfeeding start after birth?", "Within the first hour (IMNCI; WHO high-quality evidence).")}
${qa("Intern/MO", "How long can expressed breast milk be stored?", "6 hours at room temperature, 24 hours in a refrigerator, 3 months at −20 °C (IMNCI).")}
${qa("Intern/MO", "What is Bhutan's policy for infant feeding when the mother has HIV?", "Breastfeeding is not recommended; the government supplies infant formula for 2 years; suppress lactation with pyridoxine 100 mg daily for 5 days.")}
${qa("Specialist", "Which feeding method does WHO prefer for preterm infants needing expressed milk?", "Cups or spoons rather than bottles and teats (WHO 2017 rec 11).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Integrated Management of Neonatal and Childhood Illness (IMNCI) — Hospital edition, 2024: §4.7, Annexures 3 and 4, §7.</li>
<li id="ref-2">World Health Organization. Guideline: protecting, promoting and supporting breastfeeding in facilities providing maternity and newborn services. Geneva: WHO; 2017. ISBN 9789241550086. <a href="https://www.who.int/publications/i/item/9789241550086" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National guideline for HIV care and treatment 2024 — infant feeding and postpartum care.</li>
<li id="ref-4">Mitchell KB, Johnson HM, Rodríguez JM, et al. Academy of Breastfeeding Medicine clinical protocol #36: the mastitis spectrum, revised 2022. Breastfeed Med 2022;17(5):360–376. <a href="https://doi.org/10.1089/bfm.2022.29207.kbm" target="_blank" rel="noopener">doi:10.1089/bfm.2022.29207.kbm</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan IMNCI 2024", "<span class='pass'>Read directly</span>", "Initiation, assessment, expression, storage"],
["Bhutan HIV guideline 2024", "<span class='pass'>Read directly</span>", "No breastfeeding; formula; lactation suppression"],
["WHO 2017", "<span class='pass'>Read directly</span>", "Recommendations 1–15 from IRIS PDF"],
["Adequacy markers (wet nappies, weight regain)", "<span class='unv'>Not read</span>", "Common practice; IMNCI gives LBW weight regain only"],
["Maternity leave statement", "<span class='unv'>Not read</span>", "Bhutan civil service rules not checked"],
["Calculator", "<span class='pass'>Tested</span>", "bfcheck"]], "qc")}` }
]
});
