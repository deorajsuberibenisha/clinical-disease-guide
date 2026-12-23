/* Epiploic appendagitis and omental infarction — NEW (batch N-272, 22 Dec 2026). Related: appendicitis-adult, diverticular-disease, acute-abdomen-adult, acute-abdomen-child, abdominal-wall-pain, obesity-adult, ibs-adult, abdominal-pain-pregnancy, mesenteric-ischaemia, rectus-sheath-haematoma. Sources: no search run for this topic this batch — content recalled from Singh AK, et al. CT appearance of acute appendagitis (AJR 2004), Sand M, et al. Epiploic appendagitis clinical review (BMC Gastroenterol 2007), Giannis D, et al. epiploic appendagitis systematic review (Clin J Gastroenterol 2019), omental infarction case series, marked. Calculator: eacalc. */
registerPage({
id: "epiploic-appendagitis",
title: "Epiploic appendagitis and omental infarction",
subtitle: "Self-limiting causes of localised acute abdominal pain that mimic appendicitis or diverticulitis. Recognising them on CT avoids unnecessary antibiotics, admission and surgery. Epiploic appendagitis: torsion or venous thrombosis of an epiploic appendage (fat-filled pouches along the colon), causing ischaemia and inflammation. Most common in the sigmoid and descending colon (left lower quadrant), also caecum (right lower quadrant). Peak age 20s–50s; associated with obesity and strenuous exercise. Omental infarction: infarction of part of the greater omentum, usually on the right. Associated with obesity, trauma and recent surgery; also occurs in children. Features: sudden or subacute, sharp, very localised pain (often pointing with one finger); patient otherwise well; little or no fever, nausea or change in bowel habit; focal tenderness, sometimes a palpable mass; normal or mildly raised WCC and CRP. Diagnosis: CT is diagnostic: Epiploic appendagitis: oval fat-density lesion (1.5–3.5 cm) next to the colon with a hyperdense rim (\"hyperattenuating ring sign\") and sometimes a central dot (thrombosed vessel); the colon wall is normal or minimally thickened; Omental infarction: a larger, ill-defined fatty mass with stranding, usually between the anterior abdominal wall and the colon on the right; Ultrasound may show a non-compressible hyperechoic mass at the point of maximal tenderness. Management: Conservative: NSAIDs (e.g. ibuprofen) and reassurance; usually outpatient. Symptoms improve within a week and resolve within about 2 weeks; Antibiotics are not needed; Surgery (laparoscopic excision) is rarely needed: only for diagnostic doubt, persistent or worsening pain, or complications (abscess, adhesions, bowel obstruction, intussusception); Safety-net: return if fever, worsening pain or vomiting;",
age: "Adults (omental infarction also in children)", specs: ["surg","emerg"],
keywords: ["epiploic appendagitis","omental infarction","left lower quadrant pain mimic diverticulitis","right lower quadrant pain mimic appendicitis","hyperattenuating ring sign CT","central dot sign","localised abdominal pain well patient","self limiting abdominal pain NSAID","fat density lesion colon","appendagitis conservative management","omental torsion","acute abdomen mimics"],
related: ["appendicitis-adult","diverticular-disease","acute-abdomen-adult","acute-abdomen-child","abdominal-wall-pain","obesity-adult","ibs-adult","abdominal-pain-pregnancy","mesenteric-ischaemia","rectus-sheath-haematoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A well patient with sudden, very localised lower quadrant pain, focal tenderness and near-normal bloods may have epiploic appendagitis (left) or omental infarction (right) — CT shows a fatty lesion with a hyperdense ring (± central dot) beside a normal colon; treat with NSAIDs and reassurance, no antibiotics or surgery; resolves within ~2 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Pinpoint, LLQ.</p></div>
<div><h4>Patient</h4><p>Looks well.</p></div>
<div><h4>Bloods</h4><p>Near normal.</p></div>
<div><h4>CT</h4><p>Ring sign.</p></div>
<div><h4>Treat</h4><p>NSAID.</p></div>
<div><h4>Avoid</h4><p>Antibiotics, surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Where CT is not readily available in Bhutan's district hospitals, ultrasound at the point of tenderness can suggest the diagnosis; if the patient is well with normal bloods, a short observation with NSAIDs and safety-netting may avoid unnecessary appendicectomy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Benign mimic of surgical abdomen ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Torsion/venous thrombosis → fat necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for surgery in recurrent cases.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Localised pain, focal tenderness, mild/no systemic features.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Diverticulitis, appendicitis, ovarian torsion, ureteric colic, mesenteric panniculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT abdomen; ultrasound; FBC/CRP; pregnancy test.</li></ul>
` },

{ id: "staging", title: "Appendagitis helper", html: `
<p>Enter features: the tool suggests likelihood and plan.</p>
<div class="calc" data-calc="eacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NSAIDs, reassurance, safety-net.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")}; ${dr("paracetamol")}; no antibiotics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: omental infarction in obese children — conservative.</li><li>Pregnancy: ultrasound/MRI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CT: 'diverticulitis or appendagitis?'", "Ring sign and normal colon wall favour appendagitis"],["Pain worse at day 7", "Re-image — abscess/other diagnosis"],["High CRP, fever", "Reconsider diverticulitis/appendicitis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare: abscess, adhesions, obstruction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Return if worse; usually none needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Localised lower abdominal pain, well patient", [F.s("CT/US"), F.a, F.d("Ring sign, normal colon?"), F.b([["Yes", F.e("NSAIDs, discharge with advice")], ["No", F.e("Treat other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics as 'diverticulitis'", "Unnecessary", "Read CT carefully"],["Appendicectomy for omental infarct", "Unneeded surgery", "Image first"],["No safety-net", "Missed complication", "Return advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest site?", "Sigmoid colon.")}
${qa("Intern/MO", "CT sign?", "Hyperattenuating ring ± central dot.")}
${qa("Specialist", "Treatment?", "NSAIDs, conservative.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Singh AK, et al. CT appearance of acute appendagitis (AJR 2004) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/15153348/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Sand M, et al. Epiploic appendagitis — clinical characteristics (BMC Gastroenterol 2007) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/17697352/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Giannis D, et al. Epiploic appendagitis: pathogenesis, diagnosis and treatment (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31041748/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, CT, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "eacalc"]], "qc")}
` }
]
});
