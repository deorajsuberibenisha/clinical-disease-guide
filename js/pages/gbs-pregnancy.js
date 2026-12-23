/* Group B streptococcus in pregnancy and early-onset neonatal disease — NEW (batch N-228, 22 Dec 2026). Related: neosepsis-child, meningitis-child, prelabour-rupture-of-membranes, pretermlabour-preg, fever-pregnancy, uti-preg, labour-preg, penicillin-allergy, antenatal-care, caesarean-section. Sources (search summaries): ACOG Committee Opinion No. 797 Prevention of GBS early-onset disease in newborns (2020; PubMed 31977795); AAP clinical report Management of infants at risk for GBS disease (2019; PubMed 31285392); AAFP 2019 news on ACOG/AAP update; Updated guidance prevention and management of perinatal GBS (NeoReviews 2021; PubMed 33649090); StatPearls NBK482443; CDC 2010 MMWR rr5910a1; Sage 2025 review: universal screening 36⁰–37⁶ weeks; maternal colonisation primary risk factor; results valid to 41⁰ weeks (5 weeks); GBS bacteriuria → IAP without rescreen; unknown status with prior colonised pregnancy → candidate for IAP; clindamycin for high-risk allergy with susceptibility testing; GBS commonest cause of term EOS; ~31% of US individuals receive IAP. RCOG risk-based criteria, regimens, adequacy, neonatal observation recalled, marked. Calculator: gbscalc. */
registerPage({
id: "gbs-pregnancy",
title: "Group B streptococcus in pregnancy and early-onset neonatal disease",
subtitle: "Group B streptococcus (Streptococcus agalactiae) colonises the genital or GI tract of 10–30% of pregnant women. Vertical transmission in labour can cause early-onset GBS disease (EOGBS, within 7 days, mostly within 24 hours): sepsis, pneumonia, meningitis. GBS is the commonest cause of early-onset neonatal sepsis in term infants. Intrapartum antibiotic prophylaxis (IAP) reduces EOGBS by over 80%; it does not prevent late-onset disease. Strategies: Universal screening (ACOG 2020): vaginal–rectal swab at 36⁺⁰–37⁺⁶ weeks, valid for 5 weeks. IAP for positive screen, GBS bacteriuria at any time in pregnancy, a previous infant with GBS disease, and unknown status with risk factors (preterm under 37 weeks, ROM ≥ 18 hours, intrapartum fever ≥ 38 °C, or GBS in a previous pregnancy); Risk-based (RCOG GTG 36, UK, and many LMICs): IAP for GBS detected in the current pregnancy, previous affected baby, preterm labour, or intrapartum fever (give broad-spectrum antibiotics to cover chorioamnionitis); IAP regimen: benzylpenicillin 3 g IV (5 MU) then 1.5 g (2.5–3 MU) every 4 hours until birth, or ampicillin 2 g then 1 g every 4 hours. Low-risk penicillin allergy: cefazolin 2 g then 1 g every 8 hours. High-risk allergy (anaphylaxis): clindamycin if the isolate is susceptible, otherwise vancomycin. Adequate IAP means at least 4 hours before birth. No IAP is needed for planned CS before labour with intact membranes. Neonatal management: assess with risk-based observation or a sepsis calculator. Babies of mothers with inadequate IAP or risk factors need observation for at least 12–24 hours and investigation and antibiotics if unwell. Encourage breastfeeding.",
age: "Pregnant women and newborns", specs: ["obg","neo","id"],
keywords: ["group B streptococcus","GBS pregnancy","intrapartum antibiotic prophylaxis","GBS screening 36 weeks","early-onset GBS disease","neonatal sepsis GBS","benzylpenicillin labour","RCOG GTG 36","ACOG committee opinion 797","GBS bacteriuria","penicillin allergy GBS","chorioamnionitis"],
related: ["neosepsis-child","meningitis-child","prelabour-rupture-of-membranes","pretermlabour-preg","fever-pregnancy","uti-preg","labour-preg","penicillin-allergy","antenatal-care","caesarean-section"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">GBS colonises 10–30% of pregnant women; intrapartum IV penicillin (≥ 4 h before birth) prevents most early-onset neonatal GBS; ACOG screens universally at 36–37 weeks, RCOG uses a risk-based approach.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Carriage</h4><p>10–30%.</p></div>
<div><h4>Screen</h4><p>36–37 wk (ACOG).</p></div>
<div><h4>IAP</h4><p>Benzylpenicillin.</p></div>
<div><h4>Adequate</h4><p>≥ 4 h.</p></div>
<div><h4>Allergy</h4><p>Cefazolin/clinda.</p></div>
<div><h4>Baby</h4><p>Observe 12–24 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Routine GBS culture screening is not standard in Bhutan — use a risk-based approach (preterm labour, prolonged ROM, intrapartum fever, GBS bacteriuria, previous affected baby), and ensure benzylpenicillin is stocked in labour rooms ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>EOGBS is largely preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ascending infection or aspiration during labour; low maternal antibody.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal screening vs risk-based.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Neonate: respiratory distress, poor feeding, temperature instability, apnoea, shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Other EOS organisms (E. coli), TTN, RDS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Vaginal–rectal culture (enrichment broth); urine culture.</li><li>Neonatal blood culture, CRP, LP if indicated.</li></ul>
` },

{ id: "staging", title: "GBS tool", html: `
<p>Tick status and risk factors: the tool advises on IAP and regimen.</p>
<div class="calc" data-calc="gbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IAP when indicated.${r(1)}</li><li>Treat chorioamnionitis broadly.</li><li>Neonatal risk assessment.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("benzylpenicillin")}; ${dr("ampicillin")}; ${dr("cefazolin")}; clindamycin, vancomycin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Planned CS without labour/ROM: no IAP.</li><li>Preterm labour: IAP pending culture.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["GBS bacteriuria at 14 weeks", "Treat UTI now + IAP in labour"],["Labour, unknown status, ROM 20 h", "Give IAP"],["Penicillin anaphylaxis", "Clindamycin if susceptible, else vancomycin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Neonatal sepsis, meningitis, death; maternal UTI, chorioamnionitis, endometritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Inform next pregnancy (previous GBS).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Woman in labour", [F.s("GBS status / risk factors?"), F.a, F.d("IAP indicated?"), F.b([["Yes", F.e("Penicillin ≥ 4 h before birth")], ["No", F.e("Routine care, neonatal observation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Oral antibiotics antenatally for carriage", "Recolonisation", "IAP in labour"],["IAP for planned CS intact membranes", "Unneeded", "Omit"],["Clindamycin without susceptibility", "Resistance", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening window (ACOG)?", "36⁰–37⁶ weeks.")}
${qa("Intern/MO", "Adequate IAP duration?", "≥ 4 hours before birth.")}
${qa("Specialist", "Does IAP prevent late-onset GBS?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Committee Opinion No. 797: Prevention of GBS early-onset disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31977795/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAP. Management of infants at risk for GBS disease (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31285392/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">StatPearls. Group B streptococcus (NBK482443) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK482443/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Universal screening, validity, bacteriuria, allergy approach", "<span class='warn'>Search summary</span>", "ACOG/AAP"],["RCOG criteria, regimens, neonatal plan", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gbscalc"]], "qc")}
` }
]
});
