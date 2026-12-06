/* Levator syndrome (levator ani syndrome) with proctalgia fugax. NEW disease (batch N-62, 6 Dec 2026).
   Sources read: Merck Manual Professional, Levator Syndrome (Parswa Ansari, full review Jan 2025: episodic rectal pain from levator ani spasm;
   proctalgia fugax and coccydynia are variants; pain unrelated to defecation, usually < 20 min, may wake from sleep, may persist hours in
   severe cases; examination often normal, tenderness/tightness of levator usually on the left; exclude thrombosed haemorrhoids, fissure,
   abscess, cancer; occasional low back or prostate causes; treatment: explanation, passage of gas/stool, sitz bath, mild analgesic,
   physical therapy, biofeedback, electrogalvanic stimulation; muscle relaxants/sphincter massage of unclear benefit).
   Chiarioni G et al. Gastroenterology 2010;138:1321–9 (RCT: biofeedback superior to electrogalvanic stimulation and massage) — cited by Merck;
   title and DOI verified via Crossref (abstract not re-read). */
(function () {
registerPage({
id: "levator-syndrome",
title: "Levator Syndrome & Proctalgia Fugax",
subtitle: "Episodic aching or stabbing pain high in the rectum from spasm of the pelvic floor muscle. Exclude haemorrhoids, fissure, abscess and cancer; then reassure — sitz baths, simple analgesia and biofeedback help most.",
age: "Adults", specs: ["gi", "surg", "medicine"],
keywords: ["levator syndrome", "levator ani syndrome", "proctalgia fugax", "rectal pain without cause", "anal spasm pain", "pelvic floor pain", "chronic proctalgia", "rectal pain at night"],
related: ["haemorrhoids-adult", "anal-fissure", "perianal-abscess", "solitary-rectal-ulcer", "ibs-adult"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Levator syndrome is episodic rectal pain caused by spasm of the levator ani muscle; the diagnosis is clinical once other painful anorectal conditions are excluded ${r(1)}.</p>
<div class="glance">
<div><h4>Pain</h4><p>High rectal ache or brief intense pain, not linked to defecation, often &lt; 20 minutes ${r(1)}.</p></div>
<div><h4>Variants</h4><p>Proctalgia fugax (fleeting) and coccydynia ${r(1)}.</p></div>
<div><h4>Exam</h4><p>Often normal; tender, tight levator (usually left) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Explain; sitz bath; mild analgesic; biofeedback for persistent cases ${r(1, 2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Biofeedback and pelvic-floor physiotherapy are mainly available at JDWNRH; warm sitz baths, paracetamol and explanation can be offered anywhere. Many patients fear cancer — a careful rectal examination and clear reassurance are the treatment.</p>${LB.loc()}`)}
` },
{ id: "overview", title: "The condition", html: `${tbl(["Feature", "Detail"], [
["Cause", "Spasm of the levator ani muscle " + r(1)],
["Variants", "Proctalgia fugax (fleeting rectal pain); coccydynia " + r(1)],
["Course", "Episodic; severe cases may last hours and recur often " + r(1)],
["Known causes", "Usually none found; occasionally low back or prostate disorders " + r(1)]
])}` },
{ id: "patho", title: "What happens", html: `${F.chart("Levator syndrome", [F.s("Pelvic floor (levator ani) spasm"), F.a, F.e("Rectal ache or stabbing pain, feeling that passing gas or stool would relieve it")])}` },
{ id: "conflicts", title: "Where guidance differs", html: `${tbl(["Treatment", "Evidence", "This guide"], [
["Biofeedback", "Superior to electrogalvanic stimulation and massage in an RCT (Chiarioni 2010) " + r(2), "First choice for persistent pain where available"],
["Muscle relaxants, sphincter massage", "Benefit unclear " + r(1), "Not routinely"],
["Surgery", "Patients may have had rectal operations without benefit " + r(1), "Avoid operations for this pain"]
])}` },
{ id: "presentation", title: "Clinical features", html: `${tbl(["Feature", "Detail"], [
["Pain", "Vague ache high in the rectum or brief intense pain; unrelated to defecation; usually < 20 min " + r(1)],
["Triggers", "Spontaneous or on sitting; may wake the patient " + r(1)],
["Feeling", "As if passing gas or stool would relieve it " + r(1)],
["Examination", "Often normal; levator tenderness or tightness, usually on the left " + r(1)]
])}
<h3>The typical patient</h3>
<p>A 45-year-old teacher wakes at night with a deep rectal ache lasting 15 minutes, several times a month. Examination shows no fissure, haemorrhoid or mass, but the left levator is tender. Explain the benign nature, advise warm sitz baths and paracetamol, and refer for pelvic floor biofeedback if it keeps recurring ${r(1)}.</p>` },
{ id: "ddx", title: "What else it could be", html: `${tbl(["Condition", "Clue"], [
["Thrombosed haemorrhoid", "Tender blue lump at the anal verge " + r(1)],
["Anal fissure", "Pain during and after defecation " + r(1)],
["Perianal abscess", "Constant throbbing pain, fever, swelling " + r(1)],
["Rectal or pelvic cancer", "Weight loss, bleeding, mass — must be excluded " + r(1)],
["Prostatitis, low back disorders", "Urinary symptoms; back pain " + r(1)]
])}` },
{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis after a full anorectal examination ${r(1)}.</li><li>Endoscopy or imaging only to exclude other causes when there are red flags (age, bleeding, weight loss, change in bowel habit) ${LB.exp()}.</li></ul>` },
{ id: "staging", title: "Rectal pain sorter", html: `<div class="calc" data-calc="levatorcheck"></div>` },
{ id: "manage", title: "Treatment", html: `<ol>
<li>Explain the benign nature of the condition ${r(1)}.</li>
<li>Acute episode: passing gas or stool, a warm sitz bath, or a mild analgesic such as paracetamol ${r(1)}.</li>
<li>More intense symptoms: physical therapy; biofeedback, especially with difficult defecation ${r(1, 2)}.</li>
<li>Electrogalvanic stimulation where available; muscle relaxants or sphincter massage only if others fail — benefit unclear ${r(1)}.</li>
</ol>` },
{ id: "drugs", title: "Medicines", html: `<ul><li>Paracetamol 500 mg tablet — NEML.</li><li>No specific drug treatment has proven benefit ${r(1)}.</li></ul>` },
{ id: "populations", title: "Special groups", html: `<ul><li>Older adults: exclude cancer before labelling the pain ${r(1)}.</li><li>Men with urinary symptoms: consider prostatitis ${r(1)}.</li></ul>` },
{ id: "scenarios", title: "Clinical scenarios", html: `${tbl(["Scenario", "Action"], [["Brief stabbing rectal pain at night, normal exam", "Proctalgia fugax: reassure"], ["Rectal pain plus weight loss at 65", "Exclude cancer first"]])}` },
{ id: "complications", title: "Complications", html: `<ul><li>Anxiety and unnecessary operations ${r(1)}.</li></ul>` },
{ id: "followup", title: "Follow-up", html: `<ul><li>Review if pain changes character, or red flags appear.</li></ul>` },
{ id: "flows", title: "Flowchart", html: `${F.chart("Rectal pain", [F.d("Fissure, haemorrhoid, abscess or mass on exam?"), F.a, F.b([["Yes", F.e("Treat that cause")], ["No", F.ok("Levator syndrome: reassure, sitz bath, analgesia, biofeedback")]])])}` },
{ id: "pearls", title: "Pearls and pitfalls", html: `${tbl(["Mistake", "Better"], [["Operating for rectal pain without a lesion", "Biofeedback and reassurance"], ["Skipping the rectal exam", "Always examine"]])}` },
{ id: "qbank", title: "Question bank", html: `${qa("Intern/MO", "Two variants of levator syndrome?", "Proctalgia fugax and coccydynia.")}${qa("Specialist", "Most effective treatment for persistent levator ani syndrome in trials?", "Biofeedback (better than electrogalvanic stimulation and massage).")}` },
{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Ansari P. Levator Syndrome. Merck Manual Professional Version, full review January 2025. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/anorectal-disorders/levator-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Chiarioni G, Nardo A, Vantini I, et al. Biofeedback is superior to electrogalvanic stimulation and massage for treatment of levator ani syndrome. Gastroenterology 2010;138:1321–1329. <a href="https://doi.org/10.1053/j.gastro.2009.12.040" target="_blank" rel="noopener">doi:10.1053/j.gastro.2009.12.040</a></li>
</ol>` },
{ id: "qc", title: "Quality check", html: `${tbl(["Check", "Result"], [["Clinical content", "<span class='pass'>Merck</span>"], ["Biofeedback trial", "<span class='pass'>Crossref-verified; as summarised by Merck</span>"], ["Second guideline source", "<span class='unv'>Not found (no MedlinePlus article)</span>"]], "qc")}` }
]
});
})();
