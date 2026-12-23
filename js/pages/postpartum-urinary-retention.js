/* Postpartum urinary retention — NEW (batch N-280, 22 Dec 2026). Related: postnatal-care, labour-preg, assisted-vaginal-birth, perineal-tears, caesarean-section, acute-urinary-retention, uti-adult, pph-preg, prolapse-adult, urinary-incontinence-adult. Sources: no search run for this topic this batch — content recalled from UK maternity trust guidelines on postpartum bladder care (Yip SK, et al. definitions), Mulder FE, et al. Risk factors for postpartum urinary retention (2014 systematic review), RCOG/NICE intrapartum care bladder guidance, marked. Calculator: purcalc. */
registerPage({
id: "postpartum-urinary-retention",
title: "Postpartum urinary retention",
subtitle: "Inability to void spontaneously within 6 hours of vaginal birth or of catheter removal after caesarean (overt retention), or a post-void residual (PVR) over 150 mL with spontaneous voiding (covert retention). Overt retention occurs in about 0.5–4% of births; covert retention is more common. Risk factors: epidural or spinal analgesia, prolonged labour (especially second stage), instrumental delivery, perineal trauma or haematoma, primiparity, large baby, caesarean. Importance: unrecognised overdistension can cause permanent detrusor damage (long-term voiding dysfunction), UTI and pain. It is preventable with simple monitoring. Management (local maternity guidelines, RCOG/NICE-based, recalled): Record time and volume of the first void after birth (or after catheter removal). Encourage voiding within 6 hours; If unable to void by 6 hours, or the first void is under about 150–200 mL, or symptoms (suprapubic fullness, uterus displaced): bladder scan or in-out catheterisation for residual volume; PVR 150–500 mL: encourage voiding, repeat measurement; PVR over 500 mL (or above 1000 mL): indwelling catheter for 24–48 hours (some protocols up to 7 days for larger volumes), then trial without catheter; Persistent retention: teach clean intermittent self-catheterisation; urology/urogynaecology referral; exclude perineal haematoma, check for UTI; Analgesia (paracetamol, NSAIDs), mobilise, privacy, warm water over the perineum; Most resolve within days;",
age: "Postpartum women", specs: ["obg","uro"],
keywords: ["postpartum urinary retention","voiding after birth 6 hours","post void residual 150 mL","epidural urinary retention","bladder scan postpartum","indwelling catheter postpartum","trial without catheter","intermittent self catheterisation","overt covert retention","detrusor overdistension injury","instrumental delivery bladder","perineal haematoma retention"],
related: ["postnatal-care","labour-preg","assisted-vaginal-birth","perineal-tears","caesarean-section","acute-urinary-retention","uti-adult","pph-preg","prolapse-adult","urinary-incontinence-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Every woman should void within 6 hours of birth or catheter removal — record the first void, bladder-scan or catheterise if no void, a small void or symptoms, leave an indwelling catheter for 24–48 h if the residual is &gt; 500 mL then trial without catheter, teach self-catheterisation if persistent, and remember epidural, long labour and instrumental birth as risk factors; overdistension can permanently damage the bladder.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Void</h4><p>Within 6 h.</p></div>
<div><h4>Covert</h4><p>PVR &gt; 150.</p></div>
<div><h4>Risk</h4><p>Epidural.</p></div>
<div><h4>&gt; 500 mL</h4><p>Catheter 24–48 h.</p></div>
<div><h4>Persistent</h4><p>ISC.</p></div>
<div><h4>Harm</h4><p>Detrusor damage.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan's delivery units, nurses should chart time and volume of the first void after birth on the partograph/postnatal chart; where no bladder scanner is available, use in-out catheterisation to measure residual ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable bladder injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neuraxial blockade, pudendal nerve stretch, oedema, pain-reflex inhibition.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Residual thresholds; catheter duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>No voiding, frequent small voids, suprapubic mass, uterus deviated, PPH.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Oliguria (PPH, pre-eclampsia), perineal haematoma, UTI.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bladder scan/catheter residual; urine dipstick/culture.</li></ul>
` },

{ id: "staging", title: "Postpartum voiding tool", html: `
<p>Enter times and volumes: the tool suggests action.</p>
<div class="calc" data-calc="purcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Monitor, measure, catheterise per residual.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Epidural: monitor closely; catheter if prolonged block.</li><li>Perineal haematoma: drain.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["7 h after forceps, no void", "Bladder scan/catheter"],["Residual 800 mL", "Indwelling catheter 24–48 h, TWOC"],["Fails TWOC twice", "Teach ISC, urogynaecology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic voiding dysfunction, UTI, PPH (atony).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Until normal voiding; urogynaecology if persistent.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("6 h after birth", [F.s("Voided adequately?"), F.a, F.d("No / small void?"), F.b([["Yes", F.e("Scan/catheter; > 500 mL → indwelling 24–48 h")], ["No", F.e("Routine care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not recording first void", "Missed retention", "Fluid balance chart"],["Frequent small voids = 'fine'", "Overflow", "Measure residual"],["Ignoring deviated uterus", "Retention + PPH", "Check bladder"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Time limit to void?", "6 hours.")}
${qa("Intern/MO", "Covert retention threshold?", "PVR > 150 mL.")}
${qa("Specialist", "Residual > 500 mL?", "Indwelling catheter 24–48 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mulder FE, et al. Risk factors for postpartum urinary retention: systematic review (2014) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/24521361/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Yip SK, et al. Postpartum urinary retention review (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/15012602/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE CG190/NG235. Intrapartum care (bladder care) (recalled). <a href="https://www.nice.org.uk/guidance/ng235" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, thresholds, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "purcalc"]], "qc")}
` }
]
});
