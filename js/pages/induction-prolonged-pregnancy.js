/* Prolonged (late-term/post-term) pregnancy and induction of labour — NEW disease (batch N-98, 14 Dec 2026).
   Related: labour-preg, antenatal-care, pretermlabour-preg, fetal-growth-restriction, preeclampsia-preg, dm-pregnancy, intrapartum-emergencies, pph-preg.
   Sources read: Bhutan STG 2024 — "Induction of labour" appears only as a heading in the PPH box (lines ~39964); PPH drugs. NEML 2025:
   misoprostol 25 µg oral tablet, oxytocin 5 IU/mL. Merck Manual Professional, Late-Term and Postterm Pregnancy (Muñoz, Jul 2024:
   definitions 41+0–41+6 and ≥ 42 weeks; risks; postmaturity; surveillance from 41 weeks; induction considered 41–41+6, recommended after
   42 and no later than 42+6). Merck Induction of Labor (Moldenhauer, Nov 2026: indications, ARRIVE trial, contraindications, ripening
   methods, prostaglandins contraindicated after caesarean/uterine surgery, oxytocin > 40 mU/min water intoxication, tachysystole
   definition, amniotomy). NICE NG207 Inducing labour (2021) Recommendations read directly: offer IOL from 41+0, membrane sweep after
   39+0, Bishop ≤ 6 → dinoprostone or low-dose 25 µg oral misoprostol, mechanical if hyperstimulation risk or previous caesarean,
   Bishop > 6 → amniotomy + oxytocin; hyperstimulation handling; PROM at term IOL after ~24 h; PPROM no IOL before 34+0; GBS → immediate.
   Marked LB.exp: misoprostol 2-hourly regimen (WHO 2022, not read this session), oxytocin titration figures, failed-induction wording. */
registerPage({
id: "induction-prolonged-pregnancy",
title: "Prolonged pregnancy and induction of labour",
subtitle: "Pregnancy is late-term at 41+0 to 41+6 weeks and post-term from 42 weeks; risks of stillbirth, meconium and big babies rise. Induction of labour starts contractions before they begin naturally — offered from 41 weeks and for many medical reasons. The Bishop score of the cervix decides the method: ripening with misoprostol, dinoprostone or a balloon when unfavourable, amniotomy and oxytocin when favourable.",
age: "Pregnancy", specs: ["obg"],
keywords: ["induction of labour", "IOL", "post-term pregnancy", "postterm", "post-dates", "late-term pregnancy", "prolonged pregnancy", "Bishop score", "cervical ripening", "misoprostol induction", "dinoprostone", "Foley balloon induction", "amniotomy", "oxytocin infusion", "membrane sweep", "hyperstimulation", "tachysystole", "prelabour rupture of membranes at term"],
related: ["labour-preg", "antenatal-care", "pretermlabour-preg", "fetal-growth-restriction", "preeclampsia-preg", "dm-pregnancy", "intrapartum-emergencies", "pph-preg", "cholestasis-pregnancy"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Nov 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Accurate dating (early scan) first. Offer a membrane sweep after 39 weeks, induction from <b>41+0 weeks</b>; induction is recommended after 42 weeks and no later than 42+6 (Merck; NICE).${r(1, 2)} Bishop ≤ 6 → ripen (25 µg oral misoprostol, dinoprostone or balloon); Bishop &gt; 6 → amniotomy + oxytocin (NICE).${r(2)}</p>
<div class="glance">
<div><h4>Late-term</h4><p>41+0 to 41+6 weeks.</p></div>
<div><h4>Post-term</h4><p>≥ 42+0 weeks.</p></div>
<div><h4>Surveillance</h4><p>CTG ± liquor from 41 weeks if waiting.</p></div>
<div><h4>Unfavourable</h4><p>Misoprostol 25 µg oral / dinoprostone / balloon.</p></div>
<div><h4>Previous caesarean</h4><p>No prostaglandins — balloon.</p></div>
<div><h4>Watch</h4><p>&gt; 5 contractions/10 min = tachysystole.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 lists induction of labour only as a cause of PPH ${r(3)}. The NEML 2025 includes <b>misoprostol 25 µg oral tablets</b> (for induction; supplied to hospitals with obstetric services) and oxytocin ${r(3)}; dinoprostone is not on the NEML — a Foley catheter balloon is the low-cost mechanical alternative ${LB.loc()}. Induce only where continuous fetal monitoring and caesarean section are available.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Feature", "Detail"], [
["Late-term", "41+0–41+6 weeks (Merck)"],
["Post-term", "≥ 42+0 weeks (Merck)"],
["Dating", "LMP if regular cycles; early ultrasound (≤ 20 weeks, ideally first trimester) if uncertain (Merck)"],
["Risks of continuing", "Oligohydramnios, meconium, macrosomia → shoulder dystocia, perineal tears, operative birth; PPH; postmaturity; neonatal seizures; stillbirth (Merck)"],
["Other indications for IOL", "Pre-eclampsia, diabetes, FGR, prelabour rupture of membranes, cholestasis, fetal death, maternal disease (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pregnancy beyond 41 weeks", [F.s("Ageing placenta, falling liquor"), F.a, F.b([["Placenta fails", F.e("Postmaturity: thin, dry peeling skin, long nails, meconium staining; meconium aspiration")], ["Placenta copes", F.e("Continued growth → macrosomia → shoulder dystocia")]]), F.a, F.e("Rising stillbirth risk")])}
<p>Postmature babies look thin, with dry peeling skin, long nails, lots of scalp hair and meconium-stained skin (Merck) ${r(1)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG207", "Merck / ACOG", "This guide"], [
["When to offer IOL", "From 41+0 weeks (discuss risks)", "Consider 41–41+6; recommend after 42, before 42+6", "Offer from 41+0"],
["Elective 39-week IOL in low-risk nullipara", "Not a recommendation", "ARRIVE: fewer caesareans, same perinatal outcomes", "Discuss; resource-dependent"],
["Misoprostol route", "Low-dose 25 µg oral", "Oral or vaginal", "Oral 25 µg (NEML tablet)"],
["Previous caesarean", "Mifepristone + prostaglandin or mechanical, if birth must be expedited", "Prostaglandins contraindicated", "Mechanical (balloon)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Pregnancy past the due date; check dates against the earliest scan (Merck) ${r(1)}.</li>
<li>Assess: fundal height, presentation (breech = caesarean, not induction), fetal movements, BP, urine, liquor.</li>
<li>Vaginal exam for Bishop score before choosing the method (NICE) ${r(2)}.</li>
</ul>
${tbl(["Contraindications to induction (Merck)", "Relative"], [
["Previous classical/fundal uterine incision; myomectomy entering the cavity", "Multiple uterine scars"],
["Placenta or vasa praevia", "Breech"],
["Transverse lie, cord presentation", ""],
["Active genital herpes", ""],
["Fetal anomaly precluding vaginal birth", ""]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Problem", "Clue"], [
["Wrong dates", "Late booking, irregular cycles; use earliest scan"],
["Big baby with diabetes", "OGTT, growth scan"],
["Reduced movements", "CTG now — not a routine wait"],
["Fetal growth restriction", "Small fundus; see fetal-growth-restriction"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Purpose", "Source"], [
["Early ultrasound dating", "Confirms term", "Merck"],
["CTG (non-stress test) ± deepest pool / BPP from 41 weeks", "If the woman chooses to wait", "Merck"],
["Bishop score", "Chooses the method", "NICE"],
["Ultrasound for presentation and liquor", "Excludes breech, oligohydramnios", "Merck"],
["Hb, group and save", "Before induction " + LB.exp(), ""]])}
` },

{ id: "staging", title: "Bishop score tool", html: `
<p>Score the cervix and tick risk factors: the tool gives the Bishop score and the induction method (NICE NG207; Merck).</p>
<div class="calc" data-calc="bishopiol"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li>After 39+0 weeks: offer a <b>membrane sweep</b>; repeat if labour does not start (NICE) ${r(2)}.</li>
<li>From 41+0: offer <b>induction</b>; if she prefers to wait, CTG and liquor assessment from 41 weeks (Merck; NICE).</li>
<li><b>Bishop ≤ 6:</b> ${dr("misoprostol")} 25 µg orally (NICE: low-dose oral) — common regimen every 2 hours ${LB.exp("WHO regimen")}; or dinoprostone vaginal; or <b>balloon catheter</b> (Foley 16–18 Fr, 30–60 mL) if previous caesarean, hyperstimulation risk or by choice (NICE; Merck).</li>
<li><b>Bishop &gt; 6:</b> amniotomy when the head is applied, then ${dr("oxytocin")} IV infusion (NICE; Merck).</li>
<li>Continuous CTG once contractions start; stop oxytocin / remove prostaglandin for tachysystole (&gt; 5 in 10 min) or abnormal FHR; terbutaline 0.25 mg SC (Merck; NICE).</li>
<li>Failed induction (no labour after ripening and oxytocin): reassess; rest and repeat, or caesarean section ${LB.exp()}.</li>
<li>Prelabour rupture of membranes at term: offer induction now or after ~24 h; immediately if GBS-positive (NICE).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("misoprostol"), "25 µg orally (NICE); repeat every 2 h, max ~8 doses/24 h " + LB.exp(), "Not with uterine scar; wait 4 h before oxytocin " + LB.exp()],
["Dinoprostone", "Vaginal tablet/gel/insert per product", "Not on NEML; removable insert"],
[dr("oxytocin"), "Start 1–2 mU/min, increase every 30 min, usual max 20–32 mU/min " + LB.exp(), "Water intoxication > 40 mU/min (Merck)"],
["Terbutaline", "0.25 mg SC", "Tachysystole/hyperstimulation (Merck)"],
["Mifepristone", "200 mg orally, then prostaglandin", "Fetal death; previous caesarean when birth must be expedited (NICE)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Previous caesarean", "Balloon + oxytocin with care; counsel on rupture risk (NICE; Merck)"],
["Fetal death", "Mifepristone then misoprostol; balloon if scar (NICE)"],
["PPROM 34–37 weeks", "Expectant to 37 weeks or induce (shared decision); GBS-positive → induce (NICE)"],
["Diabetes, hypertension, FGR", "Timing per those pages"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["41+3 weeks, Bishop 3, one previous caesarean", "Balloon catheter, then amniotomy and oxytocin with CTG; or repeat caesarean"],
["Tachysystole 1 h after second misoprostol dose, FHR decelerations", "Left lateral, stop doses, terbutaline 0.25 mg SC, prepare for delivery"],
["42+2 weeks, woman declines induction", "Daily CTG + liquor; document informed choice"],
["Meconium-stained liquor at amniotomy", "Continuous CTG; paediatrician at birth"],
["Bishop 8, multipara", "Amniotomy + oxytocin; beware rapid labour and PPH"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Tachysystole / hyperstimulation, fetal distress", "Merck; NICE"],
["Uterine rupture (scarred uterus, prostaglandins)", "Merck"],
["Water intoxication (high-dose oxytocin)", "Merck"],
["Failed induction → caesarean", "Merck"],
["Cord prolapse at amniotomy with high head", "Merck"],
["Infection with prolonged ruptured membranes; PPH", "NICE; Bhutan STG"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Active third stage; watch for PPH (Bhutan STG) ${r(3)}.</li>
<li>Postmature baby: watch glucose, temperature, breathing (meconium aspiration).</li>
<li>Debrief; next pregnancy — early dating scan.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("41+0 weeks, cephalic, no contraindication", [F.e("Confirm dates; offer IOL"), F.a, F.d("Bishop score > 6?"), F.a, F.b([["No", F.e("Misoprostol 25 µg oral / dinoprostone / balloon (scar → balloon)")], ["Yes", F.e("Amniotomy + oxytocin")]]), F.a, F.e("Continuous CTG; manage tachysystole; PPH prevention")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prostaglandins after caesarean", "Uterine rupture", "Balloon"],
["Using 200 µg misoprostol tablets for term induction", "Hyperstimulation, rupture", "Use 25 µg tablets"],
["Amniotomy with a high head", "Cord prolapse", "Head applied first"],
["Oxytocin started right after misoprostol", "Tachysystole", "Wait ≥ 4 h " + LB.exp()],
["Inducing a breech", "Should be ECV or caesarean", "Check presentation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define post-term pregnancy.", "≥ 42+0 weeks (Merck).")}
${qa("Student", "List the 5 parts of the Bishop score.", "Dilatation, effacement/length, station, consistency, position.")}
${qa("Intern/MO", "Method when Bishop ≤ 6?", "Dinoprostone or low-dose 25 µg oral misoprostol; mechanical if previous caesarean or hyperstimulation risk (NICE).")}
${qa("Intern/MO", "Define tachysystole.", "> 5 contractions in 10 minutes averaged over 30 minutes (Merck).")}
${qa("Specialist", "PROM at term, GBS-positive — plan?", "Immediate induction or caesarean birth (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Late-term and postterm pregnancy (Jul 2024); Induction of labor (Nov 2026). <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/labor-and-delivery/induction-of-labor" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">National Institute for Health and Care Excellence. Inducing labour (NG207). 2021. <a href="https://www.nice.org.uk/guidance/ng207/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (PPH box); National Essential Medicines List 2025 (misoprostol 25 µg, oxytocin).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Misoprostol 25 µg on NEML"],
["Merck (Jul 2024, Nov 2026), NICE NG207", "<span class='pass'>Read directly</span>", "Timing, Bishop-based method"],
["Misoprostol interval, oxytocin titration, failed induction", "<span class='warn'>Expert opinion</span>", "Marked — follow national protocol"],
["Calculator", "<span class='pass'>Tested</span>", "bishopiol"]], "qc")}` }
]
});
