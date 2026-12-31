/* Amniotic fluid embolism (AFE) — NEW (batch N-369, 22 Dec 2026). Related: maternal-collapse, pph-preg, dic-adult, intrapartum-emergencies, transfusion-adult, anaphylaxis-adult, vte-pregnancy, preeclampsia-preg, caesarean-section, uterine-rupture. Sources (search summaries): SMFM Clinical Guidelines #9 — Amniotic fluid embolism: diagnosis and management 2016 (PubMed 26987420; clinical diagnosis, triad, CPR, delivery ≥ 23 weeks after arrest, vasopressors, avoid excess fluid, massive transfusion); SMFM Special Statement 2021 checklist (PubMed 33417901); MSD Manual AFE (1:1:1 transfusion, vasopressors over fluids in RV failure). Incidence, prodrome, differential, TXA/fibrinogen recalled, marked. Calculator: afecalc. */
registerPage({
id: "amniotic-fluid-embolism",
title: "Amniotic fluid embolism (AFE)",
subtitle: "SMFM Clinical Guideline #9 (2016, via search summary): AFE is a clinical diagnosis — no lab test confirms or excludes it; classic triad of sudden hypoxia and hypotension, often followed by coagulopathy, during labour, birth or soon after; immediate high-quality CPR (BLS/ACLS); multidisciplinary team; deliver immediately if arrest and fetus ≥ 23 weeks; oxygenate and ventilate, vasopressors/inotropes, avoid excess fluid (right ventricular failure); early clotting assessment and massive transfusion protocol (1:1:1). SMFM 2021 checklist. Recalled: rare (about 2–8 per 100,000 births) but a leading cause of maternal death; prodrome of agitation, sense of doom, numbness; seizures; differential PE, anaphylaxis, haemorrhage, eclampsia, MI, high spinal; tranexamic acid and fibrinogen for bleeding; survivors need ICU;",
age: "Women in labour, at caesarean section or immediately postpartum", specs: ["obg","emerg"],
keywords: ["amniotic fluid embolism","AFE","anaphylactoid syndrome of pregnancy","maternal collapse labour","sudden hypoxia hypotension delivery","obstetric DIC","perimortem caesarean","resuscitative hysterotomy","massive transfusion obstetric"],
related: ["maternal-collapse","pph-preg","dic-adult","intrapartum-emergencies","transfusion-adult","anaphylaxis-adult","vte-pregnancy","preeclampsia-preg","caesarean-section","uterine-rupture"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A woman who suddenly becomes breathless, blue, hypotensive or collapses during labour, caesarean section or within 30 minutes of birth — often followed by massive bleeding from DIC — may have amniotic fluid embolism; there is no test to confirm it, so call for help, start high-quality CPR if no pulse, deliver the baby within 5 minutes of arrest if ≥ 20–23 weeks, support oxygenation and blood pressure with vasopressors rather than large fluid volumes, and replace clotting factors early with a massive transfusion protocol.${r(1,2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Hypoxia, shock, DIC.</p></div>
<div><h4>When</h4><p>Labour to 30 min after.</p></div>
<div><h4>Test</h4><p>None — clinical.</p></div>
<div><h4>Arrest</h4><p>CPR + deliver.</p></div>
<div><h4>BP</h4><p>Vasopressors.</p></div>
<div><h4>Bleeding</h4><p>MTP 1:1:1.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, AFE is managed with the national maternal collapse and PPH protocols; district hospitals must call for help early, start CPR with left uterine displacement, and request blood products from the nearest blood bank while arranging transfer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 2–8 per 100,000 births; mortality 20–60% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fetal material entering maternal circulation triggers an anaphylactoid reaction: pulmonary vasoconstriction, right heart failure, then left heart failure and consumptive coagulopathy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>"A-OK" (atropine, ondansetron, ketorolac) is reported in case series only; not standard.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden dyspnoea, hypoxia, cyanosis, hypotension, cardiac arrest.</li><li>Seizures, confusion, sense of doom.</li><li>Bleeding from all sites, uterine atony, DIC.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pulmonary embolism, haemorrhage, anaphylaxis, eclampsia, high spinal/local anaesthetic toxicity, MI, sepsis, uterine rupture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Do not delay treatment for tests.</li><li>FBC, coagulation, fibrinogen (or viscoelastic tests), ABG, crossmatch, troponin, ECG.</li><li>Bedside echo: dilated right ventricle.</li></ul>
` },

{ id: "staging", title: "AFE response tool", html: `
<p>Enter findings: the tool gives the immediate checklist.</p>
<div class="calc" data-calc="afecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Call for help: obstetrics, anaesthesia, ICU, blood bank.${r(1,2)}</li><li>Cardiac arrest: CPR with left uterine displacement; resuscitative hysterotomy/caesarean within 5 minutes if ≥ 20 weeks (fundus at or above umbilicus).</li><li>Oxygen, intubate if needed; vasopressors (noradrenaline), inotropes; cautious fluids.</li><li>Coagulopathy: massive transfusion 1:1:1, fibrinogen replacement, tranexamic acid; treat atony.</li><li>ICU after stabilisation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("adrenaline_arrest")} in arrest; ${dr("noradrenaline")}; ${dr("tranexamic_acid")}; ${dr("oxytocin")} and ${dr("carboprost")} for atony.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>At caesarean under regional anaesthesia: exclude high block and local anaesthetic toxicity.</li><li>Early pregnancy (abortion, amniocentesis): rare cases.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Collapse at full dilatation, no pulse", "CPR, assisted birth/caesarean within 5 min"],["Hypoxia then bleeding after caesarean", "AFE likely — MTP, fibrinogen"],["Collapse, rash, wheeze after antibiotic", "Think anaphylaxis — adrenaline"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, hypoxic brain injury, multiorgan failure, hysterectomy, neonatal hypoxia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief family and staff; report to maternal death/near-miss review; counselling.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden collapse in labour", [F.s("Call for help, ABC, left tilt"), F.a, F.d("Pulse?"), F.b([["No", F.e("CPR; deliver within 5 min")], ["Yes", F.e("O₂, vasopressors, MTP, ICU")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for a confirmatory test", "Delay kills", "Clinical diagnosis"],["Litres of fluid for hypotension", "RV failure worsens", "Vasopressors"],["Late fibrinogen", "Uncontrolled DIC", "Early clotting tests"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad of AFE?", "Hypoxia, hypotension, coagulopathy.")}
${qa("Intern/MO", "Timing of delivery after maternal arrest?", "Within 5 minutes.")}
${qa("Specialist", "Why limit fluids?", "Right ventricular failure.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SMFM Clinical Guideline #9 — Amniotic fluid embolism (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26987420/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">SMFM checklist for initial management of AFE (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33417901/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, resuscitation, transfusion", "<span class='warn'>Search summary</span>", "SMFM"],["Incidence, prodrome, TXA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "afecalc"]], "qc")}
` }
]
});
