/* Vitamin E deficiency and ataxia with vitamin E deficiency (AVED) — NEW (batch N-406, 22 Dec 2026). Related: hereditary-ataxias, acute-ataxia-child, cystic-fibrosis, coeliac-malabsorption, neonatal-cholestasis, alagille-syndrome, retinitis-pigmentosa, neuropathy-adult, vitamin-toxicity, subacute-combined-degeneration. Sources (search summaries): GeneReviews AVED (NBK1241 — treatment, dose 800–1500 mg or 40 mg/kg, early treatment prevents/reverses, forms); PMC7947595, PMC9719402, PMC4884265 (TTPA mechanism); MedlinePlus Genetics; NORD (secondary causes — liver, fat metabolism, bile secretion); Karger 2020. Inheritance, onset, clinical features, secondary causes list, lipid ratio, TPGS and abetalipoproteinaemia doses, toxicity recalled, marked. Calculator: vitecalc. */
registerPage({
id: "vitamin-e-deficiency",
title: "Vitamin E deficiency and ataxia with vitamin E deficiency (AVED)",
subtitle: "GeneReviews NBK1241 and reviews (via search summary): AVED from TTPA (α-tocopherol transfer protein) variants — normal intestinal absorption but defective release from liver, causing systemic deficiency; lifelong high-dose oral vitamin E is treatment of choice — 800–1500 mg/day (or 40 mg/kg/day in children); started before symptoms it generally prevents disease; ataxia and intellectual deterioration can reverse if started early; target high-normal plasma levels; RRR- or all-rac-α-tocopherol forms; secondary deficiency from fat malabsorption — liver disease, cholestasis, disorders of fat metabolism and bile secretion. Recalled: AVED autosomal recessive, Friedreich-like — onset 5–15 years, progressive ataxia, areflexia, loss of proprioception and vibration, dysarthria, head titubation, retinitis pigmentosa, but usually without cardiomyopathy/diabetes; secondary causes — cystic fibrosis, cholestatic liver disease (biliary atresia, Alagille), abetalipoproteinaemia, short bowel, preterm infants (haemolytic anaemia); serum vitamin E low (interpret as ratio to total lipids); for cholestasis — water-soluble TPGS form 15–25 IU/kg/day; abetalipoproteinaemia 100–300 IU/kg/day; vitamin E toxicity rare (bleeding with warfarin).",
age: "Children and adolescents (AVED); any age with malabsorption", specs: ["neuro","paeds","gi"],
keywords: ["vitamin e deficiency","ataxia with vitamin e deficiency","aved","ttpa","tocopherol deficiency","friedreich like ataxia","spinocerebellar ataxia vitamin","abetalipoproteinaemia","fat malabsorption neuropathy"],
related: ["hereditary-ataxias","acute-ataxia-child","cystic-fibrosis","coeliac-malabsorption","neonatal-cholestasis","alagille-syndrome","retinitis-pigmentosa","neuropathy-adult","vitamin-toxicity","subacute-combined-degeneration"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or teenager with slowly progressive unsteadiness, lost reflexes and position sense (like Friedreich ataxia), or a patient with long-standing fat malabsorption (cholestasis, cystic fibrosis, short bowel) and ataxia or neuropathy, should have serum vitamin E measured; ataxia with vitamin E deficiency (TTPA) and secondary deficiency are treatable with high-dose vitamin E, which halts and may partly reverse the disease if started early — a rare treatable ataxia not to miss.${r(1,2)}</p>
<div class="glance">
<div><h4>Signs</h4><p>Ataxia, areflexia.</p></div>
<div><h4>Gene</h4><p>TTPA.</p></div>
<div><h4>Secondary</h4><p>Malabsorption.</p></div>
<div><h4>Test</h4><p>Serum vitamin E.</p></div>
<div><h4>Treat</h4><p>High-dose E.</p></div>
<div><h4>Key</h4><p>Treatable ataxia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check vitamin E (via referral labs) in any child with progressive ataxia before labelling it untreatable; children with chronic cholestasis or cystic fibrosis need fat-soluble vitamin supplements including ${dr("vitamin_a")} and vitamin E ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>AVED is rare, more frequent in North Africa and the Mediterranean (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vitamin E protects neuronal membranes from oxidation; deficiency causes degeneration of dorsal columns, spinocerebellar tracts, peripheral nerves and retina.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Doses vary between studies (800–1500 mg/day).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Progressive gait ataxia, dysarthria, areflexia, loss of vibration/position sense.</li><li>Head titubation, dystonia, retinitis pigmentosa.</li><li>Preterm infants: haemolytic anaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Friedreich ataxia", "Cardiomyopathy, diabetes, FXN repeat"],["Abetalipoproteinaemia", "Acanthocytes, very low lipids, steatorrhoea"],["B12 deficiency", "Low B12, anaemia"],["Copper deficiency", "Low copper, cytopenias"],["Spinocerebellar ataxias", "Dominant inheritance"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum α-tocopherol (and ratio to lipids); lipid profile, film for acanthocytes.</li><li>TTPA genetic testing; liver tests, faecal elastase; nerve conduction; eye exam.</li></ul>
` },

{ id: "staging", title: "Vitamin E tool", html: `
<p>Enter level and weight: the tool suggests cause and dose.</p>
<div class="calc" data-calc="vitecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>AVED: vitamin E 800–1500 mg/day (children 40 mg/kg/day) lifelong, with fatty food.${r(1,2)}</li><li>Cholestasis: water-soluble TPGS vitamin E 15–25 IU/kg/day.</li><li>Treat underlying malabsorption; supplement other fat-soluble vitamins.</li><li>Physiotherapy; monitor levels to high-normal.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>High doses may increase bleeding with anticoagulants — monitor INR on warfarin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pre-symptomatic siblings: treat to prevent disease.</li><li>Preterm infants: routine vitamin E in formula.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Friedreich-like ataxia, no cardiomyopathy", "Check vitamin E"],["Cholestatic child, falling", "Vitamin E level; TPGS"],["Poor adherence in teen", "Explain disease progression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Wheelchair dependence, visual loss, dysarthria if untreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Vitamin E levels 6–12 monthly; neurological and eye review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive ataxia/neuropathy", [F.s("Serum vitamin E, lipids"), F.a, F.d("Low vitamin E?"), F.b([["Yes", F.e("Malabsorption vs TTPA → high-dose E")], ["No", F.e("Other ataxia work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking vitamin E in ataxia", "Missed treatable cause", "Routine screen"],["Ignoring lipid levels", "Misread level", "Lipid ratio"],["Stopping supplements", "Progression", "Lifelong therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene in AVED?", "TTPA.")}
${qa("Intern/MO", "Clinical mimic?", "Friedreich ataxia.")}
${qa("Specialist", "AVED dose?", "800–1500 mg/day (40 mg/kg in children).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Ataxia with vitamin E deficiency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1241/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">NORD. Ataxia with vitamin E deficiency (via search summary). <a href="https://rarediseases.org/rare-diseases/ataxia-with-vitamin-e-deficiency" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mechanism, dose, early treatment, secondary causes", "<span class='warn'>Search summary</span>", "GeneReviews/NORD"],["Features, TPGS dose, abetalipoproteinaemia", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vitecalc"]], "qc")}
` }
]
});
