/* Vancomycin nephrotoxicity — NEW (batch N-462, 22 Dec 2026). Related: aki-adult, ckd-adult, amr-stewardship, mrsa-infection, clostridioides-difficile, sepsis-adult, cisplatin-nephrotoxicity, linezolid-toxicity, ototoxicity, drug-induced-liver-injury. Sources (search summaries): revised consensus guideline of ASHP, IDSA, PIDS and SIDP 2020, PubMed 32227354 (move away from trough-based dosing; area-under-the-curve to minimum inhibitory concentration target of 400 to 600 assuming a broth microdilution minimum inhibitory concentration of 1 mg/L; trough monitoring linked to more nephrotoxicity; area-under-the-curve-guided dosing as the most accurate and optimal approach); meta-analysis PubMed 32658968 (odds ratio 0.53, 95% confidence interval 0.32 to 0.89 for nephrotoxicity with area-under-the-curve monitoring) and a 2019 meta-analysis (odds ratio 0.68, confidence interval 0.46 to 0.99), both of small studies; the superseded 2009 guideline's trough target of 15 to 20 mg/L; Japanese consensus guideline agreeing, Chinese guideline treating both approaches equally. Piperacillin-tazobactam was not addressed in the results. The framing as attributable and avoidable with its three contributors, the emphasis on the piperacillin-tazobactam interaction and the choice of second agent, the first-week non-oliguric reversible course and its risk factors including obesity and dose, the monitoring substitute where area-under-the-curve is unavailable, and the alternative agents recalled, marked. Calculator: vancnephcalc. */
registerPage({
id: "vancomycin-nephrotoxicity",
title: "Vancomycin nephrotoxicity",
subtitle: "Consensus guideline and meta-analyses (via search summary): the 2020 revised consensus guideline from the American Society of Health-System Pharmacists, the Infectious Diseases Society of America, the Pediatric Infectious Diseases Society and the Society of Infectious Diseases Pharmacists moved away from trough-based dosing, recommending an area-under-the-curve to minimum inhibitory concentration target of 400 to 600 for serious methicillin-resistant Staphylococcus aureus infections assuming a broth microdilution minimum inhibitory concentration of 1 mg/L, since recent toxicodynamic studies have linked trough monitoring to more nephrotoxicity, and its authors conclude that area-under-the-curve-guided dosing and monitoring is the most accurate and optimal way to manage vancomycin therapy in these cases; a meta-analysis of trough-guided versus area-under-the-curve-guided monitoring found a lower risk of nephrotoxicity with the latter, odds ratio 0.53 with a 95% confidence interval of 0.32 to 0.89, and an earlier 2019 meta-analysis also reported lower acute kidney injury with area-under-the-curve monitoring, odds ratio 0.68 with a confidence interval of 0.46 to 0.99, though those studies were small and the authors called for further investigation; the 2009 guideline it replaced recommended trough concentrations of 15 to 20 mg/L as a surrogate, the Japanese consensus guideline reached a similar conclusion, and the Chinese guideline still gives trough-guided and area-under-the-curve-guided dosing equal standing; nothing in the results addressed piperacillin-tazobactam. Recalled: the reason this chapter matters on a general ward is that vancomycin nephrotoxicity is usually ATTRIBUTABLE AND AVOIDABLE rather than unlucky, and the three avoidable contributors are a trough chased upward without regard to total exposure, a concurrently prescribed nephrotoxin, and a dose that was never reduced when the creatinine began to climb; the interaction that deserves the most emphasis is with PIPERACILLIN-TAZOBACTAM, where the combination carries a substantially higher rate of acute kidney injury than vancomycin with cefepime or meropenem, so in a patient needing both Gram-positive and antipseudomonal cover the choice of the second agent is a real clinical decision rather than a formulary detail; the second practical point is that the creatinine rise is typically seen in the FIRST WEEK, is usually non-oliguric and reversible if the drug is stopped or reduced, and is more likely with courses beyond 7 days, doses above about 4 grams a day, obesity, and pre-existing renal impairment, so a weight-based dose in a heavy patient should be capped and reviewed rather than escalated; the monitoring that prevents harm where area-under-the-curve calculation is unavailable is daily creatinine with a trough kept at the LOWER end of any target range together with an explicit review of every other nephrotoxic drug, rather than trough-chasing; and the alternative to remember is that where renal function is already poor or the target cannot be met safely, teicoplanin, daptomycin or linezolid may be substituted depending on the site of infection.",
age: "Adults, children", specs: ["id","neph","medicine"],
keywords: ["vancomycin nephrotoxicity","area under the curve 400 to 600","stop chasing the trough","piperacillin-tazobactam combination","rise in the first week","cap the dose in obesity","review every other nephrotoxin","teicoplanin or linezolid alternative"],
related: ["aki-adult","ckd-adult","amr-stewardship","mrsa-infection","clostridioides-difficile","sepsis-adult","cisplatin-nephrotoxicity","linezolid-toxicity","ototoxicity","drug-induced-liver-injury"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Usually attributable and AVOIDABLE: a trough chased upward, a second nephrotoxin, and a dose never reduced as the creatinine climbed. Target the area under the curve at 400 to 600 rather than chasing troughs. The combination with PIPERACILLIN-TAZOBACTAM carries more kidney injury than with cefepime or meropenem, so the second agent is a real decision.${r(1,2)}</p>
<div class="glance">
<div><h4>Target</h4><p>AUC 400-600.</p></div>
<div><h4>Stop</h4><p>Trough chasing.</p></div>
<div><h4>Beware</h4><p>Pip-tazo.</p></div>
<div><h4>When</h4><p>First week.</p></div>
<div><h4>Cap</h4><p>Dose in obesity.</p></div>
<div><h4>Swap</h4><p>If function poor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where area-under-the-curve calculation may be unavailable, keep the trough at the LOWER end of any target range, check creatinine daily, and review every other nephrotoxic drug explicitly rather than chasing the level upward. If both Gram-positive and antipseudomonal cover are needed, prefer meropenem or cefepime over piperacillin-tazobactam alongside ${dr("vancomycin")}, and consider ${dr("linezolid")} or teicoplanin where renal function is already poor ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Dose- and exposure-related kidney injury from vancomycin ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Proximal tubular oxidative injury and cast formation related to total exposure rather than peak; concurrent nephrotoxins and hypoperfusion compound it.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Guidelines differ on whether trough and area-under-the-curve dosing are equivalent, and the supporting studies are small.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>A non-oliguric creatinine rise, usually in the FIRST WEEK of treatment, often reversible on stopping or reducing the dose.</li><li>Risk with courses beyond 7 days, doses above about 4 grams a day, obesity, pre-existing renal impairment and concurrent nephrotoxins.</li><li>Concurrent piperacillin-tazobactam substantially increases the rate.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sepsis-associated acute kidney injury", "Hypotension, the infection itself"],["Acute interstitial nephritis", "Eosinophilia, rash, urinary white cells"],["Other nephrotoxin", "Aminoglycoside, contrast, non-steroidal"],["Pre-renal injury", "Responds to fluid, low fractional sodium excretion"],["Obstruction", "Ultrasound"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Daily creatinine and urine output; area-under-the-curve estimation where available, otherwise a trough at the LOWER end of target.</li><li>Review the total daily dose against weight, with a cap in obesity.</li><li>List every other nephrotoxic drug and the need for each.</li></ul>
` },

{ id: "staging", title: "Vancomycin exposure tool", html: `
<p>Enter dose, weight, creatinine, trough and day of treatment: the tool judges exposure and risk.</p>
<div class="calc" data-calc="vancnephcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Target an area under the curve of 400 to 600 rather than a high trough; area-under-the-curve-guided monitoring reduced nephrotoxicity in meta-analysis.${r(1,2)}</li><li>Reduce or stop ${dr("vancomycin")} as the creatinine rises; do not escalate to meet a trough.</li><li>Stop or substitute concurrent nephrotoxins; prefer cefepime or meropenem to piperacillin-tazobactam alongside it.</li><li>Substitute teicoplanin, daptomycin or ${dr("linezolid")} according to the site of infection where the target cannot be met safely.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Review aminoglycosides, non-steroidals, contrast and diuretics during treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obese patients: cap the dose and review rather than escalating.</li><li>Pre-existing renal impairment: consider an alternative agent from the start.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Trough below target, creatinine rising", "Do not escalate — reassess exposure and nephrotoxins"],["Both pip-tazo and vancomycin needed", "Change the second agent if possible"],["No area-under-the-curve service", "Lower-end trough, daily creatinine, nephrotoxin review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute kidney injury, need for renal replacement, treatment interruption, chronic kidney disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine until recovery; document the episode and the safe alternative for future use.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Creatinine rising on vancomycin", [F.s("Review total daily dose against weight, exposure target, day of treatment and every other nephrotoxic drug"), F.a, F.d("Exposure above target or a second nephrotoxin present?"), F.b([["Yes", F.e("Reduce or stop vancomycin, remove or swap the other nephrotoxin, consider an alternative agent")], ["No", F.e("Consider sepsis-associated injury, interstitial nephritis or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Chasing a high trough", "Exposure-related injury", "Target the area under the curve"],["Pairing with piperacillin-tazobactam by default", "Higher injury rate", "Choose cefepime or meropenem"],["Not reducing as creatinine climbs", "Avoidable injury", "Review the dose daily"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which monitoring target is now preferred?", "Area under the curve of 400 to 600.")}
${qa("Intern/MO", "Which combination raises the risk most?", "Vancomycin with piperacillin-tazobactam.")}
${qa("Specialist", "When does the injury usually appear?", "In the first week, non-oliguric and often reversible.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Revised consensus guideline on therapeutic monitoring of vancomycin (via search summary). <a href="https://www.pubmed.ncbi.nlm.nih.gov/32227354/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Trough versus area-under-the-curve guided monitoring: meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32658968/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2020 consensus target and move from troughs, the minimum inhibitory concentration assumption, meta-analysis odds ratios, the superseded trough target, differing national guidelines", "<span class='warn'>Search summary</span>", "ASHP/IDSA 2020"],["Framing as avoidable with its three contributors, emphasis on piperacillin-tazobactam and the second agent, first-week course and risk factors, monitoring substitute, alternative agents", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vancnephcalc"]], "qc")}
` }
]
});
