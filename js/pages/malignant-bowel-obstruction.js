/* Malignant bowel obstruction — NEW (batch N-134, 16 Dec 2026). Related: palliative-care, bowel-obstruction-adult, ovarian-adult, colorectal-cancer-adult, gastric-cancer-adult, last-days-of-life. Sources read: Merck Manual Professional, Symptom relief for the dying patient (nausea and pain from obstruction common in widespread abdominal cancer; dexamethasone may reduce obstructive inflammation; octreotide with antiemetics usually eliminates need for NG suction; haloperidol for intractable nausea). NICE NG31 (obstructive bowel disorders — hyoscine butylbromide first line, octreotide if not improved within 24 h; SC/IV routes, syringe pump). Marked: doses, surgical/stent assessment, venting gastrostomy (expert). No image used. */
registerPage({
id: "malignant-bowel-obstruction",
title: "Malignant bowel obstruction",
subtitle: "Ovarian, colorectal and stomach cancers often end with bowel obstruction: colic, vomiting and distension. When surgery or a stent is not possible, injections of hyoscine butylbromide, octreotide, an antiemetic and dexamethasone usually control symptoms and let the nasogastric tube come out.",
age: "Adults with advanced cancer", specs: ["pall","onc","surg"],
keywords: ["malignant bowel obstruction","MBO","palliative bowel obstruction","octreotide","hyoscine butylbromide","inoperable obstruction","faeculent vomiting"],
related: ["palliative-care","bowel-obstruction-adult","ovarian-adult","colorectal-cancer-adult","gastric-cancer-adult","last-days-of-life"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In obstructive bowel disorders, <b>hyoscine butylbromide</b> is first line and <b>octreotide</b> is added if not improved in 24 h (NICE).${r(1)} Octreotide with antiemetics usually avoids NG suction; dexamethasone may relieve obstruction temporarily; haloperidol for nausea (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Fit?</h4><p>Surgeon.</p></div>
<div><h4>Colic</h4><p>Hyoscine.</p></div>
<div><h4>Vomit</h4><p>Octreotide.</p></div>
<div><h4>Nausea</h4><p>Haloperidol.</p></div>
<div><h4>Trial</h4><p>Dexamethasone.</p></div>
<div><h4>Route</h4><p>SC pump.</p></div>
</div>
${box("bt", "Bhutan note", `<p>${dr("octreotide")}, ${dr("haloperidol")} and ${dr("dexamethasone")} are available; hyoscine butylbromide injection may need local procurement ${LB.loc()}. Home palliative care teams can run SC syringe drivers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features", html: `
${tbl(["Feature", "Meaning"], [["Colic", "Bowel spasm"],["Large/faeculent vomits", "High or long obstruction"],["Continuous pain", "Tumour/distension"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Tumour compression, peritoneal disease, dysmotility (Merck).</p>
` },

{ id: "conflicts", title: "Surgery vs medical", html: `
<p>Fit patients with a single site may benefit from surgery or stent ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Assessment", html: `
<ul><li>Site, partial or complete, goals of care ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Constipation/impaction", "PR exam"],["Opioid ileus", "Drugs"],["Hypercalcaemia", "Calcium"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>CT if surgery/stent considered; none in last days (NICE).</p>
` },

{ id: "staging", title: "MBO tool", html: `
<p>Tick symptoms: the tool builds a symptom plan (NICE; Merck).</p>
<div class="calc" data-calc="mboplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hyoscine butylbromide SC (NICE).</li><li>${dr("octreotide")} (NICE; Merck).</li><li>${dr("haloperidol")} (Merck).</li><li>${dr("dexamethasone")} trial (Merck).</li><li>${dr("morphine")} for pain.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("metoclopramide"), "Avoid with colic/complete obstruction " + LB.exp()],[dr("octreotide"), "Reduces secretions"]])}
` },

{ id: "populations", title: "Home care", html: `
<p>SC syringe pumps allow care at home ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Ovarian cancer, colic and vomiting, not for surgery", "Hyoscine + octreotide + haloperidol"],
["NG tube in, wants it out", "Octreotide then remove"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, aspiration ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review daily; adjust pump ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Malignant obstruction", [F.s("Surgery/stent possible?"), F.a, F.b([["Yes", F.e("Surgeon")], ["No", F.e("Hyoscine → octreotide, antiemetic, dexamethasone")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Stimulant laxatives in complete obstruction", "Colic", "Stop"],
["Long-term NG tube", "Discomfort", "Octreotide"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-line drug (NICE)?", "Hyoscine butylbromide.")}
${qa("Intern/MO", "When add octreotide?", "If not improved in 24 h (NICE).")}
${qa("Specialist", "Role of dexamethasone?", "May temporarily relieve obstruction (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG31. Care of dying adults in the last days of life. <a href="https://www.nice.org.uk/guidance/ng31/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Symptom relief for the dying patient.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE NG31, Merck", "<span class='pass'>Read directly</span>", "Drugs"],
["Doses, surgery", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "mboplan"]], "qc")}
` }
]
});
