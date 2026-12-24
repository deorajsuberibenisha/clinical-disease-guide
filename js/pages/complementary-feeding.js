/* Complementary feeding — NEW (batch N-150, 22 Dec 2026, session fac334e4). Sources (search summaries): WHO Guideline for complementary feeding of infants and young children 6–23 months (2023; 7 recommendations — continue breastfeeding to 2 years or beyond; milks 6–11 months formula or animal milk; 12–23 months animal milk, follow-up formulas not recommended; introduce at 6 months; dietary diversity — animal-source foods daily, fruits and vegetables daily, pulses/nuts/seeds; avoid unhealthy foods and beverages; supplements/fortified foods where needed; responsive feeding); ENN summary; ESPGHAN multisociety response 2024 (concerns about animal milk at 6–11 months). Bhutan IMNCI 2024 (encourage complementary feeding; follow-up includes growth monitoring, complementary feeding advice) read from imnci2024.txt. Marked: meal frequencies and textures (WHO earlier guidance, expert). */
registerPage({
id: "complementary-feeding",
title: "Complementary Feeding (6–23 Months)",
subtitle: "From 6 months breast milk alone is no longer enough. Start soft family foods at 6 months, keep breastfeeding to 2 years or beyond, add animal-source foods, fruit and vegetables daily, and keep sugary drinks, sweets and packaged snacks out.",
age: "Infants and young children 6–23 months", specs: ["paeds","ph"],
keywords: ["complementary feeding","weaning","introducing solids","baby food 6 months","infant feeding 6-23 months","animal source foods","dietary diversity","responsive feeding","toddler milk","follow-on formula","junk food children"],
related: ["breastfeeding","growth-monitoring","sam-child","ftt-child","anaemia-child","obesity-child","cows-milk-allergy","zinc-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO 2023: <b>start complementary foods at 6 months</b>, <b>continue breastfeeding to 2 years or beyond</b>, feed animal-source foods (egg, meat, fish, milk products) and fruit and vegetables <b>every day</b>, and avoid sugary drinks and unhealthy snacks.${r(1,2)} Feed responsively.${r(1)}</p>
<div class="glance">
<div><h4>Start</h4><p>At 6 months.</p></div>
<div><h4>Breastfeed</h4><p>To 2 years+.</p></div>
<div><h4>Every day</h4><p>Egg/meat/fish/dairy, fruit, vegetables.</p></div>
<div><h4>Avoid</h4><p>Sugary drinks, sweets, chips.</p></div>
<div><h4>12–23 mo milk</h4><p>Animal milk, not follow-up formula.</p></div>
<div><h4>Responsive</h4><p>Watch hunger/fullness cues.</p></div>
</div>
${box("bt", "Bhutan note", `<p>IMNCI 2024 asks health workers to advise on complementary feeding at every follow-up with growth monitoring.${r(3)} Locally available foods — egg, dried fish, local cheese (datshi) in small amounts, dal, green leaves, pumpkin, rice or maize porridge — can meet needs; avoid instant noodles, sweets and sweetened drinks sold near schools and shops ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "WHO 2023 recommendations", html: `
${tbl(["Topic", "Recommendation"], [["Breastfeeding", "Continue to 2 years or beyond"],["Other milks 6–11 mo", "Formula or animal milk acceptable (conditional)"],["Other milks 12–23 mo", "Animal milk; follow-up formula not recommended"],["Age to start", "6 months"],["Diversity", "Animal-source foods daily; fruit and vegetables daily; pulses, nuts, seeds often"],["Unhealthy foods", "Avoid sugary, salty, trans-fat foods and sugar-sweetened drinks"],["Supplements", "Fortified foods/micronutrients where needs are not met"],["Responsive feeding", "Feed in response to cues"]])}
<p>${r(1,2)}</p>
` },

{ id: "patho", title: "Why it matters", html: `
<p>6–23 months is the peak period for growth faltering and micronutrient deficiencies (iron, zinc, vitamin A), and habits formed now persist.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Animal milk at 6–11 months", "WHO: acceptable if not breastfed; ESPGHAN et al.: concern (iron deficiency, kidney load)", "Breast milk first; if not possible, formula preferred before 12 months " + LB.exp()]])}
` },

{ id: "presentation", title: "Practical guide", html: `
${tbl(["Age", "Texture", "Meals (breastfed)"], [["6–8 months", "Thick porridge, mashed foods", "2–3 meals + 1–2 snacks " + LB.exp()],["9–11 months", "Finely chopped, finger foods", "3–4 meals + snacks " + LB.exp()],["12–23 months", "Family foods", "3–4 meals + 1–2 snacks " + LB.exp()]])}
` },

{ id: "ddx", title: "Feeding problems to recognise", html: `
${tbl(["Problem", "Action"], [["Watery thin porridge only", "Thicken; add egg/dal/oil"],["Faltering weight", "Assess (see ftt-child, sam-child)"],["Pale child", "Anaemia — iron-rich foods, treat"],["Allergy suspected", "See cows-milk-allergy"]])}
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Plot weight and length (growth-monitoring); ask a 24-hour diet recall; check Hb if pale ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Feeding check tool", html: `
<p>Enter age and tick what the child ate yesterday: the tool scores diversity and lists advice.</p>
<div class="calc" data-calc="cfcheck"></div>
` },

{ id: "manage", title: "Counselling", html: `
<ol><li>Start at 6 months, not before 4 and not after 6 ${LB.exp()}.</li><li>Keep breastfeeding on demand.${r(1)}</li><li>Every day: an animal-source food, a fruit, a vegetable; legumes often.${r(1)}</li><li>No sugar-sweetened drinks, sweets, chips, instant noodles.${r(1)}</li><li>Hygiene: clean hands, fresh food, safe water ${LB.exp()}.</li><li>Responsive feeding: patient, no force; feed more during and after illness.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Supplements", html: `
${tbl(["Item", "Use"], [[dr("vitamin_a"), "Programme doses (see vitamin-a-eye)"],[dr("ferrous"), "If anaemic"],[dr("zinc"), "With diarrhoea (see ge-child)"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Non-breastfed infants: safe formula preparation; low birth weight and SAM: specific protocols (see sam-child).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["7-month-old on rice water only", "Thick porridge with egg/dal and oil; growth check"],["Grandmother gives sweet biscuits daily", "Replace with fruit/egg; explain teeth and weight"],["Mother returning to work at 6 months", "Expressed milk, family foods by carer"]])}
` },

{ id: "complications", title: "If poor", html: `
<p>Stunting, wasting, anaemia, vitamin A deficiency, obesity with poor-quality foods ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Growth monitoring and feeding advice at every visit (IMNCI).${r(3)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("6 months", [F.s("Continue breastfeeding"), F.a, F.s("Add thick foods + animal-source food daily"), F.a, F.e("Avoid sugary drinks/snacks; monitor growth")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thin watery porridge", "Too little energy", "Thick, enriched"],["Stopping breastfeeding at 6 months", "Lost nutrition and protection", "Continue to 2 years"],["Packaged snacks", "Poor nutrition, caries", "Family foods"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When start complementary foods?", "6 months.")}
${qa("Intern/MO", "Milk for non-breastfed 12–23 months?", "Animal milk; follow-up formula not recommended.")}
${qa("Specialist", "Daily food groups?", "Animal-source foods, fruits and vegetables; legumes often.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO Guideline for complementary feeding of infants and young children 6–23 months of age. Geneva: WHO; 2023 — via NCBI/WHO summaries.</li>
<li id="ref-2">ENN Field Exchange 72 summary of the WHO guideline — summary.</li>
<li id="ref-3">Ministry of Health Bhutan. Hospital-based IMNCI, 2024.</li>
<li id="ref-4">Multisociety response to the WHO guideline. J Pediatr Gastroenterol Nutr 2024;79:181–8 — abstract.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["WHO 2023", "<span class='warn'>Summaries</span>", "Recommendations listed"],["Bhutan IMNCI", "<span class='pass'>Read</span>", "Brief mention"],["Meal frequency/texture", "<span class='warn'>Expert</span>", "Older WHO guidance"],["Calculator", "<span class='pass'>Tested</span>", "cfcheck"]], "qc")}
` }
]
});
