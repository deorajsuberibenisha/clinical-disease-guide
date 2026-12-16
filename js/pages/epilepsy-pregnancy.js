/* Epilepsy in pregnancy — NEW (batch N-123, 16 Dec 2026).
   Related: epilepsy-adult, prescribing-pregnancy, preeclampsia-preg, antenatal-care, labour-preg, postnatal-care, contraception-adult.
   Sources read: Merck Manual Professional, Seizure disorders in pregnancy (Sept 2023 — enzyme-inducers reduce pill efficacy; doses may need
   increasing; seizure frequency usually unchanged if sleep and levels maintained; slightly increased pre-eclampsia, FGR, stillbirth;
   uncontrolled seizures more harmful than drugs; preconception neurology; lowest dose, fewest drugs; malformations 6–8% vs 2–3%; neonatal
   haemorrhagic disease with phenytoin/carbamazepine/phenobarbital — vitamin K; folic acid 4 mg daily before conception; vaginal delivery,
   caesarean if repeated seizures in labour; levels change rapidly postpartum). RCOG Green-top Guideline 68 (2016) via search summary
   (switch valproate before conception with specialist; diagnosis by epilepsy specialist; planned antenatal care with epilepsy team; seizures in
   labour terminated quickly with benzodiazepines). Bhutan STG 2024: epilepsy chapter (no pregnancy section). Marked: UK folic dose 5 mg,
   lamotrigine level changes, breastfeeding, Bhutan context. No image used. */
registerPage({
id: "epilepsy-pregnancy",
title: "Epilepsy in pregnancy",
subtitle: "Most women with epilepsy have healthy pregnancies. The biggest danger is stopping medicine out of fear: uncontrolled seizures harm mother and baby more than the drugs. Plan before conception, avoid valproate, give high-dose folic acid, and treat any fit after 20 weeks as eclampsia until proven otherwise.",
age: "Women of childbearing age", specs: ["obg", "neuro"],
keywords: ["epilepsy in pregnancy", "seizures in pregnancy", "antiseizure drugs pregnancy", "valproate pregnancy", "folic acid epilepsy", "lamotrigine pregnancy", "eclampsia vs epilepsy", "women with epilepsy"],
related: ["epilepsy-adult", "prescribing-pregnancy", "preeclampsia-preg", "antenatal-care", "labour-preg", "postnatal-care", "contraception-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Uncontrolled seizures are more harmful than antiseizure drugs — <b>seizure control is the top priority</b> (Merck).${r(1)} Lowest dose, fewest drugs; malformation risk 6–8% vs 2–3% (Merck). Folic acid daily from before conception; neonatal vitamin K (Merck). Valproate: switch before conception with a specialist (RCOG).${r(2)}</p>
<div class="glance">
<div><h4>Priority</h4><p>No seizures.</p></div>
<div><h4>Never</h4><p>Stop abruptly.</p></div>
<div><h4>Folic acid</h4><p>4–5 mg.</p></div>
<div><h4>Valproate</h4><p>Switch early.</p></div>
<div><h4>Fit &gt; 20 wk</h4><p>Eclampsia?</p></div>
<div><h4>Baby</h4><p>Vitamin K.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG epilepsy chapter has no pregnancy section ${r(3)}. ${dr("carbamazepine")}, ${dr("phenytoin")}, ${dr("phenobarbital")}, ${dr("valproate")} and ${dr("levetiracetam")} are used; lamotrigine and levetiracetam availability varies ${LB.loc()}. Women often stop drugs on learning they are pregnant, or after advice from relatives — ask at every ANC visit ${LB.loc()}. Neurology review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risks (Merck)", html: `
${tbl(["Risk", "Note"], [
["Malformations", "6–8% vs 2–3%; highest with valproate (RCOG)"],
["Pre-eclampsia, FGR, stillbirth", "Slightly increased"],
["Neonatal bleeding", "Enzyme inducers — vitamin K"],
["Contraceptive failure", "Enzyme inducers"],
["Seizure frequency", "Usually unchanged if sleep and levels kept"]])}
` },

{ id: "patho", title: "Why levels fall", html: `<p>Increased volume of distribution, clearance and (for lamotrigine) glucuronidation lower drug levels; they rise rapidly after delivery (Merck; mechanism expert).</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "UK (RCOG/NICE)", "This guide"], [
["Folic acid dose", "4 mg", "5 mg", "Either; 5 mg tablets are available " + LB.loc()],
["Preferred drug", "'Phenytoin generally preferred'", "Lamotrigine/levetiracetam", "Lamotrigine/levetiracetam where available " + LB.exp()]])}
` },

{ id: "presentation", title: "Antenatal care", html: `
<ul>
<li>Preconception: neurology review, switch valproate, folic acid (Merck; RCOG).</li>
<li>Booking: drug, dose, seizure frequency, adherence, sleep (expert).</li>
<li>Anomaly scan 18–20 weeks; growth scans if FGR concern (expert).</li>
<li>Safety: shower not bath, no cooking alone over open fire during fits (expert/local).</li>
</ul>
` },

{ id: "ddx", title: "Seizure in pregnancy: think of", html: `
${tbl(["Cause", "Clue"], [
["Eclampsia", "> 20 weeks, BP, proteinuria (see preeclampsia-preg)"],
["Missed doses / low levels", "Known epilepsy"],
["Cerebral venous thrombosis", "Headache, postpartum"],
["Hypoglycaemia, hyponatraemia", "Bloods"],
["Infection (meningitis, malaria)", "Fever"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["Drug levels", "Seizures, toxicity, phenytoin " + LB.exp()],
["BP, urine protein", "Every visit after 20 weeks"],
["Anomaly scan", "18–20 weeks"]])}` },

{ id: "staging", title: "Epilepsy-pregnancy tool", html: `
<p>Choose stage and drug and tick features: the tool gives the plan (Merck; RCOG).</p>
<div class="calc" data-calc="epipreg"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Continue effective treatment; lowest dose, fewest drugs (Merck).</li>
<li>${dr("folic_acid")} 4–5 mg daily (Merck; UK).</li>
<li>Valproate: specialist plan (RCOG).</li>
<li>Seizure in labour: ${dr("diazepam")} or ${dr("lorazepam")} IV (RCOG).</li>
<li>Fit after 20 weeks with BP: ${dr("magnesium_sulfate")} (expert).</li>
<li>Newborn: ${dr("vitamin_k")} (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [
[dr("valproate"), "Highest risk — avoid if possible (RCOG)"],
[dr("carbamazepine"), "Enzyme inducer; vitamin K"],
[dr("phenytoin"), "Enzyme inducer; levels"],
[dr("lamotrigine"), "Levels fall — adjust " + LB.exp()],
[dr("levetiracetam"), "Lower risk " + LB.exp()]])}
` },

{ id: "populations", title: "Special situations", html: `${tbl(["Situation", "Point"], [
["Breastfeeding", "Generally encouraged " + LB.exp()],
["Contraception", "Enzyme inducers: IUD/injectable (Merck; method expert)"]])}` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Stopped carbamazepine at 8 weeks", "Restart; reassure; folic acid"],
["Fit at 36 weeks, BP 150/100", "Eclampsia — magnesium"],
["On valproate, 12 weeks", "Do not stop; specialist; anomaly scan"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Status epilepticus, injury, SUDEP, fetal hypoxia, FGR (Merck; SUDEP expert).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Postpartum review of doses within 2 weeks (Merck: levels change rapidly; timing expert).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant woman with epilepsy", [F.s("On treatment? Seizure-free?"), F.a, F.e("Continue; folic acid; switch valproate with specialist"), F.a, F.e("Anomaly scan; delivery plan; vitamin K for baby")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Advising to stop drugs", "Status, death", "Continue"],
["Calling a late fit 'epilepsy'", "Missed eclampsia", "Check BP"],
["Not reducing dose postpartum", "Toxicity", "Review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Malformation risk with epilepsy?", "6–8% vs 2–3% (Merck).")}
${qa("Intern/MO", "Neonatal step with enzyme inducers?", "Vitamin K (Merck).")}
${qa("Specialist", "Drug of choice for seizure in labour?", "Benzodiazepine (RCOG).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Seizure disorders in pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/seizure-disorders-in-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">RCOG. Epilepsy in pregnancy, Green-top Guideline No. 68 (2016; via search summary).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["RCOG GTG 68", "<span class='warn'>Search summary</span>", "Valproate, labour"],
["Calculator", "<span class='pass'>Tested</span>", "epipreg"]], "qc")}` }
]
});
