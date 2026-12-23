/* Short bowel syndrome and intestinal failure — NEW (batch N-174, 22 Dec 2026). Related: stoma-care, crohns-adult, mesenteric-ischaemia, nutrition-adult, central-line-infection, central-venous-catheter, abdominal-wall-child, sibo, stones-adult, gallstones-adult. Sources (search summaries): ESPEN guidelines on chronic intestinal failure in adults 2016 (Clin Nutr 35:247) and 2023 update (149 recommendations; IF centres, fistulas, pregnancy, transition): HPN, intestinal rehabilitation, medical therapy, surgery, transplant; most evidence low but two-thirds strong. ESPEN 2015 definition and classification of IF (functional types I–III). MDT evaluation 2023: high-output and absorption strategies least defined. Pironi 2024 teduglutide review (Nutr Clin Pract). Length thresholds, jejunostomy vs colon-in-continuity, PPI/loperamide/codeine dosing, St Mark's ORS, hypotonic fluid restriction, oxalate stones, D-lactic acidosis, gallstones, IFALD recalled, marked. Calculator: sbscheck. */
registerPage({
id: "short-bowel-syndrome",
title: "Short bowel syndrome and intestinal failure",
subtitle: "Short bowel syndrome is malabsorption after extensive small bowel resection, typically leaving less than 200 cm. Causes include Crohn's disease, mesenteric ischaemia, volvulus, trauma and, in children, NEC or gastroschisis. It causes high output, dehydration, electrolyte loss and malnutrition. Management covers fluid strategy (restrict hypotonic fluid, use oral rehydration solution), anti-diarrhoeals and antisecretory drugs, diet, parenteral support, and the GLP-2 analogue teduglutide. Care is best delivered in a specialist intestinal failure centre.",
age: "Adults and children", specs: ["gi","surg","medicine"],
keywords: ["short bowel syndrome","intestinal failure","high output stoma","bowel resection malabsorption","home parenteral nutrition","teduglutide","intestinal rehabilitation","jejunostomy","oral rehydration solution St Mark's","ESPEN intestinal failure"],
related: ["stoma-care","crohns-adult","mesenteric-ischaemia","nutrition-adult","central-line-infection","central-venous-catheter","abdominal-wall-child","sibo","stones-adult","gallstones-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ESPEN covers HPN, rehabilitation, medical therapy, surgery and transplant;${r(1,2)} manage in an intestinal failure centre;${r(2)} control output with fluid strategy and drugs ${LB.exp()}.</p>
<div class="glance">
<div><h4>Length</h4><p>&lt; 200 cm SB.</p></div>
<div><h4>Output</h4><p>Jejunostomy highest.</p></div>
<div><h4>Fluid</h4><p>Limit hypotonic, ORS.</p></div>
<div><h4>Drugs</h4><p>PPI, loperamide.</p></div>
<div><h4>Support</h4><p>PN if needed.</p></div>
<div><h4>Adapt</h4><p>Teduglutide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Home parenteral nutrition is not available locally; maximise oral/enteral strategy (ORS, loperamide, PPI, diet) and refer for intestinal failure care abroad when PN-dependent ${LB.loc()}. ORS (WHO) can be modified with extra salt for jejunostomy patients ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Intestinal failure: reduced gut function below the minimum needed for absorption, requiring IV supplementation (types I acute, II prolonged acute, III chronic).${r(3)}</p>
` },

{ id: "patho", title: "Anatomy matters", html: `
${tbl(["Type", "Features"], [["End jejunostomy", "High output, sodium/magnesium loss, often PN-dependent"],["Jejuno-colic anastomosis", "Colon salvages energy and fluid; oxalate stones, D-lactic acidosis"],["Jejuno-ileo-colic (ileocaecal valve kept)", "Best adaptation"]])}
<p>${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>High-output and drug-absorption strategies are least standardised.${r(4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>High stoma/stool output, thirst, dehydration, AKI, weight loss, low Na/K/Mg, B12 and fat-soluble vitamin deficiency.</p>
` },

{ id: "ddx", title: "Differential of high output", html: `
<p>Sepsis, partial obstruction, C. difficile, SIBO, drug causes (prokinetics, metoclopramide withdrawal), recurrent Crohn's.</p>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Measured output, urine sodium (&lt; 20 mmol/L = depletion), weight, electrolytes, magnesium, renal function.</li><li>Remaining bowel length (operation notes), colon presence.</li><li>Micronutrients: B12, folate, vitamins A/D/E/K, zinc, selenium, iron.</li></ul>
` },

{ id: "staging", title: "SBS output tool", html: `
<p>Enter output and details: the tool gives fluid and drug actions.</p>
<div class="calc" data-calc="sbscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Restrict hypotonic oral fluids (&lt; 1 L/day) and give glucose-electrolyte ORS (Na ≥ 90 mmol/L) ${LB.exp()}.</li><li>Loperamide before meals (high doses may be needed), codeine; PPI to reduce gastric secretion; octreotide in refractory cases.</li><li>Diet: frequent meals; with colon — high complex carbohydrate, low oxalate, moderate fat; without colon — higher fat acceptable.</li><li>Parenteral nutrition/fluids if needed; line care to prevent CRBSI.${r(1)}</li><li>Teduglutide (GLP-2) to reduce PN needs in selected patients.${r(5)}</li><li>Surgery: bowel lengthening, restore continuity; intestinal transplant.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("loperamide")}; ${dr("omeprazole")}; ${dr("octreotide")}; ${dr("vitamin_b12")}; magnesium replacement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: intestinal rehabilitation programmes after NEC/gastroschisis.</li><li>Pregnancy: PN adjustments, specialist care.${r(2)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Jejunostomy output 3 L/day, drinking water", "Restrict hypotonic fluids, ORS, loperamide + PPI"],["Fever and rigors on HPN", "CRBSI until proven otherwise"],["Confusion, metabolic acidosis, colon in continuity", "D-lactic acidosis — reduce carbohydrate, antibiotics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration/AKI, electrolyte disorders, CRBSI, liver disease (IFALD), gallstones, oxalate kidney stones, metabolic bone disease, D-lactic acidosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Intestinal failure team; regular bloods, weight, bone density, micronutrients.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High output after resection", [F.s("Measure output, urine Na, electrolytes"), F.a, F.d("Output &gt; 1.5–2 L/day or Na depletion?"), F.b([["Yes", F.e("Restrict hypotonic fluid, ORS, loperamide, PPI; IV fluids if AKI")], ["No", F.e("Diet, micronutrients, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Encouraging lots of water", "More sodium loss", "ORS, restrict hypotonic"],["Standard loperamide doses", "Ineffective", "Titrate, give before meals"],["Ignoring magnesium", "Refractory hypokalaemia", "Check Mg"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical residual length in SBS?", "&lt; 200 cm small bowel.")}
${qa("Intern/MO", "Why restrict water?", "Hypotonic fluid increases sodium loss from jejunostomy.")}
${qa("Specialist", "GLP-2 analogue?", "Teduglutide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pironi L, et al. ESPEN guidelines on chronic intestinal failure in adults. Clin Nutr 2016 (via search summary). <a href="https://www.darmzentrum-bern.ch/fileadmin/darmzentrum/Education/Bible_Class/2021/Short_Bowel_Syndrome/ESPEN.pdf" target="_blank" rel="noopener">ESPEN</a></li>
<li id="ref-2">ESPEN guideline on chronic intestinal failure in adults — update 2023 (via search summary). <a href="https://researchprofiles.ku.dk/en/publications/espen-guideline-on-chronic-intestinal-failure-in-adults-update-20/" target="_blank" rel="noopener">ESPEN 2023</a></li>
<li id="ref-3">ESPEN endorsed recommendations: definition and classification of intestinal failure (PubMed 25311444) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25311444/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-4">MDT evaluation of adult SBS guidelines 2023 (via search summary). <a href="https://research.regionh.dk/en/publications/a-multidisciplinary-team-evaluation-of-management-guidelines-for-/" target="_blank" rel="noopener">RegionH</a></li>
<li id="ref-5">Pironi L. Teduglutide in adults with SBS-IF. Nutr Clin Pract (via search summary). <a href="https://cris.unibo.it/retrieve/0dc267d2-9e28-47e0-8011-295bb17883e9/Nut%20in%20Clin%20Prac%20-%202023%20-%20Pironi%20-%20Use%20of%20teduglutide%20in%20adults%20with%20short%20bowel%20syndrome%20associated%20intestinal%20failure.pdf" target="_blank" rel="noopener">NCP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESPEN scope, IF definition, teduglutide", "<span class='warn'>Search summary</span>", "ESPEN"],["Fluid/drug details, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sbscheck"]], "qc")}
` }
]
});
