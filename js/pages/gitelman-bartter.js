/* Gitelman and Bartter syndromes (salt-losing tubulopathies). NEW disease (batch N-92, 9 Dec 2026). Related: periodic-paralysis, renal-tubular-acidosis, ckd-electrolytes.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: potassium chloride and magnesium salts not specifically checked — confirm locally.
   Merck Manual Professional, Bartter syndrome and Gitelman syndrome (Pediatrics; read directly 9 Dec 2026: hypokalaemia, high renin and
   aldosterone without hypertension, metabolic alkalosis; Bartter = ascending thick limb of loop of Henle (mimics loop diuretics), Gitelman =
   distal tubule (mimics thiazides); usually autosomal recessive; Bartter antenatal/neonatal — polyhydramnios, prematurity, polyuria,
   hypercalciuria, nephrocalcinosis, growth failure, sometimes hearing loss, intellectual disability; Gitelman late childhood to adulthood,
   hypomagnesaemia, low urinary calcium, neuromuscular symptoms (spasms, weakness, tetany, fatigue) common; urine Na/K/Cl inappropriately
   high; urine calcium/creatinine distinguishes; Gitelman features — chronic hypokalaemia, hypomagnesaemia, hypocalciuria, high renin,
   FECl > 0.5%, low/low-normal BP, normal renal ultrasound; treatment — volume and electrolyte repletion, long-term oral sodium, potassium
   and magnesium; KCl about 1–3 mEq/kg/day in Gitelman and to keep K ≥ 3 mEq/L in Bartter; magnesium salts (aspartate, citrate, lactate
   better absorbed; diarrhoea limits); NSAIDs (indomethacin, ibuprofen) or COX-2 inhibitors in Bartter with acid suppression; genetic
   counselling). Merck CPPD page also lists Gitelman syndrome as a cause of chondrocalcinosis.
   Wang et al. 2026, Ren Fail, PMC13784225 (systematic review of Gitelman in pregnancy, read via Europe PMC: rare inherited disorder with
   potassium and magnesium loss; maternal GDM 11.5%, oligohydramnios 9.4%, HELLP 3.1%; preterm birth 16.7%; oral potassium and magnesium
   main treatments; preconception planning, regular electrolytes, coordinated kidney and maternity care). */
registerPage({
id: "gitelman-bartter",
title: "Gitelman and Bartter Syndromes",
subtitle: "Inherited kidney conditions where the kidney cannot hold on to salt, so potassium (and often magnesium) leaks out in the urine. People have low potassium, cramps, weakness or tiredness, with normal or low blood pressure. Bartter usually shows in babies and young children; Gitelman in older children and adults. Lifelong potassium and magnesium supplements are the main treatment.",
age: "Bartter: antenatal–infancy; Gitelman: late childhood–adult", specs: ["neph", "paeds", "medicine", "endo"],
keywords: ["Gitelman syndrome", "Bartter syndrome", "hypokalaemic metabolic alkalosis", "low potassium normal blood pressure", "hypomagnesaemia", "hypocalciuria", "salt losing tubulopathy", "nephrocalcinosis infant", "polyhydramnios polyuria", "inherited low potassium"],
related: ["periodic-paralysis", "renal-tubular-acidosis", "ckd-electrolytes", "cppd-pseudogout"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Low potassium with metabolic alkalosis, high urine potassium and chloride, and normal or low blood pressure — once vomiting and hidden diuretic use are excluded — = Bartter or Gitelman syndrome (Merck).${r(1)} Low urine calcium and low magnesium point to Gitelman; high urine calcium, nephrocalcinosis and infant onset point to Bartter.</p>
<div class="glance">
<div><h4>Bartter</h4><p>Loop of Henle — like furosemide.</p></div>
<div><h4>Gitelman</h4><p>Distal tubule — like thiazide.</p></div>
<div><h4>BP</h4><p>Normal or low.</p></div>
<div><h4>Urine Ca</h4><p>Low = Gitelman.</p></div>
<div><h4>Mg</h4><p>Low in Gitelman.</p></div>
<div><h4>Treat</h4><p>KCl 1–3 mmol/kg/day + Mg.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Potassium chloride and magnesium supplies should be confirmed with the pharmacy. The diagnosis rests on blood and urine electrolytes, with genetic testing where available (Merck). Before labelling, ask carefully about diuretic or laxative use and self-induced vomiting.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Bartter (Merck)", "Gitelman (Merck)"], [
["Kidney site", "Ascending loop of Henle (like loop diuretic)", "Distal tubule (like thiazide)"],
["Onset", "Antenatal/neonatal or childhood", "Late childhood to adulthood"],
["Urine calcium", "Normal or high; nephrocalcinosis", "Low"],
["Serum magnesium", "Normal or low", "Low, sometimes very low"],
["Neuromuscular symptoms", "Uncommon or mild", "Common"],
["Growth", "Failure; sometimes intellectual disability", "Usually normal"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Salt-losing tubulopathy", [F.s("Gene defect in salt transporter"), F.a, F.e("Salt lost in urine → mild volume depletion"), F.a, F.e("High renin and aldosterone"), F.a, F.e("Potassium and acid lost → low K, alkalosis"), F.a, F.b([["Bartter", F.e("Polyuria, high urine Ca, nephrocalcinosis")], ["Gitelman", F.e("Low Mg, low urine Ca, cramps")]])])}
<p>Despite high renin and aldosterone, blood pressure is normal to low because of salt wasting (Merck).</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Wang 2026", "This guide"], [
["Treatment", "Oral Na, K, Mg; NSAIDs in Bartter", "Oral K and Mg mainstays in pregnancy", "Same; NSAIDs mainly Bartter"],
["Pregnancy", "Not addressed", "Higher preterm birth, GDM, oligohydramnios", "Joint kidney–maternity care"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Muscle cramps, spasms, weakness, tetany, tiredness (Gitelman)", "Merck"],
["Polyuria, thirst, dehydration", "Merck"],
["Growth faltering in children (Bartter)", "Merck"],
["Polyhydramnios and preterm birth (antenatal Bartter)", "Merck"],
["Hearing loss in some Bartter types", "Merck"],
["Joint pain from chondrocalcinosis (Gitelman)", "Merck CPPD page"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Hidden diuretic use", "Urine diuretic screen; same urine picture"],
["Vomiting / bulimia", "Low urine chloride"],
["Primary hyperaldosteronism", "High blood pressure, low renin"],
["Renal tubular acidosis", "Acidosis, not alkalosis — see renal-tubular-acidosis"],
["Hypokalaemic periodic paralysis", "Episodic attacks; normal between — see periodic-paralysis"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Serum K, Na, Cl, bicarbonate, Mg", "Low K, alkalosis, low Mg (Merck)"],
["Urine Na, K, Cl", "Inappropriately high (Merck)"],
["Urine calcium/creatinine or 24-h calcium", "Low = Gitelman; normal/high = Bartter (Merck)"],
["Plasma renin, aldosterone", "Raised (Merck)"],
["Blood pressure", "Normal or low (Merck)"],
["Renal ultrasound", "Nephrocalcinosis in Bartter; normal in Gitelman (Merck)"],
["Genetic testing", "Confirms type (Merck)"]])}
` },

{ id: "staging", title: "Bartter vs Gitelman helper", html: `
<p>Enter weight and test results; the tool suggests the pattern and the potassium starting range (Merck; Wang 2026).</p>
<div class="calc" data-calc="gitelplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Initial volume repletion and correction of electrolytes if unwell (Merck).${r(1)}</li>
<li><b>Potassium chloride</b>: Gitelman about 1–3 mmol/kg/day to start; Bartter as needed to keep potassium ≥ 3 mmol/L (Merck).</li>
<li><b>Magnesium salts</b> for magnesium wasting; aspartate, citrate or lactate are better absorbed; diarrhoea may limit dose (Merck).</li>
<li><b>Sodium</b> supplements long term (Merck), but avoid a high solute load where urine concentrating ability is impaired (Merck).</li>
<li><b>Bartter</b>: NSAIDs (indomethacin, ibuprofen) or COX-2 inhibitors, with acid suppression (Merck).</li>
<li>Genetic counselling for the family (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Source"], [
["Potassium chloride", "Gitelman ~1–3 mmol/kg/day; Bartter to K ≥ 3 mmol/L", "Merck (1 source)"],
["Magnesium salts", "Titrate to tolerance (diarrhoea)", "Merck"],
["Sodium chloride", "Long-term supplement", "Merck"],
[dr("ibuprofen") + " / indomethacin", "Bartter", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Newborns with polyhydramnios, polyuria", "Antenatal Bartter (Merck)"],
["Pregnancy (Gitelman)", "Preterm birth 16.7%, GDM 11.5%, oligohydramnios 9.4% — plan and monitor (Wang 2026)"],
["Athletes / adults with cramps", "Gitelman often found late (Merck: late childhood–adult)"],
["Families", "Usually autosomal recessive (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 25, cramps, K 2.6, Mg low, BP 100/60", "Check urine Ca — Gitelman likely; KCl + Mg"],
["Infant with polyuria, poor growth, nephrocalcinosis", "Bartter — paediatric nephrology"],
["Same picture, nurse with access to furosemide", "Urine diuretic screen before diagnosis"],
["Gitelman patient now pregnant", "Kidney + obstetric team; frequent electrolytes (Wang 2026)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Tetany, muscle weakness", "Merck"],
["Nephrocalcinosis (Bartter)", "Merck"],
["Growth failure (Bartter)", "Merck"],
["Chondrocalcinosis (Gitelman)", "Merck CPPD"],
["Pregnancy complications", "Wang 2026"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Regular blood potassium and magnesium checks to adjust supplements; growth monitoring in children (Merck). More frequent checks in pregnancy (Wang 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "The nephron", src: "images/kidney-nephron.png", mod: "Labelled diagram", ctx: "Kidney tubule anatomy", loc: "Nephron", find: "Bowman's capsule, proximal convoluted tubule, descending and ascending limbs of the loop of Henle, distal convoluted tubule and collecting duct", interp: "Bartter affects the ascending limb of the loop of Henle; Gitelman affects the distal convoluted tubule (Merck)", by: "Holly Fischer (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Kidney_Nephron.png", lic: "CC BY 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low K + alkalosis", [F.d("High BP?"), F.a, F.b([["Yes", F.e("Aldosterone excess work-up")], ["No", F.d("Urine Cl high, no diuretic/vomiting?")]]), F.a, F.d("Urine calcium?"), F.a, F.b([["Low", F.ok("Gitelman")], ["Normal/high", F.e("Bartter")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repleting K without Mg", "K stays low", "Check and give Mg (Merck)"],
["Missing hidden diuretics/vomiting", "Wrong diagnosis", "Ask, test"],
["Not measuring urine calcium", "Cannot separate types", "Urine Ca/Cr (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which diuretic does Gitelman mimic?", "Thiazide (distal tubule) (Merck).")}
${qa("Intern/MO", "Urine calcium in Gitelman?", "Low (Merck).")}
${qa("Specialist", "Starting KCl in Gitelman?", "About 1–3 mmol/kg/day (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Bartter syndrome and Gitelman syndrome. <a href="https://www.merckmanuals.com/professional/pediatrics/congenital-renal-transport-abnormalities/bartter-syndrome-and-gitelman-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Wang Q, Zhang H, Zhao W, et al. Gitelman syndrome complicated by pregnancy: a systematic review. Ren Fail 2026. <a href="https://europepmc.org/article/PMC/PMC13784225" target="_blank" rel="noopener">PMC13784225</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, Wang 2026", "<span class='pass'>Read directly</span>", ""],
["KCl dose", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "gitelplan"]], "qc")}` }
]
});
