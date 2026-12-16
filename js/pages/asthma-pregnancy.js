/* Asthma in pregnancy — NEW (batch N-123, 16 Dec 2026).
   Related: asthma-adult, prescribing-pregnancy, antenatal-care, labour-preg, pph-preg, allergic-rhinitis.
   Sources read: Merck Manual Professional, Asthma in pregnancy (Sept 2023/Mar 2024 — effect varies, deterioration slightly more common; severe
   poorly controlled asthma increases FGR, prematurity, pre-eclampsia, maternal morbidity/mortality, caesarean; pregnancy does not usually
   change treatment; trigger avoidance, peak flow; inhaled bronchodilators and corticosteroids first line; budesonide preferred; acute —
   methylprednisolone 60 mg IV 6-hourly 24–48 h then oral prednisone taper; IV steroid in labour and 24 h after if recent systemic steroids).
   Bhutan STG 2024 asthma chapter (adult management). Marked: severity thresholds, magnesium, carboprost avoidance (expert). No image used. */
registerPage({
id: "asthma-pregnancy",
title: "Asthma in pregnancy",
subtitle: "Asthma medicines are safe in pregnancy, while poorly controlled asthma is not — it raises the risk of small babies, preterm birth and pre-eclampsia. Continue inhalers, treat attacks exactly as outside pregnancy, and give steroid cover in labour to women recently on oral steroids.",
age: "Pregnant women", specs: ["obg", "resp"],
keywords: ["asthma in pregnancy", "pregnancy asthma", "inhalers pregnancy", "budesonide pregnancy", "acute asthma pregnant", "wheeze pregnancy"],
related: ["asthma-adult", "prescribing-pregnancy", "antenatal-care", "labour-preg", "pph-preg", "allergic-rhinitis"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Poorly controlled asthma increases growth restriction, prematurity, pre-eclampsia and maternal death (Merck).${r(1)} Pregnancy does not change treatment: inhaled bronchodilators and corticosteroids (budesonide preferred); attacks — IV methylprednisolone then oral steroid (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Inhalers</h4><p>Continue.</p></div>
<div><h4>ICS</h4><p>Budesonide.</p></div>
<div><h4>Attack</h4><p>Treat fully.</p></div>
<div><h4>Steroids</h4><p>Safe.</p></div>
<div><h4>Labour</h4><p>Steroid cover.</p></div>
<div><h4>PPH</h4><p>No carboprost.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG adult asthma treatment applies in pregnancy ${r(2)}. ${dr("salbutamol")}, ${dr("beclometasone")}, ${dr("budesonide_formoterol")}, ${dr("prednisolone")} are available ${LB.loc()}. Women often stop inhalers in pregnancy — ask ${LB.loc()}. Smoke from wood stoves worsens asthma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Course (Merck)", html: `<p>About one-third each improve, stay the same or worsen; deterioration slightly more common; most do not have severe attacks ${r(1)} (proportions expert).</p>` },

{ id: "patho", title: "Why control matters", html: `<p>Maternal hypoxia reduces fetal oxygen delivery ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [
["ICS choice", "Budesonide (Merck)", "Any current ICS", "Continue current ICS if controlled " + LB.exp()]])}` },

{ id: "presentation", title: "Assessment", html: `<ul><li>Symptoms, night waking, reliever use, PEF, technique, triggers, adherence (Merck).</li></ul>` },

{ id: "ddx", title: "Breathlessness in pregnancy", html: `${tbl(["Cause", "Clue"], [
["Physiological", "Normal exam, no wheeze"],
["PE", "Sudden, tachycardia (see vte-pregnancy)"],
["Peripartum cardiomyopathy / mitral stenosis", "Orthopnoea, murmur (see heart-disease-pregnancy)"],
["Pneumonia", "Fever"],
["Anaemia", "Pallor"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["PEF", "All"],["SpO₂", "Attack"],["Blood gas", "Severe " + LB.exp()],["CXR (shielded)", "If pneumonia/pneumothorax suspected " + LB.exp()]])}` },

{ id: "staging", title: "Asthma-pregnancy tool", html: `
<p>Choose the situation, enter PEF and SpO₂: the tool grades and advises (Merck; thresholds expert).</p>
<div class="calc" data-calc="asthpreg"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Maintenance: ICS (budesonide) + ${dr("salbutamol")} (Merck).</li>
<li>Attack: oxygen, nebulised salbutamol ± ${dr("ipratropium")}, ${dr("methylprednisolone")} 60 mg IV 6-hourly then ${dr("prednisolone")} (Merck); ${dr("magnesium_sulfate")} IV if severe ${LB.exp()}.</li>
<li>Labour: ${dr("hydrocortisone_iv")} if recent systemic steroids (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Pregnancy"], [
[dr("salbutamol"), "Safe"],[dr("budesonide_formoterol"), "Safe"],[dr("prednisolone"), "Safe for attacks"],["Montelukast", "Continue if needed " + LB.exp()]])}` },

{ id: "populations", title: "Special situations", html: `${tbl(["Situation", "Point"], [
["PPH", "Avoid carboprost " + LB.exp()],["Pre-eclampsia", "Avoid labetalol in severe asthma — nifedipine " + LB.exp()]])}` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [
["Stopped inhaler, wheezy at 28 weeks", "Restart; step up"],
["PEF 40%, SpO₂ 93%", "Severe attack — full treatment"],
["Prednisolone last month, now in labour", "IV hydrocortisone"]])}` },

{ id: "complications", title: "Complications", html: `<p>FGR, preterm birth, pre-eclampsia, maternal death (Merck).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review every 4–8 weeks in pregnancy ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Asthma in pregnancy", [F.s("Controlled?"), F.a, F.b([["Yes", F.e("Continue")], ["No", F.e("Step up; check technique")]])])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [
["Withholding steroids", "Severe attack", "Treat as non-pregnant"],["No labour steroid cover", "Adrenal crisis", "IV hydrocortisone"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preferred ICS in pregnancy?", "Budesonide (Merck).")}
${qa("Intern/MO", "IV steroid dose in attack?", "Methylprednisolone 60 mg IV 6-hourly (Merck).")}
${qa("Specialist", "Uterotonic to avoid?", "Carboprost.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Asthma in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/asthma-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (asthma).</li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],["Thresholds, magnesium, carboprost", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "asthpreg"]], "qc")}` }
]
});
