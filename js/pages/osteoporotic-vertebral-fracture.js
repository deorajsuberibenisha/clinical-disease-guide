/* Osteoporotic vertebral compression fractures — NEW (batch N-211, 22 Dec 2026). Related: osteoporosis-adult, lbp-adult, myeloma-adult, bone-metastases, long-term-steroid-therapy, hipfx-adult, older-people-health, spinal-injury-adult, vitamin-d-deficiency, hyperparathyroidism. Sources (search summaries): NICE TA279 Percutaneous vertebroplasty and percutaneous balloon kyphoplasty for treating osteoporotic vertebral compression fractures (recommendations; clinical need and practice; appraisal consultation; resources PDF; NICE press release archive): recommended only for severe ongoing pain after a recent, unhealed vertebral fracture despite optimal pain management, pain confirmed at fracture level by examination and imaging; after specialist MDT discussion in resourced facility with spinal surgery access; non-invasive treatment (analgesia, rest, braces); evidence reviewed January 2016, no change. Epidemiology, red flags, X-ray/MRI, labs, analgesia, calcitonin, bone protection recalled, marked. Calculator: vcfcalc. */
registerPage({
id: "osteoporotic-vertebral-fracture",
title: "Osteoporotic vertebral compression fractures",
subtitle: "Osteoporotic vertebral compression fractures are the commonest fragility fracture. Only about one-third come to clinical attention: many present as acute back pain after minimal trauma (lifting, coughing), others as height loss and kyphosis. They mostly occur at the thoracolumbar junction and mid-thoracic spine, in older women, people on long-term steroids and men with hypogonadism. One vertebral fracture greatly increases the risk of further fractures (a \"fracture cascade\"). Red flags for other causes: age < 50 without a cause, fracture above T4, cancer history, weight loss, fever, neurological deficit, and severe night pain. Investigate with plain X-ray (wedge, biconcave or crush, graded by Genant semi-quantitative grading), and MRI (STIR) for acuity, malignancy or neurological signs. Check FBC, calcium, ALP, renal function, myeloma screen, vitamin D and TSH. Assess with DXA and FRAX, though treatment is generally indicated after a vertebral fracture regardless of BMD. Management: analgesia (paracetamol, short NSAID course, opioids with laxatives; calcitonin is no longer recommended), early mobilisation, physiotherapy, and a brace only for comfort. Start bone protection (bisphosphonate first line; denosumab, or teriparatide for severe or multiple fractures) with calcium and vitamin D. NICE TA279: vertebroplasty or kyphoplasty only for severe ongoing pain from a recent unhealed fracture, despite optimal analgesia, with pain confirmed at that level, after MDT discussion.",
age: "Older adults", specs: ["ortho","medicine","endo"],
keywords: ["vertebral compression fracture","osteoporotic vertebral fracture","fragility fracture spine","wedge fracture","kyphosis height loss","vertebroplasty","kyphoplasty","NICE TA279","back pain older woman","steroid osteoporosis fracture","Genant grading","bisphosphonate after fracture"],
related: ["osteoporosis-adult","lbp-adult","myeloma-adult","bone-metastases","long-term-steroid-therapy","hipfx-adult","older-people-health","spinal-injury-adult","vitamin-d-deficiency","hyperparathyroidism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vertebroplasty/kyphoplasty only for severe ongoing pain from a recent unhealed fracture despite optimal analgesia, pain confirmed at that level, after MDT;${r(1,2)} start bone protection after any vertebral fragility fracture.</p>
<div class="glance">
<div><h4>Who</h4><p>Older women, steroids.</p></div>
<div><h4>Clue</h4><p>Back pain, height loss.</p></div>
<div><h4>Exclude</h4><p>Myeloma, metastases.</p></div>
<div><h4>Pain</h4><p>Analgesia, mobilise.</p></div>
<div><h4>Bone</h4><p>Bisphosphonate.</p></div>
<div><h4>Procedure</h4><p>Selected only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>DXA is limited — treat a vertebral fragility fracture as osteoporosis; alendronate, calcium and vitamin D are available; check for myeloma and TB spine when atypical ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Two-thirds of vertebral fractures are clinically silent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Trabecular bone loss → anterior wedging under axial load; kyphosis increases load on adjacent levels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of vertebroplasty (sham-controlled trials mixed).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden localised back pain, tenderness, height loss, kyphosis, reduced lung capacity, early satiety.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Metastasis, myeloma, TB spondylitis, infection, traumatic fracture, mechanical back pain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray thoracolumbar; MRI if neurological signs, malignancy suspicion or acuity needed.</li><li>FBC, ESR/CRP, calcium, ALP, U&E, SPEP/FLC, vitamin D, TSH; DXA.</li></ul>
` },

{ id: "staging", title: "VCF tool", html: `
<p>Enter details: the tool flags red flags and plan.</p>
<div class="calc" data-calc="vcfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Analgesia; avoid prolonged bed rest; physiotherapy.</li><li>Bone protection: alendronate (or zoledronate/denosumab/teriparatide), calcium + vitamin D.</li><li>Vertebroplasty/kyphoplasty per NICE criteria.${r(1)}</li><li>Falls prevention.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("tramadol")}; ${dr("morphine")}; ${dr("alendronate")}; ${dr("calcium_vitd")}; ${dr("cholecalciferol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Glucocorticoid users: treat early.</li><li>Men: check testosterone, myeloma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fracture at T3 in 55-year-old", "MRI, myeloma/metastasis screen"],["Severe pain 6 weeks despite analgesia", "MDT — consider vertebroplasty"],["Leg weakness", "Urgent MRI (cord compression)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, kyphosis, further fractures, reduced mobility, increased mortality.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review bone treatment adherence; repeat DXA 2–5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back pain after minimal trauma", [F.s("X-ray, red flags, bloods"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("MRI, malignancy/infection work-up")], ["No", F.e("Analgesia, mobilise, bone protection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No bone treatment", "Further fractures", "Start bisphosphonate"],["Missing myeloma", "Delay", "SPEP/FLC"],["Long bed rest", "Deconditioning", "Mobilise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest fragility fracture?", "Vertebral.")}
${qa("Intern/MO", "Red flag fracture level?", "Above T4.")}
${qa("Specialist", "NICE criteria for vertebroplasty?", "Severe pain, recent unhealed fracture, optimal analgesia failed, level confirmed, MDT.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE TA279. Vertebroplasty and kyphoplasty — recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/TA279/chapter/1-recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE TA279. Clinical need and practice (via search summary). <a href="https://www.nice.org.uk/guidance/ta279/chapter/2-Clinical-need-and-practice" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Vertebroplasty/kyphoplasty criteria", "<span class='warn'>Search summary</span>", "NICE TA279"],["Red flags, imaging, bone treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vcfcalc"]], "qc")}
` }
]
});
