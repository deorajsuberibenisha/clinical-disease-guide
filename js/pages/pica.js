/* Pica — NEW (batch N-384, 22 Dec 2026). Related: iron-deficiency-without-anaemia, anaemia-child, anaemia-preg, lead-poisoning, zinc-deficiency, toxocariasis, bezoar, autism-spectrum-disorder, intellectual-disability-adult, eating-disorders. Sources (search summaries): StatPearls/NCBI Bookshelf pica (NBK532242); 2016 Expert Rev Hematol "Pica as a manifestation of iron deficiency" (PubMed 27701928); MedlinePlus pica; JABFM pica review; PMC1579989 behavioural therapy review. DSM-5 criteria, substances, associations, dental and parasitic complications recalled, marked. Calculator: picacalc. */
registerPage({
id: "pica",
title: "Pica",
subtitle: "StatPearls/NCBI Bookshelf, MedlinePlus, JABFM review and 2016 Expert Review of Hematology (via search summary): persistent eating of non-food substances; strongly associated with iron deficiency — ice eating (pagophagia) most closely linked, and iron therapy usually cures it; pregnant women and preadolescents at highest risk; geophagia (earth/clay) partly cultural; complications — lead poisoning (clay, paint), parasites from soil, hypokalaemia from clay, bowel obstruction/bezoars; evaluation — haemoglobin and iron studies, blood lead in children eating paint/soil, stool for ova and parasites, zinc and electrolytes; management — correct iron/zinc deficiency, reduce access/offer substitutes, behavioural therapy (≥ 80% reduction in 25 of 26 studies); often resolves in pregnancy and childhood but can persist for years in intellectual disability. Recalled: DSM-5 — at least 1 month, developmentally inappropriate (normal mouthing under 2 years), not culturally sanctioned; common substances — soil, clay, chalk, ice, paper, hair (trichobezoar), starch, paint chips, raw rice; associated autism, intellectual disability, schizophrenia, neglect; dental damage; toxocariasis;",
age: "Children (over 2 years), pregnant women, adults with intellectual disability", specs: ["paeds","psych","obg","medicine"],
keywords: ["pica","eating soil","eating clay","geophagia","pagophagia","ice eating","eating chalk","eating paint","eating mud child","eating non-food","amylophagia starch","eating raw rice","trichophagia"],
related: ["iron-deficiency-without-anaemia","anaemia-child","anaemia-preg","lead-poisoning","zinc-deficiency","toxocariasis","bezoar","autism-spectrum-disorder","intellectual-disability-adult","eating-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pica is the persistent eating of things that are not food — soil, clay, chalk, ice, paint chips, paper, hair or raw rice — beyond the toddler mouthing stage; it is common in pregnancy, in children and in people with intellectual disability or autism, and it is often a sign of iron deficiency (especially ice craving), which iron treatment usually cures; check haemoglobin and iron, test children eating soil or paint for lead and worms, and add behavioural support and safe substitutes.${r(1,2)}</p>
<div class="glance">
<div><h4>What</h4><p>Non-food eating ≥ 1 month.</p></div>
<div><h4>Who</h4><p>Pregnancy, children, ID.</p></div>
<div><h4>Cause</h4><p>Iron deficiency.</p></div>
<div><h4>Test</h4><p>Hb, ferritin, lead, stool.</p></div>
<div><h4>Treat</h4><p>Iron + behaviour.</p></div>
<div><h4>Danger</h4><p>Lead, obstruction.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, soil and clay eating by children and pregnant women is common and usually reflects iron deficiency and worm infestation; give iron, deworming with albendazole as per national programme, and ask about chewing of soil, ash, chalk or uncooked rice at antenatal and child visits ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reported in up to a quarter or more of pregnant women in some low-income settings (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Iron (and zinc) deficiency may alter appetite through brain dopamine pathways; cultural, sensory and developmental factors contribute.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether pica causes iron deficiency (clay binds iron) or results from it — probably both.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Craving and eating ice, soil, clay, chalk, paper, starch, hair.</li><li>Anaemia symptoms; abdominal pain, constipation.</li><li>Lead toxicity (irritability, developmental delay), worms.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Normal mouthing (< 2 years), cultural practice, OCD, psychosis, child neglect, trichotillomania with trichophagia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, ferritin; zinc, electrolytes (potassium).</li><li>Blood lead in children (paint, soil, clay).</li><li>Stool for ova and parasites; abdominal X-ray if obstruction suspected.</li></ul>
` },

{ id: "staging", title: "Pica tool", html: `
<p>Enter details: the tool suggests tests and treatment.</p>
<div class="calc" data-calc="picacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat iron deficiency (oral iron 3 months after Hb normalises).${r(1,2)}</li><li>Deworm; treat lead poisoning per its chapter.</li><li>Reduce access, supervise, offer safe substitutes (crunchy foods, sugar-free gum).</li><li>Behavioural therapy for intellectual disability/autism.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ferrous")}; ${dr("albendazole")}; ${dr("zinc")} if deficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: iron, counsel about clay (lead, parasites, iron binding).</li><li>Intellectual disability: long-term behavioural plan, watch for obstruction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pregnant woman eating ice daily", "Check ferritin, give iron"],["Child eating wall paint chips", "Blood lead, remove source"],["Adult with ID, vomiting, eats cloth", "X-ray for obstruction/bezoar"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lead poisoning, parasitic infection, bezoar/obstruction, dental wear, hypokalaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb/ferritin after iron; resolution of cravings.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Non-food eating", [F.s("Hb, ferritin, lead, stool"), F.a, F.d("Deficiency or toxicity?"), F.b([["Yes", F.e("Iron/zinc, deworm, chelate")], ["No", F.e("Behavioural plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about cravings", "Missed iron deficiency", "Ask in antenatal visits"],["Skipping lead test", "Toxicity", "Lead level in soil/paint eaters"],["Shaming patient", "Concealment", "Non-judgemental approach"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pica most linked to iron deficiency?", "Pagophagia (ice eating).")}
${qa("Intern/MO", "Tests in a child eating soil?", "FBC, ferritin, lead, stool for parasites.")}
${qa("Specialist", "DSM-5 duration?", "At least 1 month.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls — Pica (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK532242/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Pica as a manifestation of iron deficiency (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27701928/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Iron link, complications, tests, therapy", "<span class='warn'>Search summary</span>", "Reviews"],["DSM-5, substances", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "picacalc"]], "qc")}
` }
]
});
