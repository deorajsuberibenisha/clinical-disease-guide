/* Solitary rectal ulcer syndrome. NEW disease (batch N-62, 6 Dec 2026).
   Source read: Merck Manual Professional, Solitary Rectal Ulcer Syndrome (Parswa Ansari, full review Jan 2025: rare; straining, incomplete
   evacuation, pelvic fullness, blood and mucus; ischaemic injury or prolapse of distal rectal mucosa; causes rectal prolapse, paradoxical
   puborectalis contraction, chronic constipation, manual disimpaction; lesions solitary or multiple, erythema to ulcer to small mass,
   anterior wall within 10 cm of anal verge; flexible sigmoidoscopy ± biopsy (thickened mucosa, crypt distortion, lamina propria replaced by
   smooth muscle and collagen); assess for prolapse; treatment reassurance, bowel regimen with bulk laxatives; surgery if prolapse).
   Single source — marked in QC. */
(function () {
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "solitary-rectal-ulcer",
title: "Solitary Rectal Ulcer Syndrome",
subtitle: "A rectal lesion caused by straining and mucosal prolapse, with blood and mucus and a feeling of incomplete emptying. It can look like cancer — biopsy confirms it; a soft-stool bowel regimen is the treatment.",
age: "Adults (young and middle-aged)", specs: ["gi", "surg"],
keywords: ["solitary rectal ulcer", "SRUS", "rectal ulcer straining", "blood and mucus per rectum", "incomplete evacuation", "rectal mucosal prolapse", "puborectalis dyssynergia"],
related: ["rectal-prolapse", "constipation-adult", "proctitis", "levator-syndrome", "lgib-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A rare disorder of straining, incomplete evacuation and rectal blood and mucus, caused by ischaemic injury or prolapse of the distal rectal mucosa ${r(1)}.</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Straining, incomplete emptying, pelvic fullness, blood and mucus ${r(1)}.</p></div>
<div><h4>Lesion</h4><p>Anterior rectal wall within 10 cm of the anal verge; one or several; ulcer or small mass ${r(1)}.</p></div>
<div><h4>Diagnose</h4><p>Flexible sigmoidoscopy ± biopsy; look for prolapse ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Bulk laxatives, stop straining; surgery if prolapse ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Because the lesion can look like rectal cancer, biopsy at an endoscopy centre (JDWNRH, regional referral hospitals) before reassurance. ${D("lactulose", "Lactulose")} is on the NEML; bulk-forming fibre (ispaghula) is not listed — use dietary fibre and fluids.</p>${LB.loc()}`)}
` },
{ id: "overview", title: "Causes", html: `${tbl(["Cause", "Detail"], [["Rectal prolapse", r(1)], ["Paradoxical contraction of the puborectalis muscle", r(1)], ["Chronic constipation", r(1)], ["Manual disimpaction of hard stools", r(1)]])}` },
{ id: "patho", title: "What happens", html: `${F.chart("SRUS", [F.s("Straining / mucosal prolapse"), F.a, F.d("Local ischaemia of the anterior rectal wall"), F.a, F.e("Erythema → ulcer → small mass; blood and mucus")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `<p>Only one detailed source was read (Merck); no conflicting guidance was found. Biopsy is optional in Merck but this guide advises it where cancer cannot be excluded by appearance ${LB.exp()}.</p>` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [["Straining", r(1)], ["Incomplete evacuation, pelvic fullness", r(1)], ["Blood and mucus", "Sometimes " + r(1)], ["Name is misleading", "Lesions may be multiple and not ulcerated " + r(1)]])}
<h3>The typical patient</h3><p>A 32-year-old woman strains for long periods and passes blood and mucus. Sigmoidoscopy shows an ulcer on the anterior rectal wall 7 cm from the anal verge; biopsy shows smooth muscle and collagen replacing the lamina propria. Explain, start a soft-stool regimen and teach her not to strain ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [["Rectal cancer", "Biopsy distinguishes"], ["Proctitis / IBD", "Diffuse inflammation, diarrhoea"], ["Haemorrhoids", "Bleeding without a rectal wall lesion"]])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Flexible sigmoidoscopy ${r(1)}.</li><li>Biopsy: thickened mucosa, crypt distortion, smooth muscle and collagen in the lamina propria ${r(1)}.</li><li>Assess for internal or full-thickness rectal prolapse ${r(1)}.</li></ul>` },
{ id: "staging", title: "Severity check", html: `<div class="calc" data-calc="srucheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol><li>Reassurance ${r(1)}.</li><li>Bowel regimen with bulk laxatives to relieve constipation; avoid straining and manual disimpaction ${r(1)}.</li><li>Surgery when rectal prolapse is the cause (see Rectal prolapse) ${r(1)}.</li></ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>${D("lactulose", "Lactulose")} 10 g/15 mL — NEML.</li><li>Bulk-forming laxatives (ispaghula/psyllium) — not on NEML.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Children and adolescents can be affected; the same bowel regimen applies ${LB.exp()}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Rectal mass in a 30-year-old with straining", "Biopsy before assuming cancer"], ["SRUS with full-thickness prolapse", "Surgical referral"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Bleeding, anaemia; misdiagnosis as cancer.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review bowel habit; repeat endoscopy if bleeding continues.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("SRUS", [F.s("Straining + blood/mucus"), F.a, F.s("Sigmoidoscopy ± biopsy"), F.a, F.b([["Prolapse", F.e("Surgery")], ["No prolapse", F.ok("Bulk laxatives, no straining")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Expecting a single ulcer", "Lesions vary — erythema to mass"], ["Missing prolapse", "Examine while straining"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Typical site of the lesion?", "Anterior rectal wall within 10 cm of the anal verge.")}` },
{ id: "refs", title: "References", html: `<ol><li id="ref-1">Ansari P. Solitary Rectal Ulcer Syndrome. Merck Manual Professional Version, full review January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/solitary-rectal-ulcer-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Content", "<span class='pass'>Merck</span>"], ["Second source", "<span class='unv'>Single source — none found</span>"]], "qc")}` }
]
});
})();
