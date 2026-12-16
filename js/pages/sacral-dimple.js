/* Sacral dimple in infants — NEW (batch N-131, 16 Dec 2026). Related: neural-tube-defects, birthmarks, constipation-child, enuresis-child, anorectal-child. Sources (search summaries): Perth Children's Hospital (WA) neonatal guideline (simple dimple — midline, within gluteal cleft, ≤ 5 mm, ≤ 25 mm from anus, no cutaneous abnormality; spinal ultrasound low yield without risk factors), Worcestershire pathway (atypical: > 5 mm, base not visualised, > 2.5 cm from anus, off midline, cutaneous markers; ultrasound then MRI if abnormal), Johns Hopkins All Children's pathway (dimple with other cutaneous findings → MRI and neurosurgery), SESLHD NSW guidelines (urinary tract ultrasound for atypical dimples; ultrasound at 4–6 weeks), Am J Perinatol 2024 and Clin Pediatr 2016 series (low yield). Marked: ultrasound age limit, examination advice (expert). No image used. */
registerPage({
id: "sacral-dimple",
title: "Sacral dimple in a baby",
subtitle: "Small dimples over the tailbone are common and almost always harmless. A dimple that is large, high above the anus, off the midline, with no visible base, or with hair, a birthmark or a skin tag may hide a tethered spinal cord and needs a scan.",
age: "Newborns and infants", specs: ["neo","paeds","nsurg"],
keywords: ["sacral dimple","coccygeal pit","spinal dysraphism","tethered cord","lumbosacral dimple","dermal sinus","spinal ultrasound baby"],
related: ["neural-tube-defects","birthmarks","constipation-child","enuresis-child","anorectal-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A <b>simple dimple</b> (midline, ≤ 5 mm, ≤ 2.5 cm from the anus, base visible, no skin markers) needs no imaging (WA).${r(1)} Atypical dimples → spinal ultrasound then MRI if abnormal; skin markers or neurological signs → MRI and neurosurgery (Worcester; Hopkins).${r(1)}</p>
<div class="glance">
<div><h4>Simple</h4><p>No scan.</p></div>
<div><h4>> 5 mm</h4><p>Scan.</p></div>
<div><h4>> 2.5 cm up</h4><p>Scan.</p></div>
<div><h4>Hair/mark</h4><p>MRI.</p></div>
<div><h4>Discharge</h4><p>Sinus — urgent.</p></div>
<div><h4>Ultrasound</h4><p>< 3 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Infant spinal ultrasound is available at JDWNRH and regional referral hospitals; MRI at JDWNRH ${LB.loc()}. Check for dimples during the newborn examination ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Simple vs atypical", html: `
${tbl(["Simple", "Atypical"], [["Midline", "Off midline"],["≤ 5 mm", "> 5 mm"],["≤ 2.5 cm from anus", "> 2.5 cm"],["Base seen", "Base not seen"],["No markers", "Hair tuft, haemangioma, tag"]])}
` },

{ id: "patho", title: "Why it matters", html: `
<p>Atypical dimples may mark occult spinal dysraphism (tethered cord, dermal sinus) ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Cut-offs", html: `
<p>Exact size/distance cut-offs and scan timing differ between guidelines (summaries).</p>
` },

{ id: "presentation", title: "Examination", html: `
<ul><li>Size, position, base, skin markers, legs, feet, anus, urine stream ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Flag", "Meaning"], [["Hair tuft, haemangioma, lipoma", "Dysraphism"],["Discharging pit", "Dermal sinus — meningitis risk"],["Weak legs, club foot", "Tethered cord"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Imaging", html: `
${tbl(["Test", "When"], [["None", "Simple dimple"],["Spinal ultrasound", "Atypical, < 3 months"],["MRI", "Markers, neuro signs, abnormal US, older infants"]])}
` },

{ id: "staging", title: "Dimple tool", html: `
<p>Enter size and distance and tick features: the tool decides on imaging (guidelines).</p>
<div class="calc" data-calc="dimplechk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Simple: reassure (WA).</li><li>Atypical: ultrasound/MRI; neurosurgery if abnormal.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>None.</p>
` },

{ id: "populations", title: "Older infants", html: `
<p>After ~3 months, ultrasound is limited — MRI ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["3 mm midline dimple at anus", "Reassure"],
["Dimple 4 cm above anus with hair tuft", "MRI, neurosurgery"],
["Pit leaking fluid", "Urgent — dermal sinus"]])}
` },

{ id: "complications", title: "If missed", html: `
<p>Tethered cord: leg weakness, bladder problems later ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Routine development checks; watch toilet training ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sacral dimple", [F.s("Simple?"), F.a, F.b([["Yes", F.e("Reassure")], ["Atypical", F.e("Ultrasound → MRI")], ["Markers/neuro", F.e("MRI + neurosurgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Scanning every simple dimple", "Low yield", "Criteria"],
["Ignoring hair tuft", "Missed tethered cord", "Image"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Simple dimple size limit?", "≤ 5 mm.")}
${qa("Intern/MO", "Skin markers?", "MRI and neurosurgery.")}
${qa("Specialist", "Ultrasound window?", "Best before ~3 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Perth Children's Hospital sacral dimples guideline; Worcestershire Acute NHS pathway; Johns Hopkins All Children's pathway; SESLHD NSW neonatal guideline; Am J Perinatol 2024; Clin Pediatr 2016 (PubMed 27554766) — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Guidelines", "<span class='warn'>Search summaries</span>", "Criteria"],
["Ultrasound age", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "dimplechk"]], "qc")}
` }
]
});
