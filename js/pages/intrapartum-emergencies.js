/* Intrapartum emergencies: shoulder dystocia, cord prolapse, uterine inversion, uterine rupture, amniotic fluid embolism — NEW (batch N-98, 14 Dec 2026).
   Related: labour-preg, pph-preg, breech-malpresentation, induction-prolonged-pregnancy, birth-injury, asphyxia-child, dic-adult, arrest-adult, dm-pregnancy.
   Sources read: Bhutan STG 2024 PPH box (oxytocin 20 IU in 500 mL NS, tranexamic acid 1 g over 10 min, methylergometrine 0.2 mg IM,
   misoprostol 800 µg PR, bimanual compression, condom tamponade). Merck Manual Professional (intrapartum complications chapter):
   Shoulder dystocia (0.2–3.0% of vertex vaginal births; risk factors; turtle sign; McRoberts, suprapubic pressure, Wood screw, Rubin,
   posterior arm, axillary traction, Gaskin, clavicle fracture, Zavanelli; no fundal pressure; oxytocin/labour continuation thresholds
   5000 g/4500 g; complications). Umbilical cord prolapse (occult vs overt; lift presenting part, knee-chest, terbutaline 0.25 mg IV,
   immediate caesarean). Uterine inversion (cord traction, atony, accreta; manual reduction, stop uterotonics, terbutaline/nitroglycerin,
   uterotonic after replacement, laparotomy). Uterine rupture (scar, overdistension, version, uterotonics; FHR changes, loss of station,
   pain; laparotomy ± hysterectomy). Amniotic fluid embolism (2–6/100,000; mortality 20–90%; anaphylactoid/SIRS + DIC; risk factors).
   Marked LB.exp: head-to-body interval figures, bladder filling volume, perimortem caesarean 4–5 min rule, O'Sullivan method. */
registerPage({
id: "intrapartum-emergencies",
title: "Obstetric emergencies in labour (shoulder dystocia, cord prolapse, inversion, rupture, AFE)",
subtitle: "Rare, sudden emergencies during labour and birth that kill mothers and babies within minutes unless the team acts in a rehearsed order: shoulder dystocia, umbilical cord prolapse, uterine inversion, uterine rupture and amniotic fluid embolism. Call for help early, follow the drill, and be ready for massive haemorrhage.",
age: "Pregnancy, labour", specs: ["obg", "emerg"],
keywords: ["shoulder dystocia", "McRoberts", "suprapubic pressure", "turtle sign", "Zavanelli", "cord prolapse", "umbilical cord prolapse", "uterine inversion", "uterine rupture", "scar rupture", "amniotic fluid embolism", "AFE", "obstetric emergency", "obstetric drill", "HELPERR", "maternal collapse", "perimortem caesarean"],
related: ["labour-preg", "pph-preg", "breech-malpresentation", "induction-prolonged-pregnancy", "birth-injury", "asphyxia-child", "dic-adult", "arrest-adult", "dm-pregnancy", "multiple-pregnancy"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Each emergency has one key first action: <b>shoulder dystocia</b> — McRoberts + suprapubic pressure, no fundal pressure; <b>cord prolapse</b> — lift the presenting part off the cord and go to caesarean; <b>inversion</b> — stop oxytocin and push the uterus back at once; <b>rupture</b> — laparotomy; <b>AFE</b> — CPR and treat DIC (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Shoulder dystocia</h4><p>0.2–3% of vaginal births.</p></div>
<div><h4>Cord prolapse</h4><p>Breech, transverse, high head + ROM.</p></div>
<div><h4>Inversion</h4><p>Cord traction on an atonic fundus.</p></div>
<div><h4>Rupture</h4><p>Scar + oxytocin/prostaglandin; FHR collapse.</p></div>
<div><h4>AFE</h4><p>Hypoxia + hypotension + DIC; 2–6/100,000.</p></div>
<div><h4>Always</h4><p>Call help · note times · PPH ready.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 gives the PPH drill (oxytocin infusion, tranexamic acid, methylergometrine, rectal misoprostol, bimanual compression, condom tamponade) ${r(2)} but no protocols for these emergencies. Many births happen in district hospitals and BHUs far from theatre: run regular skills drills, and refer women with risk factors (big baby with diabetes, previous caesarean, malpresentation, unstable lie) to deliver in a hospital with caesarean capability ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Emergency", "Definition (Merck)", "Main risk factors (Merck)"], [
["Shoulder dystocia", "Head born, anterior shoulder stuck behind the symphysis (or posterior on the sacral promontory)", "Macrosomia, diabetes, obesity, previous dystocia, operative vaginal birth, rapid or prolonged labour"],
["Cord prolapse", "Cord in front of the presenting part — overt (through the cervix/vagina) or occult", "Breech, transverse lie, ROM with an unengaged head, amniotomy"],
["Uterine inversion", "Uterus turns inside out, may protrude through the introitus", "Excess cord traction, fundal pressure, atony, placenta accreta"],
["Uterine rupture", "Tear of the myometrium before or during labour", "Previous caesarean/myomectomy, overdistension, version, excess uterotonics, obstructed labour"],
["Amniotic fluid embolism", "Hypoxia, hypotension and coagulopathy from fetal antigens in maternal blood", "Older age, twins, polyhydramnios, praevia/accreta, abruption, induction, forceps, eclampsia"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Labour emergency", [F.b([["Mechanical", F.e("Dystocia → cord compression in the neck, hypoxia; cord prolapse → cord compressed/spasm")], ["Uterine", F.e("Inversion → vagal shock + haemorrhage; rupture → haemorrhage, fetal expulsion")], ["Immune", F.e("AFE → SIRS-like cascade → heart/lung failure + DIC")]]), F.a, F.e("Minutes to fetal brain injury or maternal death")])}
<p>AFE is not a mechanical blockage — amniotic fluid dissolves in blood; fetal antigens trigger an inflammatory and coagulation cascade (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Other practice", "This guide"], [
["Shoulder dystocia order after McRoberts", "Rotational (Woods, Rubin) or posterior arm, then all-fours as last resort", "Many drills put posterior arm before rotation " + LB.exp(), "Either internal manoeuvre — whichever the operator can do"],
["Cord prolapse tocolysis", "Terbutaline 0.25 mg IV once", "Usually SC " + LB.exp(), "0.25 mg SC/IV"],
["Inversion uterine relaxant", "Terbutaline or nitroglycerin IV", "Magnesium or general anaesthesia " + LB.exp(), "Terbutaline or GTN"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Emergency", "How it shows (Merck)"], [
["Shoulder dystocia", "Prolonged second stage; head delivers then retracts (turtle sign); no shoulder with gentle downward traction"],
["Cord prolapse", "Cord seen/felt after ROM; or sudden bradycardia/severe variable decelerations"],
["Uterine inversion", "PPH and shock out of proportion; fundus absent abdominally; mass at/through the introitus"],
["Uterine rupture", "FHR bradycardia/decelerations (often first), constant pain, bleeding, loss of station, hypovolaemia"],
["AFE", "Sudden breathlessness, hypoxia, hypotension, seizures or arrest in labour or just after birth, then bleeding (DIC)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Picture", "Consider"], [
["Collapse in labour", "Eclampsia, massive PE, haemorrhage (abruption, rupture), anaphylaxis, local anaesthetic toxicity, high spinal, sepsis, cardiac disease"],
["Mass at introitus after birth", "Inversion vs fibroid polyp vs prolapse"],
["Fetal bradycardia", "Cord prolapse, rupture, abruption, hyperstimulation, maternal hypotension"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Diagnosis is clinical — do not delay treatment for tests (Merck) ${r(1)}.</p>
${tbl(["Test", "When"], [
["FBC, coagulation, fibrinogen, cross-match", "Inversion, rupture, AFE — DIC"],
["Bedside clotting (tube test)", "Where labs are slow " + LB.loc()],
["Arterial gas, ECG, echo", "AFE (right heart strain)"],
["Neonatal cord gases", "After dystocia/prolapse " + LB.exp()]])}
` },

{ id: "staging", title: "Emergency drill", html: `
<p>Choose the emergency (and weight for fluids): the tool lists the steps in order (Merck; Bhutan STG PPH box). Practise it with your team.</p>
<div class="calc" data-calc="obsdrill"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Shoulder dystocia (Merck)</h4>
<ol><li>Call for help; announce "shoulder dystocia"; note time of head delivery.</li><li>Stop pushing; <b>no fundal pressure</b>; no strong traction.</li><li>McRoberts + suprapubic pressure.</li><li>Episiotomy if needed for access.</li><li>Deliver posterior arm, or rotate (Rubin, Woods screw); posterior axillary traction.</li><li>All-fours (Gaskin); clavicle fracture; Zavanelli + caesarean.</li></ol>
<h4>Cord prolapse (Merck)</h4>
<ol><li>Call for help; <b>category 1 caesarean</b>.</li><li>Lift the presenting part off the cord and keep it off (or fill the bladder ${LB.exp("500 mL")}).</li><li>Knee–chest or head-down left lateral.</li><li>Terbutaline 0.25 mg to stop contractions.</li><li>Minimal cord handling; keep warm and moist.</li><li>Fully dilated, head low: assisted vaginal birth if quicker ${LB.exp()}.</li></ol>
<h4>Uterine inversion (Merck)</h4>
<ol><li>Call help + anaesthetist; IV lines, fluids, blood.</li><li>Stop oxytocin; leave the placenta attached.</li><li>Immediate manual replacement through the vagina.</li><li>Relax the ring: terbutaline or nitroglycerin IV, or general anaesthesia; laparotomy if it fails.</li><li>After replacement: oxytocin infusion; then remove the placenta.</li></ol>
<h4>Uterine rupture (Merck)</h4>
<p>Resuscitate; immediate laparotomy, delivery, repair or hysterectomy.</p>
<h4>Amniotic fluid embolism (Merck)</h4>
<p>Airway, oxygen, CPR with left uterine displacement; deliver the baby promptly if arrested (perimortem caesarean within about 4–5 min ${LB.exp()}); treat DIC and haemorrhage with blood products and ${dr("tranexamic_acid")}; ICU.</p>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
["Terbutaline", "0.25 mg SC/IV once", "Cord prolapse, inversion (Merck)"],
["Glyceryl trinitrate (nitroglycerin)", "IV/sublingual small boluses " + LB.exp(), "Relax cervical ring in inversion (Merck)"],
[dr("oxytocin"), "20 IU in 500 mL NS IV (Bhutan STG)", "After inversion replaced; PPH"],
[dr("tranexamic_acid"), "1 g IV over 10 min", "PPH, DIC bleeding (Bhutan STG)"],
[dr("methylergometrine"), "0.2 mg IM", "PPH; not in hypertension (Bhutan STG)"],
[dr("misoprostol"), "800 µg rectal", "PPH (Bhutan STG)"],
[dr("cefazolin"), "2 g IV", "After manual replacement/laparotomy " + LB.exp()]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Diabetes with big baby", "Shoulder dystocia risk — consider planned caesarean if very large (Merck: oxytocin augmentation may continue if fetus < 4500 g in diabetes)"],
["Previous caesarean (TOLAC)", "No prostaglandins; continuous CTG; theatre ready (Merck)"],
["Remote births", "Drills for BHU staff; early referral of risk factors " + LB.loc()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Head born, shoulders stuck, 2 min passed, McRoberts failed", "Posterior arm delivery; then rotation; all-fours"],
["Cord prolapse in a district hospital 2 h from theatre", "Fill bladder, knee–chest, tocolysis, transfer with hand elevating head " + LB.exp()],
["Placenta delivered with uterus inverted, BP 70/40", "Replace uterus immediately; then resuscitate and give oxytocin"],
["VBAC on oxytocin, sudden pain and FHR 60", "Rupture until proven otherwise — laparotomy"],
["Collapse 5 min after birth, then oozing from cannula sites", "AFE + DIC — CPR, blood products, TXA"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Brachial plexus injury, clavicle/humerus fracture, hypoxic brain injury, death (baby)", "Merck"],
["PPH, 3rd/4th-degree tears, symphysis separation, femoral cutaneous neuropathy (mother)", "Merck"],
["Fetal hypoxia/death after cord prolapse", "Merck"],
["Haemorrhagic shock, hysterectomy, bladder injury", "Merck"],
["AFE: DIC, heart failure, ARDS, death (20–90%)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Document times, manoeuvres and staff (medico-legal) ${LB.exp()}.</li>
<li>Debrief the mother and family; team debrief and audit.</li>
<li>Baby: examine for brachial plexus palsy and fractures; neonatal follow-up after hypoxia (see birth-injury, asphyxia-child).</li>
<li>Next pregnancy: plan delivery place and mode (scar after rupture/hysterotomy usually means planned caesarean ${LB.exp()}).</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. Merck offers a shoulder dystocia 3D model and a uterine inversion video (reference 1).</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Labour emergency", [F.s("CALL FOR HELP · note time"), F.a, F.d("Which?"), F.a, F.b([["Dystocia", F.e("McRoberts + suprapubic → internal → all-fours")], ["Cord", F.e("Lift part, knee–chest → caesarean")], ["Inversion", F.e("Stop oxytocin → replace → oxytocin")]]), F.a, F.e("Rupture → laparotomy · Collapse → CPR, DIC care")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Fundal pressure in shoulder dystocia", "Worsens impaction, ruptures uterus (Merck)", "Suprapubic pressure only"],
["Pulling hard on the head", "Brachial plexus injury", "Manoeuvres, not traction"],
["Pushing the cord back", "Spasm; delays delivery", "Lift the presenting part"],
["Giving oxytocin before replacing an inverted uterus", "Ring tightens", "Replace first"],
["Removing the placenta from an inverted uterus first", "Massive bleeding", "Replace with placenta attached"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the turtle sign?", "The head delivers then retracts against the perineum — shoulder dystocia (Merck).")}
${qa("Student", "First manoeuvres in shoulder dystocia?", "McRoberts and suprapubic pressure (Merck).")}
${qa("Intern/MO", "Immediate action for overt cord prolapse?", "Lift the presenting part off the cord, knee–chest position, tocolysis, immediate caesarean (Merck).")}
${qa("Intern/MO", "Commonest first sign of uterine rupture?", "Fetal heart rate abnormality — bradycardia or variable decelerations (Merck).")}
${qa("Specialist", "Why is 'embolism' a misnomer in AFE?", "Amniotic fluid dissolves in blood; an inflammatory (SIRS-like) reaction to fetal antigens causes the shock and DIC (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Intrapartum complications: Shoulder dystocia; Umbilical cord prolapse; Uterine inversion; Uterine rupture; Amniotic fluid embolism. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/shoulder-dystocia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (postpartum haemorrhage); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "PPH box used"],
["Merck intrapartum chapter (5 pages)", "<span class='pass'>Read directly</span>", "Steps and risk factors"],
["Bladder filling, perimortem caesarean timing, GTN dosing, antibiotics", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "obsdrill"]], "qc")}` }
]
});
