/* Spinal anaesthesia: practice, complications and safety — NEW (batch N-219, 22 Dec 2026). Related: perioperative-care, labour-preg, previous-caesarean-vbac, local-anaesthetic-toxicity, lumbar-puncture, doac-management, vte-prophylaxis, acute-postoperative-pain, acute-urinary-retention, arrest-adult. Sources (search summaries): Spinal anaesthesia complication reviews (PMC10504890 and table; PubMed 37582578; PMC10762496; RCoA spinal infographics 2025; Springer chapter 978-3-319-49386-2_15; core.ac.uk; Unpad nursing article): multisociety international consensus guideline on PDPH (Reg Anesth Pain Med 2024;49(7):471-501); PDPH incidence after dural puncture 10–30% (predominantly young women, obstetric); unintentional dural puncture with epidural needle ~1.5%, 52.1% develop PDPH; hypotension common, due to sympathetic blockade vasodilation, obstetric hypotension linked to maternal and fetal morbidity; complications include hypotension, accidental dural puncture, epidural haematoma, nerve injury. ASRA time limits, bupivacaine doses, phenylephrine, high spinal management, haematoma window recalled, marked. Calculator: spinalcalc. */
registerPage({
id: "spinal-anaesthesia",
title: "Spinal anaesthesia: practice, complications and safety",
subtitle: "Spinal (subarachnoid) anaesthesia means injecting local anaesthetic into the CSF below the conus (L3/4 or L4/5), giving a dense, rapid block. It is widely used for caesarean section, lower limb orthopaedics (including hip fracture), urology, hernia and perineal surgery, and is often the safest choice in resource-limited settings. The usual drug is hyperbaric (heavy) bupivacaine 0.5%: about 2.2–2.8 mL with intrathecal opioid for caesarean section, and 2–3 mL for lower limb surgery (dose individualised by height, age and surgery). Use a pencil-point needle (25–27G). Contraindications: patient refusal, raised ICP, local infection, coagulopathy or anticoagulation within ASRA/ESAIC time limits, severe hypovolaemia, and fixed cardiac output states (relative: severe aortic stenosis). Complications: Hypotension (sympathetic block; very common at caesarean): prophylactic phenylephrine infusion, left uterine displacement, co-loading with fluid; Bradycardia: atropine. Nausea; High or total spinal: breathlessness, arm weakness, hypotension, bradycardia, then apnoea and loss of consciousness. Support airway, ventilation and circulation, and intubate; Inadequate block: convert to GA; Urinary retention, pruritus (opioids), shivering; PDPH: about 1% with pencil-point needles, more in young women. Fluids, caffeine, analgesia, blood patch; Transient neurological symptoms. Local anaesthetic systemic toxicity (rare with spinal doses); Rare but serious: spinal or epidural haematoma (anticoagulants), meningitis, abscess, nerve injury, cardiac arrest; Monitor BP every 2–3 minutes after injection and test block height (cold or touch; T4 for caesarean section). After the procedure: neurological checks until the block regresses. Escalate urgently for new back pain, a prolonged or worsening block, or a dense motor block beyond the expected time (haematoma: emergency MRI and decompression within 8 h).",
age: "Adults and obstetric patients", specs: ["surg","obg","emerg"],
keywords: ["spinal anaesthesia","subarachnoid block","hyperbaric bupivacaine","spinal hypotension","high spinal","total spinal","post-dural puncture headache spinal","spinal for caesarean","phenylephrine spinal","spinal haematoma","neuraxial anticoagulation","regional anaesthesia"],
related: ["perioperative-care","labour-preg","previous-caesarean-vbac","local-anaesthetic-toxicity","lumbar-puncture","doac-management","acute-postoperative-pain","acute-urinary-retention","arrest-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hypotension from sympathetic block is common (prophylactic phenylephrine at caesarean); PDPH risk depends on needle (pencil-point lowest; 2024 multisociety PDPH guideline);${r(1,2,3)} recognise high spinal early; new back pain or prolonged block = haematoma until proven otherwise.</p>
<div class="glance">
<div><h4>Drug</h4><p>Heavy bupivacaine.</p></div>
<div><h4>Needle</h4><p>Pencil-point.</p></div>
<div><h4>BP</h4><p>Phenylephrine.</p></div>
<div><h4>High block</h4><p>Airway, intubate.</p></div>
<div><h4>Anticoag</h4><p>Time limits.</p></div>
<div><h4>Red flag</h4><p>Prolonged block.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Spinal anaesthesia is the main technique for caesarean section and many surgeries in Bhutan's district hospitals — ensure vasopressors, airway equipment and lipid emulsion are immediately available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Spinal anaesthesia avoids airway risks of GA ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Local anaesthetic blocks nerve roots; sympathetic block causes vasodilation; baricity determines spread.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Doses, PDPH prevention and treatment.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Block onset within minutes; hypotension, nausea, bradycardia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>High spinal vs vasovagal vs LAST vs anaphylaxis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Platelets/clotting if indicated.</li><li>Block height testing.</li></ul>
` },

{ id: "staging", title: "Spinal tool", html: `
<p>Enter details: the tool checks safety and complications.</p>
<div class="calc" data-calc="spinalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pre-check: consent, coagulation, anticoagulant timing.</li><li>Vasopressor prophylaxis.${r(2)}</li><li>Monitor block regression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bupivacaine")}; ${dr("atropine")}; ${dr("ondansetron")}; ${dr("morphine")}; phenylephrine, ephedrine (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obstetric: aortocaval compression, lower doses.</li><li>Elderly hip fracture: small doses, BP care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Arm weakness, dyspnoea after spinal", "High spinal — airway support"],["Enoxaparin treatment dose 12 h ago", "Delay (need 24 h)"],["Leg weakness 10 h after spinal", "Emergency MRI — haematoma"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypotension, high spinal, PDPH, haematoma, infection, nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurological checks until full recovery; PDPH review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Spinal planned", [F.s("Check anticoagulants/clotting"), F.a, F.d("Safe?"), F.b([["Yes", F.e("Spinal + vasopressor + monitoring")], ["No", F.e("GA or delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring anticoagulant timing", "Haematoma", "Check times"],["Slow BP checks", "Severe hypotension", "Every 2–3 min"],["Dismissing prolonged block", "Paraplegia", "Urgent MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common complication?", "Hypotension.")}
${qa("Intern/MO", "Prevent obstetric spinal hypotension?", "Phenylephrine infusion, uterine displacement.")}
${qa("Specialist", "Window for haematoma decompression?", "Ideally within 8 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Multisociety international consensus on PDPH (Reg Anesth Pain Med 2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37582578/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Spinal anaesthesia complications review (PMC10504890) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10504890" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RCoA. Spinal anaesthesia infographics 2025 (via search summary). <a href="https://rcoa.ac.uk/sites/default/files/documents/2025-11/Spinal-infographics2025.pdf" target="_blank" rel="noopener">RCoA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PDPH incidence, hypotension mechanism, complication list", "<span class='warn'>Search summary</span>", "Reviews/consensus"],["Doses, ASRA timings, high spinal care", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "spinalcalc"]], "qc")}
` }
]
});
