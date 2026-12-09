/* Infantile hypertrophic pyloric stenosis. NEW disease (batch N-85, 9 Dec 2026). Approach: acute-abdomen-child.
   Sources read: Bhutan STG 2024 §12.4.5 (neonates 2–5 weeks; males more; thickened pylorus; non-bilious projectile vomiting after
   feeds; weight loss; hungry after vomiting; constipation; dehydration; small mass upper abdomen midline/right; normal saline
   20 mL/kg bolus if severe dehydration; nasogastric tube; refer). Merck Manual Professional, Hypertrophic pyloric stenosis
   (Aug 2025, updated Sept 2025: 2–5 per 1000 infants; male:female ~5:1, especially firstborn; 3–6 weeks, rarely after 12; forceful
   projectile non-bilious vomiting shortly after feeds; feed avidly; 2–3 cm olive-like mass sometimes palpable right epigastrium;
   visible peristalsis; hypochloraemic hypokalaemic metabolic alkalosis; up to 14% jaundice; ultrasound pyloric thickness ≥ 3 mm
   (normal < 3 mm) plus elongated pylorus; upper GI series string sign if uncertain; first correct fluids and electrolytes;
   longitudinal pyloromyotomy leaving mucosa intact; usually feeding within a day; macrolide (erythromycin) exposure in first weeks
   raises risk; heritability, maternal smoking). */
registerPage({
id: "pyloric-stenosis",
title: "Infantile Hypertrophic Pyloric Stenosis",
subtitle: "In some babies aged 3–6 weeks, the muscle at the stomach outlet thickens and blocks it. The baby vomits forcefully after every feed — milk, not green bile — stays hungry, and becomes dehydrated and loses weight. An ultrasound confirms it. Fluids and salts are corrected first, then a short operation (pyloromyotomy) cures it, and babies usually feed again within a day.",
age: "Infants 2–12 weeks (peak 3–6 weeks)", specs: ["paeds", "surg", "neo"],
keywords: ["pyloric stenosis", "hypertrophic pyloric stenosis", "IHPS", "projectile vomiting infant", "non-bilious vomiting", "pyloric olive", "hypochloraemic alkalosis", "pyloromyotomy", "Ramstedt", "erythromycin infant"],
related: ["acute-abdomen-child", "ge-child", "gerd-adult", "neojaundice-child"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A hungry 3–6-week-old (often a firstborn boy) with projectile, non-green vomiting after every feed has pyloric stenosis until an ultrasound says otherwise (Merck; STG).${r(1)}${r(2)} It is not a surgical emergency — it is a fluid and electrolyte emergency first.</p>
<div class="glance">
<div><h4>Who</h4><p>2–5 per 1,000; boys 5:1 (Merck).</p></div>
<div><h4>Vomit</h4><p>Projectile, not green, after feeds (STG).</p></div>
<div><h4>Sign</h4><p>Olive mass; visible peristalsis (Merck).</p></div>
<div><h4>Blood</h4><p>Low chloride, low potassium, alkalosis (Merck).</p></div>
<div><h4>Scan</h4><p>Pyloric muscle ≥ 3 mm (Merck).</p></div>
<div><h4>Cure</h4><p>Pyloromyotomy after fluids corrected (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §12.4.5: if severely dehydrated give normal saline 20 mL/kg bolus, pass a nasogastric tube and refer to a higher centre. Surgery is done at the national and regional referral hospitals. Send electrolytes if available; the baby must not go to theatre until chloride, potassium and bicarbonate are corrected (Merck). Avoid erythromycin in the first weeks of life where alternatives exist (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Incidence", "2–5 per 1,000 infants (Merck)"],
["Sex", "Males ~5:1, especially firstborn (Merck)"],
["Age", "3–6 weeks; rarely after 12 (Merck); 2–5 weeks (STG)"],
["Risks", "Family history, maternal smoking, early macrolides (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pyloric stenosis", [F.s("Pyloric muscle thickens"), F.a, F.e("Gastric outlet obstructed"), F.a, F.e("Vomiting of acid (HCl)"), F.a, F.e("Low Cl, low K, metabolic alkalosis, dehydration")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "STG", "Merck", "This guide"], [
["Fluids", "NS 20 mL/kg bolus if severe dehydration", "Correct fluids and electrolytes first (no regimen)", "STG bolus; then specialist correction"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Vomiting", "Projectile, non-bilious, soon after feeds (Merck; STG)"],
["Hunger", "Feeds vigorously after vomiting (STG)"],
["Weight", "Loss, poor gain (STG)"],
["Mass", "2–3 cm olive, right epigastrium (Merck)"],
["Other", "Visible peristalsis; constipation; jaundice up to 14% (Merck; STG)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gastro-oesophageal reflux", "Effortless posseting, thriving"],
["Malrotation/volvulus", "<b>Green (bilious)</b> vomiting — surgical emergency"],
["Gastroenteritis", "Diarrhoea, fever"],
["Sepsis, UTI, raised ICP, CAH", "Unwell, other signs"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Ultrasound", "Muscle ≥ 3 mm and elongated pylorus"],
["Electrolytes, blood gas", "Hypochloraemic hypokalaemic alkalosis"],
["Upper GI contrast", "If ultrasound uncertain — string sign"],
["Bilirubin", "Jaundice in some"]])}
` },

{ id: "staging", title: "Pyloric stenosis readiness check", html: `
<p>Enter weight and tick findings; the tool gives the STG bolus and the next steps. The sources read give no electrolyte target values — surgical readiness is the receiving team's decision.</p>
<div class="calc" data-calc="pylorus"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Stop feeds; nasogastric tube (STG).${r(2)}</li>
<li>Severe dehydration: normal saline 20 mL/kg bolus (STG).</li>
<li>Correct fluid, chloride and potassium before surgery (Merck).${r(1)}</li>
<li><b>Pyloromyotomy</b> — longitudinal split of muscle, mucosa intact; some centres endoscopic (Merck).</li>
<li>Feeds usually tolerated within a day after surgery (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Normal saline", "20 mL/kg bolus if severely dehydrated (STG)", "1 source"],
["Potassium in maintenance fluid", "Correct hypokalaemia (Merck)", "Specialist regimen"],
[dr("paracetamol"), "Post-operative pain", "Weight-based"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Infants given erythromycin early", "Higher risk (Merck)"],
["Jaundiced infant", "Up to 14% have jaundice (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["4-week-old boy, projectile vomiting, sunken fontanelle", "NS 20 mL/kg, NGT, refer (STG)"],
["Baby vomiting green", "Not pyloric — malrotation until proven otherwise"],
["Electrolytes still abnormal on day of planned surgery", "Delay surgery; correct first (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Dehydration, alkalosis", "Merck; STG"],
["Weight loss", "STG"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Weight check after discharge; most need no long-term follow-up (Merck: pyloromyotomy safe and effective).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Pyloric stenosis on ultrasound", src: "images/pyloric-stenosis-us.jpg", mod: "Abdominal ultrasound", ctx: "6-week-old infant", loc: "Pylorus", find: "A thick, elongated pyloric muscle channel next to a fluid-filled stomach after a feed", interp: "Muscle thickness ≥ 3 mm with an elongated pylorus confirms the diagnosis (Merck)", by: "Dr Laughlin Dawes", page: "https://commons.wikimedia.org/wiki/File:PyloricStenosisUS.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant 2–12 weeks, projectile vomiting", [F.d("Bilious?"), F.a, F.b([["Yes", F.e("Malrotation — emergency")], ["No", F.e("Ultrasound pylorus")]]), F.a, F.e("Fluids, NGT, correct electrolytes"), F.a, F.ok("Pyloromyotomy")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it reflux and changing formula", "Delay, dehydration", "Projectile + hungry = scan"],
["Rushing to theatre", "Uncorrected electrolytes", "Correct first (Merck)"],
["Missing bilious vomiting", "Volvulus", "Ask colour"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical acid–base?", "Hypochloraemic hypokalaemic metabolic alkalosis (Merck).")}
${qa("Intern/MO", "STG bolus for severe dehydration?", "Normal saline 20 mL/kg (STG).")}
${qa("Specialist", "Ultrasound criterion?", "Pyloric muscle ≥ 3 mm with elongated pylorus (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hypertrophic pyloric stenosis. Aug 2025, updated Sept 2025. <a href="https://www.merckmanuals.com/professional/pediatrics/gastrointestinal-disorders-in-neonates-and-infants/hypertrophic-pyloric-stenosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §12.4.5 Hypertrophic pyloric stenosis.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read directly</span>", "§12.4.5"],
["Merck", "<span class='pass'>Read directly</span>", "2025"],
["Fluid bolus", "<span class='unv'>1 source</span>", "STG"],
["Calculator", "<span class='pass'>Tested</span>", "pylorus"]], "qc")}` }
]
});
