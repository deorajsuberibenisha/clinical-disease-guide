/* Lumbar puncture: indications, safety and technique — NEW (batch N-219, 22 Dec 2026). Related: csf-interpretation, meningitis-adult, meningitis-child, sah-adult, idiopathic-intracranial-hypertension, gbs-adult, ms-adult, spontaneous-intracranial-hypotension, viral-encephalitis, doac-management. Sources (search summaries): ABN (Association of British Neurologists) LP guidance 2026 (correction PDF); BSH platelet guidance (via Practical Neurology 2017 review clok.uclan / pn.bmj.com 18/6/436); Merck Manual How to do lumbar puncture; Vanderbilt VIMbook lumbar puncture; CHOP pathways concern for raised ICP and suspected meningitis; SESLHD adult LP procedure; PMC6707491: CT/MRI before LP if focal deficits, altered mental status, papilloedema, herniation signs (herniation not always predicted); CT not generally needed otherwise — consider for focal signs, papilloedema, recent seizure, immunocompromise; BSH safe platelets &gt; 40 × 10⁹/L, 20–40 individual; ABN — platelets within 24 h, INR &lt; 1.5, aspirin continue, warfarin withheld 5 days until INR &lt; 1.5; resumption after LP — UFH 1 h, LMWH 4 h, rivaroxaban/apixaban 6–8 h, dabigatran/fondaparinux 6 h. Atraumatic needle, PDPH, technique, tubes recalled, marked. Calculator: lpcalc. */
registerPage({
id: "lumbar-puncture",
title: "Lumbar puncture: indications, safety and technique",
subtitle: "Lumbar puncture (LP) is used to diagnose meningitis or encephalitis, subarachnoid haemorrhage (when CT is negative and more than 6 hours from onset), GBS, MS, idiopathic intracranial hypertension (opening pressure, therapeutic drainage), malignancy and CNS inflammatory disease, and for intrathecal drugs. Imaging before LP: do CT first if there are focal neurological signs, papilloedema, reduced or fluctuating consciousness (GCS < 13 or falling), recent seizure, immunocompromise, or signs of herniation. Routine CT is not needed otherwise. Never delay antibiotics in suspected bacterial meningitis for CT or LP. Other contraindications: local skin infection, raised ICP from a mass, posterior fossa lesion, cardiorespiratory instability, coagulopathy. Bleeding risk (ABN/BSH): platelets > 40 × 10⁹/L (20–40 individualised), checked within 24 h; INR < 1.5. Aspirin can continue. Hold warfarin about 5 days, prophylactic LMWH 12 h, treatment LMWH 24 h, DOACs 2–3 days depending on renal function. Technique: lateral decubitus (for accurate opening pressure; normal 10–25 cmH₂O) or sitting. Use the L3/4 or L4/5 interspace (Tuffier's line at the iliac crests). Aseptic technique, local anaesthetic, and an atraumatic (pencil-point) 22G needle, which reduces post-dural puncture headache (PDPH). Replace the stylet before withdrawal. Collect 3–4 tubes (cell count in the first and last; protein, glucose with paired serum glucose, Gram stain and culture, PCR, xanthochromia protected from light, oligoclonal bands). PDPH occurs in 10–30% with cutting needles. It is a positional headache within 5 days. Bed rest does not prevent it. Treat with fluids, simple analgesia and caffeine, and an epidural blood patch if persistent. Other complications: back pain, radicular pain, infection, spinal haematoma, and herniation (rare when the indications are respected).",
age: "All ages", specs: ["neuro","medicine","emerg","paeds"],
keywords: ["lumbar puncture","LP","CT before lumbar puncture","post-dural puncture headache","atraumatic needle","opening pressure","CSF collection","LP anticoagulation","LP platelet count","spinal tap","xanthochromia","epidural blood patch"],
related: ["csf-interpretation","meningitis-adult","meningitis-child","sah-adult","idiopathic-intracranial-hypertension","gbs-adult","ms-adult","spontaneous-intracranial-hypotension","viral-encephalitis","doac-management"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CT first only if focal signs, papilloedema, reduced consciousness, seizure or immunocompromise; platelets &gt; 40 and INR &lt; 1.5; aspirin can continue;${r(1,2,3)} use an atraumatic needle; never delay antibiotics for LP.</p>
<div class="glance">
<div><h4>CT first?</h4><p>Focal, papilloedema, GCS.</p></div>
<div><h4>Platelets</h4><p>&gt; 40.</p></div>
<div><h4>INR</h4><p>&lt; 1.5.</p></div>
<div><h4>Needle</h4><p>Atraumatic.</p></div>
<div><h4>Pressure</h4><p>10–25 cmH₂O.</p></div>
<div><h4>Antibiotics</h4><p>Don't delay.</p></div>
</div>
${box("bt", "Bhutan note", `<p>LP is done in district hospitals for suspected meningitis and TB meningitis — send CSF for ADA/GeneXpert where TB is possible, and give antibiotics first if CT or LP will be delayed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>LP remains essential in neurology and infection ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure gradient with intracranial mass can cause herniation after LP.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Platelet thresholds (20–50) and CT criteria.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications as listed; PDPH positional.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PDPH vs meningitis vs SAH headache.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC/clotting; CT if criteria.</li><li>CSF studies with paired glucose.</li></ul>
` },

{ id: "staging", title: "LP tool", html: `
<p>Enter values: the tool checks safety before LP.</p>
<div class="calc" data-calc="lpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety check, consent, positioning.${r(2)}</li><li>Atraumatic needle, opening pressure.</li><li>Manage PDPH.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lidocaine_iv")} (local); ${dr("paracetamol")}; ${dr("ceftriaxone")}; caffeine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: sitting/lateral, 22G spinal needle.</li><li>Obese: ultrasound to mark midline.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Suspected meningitis, GCS 10", "Antibiotics, CT, delay LP"],["On apixaban", "Hold 2–3 days if elective"],["Severe PDPH day 3", "Blood patch referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PDPH, back pain, infection, haematoma, herniation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Chase CSF results; review headache.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("LP considered", [F.s("Antibiotics if meningitis suspected"), F.a, F.d("CT criteria present?"), F.b([["Yes", F.e("CT first")], ["No", F.e("Check clotting, proceed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying antibiotics for CT", "Mortality", "Treat first"],["Cutting needle", "PDPH", "Atraumatic"],["No paired glucose", "Uninterpretable", "Send serum glucose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Interspace?", "L3/4 or L4/5.")}
${qa("Intern/MO", "Platelet threshold?", "&gt; 40 × 10⁹/L.")}
${qa("Specialist", "Does bed rest prevent PDPH?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ABN. Lumbar puncture guidance (2026) (via search summary). <a href="https://cdn.ymaws.com/www.theabn.org/resource/collection/555C7771-1AAB-41AE-AE28-211E01D3F838/26-10-ABN-LP-guidance-CORRECTION-OCT26.pdf" target="_blank" rel="noopener">ABN</a></li>
<li id="ref-2">Merck Manual. How to do lumbar puncture (via search summary). <a href="https://www.merckmanuals.com/en-ca/professional/neurologic-disorders/how-to-do-lumbar-puncture/how-to-do-lumbar-puncture" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-3">Vanderbilt VIMbook. Lumbar puncture (via search summary). <a href="https://vimbook.vumc.org/procedures/lumbar-puncture" target="_blank" rel="noopener">VUMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT criteria, platelets, INR, aspirin, warfarin, resumption", "<span class='warn'>Search summary</span>", "ABN/BSH/Merck/VUMC"],["Technique, PDPH, tubes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lpcalc"]], "qc")}
` }
]
});
