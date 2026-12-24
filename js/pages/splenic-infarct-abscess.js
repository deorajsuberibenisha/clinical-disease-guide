/* Splenic infarction and splenic abscess — NEW (batch N-294, 22 Dec 2026). Related: endocarditis-adult, splenomegaly-approach, splenectomy-asplenia, sickle-cell-disease, melioidosis, myelofibrosis, antiphospholipid-syndrome, abdominal-trauma, infectious-mononucleosis, sepsis-adult. Sources (search summaries): StatPearls Splenic abscess (causes — haematogenous, endocarditis, contiguous, infarct superinfection; CT sensitivity 95–100%; antimicrobials + percutaneous drainage or splenectomy; mortality up to 47%, < 10% with appropriate management); PMC8923382/PMC4616622 (endocarditis septic embolisation → infarction → abscess); splenic infarction series (thromboembolic and infiltrative haematological causes; unsuspected APS and mitral disease; no consensus guidelines; median 6.5 days on anticoagulation). Melioidosis, sickle trait at altitude and vaccine advice recalled, marked. Calculator: spleencalc. */
registerPage({
id: "splenic-infarct-abscess",
title: "Splenic infarction and splenic abscess",
subtitle: "Focal splenic lesions presenting with left upper quadrant pain. Splenic infarction causes (via search summary): Thromboembolic: AF, infective endocarditis, LV thrombus, mitral valve disease, antiphospholipid syndrome, hypercoagulable states; Infiltrative haematological disease: myelofibrosis, CML, lymphoma, sickle cell disease; Others (recalled): vasculitis, splenic torsion, pancreatitis, high altitude in sickle trait; Splenic abscess causes (via search summary): haematogenous spread (sepsis), infective endocarditis (septic emboli causing infarction, a subset of which progress to abscess), contiguous infection (perinephric, pancreatic), and superinfection of an infarct. Risks also include immunosuppression, diabetes and IV drug use; melioidosis in South and Southeast Asia (recalled); fungal abscesses in neutropenia. Clinical: LUQ pain (radiating to the left shoulder), fever, left pleural effusion, splenomegaly. History and examination are unreliable, so diagnosis is often delayed. Diagnosis: contrast-enhanced CT (sensitivity 95–100%) or ultrasound. Infarct: wedge-shaped peripheral hypodensity. Abscess: fluid collection. Then blood cultures, echocardiography (endocarditis), ECG/Holter (AF) and thrombophilia screen as indicated. Management: Infarct: analgesia; treat the cause; anticoagulate for embolic causes (not for septic emboli without specialist advice). Complications are rare (one series: median stay 6.5 days on anticoagulation). No consensus guidelines exist; Abscess: antibiotics plus source control by percutaneous drainage (for unilocular abscesses), with splenectomy for refractory or multilocular cases. Mortality is up to 47%, or below 10% with appropriate management. Give post-splenectomy vaccines;",
age: "Adults (any age)", specs: ["gi","id","surg"],
keywords: ["splenic infarction","splenic abscess","left upper quadrant pain fever","wedge-shaped splenic infarct CT","endocarditis septic emboli spleen","atrial fibrillation splenic embolus","myelofibrosis sickle splenic infarct","percutaneous drainage splenic abscess","splenectomy refractory abscess","melioidosis splenic abscess","anticoagulation splenic infarct","left pleural effusion spleen"],
related: ["endocarditis-adult","splenomegaly-approach","splenectomy-asplenia","sickle-cell-disease","melioidosis","myelofibrosis","antiphospholipid-syndrome","abdominal-trauma","infectious-mononucleosis","sepsis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Left upper quadrant pain with fever or an embolic source suggests splenic infarction or abscess — get contrast CT, look for endocarditis (echo, cultures), AF, haematological disease or APS; treat infarcts with analgesia, the cause and (for bland emboli) anticoagulation, and abscesses with antibiotics plus percutaneous drainage, reserving splenectomy (with vaccines) for failure.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>LUQ ± shoulder.</p></div>
<div><h4>Test</h4><p>Contrast CT.</p></div>
<div><h4>Infarct</h4><p>Emboli, blood.</p></div>
<div><h4>Abscess</h4><p>Endocarditis.</p></div>
<div><h4>Drain</h4><p>Percutaneous.</p></div>
<div><h4>Spleen out</h4><p>Vaccinate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider melioidosis and tuberculosis in splenic abscesses in diabetic patients, and splenic infarction in people with sickle trait at high altitude — CT is available at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon, often delayed diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>End-arterial supply → wedge infarcts; septic emboli seed abscesses.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Anticoagulation for infarct; drainage vs splenectomy.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>LUQ pain, fever, splenomegaly, left effusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pancreatitis, renal colic, pyelonephritis, rib fracture, pneumonia, splenic rupture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT, cultures, echo, ECG, FBC/film, thrombophilia/APS screen.</li></ul>
` },

{ id: "staging", title: "Splenic lesion tool", html: `
<p>Tick features: the tool suggests cause and management.</p>
<div class="calc" data-calc="spleencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; drainage for abscess.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("vancomycin")}; ${dr("metronidazole")}; ${dr("enoxaparin")} (bland emboli).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Sickle cell: crises, autosplenectomy.</li><li>Neutropenia: fungal abscesses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, murmur, splenic wedge", "Endocarditis — cultures, echo"],["AF not anticoagulated, LUQ pain", "Infarct — anticoagulate"],["Multiloculated abscess failing drainage", "Splenectomy + vaccines"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, haemorrhage, sepsis, pseudocyst.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat imaging; vaccines if splenectomy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("LUQ pain ± fever", [F.s("Contrast CT"), F.a, F.d("Abscess?"), F.b([["Yes", F.e("Antibiotics + drainage")], ["No", F.e("Infarct: cause, anticoagulate if bland embolic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No echo", "Missed endocarditis", "Echo"],["Anticoagulating septic emboli blindly", "Bleeding", "Specialist advice"],["Forgetting vaccines", "OPSI", "Vaccinate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CT appearance of infarct?", "Wedge-shaped peripheral hypodensity.")}
${qa("Intern/MO", "Key investigation for cause?", "Echocardiogram.")}
${qa("Specialist", "Abscess treatment?", "Antibiotics + percutaneous drainage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Splenic abscess (via search summary). <a href="https://www.statpearls.com/articlelibrary/viewarticle/29377" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">Splenic abscess review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8923382/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Splenic infarction series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4616622/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, CT, management, mortality", "<span class='warn'>Search summary</span>", "StatPearls, reviews"],["Regional causes, vaccines", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "spleencalc"]], "qc")}
` }
]
});
