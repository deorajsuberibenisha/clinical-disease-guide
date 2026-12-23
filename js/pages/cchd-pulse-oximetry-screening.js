/* Newborn pulse oximetry screening for critical congenital heart disease — NEW (batch N-259, 22 Dec 2026). Related: chd-child, newborn-examination, innocent-murmur, patent-ductus-arteriosus, pphn-child, neoshock-child, septal-child, neosepsis-child, transient-tachypnoea-newborn, altitude-adult. Sources: no search run for this topic this batch — content recalled from AAP-endorsed strategies for CCHD screening (Kemper 2011) and the 2020 updated simplified algorithm (Martin et al., Pediatrics 2020: pass ≥ 95% right hand or foot and ≤ 3% difference; fail &lt; 90%; one repeat), UK NSC pilot data, Cochrane review (Plana 2018: sensitivity ~76%, specificity ~99.9%), and high-altitude screening studies, marked. Calculator: cchdcalc. */
registerPage({
id: "cchd-pulse-oximetry-screening",
title: "Newborn pulse oximetry screening for critical congenital heart disease",
subtitle: "Critical congenital heart disease (CCHD: needing surgery or catheter intervention in the first year) affects about 2–3 per 1000 births. Up to a third are missed by antenatal scans and the newborn examination, and present with collapse when the duct closes. Targets: hypoplastic left heart, pulmonary atresia, tetralogy of Fallot, TAPVR, transposition, tricuspid atresia, truncus arteriosus. Coarctation and interrupted aortic arch are often missed by oximetry. Method (AAP 2011, updated algorithm 2020): measure SpO₂ in the right hand (pre-ductal) and either foot (post-ductal) after 24 hours of age (or before discharge if earlier), with the baby calm and warm. Result (2020 simplified algorithm): PASS: SpO₂ 95% or more in the right hand OR foot, AND a difference of 3% or less; FAIL (refer immediately): under 90% in the right hand or foot; REPEAT (once, after 1 hour): 90–94% in both, or a difference over 3%. If still abnormal, it is a FAIL; UK and European protocols vary (e.g. a pass of 95% or more with a difference of 2% or less; 2 repeats). A FAIL needs urgent evaluation: Full examination (femoral pulses, 4-limb BP), sepsis assessment, chest X-ray; Echocardiogram; Exclude respiratory causes (pneumonia, PPHN, TTN); If duct-dependent disease is suspected: prostaglandin E1 (alprostadil or dinoprostone) infusion and transfer to a cardiac centre; A pass does not exclude all heart disease: teach parents the warning signs (breathlessness, poor feeding, sweating, blue or grey colour, lethargy). High-altitude births: SpO₂ is physiologically lower above about 2000 m, giving more false positives (adjusted thresholds or repeat strategies are used in high-altitude regions).",
age: "Newborns", specs: ["neo","cardio"],
keywords: ["pulse oximetry screening newborn","critical congenital heart disease CCHD","pre ductal post ductal saturation","right hand foot SpO2 difference","AAP 2020 CCHD algorithm","duct dependent lesion prostaglandin","newborn screening heart","high altitude pulse oximetry false positive","coarctation missed oximetry","alprostadil neonate","failed oximetry echo","hypoplastic left heart"],
related: ["chd-child","innocent-murmur","patent-ductus-arteriosus","pphn-child","neoshock-child","septal-child","neosepsis-child","transient-tachypnoea-newborn","altitude-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After 24 h, measure SpO₂ in the right hand and a foot: pass if ≥ 95% in either with ≤ 3% difference; &lt; 90% anywhere = fail (urgent echo); 90–94% or &gt; 3% difference → repeat once in an hour; a fail with suspected duct-dependent lesion needs prostaglandin and a cardiac centre; a pass does not exclude coarctation.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>≥ 24 h.</p></div>
<div><h4>Where</h4><p>R hand + foot.</p></div>
<div><h4>Pass</h4><p>≥ 95%, Δ ≤ 3.</p></div>
<div><h4>Fail</h4><p>&lt; 90%.</p></div>
<div><h4>Else</h4><p>Repeat once.</p></div>
<div><h4>Duct</h4><p>Prostaglandin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many Bhutanese births occur at 2000–3000 m, where normal newborn SpO₂ is lower — expect more screen positives; repeat when calm and warm, examine carefully, and refer persistent fails to JDWNRH for echo ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Cheap, effective screen that saves lives ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Duct closure unmasks duct-dependent pulmonary or systemic circulation; mixing lesions cause hypoxaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds and repeat numbers; altitude adjustment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none before collapse; cyanosis, tachypnoea, weak femorals.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, PPHN, sepsis, TTN, polycythaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>SpO₂ pre/post-ductal; echo if fail; CXR, 4-limb BP.</li></ul>
` },

{ id: "staging", title: "CCHD screen tool", html: `
<p>Enter right-hand and foot saturations: the tool gives pass, repeat or fail.</p>
<div class="calc" data-calc="cchdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Echo; prostaglandin if duct-dependent.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alprostadil/dinoprostone infusion (specialist; watch apnoea).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>High altitude: more false positives.</li><li>Early discharge: screen before leaving.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hand 97, foot 92", "Difference 5% — repeat in 1 h; if persists, echo"],["Both 88%", "Fail — urgent echo, consider prostaglandin"],["Pass, but weak femorals day 4", "Coarctation — urgent echo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed CCHD → shock, death; false positives → anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Parent education on warning signs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn ≥ 24 h", [F.s("SpO₂ right hand + foot"), F.a, F.d("< 90% any?"), F.b([["Yes", F.e("Fail → echo")], ["No", F.e("≥ 95% & Δ ≤ 3 pass; else repeat once")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening crying/cold baby", "False result", "Calm, warm"],["Assuming pass = normal heart", "Missed coarctation", "Examine femorals"],["Delaying prostaglandin", "Collapse", "Start on suspicion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sites?", "Right hand and either foot.")}
${qa("Intern/MO", "Fail threshold?", "&lt; 90%.")}
${qa("Specialist", "Lesion often missed?", "Coarctation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Martin GR, et al. Updated CCHD screening algorithm (Pediatrics 2020) (recalled, not searched). <a href="https://publications.aap.org/pediatrics/article/146/1/e20191650/37040" target="_blank" rel="noopener">AAP</a></li>
<li id="ref-2">Kemper AR, et al. Strategies for implementing CCHD screening (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/21987707/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Plana MN, et al. Pulse oximetry screening for CCHD (Cochrane 2018) (recalled). <a href="https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD011912.pub2/full" target="_blank" rel="noopener">Cochrane</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Algorithm, accuracy, altitude", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cchdcalc"]], "qc")}
` }
]
});
