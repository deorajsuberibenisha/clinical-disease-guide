/* Vomiting in children: approach — NEW (batch N-229, 22 Dec 2026). Related: ge-child, pyloric-stenosis, intuss-child, acute-abdomen-child, infant-reflux, cyclical-vomiting, dka-child, meningitis-child, icp-child, uti-child. Sources (search summaries): NICE CG84 Diarrhoea and vomiting caused by gastroenteritis in under 5s (2009; NICE recommendations pages, NCBI PDF, NICE pathway): red flags — altered responsiveness, tachypnoea, neck stiffness, bulging fontanelle, non-blanching rash, blood/mucus in stool, bilious vomit, severe/localised abdominal pain; manage as red flags if in doubt; vomiting usually 1–2 days, stops within 3 days in most; ORS only if red flags, no fruit juice/carbonated drinks; emergency transfer if shock; safety-net advice; NICE ESUOM34 (2014) ondansetron off-label — oral ondansetron improves ORS success, concern about worsening diarrhoea. Projectile, other causes, dosing, zinc, WHO categories recalled, marked. Calculator: vomcalc. */
registerPage({
id: "vomiting-child",
title: "Vomiting in children: approach",
subtitle: "Vomiting is common in children. Most is due to acute gastroenteritis (usually 1–2 days, stopping within 3 days), but vomiting may signal surgical, neurological, metabolic or systemic illness. Red flags (NICE CG84 and others): Bilious (green) vomiting, which is malrotation with volvulus until proven otherwise in infants and needs an urgent surgical review; Projectile vomiting at 2–8 weeks (pyloric stenosis); Haematemesis; Severe or localised abdominal pain, distension, or blood or mucus in stool (intussusception); Altered responsiveness, bulging fontanelle, neck stiffness, headache with morning vomiting, or a non-blanching rash; Fast breathing (DKA or acidosis), signs of shock, and vomiting without diarrhoea; Duration over 3 days, and age under 3 months; Assess hydration (WHO/NICE: no, some or severe dehydration) and check glucose and ketones. Management: Treat the cause; For gastroenteritis without red flags: oral rehydration solution in small frequent volumes (5 mL every 1–2 minutes); continue breastfeeding; zinc 10–20 mg daily for 10–14 days in LMICs; early refeeding; A single dose of oral ondansetron (0.15 mg/kg, max 4–8 mg; over 6 months old) improves ORS success and reduces IV need (off-label; may increase diarrhoea); Avoid metoclopramide and promethazine in young children (dystonia, respiratory depression); NG ORS or IV fluids if oral rehydration fails; IV for shock or severe dehydration; Chronic or recurrent vomiting: GORD, cow's milk protein allergy, cyclic vomiting, raised ICP, eosinophilic oesophagitis, pregnancy in adolescents, eating disorders, metabolic disease. Give safety-net advice to families.",
age: "Children", specs: ["paeds","gi","emerg"],
keywords: ["vomiting child","bilious vomiting","projectile vomiting","gastroenteritis vomiting","ondansetron child","oral rehydration","NICE CG84 red flags","malrotation volvulus","intussusception vomiting","dehydration assessment child","cyclic vomiting","raised ICP vomiting"],
related: ["ge-child","pyloric-stenosis","intuss-child","acute-abdomen-child","infant-reflux","cyclical-vomiting","dka-child","meningitis-child","icp-child","uti-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most vomiting is gastroenteritis (stops within 3 days); look for red flags — bilious vomit (volvulus), projectile at 2–8 weeks, blood, abdominal pain, neurological signs, fast breathing, shock; ORS small and often, single-dose ondansetron, IV only if needed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bilious</h4><p>Surgical emergency.</p></div>
<div><h4>Projectile</h4><p>Pyloric stenosis.</p></div>
<div><h4>Duration</h4><p>&gt; 3 days: review.</p></div>
<div><h4>ORS</h4><p>5 mL every 1–2 min.</p></div>
<div><h4>Ondansetron</h4><p>Single dose.</p></div>
<div><h4>Check</h4><p>Glucose, ketones.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Use IMCI dehydration assessment with ORS and zinc at BHUs; refer bilious vomiting, suspected intussusception or pyloric stenosis to a hospital with paediatric surgery (JDWNRH) urgently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Distinguish benign gastroenteritis from emergencies ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vomiting centre stimulated by GI, vestibular, CNS or metabolic triggers.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ondansetron use (off-label); zinc in high-income settings.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Character of vomit, age, diarrhoea, fever, hydration, abdomen, neurology.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastroenteritis, UTI, otitis, pneumonia, meningitis, DKA, obstruction, raised ICP, poisoning.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ketones, electrolytes if IV fluids; urine dipstick/culture.</li><li>Ultrasound (pylorus, intussusception), upper GI contrast for malrotation.</li></ul>
` },

{ id: "staging", title: "Vomiting tool", html: `
<p>Enter age and weight, tick features: the tool flags red flags and dosing.</p>
<div class="calc" data-calc="vomcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Red flags → urgent review.${r(1)}</li><li>ORS, ondansetron.${r(2)}</li><li>Safety-net advice.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ors")}; ${dr("zinc")}; ${dr("ondansetron")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: bilious = emergency; sepsis.</li><li>Adolescents: pregnancy, eating disorder, cannabis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-week-old with green vomit", "Urgent surgical review, contrast study"],["Vomiting, fast breathing, glucose 22", "DKA protocol"],["Morning vomiting + headache", "Neuroimaging"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, electrolyte disturbance, aspiration, Mallory–Weiss tear.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return if red flags; review if &gt; 3 days.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child vomiting", [F.s("Red flags? Hydration?"), F.a, F.d("Red flag present?"), F.b([["Yes", F.e("Urgent assessment/referral")], ["No", F.e("ORS ± ondansetron, safety-net")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling bilious vomit as gastroenteritis", "Volvulus, bowel loss", "Surgical review"],["Missing DKA", "Death", "Check glucose"],["Metoclopramide in infants", "Dystonia", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bilious vomiting in infant?", "Malrotation with volvulus until proven otherwise.")}
${qa("Intern/MO", "Ondansetron dose?", "0.15 mg/kg orally, single dose.")}
${qa("Specialist", "Typical duration of gastroenteritis vomiting?", "1–2 days, stops within 3.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG84. Diarrhoea and vomiting caused by gastroenteritis in under 5s (via search summary). <a href="https://www.nice.org.uk/guidance/cg84/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE ESUOM34. Ondansetron for vomiting in gastroenteritis (via search summary). <a href="https://nice.org.uk/advice/esuom34/chapter/Full-evidence-summary" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE pathway. Diarrhoea and vomiting in children (via search summary). <a href="https://pathways.nice.org.uk/pathways/diarrhoea-and-vomiting-in-children" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Red flags, duration, ORS, ondansetron", "<span class='warn'>Search summary</span>", "NICE"],["Other causes, doses, zinc", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vomcalc"]], "qc")}
` }
]
});
