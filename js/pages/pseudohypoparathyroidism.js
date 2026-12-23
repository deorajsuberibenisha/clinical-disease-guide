/* Pseudohypoparathyroidism (PTH resistance) — NEW (batch N-171, 22 Dec 2026). Related: calcium-adult, hyperparathyroidism, thyroid-child, obesity-child, rickets-child, neoseizure-child, fibrous-dysplasia, phosphate-disorders. Sources (search summaries): Mantovani G, et al. Diagnosis and management of pseudohypoparathyroidism and related disorders: first international Consensus Statement. Nat Rev Endocrinol 2018 (PubMed 29959430; 37 experts, 13 countries; ESE/ESPE): diagnosis on major criteria — PTH resistance, ectopic ossification, brachydactyly, early-onset obesity — confirmed by molecular analysis; disorders due to PTH/PTHrP pathway defects (iPPSD terminology). Albright 1942. 2020 practical tool (Horm Res Paediatr, PubMed 32756064): timing of interventions, screening endocrine deficits. Treatment with active vitamin D aiming PTH upper-normal, TSH resistance, GHRH resistance, maternal vs paternal inheritance, PPHP recalled, marked. Calculator: phpcheck. */
registerPage({
id: "pseudohypoparathyroidism",
title: "Pseudohypoparathyroidism (PTH resistance)",
subtitle: "Pseudohypoparathyroidism is a group of disorders of PTH/PTHrP signalling, mostly involving GNAS. The kidney resists PTH, giving low calcium, high phosphate and high PTH. Some types have Albright hereditary osteodystrophy: short stature, round face, short 4th and 5th metacarpals, subcutaneous ossification and early obesity. Some also have resistance to TSH and other hormones. Confirm with genetic testing. Treat with calcitriol and calcium, keeping PTH down to near normal.",
age: "Children and adults", specs: ["endo","paeds"],
keywords: ["pseudohypoparathyroidism","PHP","PTH resistance","Albright hereditary osteodystrophy","AHO","iPPSD","GNAS","pseudopseudohypoparathyroidism","brachydactyly","hypocalcaemia high PTH","short fourth metacarpal"],
related: ["calcium-adult","hyperparathyroidism","thyroid-child","obesity-child","rickets-child","neoseizure-child","fibrous-dysplasia","phosphate-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnosis on PTH resistance, ectopic ossification, brachydactyly, early obesity — confirmed genetically;${r(1)} screen for other hormone resistance.${r(2)}</p>
<div class="glance">
<div><h4>Labs</h4><p>Low Ca, high PO₄, high PTH.</p></div>
<div><h4>Body</h4><p>AHO features.</p></div>
<div><h4>Other</h4><p>TSH resistance.</p></div>
<div><h4>Gene</h4><p>GNAS.</p></div>
<div><h4>Treat</h4><p>Calcitriol + Ca.</p></div>
<div><h4>Goal</h4><p>PTH near normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>PTH and calcium tests are at JDWNRH; genetic testing is sent abroad ${LB.loc()}. Consider PHP in a child with hypocalcaemic seizures, high phosphate and normal kidney function ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>PHP1A (maternal GNAS loss-of-function, AHO + multiple hormone resistance); PHP1B (imprinting defect, mainly renal PTH resistance); PPHP (paternal allele — AHO without hormone resistance) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Hypocalcaemia: tetany, cramps, seizures, prolonged QT, cataracts, basal ganglia calcification.</li><li>AHO: short stature, round face, brachydactyly (4th/5th metacarpals), subcutaneous ossifications, early obesity, learning difficulty.${r(1)}</li><li>TSH resistance (raised TSH, often from infancy), gonadotropin and GHRH resistance.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification is moving from PHP subtypes to the iPPSD framework.${r(1)}</p>
` },

{ id: "presentation", title: "Differential", html: `
<p>Hypoparathyroidism (low PTH), vitamin D deficiency (low phosphate), CKD (high phosphate, high PTH, low eGFR), hypomagnesaemia.</p>
` },

{ id: "ddx", title: "Investigations", html: `
<ul><li>Calcium, phosphate, PTH, 25-OH vitamin D, magnesium, creatinine.</li><li>TSH, FT4; growth assessment; hand X-ray.</li><li>GNAS testing/methylation analysis.${r(1)}</li></ul>
` },

{ id: "invest", title: "Typical biochemistry", html: `
${tbl(["Condition", "Calcium", "Phosphate", "PTH"], [["Pseudohypoparathyroidism", "Low", "High", "High"],["Hypoparathyroidism", "Low", "High", "Low"],["Vitamin D deficiency", "Low/normal", "Low", "High"],["CKD", "Low/normal", "High", "High"]])}
` },

{ id: "staging", title: "PHP checker", html: `
<p>Enter labs and tick features: the tool suggests the diagnosis.</p>
<div class="calc" data-calc="phpcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Active vitamin D (calcitriol) ± calcium; aim normal calcium and PTH near upper normal, avoid hypercalciuria ${LB.exp()}.</li><li>Treat vitamin D deficiency; levothyroxine for TSH resistance.</li><li>Growth hormone in selected children; obesity prevention.${r(2)}</li><li>Acute hypocalcaemia: IV calcium gluconate.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("calcitriol")}; ${dr("calcium_carbonate")}; ${dr("calcium_gluconate")} for acute symptomatic hypocalcaemia; ${dr("thyroxine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: calcitriol needs may fall (placental production) — monitor closely.</li><li>Infants: TSH elevation may precede hypocalcaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen seizure, Ca 1.6, PO₄ high, PTH high, normal eGFR", "PHP — IV calcium, then calcitriol; genetic testing"],["Child with AHO, normal calcium", "PPHP or early PHP1A — monitor calcium, TSH"],["Mother with PHP1A planning pregnancy", "Genetic counselling (maternal transmission)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, cataracts, basal ganglia calcification, nephrocalcinosis from overtreatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium, phosphate, PTH, urine calcium every 6–12 months; growth, weight, thyroid.${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low calcium, high phosphate", [F.s("PTH level"), F.a, F.d("PTH high and eGFR normal?"), F.b([["Yes", F.e("PTH resistance — PHP; genetic test")], ["No", F.e("Low PTH = hypoparathyroidism; low eGFR = CKD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as hypoparathyroidism without PTH", "Missed diagnosis", "Measure PTH"],["Over-treating to high-normal calcium", "Hypercalciuria", "Target PTH near normal"],["Ignoring TSH resistance", "Untreated hypothyroidism", "Check TSH"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PTH in pseudohypoparathyroidism?", "High (resistance).")}
${qa("Intern/MO", "AHO hand sign?", "Short 4th/5th metacarpals.")}
${qa("Specialist", "Which parental allele causes PHP1A?", "Maternal GNAS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mantovani G, et al. Diagnosis and management of pseudohypoparathyroidism and related disorders: first international Consensus Statement. Nat Rev Endocrinol 2018 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29959430/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Practical tool for PHP and related disorders. Horm Res Paediatr 2020 (PubMed 32756064) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32756064/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consensus criteria, iPPSD, follow-up tool", "<span class='warn'>Search summary</span>", "Nat Rev Endocrinol"],["Subtypes, treatment targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "phpcheck"]], "qc")}
` }
]
});
