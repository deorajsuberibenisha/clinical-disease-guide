/* Acute postoperative pain — NEW (batch N-129, 16 Dec 2026). Related: perioperative-care, chronic-pain, ponv, prescribing-renal-hepatic, local-anaesthetic-toxicity. Sources read: NICE NG180 Perioperative care in adults (2020) recommendations 1.6.1–1.6.13 (discuss plan; multimodal; pre-emptive analgesia; oral paracetamol before and after surgery; IV only if cannot take oral; oral ibuprofen unless hip fracture; IV NSAID only if cannot take oral, traditional NSAID; oral immediate-release opioid only for moderate–severe pain, titrated to functional recovery; PCA or continuous epidural if cannot take oral; ketamine 0.25–1 mg/kg single dose; gabapentin evidence inconclusive). Merck Postoperative care (regular NSAIDs if no renal disease or GI bleeding reduce opioids; IV PCA for severe pain; constipation — stimulant laxatives; discharge criteria). Marked: specific doses, codeine caution (expert). No image used. */
registerPage({
id: "acute-postoperative-pain",
title: "Acute postoperative pain",
subtitle: "Good pain control after surgery lets patients breathe deeply, cough, walk and go home sooner. Use several drugs together: regular paracetamol, an NSAID unless contraindicated, and an opioid only for moderate to severe pain, titrated to function and stopped early.",
age: "Surgical patients", specs: ["surg","medicine"],
keywords: ["postoperative pain","post-operative analgesia","multimodal analgesia","PCA","pain after surgery","opioid after surgery"],
related: ["perioperative-care","chronic-pain","ponv","prescribing-renal-hepatic","local-anaesthetic-toxicity"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Offer <b>multimodal</b> analgesia: oral paracetamol before and after surgery, oral ibuprofen unless contraindicated, and an oral immediate-release opioid only for moderate–severe pain titrated to function (NICE).${r(1)} PCA or epidural if oral not possible (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Base</h4><p>Paracetamol.</p></div>
<div><h4>Add</h4><p>Ibuprofen.</p></div>
<div><h4>Opioid</h4><p>Mod–severe only.</p></div>
<div><h4>Route</h4><p>Oral first.</p></div>
<div><h4>Goal</h4><p>Cough, walk.</p></div>
<div><h4>Laxative</h4><p>With opioids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("paracetamol")}, ${dr("ibuprofen")}, ${dr("diclofenac")}, ${dr("tramadol")}, ${dr("morphine")} and ${dr("ketamine")} are on the NEML ${LB.loc()}. IM pethidine/tramadol 'as needed' is still common — scheduled multimodal analgesia works better ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Principles (NICE)", html: `
<ul><li>Discuss pain plan before surgery.</li><li>Combine classes.</li><li>Oral over IV.</li></ul>
` },

{ id: "patho", title: "Why it matters", html: `
<p>Uncontrolled pain → poor coughing, pneumonia, immobility, VTE, chronic pain ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Gabapentin", html: `
<p>Benefit shown but timing/dose unclear (NICE).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Pain scores at rest and on movement; sedation score; respiratory rate ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Pain out of proportion", html: `
${tbl(["Cause", "Clue"], [["Compartment syndrome", "Limb"],["Anastomotic leak", "Fever, peritonism"],["Ischaemia", "Cold limb"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Monitoring", html: `
<p>Sedation and respiratory rate with opioids ${LB.exp()}.</p>
` },

{ id: "staging", title: "Postoperative pain tool", html: `
<p>Enter weight and tick risks: the tool builds a multimodal plan (NICE NG180).</p>
<div class="calc" data-calc="postoppain"></div>
` },

{ id: "manage", title: "Management (NICE)", html: `
<ul><li>${dr("paracetamol")} oral regularly.</li><li>${dr("ibuprofen")} unless contraindicated.</li><li>${dr("morphine")} oral IR for moderate–severe; PCA if not oral.</li><li>${dr("ketamine")} single dose for severe pain.</li><li>${dr("senna")} with opioids (Merck).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("tramadol"), "Seizure risk, serotonergic " + LB.exp()],[dr("naloxone"), "Opioid toxicity"],["Codeine", "Avoid in children " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [["Hip fracture", "No NSAID (NICE)"],["CKD", "Avoid NSAIDs; reduce opioids"],["Older, OSA", "Low opioid doses"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Day 1 after laparotomy, cannot cough", "Multimodal + PCA/epidural"],
["Drowsy, RR 8 on morphine", "Naloxone"]])}
` },

{ id: "complications", title: "Opioid harms", html: `
<p>Respiratory depression, constipation, PONV, delirium, dependence ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Discharge with short opioid supply only if needed; taper ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postoperative pain", [F.s("Paracetamol + NSAID"), F.a, F.d("Moderate–severe?"), F.a, F.b([["Yes", F.e("Oral IR opioid / PCA")], ["No", F.e("Continue")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["PRN-only analgesia", "Pain peaks", "Regular"],
["NSAID after hip fracture", "NICE advises against", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line analgesic?", "Oral paracetamol (NICE).")}
${qa("Intern/MO", "When oral opioid?", "Moderate–severe pain (NICE).")}
${qa("Specialist", "Ketamine dose?", "0.25–1 mg/kg single dose (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG180. Perioperative care in adults — managing pain. <a href="https://www.nice.org.uk/guidance/ng180/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Postoperative care.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE NG180, Merck", "<span class='pass'>Read directly</span>", "Core"],
["Doses", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "postoppain"]], "qc")}
` }
]
});
