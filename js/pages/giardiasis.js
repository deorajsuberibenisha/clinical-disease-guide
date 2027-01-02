/* Giardiasis. NEW disease (batch N-54, 6 Dec 2026).
   Sources read: Bhutan STG 2024 §8.2.2 Giardiasis (Giardia lamblia; foodborne, waterborne, faecal–oral; incubation 7–14 days;
   diarrhoea, abdominal pain, bloating, belching, flatulence, nausea, vomiting; chronic — loose fatty stools, burping, weight loss,
   malabsorption; signs dehydration, abdominal tenderness; stool for ova, cysts and parasites, stool culture, CBC; metronidazole
   400 mg 8-hourly for 5 days; assess and treat dehydration and malnutrition; food safety, safe sex, handwashing). NEML 2025:
   metronidazole 400 mg tablet and suspension; no tinidazole or nitazoxanide. Merck Manual Professional, Giardiasis (full review May
   2024, updated Oct 2026: Giardia duodenalis; waterborne main source, cysts resist chlorination; childcare, households, untreated
   water, swimming; incubation 1–14 days, average 7; many asymptomatic but pass cysts; watery malodorous diarrhoea, cramps,
   distension, flatulence, eructation; no blood or WBC in stool; acute lasts 1–3 weeks; acquired lactose intolerance; chronic —
   weight loss, failure to thrive in children; post-cure lactose intolerance/IBS/fatigue for weeks to months; stool antigen EIA more
   sensitive than microscopy; microscopy may need repeated exams; 3 negative concentrated stool exams make ongoing infection
   unlikely; tinidazole single dose, metronidazole 5–7 days, secnidazole single dose, nitazoxanide 3 days; failures and resistance
   with any; pregnant women and infants at risk of dehydration; water decontaminated by boiling). FDA labels (DailyMed): Tindamax
   (Dec 2021) giardiasis adult 2 g single dose with food, children > 3 years 50 mg/kg single dose (max 2 g); Alinia (2024)
   nitazoxanide 1–3 y 100 mg, 4–11 y 200 mg, ≥ 12 y 500 mg every 12 h with food for 3 days. CDC clinical pages returned 404/403. */
registerPage({
id: "giardiasis",
title: "Giardiasis",
subtitle: "An intestinal infection with the flagellate Giardia, caught from contaminated water, food or hands. It gives foul, greasy, watery diarrhoea with bloating, wind and burping — no blood — and in some people, especially children, a long-lasting illness with weight loss and poor growth. Metronidazole for 5 days (Bhutan STG) or a single dose of tinidazole cures most.",
age: "All ages; children in nurseries and households, people drinking untreated water", specs: ["medicine", "paeds"],
keywords: ["giardiasis", "giardia", "giardia lamblia", "giardia duodenalis", "giardia intestinalis", "beaver fever", "greasy foul diarrhoea", "bloating burping", "eggy burps", "malabsorption", "travellers diarrhoea", "stool antigen giardia", "tinidazole", "nitazoxanide", "metronidazole"],
related: ["ge-adult", "ge-child", "coeliac-malabsorption", "ibs-adult", "amoebiasis"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of Giardia when watery diarrhoea comes with bloating, foul wind and burping, lasts more than a week, and has no blood (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Spread</h4><p>Water (main source), food, hands, sex involving faecal exposure (Merck; STG).</p></div>
<div><h4>Incubation</h4><p>1–14 days, average 7 (Merck); 7–14 days (STG).</p></div>
<div><h4>Stool</h4><p>Watery, foul, greasy; no blood or pus cells (Merck).</p></div>
<div><h4>Test</h4><p>Stool antigen (more sensitive) or repeated microscopy (Merck).</p></div>
<div><h4>Treat (Bhutan)</h4><p>${dr("metronidazole")} 400 mg 8-hourly × 5 days (STG). Child 5 mg/kg 8-hourly × 5 days (hospital IMNCI).</p></div>
<div><h4>After cure</h4><p>Lactose intolerance can last weeks to months (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §8.2.2 covers giardiasis: stool for ova, cysts and parasites, metronidazole 400 mg 8-hourly for 5 days, and treatment of dehydration and malnutrition. Metronidazole tablets and suspension are on the NEML; tinidazole and nitazoxanide are not. Boil drinking water — Giardia cysts survive routine chlorination (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Organism", "Giardia duodenalis (G. lamblia, G. intestinalis), a flagellated protozoan (Merck)"],
["Infective form", "Cyst — resists chlorination, survives in surface water (Merck)"],
["Site", "Trophozoites attach to duodenum and upper jejunum (Merck)"],
["Settings", "Childcare (nappies), households, untreated stream/well water, swimming, hikers (Merck)"],
["Carriers", "Many have no symptoms but pass infective cysts (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Giardiasis", [F.s("Swallowed cysts"), F.a, F.e("Trophozoites attach to small bowel"), F.a, F.e("Malabsorption of fat and sugar"), F.a, F.b([["Acute", F.ok("Watery diarrhoea 1–3 weeks")], ["Chronic", F.e("Weight loss, poor growth")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck", "FDA label", "This guide"], [
["First drug", "Metronidazole 400 mg 8-hourly × 5 days", "Tinidazole, metronidazole (5–7 days), secnidazole, nitazoxanide", "Tinidazole 2 g once", "Metronidazole (NEML); tinidazole if available"],
["Incubation", "7–14 days", "1–14 (average 7)", "—", "1–14 days"],
["Test", "Stool O/C/P", "Antigen EIA preferred", "—", "Antigen if available, else repeat microscopy"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Features"], [
["Acute", "Watery malodorous diarrhoea, cramps, bloating, flatulence, belching, nausea, vomiting (Merck; STG)"],
["Chronic", "Loose fatty stools, burping, weight loss, malabsorption (STG); failure to thrive in children (Merck)"],
["Signs", "Dehydration, abdominal tenderness (STG)"],
["Absent", "Blood and pus cells in stool (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Amoebiasis", "Blood and mucus, fever"],
["Coeliac disease", "Persists after Giardia cleared; serology"],
["Lactose intolerance", "Can follow giardiasis (Merck)"],
["IBS", "Post-infectious symptoms after cure (Merck)"],
["Bacterial gastroenteritis", "Shorter, fever, blood in dysentery"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Stool antigen (EIA)", "More sensitive than microscopy — preferred (Merck)"],
["Stool microscopy (ova, cysts, parasites)", "Intermittent shedding — repeat; 3 negative concentrated samples make infection unlikely (Merck; STG)"],
["Stool PCR", "Available in some labs (Merck)"],
["CBC", "STG; anaemia in chronic disease"],
["Duodenal sampling", "Seldom needed (Merck)"]])}
` },

{ id: "staging", title: "Giardiasis treatment dose helper", html: `
<p>Enter age and weight; the tool gives the Bhutan metronidazole course (adult dose from the STG, child dose from the hospital IMNCI) and the FDA-label doses of tinidazole and nitazoxanide, with checks for pregnancy and age.</p>
<div class="calc" data-calc="giardiaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Assess and treat dehydration and malnutrition (STG)${r(1)} — see ${dr("ors", "ORS")}; pregnant women and infants dehydrate easily (Merck).</li>
<li><b>Bhutan</b>: ${dr("metronidazole")} 400 mg 8-hourly for 5 days (STG). Child 5 mg/kg 8-hourly for 5 days, never above 400 mg a dose (hospital IMNCI 2024).${r(4)}</li>
<li><b>Alternatives</b> (not on NEML): tinidazole 2 g once with food (children &gt; 3 years 50 mg/kg, max 2 g); nitazoxanide every 12 hours for 3 days (FDA labels).${r(3)}</li>
<li>Avoid alcohol with metronidazole/tinidazole (FDA label: 3 days after tinidazole).</li>
<li>Persisting symptoms: retest — treatment failure and resistance occur with every drug (Merck); consider lactose intolerance.</li>
<li>Prevention: boil water, handwashing, food safety (STG; Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Source / notes"], [
[dr("metronidazole"), "Adult 400 mg 8-hourly × 5 days; child 5 mg/kg 8-hourly × 5 days, never above the adult 400 mg a dose", "Adult: Bhutan STG; Merck 5–7 days; NEML. Child: Bhutan hospital IMNCI 2024; the WHO Pocket Book 2013 gives 7.5 mg/kg × 7 days"],
["Tinidazole", "2 g once with food; child &gt; 3 y 50 mg/kg once (max 2 g)", "FDA label; Merck single dose; not on NEML"],
["Nitazoxanide", "1–3 y 100 mg; 4–11 y 200 mg; ≥ 12 y 500 mg — every 12 h × 3 days", "FDA label; Merck 3 days; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Chronic infection can cause failure to thrive (Merck); nitazoxanide liquid useful (Merck)"],
["Pregnancy", "Dehydration risk (Merck); no drug choice given in sources — specialist advice"],
["Childcare", "Nappy-age children spread it (Merck)"],
["Trekkers", "Boil stream water (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Bloating and diarrhoea 3 weeks after trekking", "Stool antigen/microscopy; treat"],
["Symptoms persist after treatment", "Retest; lactose intolerance or failure (Merck)"],
["Child with poor growth and loose stools", "Stool tests for Giardia; nutrition review"],
["Two microscopy samples negative, still suspicious", "Third sample or antigen test (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Dehydration", "STG; infants, pregnancy (Merck)"],
["Lactose intolerance", "Often; weeks to months (Merck)"],
["Weight loss, malnutrition", "Chronic (STG; Merck)"],
["Failure to thrive", "Children (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review if symptoms persist. Retest stool after treatment if not better; advise lactose reduction for a few weeks if bloating continues (Merck describes lactose intolerance after cure).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Giardia trophozoite", src: "images/giardia-sem.jpg", mod: "Scanning electron micrograph", ctx: "Giardia lamblia", loc: "Single parasite", find: "Pear-shaped trophozoite with several long flagella", interp: "Trophozoites attach to the duodenal and jejunal lining; fat and sugar malabsorption follows (Merck)", by: "CDC Public Health Image Library (PHIL 8698)", page: "https://commons.wikimedia.org/wiki/File:Giardia_lamblia_SEM_8698_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Watery diarrhoea > 7 days, bloating, no blood", [F.e("Assess dehydration; ORS"), F.a, F.e("Stool antigen or microscopy × 3"), F.a, F.d("Giardia found?"), F.a, F.b([["Yes", F.ok("Metronidazole 400 mg (child 5 mg/kg) 8-hourly × 5 days")], ["No", F.e("Other causes: coeliac, IBS, lactose")]]), F.a, F.d("Still unwell?"), F.a, F.e("Retest; alternative drug")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["One negative stool = no Giardia", "Shedding is intermittent", "Repeat or antigen test"],
["Repeated antibiotics for post-Giardia bloating", "Often lactose intolerance", "Retest first"],
["Chlorine only for stream water", "Cysts resist chlorine", "Boil"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is blood typical in Giardia diarrhoea?", "No — no blood or white cells (Merck).")}
${qa("Intern/MO", "Bhutan STG treatment?", "Metronidazole 400 mg 8-hourly for 5 days; child 5 mg/kg 8-hourly for 5 days (hospital IMNCI).")}
${qa("Specialist", "Most sensitive routine stool test?", "Antigen EIA (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.2.2 Giardiasis. National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Giardiasis. Reviewed May 2024, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/giardiasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">US FDA labels via DailyMed: Tindamax (tinidazole), revised Dec 2021; Alinia (nitazoxanide), updated Mar 2024. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0d01539-8413-4703-94cc-d221918630a1" target="_blank" rel="noopener">dailymed.nlm.nih.gov</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Hospital Based Integrated Management of Neonatal and Childhood Illness (IMNCI), 3rd ed. October 2024: persistent diarrhoea, giardiasis. <a href="https://moh.gov.bt/wp-content/uploads/2025/01/Hospital-Based-IMNCI-3rd-edition-2024.pdf" target="_blank" rel="noopener">moh.gov.bt</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "§8.2.2"],
["Merck", "<span class='pass'>Read directly</span>", "2024/2026"],
["FDA labels", "<span class='pass'>Read directly</span>", "Tinidazole, nitazoxanide"],
["CDC", "<span class='unv'>Not read</span>", "404/403"],
["Metronidazole dose, adult", "<span class='unv'>1 source</span>", "STG (Merck gives duration only)"],
["Metronidazole dose, child", "<span class='pass'>Checked</span>", "Hospital IMNCI 2024, giardiasis passage only; WHO Pocket Book 2013 differs (7.5 mg/kg × 7 days)"],
["Calculator", "<span class='pass'>Tested</span>", "giardiaplan"]], "qc")}` }
]
});
