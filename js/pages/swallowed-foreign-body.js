/* Swallowed foreign bodies (coins, batteries, magnets, sharp objects, food bolus) — NEW (batch N-133, 16 Dec 2026). Related: ent-foreignbody, fish-bone-throat, caustic-ingestion, poisoning-child, eosinophilic-oesophagitis, bowel-obstruction-adult. Sources read: Merck Manual Professional, Oesophageal foreign bodies (Apr 2025 — oesophagus commonest site; food impaction commonest; children swallow coins and batteries; disk batteries cause burns, perforation, fistula; complete obstruction → pressure necrosis if > 24 h; drooling, dysphagia; stridor/wheeze suggest airway; emergent endoscopy for sharp objects, batteries, complete obstruction; observe up to 24 h otherwise; glucagon not effective) and Gastric and intestinal foreign bodies (> 80% pass; > 6 cm or > 2.5 cm rarely pass stomach; remove sharp objects, symptomatic or > 48 h batteries, magnets within reach, objects > 3–4 weeks; multiple magnets dangerous; X-rays every 48–72 h then weekly; drug packets — no endoscopic removal). Marked: honey advice, Bhutan context (expert/local). No image used. */
registerPage({
id: "swallowed-foreign-body",
title: "Swallowed objects (coins, batteries, magnets)",
subtitle: "Toddlers swallow coins, batteries and magnets; adults get meat stuck. Most objects that reach the stomach pass by themselves. The emergencies are button batteries in the oesophagus, sharp objects, several magnets, and complete blockage with drooling.",
age: "All ages (mostly children)", specs: ["paeds","gi","emerg"],
keywords: ["swallowed foreign body","coin ingestion","button battery","magnet ingestion","food bolus","oesophageal foreign body","ingested object"],
related: ["ent-foreignbody","fish-bone-throat","caustic-ingestion","poisoning-child","eosinophilic-oesophagitis","bowel-obstruction-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Emergent endoscopy</b> for button batteries and sharp objects in the oesophagus and for complete obstruction (Merck).${r(1)} &gt; 80% of objects reaching the stomach pass; remove large (&gt; 2.5 cm, &gt; 6 cm), sharp, magnet or retained objects; <b>multiple magnets are dangerous</b> (Merck).${r(1)}</p>
<div class="glance">
<div><h4>X-ray</h4><p>Locate.</p></div>
<div><h4>Battery</h4><p>Emergency.</p></div>
<div><h4>Sharp</h4><p>Remove.</p></div>
<div><h4>Magnets ×2</h4><p>Danger.</p></div>
<div><h4>Coin in stomach</h4><p>Wait.</p></div>
<div><h4>Drooling</h4><p>Endoscopy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Endoscopic removal in children is available at JDWNRH and some regional hospitals ${LB.loc()}. Small batteries from toys and remote controls are increasingly common in homes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Objects", html: `
${tbl(["Object", "Risk"], [["Coins", "Usually pass"],["Button battery", "Burns within hours"],["Magnets (multiple)", "Fistula, perforation"],["Sharp", "Perforation"],["Food bolus", "Obstruction"]])}
` },

{ id: "patho", title: "Narrowings (Merck)", html: `
<p>Objects lodge at sphincters, strictures, rings, eosinophilic oesophagitis.</p>
` },

{ id: "conflicts", title: "Glucagon", html: `
<p>Not reliably effective for food bolus (Merck).</p>
` },

{ id: "presentation", title: "Presentation (Merck)", html: `
<ul><li>Dysphagia, drooling, retrosternal pain, gagging; often none in children.</li></ul>
` },

{ id: "ddx", title: "Airway vs oesophagus", html: `
<p>Stridor or wheeze suggest airway foreign body (Merck) — see ent-foreignbody.</p>
` },

{ id: "invest", title: "Imaging (Merck)", html: `
<p>X-ray neck to abdomen; metal detector; CT if negative; erect film for perforation.</p>
` },

{ id: "staging", title: "Swallowed object tool", html: `
<p>Choose object and location: the tool gives urgency (Merck).</p>
<div class="calc" data-calc="gifbody"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Emergent endoscopy: batteries, sharp, complete obstruction.</li><li>Observe blunt objects up to 24 h in oesophagus; remove if not passed.</li><li>Stomach: wait, X-ray 48–72 h then weekly.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>None routinely; honey before battery removal in children &gt; 1 year ${LB.exp()}.</p>
` },

{ id: "populations", title: "Adults", html: `
<p>Food bolus — look for underlying stricture or eosinophilic oesophagitis (Merck).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Toddler swallowed coin, X-ray stomach, well", "Wait, check stools"],
["Battery in oesophagus", "Immediate endoscopy"],
["Two magnets in bowel", "Surgical review"]])}
` },

{ id: "complications", title: "Complications (Merck)", html: `
<p>Perforation, fistula, obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat X-ray if not seen in stool ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swallowed object", [F.s("X-ray"), F.a, F.d("Battery/sharp/magnets/obstruction?"), F.a, F.b([["Yes", F.e("Endoscopy now")], ["No", F.e("Observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Assuming battery is a coin", "Burns", "Look for halo"],
["Waiting with two magnets", "Perforation", "Remove"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Oesophagus (Merck).")}
${qa("Intern/MO", "Emergency objects?", "Batteries, sharp, complete obstruction (Merck).")}
${qa("Specialist", "Size that rarely passes stomach?", "> 2.5 cm wide or > 6 cm long (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Esophageal foreign bodies; Gastric and intestinal foreign bodies. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/bezoars-and-foreign-bodies/esophageal-foreign-bodies" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Honey", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "gifbody"]], "qc")}
` }
]
});
