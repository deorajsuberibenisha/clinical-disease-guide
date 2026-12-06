/* Osteonecrosis (avascular necrosis) of the femoral head, knee and shoulder. NEW disease (batch N-57, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — avascular necrosis mentioned only for the nasal septum (septal haematoma); no bone section; NEML 2025
   (paracetamol, ibuprofen, diclofenac; prednisolone). Merck Manual Professional, Osteonecrosis (Aug 2026: hip > knee > shoulder;
   trauma commonest — displaced subcapital fracture, hip dislocation; nontraumatic men 30–50, bilateral hip ~60%; glucocorticoids
   (> 20 mg/day prednisone for weeks–months or > 2000 mg cumulative), alcohol > 400 mL ethanol/week > 6 months, chemo,
   thrombophilia/APS, Cushing, decompression sickness, dyslipidaemia, Gaucher, sickle cell, HIV, liver disease, transplant,
   pancreatitis, radiation, smoking, SLE; ≥ 20% idiopathic; SONK = insufficiency fracture; collapse in ~80% of large weight-bearing
   infarcts; groin pain, limp; X-ray first (sclerosis/lucency, crescent sign, collapse), MRI both hips if X-ray normal; ARCO staging;
   small asymptomatic lesions may heal; core decompression pre-collapse (protected weight bearing 4–6 weeks; ~65% satisfactory);
   osteotomy, grafting; total hip arthroplasty after collapse; drugs (anticoagulants, vasodilators, bisphosphonates) not routine;
   MRONJ separate). AAOS OrthoInfo, Osteonecrosis of the Hip (ages 40–65; causes; dull groin/buttock ache; progression months to
   over a year; X-ray crescent sign, MRI early; NSAIDs, crutches; core decompression ± grafting before collapse — walking unassisted
   ~3 months; after collapse core decompression not usually successful — total hip replacement). Petek 2019 EFORT (PMC) blocked —
   not used. */
registerPage({
id: "osteonecrosis",
title: "Osteonecrosis (Avascular Necrosis)",
subtitle: "Death of a segment of bone after its blood supply is cut off — most often the head of the femur after a hip fracture or dislocation, or after long courses of steroids or heavy drinking. It causes groin or joint pain and, if the dead bone collapses, arthritis. Early diagnosis by MRI allows joint-saving surgery; late disease needs joint replacement.",
age: "Adults 30–65; children with sickle cell disease", specs: ["ortho", "rheum", "medicine"],
keywords: ["osteonecrosis", "avascular necrosis", "AVN femoral head", "AVN hip", "steroid induced osteonecrosis", "alcohol hip pain", "groin pain limp", "crescent sign", "core decompression", "hip replacement", "SONK", "spontaneous osteonecrosis of knee", "sickle cell hip", "ARCO"],
related: ["fracture-adult", "sickle-cell-disease", "sle-adult", "alcohol-adult", "cushing-syndrome", "hip-child", "oa-adult", "hiv-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Osteonecrosis is a focal infarct of bone; the femoral head is most often affected (Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Hip fracture/dislocation; steroids; alcohol; sickle cell; SLE; HIV; ≥ 20% idiopathic.</p></div>
<div><h4>Symptom</h4><p>Groin or buttock ache, worse on weight bearing, then a limp.</p></div>
<div><h4>First test</h4><p>X-ray — may be normal for months.</p></div>
<div><h4>Key test</h4><p>MRI of both hips if X-ray normal and suspicion high.</p></div>
<div><h4>Before collapse</h4><p>Core decompression saves the joint in many.</p></div>
<div><h4>After collapse</h4><p>Total hip replacement relieves pain reliably.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG has no bone osteonecrosis section. Steroid use (including unprescribed steroids) and alcohol are common risks; ask about both in any adult with groin pain and a limp. MRI is available at the national referral hospital; core decompression and joint replacement are referral procedures. Pain relief with ${dr("paracetamol")} and ${dr("ibuprofen")} (NEML).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail (Merck; AAOS)"], [
["Sites", "Femoral head > knee > humeral head; wrist, ankle less often"],
["Age / sex", "Nontraumatic: men 30–50 (Merck); 40–65 (AAOS)"],
["Bilateral", "Nontraumatic hip disease bilateral in about 60%"],
["Natural history", "≈ 80% of large weight-bearing infarcts collapse"],
["Related entities", "SONK (insufficiency fracture), medication-related osteonecrosis of the jaw (bisphosphonates, denosumab)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Osteonecrosis", [F.b([["Trauma", F.e("Vessels torn or compressed")], ["Nontraumatic", F.e("Fat emboli, thrombosis, marrow pressure")]]), F.a, F.e("Bone marrow and osteocytes die"), F.a, F.d("Repair keeps pace?"), F.a, F.b([["Small lesion", F.ok("Heals; head stays round")], ["Large, weight-bearing", F.e("Subchondral fracture (crescent) → collapse → arthritis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Non-weight bearing alone", "Merck: not shown to improve outcome", "AAOS: crutches help pain, may slow progression", "Crutches for pain; refer for surgery"],
["Drug therapy (bisphosphonate, anticoagulant)", "Merck: marginal promise, not routine", "—", "Not routine"],
["Cell therapy with core decompression", "May improve outcome (Merck, several studies)", "Not widely available", "Specialist centres"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Site", "Features (Merck; AAOS)"], [
["Hip", "Dull groin ache radiating to thigh or buttock; pain on weight bearing; limp; reduced rotation; early pain with fairly good range"],
["Knee (true osteonecrosis)", "Pain, effusion; risk factors present"],
["SONK", "Older adult, sudden medial knee pain, no trauma"],
["Shoulder", "Less pain; disabling in crutch users"],
["Sickle cell", "Multifocal; sudden episodic pain"],
["Any site", "Asymptomatic for weeks–months after the insult"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Hip osteoarthritis", "Older, gradual, joint-space narrowing without crescent"],
["Septic arthritis / osteomyelitis", "Fever, raised CRP; urgent aspiration"],
["Transient osteoporosis of the hip", "Pregnancy or middle-aged men; MRI marrow oedema, resolves"],
["Stress / insufficiency fracture", "MRI fracture line"],
["Perthes disease (child)", "Ages 4–10; see hip-child page"],
["Referred pain from spine", "Back signs; hip movement painless"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Finding (Merck; AAOS)"], [
["Plain X-ray (AP + frog-leg lateral)", "Early normal; sclerosis and lucency; crescent sign; collapse; arthritis"],
["MRI (both hips)", "Most sensitive and specific; do early if X-ray normal"],
["CT", "Occasionally to detect collapse"],
["Bone scan", "Only if MRI/CT unavailable"],
["Bloods", "Usually normal; look for cause — Hb electrophoresis, lipids, coagulation/APS, HIV, liver tests"],
["Staging", "ARCO (size, location, collapse, arthritis)"]])}
` },

{ id: "staging", title: "Risk and next-step helper", html: `
<p>Enter steroid and alcohol exposure, tick risk factors and choose the X-ray result.</p>
<div class="calc" data-calc="onrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All patients (Merck; AAOS)</h4>
<ul><li>Remove or reduce the cause: lowest effective steroid dose, stop alcohol, manage sickle cell disease and thrombophilia.</li>
<li>Pain: ${dr("paracetamol")}, NSAIDs such as ${dr("ibuprofen")}; crutches or a stick; physiotherapy for strength and range.</li>
<li>Image the other hip.</li></ul>
<h4>Before collapse</h4>
<ul><li>Small, asymptomatic, non-weight-bearing lesions may heal without treatment.</li>
<li>Symptomatic or medium-to-large lesions: <b>core decompression</b> (± bone graft or concentrated marrow cells); protected weight bearing 4–6 weeks; satisfactory results in about 65% (Merck); walking unassisted in about 3 months (AAOS).</li>
<li>Osteotomy or vascularised fibular graft in specialised centres.</li></ul>
<h4>After collapse / arthritis</h4>
<ul><li>Total hip arthroplasty — most reliable pain relief; satisfaction about 95% (Merck). Core decompression is not usually successful once the head has collapsed (AAOS).</li>
<li>Knee and shoulder: more often non-operative; partial or total replacement for advanced disease.</li></ul>
<h4>SONK</h4>
<ul><li>Usually heals: analgesia, crutches, progressive weight bearing, physiotherapy (Merck).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("paracetamol"), "Pain", "Standard"],
[dr("ibuprofen"), "Pain", "Short courses; caution kidney, stomach"],
[dr("diclofenac"), "Pain", "Alternative NSAID"],
["Bisphosphonates, anticoagulants, vasodilators", "Disease-modifying (unproven)", "Not routine (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Long-term steroid users (asthma, SLE, transplant, nephrotic)", "Risk rises with dose and duration; may be multifocal and affect shoulders (Merck)"],
["Heavy drinkers", "> 400 mL ethanol/week for > 6 months (Merck)"],
["Sickle cell disease", "Multifocal; episodic pain (Merck)"],
["HIV", "Listed risk factor (Merck)"],
["Divers", "Decompression sickness"],
["Older adults with sudden knee pain", "Think SONK"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["35-year-old man, prednisolone for months, groin pain, normal X-ray", "MRI both hips; refer if lesion found"],
["Young adult after displaced femoral neck fracture fixation, pain at 1 year", "X-ray/MRI for osteonecrosis"],
["Collapse of femoral head on X-ray", "Total hip replacement referral"],
["70-year-old woman, sudden medial knee pain", "SONK — analgesia, crutches, staged weight bearing"],
["Adolescent with sickle cell and hip pain", "MRI; haematology; orthopaedic review"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Collapse of the joint surface", "≈ 80% of large weight-bearing lesions (Merck)"],
["Secondary osteoarthritis", "Pain, loss of motion"],
["Bilateral or multifocal disease", "Systemic causes"],
["Surgical complications", "Fracture after core decompression; arthroplasty complications"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat X-ray every few months after core decompression or in observed small lesions; MRI if symptoms change. Review steroid and alcohol exposure at each visit.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Osteonecrosis of the femoral head", src: "images/osteonecrosis-femur.jpg", mod: "MRI", ctx: "45-year-old man with AIDS (HIV is a listed risk factor)", loc: "Left femoral head", find: "Abnormal signal in the femoral head marking a necrotic segment", interp: "Avascular necrosis of the femoral head — MRI shows it before plain X-ray does (Merck)", by: "Jmarchn", page: "https://commons.wikimedia.org/wiki/File:Osteonecrosis_femur_2img.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Groin/joint pain with risk factor", [F.e("X-ray"), F.a, F.d("Collapse or arthritis?"), F.a, F.b([["Yes", F.ok("Joint replacement referral")], ["No / normal", F.e("MRI both hips")]]), F.a, F.d("Osteonecrosis, pre-collapse?"), F.a, F.ok("Core decompression ± graft; remove cause")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Accepting a normal X-ray", "Early disease missed until collapse", "MRI when suspicion is high"],
["Imaging only the painful hip", "Bilateral in about 60%", "MRI both hips"],
["Not asking about steroids and alcohol", "Cause continues", "Take an exposure history"],
["Core decompression after collapse", "Usually fails", "Arthroplasty"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of osteonecrosis?", "Trauma — displaced subcapital femoral neck fracture or hip dislocation.")}
${qa("Student", "Two leading nontraumatic causes?", "Glucocorticoids and excessive alcohol.")}
${qa("Intern/MO", "Best test when the X-ray is normal?", "MRI of both hips.")}
${qa("Specialist", "Steroid exposure linked to osteonecrosis?", "> 20 mg/day prednisone for weeks–months or > 2000 mg cumulative (Merck).")}
${qa("Specialist", "What is SONK?", "An insufficiency fracture of the knee in older adults — usually heals non-operatively.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Osteonecrosis. Aug 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/osteonecrosis/osteonecrosis-on" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Academy of Orthopaedic Surgeons. OrthoInfo: Osteonecrosis of the Hip. <a href="https://www.orthoinfo.org/en/diseases--conditions/osteonecrosis-of-the-hip/" target="_blank" rel="noopener">orthoinfo.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No bone osteonecrosis section"],
["Merck osteonecrosis", "<span class='pass'>Read directly</span>", "Aug 2026"],
["AAOS OrthoInfo hip", "<span class='pass'>Read</span>", "Current"],
["Steroid and alcohol thresholds", "<span class='unv'>1 source</span>", "Merck"],
["Core decompression before collapse; THA after", "<span class='pass'>2 sources</span>", "Merck + AAOS"],
["Petek 2019 EFORT review", "<span class='unv'>Not read</span>", "PMC bot check — not bypassed"],
["Calculator", "<span class='pass'>Tested</span>", "onrisk"]], "qc")}` }
]
});
