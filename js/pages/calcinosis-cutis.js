/* Calcinosis cutis — NEW (batch N-422, 22 Dec 2026). Related: juvenile-dermatomyositis, systemic-sclerosis, scleroderma-ctd, ckd-mineral-bone-disorder, hyperparathyroidism, hypercalcaemia, heterotopic-ossification, wounds, ckd-adult, lumps-lipoma-cyst. Sources (search summaries): StatPearls calcinosis cutis (article 18768); Hrcak review; DermNet NZ (types, treatment list, surgery/laser); Actas Dermo-Sifiliográficas (calcinosis and calciphylaxis, five types); PMC7188000, PMC9232439; J Clin Med 2026 15:959; intralesional 25% sodium thiosulfate case (PMC11401104 — dystrophic commonest, CTD, diltiazem conflicting); Wikipedia (diltiazem — secondary). Morphology, sites, JDM frequency, metastatic causes/thresholds, idiopathic subtypes, iatrogenic causes, investigations, underlying disease treatment, binders/parathyroidectomy recalled, marked. Calculator: ccucalc. */
registerPage({
id: "calcinosis-cutis",
title: "Calcinosis cutis",
subtitle: "Reviews (via search summary): traditional types — dystrophic, metastatic, idiopathic; some add iatrogenic (e.g. neonatal heel sticks) and calciphylaxis (five types); dystrophic arises in damaged, inflamed, neoplastic or necrotic skin and is commonest, associated with connective tissue disease (dermatomyositis, systemic sclerosis) and hard to treat; metastatic due to abnormal calcium/phosphate metabolism; idiopathic — no injury or metabolic defect; sodium thiosulfate (topical/intralesional/IV) called first-line in one review — intralesional reduces pain, transient pain in > 11%; diltiazem mixed evidence; other options — corticosteroids, bisphosphonates, probenecid, colchicine, warfarin, treprostinil; surgery or CO2 laser for very painful lesions. Recalled: firm white-yellow papules, nodules or plaques, may ulcerate and extrude chalky material, painful, infection risk; sites — fingertips, elbows, knees (SSc), trunk/limbs/sheets (juvenile dermatomyositis — up to 30–70%); metastatic — CKD (Ca×PO4 product > 60–70 mg²/dL²), hyperparathyroidism, hypervitaminosis D, milk-alkali, tumour lysis; idiopathic — scrotal calcinosis, subepidermal calcified nodule (children, face), tumoral calcinosis; iatrogenic — calcium gluconate extravasation, heel sticks; investigations — calcium, phosphate, PTH, vitamin D, creatinine, CK/autoantibodies; X-ray/ultrasound/CT; management — treat underlying disease (aggressive JDM treatment may prevent calcinosis), phosphate binders and parathyroidectomy for metastatic, wound care, antibiotics for infection; excision for localised painful lesions.",
age: "All ages", specs: ["derm","rheum","neph"],
keywords: ["calcinosis cutis","calcium deposits in skin","chalky material from skin","calcified skin nodules","dystrophic calcification skin","calcinosis dermatomyositis","calcinosis scleroderma fingertips","subepidermal calcified nodule"],
related: ["juvenile-dermatomyositis","systemic-sclerosis","scleroderma-ctd","ckd-mineral-bone-disorder","hyperparathyroidism","hypercalcaemia","heterotopic-ossification","wounds","ckd-adult","lumps-lipoma-cyst"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hard white or yellow lumps in the skin that may ulcerate and discharge chalky material are calcinosis cutis; work out the type — dystrophic (damaged skin, especially dermatomyositis and systemic sclerosis — commonest), metastatic (high calcium × phosphate, as in CKD or hyperparathyroidism), idiopathic or iatrogenic (calcium extravasation, heel sticks) — by checking calcium, phosphate, PTH, vitamin D and renal function; treat the cause, protect ulcers from infection, and consider sodium thiosulfate, diltiazem or surgery for painful lesions.${r(1,2)}</p>
<div class="glance">
<div><h4>Lesion</h4><p>Chalky nodules.</p></div>
<div><h4>Commonest</h4><p>Dystrophic.</p></div>
<div><h4>Check</h4><p>Ca, PO4, PTH.</p></div>
<div><h4>CTD</h4><p>JDM, SSc.</p></div>
<div><h4>Drug</h4><p>Thiosulfate.</p></div>
<div><h4>Painful</h4><p>Excise.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, calcinosis in children with dermatomyositis signals the need for stronger disease control (paediatric rheumatology via JDWNRH); patients on dialysis need phosphate control (${dr("sevelamer")}, ${dr("calcium_carbonate")}); avoid ${dr("calcium_gluconate")} extravasation with careful IV lines ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; frequent in juvenile dermatomyositis and systemic sclerosis (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calcium phosphate (hydroxyapatite) deposits where tissue damage exposes nucleating proteins (dystrophic) or when the calcium–phosphate product exceeds solubility (metastatic).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line drug (thiosulfate vs diltiazem); evidence mostly case series.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Firm papules/nodules/plaques; ulceration with chalky discharge.</li><li>Fingertips, elbows (SSc); extremities/trunk (JDM).</li><li>Pain, contractures, infection.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gouty tophi", "Urate crystals, joints"],["Calciphylaxis", "Painful necrotic livedo, dialysis"],["Osteoma cutis", "Bone on histology"],["Milia", "Small superficial cysts"],["Xanthomas", "Yellow, lipids abnormal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, phosphate, PTH, vitamin D, creatinine.</li><li>CK, ANA/myositis antibodies if CTD suspected.</li><li>X-ray/ultrasound/CT; biopsy if unclear.</li></ul>
` },

{ id: "staging", title: "Calcinosis tool", html: `
<p>Enter calcium and phosphate: the tool classifies and suggests care.</p>
<div class="calc" data-calc="ccucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause: control JDM/SSc; phosphate binders, parathyroidectomy for metastatic.${r(1,2)}</li><li>Sodium thiosulfate (intralesional/topical/IV — specialist).</li><li>${dr("diltiazem")}, ${dr("colchicine")} for inflammation, bisphosphonates (${dr("alendronate")}).</li><li>Excision/laser for painful localised lesions; wound care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Infected ulcers: ${dr("cefalexin")} or per culture.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with JDM: aggressive early treatment reduces calcinosis.</li><li>Neonates: heel stick/IV calcium extravasation — usually resolves.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcerated fingertip calcinosis in SSc", "Wound care, antibiotics, hand surgery"],["Dialysis patient with nodules", "Ca×PO4 control; exclude calciphylaxis"],["Sheet-like calcinosis in JDM", "Rheumatology escalation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulceration, infection, pain, contractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Disease-specific; 3–6-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Calcified skin nodules", [F.s("Ca, PO4, PTH, renal function"), F.a, F.d("Abnormal Ca/PO4?"), F.b([["Yes", F.e("Metastatic: treat metabolic cause")], ["No", F.e("Dystrophic/idiopathic: look for CTD")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking Ca/PO4", "Missed metabolic cause", "Bloods"],["Undertreating JDM", "Progressive calcinosis", "Escalate early"],["Confusing with calciphylaxis", "Missed emergency", "Painful necrosis on dialysis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Dystrophic.")}
${qa("Intern/MO", "Bloods to check?", "Calcium, phosphate, PTH, vitamin D, creatinine.")}
${qa("Specialist", "Childhood disease with calcinosis?", "Juvenile dermatomyositis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Calcinosis cutis (via search summary). <a href="https://ncbi.nlm.nih.gov/books/n/statpearls/article-18768/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">DermNet. Calcinosis cutis (via search summary). <a href="https://pro.dermnetnz.org/topics/calcinosis-cutis" target="_blank" rel="noopener">DermNet</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, CTD link, treatments", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, metastatic thresholds, JDM frequency", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccucalc"]], "qc")}
` }
]
});
