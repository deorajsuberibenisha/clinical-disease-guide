/* Tetralogy of Fallot and hypercyanotic (tet) spells — NEW (batch N-375, 22 Dec 2026). Related: chd-child, cyanosis-approach, septal-child, achd-adult, endocarditis-prophylaxis, hf-child, brain-abscess, down-child, heart-disease-pregnancy, stroke-child. Sources (search summaries): MSD/Merck Manual Tetralogy of Fallot (spell management, oral propranolol prevention, repair at 2–6 months, BTT shunt, one spell → expedite repair); WikEM Tet spell (morphine, phenylephrine, propranolol/esmolol doses, intranasal options, ketamine). Anatomy, signs, X-ray, 22q11, iron deficiency, adult follow-up recalled, marked. Calculator: tofcalc. */
registerPage({
id: "tetralogy-of-fallot",
title: "Tetralogy of Fallot and hypercyanotic (tet) spells",
subtitle: "Tet spells: calm the child, knee-chest position, oxygen, IV fluid bolus; if persisting — morphine 0.1–0.2 mg/kg IV/IM (or intranasal midazolam/fentanyl if no IV), phenylephrine to raise systemic resistance, IV propranolol 0.1–0.2 mg/kg slowly or esmolol, ketamine if refractory; oral propranolol 0.25–1 mg/kg 6-hourly may prevent recurrence until surgery; even one significant spell calls for early repair; elective complete repair usually at 2–6 months (any time if severe obstruction); modified Blalock–Taussig–Thomas shunt for small or complex neonates; PGE1 for duct-dependent neonates (MSD/Merck, WikEM; via search summary). Recalled: commonest cyanotic congenital heart disease after infancy; VSD, overriding aorta, RV outflow obstruction, RV hypertrophy; harsh ejection murmur that softens during a spell; boot-shaped heart, oligaemic lungs on X-ray; squatting in older children; check 22q11 deletion; iron deficiency worsens spells; lifelong follow-up — pulmonary regurgitation, RV dilatation, arrhythmia, pulmonary valve replacement; endocarditis prophylaxis before dental work when unrepaired or with prosthetic material;",
age: "Infants and children; adults after repair", specs: ["paeds","cardio","neo"],
keywords: ["tetralogy of fallot","TOF","tet spell","hypercyanotic spell","cyanotic heart disease","blue baby","boot shaped heart","squatting child","Blalock-Taussig shunt","pulmonary stenosis VSD","overriding aorta","22q11"],
related: ["chd-child","cyanosis-approach","septal-child","achd-adult","endocarditis-prophylaxis","hf-child","brain-abscess","down-child","heart-disease-pregnancy","stroke-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Tetralogy of Fallot is the commonest blue (cyanotic) heart defect beyond the newborn period — a hole between the ventricles, narrowing below the lung valve, an aorta overriding both ventricles and a thick right ventricle; babies may have sudden "tet spells" of deep cyanosis, fast breathing and floppiness when crying or feeding — hold them knee-to-chest, give oxygen, keep them calm, give fluids, morphine and, if needed, phenylephrine or propranolol — and any significant spell means surgery should be done soon (usual repair at 2–6 months).${r(1,2)}</p>
<div class="glance">
<div><h4>Four parts</h4><p>VSD, RVOTO, aorta, RVH.</p></div>
<div><h4>Spell</h4><p>Knee-chest, O₂.</p></div>
<div><h4>Then</h4><p>Fluids, morphine.</p></div>
<div><h4>Refractory</h4><p>Phenylephrine, β-blocker.</p></div>
<div><h4>Repair</h4><p>2–6 months.</p></div>
<div><h4>Lifelong</h4><p>Cardiology follow-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, cardiac surgery for children is arranged abroad through the referral system (e.g. India); identify cyanotic infants early, treat iron deficiency, teach parents the knee-chest position, and keep oral propranolol going until surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 3–5 per 10,000 births; about 10% of congenital heart disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Right ventricular outflow obstruction diverts blue blood across the VSD into the aorta; spells occur when infundibular spasm or falling systemic resistance increases right-to-left shunt.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of elective repair and shunt versus primary repair in small neonates.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cyanosis (variable), clubbing later, squatting in toddlers.</li><li>Harsh ejection systolic murmur left sternal edge — quieter or absent during a spell.</li><li>Spell: irritability, hyperpnoea, deepening cyanosis, limpness, seizures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pulmonary atresia, transposition, tricuspid atresia, persistent pulmonary hypertension, respiratory causes of cyanosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pulse oximetry; echocardiography (diagnostic).</li><li>X-ray: boot-shaped heart, oligaemic lungs; ECG: right axis, RVH.</li><li>FBC (polycythaemia, iron deficiency); 22q11 testing if features.</li></ul>
` },

{ id: "staging", title: "Tet spell tool", html: `
<p>Enter weight and response: the tool gives step-by-step doses.</p>
<div class="calc" data-calc="tofcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Spell: calm, knee-chest, oxygen, IV saline 10–20 mL/kg.${r(1,2)}</li><li>Morphine 0.1–0.2 mg/kg IV/IM/SC; phenylephrine infusion; IV propranolol 0.1–0.2 mg/kg slowly (or esmolol); ketamine; intubation if refractory.</li><li>Avoid inotropes and dehydration.</li><li>Oral propranolol 0.25–1 mg/kg 6-hourly to prevent spells until surgery.</li><li>Neonates with severe obstruction: PGE1, shunt or early repair.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")}; ${dr("propranolol")}; ${dr("ketamine")}; ${dr("midazolam")} intranasal; alprostadil (PGE1) infusion in neonates.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome/22q11: associated.</li><li>Adults after repair: pulmonary regurgitation, VT, sudden death risk.</li><li>Pregnancy after repair: usually tolerated; cardiology review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baby limp and blue after crying", "Knee-chest, O₂, morphine, fluids"],["Spell despite morphine and fluids", "Phenylephrine or propranolol IV; PICU"],["Unrepaired child with fever and headache", "Brain abscess — urgent CT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxic brain injury, stroke, brain abscess, endocarditis, polycythaemia, arrhythmias, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiology every 3–6 months before repair; lifelong after (echo, MRI, Holter).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tet spell", [F.s("Calm, knee-chest, O₂"), F.a, F.d("Improving?"), F.b([["Yes", F.e("Observe; plan early repair")], ["No", F.e("Fluids, morphine, phenylephrine/propranolol")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving inotropes in a spell", "Worse obstruction", "Use β-blocker/phenylephrine"],["Ignoring iron deficiency", "More spells", "Treat iron"],["Repeated distressing blood tests", "Triggers spells", "Calm handling"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Four features?", "VSD, pulmonary stenosis, overriding aorta, RVH.")}
${qa("Intern/MO", "First step in tet spell?", "Knee-chest position and oxygen.")}
${qa("Specialist", "Usual age for elective repair?", "2–6 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Tetralogy of Fallot (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/congenital-cardiovascular-anomalies/tetralogy-of-fallot" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">WikEM — Tet spell (via search summary). <a href="https://wikem.org/wiki/Tet_spell" target="_blank" rel="noopener">WikEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spell treatment, doses, repair timing", "<span class='warn'>Search summary</span>", "MSD, WikEM"],["Anatomy, signs, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tofcalc"]], "qc")}
` }
]
});
