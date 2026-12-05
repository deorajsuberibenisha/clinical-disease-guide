/* Congenital heart disease in adults (ACHD) — late-presenting defects, repaired patients, Eisenmenger, pregnancy. NEW page (batch N-21, 4 Dec 2026).
   Sources read directly 4 Dec 2026 (Merck Manual Professional, paediatric congenital cardiovascular chapters, adult content extracted):
   'Overview of congenital cardiovascular anomalies' (Jan 2025: ~1% of live births; VSD, secundum ASD commonest; tetralogy commonest cyanotic;
   bicuspid aortic valve most common overall 0.5–2%; more patients surviving into adulthood and starting families — genetic factors; familial prevalence ~9%).
   'Atrial septal defect' (Sept 2026: children rarely symptomatic; after age 20: pulmonary hypertension, heart failure, paradoxical emboli/stroke, atrial
   arrhythmias; adults present with exercise intolerance, dyspnoea, fatigue, arrhythmias; Eisenmenger mid–late adulthood, usually >40).
   'Coarctation of the aorta' (Apr 2023: upper-limb hypertension, weak/delayed femoral pulses, arm–leg BP gradient; mild coarctation found in adolescents/
   adults evaluated for hypertension; untreated → LVH, heart failure, endocarditis, intracranial haemorrhage (berry aneurysm), hypertensive
   encephalopathy, aortic dissection/rupture incl. in pregnancy).
   'Patent ductus arteriosus' (Sept 2026: large untreated shunt → left heart enlargement, PAH, Eisenmenger).
   'Eisenmenger syndrome' (Mar 2024: irreversible PVR rise precludes repair; pre-tricuspid shunts symptomatic at 20–40 y; cyanosis, syncope, exertional
   dyspnoea, fatigue, chest pain, palpitations, sudden death, late haemoptysis, cerebral emboli, brain abscess, endocarditis; secondary polycythaemia
   (TIA-like symptoms, headache, visual symptoms), gallstones, gout; clubbing, RV failure; treatment: PAH drugs (prostacyclins, bosentan, sildenafil/
   tadalafil), heart–lung transplant; avoid pregnancy, volume depletion, isometric exercise, high altitude, smoking; oxygen may help; phlebotomy only for
   symptomatic hyperviscosity to Hct 55–65% with saline replacement — not for compensated polycythaemia; iron deficiency harmful — replace carefully;
   allopurinol 300 mg for hyperuricaemia; anticoagulation controversial (pulmonary haemorrhage risk)).
   Tetralogy of Fallot page fetched but adult late-repair content not extracted — late complications of repaired tetralogy marked LB.exp.
   No dedicated adult CHD guideline (ESC 2020 ACHD) read — marked. Bhutan STG 2024: no ACHD section (grep 'congenital heart' in medicine chapters).
   NEML 2025: allopurinol, ferrous sulphate listed; sildenafil not found (see ed-adult page). High altitude advice especially relevant in Bhutan. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "achd-adult",
title: "Congenital Heart Disease in Adults",
subtitle: "An adult with a murmur, unexplained right-heart strain, arm-only hypertension or cyanosis and clubbing may have a defect from birth — find it, refer, and plan pregnancy, altitude and endocarditis care",
age: "Adolescent, Adult", specs: ["cardio", "obg", "medicine"],
keywords: ["adult congenital heart disease", "ACHD", "grown-up congenital heart", "GUCH", "atrial septal defect adult", "ASD", "VSD adult", "PDA adult", "coarctation of the aorta", "bicuspid aortic valve", "tetralogy of Fallot adult", "Eisenmenger syndrome", "cyanotic heart disease adult", "paradoxical embolism", "secondary polycythaemia", "pregnancy heart disease", "high altitude heart disease"],
related: ["chd-child", "valvular-heart-disease", "pulmonary-hypertension", "endocarditis-adult", "hf-adult", "af-adult", "arrhythmia-adult", "htn-adult", "stroke-adult", "contraception-adult", "altitude-adult", "rhd-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Congenital heart disease affects about 1% of births; most children now survive to adulthood. Adults are either repaired patients who need lifelong follow-up or people whose defect is found late — ASD, coarctation, bicuspid aortic valve or a shunt that has already caused Eisenmenger syndrome ${r(1)} ${r(2)} ${r(3)} ${r(4)}.</p>
<div class="glance">
<div><h4>Late-found defects</h4><p>ASD: breathlessness, AF, paradoxical stroke after age 20. Coarctation: arm hypertension, weak femoral pulses ${r(2)} ${r(3)}.</p></div>
<div><h4>Eisenmenger</h4><p>Cyanosis + clubbing + pulmonary hypertension from an old shunt — irreversible; avoid pregnancy, dehydration, altitude ${r(4)}.</p></div>
<div><h4>Refer</h4><p>Echocardiography and cardiology for any suspected defect ${r(1)} ${LB.exp("ECHO STEP STANDARD")}.</p></div>
<div><h4>Plan</h4><p>Pregnancy counselling, contraception, endocarditis prevention, arrhythmia watch ${r(3)} ${r(4)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No ACHD section in the STG 2024. Echocardiography is at JDWNRH and regional referral hospitals; surgery or device closure usually needs referral abroad ${LB.loc()}. Many patients live or travel above 2,500 m — altitude worsens cyanosis and pulmonary hypertension in Eisenmenger syndrome ${r(4)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Main lesions in adults", html: `
${tbl(["Lesion", "Adult problem"], [
["Atrial septal defect", "Dyspnoea, fatigue, atrial arrhythmias, RV volume overload, paradoxical embolism/stroke, late pulmonary hypertension " + r(2)],
["Ventricular septal defect / PDA (large, unrepaired)", "Left heart enlargement → pulmonary hypertension → Eisenmenger " + r(5) + " " + r(4)],
["Coarctation of the aorta", "Upper-limb hypertension, weak/delayed femoral pulses, LVH, heart failure, aortic dissection, berry aneurysm bleed " + r(3)],
["Bicuspid aortic valve", "Commonest defect (0.5–2%): stenosis/regurgitation later " + r(1) + " " + P("valvular-heart-disease", "Valve disease")],
["Repaired tetralogy of Fallot", "Pulmonary regurgitation, RV dilation, arrhythmias " + LB.exp("NOT EXTRACTED FROM SOURCE")],
["Eisenmenger syndrome", "Reversed shunt: cyanosis, polycythaemia, haemoptysis, stroke, brain abscess, sudden death " + r(4)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("From shunt to Eisenmenger", [F.s("Left-to-right shunt (ASD, VSD, PDA)"), F.a, F.s("Extra pulmonary blood flow for years"), F.a, F.s("Pulmonary arterioles thicken → pulmonary hypertension"), F.a, F.s("Right pressures exceed left → shunt reverses"), F.a, F.e("Cyanosis, polycythaemia — irreversible, defect can no longer be closed")])} <p>${r(2)} ${r(4)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Phlebotomy in Eisenmenger", "Only for symptomatic hyperviscosity (Hct to 55–65% with saline); not for compensated polycythaemia — causes iron deficiency " + r(4)],
["Anticoagulation in Eisenmenger", "Controversial: thrombosis vs pulmonary haemorrhage; warfarin potentially harmful " + r(4)],
["Closure of shunts", "Close before irreversible pulmonary vascular disease; once Eisenmenger, primary repair is precluded (rare 'treat-and-repair') " + r(4)],
["Endocarditis prophylaxis", "For highest-risk patients (cyanotic, prosthetic material) " + LB.exp("AHA/ESC DETAIL NOT READ") + " " + P("endocarditis-adult", "Endocarditis")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>ASD: exertional breathlessness, fatigue, palpitations (AF/flutter); fixed split S2, pulmonary flow murmur; stroke from paradoxical embolism ${r(2)} ${LB.exp("AUSCULTATION NOT IN EXTRACT")}.</li>
<li>Coarctation: hypertension in a young person, headaches, cold legs/claudication; arm–leg BP gradient, radio-femoral delay ${r(3)}.</li>
<li>Eisenmenger: central cyanosis, clubbing, RV heave, loud P2, tricuspid/pulmonary regurgitation murmurs, RV failure; syncope, haemoptysis, TIA-like symptoms from hyperviscosity ${r(4)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 26-year-old woman from Haa has had breathlessness on climbing for 2 years and new palpitations; ECG shows atrial flutter and right bundle branch block; chest x-ray shows large pulmonary arteries. → Likely secundum ASD: rate control/anticoagulation for flutter, echocardiography, cardiology referral for closure if pulmonary pressures allow ${r(2)} ${LB.exp("ECG/CXR FEATURES NOT IN EXTRACT")}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Presentation", "Think also of"], [
["Breathless + RV strain", "Pulmonary hypertension of other cause, PE, mitral stenosis (RHD) " + P("pulmonary-hypertension", "Pulmonary hypertension") + ", " + P("rhd-adult", "RHD")],
["Young hypertension", "Renal disease, endocrine causes " + P("htn-adult", "Hypertension")],
["Cyanosis + clubbing", "Chronic lung disease, high-altitude polycythaemia " + P("altitude-adult", "Altitude")],
["Stroke in a young adult", "Paradoxical embolism via ASD/PFO " + r(2) + " " + P("stroke-adult", "Stroke")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Four-limb BP and femoral pulses in every young hypertensive ${r(3)}.</li>
<li>Pulse oximetry at rest (and exertion), FBC (haematocrit), ferritin, uric acid in cyanotic patients ${r(4)}.</li>
<li>ECG, chest x-ray, echocardiography (transthoracic ± transoesophageal) ${LB.exp("NOT IN EXTRACT")}.</li>
<li>CT/MR angiography for coarctation; cardiac catheterisation to measure pulmonary vascular resistance before closure ${LB.exp("NOT IN EXTRACT")}.</li>
</ul>
` },

{ id: "staging", title: "ACHD clues and Eisenmenger safety", html: `<div class="calc" data-calc="achdcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All patients</h3>
<ul>
<li>Lifelong follow-up with a cardiologist; keep repair records; dental hygiene and endocarditis awareness ${P("endocarditis-adult", "Endocarditis")} ${LB.exp("NOT IN SOURCE")}.</li>
<li>Treat arrhythmias and heart failure per adult pages ${P("af-adult", "AF")}, ${P("hf-adult", "Heart failure")}.</li>
</ul>
<h3>ASD, VSD, PDA, coarctation ${r(2)} ${r(3)} ${r(5)}</h3>
<ul><li>Refer for closure (device or surgery) or coarctation repair/stenting while pulmonary pressures are reversible; control BP after coarctation repair.</li></ul>
<h3>Eisenmenger syndrome ${r(4)}</h3>
<ul>
<li>Specialist PAH therapy: prostacyclin analogues, endothelin antagonists (bosentan), PDE5 inhibitors (sildenafil, tadalafil); heart–lung transplant.</li>
<li>Avoid pregnancy, dehydration, isometric exercise, high altitude, smoking; oxygen may help.</li>
<li>Symptomatic hyperviscosity only: cautious phlebotomy to Hct 55–65% with simultaneous normal saline; correct iron deficiency carefully (${dr("ferrous")}).</li>
<li>Hyperuricaemia/gout: ${dr("allopurinol")} 300 mg daily.</li>
<li>Air filters on IV lines (paradoxical air embolism) ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
["Sildenafil / tadalafil", "PAH in Eisenmenger (specialist) " + r(4), "Not found " + r(6)],
["Bosentan", "PAH in Eisenmenger (specialist) " + r(4), "Not found"],
[dr("allopurinol"), "Hyperuricaemia, 300 mg daily " + r(4), "Listed " + r(6)],
[dr("ferrous"), "Iron deficiency in cyanotic patients — careful " + r(4), "Listed " + r(6)],
["Antihypertensives", "After coarctation repair " + r(3) + " " + P("htn-adult", "Hypertension"), "Per HTN page"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> Eisenmenger — advise against pregnancy ${r(4)}; coarctation raises dissection risk in pregnancy ${r(3)}; all ACHD women need pre-conception cardiology and obstetric planning ${P("contraception-adult", "Contraception")} ${LB.exp("RISK CLASSES NOT READ")}.</li>
<li><b>Offspring:</b> familial recurrence ~9% in some lesions — fetal echo in pregnancy ${r(1)} ${LB.exp("FETAL ECHO NOT IN SOURCE")}.</li>
<li><b>High altitude:</b> avoid in Eisenmenger ${r(4)}; plan travel over high passes ${LB.loc()}.</li>
<li><b>Surgery and anaesthesia:</b> refer to a centre with ACHD experience ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Eisenmenger patient vomiting and dehydrated", "IV fluids early — volume depletion is dangerous " + r(4)],
["Haematocrit 68% but no symptoms", "No phlebotomy; check iron " + r(4)],
["Pregnant woman with Eisenmenger", "Urgent specialist counselling; very high maternal risk " + r(4) + " " + LB.exp("MORTALITY FIGURE NOT IN SOURCE")],
["Hypertensive 20-year-old with weak femorals", "Coarctation — echo/CT, cardiology " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Atrial arrhythmias, heart failure, pulmonary hypertension, paradoxical embolism and stroke, endocarditis, brain abscess, aortic dissection, intracranial haemorrhage (coarctation), haemoptysis, gout, gallstones, sudden death ${r(2)} ${r(3)} ${r(4)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Regular cardiology review (frequency by lesion); oximetry, FBC, ferritin in cyanotic patients ${r(4)} ${LB.exp("INTERVALS NOT IN SOURCE")}.</li><li>Blood pressure lifelong after coarctation repair ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Adult with possible congenital heart disease", [F.d("Cyanosis + clubbing?"), F.a, F.b([["Yes", F.s("Eisenmenger/complex lesion: specialist; avoid pregnancy, altitude, dehydration")], ["No", F.s("Murmur, RV strain, AF, young HTN, paradoxical stroke")]]), F.a, F.s("ECG, CXR, four-limb BP, echocardiography"), F.a, F.e("Close/repair while pulmonary pressures reversible; lifelong follow-up")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Routine venesection in cyanotic polycythaemia", "Iron deficiency, worse outcomes", "Only for symptomatic hyperviscosity " + r(4)],
["Not feeling femoral pulses in young HTN", "Missed coarctation", "Four-limb BP " + r(3)],
["Closing a shunt in Eisenmenger", "Right heart failure, death", "Repair is precluded once established " + r(4)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two examination findings of coarctation?", "Upper-limb hypertension and weak or delayed femoral pulses (arm–leg BP gradient).")}
${qa("Intern/MO", "Commonest congenital heart defect overall?", "Bicuspid aortic valve.")}
${qa("Registrar", "When is phlebotomy indicated in Eisenmenger syndrome?", "Only for symptomatic hyperviscosity, to Hct 55–65% with saline replacement.")}
${qa("Specialist", "Four things Eisenmenger patients should avoid?", "Pregnancy, volume depletion, isometric exercise, high altitude (and smoking).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Overview of congenital cardiovascular anomalies. Last updated Jan 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/overview-of-congenital-cardiovascular-anomalies" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Atrial septal defect. Last updated Sept 2026.</li>
<li id="ref-3">Merck Manual Professional. Coarctation of the aorta. Last updated Apr 2023.</li>
<li id="ref-4">Merck Manual Professional. Eisenmenger syndrome. Last updated Mar 2024. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/eisenmenger-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-5">Merck Manual Professional. Patent ductus arteriosus. Last updated Sept 2026.</li>
<li id="ref-6">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck ASD, coarctation, PDA, Eisenmenger, overview", "<span class='pass'>Read</span>", "Adult content"], ["Dedicated ACHD guideline (ESC 2020)", "<span class='unv'>Not read</span>", "Marked"], ["Repaired tetralogy late issues", "<span class='unv'>Not extracted</span>", "Marked"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML checked"]], "qc")}` }
]
});
})();
