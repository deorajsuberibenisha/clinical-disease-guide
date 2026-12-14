/* Breech presentation and abnormal lie — NEW disease (batch N-98, 14 Dec 2026).
   Related: labour-preg, antenatal-care, multiple-pregnancy, intrapartum-emergencies, induction-prolonged-pregnancy, birth-injury, hip-child.
   Sources read: Bhutan STG 2024 — no breech section (grep 0). Merck Manual Professional, Fetal Presentation, Position, and Lie (Including
   Breech Presentation) (definitions of presentation/position/lie; causes; types of breech; risks of vaginal breech — cord prolapse, birth
   trauma, perinatal death, head entrapment; ECV at 37–38 weeks, SC terbutaline may help, success 50–75% (ACOG PB 221); caesarean at 39
   weeks or in labour for persistent malpresentation; assisted breech delivery steps from the video transcript; face, brow, occiput
   posterior, transverse lie). Merck umbilical cord prolapse (overt prolapse commoner with breech/transverse lie).
   Not read directly: RCOG GTG 20a/20b, Term Breech Trial — statements from them marked LB.exp. No image used. */
registerPage({
id: "breech-malpresentation",
title: "Breech presentation and abnormal lie",
subtitle: "The baby lies bottom- or feet-first (breech), across the uterus (transverse or oblique lie), or with the face or brow presenting. Near term, breech can often be turned by external cephalic version; persistent breech is usually delivered by planned caesarean section, and a transverse lie in labour always needs caesarean section.",
age: "Pregnancy", specs: ["obg"],
keywords: ["breech", "breech presentation", "frank breech", "footling breech", "external cephalic version", "ECV", "transverse lie", "oblique lie", "unstable lie", "malpresentation", "face presentation", "brow presentation", "occiput posterior", "assisted breech delivery", "Mauriceau", "Lovset"],
related: ["labour-preg", "antenatal-care", "multiple-pregnancy", "intrapartum-emergencies", "induction-prolonged-pregnancy", "birth-injury", "hip-child", "aph-preg"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Check presentation by palpation at 36 weeks; scan if unsure. Breech at term → offer <b>external cephalic version</b> at 37–38 weeks (success 50–75%); persistent breech → planned caesarean section at 39 weeks or when labour starts (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Frequency</h4><p>Common preterm; most turn by 36 weeks.</p></div>
<div><h4>ECV</h4><p>37–38 weeks; SC terbutaline helps.</p></div>
<div><h4>Persistent breech</h4><p>Caesarean 39 weeks or in labour.</p></div>
<div><h4>Transverse lie</h4><p>Never vaginal; caesarean.</p></div>
<div><h4>Danger</h4><p>Cord prolapse, trapped head.</p></div>
<div><h4>Baby</h4><p>Hip ultrasound for breech babies.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No breech guidance in the Bhutan STG 2024 ${r(3)}. Many women in rural Bhutan arrive in advanced labour; every health worker conducting births should be able to perform an assisted breech delivery if caesarean is not possible in time, and should refer known breech presentations at 36 weeks to a hospital that can do ECV and caesarean section ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Term", "Meaning (Merck)"], [
["Presentation", "Part over the pelvic inlet: vertex, face, brow, breech, shoulder, cord, compound"],
["Lie", "Fetal spine vs mother's spine: longitudinal, oblique, transverse"],
["Position", "e.g. occiput anterior (normal), occiput posterior, occiput transverse"],
["Frank breech", "Hips flexed, knees extended"],
["Complete breech", "Hips and knees flexed (sitting)"],
["Footling breech", "One or both feet first — highest cord-prolapse risk"],
["Causes", "Prematurity, twins, uterine anomalies/fibroids, fetal anomalies, placenta praevia, polyhydramnios, fetopelvic disproportion"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Breech in labour", [F.s("Buttocks/feet = poor dilating wedge"), F.a, F.e("Body passes an incompletely dilated cervix"), F.a, F.b([["Head", F.e("Largest part comes last → entrapment, hypoxia")], ["Cord", F.e("Prolapse or compression once umbilicus is born")]]), F.a, F.e("Birth trauma, asphyxia, perinatal death")])}
<p>Risks are greatest in first-time mothers whose pelvic tissues have not been stretched by earlier births (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck / ACOG", "RCOG (not read directly)", "This guide"], [
["ECV timing", "37–38 weeks", "36 weeks nullipara, 37 multipara " + LB.exp(), "36–38 weeks"],
["Tocolysis for ECV", "SC terbutaline may help", "Beta-agonist recommended " + LB.exp(), "Terbutaline 0.25 mg SC"],
["Vaginal breech birth", "Possible for frank/complete breech with skilled providers", "Selected women after counselling " + LB.exp(), "Offer only with a skilled attendant and theatre"],
["Planned caesarean timing", "39 weeks", "39 weeks " + LB.exp(), "39 weeks"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Leopold manoeuvres: hard round head at the fundus; soft irregular part above the pubis (Merck) ${r(1)}.</li>
<li>Fetal heart heard above the umbilicus.</li>
<li>Transverse lie: fundus feels empty, head at one side.</li>
<li>Vaginal exam in labour: soft buttocks, anus, genitalia or feet; meconium may be fresh.</li>
<li>Face: mouth, nose, malar bones; brow: anterior fontanelle and orbital ridges.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Finding", "Consider"], [
["Soft presenting part", "Breech vs face (mouth sucks the finger; anus does not)"],
["Head felt in fundus and in pelvis", "Twins"],
["Unstable lie", "Polyhydramnios, placenta praevia, pelvic mass, grand multiparity"],
["Empty lower segment", "Transverse lie, placenta praevia"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose"], [
["Ultrasound", "Confirm presentation, type of breech, head flexion, weight, liquor, placental site, anomalies (Merck)"],
["CTG before and after ECV", "Fetal well-being " + LB.exp()],
["Blood group and Rh", "Anti-D after ECV if Rh-negative " + LB.exp()],
["Hb, group and save", "Before caesarean"]])}
` },

{ id: "staging", title: "Planning tool", html: `
<p>Enter gestation, presentation and labour status and tick contraindications: the tool advises ECV, planned caesarean, or emergency steps (Merck).</p>
<div class="calc" data-calc="breechplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Antenatal (no labour)</h4>
<ul>
<li>Before 36 weeks: wait — re-check at 36 weeks.</li>
<li><b>ECV</b> at 37–38 weeks in a unit with theatre: CTG, ultrasound, terbutaline 0.25 mg SC, gentle pressure to turn the baby forward-roll; success about 50–75% (Merck) ${r(1)}.</li>
<li>Contraindications: placenta praevia, APH, ruptured membranes, abnormal CTG, multiple pregnancy (except twin 2 after twin 1), major uterine anomaly; previous caesarean is a relative caution ${LB.exp()}.</li>
<li>Persistent breech/abnormal lie: planned caesarean at 39 weeks or in labour (Merck).</li>
<li>Unstable lie near term: admit from about 37 weeks or have a plan to come at once when membranes rupture (cord prolapse) ${LB.exp()}.</li>
</ul>
<h4>Breech in labour</h4>
<ul>
<li>Usually caesarean section; vaginal birth if delivery is imminent or by informed choice with a skilled attendant (Merck).</li>
<li><b>Assisted breech delivery:</b> hands off until the umbilicus appears; legs (press the knee outward); hold the pelvis (thumbs on the sacrum); rotate to deliver arms (Løvset); body on the forearm, fingers on the maxilla to flex the head, assistant gives suprapubic pressure (Mauriceau–Smellie–Veit) (Merck).</li>
<li>Never pull on the body; keep the back anterior.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Use"], [
["Terbutaline", "0.25 mg SC once", "Uterine relaxation for ECV (Merck)"],
["Anti-D immunoglobulin", "Standard dose after ECV", "Rh-negative women " + LB.exp()],
[dr("oxytocin"), "10 IU IM after birth", "Third stage"],
[dr("cefazolin"), "2 g IV before skin incision", "Caesarean prophylaxis " + LB.exp()]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Preterm breech in labour", "Caesarean if viable and time allows; head entrapment risk higher " + LB.exp()],
["Twin 2 breech", "Vaginal breech extraction by skilled obstetrician is acceptable (see multiple-pregnancy)"],
["Previous caesarean", "ECV in a specialist unit only " + LB.exp()],
["Breech baby", "Higher risk of developmental hip dysplasia — hip ultrasound around 6 weeks (see hip-child) " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman arrives fully dilated with breech at the perineum in a BHU", "Assisted breech delivery; call for help; neonatal resuscitation ready"],
["Membranes rupture with transverse lie", "Check for cord prolapse; urgent caesarean section"],
["Failed ECV at 37 weeks", "Planned caesarean 39 weeks; some retry later " + LB.exp()],
["Entrapped after-coming head", "Suprapubic pressure, flex head; forceps; symphysiotomy only as last resort where caesarean impossible " + LB.exp()],
["Face presentation, chin posterior, labour arrested", "Caesarean section (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Cord prolapse", "Merck"],
["Head entrapment, asphyxia", "Merck"],
["Birth trauma (brachial plexus, fractures, organ injury)", "Merck"],
["Perinatal death", "Merck"],
["ECV: transient CTG changes, abruption, need for urgent caesarean (rare)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>After successful ECV: confirm cephalic at next visit; may revert ${LB.exp()}.</li>
<li>Baby: hip examination and ultrasound (breech babies) ${LB.exp()}.</li>
<li>Next pregnancy: breech often recurs — check presentation at 36 weeks.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used. See the Merck "Types of breech presentations" figure via reference 1.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Breech or transverse at 36 weeks", [F.e("Scan: confirm, look for praevia/anomaly"), F.a, F.d("Contraindication to ECV?"), F.a, F.b([["No", F.e("ECV 37–38 weeks with terbutaline")], ["Yes", F.e("Planned caesarean 39 weeks")]]), F.a, F.e("If ECV fails → caesarean 39 weeks or in labour")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not checking presentation at 36 weeks", "Breech found in labour", "Palpate ± scan"],
["Pulling on the breech", "Arms extend, head deflexes", "Hands off to umbilicus"],
["Ignoring unstable lie", "Cord prolapse at ROM", "Admit/plan near term"],
["Fundal pressure", "Deflexion, entrapment", "Suprapubic pressure only"],
["Forgetting hip check", "Missed DDH", "Breech = hip ultrasound"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the three types of breech.", "Frank, complete, footling (Merck).")}
${qa("Student", "Which breech carries the highest cord-prolapse risk?", "Footling breech.")}
${qa("Intern/MO", "When is ECV usually done and how successful is it?", "37–38 weeks; success about 50–75% (Merck).")}
${qa("Intern/MO", "Management of transverse lie in labour?", "Caesarean section.")}
${qa("Specialist", "How is the after-coming head delivered?", "Mauriceau–Smellie–Veit manoeuvre with suprapubic pressure; forceps if needed (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Fetal presentation, position, and lie (including breech presentation); Umbilical cord prolapse. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/intrapartum-complications/fetal-presentation-position-and-lie-including-breech-presentation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American College of Obstetricians and Gynecologists. External cephalic version. Practice Bulletin 221. Obstet Gynecol 2020;135:e203–e212 (cited by Merck; not read directly).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Not covered"],
["Merck fetal presentation, cord prolapse", "<span class='pass'>Read directly</span>", "ECV, caesarean timing, assisted breech steps"],
["RCOG positions, ECV contraindications, anti-D, hip scan", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "breechplan"]], "qc")}` }
]
});
