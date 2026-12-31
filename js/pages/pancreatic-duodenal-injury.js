/* Pancreatic and duodenal injury — NEW (batch N-380, 22 Dec 2026). Related: abdominal-trauma, splenic-injury, liver-injury, hollow-viscus-injury, trauma-adult, trauma-child, pancreatitis-adult, pancreatic-fluid-collections, enterocutaneous-fistula, parenteral-nutrition. Sources (search summaries): Duodeno-pancreatic and extrahepatic biliary tree trauma: WSES-AAST guidelines (Coccolini et al., WJES 2019;14:56; PubMed 31867050, PMC6907251 — NOM for duodenal haematoma and minor pancreatic injury, distal pancreatectomy for distal duct injury, pancreatoduodenectomy for destructive injuries). Mechanisms, delayed signs, enzymes, repeat CT/MRCP, haematoma obstruction, complications, octreotide recalled, marked. Calculator: pdicalc. */
registerPage({
id: "pancreatic-duodenal-injury",
title: "Pancreatic and duodenal injury",
subtitle: "WSES-AAST 2019 duodeno-pancreatic and extrahepatic biliary trauma guideline (via search summary): management depends on haemodynamic status, presentation and grade; non-operative management for stable patients with duodenal wall haematoma (AAST I–II) without other operative injuries; minor pancreatic injuries (WSES class I) managed non-operatively; for AAST grade III (duct-involving) injuries location guides treatment — distal injuries need operation, preferably distal pancreatectomy ± splenectomy; pancreatoduodenectomy for destructive injuries of the duodenopancreatic complex; endoscopic and percutaneous options have expanded non-operative care; severe injuries generally still need immediate surgery. Recalled: retroperitoneal — signs often delayed and subtle; mechanism handlebar injury (children), steering wheel, seat belt; amylase/lipase rise may be delayed and is non-specific; CT may miss early — repeat CT at 12–24 h, MRCP or ERCP to assess main duct; duodenal haematoma causes gastric outlet obstruction (NG decompression, PN, resolves in 2–3 weeks); duodenal perforation — retroperitoneal air on CT, primary repair; complications — pancreatic fistula, pseudocyst, abscess, pancreatitis; octreotide to reduce fistula output (variable evidence);",
age: "Children and adults", specs: ["surg","emerg","paeds"],
keywords: ["pancreatic injury","pancreatic trauma","duodenal injury","duodenal haematoma","handlebar injury","pancreatic duct injury","retroperitoneal injury","traumatic pancreatitis","post-traumatic pseudocyst","duodenal perforation trauma"],
related: ["abdominal-trauma","splenic-injury","liver-injury","hollow-viscus-injury","trauma-adult","trauma-child","pancreatitis-adult","pancreatic-fluid-collections","enterocutaneous-fistula","parenteral-nutrition"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Injuries to the pancreas and duodenum hide behind the abdomen — after a bicycle handlebar, steering wheel or seat-belt blow, pain and tenderness may be mild at first and blood tests normal; use contrast CT (repeated after 12–24 hours if suspicion persists) and MRCP/ERCP to check the pancreatic duct; stable patients with duodenal wall haematoma or minor pancreatic bruising are managed without surgery, distal duct transection needs distal pancreatectomy, and unstable or destructive injuries need surgery.${r(1,2)}</p>
<div class="glance">
<div><h4>Mechanism</h4><p>Handlebar, belt.</p></div>
<div><h4>Signs</h4><p>Subtle, delayed.</p></div>
<div><h4>Image</h4><p>CT, repeat.</p></div>
<div><h4>Duct</h4><p>MRCP/ERCP.</p></div>
<div><h4>Minor</h4><p>Non-operative.</p></div>
<div><h4>Distal duct</h4><p>Distal pancreatectomy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, handlebar injuries in children and road-traffic crashes are typical; admit children with an epigastric handlebar mark for observation, repeat amylase and examination, and refer for CT and surgical review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pancreatic injury occurs in under 5% of abdominal trauma but carries high morbidity, largely from missed duct injury (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Compression against the spine injures the pancreatic neck and duodenum; duct disruption leaks enzymes, causing pancreatitis, fistula or pseudocyst.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of endoscopic stenting for proximal duct injuries.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Epigastric pain, back pain, vomiting; handlebar/seat-belt bruise.</li><li>Later: ileus, fever, peritonitis, gastric outlet obstruction (haematoma).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hollow viscus injury, liver/spleen injury, traumatic pancreatitis, spinal fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Amylase/lipase (serial; may be normal early).</li><li>Contrast CT; repeat at 12–24 h if worsening.</li><li>MRCP or ERCP for duct integrity; upper GI contrast for duodenal leak.</li></ul>
` },

{ id: "staging", title: "Injury tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="pdicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ATLS resuscitation; laparotomy if unstable or peritonitis.${r(1,2)}</li><li>Duodenal haematoma: NG decompression, nutrition, expect resolution in 2–3 weeks.</li><li>Pancreatic contusion without duct injury: drain/NOM.</li><li>Distal duct transection: distal pancreatectomy ± splenectomy.</li><li>Duodenal perforation: primary repair ± pyloric exclusion; pancreatoduodenectomy for destructive injuries.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("octreotide")} for fistula (variable benefit); ${dr("morphine")}; antibiotics for perforation (${dr("piptazo")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: more NOM; handlebar mark is a red flag.</li><li>Non-accidental injury: duodenal haematoma in young child.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child with handlebar bruise, normal first CT", "Observe, repeat amylase/CT"],["Vomiting 3 days after injury, duodenal haematoma", "NG, PN, wait"],["Duct transection at body/tail", "Distal pancreatectomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fistula, pseudocyst, abscess, pancreatitis, duodenal leak, sepsis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging for pseudocyst; endocrine/exocrine function after resection.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected pancreatic/duodenal injury", [F.s("CT, enzymes"), F.a, F.d("Unstable or duct/perforation?"), F.b([["Yes", F.e("Surgery")], ["No", F.e("NOM, repeat imaging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by normal amylase", "Missed injury", "Serial tests, repeat CT"],["Not assessing duct", "Fistula, pseudocyst", "MRCP/ERCP"],["Missing NAI in toddler duodenal haematoma", "Repeat abuse", "Safeguarding"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic paediatric mechanism?", "Handlebar injury.")}
${qa("Intern/MO", "Duodenal haematoma treatment?", "NG decompression and nutrition.")}
${qa("Specialist", "Distal duct transection?", "Distal pancreatectomy ± splenectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WSES-AAST duodeno-pancreatic trauma guidelines (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31867050/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Full text (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6907251/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NOM, distal pancreatectomy, Whipple", "<span class='warn'>Search summary</span>", "WSES-AAST"],["Signs, imaging timing, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pdicalc"]], "qc")}
` }
]
});
