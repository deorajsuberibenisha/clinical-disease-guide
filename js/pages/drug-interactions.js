/* Drug interactions: common and dangerous combinations — NEW (batch N-132, 16 Dec 2026). Related: adverse-drug-reactions, prescribing-renal-hepatic, warfarin-inr-management, digoxin-toxicity, lithium-toxicity, antiseizure-drug-toxicity, prescribing-pregnancy. Sources read: Merck Manual Professional, Drug interactions (Mar 2025 — drug-drug, drug-nutrient, supplement interactions; table of narrow-margin drugs (antiarrhythmics, methotrexate, digoxin, lithium, theophylline, warfarin), extensively metabolised drugs, enzyme inhibitors (cimetidine, ciprofloxacin, clarithromycin, diltiazem, erythromycin, fluconazole, fluoxetine, ritonavir, verapamil…; grapefruit), inducers (phenobarbital, carbamazepine, efavirenz, phenytoin, rifampicin, St John's wort); therapeutic duplication; pharmacodynamic vs pharmacokinetic; know all medicines incl. OTC/herbal; fewest drugs, lowest dose, shortest time; wide-margin drugs; induction effects ≥ 1 week; consider interaction for any unexpected problem). Marked: individual pair effects not in Merck table (expert). No image used. */
registerPage({
id: "drug-interactions",
title: "Drug interactions (common dangerous pairs)",
subtitle: "Many harms in Bhutanese practice come from combining common drugs: rifampicin making contraceptives and ARVs fail, metronidazole or cotrimoxazole sending the INR soaring, NSAIDs with ACE inhibitors and diuretics damaging kidneys, and sedatives piling up in older people. Ask about every medicine — including traditional remedies — and check before adding one.",
age: "All ages", specs: ["medicine"],
keywords: ["drug interactions","drug-drug interaction","enzyme inducer","enzyme inhibitor","rifampicin interactions","warfarin interactions","QT prolongation drugs","triple whammy","polypharmacy"],
related: ["adverse-drug-reactions","prescribing-renal-hepatic","warfarin-inr-management","digoxin-toxicity","lithium-toxicity","antiseizure-drug-toxicity","prescribing-pregnancy"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">High-risk interactions involve <b>narrow-margin drugs</b> (warfarin, digoxin, lithium, theophylline, methotrexate) combined with <b>enzyme inhibitors</b> (macrolides, fluconazole, ciprofloxacin, fluoxetine) or <b>inducers</b> (rifampicin, carbamazepine, phenytoin, phenobarbital) (Merck).${r(1)} Know all medicines; use fewest drugs; induction effects take ≥ 1 week (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Narrow</h4><p>Warfarin, digoxin.</p></div>
<div><h4>Inducers</h4><p>Rifampicin.</p></div>
<div><h4>Inhibitors</h4><p>Macrolides, azoles.</p></div>
<div><h4>Duplication</h4><p>Two sedatives.</p></div>
<div><h4>Ask</h4><p>Herbal too.</p></div>
<div><h4>Monitor</h4><p>After changes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>TB treatment (rifampicin), HIV ART, epilepsy drugs and warfarin for RHD are the commonest high-risk combinations in Bhutan ${LB.loc()}. Sowa Rigpa remedies are widely used — ask about them ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Mechanisms (Merck)", html: `
${tbl(["Type", "Example"], [["Pharmacokinetic — inhibition", "Clarithromycin ↑ statin"],["Pharmacokinetic — induction", "Rifampicin ↓ contraceptive"],["Pharmacodynamic", "Two sedatives"],["Duplication", "Two NSAIDs"]])}
` },

{ id: "patho", title: "CYP enzymes (Merck)", html: `
<p>Inhibitors raise levels of drugs metabolised by the liver; inducers lower them; grapefruit also inhibits.</p>
` },

{ id: "conflicts", title: "Checkers", html: `
<p>Use a reliable interaction checker or monograph — this page lists only common pairs (Merck).</p>
` },

{ id: "presentation", title: "Suspect when", html: `
<ul><li>Unexpected toxicity or treatment failure after a new drug (Merck).</li></ul>
` },

{ id: "ddx", title: "High-risk drugs (Merck)", html: `
${tbl(["Narrow margin", "Inhibitors", "Inducers"], [["Warfarin, digoxin, lithium, theophylline, methotrexate", "Clarithromycin, erythromycin, fluconazole, ciprofloxacin, fluoxetine, verapamil, diltiazem", "Rifampicin, carbamazepine, phenytoin, phenobarbital, efavirenz"]])}
` },

{ id: "invest", title: "Monitoring", html: `
<p>INR, drug levels, potassium, creatinine, ECG (QT) after changes ${LB.exp()}.</p>
` },

{ id: "staging", title: "Interaction checker", html: `
<p>Choose two medicines: the tool flags common dangerous pairs (Merck; expert). It is not a complete checker.</p>
<div class="calc" data-calc="ddichk"></div>
` },

{ id: "manage", title: "Principles (Merck)", html: `
<ul><li>Full medicine list including OTC and herbal.</li><li>Fewest drugs, lowest dose, shortest time.</li><li>Prefer wide-margin drugs.</li><li>Monitor after changes.</li></ul>
` },

{ id: "drugs", title: "Key pairs", html: `
${tbl(["Pair", "Effect"], [[dr("rifampicin") + " + " + dr("dolutegravir"), "Give dolutegravir twice daily " + LB.exp()],[dr("warfarin") + " + " + dr("metronidazole"), "INR ↑"],[dr("enalapril") + " + " + dr("ibuprofen"), "AKI"],[dr("tramadol") + " + " + dr("fluoxetine"), "Serotonin syndrome"]])}
` },

{ id: "populations", title: "Older adults", html: `
<p>Polypharmacy and reduced clearance magnify interactions (see prescribing-renal-hepatic).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Woman on pill starts TB treatment", "Contraceptive failure — IUD/injectable"],
["On warfarin, given metronidazole", "INR in 3 days"],
["Older man on enalapril, furosemide, starts diclofenac", "AKI risk — avoid"]])}
` },

{ id: "complications", title: "Harms", html: `
<p>Bleeding, toxicity, treatment failure, death (Merck).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Medication review at each visit ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adding a drug", [F.s("Full medicine list"), F.a, F.d("Narrow-margin drug or inducer/inhibitor?"), F.a, F.b([["Yes", F.e("Check, adjust, monitor")], ["No", F.e("Prescribe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Forgetting herbal remedies", "Hidden interactions", "Ask"],
["Not warning about pill failure on rifampicin", "Unplanned pregnancy", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name a strong inducer.", "Rifampicin (Merck).")}
${qa("Intern/MO", "Narrow-margin drugs?", "Warfarin, digoxin, lithium, theophylline (Merck).")}
${qa("Specialist", "Induction onset?", "≥ 1 week (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Drug interactions. <a href="https://www.merckmanuals.com/professional/clinical-pharmacology/factors-affecting-response-to-medications/drug-interactions" target="_blank" rel="noopener">merckmanuals.com</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Merck", "<span class='pass'>Read directly</span>", "Mechanisms, high-risk drugs"],
["Individual pairs", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "ddichk"]], "qc")}
` }
]
});
