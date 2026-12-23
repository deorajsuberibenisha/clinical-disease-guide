/* Superior mesenteric artery (SMA) syndrome — NEW (batch N-273, 22 Dec 2026). Related: eating-disorders, gastric-outlet-obstruction, nausea-vomiting-adult, weightloss-adult, scoliosis, refeeding-syndrome, enteral-tube-feeding, parenteral-nutrition, nutcracker-syndrome, bariatric-surgery-aftercare. Sources: no search run for this topic this batch — content recalled from Merrett ND, et al. SMA syndrome: diagnosis and treatment strategies (J Gastrointest Surg 2009), Welsch T, et al. Recalling SMA syndrome (Dig Surg 2007), Unal B, et al. CT angiography criteria (Diagn Interv Radiol 2005), marked. Calculator: smacalc. */
registerPage({
id: "sma-syndrome",
title: "Superior mesenteric artery (SMA) syndrome",
subtitle: "Compression of the third part of the duodenum between the superior mesenteric artery and the aorta. It is caused by loss of the mesenteric fat pad that normally keeps the angle open, after rapid weight loss. Normal aortomesenteric angle 25–60° and distance 10–28 mm; in SMA syndrome the angle is usually under 22–25° and the distance under 8–10 mm. Causes: rapid or severe weight loss (anorexia nervosa, cancer, malabsorption, bariatric surgery, burns, trauma, critical illness, HIV); spinal surgery or casts for scoliosis (body casts); prolonged bed rest; anatomical variants (high ligament of Treitz). Features: post-prandial epigastric pain, early satiety, nausea and bilious vomiting (often large-volume), bloating, weight loss (a vicious cycle: weight loss causes SMA syndrome, which causes more weight loss). Symptoms may ease when lying prone, in the left lateral or knee-chest position. Complications: dehydration, hypokalaemic metabolic alkalosis, malnutrition, aspiration, gastric dilatation or perforation. Investigations: CT angiography or CT with oral contrast (dilated stomach and proximal duodenum with abrupt cut-off at D3; measures angle and distance); barium meal (\"cut-off\" sign with to-and-fro peristalsis); endoscopy to exclude other obstruction; bloods for electrolytes and nutrition. Management: Conservative first-line (effective in most, especially acute cases): nasogastric decompression, correct fluids and electrolytes, nutritional rehabilitation to restore the fat pad. Nasojejunal feeding beyond the obstruction is preferred; parenteral nutrition if this is not possible. Watch for refeeding syndrome; Positioning after meals (left lateral, prone, knee-chest); small frequent meals; Treat the underlying cause (eating disorder treatment, cancer care); Surgery if conservative treatment fails (usually after 4–6 weeks): laparoscopic duodenojejunostomy (most successful), or Strong's procedure (division of the ligament of Treitz) and gastrojejunostomy (less effective);",
age: "Adolescents and young adults (any age with weight loss)", specs: ["gi","surg","paeds"],
keywords: ["superior mesenteric artery syndrome","Wilkie syndrome","aortomesenteric angle","duodenal compression third part","bilious vomiting weight loss","SMA syndrome anorexia nervosa","SMA syndrome scoliosis surgery cast","nasojejunal feeding duodenal obstruction","duodenojejunostomy","refeeding syndrome","post prandial vomiting relieved prone position","cast syndrome"],
related: ["eating-disorders","gastric-outlet-obstruction","nausea-vomiting-adult","weightloss-adult","scoliosis","refeeding-syndrome","enteral-tube-feeding","parenteral-nutrition","nutcracker-syndrome","bariatric-surgery-aftercare"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Post-prandial pain, early satiety and bilious vomiting after rapid weight loss (anorexia, cancer, bariatric surgery, scoliosis surgery/cast) suggest SMA syndrome: CT shows a dilated stomach/duodenum with cut-off at D3 and a narrow aortomesenteric angle (&lt; 22–25°) and distance (&lt; 8–10 mm); treat with decompression, electrolytes and nasojejunal nutrition (watch refeeding); duodenojejunostomy if conservative fails.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Weight loss.</p></div>
<div><h4>Vomit</h4><p>Bilious.</p></div>
<div><h4>CT</h4><p>Angle &lt; 25°.</p></div>
<div><h4>First</h4><p>NJ feeding.</p></div>
<div><h4>Watch</h4><p>Refeeding.</p></div>
<div><h4>Fails</h4><p>Duodenojejunostomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Consider SMA syndrome in thin patients in Bhutan with recurrent vomiting after TB-related or cancer-related weight loss; CT is available at JDWNRH and regional hospitals; nasojejunal feeding with dietitian support is usually effective ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, often delayed diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of mesenteric fat → narrowed aortomesenteric angle → D3 compression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Radiological cut-offs; timing of surgery.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, vomiting, early satiety, weight loss; positional relief.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Gastroparesis, peptic stricture, malignancy, malrotation, pancreatitis, eating disorder alone.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT angiography; barium meal; OGD; electrolytes.</li></ul>
` },

{ id: "staging", title: "SMA syndrome helper", html: `
<p>Enter CT measurements and features: the tool interprets.</p>
<div class="calc" data-calc="smacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Decompress, nourish, position; surgery if fails.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Electrolyte replacement; ${dr("thiamine")} before refeeding; ${dr("metoclopramide")} is of limited use (mechanical obstruction).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After scoliosis surgery: early recognition; NG decompression.</li><li>Anorexia nervosa: specialist eating disorder care, refeeding protocol.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teen 1 week after scoliosis fusion vomiting bile", "NG, CT, electrolytes, NJ feeding"],["Anorexia, vomiting with meals", "CT; NJ feeding with refeeding precautions"],["No response after 6 weeks", "Laparoscopic duodenojejunostomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration, alkalosis, aspiration, gastric perforation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weight gain monitoring; recurrence if weight lost again.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilious vomiting after weight loss", [F.s("CT: D3 cut-off, angle/distance"), F.a, F.d("SMA syndrome?"), F.b([["Yes", F.e("NG + NJ feeding, electrolytes; surgery if fails")], ["No", F.e("Other obstruction work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled as eating disorder only", "Missed obstruction", "Image bilious vomiting"],["Rapid refeeding", "Refeeding syndrome", "Protocol, thiamine, phosphate"],["Early surgery", "Unnecessary", "Conservative trial first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Part of duodenum compressed?", "Third part (D3).")}
${qa("Intern/MO", "Typical CT angle?", "&lt; 22–25°.")}
${qa("Specialist", "Best surgical option?", "Duodenojejunostomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merrett ND, et al. SMA syndrome: diagnosis and treatment strategies (2009) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/18712443/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Welsch T, et al. Recalling superior mesenteric artery syndrome (2007) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/17519528/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Unal B, et al. SMA syndrome: CT and ultrasonography findings (2005) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/15957131/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, CT criteria, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "smacalc"]], "qc")}
` }
]
});
