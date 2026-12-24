/* Urachal anomalies — NEW (batch N-294, 22 Dec 2026). Related: abdominal-wall-child, neolocal-child, umbilical-cord-abnormalities, uti-child, bladder-cancer, haematuria-child, posterior-urethral-valves, inguinal-hernia-child, abdominal-wall-pain, ssti-child. Sources: no search run this batch — recalled from Pediatric Surgery (Holcomb & Ashcraft), Campbell-Walsh Urology (urachal anomalies), EAU/ESPU paediatric urology guidance, recent observational literature on non-operative management of asymptomatic remnants in infants, marked. Calculator: urachcalc. */
registerPage({
id: "urachal-anomalies",
title: "Urachal anomalies",
subtitle: "Remnants of the urachus, the embryonic channel from bladder dome to umbilicus (recalled; paediatric surgery and urology texts). Types: Patent urachus: urine leaks from the umbilicus; Urachal cyst: midline lower abdominal mass, often presenting when infected; Urachal sinus: umbilical discharge; Vesicourachal diverticulum: bladder dome outpouching, usually incidental; Presentation: umbilical discharge (clear or purulent), umbilical granulation tissue that recurs, periumbilical infection or abscess, lower midline mass, UTI. Many are found incidentally on ultrasound. Patent urachus in neonates: look for bladder outlet obstruction (posterior urethral valves). Diagnosis: ultrasound (first line); sinogram or voiding cystourethrogram (VCUG) for patent urachus; CT or MRI in adults. Management: Infected cyst: antibiotics with or without drainage, then interval excision of the remnant and a bladder cuff (laparoscopic or open); Asymptomatic small remnants in infants under 1 year: may involute; observe with ultrasound (recent trend); Adults: excise. Urachal adenocarcinoma is rare but aggressive (haematuria, mucus in urine, a dome mass), and needs partial cystectomy with en-bloc umbilectomy;",
age: "Neonates and children (and adults)", specs: ["paeds","surg","uro"],
keywords: ["urachal anomalies","patent urachus urine from umbilicus","urachal cyst infected","urachal sinus umbilical discharge","vesicourachal diverticulum","umbilical granuloma recurrent","midline lower abdominal mass child","ultrasound urachal remnant","excision urachus bladder cuff","urachal adenocarcinoma adult","posterior urethral valves patent urachus","umbilical discharge infant"],
related: ["abdominal-wall-child","neolocal-child","umbilical-cord-abnormalities","uti-child","bladder-cancer","haematuria-child","posterior-urethral-valves","inguinal-hernia-child","abdominal-wall-pain","ssti-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Umbilical discharge (urine or pus), recurrent umbilical granulation or a lower midline mass in a child suggests a urachal remnant — confirm by ultrasound, treat infection first then excise the remnant with a bladder cuff, observe small asymptomatic remnants in infants, check for outlet obstruction with a patent urachus, and excise in adults because of rare urachal adenocarcinoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Umbilical discharge.</p></div>
<div><h4>Test</h4><p>Ultrasound.</p></div>
<div><h4>Infected</h4><p>Antibiotics then excise.</p></div>
<div><h4>Infant</h4><p>May observe.</p></div>
<div><h4>Patent</h4><p>Check PUV.</p></div>
<div><h4>Adult</h4><p>Cancer risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A persistently wet umbilicus beyond the newborn period in Bhutan should not be repeatedly cauterised as a granuloma — arrange an ultrasound and paediatric surgical review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon embryological remnant ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of urachal obliteration (allantois remnant).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation vs excision of asymptomatic remnants.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Discharge, redness, pain, mass, UTI.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Umbilical granuloma, omphalitis, patent vitellointestinal duct, umbilical hernia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound, sinogram, VCUG, urine culture.</li></ul>
` },

{ id: "staging", title: "Urachal anomaly tool", html: `
<p>Tick features: the tool suggests type and management.</p>
<div class="calc" data-calc="urachcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotics, excision, observation.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("coamoxiclav")}; ${dr("cefalexin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: exclude PUV.</li><li>Adults: excise.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clear fluid from umbilicus in newborn", "Patent urachus — US, VCUG"],["Infected midline mass, child 6", "Antibiotics ± drainage, interval excision"],["Adult with haematuria and dome mass", "Urachal carcinoma — urology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Abscess, peritonitis, recurrence, carcinoma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-excision review; US surveillance if observed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Umbilical discharge", [F.s("Ultrasound"), F.a, F.d("Urachal remnant?"), F.b([["Yes", F.e("Infection? treat; then excise")], ["No", F.e("Granuloma/omphalitis/VID")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated silver nitrate", "Missed remnant", "Ultrasound"],["Excising during infection", "Complications", "Treat first"],["Ignoring outlet obstruction", "Recurrence", "VCUG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Urine from umbilicus?", "Patent urachus.")}
${qa("Intern/MO", "First test?", "Ultrasound.")}
${qa("Specialist", "Adult malignancy?", "Urachal adenocarcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Holcomb & Ashcraft. Pediatric Surgery (recalled, not searched). <a href="https://www.elsevier.com/" target="_blank" rel="noopener">Elsevier</a></li>
<li id="ref-2">Campbell-Walsh Urology (recalled). <a href="https://www.elsevier.com/" target="_blank" rel="noopener">Elsevier</a></li>
<li id="ref-3">EAU/ESPU Paediatric urology guidelines (recalled). <a href="https://uroweb.org/" target="_blank" rel="noopener">EAU</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "urachcalc"]], "qc")}
` }
]
});
