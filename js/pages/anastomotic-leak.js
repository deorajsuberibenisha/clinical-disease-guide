/* Anastomotic leak — NEW (batch N-152, 22 Dec 2026, session fac334e4). Sources (search summaries): Hernandez et al. Clin Colon Rectal Surg 2021 (diagnosis by global clinical assessment, labs, CT; leak increases mortality, permanent stoma and worse cancer outcomes); OAS review 2023 (leak rate 1–19%; typically day 5–7 with return of bowel function); BJA Educ PMC8520050 (median day 7 but can be weeks later; emergency surgery 2–3-fold risk; often after ERAS discharge; most common cause of readmission); JGO review PMC6955017 (leak commonest cause of death after colorectal surgery; classic peritonitis and instability, but early signs non-specific); Tech Coloproctol PMC5640761 (mortality 15–33%; delayed reintervention after false-negative CT is dangerous); Hyman 2007 (CT found 17/19, contrast enema 4/10; 42% diagnosed after readmission); PMC8610642 (low rectal anastomosis ~5-fold risk vs colon). Bhutan STG: no section. Marked: antibiotic choice, drain thresholds (expert). */
registerPage({
id: "anastomotic-leak",
title: "Anastomotic Leak after Bowel Surgery",
subtitle: "The patient who was improving after a bowel resection now has fever, fast pulse, rising CRP, ileus or abdominal pain around day 5–7. Think leak first, get a contrast CT early, and do not be falsely reassured by a negative scan if the patient is getting worse.",
age: "Adults", specs: ["surg"],
keywords: ["anastomotic leak","anastomotic leakage","bowel anastomosis","colorectal leak","postoperative peritonitis","day 5 fever after surgery","stoma","Hartmann procedure","intra-abdominal abscess after surgery"],
related: ["perioperative-care","acute-abdomen-adult","colorectal-cancer-adult","bowel-obstruction-adult","sepsis-adult","abdominal-trauma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Leak occurs in about <b>1–19%</b> of colorectal anastomoses, usually around <b>day 5–7</b> but sometimes weeks later.${r(1,2)} Suspect it in any deterioration after an anastomosis; <b>CT with contrast</b> is the main test, but a <b>worsening patient needs surgical review even with a negative CT</b>.${r(3,4)}</p>
<div class="glance">
<div><h4>When</h4><p>Day 5–7, or later.</p></div>
<div><h4>Signs</h4><p>Fever, tachycardia, ileus, pain.</p></div>
<div><h4>Labs</h4><p>Rising CRP, WBC.</p></div>
<div><h4>Test</h4><p>Contrast CT.</p></div>
<div><h4>Sick</h4><p>Resuscitate, antibiotics, theatre.</p></div>
<div><h4>Small, stable</h4><p>Antibiotics ± drain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Bowel anastomoses are done at referral and regional hospitals; a patient sent home early who returns with abdominal pain or fever should be assumed to have a leak until proved otherwise and discussed with the operating surgeon ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Risk factors", html: `
<ul><li>Low rectal anastomosis (about five-fold vs colon).${r(5)}</li><li>Emergency surgery (2–3-fold).${r(2)}</li><li>Malnutrition, smoking, steroids, diabetes, anaemia, long operation, blood loss ${LB.exp()}.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Poor blood supply, tension or contamination lets bowel contents escape, causing local abscess or generalised peritonitis and sepsis ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Contrast enema vs CT", "CT more sensitive in one series", "CT first"],["Small contained leak", "Observe/antibiotics/drain per surgeon", "Surgeon decides"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Early: persistent fever, tachycardia, new arrhythmia (AF), confusion, prolonged ileus, low urine output ${LB.exp()}.</li><li>Late: peritonitis, shock, faecal/pus drain output.${r(6)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Pneumonia, UTI, line infection", "Focus elsewhere"],["Prolonged ileus", "No sepsis"],["Wound infection", "Local signs"],["PE", "Breathless, hypoxia"],["C. difficile", "Diarrhoea"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["CBC, CRP (trend), lactate, U&E", "Sepsis, rising inflammation"],["Contrast CT abdomen", "Free fluid/air, collection, extravasation"],["Contrast enema", "Low rectal anastomosis (less sensitive)"],["Blood cultures", "Before antibiotics"]])}
<p>${r(3,7)}</p>
` },

{ id: "staging", title: "Leak suspicion tool", html: `
<p>Tick post-operative features: the tool estimates concern and suggests the next steps.</p>
<div class="calc" data-calc="leakcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Resuscitate: fluids, oxygen, urine output; sepsis bundle.</li><li>Broad antibiotics covering gut flora (e.g. ${dr("piptazo")} or ${dr("ceftriaxone")} + ${dr("metronidazole")}) ${LB.exp()}.</li><li>Nil by mouth, nasogastric tube if vomiting; senior surgeon review.</li><li>Peritonitis/instability: return to theatre — washout, take down anastomosis, stoma.${r(3)}</li><li>Small contained leak/abscess, stable: antibiotics ± image-guided drain ${LB.exp()}.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("piptazo"), "Broad cover"],[dr("ceftriaxone"), "With metronidazole"],[dr("metronidazole"), "Anaerobes"],[dr("meropenem"), "Resistant organisms/shock"],[dr("enoxaparin"), "VTE prophylaxis"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Elderly and immunosuppressed may show few signs; low threshold for CT ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Day 6 after right hemicolectomy, HR 120, new AF", "Leak until proven otherwise — CT, antibiotics, surgeon"],["Readmitted day 10 with pain and fever", "CT; most late leaks diagnosed after readmission"],["CT negative but patient worse", "Surgical re-look"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sepsis, death, permanent stoma, pelvic abscess, fistula, worse cancer recurrence.${r(6)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stoma reversal planning after recovery; nutrition support ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Deterioration after anastomosis", [F.s("Resuscitate, cultures, antibiotics"), F.a, F.s("Contrast CT"), F.a, F.b([["Peritonitis/unstable", F.e("Theatre")], ["Contained", F.e("Antibiotics ± drain")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling day-6 fever 'atelectasis'", "Missed leak", "Think leak first"],["Trusting a negative CT", "Delayed re-operation, death", "Clinical picture wins"],["Discharging with rising CRP", "Late presentation", "Review trend"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical timing?", "Day 5–7 after surgery.")}
${qa("Intern/MO", "Best imaging?", "Contrast CT abdomen/pelvis.")}
${qa("Specialist", "Highest-risk anastomosis?", "Low rectal.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Open Access Surgery review 2023 (anastomotic leak) — summary.</li>
<li id="ref-2">BJA Education: perioperative anastomotic leak (PMC8520050) — summary.</li>
<li id="ref-3">Hernandez PT et al. Diagnosis of anastomotic leak. Clin Colon Rectal Surg 2021 — summary.</li>
<li id="ref-4">Tech Coloproctol 2017 (PMC5640761) — summary.</li>
<li id="ref-5">Rectal cancer anastomotic leak management (PMC8610642) — summary.</li>
<li id="ref-6">J Gastrointest Oncol 2019 (PMC6955017) — summary.</li>
<li id="ref-7">Hyman N et al. Ann Surg 2007 — abstract.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "Reviews"],["Bhutan STG", "<span class='warn'>No section</span>", ""],["Antibiotics", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "leakcheck"]], "qc")}
` }
]
});
