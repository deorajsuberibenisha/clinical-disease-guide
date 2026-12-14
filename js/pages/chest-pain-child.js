/* Chest pain in children and adolescents — NEW (batch N-111, 14 Dec 2026).
   Related: chest-wall-pain, asthma-child, pneumothorax-child, myocarditis, pericarditis-adult, kawasaki-child, anxiety-depression-child, innocent-murmur, syncope-child.
   Sources read: Royal Children's Hospital Melbourne clinical practice guideline, Chest pain (most causes unknown or self-limiting; cardiac
   as few as 1%; common: musculoskeletal/costochondritis, precordial catch, respiratory infection or asthma, upper GI, anxiety; ECG/CXR/blood
   only with risk factors; history elements; cardiac, PE, respiratory, GI risk factors incl. button battery; examination for compromise;
   reassurance ± paracetamol/ibuprofen; consult/discharge criteria). Search summaries: cardiac 1–10% across studies; costochondritis
   reproducible tenderness; exertional pain always evaluated. Marked: precordial catch description, Bhutan context (expert/local). No image used. */
registerPage({
id: "chest-pain-child",
title: "Chest pain in children",
subtitle: "Chest pain frightens children and parents because they think of heart attacks — but in a previously well child, the heart is the cause in about 1 in 100. A careful history and examination find the few with red flags; the rest need reassurance, simple analgesia and no tests.",
age: "Children and adolescents", specs: ["paeds", "emerg", "cardio"],
keywords: ["chest pain child", "paediatric chest pain", "costochondritis child", "precordial catch", "Texidor's twinge", "chest pain adolescent", "exertional chest pain child", "myocarditis child", "button battery", "chest pain anxiety child"],
related: ["chest-wall-pain", "asthma-child", "pneumothorax-child", "myocarditis", "pericarditis-adult", "kawasaki-child", "anxiety-depression-child", "innocent-murmur", "syncope-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cardiac causes account for <b>as few as 1%</b> of children with chest pain (RCH).${r(1)} Commonest: musculoskeletal/costochondritis, precordial catch, respiratory infection/asthma, reflux, anxiety (RCH). Investigate only with <b>risk factors</b> — exertional pain, syncope, palpitations, cardiac history, family history of sudden death (RCH).${r(1)}</p>
<div class="glance">
<div><h4>Cardiac</h4><p>~1%.</p></div>
<div><h4>Common</h4><p>Chest wall.</p></div>
<div><h4>Red flag</h4><p>Exertion, syncope.</p></div>
<div><h4>Tests</h4><p>Only if risk.</p></div>
<div><h4>Treat</h4><p>Reassure, analgesia.</p></div>
<div><h4>Battery</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers paediatric chest pain ${r(2)}. Load-carrying, archery and sport cause chest-wall strain; exam stress and anxiety are common in adolescents ${LB.loc()}. ECG is available at all district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (RCH)", html: `
${tbl(["Group", "Examples"], [
["Musculoskeletal", "Costochondritis, muscle strain, trauma, precordial catch"],
["Respiratory", "Asthma, pneumonia, pleurisy, pneumothorax"],
["GI", "Reflux, oesophagitis, foreign body/button battery"],
["Psychological", "Anxiety, panic"],
["Cardiac (rare)", "Myo/pericarditis, arrhythmia, HCM, aortic stenosis, coronary anomaly, Kawasaki aneurysm"],
["Other", "Pulmonary embolism, sickle cell, breast development " + LB.exp()]])}
` },

{ id: "patho", title: "Precordial catch", html: `<p>Sudden sharp left-sided pain at rest, worse on breathing in, lasting seconds to minutes, no signs — benign ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Practice", "RCH", "This guide"], [
["ECG for all chest pain", "Common", "Only if risk factors", "Risk-based"],
["Troponin", "Routine", "Risk-based", "Only with cardiac features"]])}
` },

{ id: "presentation", title: "History and examination (RCH)", html: `
<ul>
<li>Onset, duration, site, reproducibility, exertional/positional, quality, radiation, associated dizziness/breathlessness/palpitations (RCH) ${r(1)}.</li>
<li>Recent illness/vaccination (myopericarditis), injury, underlying conditions (e.g. Duchenne), family history.</li>
<li>Examine for distress: tachypnoea, hypoxia, abnormal pulse/BP, distended neck veins, muffled heart sounds, absent breath sounds.</li>
</ul>
` },

{ id: "ddx", title: "Risk factors for serious cause (RCH)", html: `
${tbl(["Group", "Risk factors"], [
["Cardiac", "First severe episode, radiation to arm/back, dizziness/syncope, heart disease, Kawasaki, family sudden death/arrhythmia, connective tissue disease"],
["PE", "Immobility, surgery, clotting disorder, central line"],
["Respiratory", "Pleuritic pain, haemoptysis, fever, cough, chronic lung disease"],
["GI", "Vomiting, dysphagia, food impaction, foreign body/button battery"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (RCH)"], [
["ECG", "Cardiac risk factors"],
["CXR", "Respiratory signs, trauma, foreign body"],
["Troponin, echo", "Suspected myo/pericarditis — discuss with senior"],
["None", "No risk factors"]])}
` },

{ id: "staging", title: "Chest pain risk tool", html: `
<p>Tick features: the tool separates low-risk chest pain from pain needing tests (RCH).</p>
<div class="calc" data-calc="chestpainchild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Simple analgesia: ${dr("paracetamol")}, ${dr("ibuprofen")} (RCH) ${r(1)}.</li>
<li>Reassure clearly — name the benign cause.</li>
<li>Treat asthma, reflux (${dr("omeprazole")}), anxiety as appropriate.</li>
<li>Cardiac/PE/abnormal tests: paediatrics or cardiology (RCH).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ibuprofen"), "10 mg/kg 8-hourly", "Costochondritis"],
[dr("paracetamol"), "15 mg/kg 6-hourly", ""],
[dr("omeprazole"), "1 mg/kg daily (max 20–40 mg)", "Reflux " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescent athletes", "Exertional pain → ECG, echo, cardiology"],
["Post-Kawasaki", "Coronary aneurysm"],
["Adolescent girls", "Breast development pain " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["12-year-old, sharp sternal pain, tender cartilage", "Costochondritis — reassure, ibuprofen"],
["15-year-old footballer, chest pain + faint during match", "ECG, echo, no sport until cardiology"],
["Toddler drooling, chest pain after playing with remote", "Button battery — urgent X-ray, removal"]])}
` },

{ id: "complications", title: "Pitfalls", html: `${tbl(["Pitfall", "Note"], [
["Over-investigation", "Anxiety, cost (RCH)"],
["Missing myocarditis after viral illness", "Tachycardia, low BP"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Discharge when improved with analgesia, normal vital signs, GP follow-up arranged (RCH).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with chest pain", [F.s("Unwell? Resuscitate"), F.a, F.d("Risk factors?"), F.a, F.b([["Yes", F.e("ECG ± CXR, troponin; senior/cardiology")], ["No", F.e("Reassure, analgesia, no tests")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ignoring exertional pain", "Missed HCM/coronary anomaly", "Always investigate"],
["Routine tests for chest wall pain", "False alarms", "Risk-based"],
["Missing button battery", "Oesophageal burn", "Ask about ingestion"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common identified cause?", "Musculoskeletal/costochondritis (RCH).")}
${qa("Intern/MO", "When is ECG indicated?", "Cardiac risk factors (RCH).")}
${qa("Specialist", "Proportion cardiac?", "As few as 1% (RCH).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Royal Children's Hospital Melbourne. Clinical practice guideline: Chest pain. <a href="https://www.rch.org.au/clinicalguide/guideline_index/chest_pain/" target="_blank" rel="noopener">rch.org.au</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["RCH chest pain guideline", "<span class='pass'>Read directly</span>", "Causes, risk factors"],
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["Precordial catch, doses", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "chestpainchild"]], "qc")}` }
]
});
