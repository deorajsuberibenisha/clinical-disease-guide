/* Chilaiditi sign and syndrome — NEW (batch N-400, 22 Dec 2026). Related: bowel-obstruction-adult, perforated-peptic-ulcer, acute-abdomen-adult, caecal-volvulus, sigmoid-volvulus, constipation-adult, diaphragm-paralysis, copd-adult, cirrhosis-adult, stercoral-colitis. Sources (search summaries): PMC10629610 (case report, review, staging proposal); PMC3997735 (colonic interposition management review); PubMed 15869145 (what every surgeon should know); J Surg Res 2022 (doi 10.26502/jsr.10020134); PMC4904707, PMC12048822, PMC9922167; LITFL. Prevalence, risk factors, symptoms, complications, procedural hazards and surgical options recalled, marked. Calculator: chilcalc. */
registerPage({
id: "chilaiditi-syndrome",
title: "Chilaiditi sign and syndrome",
subtitle: "Reviews and case reports (via search summary): Chilaiditi sign — radiographic interposition of colon between liver and diaphragm, usually asymptomatic; Chilaiditi syndrome — symptoms or complications from the interposition; often mistaken for pneumoperitoneum and can lead to overtreatment; clues — haustral markings in gas under diaphragm; CT confirms bowel interposition and excludes perforation; asymptomatic sign needs no treatment; symptomatic syndrome — conservative care first (bed rest, IV fluids, bowel decompression, enemas, laxatives); surgery if medical treatment fails or obstruction/ischaemia/worsening. Recalled: prevalence on X-ray about 0.1–0.3%, more in older men; risk factors — chronic constipation, COPD, cirrhosis/small liver, ascites, obesity, diaphragm paralysis, intellectual disability; symptoms — abdominal pain, distension, vomiting, constipation, respiratory distress; complications — volvulus (caecal, transverse), obstruction, perforation; hazard to liver biopsy and colonoscopy; surgery — colopexy or resection; decubitus films/upright film: gas does not move with position.",
age: "Adults (older men more often); children occasionally", specs: ["gi","surg","emerg"],
keywords: ["chilaiditi sign","chilaiditi syndrome","colon between liver and diaphragm","hepatodiaphragmatic interposition","pseudopneumoperitoneum","gas under right diaphragm not perforation","colonic interposition","false free air"],
related: ["bowel-obstruction-adult","perforated-peptic-ulcer","acute-abdomen-adult","caecal-volvulus","sigmoid-volvulus","constipation-adult","diaphragm-paralysis","copd-adult","cirrhosis-adult","stercoral-colitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gas under the right diaphragm on a chest X-ray is not always perforation — bowel loops of the colon can sit between the liver and diaphragm (Chilaiditi sign), recognised by haustral folds within the gas, in a patient who is otherwise well; if unsure, CT settles it; most people need nothing, but if the loop causes pain, distension, vomiting or obstruction (Chilaiditi syndrome) treat with fluids, decompression and laxatives, and operate only for volvulus, ischaemia or failure.${r(1,2)}</p>
<div class="glance">
<div><h4>X-ray</h4><p>Gas under R diaphragm.</p></div>
<div><h4>Clue</h4><p>Haustra.</p></div>
<div><h4>Patient</h4><p>Often well.</p></div>
<div><h4>Unsure</h4><p>CT.</p></div>
<div><h4>Syndrome</h4><p>Conservative.</p></div>
<div><h4>Surgery</h4><p>Volvulus, ischaemia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where CT is limited to referral hospitals, a well patient with gas under the diaphragm showing haustra and a soft abdomen can be observed, with repeat films or ultrasound; a tender, unwell patient should be referred as possible perforation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sign is uncommon (about 0.1–0.3% of films); the syndrome is rare (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Laxity of suspensory ligaments, a small or low liver, a high diaphragm, or a long mobile colon allow bowel to slip above the liver, sometimes kinking or twisting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Staging and indications for surgery are based on case reports only.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sign: no symptoms.</li><li>Syndrome: abdominal pain, distension, vomiting, constipation, anorexia; sometimes breathlessness or chest pain.</li><li>Complications: volvulus, obstruction, ischaemia, perforation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pneumoperitoneum (perforation)", "Unwell, peritonism, gas moves, no haustra"],["Subphrenic abscess", "Fever, air–fluid level, collection on CT"],["Caecal/transverse volvulus", "Obstruction, whirl sign"],["Post-operative free gas", "Recent surgery"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Erect chest X-ray: haustra or valvulae in the gas.</li><li>Left lateral decubitus film; ultrasound.</li><li>CT abdomen if any doubt or symptoms.</li></ul>
` },

{ id: "staging", title: "Chilaiditi tool", html: `
<p>Tick the findings: the tool separates sign, syndrome and perforation risk.</p>
<div class="calc" data-calc="chilcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sign: no treatment; record in notes (risk for liver biopsy, colonoscopy).${r(1,2)}</li><li>Syndrome: bowel rest, IV fluids, nasogastric/rectal decompression, enemas, ${dr("lactulose")}.</li><li>Surgery (colopexy or resection) for volvulus, ischaemia, perforation or recurrent failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat constipation long term; avoid constipating drugs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>COPD and cirrhosis patients: more frequent.</li><li>Children: rare; may cause recurrent pain.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Well patient, gas under R diaphragm on routine CXR", "Look for haustra — likely sign"],["Unwell patient with same X-ray", "CT — exclude perforation"],["Planned liver biopsy", "Image-guided to avoid bowel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Volvulus, obstruction, perforation; unnecessary laparotomy if misread.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Only for symptomatic patients; bowel regimen.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gas under right diaphragm", [F.s("Clinical state + haustra?"), F.a, F.d("Well, haustra visible?"), F.b([["Yes", F.e("Chilaiditi sign — no treatment")], ["No", F.e("CT — exclude perforation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Laparotomy for Chilaiditi sign", "Unneeded surgery", "Look for haustra, CT"],["Dismissing true perforation as Chilaiditi", "Delayed surgery", "Clinical assessment, CT"],["Blind liver biopsy", "Colonic injury", "Ultrasound guidance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign vs syndrome?", "Sign is radiological only; syndrome has symptoms.")}
${qa("Intern/MO", "X-ray clue?", "Haustral folds within the gas.")}
${qa("Specialist", "Indications for surgery?", "Volvulus, ischaemia, perforation or failed conservative care.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chilaiditi syndrome: case report, literature review and staging (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10629610/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Colonic interposition — management of Chilaiditi syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3997735/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, mimic, CT, management", "<span class='warn'>Search summary</span>", "Reviews/case reports"],["Prevalence, risk factors, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chilcalc"]], "qc")}
` }
]
});
