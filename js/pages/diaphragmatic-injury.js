/* Traumatic diaphragmatic injury — NEW (batch N-378, 22 Dec 2026). Related: thoracic-trauma, abdominal-trauma, trauma-adult, haemothorax, pneumothorax-adult, rib-fractures, splenic-injury, hiatus-hernia, rare-abdominal-hernias, chest-xray-interpretation. Sources (search summaries): laparoscopy in penetrating thoracoabdominal trauma (PubMed 14509328); MSCT in left thoracoabdominal stab wounds (PubMed 26105131 — sensitivity 82%, NPV 93%); case reports/reviews (PMC7522051, PMC5585677, PMC10369083 — missed 30–50%, laparoscopic repair, repair all penetrating, mesh for large defects). Blunt vs penetrating features, imaging signs, chest drain caution, delayed hernia recalled, marked. Calculator: diacalc. */
registerPage({
id: "diaphragmatic-injury",
title: "Traumatic diaphragmatic injury",
subtitle: "Reviews and series (via search summary): physical examination is often unhelpful and 30–50% are missed on initial imaging; multislice CT for left thoracoabdominal stab wounds had sensitivity about 82% and NPV 93%, so diagnostic laparoscopy remains the gold standard; diaphragm injury found in about 42% of penetrating left thoracoabdominal wounds; laparoscopy allows diagnosis and repair in stable patients; all penetrating diaphragm injuries need repair to prevent chronic hernia; primary suture repair usual, mesh for large defects. Recalled: blunt (high-energy, left side more — liver protects right; large radial tears) or penetrating (small, often left); thoracoabdominal zone — nipple line/scapular tip to costal margin; signs — respiratory distress, bowel sounds in chest, CXR with raised/obscured hemidiaphragm, NG tube coiled in chest, collar sign on CT; avoid blind chest drain insertion if bowel herniation suspected; associated spleen/liver injuries; delayed presentation years later with obstruction/strangulation;",
age: "Adults (trauma)", specs: ["surg","emerg"],
keywords: ["diaphragmatic injury","diaphragm rupture","traumatic diaphragmatic hernia","thoracoabdominal stab wound","collar sign","NG tube in chest","diagnostic laparoscopy trauma","left diaphragm injury","delayed diaphragmatic hernia","ruptured diaphragm"],
related: ["thoracic-trauma","abdominal-trauma","trauma-adult","haemothorax","pneumothorax-adult","rib-fractures","splenic-injury","hiatus-hernia","rare-abdominal-hernias","chest-xray-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tear in the diaphragm after a high-energy crash or a stab wound to the lower chest or upper abdomen is easy to miss — the chest X-ray may show only a raised or blurred left hemidiaphragm, or the nasogastric tube in the chest — and untreated it can lead to bowel herniation and strangulation years later; suspect it in every left lower chest stab wound, use CT and, in stable patients, diagnostic laparoscopy, and repair every penetrating injury.${r(1,2)}</p>
<div class="glance">
<div><h4>Side</h4><p>Mostly left.</p></div>
<div><h4>Missed</h4><p>30–50% initially.</p></div>
<div><h4>Signs</h4><p>NG tube in chest.</p></div>
<div><h4>CT</h4><p>Collar sign.</p></div>
<div><h4>Gold standard</h4><p>Laparoscopy.</p></div>
<div><h4>Repair</h4><p>All penetrating.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, knife injuries and road accidents cause most cases; in a left lower chest stab wound, admit and refer for surgical assessment even if the CXR is normal, and pass an NG tube before any chest drain if bowel in the chest is suspected ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Occurs in about 1–7% of major blunt trauma and 10–15% of penetrating torso trauma (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sudden rise in intra-abdominal pressure tears the diaphragm; negative thoracic pressure draws viscera upwards; small defects enlarge over time.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether high-quality CT can replace laparoscopy in stable penetrating left-sided injuries.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often masked by other injuries.</li><li>Dyspnoea, reduced breath sounds, bowel sounds in chest.</li><li>Late: obstruction, strangulation, respiratory compromise.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Haemothorax, pneumothorax, eventration, phrenic nerve palsy, lung contusion.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR: raised/irregular hemidiaphragm, viscera or NG tube above diaphragm.</li><li>CT: discontinuity, collar sign, dependent viscera sign.</li><li>Diagnostic laparoscopy/thoracoscopy (stable).</li></ul>
` },

{ id: "staging", title: "Diaphragm tool", html: `
<p>Enter details: the tool suggests the work-up.</p>
<div class="calc" data-calc="diacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ATLS; NG tube to decompress stomach.${r(1,2)}</li><li>Unstable: laparotomy, repair.</li><li>Stable penetrating left thoracoabdominal: laparoscopy, repair.</li><li>Primary repair with non-absorbable suture; mesh for large defects.</li><li>Chronic hernia: elective repair (thoracic or abdominal approach).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; antibiotics per associated hollow viscus injury.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rarer, similar principles.</li><li>Pregnancy: herniation may occur in labour.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stab below left nipple, normal CXR", "Laparoscopy"],["Opacity in left chest after crash", "NG tube, CT before chest drain"],["Bowel obstruction years after trauma", "Think diaphragmatic hernia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Herniation, strangulation, respiratory failure, empyema.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review; imaging if symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Thoracoabdominal trauma", [F.s("ATLS, CXR, CT"), F.a, F.d("Stable?"), F.b([["Yes", F.e("Laparoscopy if left penetrating")], ["No", F.e("Laparotomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal CXR reassures", "Missed injury", "Laparoscopy for left stab"],["Blind chest drain", "Bowel injury", "NG tube, CT first"],["Not repairing small tear", "Late hernia", "Repair all penetrating"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which side more common?", "Left.")}
${qa("Intern/MO", "CT sign?", "Collar sign.")}
${qa("Specialist", "Gold standard in stable left stab?", "Diagnostic laparoscopy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Laparoscopy in penetrating thoracoabdominal trauma (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/14509328/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MSCT in left thoracoabdominal stab wounds (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26105131/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT accuracy, laparoscopy, repair", "<span class='warn'>Search summary</span>", "Series, reviews"],["Signs, chest drain caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "diacalc"]], "qc")}
` }
]
});
