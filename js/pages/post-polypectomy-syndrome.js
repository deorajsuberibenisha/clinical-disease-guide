/* Post-polypectomy coagulation syndrome — NEW (batch N-458, 22 Dec 2026). Related: colorectal-polyps, colorectal-cancer-adult, diverticular-disease, perforated-peptic-ulcer, sepsis-adult, oesophageal-perforation, post-ercp-pancreatitis, microscopic-colitis, crohns-adult, constipation-adult. Sources (search summaries): PMC9427180 case report (incidence about 0.03 to 1.2%; diagnosis on recent polypectomy, clinical picture and absence of signs of perforation; oral antibiotics with early discharge for mild cases and parenteral antibiotics with longer observation for severe ones); Radiopaedia (incidence 0.07 to 1.0%; transmural burn without perforation; computed tomography as imaging modality of choice; differentials of colonic perforation and delayed lower gastrointestinal haemorrhage; conservative management with broad-spectrum antibiotics, intravenous fluids, bowel rest, analgesia and observation); PubMed 23381948 Korean multicentre study on incidence, outcomes and risk factors; Clin Exp Gastroenterol review noting no national or international guidelines and that delayed perforation is a recognised complication; a less rigorous source listing right-colon polypectomy, polyps over 2 cm and hypertension as risk factors, and weak evidence for prophylaxis. The decisive role of computed tomography in distinguishing this from perforation, the transmural burn mechanism explaining the mimicry, pre-procedure predictors and the value of warning the patient, the practical conservative regimen with serial examination, and the imperative to detect delayed perforation recalled, marked. Calculator: ppcscalc. */
registerPage({
id: "post-polypectomy-syndrome",
title: "Post-polypectomy coagulation syndrome",
subtitle: "Case reports, a reference resource and a multicentre study (via search summary): incidence estimates vary, one case report putting it at about 0.03 to 1.2% of polypectomies and a reference resource at 0.07 to 1.0%, while a less rigorous source lists about 1%, and a Korean multicentre study is cited as the first report of outcomes and risk factors; the condition is a transmural burn WITHOUT perforation, computed tomography remains the imaging modality of choice, and the differentials listed are colonic perforation and delayed lower gastrointestinal haemorrhage, with the diagnosis resting on the recent polypectomy, the clinical picture and the absence of signs of perforation; symptoms typically appear within several hours to five days after the procedure, and a reported risk-factor list includes right-colon polypectomy, polyps over 2 cm and hypertension; treatment is generally conservative, since unlike colonic perforation this condition can be managed without surgical intervention, with broad-spectrum antibiotics, intravenous fluids, bowel rest, analgesia and observation, while a case report describes oral antibiotics and early discharge for mild cases with parenteral antibiotics and longer observation for severe ones, most patients leaving hospital within a few days and severe cases being uncommon; evidence for antibiotic prophylaxis is weak, one review notes that there are no national or international guidelines for diagnosis or management, and delayed perforation is a rare but recognised complication. Recalled: the clinical situation this chapter exists for is a patient who returns a day or two after colonoscopy with abdominal pain, localised tenderness, fever and a raised white cell count, in whom the reflex is to diagnose perforation and call the surgeon, and the job of the chapter is to make the examiner obtain a computed tomogram first, because the distinction is simple and decisive — free intraperitoneal air means perforation and an operation, while focal bowel wall thickening and fat stranding WITHOUT free air means this syndrome and conservative management; the mechanism to hold in mind is that electrocautery current has burned through the muscularis into the serosa without breaching it, producing a localised peritonitis from a transmural burn, which is why the signs mimic perforation exactly; the predictors worth noting before the procedure are a large sessile polyp, a right-sided or caecal location where the wall is thinnest, hypertension and the use of non-lifting or deep cautery, and warning the patient about pain and fever at discharge prevents an alarming emergency presentation; the management that works is bowel rest, intravenous fluids, analgesia and broad-spectrum antibiotics covering Gram-negative and anaerobic organisms for a few days with serial examination, and the one thing that must not be missed is DELAYED PERFORATION, so any patient who worsens, develops generalised peritonism or whose repeat imaging shows free air needs surgery; and the reassurance worth giving is that most patients are home within a few days with no long-term consequence.",
age: "Adults", specs: ["gi","surg","emerg"],
keywords: ["post-polypectomy coagulation syndrome","transmural burn without perforation","pain and fever after colonoscopy","focal wall thickening without free air","conservative management","right colon large sessile polyp","delayed perforation","no guidelines exist"],
related: ["colorectal-polyps","colorectal-cancer-adult","diverticular-disease","perforated-peptic-ulcer","sepsis-adult","oesophageal-perforation","post-ercp-pancreatitis","microscopic-colitis","crohns-adult","constipation-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pain, fever and localised tenderness a day or two after polypectomy looks exactly like perforation — because it is a transmural BURN that has not breached the serosa. Get a computed tomogram first: free air means perforation and surgery, while focal wall thickening and fat stranding without free air means this syndrome and conservative management.${r(1,2)}</p>
<div class="glance">
<div><h4>When</h4><p>Hours to 5 days.</p></div>
<div><h4>Looks like</h4><p>Perforation.</p></div>
<div><h4>Scan</h4><p>No free air.</p></div>
<div><h4>Treat</h4><p>Rest, antibiotics.</p></div>
<div><h4>Risk</h4><p>Right colon, big.</p></div>
<div><h4>Watch</h4><p>Delayed perforation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a patient returning after colonoscopy with pain and fever should have a computed tomogram before the surgeon is called: no free air with focal wall thickening means conservative care with bowel rest, fluids, analgesia and ${dr("ceftriaxone")} with ${dr("metronidazole")}. Warn patients about pain and fever at discharge after a large right-sided polypectomy, and re-image anyone who worsens ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>An uncommon complication of polypectomy; no guidelines exist ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Electrocautery current burns through the muscularis into the serosa without breaching it, producing a localised peritonitis that mimics perforation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Incidence estimates range from 0.03 to about 1%, and prophylaxis evidence is weak.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Abdominal pain with localised tenderness, fever and leucocytosis, several hours to five days after polypectomy.</li><li>No free intraperitoneal air; computed tomography shows focal bowel wall thickening and fat stranding.</li><li>Risk factors include right-colon or caecal polypectomy, polyps over 2 cm and hypertension.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Colonic perforation", "FREE AIR on imaging; needs surgery"],["Delayed post-polypectomy haemorrhage", "Bleeding per rectum, falling haemoglobin"],["Diverticulitis", "Typical site and imaging without recent polypectomy"],["Appendicitis", "Migratory pain; appendiceal findings"],["Ischaemic colitis", "Segmental pattern, bloody diarrhoea"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Computed tomography of the abdomen and pelvis — the decisive test, looking specifically for free air.</li><li>Full blood count, C-reactive protein, urea, creatinine, lactate.</li><li>Serial examination, repeating imaging if the patient worsens.</li></ul>
` },

{ id: "staging", title: "Post-polypectomy syndrome tool", html: `
<p>Enter days since the procedure and inflammatory markers and note imaging findings: the tool separates burn from perforation.</p>
<div class="calc" data-calc="ppcscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative management: bowel rest, intravenous fluids, analgesia and broad-spectrum antibiotics covering Gram-negative and anaerobic organisms.${r(1,2)}</li><li>Mild cases may be managed with oral antibiotics and early discharge; severe cases need parenteral antibiotics and longer observation.</li><li>Serial examination, since DELAYED PERFORATION is a recognised complication — operate if peritonism generalises or repeat imaging shows free air.</li><li>Most patients are home within a few days with no long-term consequence; reassure them.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} with ${dr("metronidazole")} is a reasonable regimen; prophylaxis evidence is weak.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After large right-sided or caecal polypectomy: warn about pain and fever at discharge.</li><li>Patients who worsen: re-image and involve surgery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Surgeon called before imaging", "Scan first; free air decides"],["Patient deteriorating", "Repeat imaging for delayed perforation"],["Mild case", "Oral antibiotics and early discharge are reasonable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed perforation with peritonitis, abscess, prolonged admission, rarely death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after discharge; confirm resolution and complete polyp surveillance planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pain and fever days after polypectomy", [F.s("Computed tomography of abdomen and pelvis; inflammatory markers; serial examination"), F.a, F.d("Free intraperitoneal air?"), F.b([["Yes", F.e("Colonic perforation: surgical management")], ["No", F.e("Post-polypectomy coagulation syndrome: bowel rest, fluids, antibiotics, observation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Operating without imaging", "Avoidable surgery", "Scan first for free air"],["Discharging without warning", "Alarming emergency return", "Warn after large right-sided polypectomy"],["Missing delayed perforation", "Peritonitis and death", "Serial examination and repeat imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the lesion?", "A transmural burn without perforation.")}
${qa("Intern/MO", "Which imaging finding distinguishes perforation?", "Free intraperitoneal air.")}
${qa("Specialist", "What is the usual treatment?", "Conservative: bowel rest, fluids, analgesia and antibiotics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Post-polypectomy syndrome: case report (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9427180/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Post-polypectomy coagulation syndrome: outcomes and risk factors (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23381948" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidence ranges, transmural burn definition, computed tomography as modality of choice, differentials, conservative regimen and severity-based care, absence of guidelines", "<span class='warn'>Search summary</span>", "Case reports/reference"],["Decisive role of imaging before surgery, burn mechanism explaining mimicry, pre-procedure predictors and discharge warning, conservative regimen with serial examination, delayed perforation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppcscalc"]], "qc")}
` }
]
});
