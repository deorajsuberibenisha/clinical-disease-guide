/* Tropical sprue — NEW (batch N-387, 22 Dec 2026). Related: coeliac-malabsorption, chronic-diarrhoea-adult, giardiasis, travellers-diarrhoea, folate-deficiency, vitamin-b12-deficiency, soil-transmitted-helminths-adult, eosinophilic-gastroenteritis, exocrine-pancreatic-insufficiency, weight-loss-child. Sources (search summaries): MSD/Merck Manual tropical sprue (biopsy, coeliac serology negative, tetracycline/doxycycline 3–6 months + folate, B12, 4-week non-response, 20% relapse, India decline); StatPearls tropical sprue (NBK567742); Harvard Health; "A perspective on tropical sprue" (PubMed 11470001); PMC2929410. Clinical features, pathology, aetiology hypothesis, differentials, doses, pregnancy caution recalled, marked. Calculator: tscalc. */
registerPage({
id: "tropical-sprue",
title: "Tropical sprue",
subtitle: "MSD/Merck Manual, StatPearls, Harvard Health and 2001 perspective (via search summary): acquired malabsorption in residents of or visitors (usually > 1 month) to tropical regions including India and South Asia; confirmed by small-bowel biopsy after excluding coeliac disease (negative tTG/EMA) and parasites; folate then B12 deficiency develop over months to years; treatment tetracycline or doxycycline for 3–6 months plus folic acid (co-trimoxazole alternative), B12 injections when deficient; no response after 4 weeks suggests another diagnosis; about 20% relapse in tropical residents; incidence in India declining. Recalled: chronic diarrhoea/steatorrhoea, weight loss, glossitis, megaloblastic anaemia, oedema (hypoalbuminaemia); villous blunting (less than coeliac), involvement of ileum (B12) and jejunum; post-infectious bacterial overgrowth hypothesis; differentials — giardiasis, HIV enteropathy, intestinal TB, coeliac, Crohn, chronic pancreatitis; tetracycline 250 mg four times daily, doxycycline 100 mg twice daily, folic acid 5 mg daily; avoid tetracyclines in pregnancy and young children;",
age: "Adults and children in or returning from the tropics", specs: ["gi","id"],
keywords: ["tropical sprue","tropical malabsorption","chronic diarrhoea tropics","megaloblastic anaemia diarrhoea","post-infective malabsorption","tropical enteropathy","folate deficiency diarrhoea","sprue"],
related: ["coeliac-malabsorption","chronic-diarrhoea-adult","giardiasis","travellers-diarrhoea","folate-deficiency","vitamin-b12-deficiency","soil-transmitted-helminths-adult","eosinophilic-gastroenteritis","exocrine-pancreatic-insufficiency","weight-loss-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic diarrhoea with weight loss and anaemia (from folate and later vitamin B12 deficiency) in someone living in or returning from South Asia or other tropical areas, after infections, coeliac disease and parasites have been excluded, is tropical sprue — confirm with duodenal biopsy if possible, and treat with doxycycline or tetracycline for 3–6 months plus folic acid (and B12 if low); no improvement in 4 weeks means look for another cause.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Tropics, S Asia.</p></div>
<div><h4>Signs</h4><p>Diarrhoea, weight loss.</p></div>
<div><h4>Blood</h4><p>Megaloblastic.</p></div>
<div><h4>Exclude</h4><p>Coeliac, parasites.</p></div>
<div><h4>Treat</h4><p>Doxy + folate.</p></div>
<div><h4>Length</h4><p>3–6 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chronic diarrhoea with megaloblastic anaemia should prompt stool tests for Giardia and worms, coeliac serology if available, and endoscopy with duodenal biopsy at JDWNRH; tropical sprue responds to doxycycline and folic acid, both on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Endemic in parts of South Asia, Southeast Asia and the Caribbean; becoming less common (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Probably persistent post-infectious small bowel bacterial colonisation causing villous atrophy throughout small bowel and impaired absorption of folate (jejunum) and B12 (ileum).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration of antibiotics; role of empirical treatment without biopsy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chronic diarrhoea, steatorrhoea, bloating.</li><li>Weight loss, fatigue, glossitis, angular cheilitis.</li><li>Pallor, oedema.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giardiasis, coeliac disease, intestinal TB, HIV enteropathy, Crohn disease, SIBO, chronic pancreatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC (macrocytosis), folate, B12, albumin.</li><li>Stool microscopy ×3, Giardia antigen; tTG-IgA; HIV.</li><li>Duodenal biopsy; D-xylose test if available.</li></ul>
` },

{ id: "staging", title: "Sprue tool", html: `
<p>Enter details: the tool assesses likelihood and treatment.</p>
<div class="calc" data-calc="tscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Doxycycline 100 mg twice daily (or tetracycline) for 3–6 months.${r(1,2)}</li><li>Folic acid 5 mg daily; B12 injections if deficient.</li><li>Nutritional support; treat other deficiencies.</li><li>Reassess at 4 weeks.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("doxycycline")}; ${dr("tetracycline")}; ${dr("folic_acid")}; ${dr("vitamin_b12")}; ${dr("cotrimoxazole")} alternative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy and children &lt; 8 years: avoid tetracyclines — co-trimoxazole and folate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Returned volunteer, diarrhoea 3 months, macrocytosis", "Stools, tTG, biopsy, doxycycline + folate"],["No response at 4 weeks", "Reconsider diagnosis"],["Relapse after treatment", "Repeat course"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Megaloblastic anaemia, malnutrition, neuropathy (B12).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb, folate, B12, weight at 1 and 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic diarrhoea, tropics", [F.s("Stools, tTG, folate/B12"), F.a, F.d("Biopsy villous atrophy, coeliac negative?"), F.b([["Yes", F.e("Doxycycline + folate 3–6 months")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Folate only", "Relapse", "Add antibiotic"],["Missing coeliac", "Wrong treatment", "Serology"],["Too short course", "Relapse", "3–6 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Deficiency first?", "Folate.")}
${qa("Intern/MO", "Treatment?", "Tetracycline/doxycycline plus folic acid.")}
${qa("Specialist", "Duration?", "3–6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Tropical sprue (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/tropical-sprue" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls — Tropical sprue (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK567742/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment, relapse", "<span class='warn'>Search summary</span>", "Manuals"],["Pathology, differentials, doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tscalc"]], "qc")}
` }
]
});
