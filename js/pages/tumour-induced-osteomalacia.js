/* Tumour-induced osteomalacia — NEW (batch N-427, 22 Dec 2026). Related: osteomalacia-adult, x-linked-hypophosphataemia, phosphate-disorders, renal-fanconi-syndrome, osteoporosis-adult, soft-tissue-sarcoma, hyperparathyroidism, vitamin-d-deficiency, stress-fractures, hypophosphatasia. Sources (search summaries): Tumor-induced osteomalacia: a comprehensive review, Endocrine Reviews 2023 (PubMed 36327295 / Tokushima repository endrev_44_2_323 — FGF23, PMT, delayed diagnosis, burosumab); systematic review of 895 cases (68Ga-DOTATATE most accurate); PMC7044500, PMC9474374; Calcif Tissue Int 2024 s00223-024-01317-x; clinicaltrials.gov NCT03736564; PMC11758137 (venous sampling plus 68Ga-DOTATOC); eScholarship review. Presentation, biochemistry (TmP-GFR, inappropriately normal 1,25-D), differential, drug causes, tumour sites, phosphate/active vitamin D regimen cautions, post-operative course recalled, marked. Calculator: tiocalc. */
registerPage({
id: "tumour-induced-osteomalacia",
title: "Tumour-induced osteomalacia",
subtitle: "Reviews (via search summary): rare paraneoplastic syndrome driven by FGF23 overproduction, usually from a phosphaturic mesenchymal tumour (PMT), which is typically benign; rarely other solid or haematological malignancies overproduce FGF23; diagnosis often delayed or missed because complaints are non-specific and awareness low; the tumour is often small and hard to find; FGF23 can be \"inappropriately normal\" in some cases; a systematic review of 895 cases concluded 68Ga-DOTATATE PET/CT has the greatest accuracy for localisation; a 2025 case report combined systemic venous sampling (highest FGF23 in the left common iliac vein) with 68Ga-DOTATOC PET/CT focal uptake; trial NCT03736564 assesses 68Ga-DOTATATE PET/CT when the tumour has not been found; complete excision is typically curative; where surgery is not possible burosumab (anti-FGF23 antibody) is approved and improves hypophosphataemia and symptoms; earlier treatment relied on oral phosphate and calcitriol. Recalled: adults of any age; presents with months to years of bone pain, proximal muscle weakness, difficulty walking and climbing stairs, height loss and fragility fractures (ribs, femoral neck, pelvis) often misdiagnosed as fibromyalgia, ankylosing spondylitis, osteoporosis or depression; biochemistry — low serum phosphate, high urinary phosphate (low tubular maximum for phosphate/TmP-GFR), normal calcium and PTH, normal or low 1,25-dihydroxyvitamin D despite low phosphate (inappropriately normal), raised alkaline phosphatase, high or inappropriately normal FGF23; differential — X-linked hypophosphataemia and other hereditary hypophosphataemic rickets (childhood onset, family history), Fanconi syndrome (glycosuria, aminoaciduria, acidosis), vitamin D deficiency (low calcium, high PTH), nutritional phosphate depletion, drugs (tenofovir, iron infusions — ferric carboxymaltose); tumours are usually tiny and lie in bone or soft tissue of the limbs, feet, head and neck; whole-body MRI or FDG PET if DOTATATE unavailable; medical therapy — oral phosphate in divided doses with active vitamin D (calcitriol or alfacalcidol), monitoring for hypercalciuria, nephrocalcinosis and tertiary hyperparathyroidism; after complete excision phosphate normalises within days and there may be \"hungry bone\" hypocalcaemia; recurrence possible — follow FGF23 and phosphate.",
age: "Adults (occasionally children)", specs: ["endo","onc","ortho"],
keywords: ["tumour induced osteomalacia","oncogenic osteomalacia","phosphaturic mesenchymal tumour","fgf23","low phosphate bone pain adult","unexplained muscle weakness fractures","dotatate pet tumour","adult onset osteomalacia"],
related: ["osteomalacia-adult","x-linked-hypophosphataemia","phosphate-disorders","renal-fanconi-syndrome","osteoporosis-adult","soft-tissue-sarcoma","hyperparathyroidism","vitamin-d-deficiency","stress-fractures","hypophosphatasia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with months of bone pain, weakness climbing stairs and fragility fractures, whose serum phosphate is persistently low with high urinary phosphate loss, normal calcium and PTH, and a normal or low 1,25-dihydroxyvitamin D, has renal phosphate wasting — and once hereditary causes, Fanconi syndrome and drugs are excluded, a small FGF23-secreting tumour is the likely cause; it is best found with 68Ga-DOTATATE PET/CT, excision usually cures, and oral phosphate with active vitamin D (or burosumab where available) holds the disease until then.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Low phosphate.</p></div>
<div><h4>Loss</h4><p>In urine.</p></div>
<div><h4>Driver</h4><p>FGF23.</p></div>
<div><h4>Find</h4><p>DOTATATE PET.</p></div>
<div><h4>Cure</h4><p>Excision.</p></div>
<div><h4>Hold</h4><p>Phosphate + calcitriol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, check serum phosphate in any adult with unexplained bone pain, weakness and fractures — it is cheap and often omitted. If it is persistently low with a normal calcium, measure urinary phosphate and refer to endocrinology at JDWNRH; ${dr("calcitriol")} with oral phosphate can be started while referral for tumour localisation is arranged ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, widely under-recognised, often years from symptom to diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A small mesenchymal tumour secretes FGF23, which blocks renal phosphate reabsorption and suppresses 1,25-dihydroxyvitamin D production, so bone cannot mineralise.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best imaging sequence; when to use burosumab instead of surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Progressive bone pain (ribs, hips, feet), fractures.</li><li>Proximal myopathy, waddling gait, height loss.</li><li>No rash, no family history; adult onset.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["X-linked hypophosphataemia", "Childhood onset, family history, bowing"],["Fanconi syndrome", "Glycosuria, aminoaciduria, acidosis"],["Vitamin D deficiency", "Low calcium, high PTH"],["Drug-induced (tenofovir, iron infusion)", "Drug history"],["Osteoporosis/fibromyalgia", "Normal phosphate"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Phosphate, calcium, PTH, ALP, 25-OH and 1,25-OH vitamin D, creatinine.</li><li>Urinary phosphate, TmP/GFR; serum FGF23.</li><li>68Ga-DOTATATE PET/CT (or FDG PET/whole-body MRI); venous sampling in difficult cases.</li></ul>
` },

{ id: "staging", title: "Phosphate wasting tool", html: `
<p>Enter phosphate and urinary phosphate handling: the tool identifies renal phosphate wasting.</p>
<div class="calc" data-calc="tiocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Locate and completely excise the tumour (curative).${r(1,2)}</li><li>Until then: oral phosphate in divided doses with ${dr("calcitriol")}.</li><li>Burosumab where available and surgery is not possible.</li><li>Monitor calcium, PTH, urinary calcium, renal ultrasound.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Phosphate causes diarrhoea; too much active vitamin D causes hypercalciuria.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: specialist endocrine care.</li><li>Children: consider hereditary causes first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tumour not found", "Repeat imaging after 1–2 years; medical therapy meanwhile"],["Hypocalcaemia after excision", "Hungry bone — calcium and vitamin D"],["Rising PTH on treatment", "Reduce phosphate, review calcitriol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, disability, nephrocalcinosis, tertiary hyperparathyroidism.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Phosphate and ALP 3-monthly on treatment; FGF23 after surgery for recurrence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult bone pain + low phosphate", [F.s("Urinary phosphate, PTH, FGF23"), F.a, F.d("Renal phosphate wasting with normal PTH?"), F.b([["Yes", F.e("Seek FGF23 tumour: DOTATATE PET")], ["No", F.e("Vitamin D deficiency or other cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring phosphate", "Years of missed diagnosis", "Check it in unexplained bone pain"],["Treating as osteoporosis", "No benefit", "Look at biochemistry"],["Stopping at a negative scan", "Tumour still present", "Repeat imaging, venous sampling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which hormone?", "FGF23.")}
${qa("Intern/MO", "Key biochemistry?", "Low phosphate with renal phosphate wasting and normal PTH.")}
${qa("Specialist", "Best localising scan?", "68Ga-DOTATATE PET/CT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tumor-induced osteomalacia: a comprehensive review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36327295/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Localisation of phosphaturic mesenchymal tumours (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7044500" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FGF23 mechanism, DOTATATE accuracy, burosumab, surgery", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, biochemistry detail, differential, regimens", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tiocalc"]], "qc")}
` }
]
});
