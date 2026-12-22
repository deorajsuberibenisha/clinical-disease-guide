/* Chest X-ray interpretation — a systematic approach — NEW (batch N-158, 22 Dec 2026). Related: ecg-interpretation, pneumonia-adult, pleural-effusion-adult, pneumothorax-adult, pulmonary-nodule, tb-adult, hf-adult, breathlessness-approach, lung-cancer-adult, imaging-radiation-safety. Sources (search summaries): StatPearls chest radiograph (NBK553874): technical adequacy — positioning, penetration, motion, lung volumes, artefacts; neglecting it causes over- and under-diagnosis. Radiopaedia/AMBOSS/RCEMLearning/Patient.info: confirm patient, AP/PA, supine/erect; rotation (clavicle heads equidistant from spinous processes); penetration (spine faintly visible behind heart); ABCDE extended mnemonic (airway, bones/soft tissue, cardiac, diaphragm, edges, fields, gastric bubble, hardware, impression); retrocardiac opacity suggests lower-lobe collapse/consolidation. Silhouette sign, cardiothoracic ratio, review areas and tube positions recalled, marked. Calculator: cxrcheck. */
registerPage({
id: "chest-xray-interpretation",
title: "Chest X-ray interpretation — a systematic approach",
subtitle: "Read every chest film the same way: check the patient, view and technical quality first, then airway, bones and soft tissue, heart and mediastinum, diaphragm, edges (pleura) and lung fields, then lines and tubes and the review areas. Always compare with old films and the clinical picture.",
age: "Adults and children", specs: ["resp","emerg","medicine","paeds"],
keywords: ["chest x-ray","CXR","chest radiograph","chest film interpretation","ABCDE chest x-ray","silhouette sign","consolidation","collapse","pneumothorax x-ray","cardiomegaly"],
related: ["pneumonia-adult","pleural-effusion-adult","pneumothorax-adult","pulmonary-nodule","tb-adult","hf-adult","breathlessness-approach","lung-cancer-adult","imaging-radiation-safety"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Check <b>technical adequacy</b> before anything else — poor films cause both over- and under-diagnosis.${r(1)} Then use a fixed sequence (ABCDE) and finish with the review areas.${r(2,3)}</p>
<div class="glance">
<div><h4>Details</h4><p>Name, date, view.</p></div>
<div><h4>RIPE</h4><p>Rotation, inspiration, penetration, exposure.</p></div>
<div><h4>A–E</h4><p>Airway → edges.</p></div>
<div><h4>Fields</h4><p>Compare sides.</p></div>
<div><h4>Hardware</h4><p>Tubes, lines.</p></div>
<div><h4>Review</h4><p>Apices, hila, behind heart.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chest X-ray is available at all district hospitals; radiologist reporting is mostly at JDWNRH and regional referral hospitals, so medical officers read many films first ${LB.loc()}. TB remains the key diagnosis to consider — upper-zone shadowing and cavities need sputum testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Before you read", html: `
<ul><li>Right patient, date, comparison films.</li><li>View: PA (erect, standard) or AP (portable/supine — heart looks bigger, effusions layer, air rises anteriorly).${r(3)}</li><li>Clinical question.</li></ul>
` },

{ id: "patho", title: "Technical quality (RIPE)", html: `
${tbl(["Check", "Adequate when", "Pitfall"], [["Rotation", "Medial clavicle ends equidistant from spinous processes", "Rotated film distorts mediastinum"],["Inspiration", "About 6 anterior or 10 posterior ribs above diaphragm", "Poor inspiration mimics basal shadowing and cardiomegaly"],["Penetration", "Vertebrae just visible behind heart", "Under-penetrated = white; over-penetrated = black lungs"],["Exposure/coverage", "Apices, costophrenic angles and lateral walls included", "Missed apical/basal disease"]])}
<p>From StatPearls and RCEMLearning;${r(1,3)} rib counts ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Mnemonics vary (ABCDE vs ABCDEFGHI);${r(2,3)} any method works if it is used every time.</p>
` },

{ id: "presentation", title: "Systematic read", html: `
<ul><li><b>A</b>irway: trachea central, carina, main bronchi.</li><li><b>B</b>ones and soft tissue: ribs, clavicles, spine, breast shadows, surgical emphysema.</li><li><b>C</b>ardiac/mediastinum: heart size (CTR &lt; 0.5 on PA), borders, aortic knuckle, hila, mediastinal width ${LB.exp()}.</li><li><b>D</b>iaphragm: right usually higher, sharp angles, free gas under diaphragm.</li><li><b>E</b>dges: pleura — effusion, thickening, pneumothorax edge.</li><li><b>F</b>ields: compare zones for opacity, lucency, nodules, Kerley lines.</li><li><b>G</b>astric bubble; <b>H</b>ardware: ETT, NG tube, CVC, drains, pacemaker.</li></ul>
` },

{ id: "ddx", title: "Key signs", html: `
${tbl(["Sign", "Meaning"], [["Silhouette sign (lost heart/diaphragm border)", "Adjacent opacity: RML/lingula (heart border), lower lobes (diaphragm)"],["Air bronchogram", "Consolidation (airspace filling)"],["Volume loss, shifted fissure/trachea toward", "Collapse"],["Meniscus, blunted angle", "Pleural effusion"],["Visible pleural line, no markings beyond", "Pneumothorax"],["Bat-wing shadowing, Kerley B lines, upper lobe diversion", "Pulmonary oedema"],["Upper-zone cavity, nodules", "TB until proven otherwise"]])}
<p>Signs ${LB.exp("STANDARD")}; retrocardiac opacity per Patient.info.${r(4)}</p>
` },

{ id: "invest", title: "Tubes and lines", html: `
<ul><li>ETT tip 3–7 cm above carina (mid-trachea) ${LB.exp()}.</li><li>NG tube: below diaphragm, deviating left into stomach, bisecting the carina.</li><li>CVC tip at cavoatrial junction / lower SVC; check for pneumothorax.</li></ul>
` },

{ id: "staging", title: "Checklist tool", html: `
<p>Tick findings: the tool lists the likely pattern and next step (standard patterns).</p>
<div class="calc" data-calc="cxrcheck"></div>
` },

{ id: "manage", title: "Review areas", html: `
<ul><li>Apices (Pancoast tumour, TB), behind the heart, hila, below the diaphragm, costophrenic angles, bones (metastases, fractures).</li></ul>
` },

{ id: "drugs", title: "Reporting", html: `
<ul><li>State view and quality, main findings, likely diagnosis, differential and recommendation (e.g. compare, CT, repeat after treatment).</li></ul>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: large thymus (sail sign) is normal; inhaled foreign body — air trapping on expiratory or decubitus film.</li><li>Supine trauma: pneumothorax may show as deep sulcus sign.</li><li>Pregnancy: CXR dose is very low; shield not required ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AP portable film, 'cardiomegaly'", "Cannot judge heart size on AP"],["Lost right heart border", "Right middle lobe consolidation/collapse"],["NG tube in right bronchus", "Do not feed — remove"]])}
` },

{ id: "complications", title: "Common misses", html: `
<p>Small apical pneumothorax, retrocardiac collapse, rib metastases, free gas under diaphragm, misplaced tubes, a nodule behind the clavicle.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat CXR at 6–8 weeks after pneumonia in smokers or over 50 to confirm resolution ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest film to read", [F.s("Patient, view, comparison"), F.a, F.s("RIPE quality check"), F.a, F.s("A–B–C–D–E–F–H"), F.a, F.e("Review areas → report with recommendation")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping quality check", "False findings", "RIPE first"],["Stopping after first abnormality", "Second lesion missed", "Finish the sequence"],["Not checking tubes", "Feeding into lung", "Hardware every time"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does the silhouette sign mean?", "Loss of a normal border from adjacent opacity.")}
${qa("Intern/MO", "Why not judge heart size on AP films?", "Magnification makes the heart look larger.")}
${qa("Specialist", "Correct NG tube position on CXR?", "Midline down oesophagus, bisects carina, crosses diaphragm, tip in left upper quadrant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chest radiograph. StatPearls (NBK553874) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK553874/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Radiopaedia. Chest radiograph assessment using ABCDE (rID 32476) (via search summary). <a href="https://doi.org/10.53347/rID-32476" target="_blank" rel="noopener">Radiopaedia</a></li>
<li id="ref-3">RCEMLearning. Systematic interpretation of the chest X-ray: adequacy (via search summary). <a href="https://www.rcemlearning.co.uk/modules/chest-and-abdominal-radiographs/lessons/systematic-interpretation-of-the-chest-xray/topic/adequacy-quality/" target="_blank" rel="noopener">RCEM</a></li>
<li id="ref-4">Patient.info. Chest X-ray — systematic approach (via search summary). <a href="https://patient.info/doctor/Chest-Film-(CXR)-Systematic-Approach.htm" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Adequacy/ABCDE", "<span class='warn'>Search summary</span>", "StatPearls/RCEM"],["Signs, tube positions", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cxrcheck"]], "qc")}
` }
]
});
