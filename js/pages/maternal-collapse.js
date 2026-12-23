/* Maternal collapse and cardiac arrest in pregnancy — NEW (batch N-261, 22 Dec 2026). Related: intrapartum-emergencies, pph-preg, preeclampsia-preg, vte-pregnancy, arrest-adult, sepsis-adult, anaphylaxis-adult, local-anaesthetic-toxicity, peripartum-cardiomyopathy, major-haemorrhage. Sources: no search run for this topic this batch — content recalled from RCOG Green-top Guideline 56 Maternal collapse in pregnancy and the puerperium (2019), Resuscitation Council UK ALS 2021 (special circumstances: pregnancy), ERC 2021 guidelines, MBRRACE-UK reports, WHO MDSR guidance, marked. Calculator: matcollapsecalc. */
registerPage({
id: "maternal-collapse",
title: "Maternal collapse and cardiac arrest in pregnancy",
subtitle: "An acute event involving the cardiorespiratory system and/or brain, causing reduced consciousness or death, at any stage of pregnancy up to 6 weeks after birth. Rare but often reversible. Causes (\"4Hs and 4Ts\" plus obstetric): Haemorrhage (PPH, abruption, ruptured ectopic, uterine rupture: the commonest); Thromboembolism (PE); Amniotic fluid embolism; Sepsis; Eclampsia, intracranial haemorrhage; Cardiac disease (peripartum cardiomyopathy, MI, dissection); Anaphylaxis; Drug toxicity (magnesium: give calcium gluconate; local anaesthetic: give lipid emulsion; opioids: give naloxone); Hypoglycaemia, vasovagal, uterine inversion; Physiology: from about 20 weeks the gravid uterus compresses the aorta and vena cava when supine. Also higher oxygen demand, reduced FRC, aspiration risk and difficult airway. Resuscitation (RCOG Green-top 56; Resuscitation Council UK): Call for help: obstetric, anaesthetic, neonatal and \"maternal arrest\" team; Manual left uterine displacement (or a 15–30° left lateral tilt on a firm surface) if the fundus is at or above the umbilicus; Standard ABCDE / ALS: high-flow oxygen, early intubation by an experienced operator, CPR 30:2 with hands slightly higher on the sternum, standard defibrillation energies, adrenaline and amiodarone as in ALS; Large-bore IV access above the diaphragm; treat the cause (blood products and major haemorrhage protocol, tranexamic acid, magnesium for eclampsia); Perimortem caesarean section (resuscitative hysterotomy): if no return of circulation within 4 minutes of arrest in a woman 20 weeks or more pregnant, aim for delivery within 5 minutes, at the place of arrest. It improves maternal resuscitation; fetal survival is secondary; After ROSC: ICU, treat cause, debrief, incident review, maternal death review (MDSR).",
age: "Pregnant and postpartum women (up to 6 weeks)", specs: ["obg","emerg"],
keywords: ["maternal collapse","cardiac arrest pregnancy","perimortem caesarean section","resuscitative hysterotomy","left uterine displacement","aortocaval compression","amniotic fluid embolism","RCOG Green-top 56","maternal resuscitation 4 minutes 5 minutes","magnesium toxicity calcium gluconate","maternal death surveillance","obstetric haemorrhage collapse"],
related: ["intrapartum-emergencies","pph-preg","preeclampsia-preg","vte-pregnancy","arrest-adult","sepsis-adult","anaphylaxis-adult","local-anaesthetic-toxicity","peripartum-cardiomyopathy","major-haemorrhage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Collapsed pregnant or postpartum woman: call the maternal arrest team, displace the uterus to the left, ALS with early airway control, IV access above the diaphragm, think haemorrhage, PE, amniotic fluid embolism, sepsis, eclampsia, cardiac, anaphylaxis and drug toxicity; if ≥ 20 weeks and no ROSC by 4 minutes, perform perimortem caesarean to deliver by 5 minutes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Call</h4><p>Maternal arrest team.</p></div>
<div><h4>Uterus</h4><p>Left displacement.</p></div>
<div><h4>CPR</h4><p>Standard ALS.</p></div>
<div><h4>Commonest</h4><p>Haemorrhage.</p></div>
<div><h4>4 min</h4><p>Start hysterotomy.</p></div>
<div><h4>5 min</h4><p>Baby delivered.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Maternal deaths in Bhutan are reviewed nationally (MDSR); obstetric haemorrhage remains the main cause — practise maternal collapse drills, keep a perimortem caesarean kit in labour rooms and emergency departments, and use blood banks' emergency O-negative supplies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, high stakes, often reversible ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aortocaval compression, high O₂ demand, low FRC, hypercoagulability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Tilt vs manual displacement (manual preferred).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Unresponsive, absent breathing/pulse, or shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vasovagal faint, hypoglycaemia, seizure (eclampsia).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Bedside glucose, gas, Hb; POCUS (cardiac, FAST); ECG.</li></ul>
` },

{ id: "staging", title: "Maternal collapse tool", html: `
<p>Enter gestation and minutes since arrest: the tool gives timing actions.</p>
<div class="calc" data-calc="matcollapsecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ALS + uterine displacement + cause + hysterotomy.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adrenaline 1 mg IV; ${dr("calcium_gluconate")} (magnesium toxicity); ${dr("tranexamic_acid")}; lipid emulsion (LAST).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>&lt; 20 weeks: standard ALS.</li><li>Postpartum: uterine displacement not needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["32 weeks, arrest on ward", "Left displacement, ALS, hysterotomy at 4 min"],["Collapse after epidural top-up", "LAST — lipid emulsion"],["Collapse at delivery, DIC, hypoxia", "Amniotic fluid embolism — supportive, blood"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death, hypoxic brain injury, neonatal death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief, incident and maternal death review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Maternal collapse", [F.s("Help + ABC + left displacement"), F.a, F.d("Cardiac arrest?"), F.b([["Yes", F.e("ALS; ≥ 20 wk → hysterotomy by 5 min")], ["No", F.e("ABCDE, find and treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CPR supine without displacement", "Ineffective CPR", "Manual displacement"],["Moving to theatre for CS", "Delay", "Operate where she is"],["Missing concealed bleeding", "Death", "POCUS, Hb"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why displace uterus?", "Relieve aortocaval compression.")}
${qa("Intern/MO", "When perimortem CS?", "≥ 20 wk, no ROSC by 4 min.")}
${qa("Specialist", "Antidote for magnesium toxicity?", "Calcium gluconate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG Green-top 56. Maternal collapse (2019) (recalled, not searched). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/maternal-collapse-in-pregnancy-and-the-puerperium-green-top-guideline-no-56/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-2">Resuscitation Council UK. ALS — special circumstances (2021) (recalled). <a href="https://www.resus.org.uk/library/2021-resuscitation-guidelines" target="_blank" rel="noopener">RCUK</a></li>
<li id="ref-3">ERC 2021 cardiac arrest in special circumstances (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/33773833/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, ALS changes, hysterotomy timing", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "matcollapsecalc"]], "qc")}
` }
]
});
