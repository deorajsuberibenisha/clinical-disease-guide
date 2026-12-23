/* Postoperative delirium (POD) — NEW (batch N-270, 22 Dec 2026). Related: delirium-adult, hipfx-adult, frailty, perioperative-care, general-anaesthesia, dementia-adult, polypharmacy-deprescribing, acute-postoperative-pain, anticholinergic-burden, alcohol-withdrawal. Sources (search summaries): Aldecoa C, et al. Update of the ESAIC evidence-based and consensus-based guideline on postoperative delirium in adult patients (Eur J Anaesthesiol 2024;41:81–108; PMID 37599617; PMC10763721): literature April 2015–February 2022; POD = precipitating anaesthesia/surgery factors interacting with predisposing vulnerability; modifiable factors include depth of anaesthesia, analgesia and haemodynamic stability; 13 recommendations, 5 strong (preoperative risk assessment, optimisation, discussing prevention, non-drug multicomponent intervention, weighing dexmedetomidine benefit–risk). Incidence, EEG specifics, screening tools, treatment and HELP recalled, marked. Calculator: podcalc. */
registerPage({
id: "postoperative-delirium",
title: "Postoperative delirium (POD)",
subtitle: "An acute, fluctuating disturbance of attention and cognition occurring in the hours to 5 days after surgery. It affects about 10–50% of older surgical patients (higher after hip fracture, cardiac and major vascular surgery, and emergency surgery). POD is linked with longer stay, complications, institutionalisation, long-term cognitive decline (perioperative neurocognitive disorders) and death. Hypoactive delirium is common and easily missed. ESAIC 2023 update (13 recommendations; 5 strong): POD arises when anaesthesia- and surgery-related precipitating factors meet predisposing vulnerability. Assess preoperative risk factors (strong): age over 65–70, frailty, cognitive impairment or dementia, previous delirium, sensory impairment, multimorbidity, malnutrition, alcohol, depression, polypharmacy, anaemia; Optimise the preoperative condition (strong): anaemia, nutrition, medications (reduce anticholinergics and benzodiazepines), fluid status, avoid prolonged fasting; Discuss risk and prevention with patients and families (strong); Non-drug multicomponent interventions for at-risk patients (strong): reorientation, family presence, glasses and hearing aids, early mobilisation, sleep promotion, hydration and nutrition, bowel and bladder care, avoiding catheters and restraints, cognitive stimulation (e.g. HELP programme); Prophylactic dexmedetomidine: weigh benefits and risks (strong), given conflicting data (cardiac vs non-cardiac); Intraoperative: monitor anaesthetic depth (processed EEG) to avoid excessive depth and burst suppression; adequate analgesia (multimodal, regional where possible, opioid-sparing); haemodynamic stability; Postoperative: screen at least once per shift until day 5 with a validated tool (4AT, CAM, CAM-ICU, Nu-DESC); Treatment: find and treat causes (pain, hypoxia, infection, urinary retention, constipation, hypoglycaemia, electrolytes, drugs, alcohol withdrawal, bleeding or anaemia); non-drug measures. Antipsychotics only for severe distress or danger, at a low dose and short course (haloperidol 0.5 mg; avoid in Parkinson's or Lewy body dementia); benzodiazepines only for alcohol withdrawal. Follow up cognition after discharge.",
age: "Older adults undergoing surgery", specs: ["surg","medicine","psych"],
keywords: ["postoperative delirium","POD older surgical patients","ESAIC 2023 delirium guideline","delirium risk factors surgery frailty dementia","multicomponent delirium prevention HELP","dexmedetomidine delirium prophylaxis","processed EEG anaesthetic depth delirium","4AT CAM screening postoperative","hip fracture delirium","perioperative neurocognitive disorder","haloperidol postoperative delirium","avoid benzodiazepines elderly surgery"],
related: ["delirium-adult","hipfx-adult","frailty","perioperative-care","general-anaesthesia","dementia-adult","polypharmacy-deprescribing","acute-postoperative-pain","anticholinergic-burden","alcohol-withdrawal"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Postoperative delirium is common in older patients: assess and optimise risk before surgery, discuss with families, use non-drug multicomponent prevention, avoid deep anaesthesia, benzodiazepines and anticholinergics, give good opioid-sparing analgesia, screen every shift (4AT/CAM) to day 5, treat causes; antipsychotics only short-term for danger/distress.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Age, frailty, dementia.</p></div>
<div><h4>Prevent</h4><p>Multicomponent.</p></div>
<div><h4>Anaesthesia</h4><p>Not too deep.</p></div>
<div><h4>Screen</h4><p>4AT/CAM.</p></div>
<div><h4>Treat</h4><p>Causes.</p></div>
<div><h4>Avoid</h4><p>Benzos.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older patients with hip fractures and emergency surgery in Bhutanese hospitals are at high risk — encourage family members to stay, bring glasses and hearing aids, keep familiar routines, and avoid diazepam and promethazine for sleep after surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preventable in about a third of cases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neuroinflammation, neurotransmitter imbalance (cholinergic deficit, dopamine excess), stress response.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Dexmedetomidine; EEG-guided anaesthesia effect size.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Inattention, fluctuation, disorganised thinking; hypoactive or hyperactive.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dementia, depression, non-convulsive status, stroke, emergence agitation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>4AT/CAM; bloods, glucose, SpO₂, bladder scan, ECG, infection screen, drug review.</li></ul>
` },

{ id: "staging", title: "POD risk tool", html: `
<p>Tick risk factors: the tool estimates risk and lists prevention steps.</p>
<div class="calc" data-calc="podcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prevent, screen, treat causes.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} regular; ${dr("haloperidol")} (low dose, short-term); avoid ${dr("diazepam")}/${dr("promethazine")}; dexmedetomidine (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: highest risk; family involvement.</li><li>Parkinson's/DLB: no haloperidol; continue PD medicines on time.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Quiet, drowsy 85-year-old day 2 after hip repair", "Hypoactive delirium — 4AT, find cause"],["Pulling lines, aggressive", "De-escalate, causes, haloperidol 0.5 mg if danger"],["PD patient missed levodopa doses", "Restart on time (NG/dispersible)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, pressure ulcers, prolonged stay, cognitive decline, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cognitive review after discharge; inform GP.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older patient for surgery", [F.s("Risk assessment"), F.a, F.d("High risk?"), F.b([["Yes", F.e("Optimise, multicomponent prevention, screen each shift")], ["No", F.e("Routine care + screening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing hypoactive delirium", "Untreated causes", "Screen routinely"],["Benzodiazepines for agitation", "Worse delirium", "Avoid"],["Undertreated pain", "Triggers delirium", "Multimodal analgesia"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening tool?", "4AT or CAM.")}
${qa("Intern/MO", "First step when delirium found?", "Find and treat causes.")}
${qa("Specialist", "Intraoperative modifiable factor?", "Anaesthetic depth (avoid burst suppression).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Aldecoa C, et al. ESAIC guideline update on postoperative delirium (2024) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37599617/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ESAIC POD guideline full text (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10763721/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Updated ESAIC guidelines on POD — commentary (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11164714/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Concept, strong recommendations", "<span class='warn'>Search summary</span>", "ESAIC 2023"],["Incidence, EEG, screening, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "podcalc"]], "qc")}
` }
]
});
