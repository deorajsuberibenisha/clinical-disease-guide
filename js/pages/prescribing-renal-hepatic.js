/* Prescribing in kidney and liver disease (and older adults) — NEW (batch N-116, 15 Dec 2026).
   Related: ckd-adult, aki-adult, cirrhosis-adult, dili-adult, older-people-health, adverse-drug-reactions, prescribing-pregnancy.
   Sources read: Merck Manual Professional, Drug excretion (renal handling; renal excretion falls with age — clearance at 80 years about half that
   at 30) and Drug metabolism (first-pass; liver disease e.g. cirrhosis, neonates and older adults lower metabolism; CYP450 induction and
   inhibition; drugs metabolised by CYP450 accumulate in older adults). Merck Adverse drug reactions (decreased clearance in renal or hepatic
   impairment causes ADRs; narrow therapeutic index). Cockcroft–Gault formula (standard). Bhutan STG 2024 (drug notes in chapters). Marked:
   specific drug thresholds and doses (expert; check the drug monograph). No image used. */
registerPage({
id: "prescribing-renal-hepatic",
title: "Prescribing in kidney and liver disease",
subtitle: "Kidney or liver disease — and simply being old — lets many drugs build up to toxic levels. Estimate creatinine clearance before prescribing renally cleared drugs, reduce or avoid sedatives and NSAIDs in liver disease, and recheck when the patient's kidneys change.",
age: "Adults", specs: ["medicine", "neph", "gi"],
keywords: ["renal dosing", "dose adjustment kidney", "creatinine clearance", "Cockcroft-Gault", "prescribing in CKD", "hepatic impairment prescribing", "liver disease drugs", "nephrotoxic drugs", "drug dosing elderly", "eGFR drug dose"],
related: ["ckd-adult", "aki-adult", "cirrhosis-adult", "dili-adult", "older-people-health", "adverse-drug-reactions", "prescribing-pregnancy"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Reduced clearance in kidney or liver impairment causes adverse drug reactions, especially with narrow-therapeutic-index drugs (Merck).${r(1)} <b>Renal clearance at 80 is about half that at 30</b> (Merck).${r(2)} Estimate creatinine clearance (Cockcroft–Gault); in liver disease avoid sedatives and NSAIDs ${LB.exp()}.</p>
<div class="glance">
<div><h4>Kidney</h4><p>CrCl first.</p></div>
<div><h4>Liver</h4><p>No sedatives.</p></div>
<div><h4>Old</h4><p>Half clearance.</p></div>
<div><h4>AKI</h4><p>Reassess daily.</p></div>
<div><h4>NSAIDs</h4><p>Avoid both.</p></div>
<div><h4>Monograph</h4><p>Check dose.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Creatinine is available at all hospitals; many district patients are older with CKD from diabetes/hypertension ${LB.loc()}. Gentamicin, metformin, NSAIDs and traditional/herbal medicines are common causes of harm ${LB.loc()}. Each Drug library monograph lists renal/hepatic notes.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Which drugs matter", html: `
${tbl(["Kidney", "Liver"], [
["Metformin, nitrofurantoin, gabapentin", "Opioids, benzodiazepines (encephalopathy)"],
["Gentamicin, vancomycin, aciclovir", "NSAIDs (bleeding, renal failure)"],
["Enoxaparin, digoxin, lithium", "Paracetamol (lower max dose)"],
["Co-trimoxazole, allopurinol, morphine", "Hepatotoxic: isoniazid, methotrexate, valproate"]])}
<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Pharmacokinetics (Merck)", html: `
<ul>
<li>Renal: filtration and secretion fall with CKD and age ${r(2)}.</li>
<li>Liver: CYP450 metabolism falls in cirrhosis, neonates and older adults; first-pass reduced so oral bioavailability rises ${r(2)}.</li>
<li>Low albumin raises free drug ${LB.exp()}.</li>
</ul>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["CrCl vs eGFR for dosing", "Cockcroft–Gault (labels)", "eGFR (practical)", "CrCl for narrow-index drugs and extremes of weight " + LB.exp()]])}
` },

{ id: "presentation", title: "When to think of it", html: `<ul><li>Older, frail, low weight, CKD, AKI, cirrhosis, jaundice, many medicines, new confusion or falls ${LB.exp()}.</li></ul>` },

{ id: "ddx", title: "Toxicity clues", html: `
${tbl(["Drug", "Toxicity"], [
["Gabapentin", "Drowsiness, falls"],
["Morphine", "Sedation, myoclonus"],
["Metformin", "Lactic acidosis"],
["Gentamicin", "Deafness, AKI"],
["Digoxin", "Nausea, arrhythmia"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "Use"], [
["Creatinine, weight", "CrCl"],
["Bilirubin, albumin, INR", "Liver severity (Child–Pugh)"],
["Drug levels", "Gentamicin, digoxin, lithium"]])}` },

{ id: "staging", title: "Renal/hepatic dosing tool", html: `
<p>Enter age, weight, sex and creatinine: the tool calculates creatinine clearance and flags common adjustments.</p>
<div class="calc" data-calc="renaldose"></div>
` },

{ id: "manage", title: "Practical rules", html: `
<ul>
<li>Start low, go slow; extend interval for renally cleared antibiotics ${LB.exp()}.</li>
<li>Avoid nephrotoxic combinations (NSAID + ACEi + diuretic) ${LB.exp()}.</li>
<li>Liver: ${dr("paracetamol")} max 2–3 g/day; avoid sedatives; ${dr("lactulose")} if encephalopathy risk in cirrhosis, not in <a href="#/d/acute-liver-failure-adult">acute liver failure</a> ${LB.exp()}.</li>
<li>Recalculate when creatinine changes.</li>
</ul>
` },

{ id: "drugs", title: "Common adjustments (check monograph)", html: `
${tbl(["Drug", "Adjustment"], [
[dr("metformin"), "Reduce at CrCl 30–45; stop < 30"],
[dr("nitrofurantoin"), "Avoid < 45"],
[dr("gabapentin"), "Reduce dose"],
[dr("enoxaparin"), "1 mg/kg once daily if < 30"],
[dr("gentamicin"), "Extend interval; levels"],
[dr("morphine"), "Reduce; prefer alternatives in severe CKD"],
[dr("digoxin"), "Reduce; levels"]])}
<p>${LB.exp()}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults", "Halved clearance (Merck)"],
["Neonates", "Immature metabolism (Merck)"],
["Dialysis", "Specialist dosing " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["82-year-old, 45 kg, creatinine 110", "CrCl ~ 28 — adjust despite 'normal' creatinine"],
["Cirrhosis with back pain", "Paracetamol low dose; avoid NSAIDs"],
["AKI on gentamicin", "Stop or level-guided"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Drug accumulation, falls, delirium, AKI, bleeding, encephalopathy ${LB.exp()}.</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Recheck creatinine after starting nephrotoxic or renally cleared drugs ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Prescribing check", [F.s("Kidney/liver disease or age > 65?"), F.a, F.e("CrCl; liver severity"), F.a, F.e("Adjust per monograph; review")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Trusting 'normal' creatinine in the old", "Low muscle mass", "Calculate CrCl"],
["Full-dose gabapentin in CKD", "Falls, coma", "Reduce"],
["Sedatives in cirrhosis", "Encephalopathy", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Formula for CrCl?", "Cockcroft–Gault: (140 − age) × weight × constant ÷ creatinine.")}
${qa("Intern/MO", "Clearance at 80 vs 30?", "About half (Merck).")}
${qa("Specialist", "Why does oral bioavailability rise in cirrhosis?", "Reduced first-pass metabolism and shunting (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Adverse drug reactions. <a href="https://www.merckmanuals.com/professional/clinical-pharmacology/concepts-in-pharmacotherapy/adverse-drug-reactions" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional Version. Drug excretion; Drug metabolism. <a href="https://www.merckmanuals.com/professional/clinical-pharmacology/pharmacokinetics/drug-excretion" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron 1976;16:31.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck pharmacokinetics, ADR", "<span class='pass'>Read directly</span>", "Principles"],
["Drug-specific thresholds", "<span class='warn'>Expert opinion</span>", "Check monograph"],
["Calculator", "<span class='pass'>Tested</span>", "renaldose"]], "qc")}` }
]
});
