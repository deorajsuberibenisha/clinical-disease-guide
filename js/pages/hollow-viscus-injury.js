/* Blunt hollow viscus (bowel and mesentery) injury — NEW (batch N-380, 22 Dec 2026). Related: abdominal-trauma, pancreatic-duodenal-injury, splenic-injury, liver-injury, trauma-adult, trauma-child, perforated-peptic-ulcer, acute-abdomen-adult, abdominal-compartment-syndrome, spinal-injury-adult. Sources (search summaries): JAMA Surgery 2022 multicentre seat-belt sign cohort (negative CT definition, free fluid predictor, discharge safety); Banz et al. review (PMC2805600 — free fluid without solid organ injury); CHOC hollow viscus injury and blunt abdominal trauma guidelines (missed injuries, admission/serial exam); seat-belt sign case report (PMC4628356). Incidence, Chance fracture, CT signs, serial exam, mesenteric ischaemia recalled, marked. Calculator: hvicalc. */
registerPage({
id: "hollow-viscus-injury",
title: "Blunt hollow viscus (bowel and mesentery) injury",
subtitle: "Studies and guidelines (via search summary): multicentre JAMA Surgery 2022 cohort (754 patients with abdominal seat-belt sign) — no patient with a completely negative high-quality CT (no free fluid, solid organ injury, bowel wall abnormality or abdominal wall contusion) needed surgery for hollow viscus injury; free fluid was the strongest predictor (OR about 43); in unstable patients free fluid without solid organ injury usually mandates surgery, in stable patients debated; delayed diagnosis increases morbidity and bowel injuries are often missed; older paediatric guideline recommends admission and serial examination for seat-belt sign. Recalled: about 1% of blunt trauma; seat-belt sign, Chance fracture (lumbar flexion-distraction) association; CT signs — unexplained free fluid, bowel wall thickening/enhancement, mesenteric stranding/haematoma, extraluminal air, contrast extravasation; serial abdominal examination; laparotomy/laparoscopy for peritonitis, free air or worsening; mesenteric tear can cause delayed bowel ischaemia; antibiotics for perforation;",
age: "Children and adults", specs: ["surg","emerg"],
keywords: ["hollow viscus injury","bowel injury trauma","mesenteric injury","seat belt sign","small bowel perforation trauma","free fluid no solid organ injury","Chance fracture bowel","delayed bowel injury","traumatic bowel perforation","blunt abdominal trauma bowel"],
related: ["abdominal-trauma","pancreatic-duodenal-injury","splenic-injury","liver-injury","trauma-adult","trauma-child","perforated-peptic-ulcer","acute-abdomen-adult","abdominal-compartment-syndrome","spinal-injury-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bowel and mesenteric injuries after blunt trauma — classically with a seat-belt bruise across the abdomen and sometimes a lumbar Chance fracture — are easily missed because early signs and even CT can be subtle; unexplained free fluid on CT without a solid-organ injury, bowel wall thickening, mesenteric stranding or free air should raise alarm; admit for serial examination, operate for peritonitis, free air or deterioration, and remember a completely normal high-quality CT is reassuring.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Seat-belt sign.</p></div>
<div><h4>CT</h4><p>Unexplained fluid.</p></div>
<div><h4>Plus</h4><p>Wall, mesentery, air.</p></div>
<div><h4>Watch</h4><p>Serial exam.</p></div>
<div><h4>Operate</h4><p>Peritonitis, free air.</p></div>
<div><h4>Spine</h4><p>Chance fracture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where CT may be distant, admit patients with seat-belt or handlebar bruising for 24 hours of serial examination by the same clinician, and refer if pain, tenderness, fever or tachycardia increase ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Delay beyond 24 hours increases complications and mortality (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Crush against spine, shearing at fixed points (ligament of Treitz, ileocaecal), and burst from closed-loop pressure cause perforation or mesenteric tears.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Discharge vs observation with seat-belt sign and negative CT.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abdominal pain, tenderness, seat-belt bruise.</li><li>Developing peritonitis, fever, ileus, tachycardia over hours.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Solid organ injury, pancreatic/duodenal injury, abdominal wall haematoma, retroperitoneal haematoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT; repeat if worsening.</li><li>Serial lactate, WCC; spine imaging (Chance fracture).</li><li>Diagnostic laparoscopy when uncertain.</li></ul>
` },

{ id: "staging", title: "Bowel tool", html: `
<p>Enter findings: the tool suggests observation or surgery.</p>
<div class="calc" data-calc="hvicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Resuscitate; serial examination by same clinician.${r(1,2)}</li><li>Laparotomy/laparoscopy: peritonitis, free air, contrast leak, instability with fluid.</li><li>Repair or resect; damage control if unstable.</li><li>Antibiotics for perforation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} + ${dr("metronidazole")} or ${dr("piptazo")} for perforation; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lap-belt complex; NAI.</li><li>Elderly/intoxicated/brain-injured: unreliable examination.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Free fluid, no solid organ injury, stable", "Admit, serial exam, low threshold for laparoscopy"],["Seat-belt sign, negative CT", "Observe briefly; discharge with advice if well"],["Increasing pain at 12 h", "Repeat CT or laparoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Peritonitis, sepsis, abscess, delayed ischaemic stricture, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return advice; review if pain, vomiting, fever.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blunt abdominal trauma", [F.s("CT"), F.a, F.d("Free air/peritonitis/leak?"), F.b([["Yes", F.e("Laparotomy")], ["No", F.e("Serial exam if fluid or seat-belt sign")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring unexplained free fluid", "Missed perforation", "Observe/laparoscopy"],["Different examiners each time", "Missed change", "Same clinician"],["Missing Chance fracture", "Spinal injury", "Spine imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic skin sign?", "Seat-belt sign.")}
${qa("Intern/MO", "Strongest CT predictor?", "Free fluid without solid organ injury.")}
${qa("Specialist", "Associated spinal fracture?", "Chance (flexion-distraction) fracture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Seat-belt sign and hollow viscus injury, JAMA Surgery 2022 (via search summary). <a href="https://jamanetwork.com/journals/jamasurgery/fullarticle/2794179" target="_blank" rel="noopener">JAMA</a></li>
<li id="ref-2">CHOC hollow viscus injury guideline (via search summary). <a href="https://choc.org/files/careguidelines/Hollow_Viscus_Injury_Clinical_Care_Algorithm_and_Care_Guideline.pdf" target="_blank" rel="noopener">CHOC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Negative CT, free fluid, delayed diagnosis", "<span class='warn'>Search summary</span>", "JAMA, CHOC"],["CT signs, Chance, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hvicalc"]], "qc")}
` }
]
});
