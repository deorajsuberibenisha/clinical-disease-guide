/* Cytokine release syndrome and ICANS (CAR-T and bispecific therapy) — NEW (batch N-386, 22 Dec 2026). Related: febrile-neutropenia, infusion-reactions, haemophagocytic-lymphohistiocytosis, immune-checkpoint-inhibitor-toxicity, tumour-lysis-syndrome, non-hodgkin-lymphoma, acute-lymphoblastic-leukaemia, myeloma-adult, sepsis-adult, first-seizure-adult. Sources (search summaries): ASTCT consensus grading for CRS and neurologic toxicity (Lee et al., Biol Blood Marrow Transplant 2019, PubMed 30592986); institutional algorithms — UW Health, NHS Wales ICANS, LHSC (tocilizumab 8 mg/kg max 800 mg, dexamethasone doses, methylprednisolone 1 g); PMC8403007, PMC7042979, PMC8153820, PMC7793717 tables. CRS grade definitions, onset timing, sepsis exclusion, ICE components, HLH-like toxicity, alert cards recalled, marked. Calculator: crscalc. */
registerPage({
id: "cytokine-release-syndrome",
title: "Cytokine release syndrome and ICANS (CAR-T and bispecific therapy)",
subtitle: "ASTCT consensus grading (Lee et al. 2019) and institutional algorithms (via search summary): CRS graded by fever plus the most severe of hypotension or hypoxia; ICANS graded by the most severe of ICE score (10 normal; 7–9 grade 1; 3–6 grade 2; 0–2 grade 3; 0 and unarousable grade 4), consciousness, seizures, motor findings, raised ICP/cerebral oedema; tocilizumab 8 mg/kg IV (max 800 mg) for CRS, dexamethasone 10 mg IV if no response; ICANS grade 1 — consider dexamethasone 10 mg every 12 h in some protocols and levetiracetam; grade 2 higher dexamethasone; tocilizumab not for ICANS alone; grade 3–4 ICU, methylprednisolone 1 g/day if refractory; protocols vary. Recalled: CRS grade 1 fever ≥ 38 °C; grade 2 hypotension not needing vasopressors and/or low-flow oxygen; grade 3 one vasopressor and/or high-flow oxygen; grade 4 multiple vasopressors and/or positive pressure; onset day 1–14 (bispecifics often after first doses); always exclude neutropenic sepsis — cultures and broad-spectrum antibiotics; ICE score — orientation 4, naming 3 objects 3, following commands 1, writing a sentence 1, counting back from 100 by 10 1; HLH-like syndromes; patients carry alert card and stay near centre for 4 weeks;",
age: "Adults and children receiving CAR-T cells or bispecific antibodies", specs: ["onc","emerg","neuro"],
keywords: ["cytokine release syndrome","CRS","ICANS","CAR-T toxicity","CAR T cell therapy side effects","bispecific antibody toxicity","tocilizumab CRS","ICE score","immune effector cell neurotoxicity","fever after CAR-T"],
related: ["febrile-neutropenia","infusion-reactions","haemophagocytic-lymphohistiocytosis","immune-checkpoint-inhibitor-toxicity","tumour-lysis-syndrome","non-hodgkin-lymphoma","acute-lymphoblastic-leukaemia","myeloma-adult","sepsis-adult","first-seizure-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After CAR-T cell or bispecific antibody therapy, an immune "storm" can cause fever, low blood pressure and low oxygen (cytokine release syndrome) and confusion, word-finding difficulty, seizures or coma (ICANS); grade it with the ASTCT system (fever plus worst of hypotension or hypoxia; ICE score for the brain), always treat as possible neutropenic sepsis too, call the treating haematology team immediately, give tocilizumab for CRS grade 2 or above and dexamethasone for ICANS, and escalate to ICU for grade 3–4.${r(1,2)}</p>
<div class="glance">
<div><h4>CRS</h4><p>Fever, BP, O₂.</p></div>
<div><h4>ICANS</h4><p>ICE score.</p></div>
<div><h4>Also</h4><p>Sepsis cover.</p></div>
<div><h4>CRS ≥ 2</h4><p>Tocilizumab.</p></div>
<div><h4>ICANS</h4><p>Dexamethasone.</p></div>
<div><h4>Grade 3–4</h4><p>ICU.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CAR-T and bispecific therapies are given abroad; a Bhutanese patient returning after treatment may present to JDWNRH with fever or confusion — check their alert card, contact the treating centre urgently, give antibiotics for possible neutropenic sepsis and follow their toxicity protocol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CRS occurs in most CAR-T recipients, severe in a minority; ICANS often follows CRS (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Activated T cells release IFN-γ, IL-6 and other cytokines; endothelial activation causes capillary leak and blood–brain barrier disruption.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylactic steroids/tocilizumab; dexamethasone dose for grade 1–2 ICANS.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, rigors, tachycardia, hypotension, hypoxia.</li><li>Confusion, dysphasia, tremor, handwriting change, seizures, cerebral oedema.</li><li>Organ dysfunction (renal, liver), coagulopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neutropenic sepsis, HLH/MAS, tumour lysis, drug reaction, CNS infection, disease progression.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cultures, FBC, CRP, ferritin, LFT, renal, coagulation, fibrinogen.</li><li>ICE score every 8–12 h; CT/MRI brain, EEG if ICANS.</li></ul>
` },

{ id: "staging", title: "CRS tool", html: `
<p>Enter values: the tool grades CRS and ICANS.</p>
<div class="calc" data-calc="crscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Grade 1 CRS: supportive, antipyretics, antibiotics if neutropenic.${r(1,2)}</li><li>Grade ≥ 2 CRS: tocilizumab 8 mg/kg (max 800 mg), repeat; dexamethasone if refractory.</li><li>ICANS: dexamethasone; levetiracetam; no tocilizumab for isolated ICANS.</li><li>Grade 3–4: ICU, vasopressors, high-dose steroids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Tocilizumab; ${dr("dexamethasone")}; ${dr("methylprednisolone")}; ${dr("levetiracetam")}; ${dr("paracetamol")}; ${dr("noradrenaline")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: same grading; CAPD tool for ICANS in young children.</li><li>Bispecifics: CRS usually mild, early doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 3 fever, BP 85/50 after fluids", "Grade 2 — tocilizumab, cultures, antibiotics"],["ICE score 5", "Grade 2 ICANS — dexamethasone"],["Seizure", "Grade 3 — ICU, benzodiazepine, levetiracetam"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, respiratory failure, cerebral oedema, HLH, infections, cytopenias.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stay near treatment centre ~4 weeks; no driving 8 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever or confusion after CAR-T", [F.s("Sepsis cover, grade CRS/ICANS"), F.a, F.d("Grade ≥ 2?"), F.b([["Yes", F.e("Tocilizumab/dexamethasone, specialist")], ["No", F.e("Supportive, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as sepsis only", "Untreated CRS", "Grade and give tocilizumab"],["Tocilizumab for isolated ICANS", "May worsen", "Steroids"],["Not contacting treating centre", "Protocol deviation", "Call early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cytokine targeted?", "IL-6 (tocilizumab).")}
${qa("Intern/MO", "CRS grading basis?", "Fever plus worst of hypotension or hypoxia.")}
${qa("Specialist", "ICE score 0–2?", "Grade 3 ICANS.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASTCT consensus grading (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/30592986/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NHS Wales — ICANS guidance (via search summary). <a href="https://performanceandimprovement.nhs.wales/functions/networks-and-planning/cancer/wcn-documents/clinician-hub/treatment/icans/" target="_blank" rel="noopener">NHS Wales</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading, tocilizumab, steroids", "<span class='warn'>Search summary</span>", "ASTCT, protocols"],["CRS grade definitions, ICE parts", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "crscalc"]], "qc")}
` }
]
});
