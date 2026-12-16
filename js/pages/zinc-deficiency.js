/* Zinc deficiency (incl. acrodermatitis enteropathica) — NEW (batch N-120, 16 Dec 2026).
   Related: ge-child, sam-child, growth-monitoring, alcohol-adult, coeliac-malabsorption, wounds, hair-loss, nutrition-adult.
   Sources read: Merck Manual Professional, Zinc deficiency (May 2025; updated Nov 2026): zinc in several hundred enzymes; phytate/fibre reduce
   absorption; dietary deficiency unlikely in healthy persons; secondary in diuretics, diabetes, sickle cell, CKD, liver disease, alcohol use
   disorder, chronic GI disorders (malabsorption, coeliac, Crohn), after weight-loss surgery, severe acute stress (sepsis, burns, head injury),
   institutionalised older people, malnutrition; maternal deficiency → malformations, low birth weight, preterm birth; children — impaired growth,
   hypogeusia, delayed sexual maturation, hypogonadism; all ages — alopecia, impaired immunity, anorexia, dermatitis, night blindness, anaemia,
   lethargy, poor wound healing; diagnosis difficult — serum zinc confounded by low albumin, urine/hair unreliable; treatment elemental zinc
   1–3 mg/kg orally once daily; acrodermatitis enteropathica — AR, after weaning, periorificial/acral psoriasiform dermatitis, alopecia,
   paronychia, diarrhoea; zinc 1–3 mg/kg daily gives remission. Bhutan STG 2024: zinc sulphate 20 mg OD for 14 days with ORS in diarrhoea;
   NEML zinc sulphate 20 mg tablet. Marked: WHO diarrhoea dose 10 mg < 6 months (expert). */
registerPage({
id: "zinc-deficiency",
title: "Zinc deficiency",
subtitle: "Zinc deficiency is common where diets are high in cereals and low in meat, and in children with diarrhoea or malnutrition: poor growth, poor appetite, infections, rash round the mouth and bottom, hair loss and slow healing. Zinc is cheap and works — 14 days with every episode of child diarrhoea.",
age: "All ages; children", specs: ["paeds", "medicine", "derm", "ph"],
keywords: ["zinc deficiency", "low zinc", "acrodermatitis enteropathica", "zinc supplement", "zinc diarrhoea", "zinc sulphate", "periorificial dermatitis zinc", "stunting zinc", "hypogeusia"],
related: ["ge-child", "sam-child", "growth-monitoring", "alcohol-adult", "coeliac-malabsorption", "wounds", "hair-loss", "nutrition-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Zinc is part of several hundred enzymes; <b>phytate and fibre</b> in cereal-based diets reduce its absorption (Merck).${r(1)} Deficiency causes impaired growth, poor taste and appetite, delayed puberty, alopecia, dermatitis, impaired immunity, night blindness and poor wound healing (Merck).${r(1)} Laboratory diagnosis is unreliable; suspect it clinically and treat with <b>elemental zinc 1–3 mg/kg once daily</b> (Merck).${r(1)} Bhutan STG: zinc sulphate 20 mg OD for 14 days with ORS in diarrhoea.${r(2)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Cereal diet, diarrhoea.</p></div>
<div><h4>Child</h4><p>Stunting, infections.</p></div>
<div><h4>Skin</h4><p>Mouth/bottom rash.</p></div>
<div><h4>Lab</h4><p>Unreliable.</p></div>
<div><h4>Treat</h4><p>1–3 mg/kg/day.</p></div>
<div><h4>Diarrhoea</h4><p>20 mg × 14 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG: zinc sulphate 20 mg once daily for 14 days with ORS for childhood diarrhoea ${r(2)}. NEML lists zinc sulphate 20 mg tablet ${r(3)}. Rice- and maize-based diets with little meat in some rural areas raise risk ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who is at risk", html: `
${tbl(["Group", "Examples (Merck)"], [
["Diet", "High phytate/fibre, malnutrition"],
["GI loss", "Diarrhoea, malabsorption, coeliac, Crohn, after bariatric surgery"],
["Chronic disease", "Diabetes, sickle cell, CKD, liver disease, alcohol use disorder"],
["Drugs", "Diuretics"],
["Acute stress", "Sepsis, burns, head injury"],
["Life stage", "Pregnancy, institutionalised older adults"],
["Genetic", "Acrodermatitis enteropathica"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Zinc is needed for DNA/RNA synthesis, immunity, skin and taste; deficiency impairs rapidly dividing tissues — gut, skin, immune cells, growth plates (Merck; mechanism expert).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Diarrhoea dose < 6 months", "20 mg (STG)", "10 mg (WHO)", "Follow STG; 10 mg acceptable for young infants " + LB.exp()],
["Serum zinc to diagnose", "Use", "Unreliable (Merck)", "Clinical + response to zinc"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Children: impaired growth, poor appetite, delayed puberty, recurrent infections, diarrhoea (Merck).</li>
<li>Skin: psoriasiform/eczematous rash around mouth, eyes, nose, nappy area and hands/feet; paronychia (Merck).</li>
<li>Alopecia, poor wound healing, loss of taste/smell, night blindness, anaemia, lethargy (Merck).</li>
<li>Pregnancy: low birth weight, preterm birth (Merck).</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Biotin, riboflavin, essential fatty acid deficiency", "May coexist (Merck)"],
["Seborrhoeic/napkin dermatitis", "No systemic signs"],
["Psoriasis", "Elsewhere, family history"],
["Candidal napkin rash", "Satellite lesions"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note (Merck)"], [
["Serum/plasma zinc", "Low albumin confounds; take fasting morning sample " + LB.exp()],
["Alkaline phosphatase", "Low (zinc enzyme) " + LB.exp()],
["Urine/hair zinc", "Unreliable"],
["Response to zinc", "Practical test"]])}` },

{ id: "staging", title: "Zinc dose tool", html: `
<p>Choose the indication and weight: the tool gives the dose (Merck 1–3 mg/kg; STG diarrhoea dose).</p>
<div class="calc" data-calc="zincdose"></div>
` },

{ id: "manage", title: "Treatment", html: `
<ul>
<li>Elemental zinc 1–3 mg/kg once daily until signs resolve (Merck).${r(1)}</li>
<li>Childhood diarrhoea: ${dr("zinc")} 20 mg once daily for 14 days with ${dr("ors")} (STG).${r(2)}</li>
<li>Acrodermatitis enteropathica: lifelong 1–3 mg/kg/day (Merck).${r(1)}</li>
<li>Diet: meat, fish, eggs, dairy, legumes; soaking/fermenting cereals lowers phytate ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("zinc"), "20 mg OD × 14 days (diarrhoea, STG); 1–3 mg/kg elemental zinc (deficiency, Merck)", "Zinc sulphate 220 mg ≈ 50 mg elemental " + LB.exp()],
["Side effects", "Nausea, metallic taste", "Long-term high doses cause copper deficiency " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["SAM", "Zinc included in therapeutic feeds " + LB.exp()],
["Pregnancy", "Adequate intake prevents LBW/preterm (Merck)"],
["Alcohol, liver disease", "Common deficiency (Merck)"],
["Preterm infants", "Risk of transient deficiency in breastfed preterm babies " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Weaned infant with periorificial rash, diarrhoea, hair loss", "Acrodermatitis enteropathica — zinc trial"],
["Mother stops zinc after 3 days as diarrhoea stopped", "Explain 14 days protects against next episodes"],
["Burns patient with poor healing", "Zinc supplementation"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Stunting, infections", "Merck"],
["Copper deficiency from excess zinc", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Skin and appetite respond within days to weeks; growth over months ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected zinc deficiency", [F.s("Risk + typical signs"), F.a, F.s("Zinc 1–3 mg/kg daily"), F.a, F.d("Improves?"), F.a, F.b([["Yes", F.e("Continue; fix diet/cause")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for serum zinc", "Delay", "Treat clinically (Merck)"],
["Zinc stopped early in diarrhoea", "Less protection", "Full 14 days (STG)"],
["Confusing salt mg with elemental mg", "Under-dosing", "Check label"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Dietary factor that blocks zinc absorption?", "Phytate (Merck).")}
${qa("Intern/MO", "Zinc in child diarrhoea (Bhutan)?", "20 mg OD × 14 days with ORS (STG).")}
${qa("Specialist", "Inheritance of acrodermatitis enteropathica?", "Autosomal recessive (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Zinc deficiency (May 2025). <a href="https://www.merckmanuals.com/professional/nutritional-disorders/mineral-deficiency-and-toxicity/zinc-deficiency" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — acute diarrhoea (zinc sulphate 20 mg OD × 14 days).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025 — zinc sulphate 20 mg tablet.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck zinc deficiency", "<span class='pass'>Read directly</span>", "Features, dose"],
["Bhutan STG/NEML", "<span class='pass'>Read directly</span>", "Diarrhoea dose"],
["Calculator", "<span class='pass'>Tested</span>", "zincdose"]], "qc")}` }
]
});
