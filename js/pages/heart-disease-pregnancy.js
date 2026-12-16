/* Heart disease in pregnancy (rheumatic valve disease, cardiomyopathy) — NEW (batch N-123, 16 Dec 2026).
   Related: rhd-adult, valvular-heart-disease, cardiomyopathy-adult, hf-adult, achd-adult, af-adult, vte-pregnancy, labour-preg.
   Sources read: Merck Manual Professional, Heart disease in pregnancy (cardiac output rises 30–50%; labour adds ~20% per contraction;
   pregnancy inadvisable in pulmonary hypertension, Eisenmenger, uncorrected coarctation with aneurysm, Marfan with dilated root; optimise
   NYHA III–IV before conception; mitral stenosis especially dangerous — pulmonary oedema; rate control with beta-blockers, CCB, digoxin;
   loop diuretics for pulmonary oedema; ACEi/ARB contraindicated; conduction (epidural) anaesthesia, aggressive pain control; endocarditis
   prophylaxis as non-pregnant; peripartum cardiomyopathy recurrence risk; anaesthetist involvement). Bhutan: rheumatic heart disease
   remains common (this guide's rhd-adult). Marked: mWHO classes, drug choices, timing (expert). No image used. */
registerPage({
id: "heart-disease-pregnancy",
title: "Heart disease in pregnancy",
subtitle: "Pregnancy raises the heart's work by half. In Bhutan the commonest problem is rheumatic mitral stenosis, which can tip a woman into sudden pulmonary oedema in late pregnancy or just after birth. Identify heart disease at booking, refer early, and plan delivery in a referral hospital.",
age: "Pregnant women", specs: ["obg", "cardio"],
keywords: ["heart disease in pregnancy", "rheumatic heart disease pregnancy", "mitral stenosis pregnancy", "peripartum cardiomyopathy", "cardiac disease pregnancy", "mechanical valve pregnancy", "pulmonary oedema pregnancy"],
related: ["rhd-adult", "valvular-heart-disease", "cardiomyopathy-adult", "hf-adult", "achd-adult", "af-adult", "vte-pregnancy", "labour-preg"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Cardiac output rises 30–50% (Merck).${r(1)} <b>Mitral stenosis</b> is especially dangerous — tachycardia and volume load cause pulmonary oedema (Merck). Pregnancy is inadvisable with pulmonary hypertension, Eisenmenger, dilated aortic root (Merck). ACE inhibitors/ARBs are contraindicated; epidural in labour (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Booking</h4><p>Murmur? Echo.</p></div>
<div><h4>MS</h4><p>Beta-blocker.</p></div>
<div><h4>Oedema</h4><p>Furosemide.</p></div>
<div><h4>ACEi</h4><p>Stop.</p></div>
<div><h4>Labour</h4><p>Epidural.</p></div>
<div><h4>Postpartum</h4><p>Watch.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic heart disease is still seen in young women in Bhutan (see rhd-adult) ${LB.loc()}. Women on benzathine penicillin prophylaxis should continue it ${LB.loc()}. Echo and cardiology at JDWNRH; deliver high-risk women there ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Lesions", html: `${tbl(["Lesion", "Risk"], [
["Pulmonary hypertension / Eisenmenger", "Very high (Merck)"],["Marfan with dilated root", "Very high (Merck)"],["Mitral stenosis", "High — oedema (Merck)"],["Aortic stenosis", "High " + LB.exp()],["Mechanical valve", "High — anticoagulation " + LB.exp()],["Regurgitant lesions, repaired defects", "Lower " + LB.exp()]])}` },

{ id: "patho", title: "Physiology (Merck)", html: `<p>Output +30–50%; each contraction +20%; autotransfusion after delivery ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["Mode of delivery", "Caesarean", "Vaginal with epidural", "Vaginal with epidural usually " + LB.exp()]])}` },

{ id: "presentation", title: "Warning signs", html: `<ul><li>Breathlessness at rest, orthopnoea, palpitations, syncope, chest pain, crackles, new murmur ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Differential", html: `${tbl(["Condition", "Clue"], [
["Normal pregnancy", "Mild breathlessness, flow murmur"],["Peripartum cardiomyopathy", "Last month to 5 months postpartum " + LB.exp()],["PE", "Sudden (see vte-pregnancy)"],["Anaemia", "Pallor"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["ECG", "All"],["Echo", "Murmur, symptoms"],["BNP", "Possible heart failure " + LB.exp()]])}` },

{ id: "staging", title: "Heart-pregnancy tool", html: `
<p>Choose the lesion and NYHA class: the tool grades risk and gives the plan (Merck; classes expert).</p>
<div class="calc" data-calc="heartpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul>
<li>MS: ${dr("metoprolol")} or ${dr("bisoprolol")}; ${dr("furosemide")} if congested (Merck); valvotomy if severe ${LB.exp()}.</li>
<li>AF: rate control (beta-blocker, ${dr("digoxin")}) and LMWH (Merck).</li>
<li>Stop ACEi/ARB (Merck).</li>
<li>Labour: epidural, assisted second stage, careful fluids, slow oxytocin (Merck; details expert).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [
[dr("metoprolol"), "Rate control"],[dr("furosemide"), "Pulmonary oedema"],[dr("enoxaparin"), "AF, valves"],[dr("benzylpenicillin"), "RHD prophylaxis continues " + LB.loc()]])}` },

{ id: "populations", title: "Peripartum cardiomyopathy", html: `<p>Heart failure late pregnancy/postpartum; recurrence risk in later pregnancy (Merck).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["28 weeks, breathless, diastolic murmur", "Echo — MS; beta-blocker"],["Pulmonary oedema 1 day postpartum", "Furosemide, oxygen, cardiology"],["Mechanical valve, 6 weeks", "Urgent specialist"]])}` },

{ id: "complications", title: "Complications", html: `<p>Pulmonary oedema, arrhythmia, stroke, preterm birth, death (Merck).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Postpartum cardiology review; contraception planning ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Heart disease in pregnancy", [F.s("Booking: symptoms, murmur"), F.a, F.e("Echo, risk class"), F.a, F.e("Plan delivery in referral hospital")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling all murmurs 'flow'", "Missed MS", "Echo if diastolic"],["Ergometrine in heart disease", "Pulmonary oedema", "Oxytocin"],["Discharging day 1", "Postpartum failure", "Observe"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cardiac output rise in pregnancy?", "30–50% (Merck).")}
${qa("Intern/MO", "Most dangerous valve lesion?", "Mitral stenosis (Merck).")}
${qa("Specialist", "Anaesthesia in labour?", "Epidural (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Heart disease in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/heart-disease-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],["mWHO classes, drug details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "heartpreg"]], "qc")}` }
]
});
