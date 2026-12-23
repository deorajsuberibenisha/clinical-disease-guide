/* Pain assessment across ages and abilities — NEW (batch N-226, 22 Dec 2026). Related: acute-postoperative-pain, chronic-pain, cancer-pain, neuropathic-pain, icu-sedation-analgesia, dementia-adult, intellectual-disability-adult, trauma-child, last-days-of-life, procedural-sedation. Sources (recalled with local body screen): validated pain assessment tools — NRS/VRS/VAS (adults); FLACC (Merkel 1997; used widely in paediatric guidelines); Wong–Baker FACES; FPS-R; PIPP-R/NIPS (neonates); PAINAD (Warden 2003) and Abbey Pain Scale (dementia); BPS (Payen 2001) and CPOT (Gélinas 2006), recommended in SCCM PADIS 2018 for ICU pain assessment; DN4 (Bouhassira 2005). No web search this chapter (tool definitions are long-standing); scoring bands recalled, marked. Calculator: painscalc. */
registerPage({
id: "pain-assessment",
title: "Pain assessment across ages and abilities",
subtitle: "Pain is under-recognised and under-treated, especially in infants, people with dementia or intellectual disability, critically ill patients, and those with language barriers. Self-report is the gold standard whenever the person can give it. Assess site, onset, character, radiation, associated features, timing, exacerbating and relieving factors, severity (SOCRATES), functional impact, mood and sleep, and the meaning of the pain to the patient, along with type (nociceptive, neuropathic, nociplastic), red flags, and previous analgesic response. Tools by group: Adults able to self-report: Numeric Rating Scale 0–10 (mild 1–3, moderate 4–6, severe 7–10), Verbal Rating Scale, Visual Analogue Scale. Brief Pain Inventory for function; Children: FLACC (Face, Legs, Activity, Cry, Consolability; 0–10) for ages 2 months to 7 years or non-verbal children; Wong–Baker FACES or Faces Pain Scale–Revised from about 3–4 years; NRS from about 8 years; Neonates: PIPP-R, NIPS; Dementia or severe cognitive impairment: PAINAD (breathing, vocalisation, facial expression, body language, consolability; 0–10) or Abbey Pain Scale. Watch for behaviour change, agitation and withdrawal; Critically ill or ventilated: Behavioral Pain Scale (BPS 3–12) or CPOT (0–8; > 2 suggests pain); Neuropathic screening: DN4; Reassess after interventions (30–60 minutes after parenteral and oral analgesia), document pain as the \"fifth vital sign\", and focus on function goals rather than zero pain in chronic pain. Treat according to severity and type with multimodal analgesia (paracetamol, NSAIDs, opioids judiciously, adjuvants, regional techniques) plus non-drug methods (positioning, distraction, sucrose or breastfeeding for infant procedures, physiotherapy, psychological support). Address cultural factors: stoicism may lead to under-reporting.",
age: "All ages", specs: ["medicine","paeds","pall"],
keywords: ["pain assessment","pain scale","numeric rating scale","FLACC","Wong-Baker FACES","PAINAD","Abbey pain scale","CPOT","behavioral pain scale","neonatal pain PIPP","SOCRATES pain","pain in dementia"],
related: ["acute-postoperative-pain","chronic-pain","cancer-pain","neuropathic-pain","icu-sedation-analgesia","dementia-adult","intellectual-disability-adult","trauma-child","procedural-sedation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Self-report (NRS 0–10) whenever possible; FLACC/FACES in children, PAINAD in dementia, CPOT/BPS in ICU; reassess after every intervention and treat by severity and type.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Adults</h4><p>NRS 0–10.</p></div>
<div><h4>Children</h4><p>FLACC, FACES.</p></div>
<div><h4>Neonates</h4><p>PIPP-R.</p></div>
<div><h4>Dementia</h4><p>PAINAD.</p></div>
<div><h4>ICU</h4><p>CPOT, BPS.</p></div>
<div><h4>Reassess</h4><p>30–60 min.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stoicism and reluctance to 'trouble' staff are common among older Bhutanese patients — ask directly, use faces scales with children and patients with limited literacy, and document scores on observation charts ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Measurement drives better pain control ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Nociceptive, neuropathic and nociplastic mechanisms; affective modulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Cut-offs for treatment and age ranges for tools.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Verbal report, facial grimace, guarding, vital-sign changes (non-specific).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium, distress, hunger (infants), constipation, urinary retention.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Score with the appropriate tool.</li><li>Look for treatable causes.</li></ul>
` },

{ id: "staging", title: "Pain score tool", html: `
<p>Score FLACC/PAINAD items or enter NRS: the tool grades severity.</p>
<div class="calc" data-calc="painscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multimodal analgesia by severity.${r(2)}</li><li>Non-drug measures.</li><li>Reassess and document.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("diclofenac")}; ${dr("tramadol")}; ${dr("morphine")}; ${dr("ketamine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older people: start low; check renal function.</li><li>Infants: sucrose, skin-to-skin for procedures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Agitated patient with dementia", "PAINAD — consider pain first"],["Ventilated, sedated patient", "CPOT before more sedation"],["Child denies pain but guarding", "FLACC/observe behaviour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Untreated pain: delirium, immobility, chronic pain; overtreatment: sedation, respiratory depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess regularly; chronic pain functional goals.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient possibly in pain", [F.s("Can self-report?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("NRS/FACES")], ["No", F.e("FLACC/PAINAD/CPOT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on vital signs", "Insensitive", "Use tools"],["Sedating agitation without pain check", "Missed pain", "Score first"],["No reassessment", "Under/over-treatment", "Re-score"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "FLACC components?", "Face, Legs, Activity, Cry, Consolability.")}
${qa("Intern/MO", "Pain tool in dementia?", "PAINAD or Abbey.")}
${qa("Specialist", "ICU pain tools?", "CPOT and BPS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merkel SI, et al. The FLACC: a behavioral scale for scoring postoperative pain in young children (Pediatr Nurs 1997) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/9220806/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Devlin JW, et al. SCCM PADIS guidelines (Crit Care Med 2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/30113379/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Warden V, et al. Development and psychometric evaluation of the PAINAD scale (JAMDA 2003) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/12807591/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tool components and ranges", "<span class='warn'>Recalled</span>", "Primary tool papers"],["Age ranges, cut-offs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "painscalc"]], "qc")}
` }
]
});
