/* Feeding difficulties and fussy eating in young children — NEW (batch N-107, 14 Dec 2026).
   Related: ftt-child, sam-child, anaemia-child, cows-milk-allergy, cerebral-palsy, adhd-autism-child, obesity-child, breastfeeding,
   behaviour-problems-child.
   Sources read: Bhutan STG 2024 — malnutrition and anaemia sections; no fussy eating section (searched). Merck Manual Professional,
   Eating behavior in children (parent concerns about too little/too much/wrong foods; plot growth on WHO charts; if well and growing
   consistently, reassure and minimise conflict; force-feeding unlikely to help and causes negative reactions; most problems do not
   affect growth; ARFID). Marked: milk volume limit, repeated exposure numbers, mealtime length, IYCF advice, Bhutan foods (expert/local).
   No image used. */
registerPage({
id: "feeding-difficulties-child",
title: "Feeding difficulties and fussy eating",
subtitle: "'My child won't eat' is one of the commonest worries in clinics. Most toddlers who eat little or only a few foods are growing normally and need reassurance and calmer mealtimes. The task is to check growth carefully and pick out the few with malnutrition, swallowing problems, anaemia or illness.",
age: "Children 6 months–6 years", specs: ["paeds", "ph"],
keywords: ["fussy eating", "picky eater", "food refusal", "poor appetite child", "feeding difficulties", "won't eat", "food neophobia", "ARFID", "mealtime battles", "milk drinking toddler"],
related: ["ftt-child", "sam-child", "anaemia-child", "cows-milk-allergy", "adhd-autism-child", "obesity-child", "breastfeeding", "behaviour-problems-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Plot weight and height on WHO charts. If the child is well and <b>growing along their centile</b>, reassure — most eating problems do not affect growth (Merck).${r(1)} <b>No force-feeding</b>; regular family meals, small portions, repeated offers of new foods, limited milk and snacks (Merck; expert).${r(1)} Faltering growth, malnutrition, choking or vomiting need assessment.</p>
<div class="glance">
<div><h4>Growth</h4><p>WHO chart.</p></div>
<div><h4>Well</h4><p>Reassure.</p></div>
<div><h4>No force</h4><p>Calm meals.</p></div>
<div><h4>Milk</h4><p>Limit.</p></div>
<div><h4>Repeat</h4><p>New foods 10–15×.</p></div>
<div><h4>Flags</h4><p>Faltering, choking.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers malnutrition and anaemia but not fussy eating ${r(2)}. Stunting and anaemia remain common, so always plot growth and check Hb when pale ${LB.loc()}. Sweet packaged snacks and instant noodles displace meals; encourage eggs, dal, local vegetables and small amounts of meat in family meals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Normal picky eating", "Limited foods, variable appetite, growing well (Merck)"],
["Too much milk/snacks", "Full at meals " + LB.exp()],
["Mealtime conflict", "Force-feeding, distraction"],
["Organic", "Reflux, allergy, coeliac, anaemia, chronic illness"],
["Oral-motor/swallowing", "Cerebral palsy, prematurity"],
["ARFID", "Severe restriction with weight loss or nutritional deficiency (Merck)"]])}
` },

{ id: "patho", title: "Why it happens", html: `
${F.chart("Normal development (expert)", [F.e("Growth slows after age 1 → appetite falls"), F.a, F.e("Food neophobia peaks 2–6 years"), F.a, F.e("Parental anxiety → pressure"), F.a, F.e("Child resists → more refusal")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "Merck", "This guide"], [
["Appetite stimulants/tonics", "Prescribed", "No role", "Avoid " + LB.exp()],
["Force-feeding", "Common", "Counter-productive", "Avoid"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>24-hour food and drink recall, milk volume, snacks, screens at meals.</li>
<li>Growth trajectory on WHO charts; MUAC (Merck) ${r(1)}.</li>
<li>Choking, vomiting, diarrhoea, pallor, development.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Page"], [
["Acute malnutrition", "sam-child"],
["Faltering growth", "ftt-child"],
["Iron deficiency", "anaemia-child"],
["Cow's milk allergy", "cows-milk-allergy"],
["Autism (sensory restriction)", "adhd-autism-child"]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>None if growing well; Hb if pale; others only for faltering growth ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Feeding tool", html: `
<p>Enter age and growth and tick features: the tool separates normal fussy eating from problems needing work-up (Merck).</p>
<div class="calc" data-calc="feedplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reassure when growing well (Merck) ${r(1)}.</li>
<li>Regular meals and 1–2 planned snacks; family meals; no screens; 20–30 minutes then remove food ${LB.exp()}.</li>
<li>Parent decides what and when; child decides how much ${LB.exp()}.</li>
<li>Limit milk (about 400–500 mL/day after age 1) and juice ${LB.exp()}.</li>
<li>Offer new foods repeatedly alongside liked foods ${LB.exp()}.</li>
<li>Treat anaemia with ${dr("ferrous")}; deworm with ${dr("albendazole")} per programme ${LB.loc()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("ferrous"), "Iron deficiency", "3 mg/kg of elemental iron once a day, maximum 60 mg (one Bhutan tablet). 10 kg: 30 mg. See <a href='#/d/anaemia-child'>Anaemia in children</a>"],
[dr("albendazole"), "Deworming", "Per national programme " + LB.loc()],
["Appetite stimulants (cyproheptadine)", "Not recommended", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm infants", "Oral aversion more common"],
["Cerebral palsy", "Swallow assessment; aspiration"],
["Autism", "Sensory food selectivity"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["2-year-old eats only rice and milk, growing on 25th centile", "Reassure; limit milk; family meals"],
["Grandmother chases child with food for an hour", "Explain; 20–30 min meals"],
["Child crossing down centiles", "Faltering growth work-up"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Iron deficiency from excess milk", LB.exp()],
["Malnutrition (if organic cause missed)", LB.exp()],
["Family stress", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Weigh monthly (under 2) or 3-monthly ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("'Won't eat'", [F.s("Plot growth"), F.a, F.d("Growing along centile?"), F.a, F.b([["Yes", F.e("Reassure; mealtime advice")], ["No", F.e("Assess malnutrition, illness, swallowing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing tonics", "No benefit", "Advice"],
["Not plotting growth", "Missed malnutrition", "Always plot"],
["Ignoring milk volume", "Anaemia, poor appetite", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the key test in a fussy eater?", "Growth plotted on a chart (Merck).")}
${qa("Intern/MO", "Does force-feeding help?", "No — it increases refusal (Merck).")}
${qa("Specialist", "What is ARFID?", "Avoidant/restrictive food intake disorder with weight loss or deficiency (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Eating behavior in children. <a href="https://www.merckmanuals.com/professional/pediatrics/behavioral-problems-in-children/eating-behavior-in-children" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — malnutrition, anaemia; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "Related sections only"],
["Merck eating behavior in children", "<span class='pass'>Read directly</span>", "Growth, no force-feeding"],
["Milk limit, meal timing, local foods", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "feedplan"]], "qc")}` }
]
});
