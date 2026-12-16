/* Postoperative nausea and vomiting (PONV) — NEW (batch N-129, 16 Dec 2026). Related: perioperative-care, acute-postoperative-pain, malignant-hyperthermia, procedural-sedation. Sources (search summaries): Gan TJ et al. Fourth consensus guidelines for the management of PONV, Anesth Analg 2020;131:411 (risk identification, baseline risk reduction, prophylaxis, rescue) and Jin, Gan, Bergese review PMC7780848 (patient risk factors female, non-smoker, history PONV/motion sickness; Apfel score; length of surgery, volatile/nitrous, perioperative opioids; multimodal prophylaxis). NICE NG180 (read): clear fluids until 2 h before surgery reduce nausea and vomiting. Marked: drug doses, Apfel percentages, rescue choices (expert). No image used. */
registerPage({
id: "ponv",
title: "Postoperative nausea and vomiting (PONV)",
subtitle: "Nausea and vomiting after surgery is common, distressing and delays recovery. Count the risk factors — female, non-smoker, previous PONV or motion sickness, opioids after surgery — and give one or two preventive drugs. If vomiting still happens, rescue with a drug from a different class.",
age: "Surgical patients", specs: ["surg"],
keywords: ["PONV","postoperative nausea","postoperative vomiting","Apfel score","ondansetron prophylaxis","dexamethasone PONV","antiemetic surgery"],
related: ["perioperative-care","acute-postoperative-pain","malignant-hyperthermia","procedural-sedation"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Risk factors: <b>female, non-smoker, previous PONV/motion sickness, postoperative opioids</b> (Apfel; consensus).${r(1)} Reduce baseline risk and give multimodal prophylaxis; rescue with a <b>different class</b> (consensus via review).${r(1)} Clear fluids until 2 h before surgery help (NICE).${r(2)}</p>
<div class="glance">
<div><h4>Score</h4><p>Apfel 0–4.</p></div>
<div><h4>High risk</h4><p>2+ drugs.</p></div>
<div><h4>Agents</h4><p>Dexa + ondansetron.</p></div>
<div><h4>Rescue</h4><p>Other class.</p></div>
<div><h4>Fluids</h4><p>Until 2 h.</p></div>
<div><h4>Reduce</h4><p>Opioids, nitrous.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("ondansetron")}, ${dr("dexamethasone")}, ${dr("metoclopramide")} and ${dr("promethazine")} are on the NEML ${LB.loc()}. Long fasting before surgery is still common — allow clear fluids until 2 hours before (NICE) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `
${tbl(["Factor", "Source"], [["Female", "Apfel"],["Non-smoker", "Apfel"],["History PONV / motion sickness", "Apfel"],["Postoperative opioids", "Apfel"],["Volatiles, nitrous, long surgery", "Review"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Chemoreceptor trigger zone, vestibular and vagal inputs ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Risk scores", html: `
<p>Scores give only estimated risk; the 2020 guideline favours multimodal prophylaxis for most (review).</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Score risk at pre-op visit; plan anaesthesia ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Other causes of vomiting", html: `
${tbl(["Cause", "Clue"], [["Ileus/obstruction", "Distension"],["Hypotension, hypoglycaemia", "Obs"],["Raised ICP", "Neuro"],["Pain", "Score"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Usually none; glucose, electrolytes if prolonged ${LB.exp()}.</p>
` },

{ id: "staging", title: "PONV tool", html: `
<p>Tick risk factors: the tool gives the Apfel score, prophylaxis or rescue (consensus).</p>
<div class="calc" data-calc="ponvrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prophylaxis: ${dr("dexamethasone")} 4–8 mg at induction + ${dr("ondansetron")} 4 mg at end ${LB.exp()}.</li><li>Rescue: ${dr("metoclopramide")} or ${dr("promethazine")} if ondansetron given ${LB.exp()}.</li><li>Regional anaesthesia, TIVA, opioid-sparing (consensus).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("ondansetron"), "QT"],[dr("dexamethasone"), "Glucose"],[dr("metoclopramide"), "Dystonia in young"]])}
` },

{ id: "populations", title: "Children", html: `
<p>Tonsillectomy and strabismus surgery are high risk ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Young woman, non-smoker, laparoscopy", "Two agents"],
["Vomiting despite ondansetron", "Metoclopramide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, wound strain, dehydration, delayed discharge ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Record PONV history for future anaesthetics ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("PONV", [F.s("Apfel score"), F.a, F.e("Prophylaxis by risk"), F.a, F.e("Rescue: different class")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Same drug for rescue", "Ineffective", "Change class"],
["Prolonged fasting", "More PONV", "Clear fluids to 2 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Apfel factors?", "Female, non-smoker, PONV/motion sickness history, postoperative opioids.")}
${qa("Intern/MO", "Rescue principle?", "Different class (consensus).")}
${qa("Specialist", "Fasting advice?", "Clear fluids until 2 h (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gan TJ et al. Fourth consensus guidelines for the management of PONV. Anesth Analg 2020;131:411 (PubMed 32467512) and Jin Z et al. review (PMC7780848) — via search summaries.</li>
<li id="ref-2">NICE NG180. Perioperative care in adults (2020). <a href="https://www.nice.org.uk/guidance/ng180/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Consensus", "<span class='warn'>Search summary</span>", "Risk factors"],
["NICE NG180", "<span class='pass'>Read directly</span>", "Fasting"],
["Calculator", "<span class='pass'>Tested</span>", "ponvrisk"]], "qc")}
` }
]
});
