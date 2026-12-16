/* Caustic (corrosive) ingestion — NEW (batch N-126, 16 Dec 2026).
   Related: poisoning-adult, poisoning-child, ent-foreignbody, oesophageal-cancer-adult, self-harm-adult, achalasia-dysphagia.
   Sources read: Merck Manual Professional, Caustic ingestion (Apr 2025 — strong acids/alkalis burn upper GI tract, perforation; alkalis cause
   liquefaction necrosis, damage continues until diluted; airway burns → cough, tachypnoea, stridor; no gastric emptying, lavage or charcoal;
   no neutralisation (exothermic); dilution with water/milk only if no nausea, drooling, stridor or perforation; endoscopy even without oral
   burns; CT chest/abdomen for suspected perforation (CXR insensitive); perforation — antibiotics and surgery; IV corticosteroids and prophylactic
   antibiotics not recommended). Marked: endoscopy timing, button battery advice, PPI, stricture follow-up (expert). No image used. */
registerPage({
id: "caustic-ingestion",
title: "Caustic (acid or alkali) ingestion",
subtitle: "Drain cleaners, toilet acids and battery fluids burn the mouth, oesophagus and stomach, sometimes without visible mouth burns. Never make the patient vomit or try to neutralise the chemical. Protect the airway, look for perforation, and arrange endoscopy to grade the damage.",
age: "All ages", specs: ["emerg", "gi", "surg"],
keywords: ["caustic ingestion", "corrosive poisoning", "acid ingestion", "alkali ingestion", "drain cleaner", "toilet cleaner poisoning", "oesophageal stricture", "bleach ingestion"],
related: ["poisoning-adult", "poisoning-child", "ent-foreignbody", "oesophageal-cancer-adult", "suicide-self-harm", "achalasia-dysphagia"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>No</b> vomiting, lavage, charcoal or neutralisation (Merck).${r(1)} Dilute with water/milk only if no drooling, nausea, stridor or perforation signs; endoscopy even without mouth burns; CT for perforation; steroids and prophylactic antibiotics not recommended (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Never</h4><p>Vomit/neutralise.</p></div>
<div><h4>Airway</h4><p>Stridor?</p></div>
<div><h4>Perforation</h4><p>CT.</p></div>
<div><h4>Grade</h4><p>Endoscopy.</p></div>
<div><h4>Steroids</h4><p>No.</p></div>
<div><h4>Later</h4><p>Strictures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Acids used for cleaning and batteries are sold in towns; deliberate ingestion occurs in self-harm ${LB.loc()}. Endoscopy is available at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Agents", html: `${tbl(["Type", "Injury"], [["Alkali", "Liquefaction necrosis, deep (Merck)"],["Acid", "Coagulation necrosis, stomach " + LB.exp()],["Household bleach", "Usually mild " + LB.exp()]])}` },

{ id: "patho", title: "Mechanism (Merck)", html: `<p>Alkali damage continues until diluted; neutralising releases heat ${r(1)}.</p>` },

{ id: "conflicts", title: "Steroids", html: `<p>Earlier use to prevent strictures; Merck now says not recommended ${r(1)}.</p>` },

{ id: "presentation", title: "Presentation", html: `<ul><li>Mouth pain, drooling, dysphagia, vomiting, stridor, chest/abdominal pain (Merck).</li></ul>` },

{ id: "ddx", title: "Red flags", html: `${tbl(["Sign", "Meaning"], [["Stridor", "Airway burn"],["Peritonism, chest pain, surgical emphysema", "Perforation"],["Haematemesis", "Severe burn"]])}` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Note"], [["Endoscopy", "Grade (Merck)"],["CT chest/abdomen", "Perforation (Merck)"],["Blood gas, lactate", "Severity " + LB.exp()]])}` },

{ id: "staging", title: "Caustic ingestion tool", html: `
<p>Choose agent and tick signs: the tool gives safe first steps and work-up (Merck).</p>
<div class="calc" data-calc="caustictri"></div>
` },

{ id: "manage", title: "Management", html: `<ul><li>Airway; nil by mouth if symptomatic; IV fluids, analgesia; ${dr("omeprazole")} ${LB.exp()}.</li><li>Perforation: antibiotics and surgery (Merck).</li></ul>` },

{ id: "drugs", title: "Drugs", html: `${tbl(["Drug", "Note"], [[dr("omeprazole"), LB.exp()],[dr("morphine"), "Pain"],["Activated charcoal", "Contraindicated (Merck)"]])}` },

{ id: "populations", title: "Children", html: `<p>Usually accidental, small; button batteries are a separate emergency ${LB.exp()}.</p>` },

{ id: "scenarios", title: "Hard situations", html: `${tbl(["Situation", "Approach"], [["Adult drank toilet acid, drooling", "Nil by mouth, endoscopy"],["Child sipped bleach, well", "Observe"]])}` },

{ id: "complications", title: "Complications", html: `<p>Perforation, mediastinitis, strictures, later oesophageal cancer ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Dysphagia review at 2–3 weeks; dilatation for strictures ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `${F.chart("Caustic ingestion", [F.s("Airway? Perforation?"), F.a, F.e("No emesis/charcoal/neutralising"), F.a, F.e("Endoscopy")])}` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving acid to neutralise alkali", "Heat burn", "Never"],["No endoscopy because mouth normal", "Missed burn", "Endoscopy"]])}` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why no charcoal?", "Does not adsorb caustics; obscures endoscopy (Merck).")}
${qa("Intern/MO", "Imaging for perforation?", "CT chest and abdomen (Merck).")}
${qa("Specialist", "Steroids?", "Not recommended (Merck).")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Merck Manual Professional Version. Caustic ingestion. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/caustic-ingestion" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck", "<span class='pass'>Read directly</span>", "Core"],["Timing, PPI", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "caustictri"]], "qc")}` }
]
});
