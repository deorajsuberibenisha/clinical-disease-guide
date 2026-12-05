/* Gastric outlet obstruction — adults, with infantile hypertrophic pyloric stenosis. NEW page (batch N-19, 4 Dec 2026, scheduled run).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Peptic ulcer disease' (last updated Jan 2025) — complications section: gastric outlet
   obstruction from scarring, spasm or inflammation of an ulcer (pyloric channel ulcers often cause bloating, nausea, vomiting); recurrent large-volume
   vomiting, more at end of day, often ≥6 h after last meal; anorexia, persistent bloating/fullness; weight loss, dehydration, alkalosis; succussion splash
   >6 h after a meal or aspirate >200 mL after overnight fast suggests retention; empty stomach then endoscopy or CT for site, cause, degree; active
   pyloric channel ulcer oedema/spasm → nasogastric suction + acid suppression (IV H2RA or IV PPI); correct dehydration and electrolytes vigorously;
   prokinetics NOT indicated; usually resolves in 2–5 days; scarring → endoscopic balloon dilation; surgery in selected cases; recurrence factors
   H. pylori, NSAIDs, smoking.
   NICE NG12 (read 4 Dec 2026) §1.2.7: suspected cancer pathway referral for stomach cancer with dysphagia, or age ≥55 with weight loss + upper abdominal
   pain/reflux/dyspepsia; §1.2.6 upper abdominal mass consistent with stomach cancer.
   Bhutan STG 2024 §4.1.3 PUD (obstruction listed as complication; H. pylori triple therapy; refer non-responders for endoscopy; surgical complications
   refer early; pre-referral care as for bowel obstruction) and §12.4.5 hypertrophic pyloric stenosis (2–5 weeks, males; non-bilious projectile vomiting,
   hungry after vomiting, poor weight gain, dehydration, epigastric mass; NS 20 mL/kg bolus if severe dehydration, NG tube, refer).
   NEML 2025: omeprazole 20 mg caps and 40 mg injection, ranitidine 150 mg tab and 25 mg/mL inj, famotidine listed. Merck infant pyloric stenosis page not
   found at tried URLs — infant section relies on STG; standard paediatric surgical points marked LB.exp. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "gastric-outlet-obstruction",
title: "Gastric Outlet Obstruction (and Infant Pyloric Stenosis)",
subtitle: "Large vomits of old food, hours after meals, with a succussion splash: drip and suck, correct the alkalosis and potassium, IV acid suppression — then scope to find ulcer scar or cancer",
age: "All ages", specs: ["gi", "surg", "paeds", "neo"],
keywords: ["gastric outlet obstruction", "GOO", "pyloric stenosis", "infantile hypertrophic pyloric stenosis", "projectile vomiting", "succussion splash", "pyloric channel ulcer", "duodenal ulcer stricture", "hypochloraemic alkalosis", "hypokalaemic metabolic alkalosis", "balloon dilation pylorus", "pyloromyotomy", "gastric cancer obstruction", "vomiting undigested food"],
related: ["gerd-adult", "gastric-cancer-adult", "ugib-adult", "acute-abdomen-adult", "acute-abdomen-child", "acidbase-adult", "potassium-adult", "ge-child", "ftt-child", "chronic-pancreatitis-adult", "weightloss-adult", "nutrition-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Gastric outlet obstruction (GOO) is a block at the pylorus or first part of the duodenum. In adults the usual causes are peptic ulcer scarring or oedema and cancer (stomach, pancreas, duodenum). In babies of 2–5 weeks it is hypertrophic pyloric stenosis ${r(1)} ${r(3)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Large vomits of food eaten hours earlier, worse later in the day; fullness, early satiety, weight loss; succussion splash ${r(1)}.</p></div>
<div><h4>Do first</h4><p>NG tube to empty the stomach, IV saline with potassium, IV acid suppression ${r(1)}.</p></div>
<div><h4>Find the cause</h4><p>Endoscopy (or CT) after decompression; biopsy every ulcer or mass ${r(1)} ${r(2)}.</p></div>
<div><h4>Baby</h4><p>Non-bilious projectile vomiting, hungry after vomiting: rehydrate, NG tube, refer for surgery ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG lists obstruction as a PUD complication and asks for early referral for surgical complications ${r(4)}; for an infant with pyloric stenosis: normal saline 20 mL/kg if severely dehydrated, NG tube, refer ${r(3)}. Omeprazole injection and ranitidine injection are on the NEML 2025 ${r(5)}. Endoscopy is available at JDWNRH and regional referral hospitals ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Causes"], [
["Benign (adult)", "Pyloric channel or duodenal ulcer — oedema/spasm (acute) or scarring (chronic) " + r(1) + "; caustic ingestion, chronic pancreatitis, Crohn disease " + LB.exp("NOT IN SOURCE")],
["Malignant (adult)", "Distal gastric cancer, pancreatic head cancer, duodenal/ampullary tumour, lymphoma " + LB.exp("LIST NOT IN SOURCE") + " " + P("gastric-cancer-adult", "Gastric cancer")],
["Infant", "Hypertrophic pyloric stenosis, 2–5 weeks, boys more than girls " + r(3)],
["Other", "Gastric bezoar, gastric volvulus, post-surgical stricture " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Vomiting stomach contents", [F.s("Outlet blocked → stomach dilates, food retained"), F.a, F.s("Vomiting loses H⁺, Cl⁻, water"), F.a, F.s("Hypochloraemic metabolic alkalosis + volume loss"), F.a, F.s("Kidney saves Na⁺ by losing K⁺ and H⁺ (paradoxical aciduria)"), F.a, F.e("Hypokalaemia, AKI, weight loss")])} <p>${r(1)} ${LB.exp("ELECTROLYTE MECHANISM BEYOND 'ALKALOSIS' NOT IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Prokinetics (metoclopramide)", "Not indicated in mechanical GOO " + r(1)],
["Benign stricture", "Balloon dilation first; surgery for selected/failed " + r(1)],
["Malignant GOO", "Endoscopic stent vs surgical gastrojejunostomy — specialist choice " + LB.exp("NOT IN SOURCE")],
["Who to scope urgently", "NICE NG12: dysphagia, or ≥55 y with weight loss + dyspepsia/pain/reflux → cancer pathway " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Recurrent large-volume vomiting, often late in the day or ≥6 h after a meal; undigested food; no bile ${r(1)}.</li>
<li>Early satiety, persistent bloating/fullness, anorexia, weight loss ${r(1)}.</li>
<li>Long ulcer history (pain relieved by food or antacids) — or none (NSAIDs, cancer) ${r(1)} ${r(4)}.</li>
<li>Signs: dehydration, visible gastric peristalsis, succussion splash &gt;6 h after eating, epigastric mass (cancer) ${r(1)} ${r(2)}.</li>
<li>Infant: non-bilious projectile vomiting after feeds, hungry afterwards, poor weight gain, constipation, dehydration, olive-like mass right of midline ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 60-year-old farmer who takes "pain tablets" for knee pain has 3 weeks of vomiting large amounts of rice eaten the previous evening, 6 kg weight loss and a splash on shaking the abdomen. Na 131, K 2.8, Cl 86, HCO₃ 36. → GOO with hypochloraemic hypokalaemic alkalosis: NG tube, 0.9% saline with KCl, IV omeprazole, endoscopy with biopsy (ulcer vs cancer) ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Gastroparesis (diabetes)", "No mechanical block on endoscopy " + LB.exp("NOT IN SOURCE") + " " + P("dm-adult", "Diabetes")],
["Small-bowel obstruction", "Bilious/faeculent vomiting, distension, colic " + P("acute-abdomen-adult", "Acute abdomen")],
["Gastroenteritis / GERD", "Diarrhoea or regurgitation, not retention " + P("gerd-adult", "GERD")],
["Infant: GERD, overfeeding, sepsis, malrotation", "Bilious vomiting = malrotation until proven otherwise " + LB.exp("NOT IN SOURCE") + " " + P("acute-abdomen-child", "Acute abdomen (child)")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Electrolytes, urea/creatinine, bicarbonate (or venous gas), glucose, FBC ${r(1)} ${LB.exp("PANEL")}.</li>
<li>NG aspirate &gt;200 mL after overnight fast = retention ${r(1)}.</li>
<li>After emptying the stomach: upper GI endoscopy with biopsy, or CT to define site, cause and degree ${r(1)}.</li>
<li>Test and treat H. pylori ${r(1)} ${r(4)}.</li>
<li>Infant: electrolytes and gas; ultrasound of pylorus confirms ${LB.exp("ULTRASOUND NOT IN STG")}.</li>
</ul>
` },

{ id: "staging", title: "GOO fluids and electrolyte check", html: `<div class="calc" data-calc="goocheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Adult — first 24 hours ${r(1)}</h3>
<ul>
<li>Nil by mouth; NG tube on free drainage/suction to decompress the stomach.</li>
<li>Correct dehydration and electrolytes vigorously: 0.9% saline with added potassium chloride; monitor urine output and electrolytes ${LB.exp("FLUID TYPE NOT IN SOURCE")} ${P("potassium-adult", "Potassium")}, ${P("acidbase-adult", "Acid–base")}.</li>
<li>IV acid suppression: ${dr("omeprazole")} IV (or IV H2 blocker such as ${dr("famotidine")}).</li>
<li>No prokinetics.</li>
</ul>
<h3>Then ${r(1)}</h3>
<ul>
<li>Ulcer oedema/spasm usually settles in 2–5 days — reintroduce liquids, then food.</li>
<li>Scar stenosis: endoscopic balloon dilation; surgery (e.g. gastrojejunostomy/pyloroplasty) if this fails or cannot be done.</li>
<li>Eradicate H. pylori (STG triple therapy) and stop NSAIDs and smoking ${r(1)} ${r(4)}.</li>
<li>Cancer: surgical/oncology referral; stent or bypass for palliation ${LB.exp("NOT IN SOURCE")}. Nutrition support if prolonged ${P("nutrition-adult", "Nutrition")}.</li>
</ul>
<h3>Infant with pyloric stenosis ${r(3)}</h3>
<ul>
<li>If severely dehydrated: 0.9% saline 20 mL/kg bolus; NG tube; refer to the nearest higher centre.</li>
<li>Correct alkalosis and potassium before surgery; pyloromyotomy is curative ${LB.exp("NOT IN STG")}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("omeprazole"), "IV then oral acid suppression " + r(1), "20 mg caps, 40 mg inj listed " + r(5)],
[dr("famotidine"), "IV/oral H2 blocker alternative " + r(1), "Listed " + r(5)],
["Ranitidine", "H2 blocker (STG/NEML) " + r(5), "Listed " + r(5)],
["Potassium chloride", "Added to IV fluids", LB.exp("CHECK NEML")],
["H. pylori therapy", "Amoxicillin 1 g + omeprazole 20 mg + clarithromycin 500 mg, all BD 14 days " + r(4), "Per STG"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants 2–5 weeks:</b> pyloric stenosis ${r(3)}; also ${P("ftt-child", "Failure to thrive")}.</li>
<li><b>Older adults:</b> cancer is likely — always biopsy ${r(2)} ${P("gastric-cancer-adult", "Gastric cancer")}.</li>
<li><b>Pregnancy:</b> vomiting is usually ${P("hyperemesis-preg", "hyperemesis")}, but think of GOO with ulcer history ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Diabetes:</b> gastroparesis mimics GOO ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["K 2.5, HCO₃ 40, confused", "Monitor ECG; IV potassium in saline at a safe rate; no surgery until corrected " + LB.exp("NOT IN SOURCE")],
["Obstruction persists after 5 days of NG + PPI", "Fixed scar or cancer — endoscopy ± dilation, surgical referral " + r(1)],
["Baby vomiting green", "Not pyloric stenosis — malrotation/volvulus: urgent surgical referral " + LB.exp("NOT IN STG")],
["BHU, no endoscopy", "NG tube, IV saline, omeprazole IV, refer with electrolytes if done " + LB.loc()]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Dehydration, hypokalaemic hypochloraemic alkalosis, AKI, aspiration pneumonia, malnutrition and weight loss ${r(1)}; ulcer perforation or bleeding ${r(4)} ${P("ugib-adult", "Upper GI bleeding")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Confirm H. pylori eradication at 3 months ${r(4)}; repeat endoscopy for gastric ulcer healing ${LB.exp("NOT IN SOURCE")}.</li><li>Without eradication, ulcer recurrence &gt;50% in 3 years; &lt;10% with it ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Vomiting of retained food", [F.s("NG decompression, IV saline + KCl, IV PPI"), F.a, F.d("Endoscopy/CT: cause?"), F.a, F.b([["Active ulcer (oedema)", F.s("Continue PPI, H. pylori therapy; settles 2–5 days")], ["Scar", F.s("Balloon dilation → surgery if fails")], ["Tumour", F.s("Biopsy; stent/bypass/resection")]]), F.a, F.e("Stop NSAIDs, smoking; confirm eradication")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Giving metoclopramide", "Pushes against a fixed block", "No prokinetics in GOO " + r(1)],
["Scoping a full stomach", "Aspiration, poor view", "Empty with NG first " + r(1)],
["Not biopsying a pyloric ulcer", "Missed cancer", "Biopsy; scope again after healing " + LB.exp("NOT IN SOURCE")],
["Rushing a baby to theatre with alkalosis", "Post-op apnoea, instability", "Correct fluids and electrolytes first " + LB.exp("NOT IN STG")]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Acid–base picture of prolonged vomiting from GOO?", "Hypochloraemic, hypokalaemic metabolic alkalosis.")}
${qa("Intern/MO", "Bedside sign of gastric retention?", "Succussion splash more than 6 hours after a meal.")}
${qa("Registrar", "Gastric aspirate volume after overnight fast that suggests retention?", "More than 200 mL.")}
${qa("Specialist", "Treatment of fixed peptic scar stenosis?", "Endoscopic balloon dilation; surgery if it fails.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Peptic ulcer disease — complications: gastric outlet obstruction. Last updated Jan 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/gastritis-and-peptic-ulcer-disease/peptic-ulcer-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE NG12. Suspected cancer: recognition and referral, §1.2 upper GI cancers (2015, amended 2025). <a href="https://www.nice.org.uk/guidance/ng12" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §12.4.5 Hypertrophic pyloric stenosis.</li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §4.1.3 Peptic ulcer disease.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck PUD complications", "<span class='pass'>Read</span>", "Jan 2025"], ["NICE NG12 §1.2", "<span class='pass'>Read</span>", "Referral"], ["Bhutan STG §4.1.3, §12.4.5", "<span class='pass'>Read</span>", "Infant bolus 20 mL/kg"], ["Infant second source", "<span class='unv'>Not read</span>", "Merck page not found"], ["Fluid/KCl regimens", "<span class='unv'>Not in source</span>", "Marked"]], "qc")}` }
]
});
})();
