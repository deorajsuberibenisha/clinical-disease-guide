/* Abdominal pain in pregnancy — NEW (batch N-124, 16 Dec 2026).
   Related: ectopic-preg, miscarriage-preg, aph-preg, preeclampsia-preg, appendicitis-adult, gallstones-adult, uti-preg, pretermlabour-preg.
   Sources read: Merck Manual Professional, Disorders requiring surgery during pregnancy (Oct 2025 — assuming symptoms are pregnancy-related is an
   error; major surgery raises preterm labour/fetal death risk but is well tolerated with good anaesthesia — delay is more dangerous;
   appendicitis more common postpartum, appendix rises, pain atypical, WBC normally raised, graded compression ultrasound, ruptured appendix
   mortality increased; ovarian cysts and torsion, evaluation after 14 weeks unless enlarging/tender/suspicious; gallbladder expectant first;
   obstruction → prompt laparotomy). Marked: obstetric causes (abruption, rupture, HELLP) and imaging choices (expert). No image used. */
registerPage({
id: "abdominal-pain-pregnancy",
title: "Abdominal pain in pregnancy",
subtitle: "Abdominal pain in pregnancy may be harmless, but it may also be an ectopic pregnancy, abruption, HELLP syndrome, appendicitis or a twisted ovary. The commonest error is assuming every pain is 'just the pregnancy'. Think by gestation, check BP and the uterus, and don't delay surgery when it is needed.",
age: "Pregnant women", specs: ["obg", "surg", "emerg"],
keywords: ["abdominal pain in pregnancy", "acute abdomen pregnancy", "appendicitis in pregnancy", "ovarian torsion pregnancy", "epigastric pain pregnancy", "pain early pregnancy", "surgery in pregnancy"],
related: ["ectopic-preg", "miscarriage-preg", "aph-preg", "preeclampsia-preg", "appendicitis-adult", "gallstones-adult", "uti-preg", "pretermlabour-preg"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Assuming abdominal symptoms are pregnancy-related is an error; surgery is well tolerated and <b>delay is more dangerous</b> (Merck).${r(1)} Appendix rises in pregnancy, pain may be atypical, WBC normally raised — use ultrasound (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Early</h4><p>Ectopic.</p></div>
<div><h4>Late</h4><p>Abruption.</p></div>
<div><h4>Epigastric</h4><p>HELLP.</p></div>
<div><h4>Right side</h4><p>Appendix.</p></div>
<div><h4>Scar</h4><p>Rupture.</p></div>
<div><h4>Don't</h4><p>Delay surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ultrasound is available at district hospitals; laparoscopy at referral hospitals ${LB.loc()}. Women in remote areas may present late — treat shock and refer early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `${tbl(["Obstetric", "Non-obstetric"], [
["Ectopic, miscarriage", "Appendicitis (Merck)"],["Abruption, rupture", "Ovarian torsion (Merck)"],["Labour, preterm labour", "Cholecystitis (Merck)"],["HELLP, fatty liver", "Obstruction (Merck)"],["Chorioamnionitis, fibroid degeneration", "Pyelonephritis, pancreatitis"]])}<p>Obstetric list ${LB.exp()}.</p>` },

{ id: "patho", title: "Anatomy changes", html: `<p>The enlarging uterus displaces the appendix upward and masks peritonism (Merck).</p>` },

{ id: "conflicts", title: "Where practice differs", html: `${tbl(["Point", "Option A", "Option B", "This guide"], [["CT in pregnancy", "Avoid", "Use if needed", "Ultrasound/MRI first; CT if it changes care " + LB.exp()]])}` },

{ id: "presentation", title: "Assessment", html: `<ul><li>Gestation, site, bleeding, BP, urine, uterine tone, fetal heart, previous surgery ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "By gestation", html: `${tbl(["Gestation", "Think"], [["< 14 weeks", "Ectopic, miscarriage, torsion"],["14–28 weeks", "Appendicitis, pyelonephritis, fibroid"],["> 20–28 weeks", "Abruption, labour, HELLP, rupture"]])}<p>${LB.exp()}</p>` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Pregnancy test", "Early"],["Ultrasound", "First imaging (Merck)"],["FBC, platelets, LFT, urine", "HELLP, infection"],["CTG", "Viable"]])}` },

{ id: "staging", title: "Abdominal-pain tool", html: `
<p>Enter weeks and site and tick features: the tool lists causes not to miss (Merck; obstetric causes expert).</p>
<div class="calc" data-calc="abdpreg"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Resuscitate; left tilt after 20 weeks ${LB.exp()}.</li><li>Surgical emergencies: operate without delay (Merck).</li><li>Analgesia: ${dr("paracetamol")}, ${dr("morphine")} if severe ${LB.exp()}.</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("paracetamol"), "Safe"],[dr("ceftriaxone"), "Pyelonephritis"],[dr("ibuprofen"), "Avoid after 20 weeks " + LB.exp()]])}` },

{ id: "populations", title: "Postpartum", html: `<p>Appendicitis is more common immediately postpartum and mortality is higher (Merck).</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["7 weeks, pain, faint", "Ectopic"],["24 weeks, RIF pain, fever", "Appendicitis — ultrasound, surgery"],["35 weeks, epigastric pain, BP 150/100", "HELLP"]])}` },

{ id: "complications", title: "Complications", html: `<p>Perforation, fetal loss, maternal death with delay (Merck).</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Watch for preterm labour after abdominal surgery (Merck).</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Abdominal pain in pregnancy", [F.s("Shock?"), F.a, F.e("By gestation and site"), F.a, F.e("Ultrasound; surgical opinion early")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["'Normal pregnancy pain'", "Missed surgery", "Examine"],["Relying on WBC", "Normally raised", "Ultrasound"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is appendicitis harder to diagnose?", "Appendix rises; WBC normally raised (Merck).")}
${qa("Intern/MO", "Is surgery safe?", "Yes — delay is more dangerous (Merck).")}
${qa("Specialist", "Ovarian cyst surgery timing?", "After 14 weeks unless enlarging, tender or suspicious (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Disorders requiring surgery during pregnancy. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/disorders-requiring-surgery-during-pregnancy" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Surgical causes"],["Obstetric causes", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "abdpreg"]], "qc")}` }
]
});
