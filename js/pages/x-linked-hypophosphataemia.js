/* X-linked hypophosphataemia (XLH) — NEW (batch N-307, 22 Dec 2026). Related: rickets-child, osteomalacia-adult, short-stature, hyperparathyroidism, genetic-counselling, bone-tumours, phosphate-disorders, dental-caries, oa-adult, hearing-loss. Sources (search summaries): Haffner D et al. Clinical practice recommendations for the diagnosis and management of XLH (Nat Rev Nephrol 2019 — confirm by genetics or FGF23; MDT led by metabolic bone expert; evidence lacking that burosumab prevents enthesopathy/OA); International Working Group adult guideline (burosumab recommended with fractures/pseudofractures, strong; suggested over conventional otherwise, conditional; conventional if unavailable); IWG paediatric guideline (diagnosis: chronic hypophosphataemia without other renal phosphate wasting; X-linked); GeneReviews NBK83985 (conventional therapy; monitoring). Prevalence, biochemistry pattern, nephrocalcinosis, surgery recalled, marked. Calculator: xlhcalc. */
registerPage({
id: "x-linked-hypophosphataemia",
title: "X-linked hypophosphataemia (XLH)",
subtitle: "The commonest inherited form of rickets (recalled about 1 in 20,000). PHEX mutations cause excess FGF23, renal phosphate wasting and low or inappropriately normal calcitriol. Clinical: Children: bowing of the legs once walking, short stature, waddling gait, dental abscesses; Adults: osteomalacia, pseudofractures, enthesopathy, osteoarthritis, hearing loss (recalled); Diagnosis (via search summary): chronic hypophosphataemia with renal phosphate wasting (low TmP/GFR) after excluding other causes; X-linked inheritance pattern. Confirm by PHEX genetic testing or FGF23 measurement before treatment. Calcium and PTH are normal or mildly raised, and ALP is raised (recalled). Treatment (via search summary): Children: burosumab (anti-FGF23) or conventional therapy, which is multiple daily doses of oral phosphate plus active vitamin D (calcitriol or alfacalcidol); Adults (IWG guideline): burosumab is recommended with fractures or pseudofractures (strong) and suggested over conventional therapy otherwise (conditional). If it is unavailable, treat symptomatic adults conventionally; Monitor phosphate, calcium, creatinine, ALP and PTH; Recalled: Conventional therapy needs renal ultrasound for nephrocalcinosis and watch for hyperparathyroidism; Guided growth or osteotomy for deformity; Dental care; Multidisciplinary metabolic bone team (via search summary).",
age: "Children and adults", specs: ["paeds","endo","ortho"],
keywords: ["X-linked hypophosphataemia","XLH PHEX FGF23","hypophosphataemic rickets","renal phosphate wasting TmP/GFR","bowed legs child normal vitamin D","burosumab anti-FGF23","oral phosphate calcitriol conventional therapy","nephrocalcinosis phosphate treatment","pseudofractures osteomalacia adult","dental abscesses rickets","enthesopathy adult XLH","short stature rickets"],
related: ["rickets-child","osteomalacia-adult","short-stature","hyperparathyroidism","genetic-counselling","bone-tumours","phosphate-disorders","dental-caries","oa-adult","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A toddler with bowed legs and short stature but normal vitamin D, low serum phosphate and high ALP — often with an affected parent — likely has X-linked hypophosphataemia: confirm renal phosphate wasting and PHEX/FGF23, and treat with burosumab where available or multiple daily oral phosphate plus calcitriol (monitoring for nephrocalcinosis and hyperparathyroidism) under a metabolic bone team; adults with pseudofractures also benefit.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>PHEX.</p></div>
<div><h4>Hormone</h4><p>FGF23 ↑.</p></div>
<div><h4>Labs</h4><p>Low PO4, ↑ALP.</p></div>
<div><h4>Child</h4><p>Bowed legs.</p></div>
<div><h4>Treat</h4><p>Burosumab / PO4 + calcitriol.</p></div>
<div><h4>Watch</h4><p>Nephrocalcinosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with rickets not responding to vitamin D should have phosphate checked; burosumab is unavailable — conventional phosphate plus calcitriol with JDWNRH paediatric endocrine follow-up and renal ultrasound ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest heritable rickets ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PHEX loss → FGF23 excess → reduced renal phosphate reabsorption and calcitriol synthesis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Burosumab as first-line in all.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Leg bowing, short stature, bone pain, dental abscess, stiffness.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Nutritional rickets, other FGF23-mediated (TIO), Fanconi syndrome, ADHR, ARHR.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Phosphate, TmP/GFR, ALP, Ca, PTH, 25-OH D, 1,25-OH D, FGF23, PHEX genetics, X-rays, renal US.</li></ul>
` },

{ id: "staging", title: "XLH tool", html: `
<p>Enter results: the tool assesses and suggests management.</p>
<div class="calc" data-calc="xlhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Burosumab or conventional therapy; orthopaedics, dental.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Burosumab (specialist); oral phosphate; ${dr("calcitriol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: specialist review.</li><li>Adults: treat if symptomatic/pseudofractures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rickets unresponsive to vitamin D", "Check phosphate/TmP"],["Nephrocalcinosis on conventional therapy", "Adjust doses; consider burosumab"],["Adult with pseudofractures", "Burosumab/conventional"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Deformity, short stature, nephrocalcinosis, hyperparathyroidism, OA, dental disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6 monthly bloods; annual renal US on conventional therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rickets with low phosphate", [F.s("Vitamin D normal? TmP/GFR low?"), F.a, F.d("Renal phosphate wasting?"), F.b([["Yes", F.e("FGF23/PHEX → XLH treatment")], ["No", F.e("Nutritional rickets pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving vitamin D only", "Treatment failure", "Check phosphate"],["Once-daily phosphate", "Ineffective", "Divide doses"],["No renal US", "Missed nephrocalcinosis", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "PHEX.")}
${qa("Intern/MO", "Key lab?", "Low phosphate with renal wasting.")}
${qa("Specialist", "Targeted therapy?", "Burosumab (anti-FGF23).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Haffner D et al. XLH recommendations (Nat Rev Nephrol 2019) (via search summary). <a href="https://link.springer.com/article/10.1038/s41581-019-0152-5" target="_blank" rel="noopener">Nat Rev Nephrol</a></li>
<li id="ref-2">IWG adult XLH guideline (via search summary). <a href="https://scholarlypublications.universiteitleiden.nl/handle/1887/4299630" target="_blank" rel="noopener">Leiden</a></li>
<li id="ref-3">GeneReviews. XLH (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK83985/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, burosumab, monitoring", "<span class='warn'>Search summary</span>", "Guidelines"],["Prevalence, labs, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xlhcalc"]], "qc")}
` }
]
});
