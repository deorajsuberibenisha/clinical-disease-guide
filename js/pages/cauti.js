/* Catheter-associated urinary tract infection (CAUTI) — NEW (batch N-377, 22 Dec 2026). Related: urinary-catheter-care, uti-adult, asymptomatic-bacteriuria, sepsis-adult, spinal-injury-adult, delirium-adult, acute-urinary-retention, postoperative-urinary-retention, isolation-precautions, mdr-gram-negative-infections. Sources (search summaries): IDSA 2009 CA-UTI guideline (Clin Infect Dis 50:625; PubMed 20175247 — pyuria not diagnostic, absence suggests other diagnosis, CA-ASB not treated); NHS Scotland catheter-associated LUTI guidance (no dipsticks); Merck Manual (treat symptomatic/high-risk, replace catheter, duration unknown); AFP 2019 review (PubMed 31532742). Definition threshold, durations, prevention recalled from IDSA, marked. Calculator: cauticalc. */
registerPage({
id: "cauti",
title: "Catheter-associated urinary tract infection (CAUTI)",
subtitle: "IDSA 2009 (via search summary): pyuria does not distinguish asymptomatic bacteriuria from CAUTI and is not by itself a reason to treat; absence of pyuria in a symptomatic patient suggests another diagnosis; do not use dipsticks in catheterised patients (NHS Scotland); treat symptomatic and high-risk patients; replace the catheter when treatment begins; optimal duration uncertain. Recalled: IDSA — CAUTI = symptoms (fever, rigors, delirium, flank pain, haematuria, suprapubic pain) with ≥ 10³ cfu/mL from catheter specimen; culture from the new catheter (if in place > 2 weeks); 7 days if prompt response, 10–14 days if delayed; 5 days levofloxacin possible if not severe; 3 days for women < 65 after catheter removal; do not screen or treat asymptomatic bacteriuria except pregnancy and before urological procedures; prevention — avoid unnecessary catheters, remove early, closed drainage, bag below bladder;",
age: "Adults (and children) with indwelling catheters", specs: ["id","uro","medicine"],
keywords: ["catheter-associated UTI","CAUTI","urinary catheter infection","catheter UTI","bacteriuria catheter","catheter specimen urine","long-term catheter infection","suprapubic catheter infection","catheter change UTI","nosocomial UTI"],
related: ["urinary-catheter-care","uti-adult","asymptomatic-bacteriuria","sepsis-adult","spinal-injury-adult","delirium-adult","acute-urinary-retention","postoperative-urinary-retention","isolation-precautions","mdr-gram-negative-infections"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Almost everyone with a long-term catheter has bacteria in the urine, which should not be treated unless they are unwell; a catheter urinary infection means new fever, rigors, confusion, flank or suprapubic pain or blood in the urine with no other cause — replace the catheter (if in place more than two weeks), send urine from the new catheter, start antibiotics (usually 7 days, 10–14 if slow response), never rely on dipsticks, and remove catheters as soon as they are no longer needed.${r(1,2)}</p>
<div class="glance">
<div><h4>Bacteriuria</h4><p>Usual, don't treat.</p></div>
<div><h4>CAUTI</h4><p>Symptoms + culture.</p></div>
<div><h4>Dipstick</h4><p>Don't use.</p></div>
<div><h4>Catheter</h4><p>Replace, then culture.</p></div>
<div><h4>Duration</h4><p>7 (10–14) days.</p></div>
<div><h4>Prevent</h4><p>Remove early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, catheters are often left in for convenience after surgery and stroke; daily review of the need, removal within 24–48 h where possible, and avoiding treatment of bacteriuria help limit antibiotic resistance ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Bacteriuria develops at 3–7% per catheter day; CAUTI is the commonest healthcare-associated infection (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Biofilm on catheter surfaces harbours organisms (E. coli, Klebsiella, Proteus, Pseudomonas, Enterococcus, Candida) protected from antibiotics.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal treatment duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, rigors, delirium, hypotension.</li><li>Flank pain, costovertebral tenderness, suprapubic pain, haematuria.</li><li>Spinal cord injury: spasticity, autonomic dysreflexia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, line infection, C. difficile, drug fever, VTE, prostatitis, epididymitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine culture from new catheter (not from bag).</li><li>Blood cultures if febrile/septic; U&amp;E.</li><li>Imaging if obstruction or slow response.</li></ul>
` },

{ id: "staging", title: "CAUTI tool", html: `
<p>Enter details: the tool decides treat or not and duration.</p>
<div class="calc" data-calc="cauticalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove catheter if no longer needed; otherwise replace before culture if &gt; 2 weeks.${r(1,2)}</li><li>Empirical antibiotics per local guidance and previous cultures; adjust to sensitivities.</li><li>Duration: 7 days (prompt response), 10–14 days (delayed).</li><li>Do not treat asymptomatic bacteriuria (except pregnancy, before urological surgery).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("gentamicin")} (single dose/short course, renal monitoring); ${dr("ciprofloxacin")}; ${dr("nitrofurantoin")} only for lower tract without fever.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Spinal cord injury: atypical features.</li><li>Pregnancy: treat bacteriuria.</li><li>Elderly with delirium: look for other causes before blaming urine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Long-term catheter, cloudy urine, well", "No antibiotics"],["Fever, rigors, catheter 3 months", "Change catheter, cultures, IV antibiotics"],["Confused elderly with positive culture, no fever", "Look for other causes first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pyelonephritis, bacteraemia, sepsis, prostatitis, stones, resistance.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review catheter need daily; trial without catheter.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Catheterised patient", [F.s("Symptoms of infection?"), F.a, F.d("Yes, no other source?"), F.b([["Yes", F.e("Change catheter, culture, treat 7 days")], ["No", F.e("No urine test, no antibiotics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating bacteriuria", "Resistance, C. difficile", "Treat only symptoms"],["Culture from bag", "Contaminated result", "Sample from new catheter port"],["Dipstick testing", "Misleading", "Do not use"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is bacteriuria in long-term catheter treated?", "No, unless symptomatic.")}
${qa("Intern/MO", "Where to collect urine?", "From newly placed catheter.")}
${qa("Specialist", "Duration if prompt response?", "7 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">IDSA CA-UTI guideline 2009 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20175247/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Catheter-associated LUTI diagnosis, NHS Scotland (via search summary). <a href="https://rightdecisions.scot.nhs.uk/management-of-suspected-bacterial-lower-urinary-tract-infection-luti-sign/catheter-associated-luti/diagnosis" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pyuria, dipstick, replace catheter", "<span class='warn'>Search summary</span>", "IDSA, NHS"],["Threshold, durations", "<span class='warn'>Recalled</span>", "Check IDSA text"],["Calculator", "<span class='pass'>Tested</span>", "cauticalc"]], "qc")}
` }
]
});
