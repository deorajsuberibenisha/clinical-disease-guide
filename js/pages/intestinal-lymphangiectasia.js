/* Primary intestinal lymphangiectasia (Waldmann disease) — NEW (batch N-419, 22 Dec 2026). Related: protein-losing-enteropathy, hypoalbuminaemia-approach, chylous-ascites, chylothorax, lymphoedema, coeliac-malabsorption, primary-immunodeficiency, ascites-approach, non-hodgkin-lymphoma, oedema-adult. Sources (search summaries): Vignes & Bellanger Orphanet J Rare Dis 2008 (PubMed 18294365, PMC2288596 — definition, diagnosis, low-fat MCT diet cornerstone, resection segmental); AMBOSS (supplementation, octreotide, mTOR inhibitors, oedema mechanism); French PNDS 2025 (PMC12247264); PubMed 33505146 (adult case review); PMC7789053. Age of onset, features, lab findings, endoscopic appearance, secondary causes, complications including lymphoma, albumin/diuretic, tranexamic acid, IVIG recalled, marked. Calculator: pilcalc. */
registerPage({
id: "intestinal-lymphangiectasia",
title: "Primary intestinal lymphangiectasia (Waldmann disease)",
subtitle: "Reviews and French PNDS (via search summary): rare disorder of unknown cause — dilated intestinal lymphatics leak lymph (protein, lymphocytes, fat) causing protein-losing enteropathy; diagnosis by endoscopy with biopsy histology; capsule endoscopy if endoscopy non-contributory; low-fat diet with medium-chain triglyceride (MCT) supplementation is the cornerstone; high protein, essential fatty acids and fat-soluble vitamins; octreotide (somatostatin analogue) and mTOR inhibitors for diffuse refractory disease; resection for rare segmental disease; oedema from low oncotic pressure; French PNDS 2025 — prolonged strict low-fat diet with MCT and fat-soluble vitamins, chronic disease. Recalled: usually presents before 3 years (can be adult); bilateral lower limb oedema, ascites, pleural/pericardial (chylous) effusions, diarrhoea, steatorrhoea, growth failure; labs — low albumin, low IgG/IgA/IgM, lymphopenia (T cells), low calcium, raised faecal alpha-1-antitrypsin clearance; endoscopy — white villi (\"snowflake\"), scattered white spots (better after fatty meal); secondary causes to exclude — constrictive pericarditis, right heart failure/Fontan, lymphoma, Whipple, TB, Crohn's, SLE, retroperitoneal fibrosis; complications — infections, B-cell lymphoma risk (long-term), thrombosis, hypocalcaemic tetany; albumin infusion for symptomatic severe hypoalbuminaemia with diuretic; tranexamic acid (antiplasmin) reported; IVIG for infections with low IgG.",
age: "Children (and adults)", specs: ["gi","paeds","medicine"],
keywords: ["intestinal lymphangiectasia","waldmann disease","primary intestinal lymphangiectasia","protein losing enteropathy lymphatic","hypoalbuminaemia lymphopenia oedema","chylous ascites child","low fat mct diet","lymphangiectasia octreotide"],
related: ["protein-losing-enteropathy","hypoalbuminaemia-approach","chylous-ascites","chylothorax","lymphoedema","coeliac-malabsorption","primary-immunodeficiency","ascites-approach","non-hodgkin-lymphoma","oedema-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child (or adult) with swelling of the legs, low albumin, low lymphocyte count and low immunoglobulins — often with diarrhoea, ascites or chylous effusions — may have intestinal lymphangiectasia, a leak of lymph into the gut; confirm protein loss (faecal alpha-1-antitrypsin) and dilated lymphatics on endoscopy and biopsy, exclude heart and other secondary causes, and treat lifelong with a strict low-fat diet with MCT oil and fat-soluble vitamins, adding octreotide for refractory disease.${r(1,2)}</p>
<div class="glance">
<div><h4>Leak</h4><p>Lymph into gut.</p></div>
<div><h4>Labs</h4><p>↓Alb, ↓lymph.</p></div>
<div><h4>Scope</h4><p>White villi.</p></div>
<div><h4>Diet</h4><p>Low fat + MCT.</p></div>
<div><h4>Refractory</h4><p>Octreotide.</p></div>
<div><h4>Exclude</h4><p>Heart causes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with unexplained oedema and hypoalbuminaemia without proteinuria should be investigated at JDWNRH (endoscopy, echo); dietitian support for a low-fat MCT diet is essential; ${dr("octreotide")} is available for refractory cases ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; most diagnosed in early childhood (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Congenital malformation/obstruction of intestinal lymphatics raises lymphatic pressure; lacteals rupture and leak protein, lymphocytes and chylomicrons into the lumen.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of octreotide vs mTOR inhibitors; evidence mostly case series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pitting oedema (often asymmetric), ascites, effusions.</li><li>Diarrhoea, steatorrhoea, growth failure.</li><li>Recurrent infections; tetany (low calcium).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Nephrotic syndrome", "Heavy proteinuria"],["Constrictive pericarditis/Fontan", "Raised JVP, echo"],["Coeliac disease", "tTG positive, villous atrophy"],["Crohn's disease", "Inflammation, ulcers"],["Malnutrition", "Diet history, no lymphopenia"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Albumin, immunoglobulins, lymphocytes, calcium; urine protein (negative).</li><li>Faecal alpha-1-antitrypsin.</li><li>Endoscopy with biopsy; capsule endoscopy; echo.</li></ul>
` },

{ id: "staging", title: "Lymphangiectasia tool", html: `
<p>Enter albumin and lymphocytes: the tool suggests next steps.</p>
<div class="calc" data-calc="pilcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Strict low-fat, high-protein diet with MCT; fat-soluble vitamins (${dr("cholecalciferol")}).${r(1,2)}</li><li>Refractory: ${dr("octreotide")}; mTOR inhibitor (specialist).</li><li>Severe oedema: ${dr("albumin")} with ${dr("furosemide")}.</li><li>Segmental disease: resection.</li><li>Infections with low IgG: consider ${dr("ivig")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Calcium supplements if hypocalcaemic; monitor vitamin levels.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: oedema worsens; dietitian.</li><li>Adults: long-term lymphoma surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tetany", "IV calcium, magnesium, vitamin D"],["Massive ascites", "Diet, albumin/diuretic, paracentesis"],["Poor diet adherence", "Dietitian, MCT formulas"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infections, thrombosis, growth failure, lymphoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly labs and growth; dietitian.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Oedema + low albumin, no proteinuria", [F.s("Faecal A1AT, lymphocytes, echo"), F.a, F.d("Endoscopy: dilated lymphatics?"), F.b([["Yes", F.e("PIL: low-fat MCT diet")], ["No", F.e("Other PLE causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking urine protein", "Wrong diagnosis", "Urine dipstick/PCR"],["Missing cardiac cause", "Treatable cause missed", "Echo"],["Stopping diet when well", "Relapse", "Lifelong diet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key lab triad?", "Low albumin, low lymphocytes, low immunoglobulins.")}
${qa("Intern/MO", "Mainstay of treatment?", "Low-fat diet with MCT.")}
${qa("Specialist", "Long-term cancer risk?", "Lymphoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Primary intestinal lymphangiectasia (Waldmann disease) review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18294365/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">French national diagnosis and care protocol (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12247264/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diet, diagnosis, octreotide, resection", "<span class='warn'>Search summary</span>", "Reviews/PNDS"],["Labs, secondary causes, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pilcalc"]], "qc")}
` }
]
});
