/* Asymptomatic bacteriuria: when to screen and treat — NEW (batch N-236, 22 Dec 2026). Related: uti-adult, uti-preg, urinalysis-interpretation, urinary-catheter-care, delirium-adult, amr-stewardship, kidney-transplant-adult, antenatal-care, bph-adult, older-people-health. Sources (search summaries): Nicolle LE, et al. Clinical practice guideline for the management of asymptomatic bacteriuria: 2019 update by the IDSA (Clin Infect Dis 2019;68:e83; PubMed 31506700; Duke DICON PDF; McMaster experts): screen and treat in pregnancy (early screening, 4–7 days treatment) and before endourological procedures with mucosal trauma (TURP, ureteroscopy incl. lithotripsy, PCNL); do not treat healthy women, older women or men, diabetes, indwelling catheters, spinal cord injury; older patients with functional/cognitive impairment and delirium without local GU or systemic signs — assess for other causes and observe rather than treat; AAFP 2020;102:99 summary; JAGS table (PMC7323061). Definition, prevalence, kidney transplant timing, neutropenia, non-urological surgery, harms recalled, marked. Calculator: asbcalc. */
registerPage({
id: "asymptomatic-bacteriuria",
title: "Asymptomatic bacteriuria: when to screen and treat",
subtitle: "Asymptomatic bacteriuria (ASB) means bacteria in the urine (≥ 10⁵ CFU/mL; in women, the same organism in 2 consecutive samples) with no urinary symptoms. Pyuria with ASB does not change management. It is very common: in 15–50% of older care-home residents, all long-term catheters, and people with diabetes or spinal cord injury. Screen and treat (IDSA 2019): Pregnancy: screen urine culture early in pregnancy and treat for 4–7 days (reduces pyelonephritis, preterm birth and low birth weight). Choices include nitrofurantoin (avoid at term), cefalexin or amoxicillin by susceptibility, or fosfomycin. Test of cure and periodic re-screening; Before endourological procedures with mucosal trauma (TURP, ureteroscopy, PCNL): screen and give a short course just before the procedure; Do NOT screen or treat: Healthy non-pregnant women, older adults (community or care homes), diabetes, spinal cord injury, indwelling catheters (short or long term); Before non-urological surgery (including arthroplasty); Kidney transplant over 1 month after surgery; Neutropenia: treatment may be considered in high-risk neutropenia only; Older adults with delirium or falls and bacteriuria but no local urinary or systemic signs: look for other causes and observe; do not give antibiotics. Avoid urine dipsticks for diagnosis in over-65s. Harms of treating ASB: C. difficile, antimicrobial resistance, adverse drug effects, and no benefit.",
age: "Adults (pregnancy)", specs: ["id","medicine","obg"],
keywords: ["asymptomatic bacteriuria","ASB","IDSA 2019 asymptomatic bacteriuria","screen bacteriuria pregnancy","bacteriuria before urological procedure","do not treat bacteriuria older adults","catheter bacteriuria","delirium bacteriuria not treat","urine dipstick over 65","antimicrobial stewardship urine","pyuria without symptoms","nitrofurantoin pregnancy"],
related: ["uti-adult","uti-preg","urinalysis-interpretation","urinary-catheter-care","delirium-adult","amr-stewardship","kidney-transplant-adult","antenatal-care","bph-adult","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bacteria in urine without symptoms is usually harmless: screen and treat only in pregnancy and before mucosa-breaching urological procedures; never treat for catheters, diabetes, older age, or delirium alone without urinary/systemic signs — stewardship prevents C. difficile and resistance.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Treat</h4><p>Pregnancy.</p></div>
<div><h4>Treat</h4><p>Before TURP/URS.</p></div>
<div><h4>Don't</h4><p>Older adults.</p></div>
<div><h4>Don't</h4><p>Catheters.</p></div>
<div><h4>Don't</h4><p>Diabetes.</p></div>
<div><h4>Delirium</h4><p>Look elsewhere.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Urine culture is available at JDWNRH and regional hospitals; in BHUs without culture, screen pregnant women per national ANC guidelines and avoid treating positive dipsticks in asymptomatic older adults ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A major target of antibiotic stewardship ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Colonisation without tissue invasion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Neutropenia and early transplant.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>None (by definition).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Symptomatic UTI, contamination.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine culture only when indicated.</li><li>Avoid dipsticks in over-65s.</li></ul>
` },

{ id: "staging", title: "ASB tool", html: `
<p>Tick the scenario: the tool says screen/treat or not.</p>
<div class="calc" data-calc="asbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat only indicated groups.${r(1,2)}</li><li>Educate staff and families.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("nitrofurantoin")}; cefalexin, fosfomycin (plain text); ${dr("amoxicillin")} (by susceptibility).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat and re-screen.</li><li>Catheter: change catheter if symptomatic UTI.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Care-home resident, confused, positive dip", "No antibiotics — look for other causes"],["Pregnant, E. coli 10⁵, no symptoms", "Treat 5–7 days, test of cure"],["Pre-TURP positive culture", "Treat before procedure"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Untreated in pregnancy: pyelonephritis, preterm birth.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pregnancy: repeat culture.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Positive urine culture, no symptoms", [F.s("Pregnant or pre-urological procedure?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Treat")], ["No", F.e("Do not treat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating catheter bacteriuria", "Resistance", "Symptoms only"],["Dipstick in elderly", "Overdiagnosis", "Clinical criteria"],["Antibiotics for delirium alone", "C. difficile", "Look elsewhere"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two groups to treat?", "Pregnancy, pre-urological procedure.")}
${qa("Intern/MO", "Catheter with bacteriuria, afebrile?", "Do not treat.")}
${qa("Specialist", "Why treat in pregnancy?", "Prevents pyelonephritis, preterm birth.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nicolle LE, et al. IDSA asymptomatic bacteriuria guideline (2019) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31506700/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAFP. Asymptomatic bacteriuria (2020) (via search summary). <a href="https://www.aafp.org/afp/2020/0715/p99.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">IDSA ASB guideline full text (Duke DICON) (via search summary). <a href="https://dicon.medicine.duke.edu/sites/dicon.medicine.duke.edu/files/clinical_practice_guideline_for_the_management_of_asymptomatic_bacteriuria_-_2019_update_by_the_idsa.pdf" target="_blank" rel="noopener">Duke</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Screen/treat groups, delirium", "<span class='warn'>Search summary</span>", "IDSA 2019"],["Definition, transplant, neutropenia, harms", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "asbcalc"]], "qc")}
` }
]
});
