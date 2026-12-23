/* Bone density (DXA) result interpretation — NEW (batch N-245, 22 Dec 2026). Related: osteoporosis-adult, osteoporotic-vertebral-fracture, vitamin-d-deficiency, falls-older-adults, hyperparathyroidism, premature-ovarian-insufficiency, menopause-adult, coeliac-malabsorption, male-hypogonadism, hipfx-adult. Sources: no search run for this topic this batch — content recalled from WHO T-score definitions, ISCD 2023 official positions (Z-scores, least significant change), NOGG 2022 (FRAX-based intervention thresholds, drug holidays), Bone Health and Osteoporosis Foundation (FRAX 3%/20%), denosumab discontinuation guidance, marked. Calculator: dxacalc. */
registerPage({
id: "bone-density-dxa-interpretation",
title: "Bone density (DXA) result interpretation",
subtitle: "DXA measures bone mineral density at the hip and lumbar spine. T-score (compared with young adults) in postmenopausal women and men aged 50 and over (WHO): Normal: −1.0 or above; Osteopenia (low bone mass): between −1.0 and −2.5; Osteoporosis: −2.5 or below; Severe or established osteoporosis: −2.5 or below plus a fragility fracture; Z-score (compared with age-matched people) is used in premenopausal women, men under 50 and children. A Z-score of −2.0 or below means \"below the expected range for age\": look for secondary causes. Pitfalls: spinal osteoarthritis, vertebral fractures, aortic calcification and scoliosis falsely raise spine BMD. Use the hip or femoral neck, or exclude affected vertebrae. Compare serial scans on the same machine (least significant change). Treatment decisions combine BMD with fracture risk (FRAX or QFracture, ideally with femoral neck BMD), not the T-score alone. A vertebral or hip fragility fracture: treat regardless of BMD; Osteoporosis T-score: treat; Osteopenia: treat if FRAX is above the country-specific threshold. Without a Bhutan model, the US NOF thresholds of 10-year hip fracture 3% or more, or major osteoporotic fracture 20% or more, are often used; Treatment: Oral bisphosphonate first-line (alendronate 70 mg weekly) with calcium and vitamin D; IV zoledronate, denosumab (do not stop abruptly: rebound fractures), or anabolic agents (teriparatide, romosozumab) for very high risk; Drug holiday review after 5 years oral or 3 years IV; Falls prevention, exercise, stop smoking, limit alcohol; Secondary causes work-up for low BMD or a low Z-score: calcium, vitamin D, PTH, TFT, renal and liver function, coeliac serology, testosterone in men, myeloma screen, steroid use.",
age: "Adults", specs: ["endo","rheum","medicine"],
keywords: ["DXA interpretation","DEXA scan","T-score osteoporosis -2.5","osteopenia T-score","Z-score -2","FRAX treatment threshold","femoral neck BMD","spinal osteoarthritis false high BMD","alendronate first line","denosumab rebound","bisphosphonate drug holiday","secondary osteoporosis work-up"],
related: ["osteoporosis-adult","osteoporotic-vertebral-fracture","vitamin-d-deficiency","falls-older-adults","hyperparathyroidism","premature-ovarian-insufficiency","menopause-adult","coeliac-malabsorption","male-hypogonadism","hipfx-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">T-score (postmenopausal/≥ 50): ≥ −1 normal, −1 to −2.5 osteopenia, ≤ −2.5 osteoporosis; Z-score ≤ −2 in younger people = below expected (find secondary causes); treat after a fragility fracture or osteoporotic T-score, and osteopenia if FRAX is high; alendronate first-line; never stop denosumab abruptly.${r(1,2,3)}</p>
<div class="glance">
<div><h4>≤ −2.5</h4><p>Osteoporosis.</p></div>
<div><h4>−1 to −2.5</h4><p>Osteopenia.</p></div>
<div><h4>Young</h4><p>Z-score.</p></div>
<div><h4>Fracture</h4><p>Treat anyway.</p></div>
<div><h4>Decide</h4><p>FRAX.</p></div>
<div><h4>Denosumab</h4><p>Don't stop abruptly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>DXA is available at JDWNRH; where unavailable, FRAX without BMD and clinical risk factors can guide treatment; alendronate, calcium and vitamin D are the mainstay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>BMD is one input to fracture risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Bone loss from oestrogen deficiency, ageing, drugs and disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Intervention thresholds by country.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Silent until fracture; height loss, kyphosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteomalacia, myeloma, hyperparathyroidism, metastases.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DXA hip and spine, FRAX.</li><li>Secondary cause bloods, vertebral imaging.</li></ul>
` },

{ id: "staging", title: "DXA tool", html: `
<p>Enter scores: the tool classifies and suggests treatment.</p>
<div class="calc" data-calc="dxacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-based treatment.${r(2,3)}</li><li>Falls prevention.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("alendronate")}; ${dr("calcium_vitd")}; ${dr("cholecalciferol")}; zoledronate and denosumab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Glucocorticoid users: treat at lower thresholds.</li><li>Men: check testosterone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["T −2.1, FRAX hip 4%", "Treat — alendronate"],["Spine T −0.5, hip T −2.7, spine OA", "Use hip — osteoporosis"],["Age 35, Z −2.4", "Secondary causes work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures; drug adverse effects (atypical femur fracture, ONJ — rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat DXA 2–5 years; review treatment at 5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("DXA result", [F.s("T-score or Z-score?"), F.a, F.d("Fragility fracture or T ≤ −2.5?"), F.b([["Yes", F.e("Treat")], ["No", F.e("FRAX-based decision")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting spine BMD with OA", "Missed osteoporosis", "Use hip"],["T-score in young women", "Misclassification", "Z-score"],["Stopping denosumab", "Rebound fractures", "Transition to bisphosphonate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Osteoporosis T-score?", "≤ −2.5.")}
${qa("Intern/MO", "Premenopausal score?", "Z-score.")}
${qa("Specialist", "Denosumab stopping?", "Follow with bisphosphonate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ISCD 2023 official positions (recalled, not searched). <a href="https://iscd.org/official-positions-2023/" target="_blank" rel="noopener">ISCD</a></li>
<li id="ref-2">NOGG 2022 clinical guideline for osteoporosis (recalled). <a href="https://www.nogg.org.uk/full-guideline" target="_blank" rel="noopener">NOGG</a></li>
<li id="ref-3">FRAX fracture risk tool (recalled). <a href="https://frax.shef.ac.uk/FRAX/" target="_blank" rel="noopener">FRAX</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, thresholds, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dxacalc"]], "qc")}
` }
]
});
