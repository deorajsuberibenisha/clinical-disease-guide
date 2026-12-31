/* Carney complex — NEW (batch N-424, 22 Dec 2026). Related: cardiac-tumours, cushing-syndrome, acromegaly, thyroid-nodule, testicular-microlithiasis, neurocutaneous-syndromes, stroke-adult, melanocytic-naevi, genetic-counselling, adrenal-incidentaloma. Sources (search summaries): GeneReviews Carney complex (NBK1286 / PubMed 20301463, Stratakis updated 2023 — diagnostic criteria, surveillance schedule, at-risk relatives); StatPearls NBK507877 (major criteria, supplemental); Stratakis et al. 2001 diagnostic criteria (PubMed 11549623); familial recurrent myxoma case (PMC5895322); PMC7796922 (PPNAD 80% PRKAR1A); Cardiol Young child multi-cameral myxomas; PMC8552419. Inheritance, lentigine sites, myxoma complications, Liddle test, other tumours, management, screening list recalled, marked. Calculator: carncalc. */
registerPage({
id: "carney-complex",
title: "Carney complex",
subtitle: "GeneReviews and reviews (via search summary): clinical diagnosis with ≥ 2 major criteria (or 1 major plus affected first-degree relative or inactivating PRKAR1A variant); major criteria include spotty skin pigmentation in typical distribution, cutaneous and cardiac myxomas, other tumours, and pathogenic PRKAR1A variant (Mateus 2008 consensus); ~80% of PPNAD patients carry PRKAR1A variants; surveillance — echocardiography annually from childhood (twice yearly after excised myxoma), annual urinary free cortisol in adulthood, skin exams, surveillance for at-risk relatives with family variant. Recalled: autosomal dominant (~70% familial), PRKAR1A (17q24) loss of function; lentigines on lips, eyelids, conjunctivae, genitalia, increasing at puberty; blue naevi; cardiac myxomas (any chamber, multiple, recurrent, young age) — emboli, stroke, heart failure, sudden death; cutaneous myxomas (eyelids, ears, nipples); PPNAD → ACTH-independent Cushing (paradoxical cortisol rise on dexamethasone — Liddle test); GH-secreting pituitary adenoma/acromegaly; large-cell calcifying Sertoli cell tumours (testes), thyroid nodules/cancer, psammomatous melanotic schwannoma, breast myxomatosis, osteochondromyxoma; management — surgical excision of cardiac myxoma, bilateral adrenalectomy for Cushing, transsphenoidal surgery; screen — echo, UFC, IGF-1, testicular ultrasound, thyroid ultrasound; genetic testing/counselling.",
age: "Children and young adults", specs: ["endo","cardio","derm"],
keywords: ["carney complex","prkar1a","cardiac myxoma with skin spots","spotty pigmentation lips","ppnad","primary pigmented nodular adrenocortical disease","lentigines and myxomas","familial atrial myxoma"],
related: ["cardiac-tumours","cushing-syndrome","acromegaly","thyroid-nodule","testicular-microlithiasis","neurocutaneous-syndromes","stroke-adult","melanocytic-naevi","genetic-counselling","adrenal-incidentaloma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Many small brown-black freckles on the lips, eyelids or genitals in a young person — especially with a skin or heart myxoma, Cushing features or acromegaly — suggests Carney complex (PRKAR1A); confirm with criteria and genetic testing, remove cardiac myxomas promptly (risk of stroke and sudden death), test for ACTH-independent Cushing from PPNAD, and screen yearly with echocardiography from childhood, cortisol, IGF-1, and testicular and thyroid ultrasound, offering family testing.${r(1,2)}</p>
<div class="glance">
<div><h4>Skin</h4><p>Lip lentigines.</p></div>
<div><h4>Heart</h4><p>Myxoma.</p></div>
<div><h4>Adrenal</h4><p>PPNAD.</p></div>
<div><h4>Gene</h4><p>PRKAR1A.</p></div>
<div><h4>Screen</h4><p>Echo yearly.</p></div>
<div><h4>Family</h4><p>Test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young patient with cardiac myxoma (echo at JDWNRH) or unusual facial lentigines should be asked about family history and examined for Carney features; genetic testing and cardiac surgery may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant multiple neoplasia syndrome (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of PRKAR1A (regulatory subunit of protein kinase A) increases cAMP signalling, driving pigmentation, myxomas and endocrine overactivity/tumours.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age to start cortisol screening.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Lentigines (lips, eyelids, conjunctiva), blue naevi.</li><li>Cardiac myxoma: emboli, syncope, dyspnoea, murmur.</li><li>Cushing (PPNAD), acromegaly, testicular/thyroid tumours.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Peutz–Jeghers", "Lip pigment + GI polyps, STK11"],["LEOPARD/Noonan with lentigines", "PTPN11, cardiomyopathy"],["Sporadic atrial myxoma", "Older, single, no skin signs"],["McCune–Albright", "Café-au-lait, fibrous dysplasia"],["MEN1", "Parathyroid, pancreatic tumours"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography; UFC, late-night salivary cortisol, Liddle test.</li><li>IGF-1, prolactin; testicular and thyroid ultrasound.</li><li>PRKAR1A genetic testing.</li></ul>
` },

{ id: "staging", title: "Carney tool", html: `
<p>Count criteria: the tool applies diagnostic rules.</p>
<div class="calc" data-calc="carncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cardiac myxoma: urgent surgical excision; lifelong echo.${r(1,2)}</li><li>PPNAD Cushing: bilateral adrenalectomy (steroid replacement).</li><li>Acromegaly: pituitary surgery/medical therapy.</li><li>Skin myxomas: excision.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Post-adrenalectomy: lifelong ${dr("hydrocortisone_iv")}/oral replacement and sick-day rules.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: myxoma risk — echo before/during.</li><li>Children: annual echo from infancy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young stroke with myxoma", "Excision, look for Carney"],["Recurrent myxoma", "Biannual echo, genetic test"],["Cortisol paradox on dexamethasone", "PPNAD"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Embolic stroke, sudden death, Cushing complications, cancers.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual echo (biannual after myxoma), endocrine and ultrasound screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lentigines ± myxoma", [F.s("Count major criteria"), F.a, F.d("≥ 2 major or 1 + PRKAR1A/relative?"), F.b([["Yes", F.e("Carney: screen heart, adrenal, pituitary")], ["No", F.e("Consider other syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring lip freckles", "Missed syndrome", "Examine skin"],["One-off echo", "Recurrence missed", "Lifelong surveillance"],["No family screening", "Missed relatives", "Cascade testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Heart tumour?", "Cardiac myxoma.")}
${qa("Intern/MO", "Adrenal disease?", "PPNAD (ACTH-independent Cushing).")}
${qa("Specialist", "Gene?", "PRKAR1A.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Carney complex (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1286/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Stratakis CA et al. Carney complex diagnostic criteria (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/11549623/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, PPNAD, surveillance", "<span class='warn'>Search summary</span>", "GeneReviews"],["Features, tumours, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "carncalc"]], "qc")}
` }
]
});
