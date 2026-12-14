/* Spondylodiscitis (pyogenic vertebral osteomyelitis and discitis; with tuberculous and brucellar forms) — NEW (batch N-102, 14 Dec 2026).
   Related: potts-adult, tb-adult, lbp-adult, cord-compression-adult, endocarditis-adult, sepsis-adult, brucellosis, septic-arthritis,
   osteomyelitis (see Bhutan STG 13.5), spinal-injury-adult.
   Sources read: Bhutan STG 2024 — 13.5 Osteomyelitis (haematogenous/open fracture; pain, fever, swelling, sinus; CBC; benzyl
   penicillin 6 lakh units IM 6-hourly or preferably ceftriaxone 1 g IV 12-hourly; refer urgently for drainage). Bhutan NEML 2025
   (ceftriaxone, cloxacillin, vancomycin, gentamicin, ciprofloxacin, doxycycline, rifampicin, first-line TB drugs listed).
   Merck Manual Professional, Osteomyelitis (haematogenous in adults usually vertebral; S. aureus ≥ 50%; vertebral pain and tenderness,
   spasm; paravertebral/epidural abscess; cord/root compression; ESR/CRP; X-ray changes after 2–4 weeks with disc narrowing and end-plate
   destruction; CT/MRI; biopsy and culture before antibiotics unless shock or neurological dysfunction; antibiotics 4–6 weeks (IDSA 2015
   cited); surgery for abscess, constitutional symptoms, instability, necrotic bone). Diagnostics (Basel) 2026 Part I, tuberculous vs
   pyogenic spondylodiscitis (PMC13409248: risk factors, tempo, thoracic/multilevel TB, fever in ~half, spinal tenderness 78–97%,
   blood cultures then image-guided biopsy; ~1/3 microbiological yield; Xpert MTB/RIF Ultra at first biopsy; granulomas).
   J Bone Jt Infect 2026 molecular diagnostics review (PMC13336145) noted. Marked: empirical regimen choices, MRSA cover, monitoring
   intervals, Bhutan access to MRI/biopsy (expert/local). No image used. */
registerPage({
id: "spondylodiscitis",
title: "Spondylodiscitis (vertebral osteomyelitis and discitis)",
subtitle: "Infection of the intervertebral disc and adjacent vertebral bodies, usually spread through the blood (Staphylococcus aureus in half or more), or tuberculous (Pott disease) in TB-endemic countries such as Bhutan. It presents as constant, worsening back pain with spinal tenderness, often without fever, and is easily missed until an abscess compresses the spinal cord.",
age: "Adults (mostly > 50); children (discitis)", specs: ["ortho", "id", "medicine"],
keywords: ["spondylodiscitis", "discitis", "vertebral osteomyelitis", "spinal infection", "pyogenic spondylitis", "epidural abscess", "psoas abscess", "paravertebral abscess", "back pain fever", "Pott disease", "spinal tuberculosis", "brucellar spondylitis", "Staphylococcus aureus bacteraemia", "CT-guided biopsy", "Xpert Ultra"],
related: ["potts-adult", "tb-adult", "lbp-adult", "cord-compression-adult", "endocarditis-adult", "sepsis-adult", "brucellosis", "spinal-injury-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of spondylodiscitis in <b>back pain that is constant, worse at night, with spinal tenderness</b>, raised CRP/ESR, or after a recent bacteraemia, urinary or skin infection (Merck).${r(1)} Get <b>blood cultures and MRI</b>; if stable and neurologically intact, <b>take a biopsy before antibiotics</b>, with TB tests (Xpert Ultra) on the first sample (Merck; Diagnostics 2026).${r(1)}${r(2)} Treat for about 6 weeks (pyogenic) or as spinal TB; operate for neurological deficit, abscess or instability (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Commonest organism</h4><p>S. aureus (≥ 50%).</p></div>
<div><h4>In Bhutan</h4><p>Always consider TB.</p></div>
<div><h4>Fever</h4><p>Only about half.</p></div>
<div><h4>Imaging</h4><p>MRI; X-ray late (2–4 weeks).</p></div>
<div><h4>Biopsy</h4><p>Before antibiotics if stable.</p></div>
<div><h4>Red flag</h4><p>Weak legs → emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 (13.5 Osteomyelitis): ${dr("benzylpenicillin")} 6 lakh units IM 6-hourly or, preferably, ${dr("ceftriaxone")} 1 g IV 12-hourly, and urgent referral for drainage ${r(3)}. In Bhutan, tuberculosis is a leading cause of spinal infection — send biopsy or pus for Xpert MTB/RIF and AFB culture (see potts-adult) ${LB.loc()}. MRI and CT-guided biopsy are available at JDWNRH; in districts, refer patients with suspected spondylodiscitis after blood cultures ${LB.loc()}. Brucellosis is possible in yak and cattle herders who drink raw milk (see brucellosis) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types and organisms", html: `
${tbl(["Type", "Organisms / setting", "Source"], [
["Pyogenic (haematogenous)", "S. aureus (incl. MRSA) ≥ 50%; streptococci; Gram-negative enterics (urinary source, older adults); anaerobes", "Merck"],
["Post-procedural", "After spinal surgery, epidural injection — staphylococci incl. coagulase-negative", "Diagnostics 2026"],
["Tuberculous (Pott)", "M. tuberculosis — thoracic, multilevel, large cold abscesses, gibbus", "Diagnostics 2026; potts-adult"],
["Brucellar", "Brucella — lumbar, raw milk/livestock", LB.exp()],
["Fungal", "Candida, Aspergillus — immunocompromised", LB.exp()],
["Childhood discitis", "Vascular disc; often S. aureus or Kingella; refuses to walk", "Diagnostics 2026"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Haematogenous spondylodiscitis (Merck; Diagnostics 2026)", [F.e("Bacteraemia (skin, urine, IV drug use, endocarditis, lines)"), F.a, F.e("Seeds vertebral end-plate"), F.a, F.e("Spreads to disc and adjacent vertebra"), F.a, F.b([["Outward", F.e("Paravertebral / psoas abscess")], ["Backward", F.e("Epidural abscess → cord or root compression")], ["Collapse", F.e("Kyphosis, instability")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck / IDSA", "This guide"], [
["Empirical antibiotics", "Benzyl penicillin or ceftriaxone", "Broad cover after cultures; tailor to organism", "Ceftriaxone + cloxacillin; vancomycin if MRSA risk " + LB.exp()],
["Timing of antibiotics", "Start and refer", "Biopsy first if stable and no neuro deficit", "Biopsy first where possible; never delay if septic or weak " + LB.loc()],
["Duration (pyogenic)", "—", "4–6 weeks (IDSA: 6 weeks)", "6 weeks; longer if abscess undrained"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Constant back (or neck) pain, worse at night and with movement, not relieved by rest; spinal tenderness (78–97%) and paraspinal spasm (Merck; Diagnostics 2026) ${r(1)}${r(2)}.</li>
<li>Fever in only about half; weight loss and night sweats more in TB (Diagnostics 2026) ${r(2)}.</li>
<li>Radicular pain, leg weakness, numbness, bladder/bowel symptoms → epidural abscess or cord compression (Merck).</li>
<li>Psoas abscess: flexed hip, pain on hip extension.</li>
<li>Look for the source: skin infection, urinary infection, IV lines, heart murmur (endocarditis).</li>
<li>TB: longer history (weeks–months), gibbus, cold abscess, past TB or contact.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Mechanical back pain", "Improves with rest; normal CRP (see lbp-adult)"],
["Osteoporotic vertebral fracture", "Older, sudden onset, disc spared on MRI"],
["Spinal metastases / myeloma", "Disc space spared, pedicle involvement, known cancer"],
["Erosive (Modic) degenerative change", "No enhancement/abscess; normal CRP " + LB.exp()],
["Ankylosing spondylitis", "Young, morning stiffness, sacroiliitis"],
["Epidural abscess without discitis", "Same urgency — MRI"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Blood cultures × 2 (before antibiotics)", "Positive in many pyogenic cases; may avoid biopsy (Merck; Diagnostics 2026)"],
["FBC, ESR, CRP", "Raised; CRP for monitoring (Merck)"],
["MRI whole spine with contrast", "Imaging of choice: disc + end-plate change, abscess, cord (Merck)"],
["X-ray", "Disc narrowing and end-plate erosion only after 2–4 weeks (Merck)"],
["CT-guided or open biopsy", "Culture, AFB smear/culture, Xpert MTB/RIF Ultra, histology (granulomas) (Diagnostics 2026)"],
["Brucella serology/culture", "Livestock/raw milk exposure"],
["Echocardiogram", "S. aureus or streptococcal bacteraemia, murmur (see endocarditis-adult)"],
["HIV test, glucose", "Risk factors"]])}
<p>Microbiological confirmation from biopsy is achieved in only about one-third of cases; repeat biopsy if the first is negative and the patient is stable (Diagnostics 2026) ${r(2)}.</p>
` },

{ id: "staging", title: "Spondylodiscitis work-up tool", html: `
<p>Enter the duration, CRP and level and tick risk features: the tool suggests whether features lean to TB or pyogenic infection and gives the work-up and treatment plan (Merck; Diagnostics 2026; Bhutan STG). It cannot replace tissue diagnosis.</p>
<div class="calc" data-calc="spondyplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Emergency</h4>
<ul><li>Neurological deficit or sepsis: blood cultures, then <b>immediate</b> empirical antibiotics; urgent MRI and spinal surgery (decompression/drainage) (Merck; see cord-compression-adult, sepsis-adult) ${r(1)}.</li></ul>
<h4>Stable, neurologically intact (Merck; Diagnostics 2026)</h4>
<ul>
<li>Blood cultures; hold antibiotics until a biopsy is taken (Merck) ${r(1)}.</li>
<li>Send tissue for bacterial culture, AFB, Xpert Ultra and histology (Diagnostics 2026) ${r(2)}.</li>
<li>Analgesia, brace if unstable or painful, early mobilisation when pain allows ${LB.exp()}.</li>
</ul>
<h4>Antibiotics (pyogenic)</h4>
<ul>
<li>Empirical (after samples): ${dr("ceftriaxone")} 2 g IV daily (Bhutan STG uses 1 g 12-hourly) + ${dr("cloxacillin")} 2 g IV 6-hourly; MRSA risk → ${dr("vancomycin")} ${LB.exp("regimen")}.</li>
<li>Tailor to culture; switch to oral (e.g. ${dr("ciprofloxacin")} + ${dr("rifampicin")} for staphylococci, or per sensitivities) when improving ${LB.exp()}.</li>
<li>Total about 6 weeks (IDSA via Merck: 4–6 weeks); longer for undrained abscess or implants ${r(1)}.</li>
</ul>
<h4>Tuberculous</h4>
<ul><li>Standard first-line regimen (${dr("isoniazid")}, ${dr("rifampicin")}, ${dr("pyrazinamide")}, ${dr("ethambutol")}) with extended continuation phase — see potts-adult and tb-adult; notify the National TB Programme.</li></ul>
<h4>Surgery (Merck)</h4>
<ul><li>Neurological deficit, epidural/large paravertebral abscess, instability or deformity, failure of medical treatment, persistent constitutional symptoms.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose (adult)", "Note"], [
[dr("ceftriaxone"), "2 g IV once daily (Bhutan STG: 1 g 12-hourly)", "Empirical"],
[dr("cloxacillin"), "2 g IV 6-hourly", "MSSA"],
[dr("vancomycin"), "15–20 mg/kg IV 8–12-hourly; levels", "MRSA"],
[dr("benzylpenicillin"), "6 lakh units IM 6-hourly (Bhutan STG)", "Streptococci; STG option"],
[dr("ciprofloxacin") + " + " + dr("rifampicin"), "750 mg twice daily + 450–600 mg daily", "Oral step-down " + LB.exp()],
[dr("doxycycline") + " + " + dr("rifampicin"), "≥ 12 weeks", "Brucellar spondylitis " + LB.exp()],
["TB drugs", "Per National TB guideline", "See potts-adult"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children (discitis)", "Limp, refusal to walk or sit; MRI; usually antibiotics without biopsy " + LB.exp()],
["Diabetes, dialysis, IV drug use", "Higher risk; S. aureus; endocarditis screen (Diagnostics 2026)"],
["HIV", "TB more likely"],
["Post-spinal surgery", "Wound infection, implant — surgical team"],
["Older adults", "Often afebrile, urinary source, Gram-negatives"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["65-year-old diabetic, 3 weeks low back pain, CRP 120, recent UTI", "Blood cultures, MRI, biopsy, then antibiotics"],
["Farmer, 4 months thoracic pain, weight loss, gibbus", "Spinal TB likely — MRI, biopsy for Xpert/AFB; TB treatment"],
["Back pain + new leg weakness + fever", "Emergency: cultures, antibiotics now, MRI, surgery"],
["S. aureus bacteraemia, new back pain", "MRI spine and echocardiogram"],
["Biopsy culture negative, improving on empirical treatment", "Continue 6 weeks; histology and Xpert to exclude TB"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Epidural abscess, cord compression, paraplegia", "Merck"],
["Paravertebral/psoas abscess", "Merck"],
["Vertebral collapse, kyphosis, instability", "Merck"],
["Sepsis, endocarditis", "Diagnostics 2026"],
["Relapse (≈ 10%), chronic pain", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>CRP weekly during treatment; falling CRP and pain = response ${LB.exp()}.</li>
<li>Repeat MRI only if not improving or new neurology — MRI changes lag behind clinical recovery ${LB.exp()}.</li>
<li>Review 3 and 12 months after stopping antibiotics for relapse ${LB.exp()}.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Back pain with red flags (fever, CRP, bacteraemia, TB risk)", [F.s("Blood cultures, CRP, MRI spine"), F.a, F.d("Neurological deficit or sepsis?"), F.a, F.b([["Yes", F.e("Antibiotics now + urgent surgery")], ["No", F.e("Biopsy (culture, AFB, Xpert) then antibiotics")]]), F.a, F.b([["Pyogenic", F.e("6 weeks targeted antibiotics")], ["TB", F.e("Anti-TB treatment (potts-adult)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it mechanical back pain", "Delay → paralysis", "CRP and MRI when red flags"],
["Starting antibiotics before cultures/biopsy in a stable patient", "Culture-negative, wrong duration", "Samples first"],
["Not testing for TB", "Wrong treatment in endemic areas", "Xpert Ultra on first biopsy"],
["Relying on fever", "Absent in half", "Use tenderness, CRP, MRI"],
["Missing endocarditis", "Ongoing seeding", "Echo in S. aureus/strep bacteraemia"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common organism in pyogenic vertebral osteomyelitis?", "Staphylococcus aureus (≥ 50%) (Merck).")}
${qa("Student", "When do X-ray changes appear?", "After 2–4 weeks (Merck).")}
${qa("Intern/MO", "When should antibiotics be started before biopsy?", "In shock/sepsis or with neurological dysfunction (Merck).")}
${qa("Intern/MO", "Features favouring TB over pyogenic spondylodiscitis?", "Longer history, constitutional symptoms, thoracic/multilevel disease, large abscess, deformity, TB exposure (Diagnostics 2026).")}
${qa("Specialist", "What test should be sent at the first biopsy when TB is possible?", "Xpert MTB/RIF Ultra, with AFB culture and histology (Diagnostics 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Osteomyelitis (including vertebral osteomyelitis; cites IDSA 2015 native vertebral osteomyelitis guideline). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/infections-of-joints-and-bones/osteomyelitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Differentiating tuberculous and pyogenic spondylodiscitis: Part I. Diagnostics (Basel) 2026. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13409248/" target="_blank" rel="noopener">PMC13409248</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, 13.5 Osteomyelitis; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 13.5, NEML 2025", "<span class='pass'>Read</span>", "Antibiotic options"],
["Merck osteomyelitis, Diagnostics 2026 review", "<span class='pass'>Read directly</span>", "Diagnosis, biopsy, duration, surgery"],
["Empirical regimen, oral step-down, brucella, follow-up, children", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "spondyplan"]], "qc")}` }
]
});
