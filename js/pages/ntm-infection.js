/* Nontuberculous mycobacterial (NTM) infections — NEW (batch N-131, 16 Dec 2026). Related: tb-adult, bronchiectasis-adult, hiv-adult, lymphnode-adult, surgical-site-infection, iris-hiv-tb. Sources read: Merck Manual Professional, Nontuberculous mycobacterial infections (Feb 2026 — MAC pulmonary disease in older men with chronic lung disease; fibronodular infiltrates, thin-walled cavities; AFB stain and culture; regimens for nodular/bronchiectatic (3-times weekly azithromycin, ethambutol 25 mg/kg, rifampicin) and cavitary (daily macrolide + rifampicin/rifabutin + ethambutol ± amikacin); ≥ 12 months after culture conversion; childhood cervical lymphadenitis 1–5 years — excision; cutaneous and wound/foreign-body infections; disseminated MAC in advanced HIV — macrolide + ethambutol, chronic suppression). Marked: ATS/IDSA diagnostic criteria, Xpert-negative logic, Bhutan context (expert/local). No image used. */
registerPage({
id: "ntm-infection",
title: "Nontuberculous mycobacteria (NTM, 'atypical TB')",
subtitle: "Not every acid-fast bacillus is TB. Environmental mycobacteria such as M. avium cause chronic lung disease in people with bronchiectasis or old TB, neck lymph nodes in small children, skin infections after injections or surgery, and disseminated disease in advanced HIV. They need culture, different drugs and long treatment.",
age: "All ages", specs: ["id","resp"],
keywords: ["nontuberculous mycobacteria","NTM","atypical mycobacteria","MAC","Mycobacterium avium","M. abscessus","atypical TB","AFB positive Xpert negative"],
related: ["tb-adult","bronchiectasis-adult","hiv-adult","lymphnode-adult","surgical-site-infection","iris-hiv-tb"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">MAC lung disease affects people with bronchiectasis, old TB or COPD; sputum culture distinguishes it from TB (Merck).${r(1)} Treatment: macrolide + ethambutol + rifampicin (three times weekly for nodular disease, daily ± amikacin for cavitary) for ≥ 12 months after culture conversion (Merck).${r(1)} Child neck NTM node → excision (Merck).</p>
<div class="glance">
<div><h4>AFB+</h4><p>Xpert−? NTM.</p></div>
<div><h4>Culture</h4><p>Species.</p></div>
<div><h4>Lung</h4><p>3 drugs.</p></div>
<div><h4>Duration</h4><p>≥ 12 months.</p></div>
<div><h4>Child node</h4><p>Excise.</p></div>
<div><h4>HIV</h4><p>Disseminated.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Mycobacterial culture and species identification are done at the national reference laboratory ${LB.loc()}. NTM may be mistaken for 'treatment failure' or MDR-TB — discuss with the TB programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Forms (Merck)", html: `
${tbl(["Form", "Who"], [["Lung (MAC, M. abscessus)", "Older, bronchiectasis, old TB"],["Lymphadenitis", "Children 1–5"],["Skin, wound, injection site", "Procedures, trauma"],["Disseminated MAC", "Advanced HIV"]])}
` },

{ id: "patho", title: "Source", html: `
<p>Environmental — water and soil; not spread person to person ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Diagnosis", html: `
<p>A single positive sputum culture may be contamination — repeat cultures ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Chronic cough, fatigue, weight loss; fibronodular X-ray, thin-walled cavities (Merck).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["TB", "Xpert positive"],["Bronchiectasis exacerbation", "Bacterial culture"],["Lung cancer", "Mass"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [["Sputum AFB + mycobacterial culture × 3", "Merck"],["GeneXpert", "Negative in NTM"],["CT chest", "Pattern"],["Blood culture", "Disseminated"]])}
` },

{ id: "staging", title: "NTM tool", html: `
<p>Choose the form and tick features: the tool gives the plan (Merck).</p>
<div class="calc" data-calc="ntmplan"></div>
` },

{ id: "manage", title: "Management (Merck)", html: `
<ul><li>Lung MAC: ${dr("azithromycin")} + ${dr("ethambutol")} + ${dr("rifampicin")}.</li><li>Child node: excision.</li><li>Disseminated: ${dr("clarithromycin")} + ethambutol; ART.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("clarithromycin"), "Never alone"],[dr("ethambutol"), "Vision checks " + LB.exp()],["Amikacin", "Cavitary/resistant (Merck)"]])}
` },

{ id: "populations", title: "HIV", html: `
<p>Disseminated MAC late in HIV; suppression until immune recovery (Merck).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Old TB, AFB+ but Xpert−", "Culture for NTM"],
["3-year-old, purple neck node, well", "Excision"],
["Abscess at injection site months later", "Rapid-grower NTM — biopsy, culture"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive lung destruction, drug toxicity ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly sputum cultures during treatment ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("AFB positive", [F.s("Xpert"), F.a, F.b([["Positive", F.e("TB")], ["Negative", F.e("Culture for NTM")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Treating NTM with standard TB regimen", "Failure", "Species ID"],
["Macrolide monotherapy", "Resistance", "Combination"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Common NTM in lung?", "MAC (Merck).")}
${qa("Intern/MO", "Treatment duration?", "≥ 12 months after culture conversion (Merck).")}
${qa("Specialist", "Child NTM node?", "Excision (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Nontuberculous mycobacterial infections. <a href="https://www.merckmanuals.com/professional/infectious-diseases/mycobacteria/nontuberculous-mycobacterial-infections" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Core"],
["Diagnostic criteria", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ntmplan"]], "qc")}
` }
]
});
