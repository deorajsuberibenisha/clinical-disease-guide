/* Heart murmurs in children — innocent vs pathological — NEW (batch N-111, 14 Dec 2026).
   Related: chd-child, septal-child, kawasaki-child, hf-child, anaemia-child, down-child, chest-pain-child, syncope-child.
   Sources read: AAFP 2022 (Am Fam Physician 105(3):250) Heart murmurs in children: evaluation and management (seven S's; innocent murmurs in
   20–80% beyond infancy; Still's — musical, LLSB–apex, 3–6 y; pulmonary flow — ULSB, adolescents; venous hum — continuous, infra/supraclavicular,
   only upright, changes with head movement; pathological features — holosystolic/diastolic, grade ≥ 3, harsh, abnormal S2, ULSB maximum,
   click, louder on standing; examination supine → left lateral → standing; no reflex ECG/CXR; echo rarely appropriate for innocent-sounding
   murmur without symptoms/family history; neonatal murmurs → echo or cardiology). Bhutan: paediatric echo at JDWNRH and regional hospitals
   (local). Marked: fever/anaemia amplification, femoral pulse check, SpO2 screening (expert). No image used. */
registerPage({
id: "innocent-murmur",
title: "Heart murmurs in children (innocent or not?)",
subtitle: "Most children have a heart murmur at some time — and almost all are innocent 'flow' sounds that need only reassurance. A few signs separate the murmur that needs an echocardiogram from the one that does not; newborn murmurs are the exception and are always checked.",
age: "Newborn to adolescent", specs: ["paeds", "cardio"],
keywords: ["heart murmur child", "innocent murmur", "functional murmur", "flow murmur", "Still's murmur", "venous hum", "pulmonary flow murmur", "pathological murmur", "seven S", "murmur referral", "neonatal murmur"],
related: ["chd-child", "septal-child", "kawasaki-child", "hf-child", "anaemia-child", "down-child", "chest-pain-child", "syncope-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Innocent murmurs occur in <b>20–80%</b> of children beyond infancy (AAFP).${r(1)} Seven S's: soft, systolic, small area, short, single, sweet, sensitive to position (AAFP). <b>Refer</b> for diastolic/holosystolic, grade ≥ 3, harsh, abnormal S2, click, louder on standing, symptoms or family history — and <b>every newborn murmur</b> (AAFP).${r(1)} No routine ECG/CXR (AAFP).</p>
<div class="glance">
<div><h4>Common</h4><p>20–80%.</p></div>
<div><h4>7 S's</h4><p>Innocent.</p></div>
<div><h4>Red flags</h4><p>Refer, echo.</p></div>
<div><h4>Newborn</h4><p>Always check.</p></div>
<div><h4>No ECG/CXR</h4><p>Misleading.</p></div>
<div><h4>Reassure</h4><p>Re-examine when well.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paediatric echocardiography is available at JDWNRH and regional referral hospitals; visiting paediatric cardiology camps screen referred children ${LB.loc()}. Rheumatic heart disease still occurs in Bhutanese school-age children — a new murmur after sore throat or joint pains needs echo ${LB.loc()}. Check SpO₂ and femoral pulses in every child referred ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Common innocent murmurs (AAFP)", html: `
${tbl(["Murmur", "Features", "Age"], [
["Still's (vibratory)", "Systolic grade 1–2, musical 'twanging string', LLSB to apex", "3–6 years; most common"],
["Pulmonary flow", "Systolic, ULSB, no radiation", "5–14 years, adolescents"],
["Venous hum", "Continuous, below/above clavicle, only upright, changes with head turn", "3–6 years"],
["Peripheral pulmonary stenosis", "Soft, ULSB to axilla and back", "Infants; resolves " + LB.exp()]])}
` },

{ id: "patho", title: "Why innocent murmurs happen", html: `
<p>Turbulent but normal flow through normal structures, louder with fever, anaemia, exercise or anxiety (high cardiac output) ${LB.exp()}. They disappear by adulthood (AAFP) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Practice", "AAFP", "This guide"], [
["ECG + CXR for every murmur", "Common", "Not recommended — misclassify", "Avoid"],
["Echo for all", "Defensive", "Only potentially pathological or neonatal", "Targeted"]])}
` },

{ id: "presentation", title: "How to examine", html: `
<ul>
<li>Quiet room; supine, left lateral, sitting/standing (AAFP) ${r(1)}.</li>
<li>Grade, timing, site, radiation, quality; S2 splitting; clicks.</li>
<li>Femoral pulses, SpO₂, liver, growth, dysmorphism ${LB.exp()}.</li>
<li>History: feeding, sweating, weight gain, breathlessness, cyanosis, syncope, family history (AAFP).</li>
</ul>
` },

{ id: "ddx", title: "Pathological murmurs to think of", html: `
${tbl(["Lesion", "Clue"], [
["VSD", "Harsh holosystolic LLSB (see septal-child)"],
["ASD", "Fixed split S2, ULSB flow murmur"],
["PDA", "Continuous 'machinery' left infraclavicular"],
["Pulmonary/aortic stenosis", "Ejection click, harsh"],
["Coarctation", "Weak femorals, radio-femoral delay"],
["Rheumatic MR/AR", "Apical holosystolic/early diastolic " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Echocardiography", "Potentially pathological, neonatal (AAFP)"],
["ECG, CXR", "Not routinely (AAFP)"],
["SpO₂ pre/post-ductal", "Newborns " + LB.exp()],
["Hb", "If anaemia suspected"]])}
` },

{ id: "staging", title: "Murmur check tool", html: `
<p>Enter age and tick features: the tool says innocent or refer (AAFP 2022).</p>
<div class="calc" data-calc="murmurchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Innocent: explain clearly — normal heart, no restrictions, no antibiotic prophylaxis; write it in the health record to prevent repeated referrals ${LB.exp()}.</li>
<li>Re-examine when afebrile and well if heard during illness ${LB.exp()}.</li>
<li>Pathological/neonatal: echo, paediatric cardiology (AAFP).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>None for innocent murmurs. Treat fever/anaemia if present (${dr("paracetamol")}, ${dr("ferrous")}).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns", "Higher pathology rate — echo/refer (AAFP)"],
["Down syndrome", "Echo regardless (AV septal defect) " + LB.exp()],
["Athletes/adolescents", "Flow murmurs common; HCM louder on standing"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["4-year-old with fever, musical systolic murmur", "Re-examine when well; likely Still's"],
["Murmur vanishes lying down, continuous", "Venous hum — reassure"],
["Day-2 newborn, soft systolic murmur, feeding well", "SpO₂, femorals, echo/refer"]])}
` },

{ id: "complications", title: "Risks of mislabelling", html: `${tbl(["Risk", "Note"], [
["Missed CHD", "Endocarditis, heart failure"],
["Over-diagnosis", "Anxiety, activity restriction " + LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Innocent: none needed; return if symptoms ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with murmur", [F.s("Newborn?"), F.a, F.b([["Yes", F.e("Echo / cardiology")], ["No", F.d("Red flags, symptoms or family history?")]]), F.a, F.b([["Yes", F.e("Echo / cardiology")], ["No", F.e("Innocent — reassure, document")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not feeling femoral pulses", "Missed coarctation", "Always"],
["Labelling during fever", "Unnecessary referral", "Re-examine when well"],
["Restricting sport", "Harm", "Innocent = no limits"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "List the seven S's.", "Soft, systolic, small, short, single, sweet, sensitive to position (AAFP).")}
${qa("Intern/MO", "Which murmur disappears lying down?", "Venous hum (AAFP).")}
${qa("Specialist", "Red flags for pathology?", "Diastolic/holosystolic, ≥ grade 3, harsh, abnormal S2, click, ULSB max, louder standing (AAFP).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">American Family Physician 2022;105(3):250–261. Heart murmurs in children: evaluation and management. <a href="https://www.aafp.org/pubs/afp/issues/2022/0300/p250.html" target="_blank" rel="noopener">aafp.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["AAFP 2022", "<span class='pass'>Read directly</span>", "Types, red flags"],
["Bhutan STG", "<span class='pass'>Searched</span>", "No section"],
["SpO₂/femoral checks, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "murmurchk"]], "qc")}` }
]
});
