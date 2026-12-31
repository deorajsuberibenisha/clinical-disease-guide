/* Ebstein anomaly — NEW (batch N-411, 22 Dec 2026). Related: tricuspid-valve-disease, chd-child, achd-adult, wpw-syndrome, cchd-pulse-oximetry-screening, arrhythmias-child, septal-child, hf-child, brain-abscess, bipolar-adult. Sources (search summaries): PMC8748487 (diagnostic criteria 8 mm/m², 15/20 mm, Carpentier, cone reconstruction, timing, outcomes by age); Leiden narrative review beyond childhood (Cardiovasc Diagn Ther — imaging, surgery, reoperation); Pediatr Cardiol 2022 (s00246-022-02908-x); PMC7139083; iris.unisr.it review; Mayo Clinic 2025 (Starnes, referral timing). Incidence, lithium, presentations, interatrial shunt, WPW frequency, ECG features, embolism, pregnancy, ablation, neonatal care recalled, marked. Calculator: ebscalc. */
registerPage({
id: "ebstein-anomaly",
title: "Ebstein anomaly",
subtitle: "Reviews (via search summary): apical displacement of the septal tricuspid leaflet hinge ≥ 8 mm/m² from anterior mitral leaflet insertion (four-chamber view), or absolute offset 15 mm (children)/20 mm (adults) diagnostic; elongated redundant (\"sail-like\") anterior leaflet supports; echocardiography primary tool; Carpentier types A–D by atrialised RV size/function and anterior leaflet mobility; modified cone reconstruction state of the art; tricuspid replacement or bidirectional cavopulmonary shunt for selected cases; onset of symptoms and arrhythmias indicate surgery; optimal timing before RV remodelling not yet defined; neonatal surgical mortality high, adult outcomes favourable; reoperation/rehospitalisation significant; Starnes procedure history matters for later repair referral. Recalled: ~1 in 20,000 births; maternal lithium association (weak); presentation spans neonatal cyanosis/heart failure (severe, functional pulmonary atresia, circular shunt) to adult palpitations, exercise intolerance, cyanosis via interatrial shunt (PFO/ASD in ~80–90%); WPW/accessory pathways in ~15–30% (often multiple, right-sided) — SVT, AF with pre-excitation; ECG — giant P waves, RBBB, low-voltage, pre-excitation; paradoxical embolism/brain abscess risk; pregnancy usually tolerated if acyanotic; catheter ablation before surgery; neonates — prostaglandin, iNO, Starnes (single ventricle pathway) if severe; avoid endurance sport if severe.",
age: "Neonates to adults", specs: ["cardio","paeds","neo"],
keywords: ["ebstein anomaly","ebsteins anomaly","ebstein malformation","tricuspid valve displacement","atrialised right ventricle","cone reconstruction","cyanosis newborn tricuspid","giant p waves","congenital tricuspid regurgitation"],
related: ["tricuspid-valve-disease","chd-child","achd-adult","wpw-syndrome","cchd-pulse-oximetry-screening","arrhythmias-child","septal-child","hf-child","brain-abscess","bipolar-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with cyanosis and a huge heart on X-ray, or an older child or adult with tricuspid regurgitation, palpitations (often WPW/SVT), exercise intolerance or cyanosis, may have Ebstein anomaly — a downwardly displaced tricuspid valve; echo confirms (septal leaflet displacement ≥ 8 mm/m²); look for an atrial septal defect/PFO and accessory pathways (ablate before surgery), and refer symptomatic patients for cone reconstruction.${r(1,2)}</p>
<div class="glance">
<div><h4>Valve</h4><p>TV displaced.</p></div>
<div><h4>Echo</h4><p>≥ 8 mm/m².</p></div>
<div><h4>Shunt</h4><p>ASD/PFO.</p></div>
<div><h4>Rhythm</h4><p>WPW.</p></div>
<div><h4>Surgery</h4><p>Cone repair.</p></div>
<div><h4>ECG</h4><p>Giant P, RBBB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neonatal cyanosis detected by pulse oximetry screening needs echo at JDWNRH; Ebstein anomaly with symptoms, cyanosis or WPW requires referral abroad for ablation/cone repair; give antibiotic prophylaxis where indicated and educate about stroke/abscess warning signs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Less than 1% of congenital heart disease; wide clinical spectrum (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failed delamination of the septal and posterior tricuspid leaflets displaces the functional orifice into the RV, creating an atrialised RV, tricuspid regurgitation, RA dilatation and small functional RV.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal timing of surgery in asymptomatic patients is not yet defined.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Neonate: cyanosis, heart failure, cardiomegaly.</li><li>Child/adult: fatigue, dyspnoea, palpitations, cyanosis (right-to-left shunt), murmur of TR.</li><li>SVT/WPW, AF, sudden death (rare).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Tricuspid valve dysplasia", "No displacement"],["Pulmonary atresia with intact septum", "No forward flow, small RV"],["ARVC", "RV myocardial disease, valve normal"],["ASD with TR", "Normal valve position"],["Pulmonary hypertension", "High RV pressure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echocardiography (displacement index, Carpentier type, shunt).</li><li>ECG, Holter, electrophysiology study if pre-excitation.</li><li>Cardiac MRI (RV volumes), exercise testing, saturations.</li></ul>
` },

{ id: "staging", title: "Ebstein tool", html: `
<p>Enter echo measurements: the tool calculates displacement index and suggests care.</p>
<div class="calc" data-calc="ebscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic, mild: surveillance.${r(1,2)}</li><li>Symptoms, cyanosis, arrhythmia, progressive RV dilatation: cone reconstruction ± ASD closure.</li><li>Accessory pathways: catheter ablation (before surgery).</li><li>Neonate severe: prostaglandin, ventilation, Starnes/staged palliation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Heart failure therapy (diuretics); anticoagulation for AF; avoid pre-excitation-unsafe AV-node blockers in pre-excited AF.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: usually tolerated if acyanotic; higher risk with cyanosis/arrhythmia.</li><li>Lithium in pregnancy: fetal echo.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pre-excited AF", "DC cardioversion or procainamide; avoid AV-node blockers"],["Stroke in Ebstein patient", "Paradoxical embolism via ASD"],["Cyanotic neonate, huge heart", "Prostaglandin, urgent cardiology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, arrhythmias, paradoxical embolism, brain abscess, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo, ECG, Holter, exercise testing every 1–3 years in ACHD clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("TR/cyanosis/WPW with suspected Ebstein", [F.s("Echo displacement index"), F.a, F.d("≥ 8 mm/m²?"), F.b([["Yes", F.e("Ebstein: ablate pathways, cone repair if symptomatic")], ["No", F.e("Other tricuspid disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing WPW", "SVT/pre-excited AF", "ECG and EP study"],["Ignoring ASD", "Paradoxical stroke", "Assess shunt"],["Late referral", "RV failure", "Refer on symptoms"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which valve is displaced?", "Tricuspid (septal leaflet).")}
${qa("Intern/MO", "Associated arrhythmia?", "WPW/accessory pathway SVT.")}
${qa("Specialist", "Preferred repair?", "Cone reconstruction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ebstein anomaly diagnosis and surgery review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8748487" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Narrative review of Ebstein's anomaly beyond childhood (via search summary). <a href="https://cdt.amegroups.org/article/view/62524/html" target="_blank" rel="noopener">CDT</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, Carpentier, cone repair, outcomes", "<span class='warn'>Search summary</span>", "Reviews"],["Shunt/WPW frequency, ECG, neonatal care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ebscalc"]], "qc")}
` }
]
});
