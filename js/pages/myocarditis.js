/* Myocarditis. NEW disease (batch N-49, 6 Dec 2026).
   Sources read directly: Bhutan STG 2024 (acute myocarditis listed among causes of heart failure in children). NEML 2025 (enalapril 5 mg,
   carvedilol 3.125/12.5 mg, bisoprolol, metoprolol, spironolactone 25 mg, furosemide 40 mg and injection, dobutamine; colchicine NOT on
   NEML). Merck Manual Professional, Myocarditis (2026: causes — viruses incl. parvovirus B19, HHV-6, enteroviruses, SARS-CoV-2 in < 1% of
   COVID-19; mRNA vaccine < 0.01% mostly males 12–29; Chagas; clozapine; immune checkpoint inhibitors; giant cell, eosinophilic, sarcoid;
   hs-troponin sensitivity 64–100%; CMR diagnosis needs ≥ 1 T2-based and ≥ 1 T1-based criterion; endomyocardial biopsy if fulminant,
   ventricular arrhythmia, heart block or suspected giant cell; coronary angiography/CT to exclude coronary disease; guideline-directed
   heart-failure therapy; NSAIDs/colchicine for chest pain but avoid NSAIDs when LVEF is reduced; immunosuppression only for giant cell,
   eosinophilic, sarcoid, checkpoint-inhibitor and autoimmune types; pacing for heart block; mechanical circulatory support; avoid
   strenuous activity 3–6 months, return guided by MRI, Holter and exercise ECG). Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC
   Guidelines for the management of myocarditis and pericarditis. Eur Heart J 2025;46(40):3952–4041. doi 10.1093/eurheartj/ehaf192
   (items used only where read verbatim: ST elevation in 20–60%, a normal ECG does not exclude myocarditis; echocardiography is the
   basic imaging test; biopsy for high-risk presentations; routine viral serology not recommended apart from HIV, HCV and bacterial
   causes; coronary assessment by ACS likelihood; definitions — acute ≤ 4 weeks; fulminant = needs inotropes or mechanical support;
   complicated = LVEF < 50%, sustained ventricular arrhythmia, high-grade AV block, heart failure or shock). */
registerPage({
id: "myocarditis",
title: "Myocarditis",
subtitle: "Inflammation of the heart muscle, usually after a viral infection, sometimes from medicines, vaccines or autoimmune disease. It can look like a heart attack — chest pain, raised troponin, ECG changes with normal coronaries — or present as heart failure, arrhythmia or sudden collapse. Most recover with heart-failure care and rest from strenuous exercise; fulminant cases need ICU support.",
age: "Any age; often young adults and children", specs: ["cardio", "medicine", "paeds", "emerg"],
keywords: ["myocarditis", "viral myocarditis", "fulminant myocarditis", "giant cell myocarditis", "myopericarditis", "troponin with normal coronaries", "cardiac MRI", "endomyocardial biopsy", "vaccine myocarditis", "COVID myocarditis", "checkpoint inhibitor myocarditis", "clozapine myocarditis", "chest pain young", "acute heart failure child"],
related: ["pericarditis-adult", "hf-adult", "hf-child", "acs-adult", "cardiomyopathy-adult", "arrhythmia-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Myocarditis is inflammation of the heart muscle. It ranges from mild chest pain with a raised troponin to cardiogenic shock (Merck; ESC 2025).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Causes</h4><p>Viruses most often; also medicines (clozapine, checkpoint inhibitors), mRNA vaccine (rare), autoimmune disease (Merck).</p></div>
<div><h4>Suspect</h4><p>Chest pain, breathlessness, palpitations after a viral illness; raised troponin.</p></div>
<div><h4>ECG</h4><p>ST elevation in 20–60%, but a normal ECG does not exclude it (ESC).</p></div>
<div><h4>Confirm</h4><p>Echo first; cardiac MRI; exclude coronary disease (Merck; ESC).</p></div>
<div><h4>Treat</h4><p>Heart-failure medicines; ICU support if fulminant (Merck).</p></div>
<div><h4>Rest</h4><p>No strenuous exercise for 3–6 months (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG lists acute myocarditis among the causes of heart failure in children. NEML has <b>enalapril</b>, <b>carvedilol</b>, <b>bisoprolol</b>, <b>metoprolol</b>, <b>spironolactone</b>, <b>furosemide</b> and <b>dobutamine</b>. Colchicine is not on the NEML. Cardiac MRI, endomyocardial biopsy and mechanical circulatory support are not available in Bhutan — a patient with a <b>fulminant or complicated</b> course (falling ejection fraction, ventricular arrhythmia, heart block, shock) needs early referral abroad after stabilisation at JDWNRH.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
<p>Myocarditis may be caused by infection, toxins, medicines or the immune system. In many cases no cause is found (Merck).${r(2)}</p>
${tbl(["Group", "Examples (Merck)"], [
["Viruses", "Parvovirus B19, HHV-6, enteroviruses (Coxsackie), influenza, SARS-CoV-2 (< 1% of COVID-19), HIV"],
["Vaccine", "mRNA COVID-19 vaccine — < 0.01%, mostly males aged 12–29, usually mild"],
["Parasites / bacteria", "Chagas disease; diphtheria; Lyme"],
["Medicines", "Clozapine, immune checkpoint inhibitors, some chemotherapy"],
["Immune", "Giant cell myocarditis, eosinophilic myocarditis, sarcoidosis, SLE"]])}
${tbl(["ESC 2025 term", "Definition"], [
["Acute", "Symptoms ≤ 4 weeks"],
["Complicated", "LVEF < 50%, sustained ventricular arrhythmia, high-grade AV block, heart failure or shock"],
["Fulminant", "Needs inotropes or mechanical circulatory support"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Myocarditis", [F.s("Virus / drug / immune trigger"), F.a, F.e("Injury and inflammation of heart muscle cells"), F.a, F.d("Outcome"), F.a, F.b([["Heals", F.ok("Most cases")], ["Pump failure", F.e("Heart failure, shock")], ["Electrical", F.e("Arrhythmia, heart block, sudden death")], ["Chronic", F.e("Dilated cardiomyopathy")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "ESC 2025", "This guide"], [
["Viral serology", "—", "Not routinely; test HIV, HCV and bacterial causes only", "Do not send routine viral panels"],
["Biopsy", "Fulminant, ventricular arrhythmia, heart block, suspected giant cell", "High-risk presentations; intermediate case by case", "Refer high-risk cases"],
["Chest pain relief", "NSAIDs/colchicine; avoid NSAIDs if LVEF reduced", "—", "Same; colchicine not on NEML"],
["Return to sport", "Avoid strenuous activity 3–6 months; test before return", "—", "3–6 months, specialist clearance"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Presentation", "Detail"], [
["Chest pain (infarct-like)", "Often young, after a viral illness; raised troponin; normal coronaries"],
["Heart failure", "Breathlessness, oedema, fatigue; new low ejection fraction"],
["Arrhythmia", "Palpitations, syncope, ventricular arrhythmia, heart block"],
["Cardiogenic shock", "Fulminant myocarditis — hypotension, poor perfusion"],
["Sudden death", "Young people, especially during exertion"],
["Children", "Breathlessness, poor feeding, vomiting, tachycardia out of proportion to fever"],
["Pericardial features", "Pleuritic pain, rub — myopericarditis (see pericarditis page)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Acute coronary syndrome", "Risk factors, regional wall motion, coronary occlusion"],
["Pericarditis", "Pleuritic pain, rub, effusion; troponin normal or mildly raised"],
["Takotsubo", "Older woman, emotional stress, apical ballooning"],
["Pulmonary embolism", "Hypoxia, right heart strain"],
["Dilated cardiomyopathy", "Chronic course, family history"],
["Sepsis with myocardial depression", "Clear infectious source"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Notes"], [
["Troponin", "Usually raised; hs-troponin sensitivity 64–100% (Merck)"],
["ECG", "ST elevation in 20–60%; also T inversion, arrhythmia, AV block; normal ECG does not exclude (ESC)"],
["Echocardiography", "Basic imaging test (ESC): LV function, wall motion, effusion"],
["Coronary angiography or CT", "To exclude coronary disease, depending on ACS likelihood (Merck; ESC)"],
["Cardiac MRI", "Diagnosis: ≥ 1 T2-based and ≥ 1 T1-based criterion (Merck)"],
["Endomyocardial biopsy", "High-risk: fulminant, ventricular arrhythmia, heart block, suspected giant cell (Merck; ESC)"],
["Viral serology", "Not routinely; HIV and HCV testing (ESC)"],
["CRP, FBC (eosinophils), BNP", "Inflammation; eosinophilic cause; heart failure"],
["Holter", "Arrhythmia"]])}
` },

{ id: "staging", title: "Myocarditis risk sorter", html: `
<p>Tick the findings. The tool sorts the case as uncomplicated, complicated or fulminant (ESC 2025 definitions) and lists the next steps from the sources.</p>
<div class="calc" data-calc="myoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>All patients</h4>
<ul><li>Admit with cardiac monitoring if troponin is raised or ECG/echo abnormal.</li>
<li>Stop a suspected causative drug (e.g. clozapine, checkpoint inhibitor) with the prescriber (Merck).</li>
<li>Avoid strenuous activity and competitive sport for <b>3–6 months</b>; return guided by MRI, Holter and exercise ECG (Merck).${r(2)}</li></ul>
<h4>Chest pain with preserved LV function</h4>
<ul><li>NSAID (${dr("ibuprofen")}) or ${dr("colchicine")} for pain; <b>avoid NSAIDs if LVEF is reduced</b> (Merck).</li></ul>
<h4>Heart failure / reduced LVEF</h4>
<ul><li>Guideline-directed therapy (Merck): ${dr("enalapril")}, a beta-blocker (${dr("carvedilol")}, ${dr("bisoprolol")} or ${dr("metoprolol")}), ${dr("spironolactone")}, ${dr("furosemide")} for congestion. See heart-failure pages for doses.</li></ul>
<h4>Fulminant / shock</h4>
<ul><li>ICU; inotropes (${dr("dobutamine")}); mechanical circulatory support where available — arrange early transfer (Merck; ESC).${r(3)}</li></ul>
<h4>Arrhythmia</h4>
<ul><li>Temporary pacing for heart block; treat ventricular arrhythmia (Merck).</li></ul>
<h4>Specific immunosuppression</h4>
<ul><li>Only for biopsy-proven or clearly defined types: giant cell, eosinophilic, sarcoid, checkpoint-inhibitor, autoimmune (Merck). Specialist decision.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("enalapril"), "Reduced LVEF", "NEML"],
[dr("carvedilol"), "Reduced LVEF", "NEML"],
[dr("spironolactone"), "Reduced LVEF", "NEML"],
[dr("furosemide"), "Congestion", "NEML"],
[dr("dobutamine"), "Shock", "NEML"],
[dr("ibuprofen"), "Chest pain, normal LVEF only", "NEML; avoid if LVEF low"],
[dr("colchicine"), "Chest pain / myopericarditis", "Not on NEML"],
["Immunosuppressants", "Specific types only", "Specialist"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "STG: a cause of heart failure; symptoms may mimic chest infection or gastroenteritis"],
["Young male after mRNA vaccine", "Rare (< 0.01%), usually mild (Merck)"],
["Athletes", "Sport restriction 3–6 months; tests before return (Merck)"],
["Cancer on checkpoint inhibitors", "Can be severe — stop drug, specialist immunosuppression (Merck)"],
["Clozapine users", "A recognised cause — stop clozapine with the psychiatrist (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man, 22, chest pain a week after flu, ST elevation, troponin high", "Exclude ACS (angiography/CT by risk); echo; likely myocarditis — monitor"],
["Child with 'pneumonia', tachycardia 180 and an enlarged liver", "Think myocarditis with heart failure — ECG, echo, troponin"],
["Myocarditis, LVEF 25%, BP falling", "Fulminant — dobutamine, ICU, urgent transfer for mechanical support"],
["New complete heart block in myocarditis", "Temporary pacing; consider giant cell — biopsy"],
["Recovered footballer wants to play next week", "Not before 3–6 months and normal tests"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Heart failure, cardiogenic shock", "Fulminant cases"],
["Ventricular arrhythmia, sudden death", "Especially with exertion"],
["Heart block", "Giant cell, sarcoid, Lyme"],
["Dilated cardiomyopathy", "Long-term"],
["Recurrence", "Possible"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review with echo and ECG after recovery; Holter and exercise ECG (and MRI where available) before return to strenuous activity at 3–6 months (Merck). Continue heart-failure medicines while LVEF is reduced.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Lymphocytic myocarditis — histology", src: "images/myocarditis-histology.jpg", mod: "Histopathology (H&E stain)", ctx: "Endomyocardial tissue", loc: "Heart muscle", find: "Lymphocytes infiltrating between muscle fibres (white arrow) with a damaged, necrotic muscle cell (black arrow)", interp: "Lymphocytic myocarditis — inflammation with myocyte necrosis, the tissue picture behind the raised troponin", by: "Mikael Häggström", page: "https://commons.wikimedia.org/wiki/File:Histopathology_of_lymphocytic_myocarditis_with_myocyte_necrosis,_annotated.jpg", lic: "CC0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest pain or heart failure + raised troponin", [F.e("ECG, echo; exclude ACS"), F.a, F.d("Coronaries normal / low ACS likelihood?"), F.a, F.s("Probable myocarditis"), F.a, F.d("LVEF < 50%, VA, heart block, HF or shock?"), F.a, F.b([["No", F.ok("Monitor; pain relief; rest 3–6 months")], ["Yes", F.e("HF therapy; ICU; refer for MRI/biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Thrombolysing myocarditis as STEMI", "Bleeding risk without benefit", "Assess ACS likelihood; coronary imaging"],
["Dismissing a normal ECG", "Myocarditis missed (ESC)", "Troponin and echo"],
["NSAIDs with low LVEF", "Worsens heart failure", "Avoid (Merck)"],
["Early return to sport", "Sudden death", "3–6 months, tests"],
["Sending large viral panels", "No change in management", "Not routine (ESC)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of myocarditis?", "Viral infection.")}
${qa("Intern/MO", "Does a normal ECG rule out myocarditis?", "No (ESC 2025).")}
${qa("Intern/MO", "How long to avoid strenuous exercise?", "3–6 months (Merck).")}
${qa("Specialist", "ESC definition of fulminant myocarditis?", "Requires inotropes or mechanical circulatory support.")}
${qa("Specialist", "Indications for endomyocardial biopsy?", "Fulminant course, ventricular arrhythmia, heart block, suspected giant cell myocarditis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (heart failure in children). National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Myocarditis. 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/myocarditis-and-pericarditis/myocarditis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J 2025;46(40):3952–4041. <a href="https://doi.org/10.1093/eurheartj/ehaf192" target="_blank" rel="noopener">doi:10.1093/eurheartj/ehaf192</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "Cause of heart failure in children"],
["Merck myocarditis", "<span class='pass'>Read directly</span>", "2026"],
["ESC 2025", "<span class='pass'>Partly read</span>", "Only verbatim items used; no doses taken from it"],
["Biopsy indications", "<span class='pass'>2 sources</span>", "Merck + ESC"],
["Sport restriction 3–6 months", "<span class='unv'>1 source</span>", "Merck"],
["Heart-failure doses", "<span class='pass'>See HF pages</span>", "Not repeated here"],
["Calculator", "<span class='pass'>Tested</span>", "myoplan"]], "qc")}` }
]
});
