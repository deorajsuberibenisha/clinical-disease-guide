/* Small intestinal bacterial overgrowth (SIBO) — NEW (batch N-174, 22 Dec 2026). Related: ibs-adult, coeliac-malabsorption, chronic-diarrhoea-adult, scleroderma-ctd, short-bowel-syndrome, crohns-adult, dm-adult, gastroparesis, anaemia-adult. Sources (search summaries): Pimentel M, et al. ACG Clinical Guideline: Small Intestinal Bacterial Overgrowth. Am J Gastroenterol 2020;115:165-178: definition (excess bacteria in small bowel causing GI symptoms); glucose 75 g or lactulose 10 g breath test; positive H2 rise ≥ 20 ppm above baseline, methane ≥ 10 ppm; suggest testing in IBS and methane testing in constipation (conditional, very low quality); not in asymptomatic PPI users. Patient summary: rifaximin 550 mg tid. Reviews (PMC10132719, PubMed 31584459): rifaximin most effective; metronidazole, ciprofloxacin alternatives; PPI link inconsistent; up to 13% healthy test positive; breath testing needs standardisation. Duration 14 days, aspirate culture ≥ 10³ CFU/mL, risk factor list, methane — rifaximin + neomycin recalled, marked. Calculator: sibocheck. */
registerPage({
id: "sibo",
title: "Small intestinal bacterial overgrowth (SIBO)",
subtitle: "SIBO is excess bacteria in the small bowel causing bloating, diarrhoea, abdominal discomfort and sometimes malabsorption (B12 deficiency, weight loss). Risk factors include dysmotility (scleroderma, diabetes, opioids), anatomical change (blind loops, strictures, resections), achlorhydria and immunodeficiency. Glucose or lactulose breath testing supports the diagnosis. Rifaximin is the main treatment. Correct the underlying cause, because recurrence is common.",
age: "Adults mainly", specs: ["gi","medicine"],
keywords: ["small intestinal bacterial overgrowth","SIBO","bacterial overgrowth","hydrogen breath test","methane breath test","glucose breath test","lactulose breath test","intestinal methanogen overgrowth","IMO","rifaximin SIBO","blind loop syndrome"],
related: ["ibs-adult","coeliac-malabsorption","chronic-diarrhoea-adult","scleroderma-ctd","short-bowel-syndrome","crohns-adult","dm-adult","gastroparesis","anaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glucose or lactulose breath test: H₂ rise ≥ 20 ppm or methane ≥ 10 ppm;${r(1)} rifaximin first-line;${r(1,2)} up to 13% of healthy people test positive — interpret in context.${r(3)}</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Bloating, diarrhoea.</p></div>
<div><h4>Risk</h4><p>Dysmotility, anatomy.</p></div>
<div><h4>Test</h4><p>Breath test.</p></div>
<div><h4>Treat</h4><p>Rifaximin.</p></div>
<div><h4>Fix</h4><p>Underlying cause.</p></div>
<div><h4>Check</h4><p>B12, weight.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Breath testing is not widely available; an empirical antibiotic trial may be reasonable when risk factors are clear (e.g. scleroderma, prior surgery) ${LB.loc()}. Exclude giardiasis, coeliac disease and TB enteritis first ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>SIBO overlaps with IBS symptoms; the evidence base for testing is weak.${r(1)}</p>
` },

{ id: "patho", title: "Risk factors", html: `
<ul><li>Dysmotility: scleroderma, diabetic autonomic neuropathy, hypothyroidism, opioids, pseudo-obstruction.</li><li>Anatomical: strictures (Crohn's), diverticula, blind loops, bypass surgery, ileocaecal valve resection.</li><li>Reduced acid/immunity: achlorhydria, immunodeficiency; cirrhosis, CKD, older age ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>PPI association with SIBO is inconsistent.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bloating, flatulence, diarrhoea (or constipation with methane), abdominal discomfort; steatorrhoea, weight loss, B12 deficiency (bacteria consume B12; folate may be high).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IBS, coeliac disease, giardiasis, lactose intolerance, pancreatic insufficiency, IBD, bile acid diarrhoea.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose (75 g) or lactulose (10 g) breath test; positive H₂ ≥ 20 ppm rise above baseline; CH₄ ≥ 10 ppm ${r(1)}.</li><li>Small bowel aspirate culture (≥ 10³ CFU/mL) — reference but invasive ${LB.exp()}.</li><li>FBC, B12, folate, albumin, coeliac serology, stool for Giardia.</li></ul>
` },

{ id: "staging", title: "SIBO checker", html: `
<p>Tick features and enter breath test values: the tool interprets.</p>
<div class="calc" data-calc="sibocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rifaximin 550 mg three times daily (about 14 days).${r(2)}</li><li>Alternatives: metronidazole, ciprofloxacin, amoxicillin-clavulanate, doxycycline.${r(3)}</li><li>Treat cause: stop opioids if possible, prokinetics for dysmotility, surgery for strictures.</li><li>Correct B12 and nutritional deficiencies; recurrence common — repeat or rotate antibiotics.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("rifaximin")}; ${dr("metronidazole")}; ${dr("ciprofloxacin")}; ${dr("vitamin_b12")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: atypical, malnutrition.</li><li>Children: after bowel surgery, intestinal failure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Scleroderma, diarrhoea, weight loss, low B12", "Treat empirically/test; rotate antibiotics"],["IBS-like bloating, positive lactulose test only", "Interpret cautiously; trial rifaximin"],["Recurrent SIBO after 3 courses", "Look for structural/motility cause"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, B12 deficiency neuropathy, fat-soluble vitamin deficiency, D-lactic acidosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review; nutritional markers.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bloating/diarrhoea + risk factor", [F.s("Exclude coeliac, giardia"), F.a, F.d("Breath test positive (or strong risk)?"), F.b([["Yes", F.e("Rifaximin; fix cause")], ["No", F.e("IBS / other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing everyone with bloating", "False positives", "Select by risk"],["Repeated antibiotics without fixing cause", "Recurrence, resistance", "Address cause"],["Missing B12 deficiency", "Neuropathy", "Check B12"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic vitamin pattern?", "Low B12, normal/high folate.")}
${qa("Intern/MO", "Positive hydrogen breath test?", "Rise ≥ 20 ppm above baseline.")}
${qa("Specialist", "First-line antibiotic?", "Rifaximin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pimentel M, et al. ACG Clinical Guideline: SIBO. Am J Gastroenterol 2020 (via search summary). <a href="https://www.spg.pt/wp-content/uploads/2023/03/ACG-Clinical-Guideline-Small-Intestinal-Bacterial-Overgrowth.pdf" target="_blank" rel="noopener">ACG</a></li>
<li id="ref-2">Guideline Central. SIBO patient summary (via search summary). <a href="https://guidelinecentral.com/guideline/13328/patient-summary/1777626" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-3">SIBO review (PMC10132719) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10132719/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Breath test criteria, rifaximin, caveats", "<span class='warn'>Search summary</span>", "ACG 2020"],["Risk factors, culture threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sibocheck"]], "qc")}
` }
]
});
