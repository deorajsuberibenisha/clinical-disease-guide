/* Contrast-associated acute kidney injury (CA-AKI) — NEW (batch N-208, 22 Dec 2026). Related: aki-adult, ckd-adult, contrast-reactions, imaging-radiation-safety, dm-adult, hf-adult, sepsis-adult, iv-fluid-therapy, diabetic-kidney-disease, renal-function-tests. Sources (search summaries): Davenport MS, et al. Use of intravenous iodinated contrast media in patients with kidney disease: ACR–NKF consensus statements (Radiology 2020;294:660–668; RSNA doi 10.1148/radiol.2019192094; Kidney Med PMC7525144 and table 1; PubMed 31961246 and 33015613; Wisconsin radiology PDF; RSNA news Jan 2020): CA-AKI = any AKI within 48 h of contrast; CI-AKI = subset causally linked; IV normal saline prophylaxis indicated for non-dialysis eGFR &lt; 30 or AKI; may be considered at eGFR 30–44 in high-risk circumstances; not recommended eGFR ≥ 30 (ACR) vs KDIGO &lt; 45; CA-AKI risk ~5% (≥ 60), 10% (45–59), 15% (30–44), 30% (&lt; 30) using KDIGO stage I criteria (any AKI, not causation). Metformin rules (ACR manual), NAC/bicarbonate no benefit (PRESERVE), intra-arterial risk, dose minimisation, saline regimen, don't delay emergencies recalled, marked. Calculator: caakicalc. */
registerPage({
id: "contrast-associated-aki",
title: "Contrast-associated acute kidney injury (CA-AKI)",
subtitle: "Contrast-associated AKI (CA-AKI) is any AKI occurring within 48 hours of intravascular iodinated contrast. Contrast-induced AKI (CI-AKI) is the subset causally linked to the contrast. The ACR–NKF 2020 consensus says the true risk from modern IV contrast is much lower than once thought, and that withholding needed imaging causes harm. CA-AKI rates by baseline eGFR are about 5% at ≥ 60, 10% at 45–59, 15% at 30–44 and 30% below 30 mL/min/1.73 m², but much of this reflects background AKI. Main risk factors are eGFR < 30 or existing AKI, plus hypovolaemia, sepsis, high contrast dose, intra-arterial first-pass exposure, heart failure and diabetes with CKD. Prevention: IV isotonic saline prophylaxis is indicated for non-dialysis patients with eGFR < 30 or AKI. It may be considered at eGFR 30–44 in high-risk situations, and is not needed at eGFR ≥ 30 (KDIGO uses < 45). Use the lowest contrast dose, iso- or low-osmolar agents and avoid repeat studies within 48–72 hours. N-acetylcysteine and bicarbonate add no benefit. Withhold metformin after contrast only if eGFR < 30 or AKI, restarting after 48 hours if renal function is stable. Do not delay emergency imaging.",
age: "Adults", specs: ["neph","medicine","emerg"],
keywords: ["contrast-associated acute kidney injury","contrast nephropathy","contrast-induced AKI","iodinated contrast kidney","CT contrast eGFR 30","saline prophylaxis contrast","metformin contrast","ACR NKF consensus","N-acetylcysteine contrast","coronary angiography AKI","CA-AKI","CI-AKI"],
related: ["aki-adult","ckd-adult","contrast-reactions","imaging-radiation-safety","dm-adult","hf-adult","sepsis-adult","iv-fluid-therapy","diabetic-kidney-disease","renal-function-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CA-AKI = any AKI within 48 h of contrast; CI-AKI = causally linked subset;${r(1,2)} saline prophylaxis for eGFR &lt; 30 or AKI, consider at 30–44 if high risk, not needed ≥ 30.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>AKI &lt; 48 h.</p></div>
<div><h4>Risk</h4><p>eGFR &lt; 30, AKI.</p></div>
<div><h4>Prevent</h4><p>IV saline.</p></div>
<div><h4>Not needed</h4><p>eGFR ≥ 30.</p></div>
<div><h4>No benefit</h4><p>NAC, bicarbonate.</p></div>
<div><h4>Never</h4><p>Delay emergency CT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT is increasingly used at regional referral hospitals; check a recent creatinine for elective contrast studies in at-risk patients but never delay emergency CT (stroke, trauma, PE) for a creatinine result ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Fear of contrast causes harmful under-imaging ("renalism") ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Medullary hypoxia from vasoconstriction, direct tubular toxicity, increased viscosity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>eGFR threshold (ACR &lt; 30 vs KDIGO &lt; 45).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Creatinine rise within 48–72 h, peak 3–5 days; usually non-oliguric and recovers.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Atheroembolic disease (after angiography), sepsis, hypotension, nephrotoxic drugs, obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline eGFR (within 3 months stable; recent if AKI risk).</li><li>Creatinine at 48–72 h in high-risk patients.</li></ul>
` },

{ id: "staging", title: "CA-AKI tool", html: `
<p>Enter eGFR and risk factors: the tool gives risk and prophylaxis.</p>
<div class="calc" data-calc="caakicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Prophylaxis: IV 0.9% saline (e.g. 1 mL/kg/h 6–12 h before and after) if eGFR &lt; 30 or AKI.${r(1)}</li><li>Lowest dose, low/iso-osmolar contrast; space studies.</li><li>Hold nephrotoxins (NSAIDs); metformin per eGFR.</li><li>If CA-AKI: supportive AKI care; dialysis rarely.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")} (hold if eGFR &lt; 30/AKI); ${dr("furosemide")} (not for prevention); 0.9% saline (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis patients: no prophylaxis needed; coordinate dialysis only if volume issues.</li><li>Heart failure: individualise fluid volume.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Suspected PE, eGFR 25", "CTPA; saline if possible, don't delay"],["Elective CT, eGFR 40, no other risk", "No prophylaxis needed"],["Creatinine rise after angiography + livedo", "Consider cholesterol emboli"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent CKD (rare), dialysis (rare), longer stay.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Creatinine at 48–72 h if high risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Contrast study planned", [F.s("eGFR / AKI?"), F.a, F.d("eGFR &lt; 30 or AKI?"), F.b([["Yes", F.e("IV saline, lowest dose, recheck")], ["No", F.e("Proceed, no prophylaxis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cancelling needed CT", "Missed diagnosis", "Weigh benefit"],["NAC as prophylaxis", "No benefit", "Saline only"],["Stopping metformin for all", "Unnecessary", "Only eGFR &lt; 30/AKI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CA-AKI time window?", "Within 48 h.")}
${qa("Intern/MO", "Prophylaxis threshold (ACR)?", "eGFR &lt; 30 or AKI.")}
${qa("Specialist", "Does NAC help?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Davenport MS, et al. ACR–NKF consensus on IV iodinated contrast in kidney disease (Radiology 2020) (via search summary). <a href="https://pubs.rsna.org/doi/10.1148/radiol.2019192094" target="_blank" rel="noopener">RSNA</a></li>
<li id="ref-2">ACR–NKF consensus (Kidney Medicine, PMC7525144) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7525144" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, prophylaxis thresholds, risk figures, KDIGO difference", "<span class='warn'>Search summary</span>", "ACR–NKF"],["Metformin, NAC, saline regimen", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "caakicalc"]], "qc")}
` }
]
});
