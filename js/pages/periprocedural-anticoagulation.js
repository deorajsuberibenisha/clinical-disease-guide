/* Periprocedural management of anticoagulants and antiplatelets — NEW (batch N-237, 22 Dec 2026). Related: doac-management, warfarin-inr-management, perioperative-care, af-adult, vte-adult, valvular-heart-disease, acs-adult, spinal-anaesthesia, bleeding-adult, coagulation-tests. Sources (search summaries): Douketis JD, et al. Perioperative management of antithrombotic therapy: ACCP guideline (Chest 2022;162:e207; PubMed 35964704; CHEST press release; ACP Hospitalist; AFP 2023 summary): strong recommendation against heparin bridging in AF on warfarin; suggest against bridging for VKA with mechanical valve or VTE for elective surgery (except high risk); DOAC stop 1–2 days before (dabigatran 1–4 days); resume ~24 h after low/moderate and 48–72 h after high bleed-risk procedures; minimal-bleed procedures continue VKA/antithrombotic; aspirin generally continued; P2Y12 inhibitors held before surgery; AAO eyenet; PMC10927368. Warfarin 5-day hold, INR check, vitamin K, BRIDGE/PAUSE trial names, clopidogrel/prasugrel days, stent timing, reversal agents recalled, marked. Calculator: periopacalc. */
registerPage({
id: "periprocedural-anticoagulation",
title: "Periprocedural management of anticoagulants and antiplatelets",
subtitle: "Weigh two risks: the procedure's bleeding risk (minimal, low/moderate, high) and the patient's thrombotic risk. High thrombotic risk includes: A mechanical mitral valve, or older-generation valves; Stroke or TIA within 3 months; VTE within 3 months, or severe thrombophilia; AF with CHA₂DS₂-VASc ≥ 7 (or recent stroke); A coronary stent within the last 3–6 months (antiplatelets); Warfarin (ACCP 2022): Minimal-bleed procedures (dental, cataract, minor skin): continue; Others: stop 5 days before. Check INR the day before (under 1.5; give oral vitamin K 1–2 mg if above). Restart the evening of or the day after surgery at the usual dose; Bridging with LMWH is NOT recommended for AF or VTE (BRIDGE trial: more bleeding, no fewer strokes). Consider it only for very high risk: mechanical mitral valve, very recent stroke or VTE; DOACs (PAUSE-based; no bridging): Low/moderate bleed risk: omit 1 day before (last dose 2 days before for dabigatran with CrCl under 50); High bleed risk or neuraxial anaesthesia: omit 2 days before (dabigatran 2–4 days by renal function); Resume 24 hours after low-risk procedures, 48–72 hours after high-risk ones; Antiplatelets: Aspirin: usually continue (stop 7 days before only for very high bleed-risk procedures, e.g. intracranial, spinal, prostate); Clopidogrel or ticagrelor: stop 5 days before; prasugrel 7 days before; After a recent stent, defer elective surgery (6 months for DES if possible). Otherwise continue aspirin and involve cardiology. Never stop DAPT within 1 month of a stent; Emergency surgery: warfarin reversal with vitamin K and PCC. DOAC reversal with idarucizumab (dabigatran) or andexanet/PCC (factor Xa inhibitors) if available. Post-op VTE prophylaxis until therapeutic anticoagulation resumes.",
age: "Adults", specs: ["medicine","surg"],
keywords: ["periprocedural anticoagulation","perioperative warfarin","stop warfarin 5 days","bridging not recommended BRIDGE","DOAC interruption PAUSE","resume DOAC 24 48-72 h","stop clopidogrel 5 days","aspirin continue surgery","dental extraction anticoagulant","neuraxial anaesthesia DOAC","mechanical valve bridging","ACCP 2022 perioperative antithrombotic"],
related: ["doac-management","warfarin-inr-management","perioperative-care","af-adult","vte-adult","valvular-heart-disease","acs-adult","spinal-anaesthesia","bleeding-adult","coagulation-tests"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Minimal-bleed procedures: continue anticoagulants. Warfarin: stop 5 days, INR &lt; 1.5, no bridging for AF/VTE (bridge only very high risk). DOACs: omit 1 day (low risk) or 2 days (high risk), longer for dabigatran with renal impairment; resume at 24 h or 48–72 h. Aspirin: continue; clopidogrel/ticagrelor: stop 5 days.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Warfarin</h4><p>Stop 5 days.</p></div>
<div><h4>Bridging</h4><p>Rarely.</p></div>
<div><h4>DOAC low</h4><p>Omit 1 day.</p></div>
<div><h4>DOAC high</h4><p>Omit 2 days.</p></div>
<div><h4>Aspirin</h4><p>Continue.</p></div>
<div><h4>P2Y12</h4><p>Stop 5 days.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Warfarin with INR monitoring is the main anticoagulant in Bhutan; for dental extractions continue warfarin if INR is in range and use local haemostatic measures (tranexamic mouthwash) — avoid unnecessary LMWH bridging ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Balance bleeding against thrombosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Drug half-lives determine interruption intervals.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bridging in mechanical valves and recent VTE.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — planning.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>INR, creatinine clearance, FBC.</li></ul>
` },

{ id: "staging", title: "Periprocedural tool", html: `
<p>Choose drug and tick features: the tool gives a plan.</p>
<div class="calc" data-calc="periopacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stratify risks; follow interruption schedule.${r(1,2)}</li><li>Resume with VTE prophylaxis bridge.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")}; ${dr("apixaban")}; ${dr("dabigatran")}; ${dr("clopidogrel")}; ${dr("enoxaparin")}; ${dr("vitamin_k")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Renal impairment: longer dabigatran hold.</li><li>Neuraxial: follow regional anaesthesia guidance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Mechanical mitral valve, bowel resection", "Stop warfarin, LMWH bridge"],["Apixaban, colonoscopy with polypectomy", "Omit 1 day before (low/mod) or 2 days for large polyps"],["DES 3 weeks ago, needs hernia repair", "Defer surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bleeding, stroke, stent thrombosis, VTE.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>INR check after restart.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Elective procedure on anticoagulant", [F.s("Bleed risk?"), F.a, F.d("Minimal?"), F.b([["Yes", F.e("Continue")], ["No", F.e("Interrupt per drug; bridge only very high risk")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Bridging AF patients", "Bleeding", "No bridge"],["Stopping DAPT soon after stent", "Stent thrombosis", "Cardiology"],["Stopping warfarin for tooth extraction", "Stroke risk", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Warfarin stop?", "5 days before.")}
${qa("Intern/MO", "Apixaban before low-risk procedure?", "Omit 1 day.")}
${qa("Specialist", "BRIDGE trial result?", "Bridging increased bleeding without reducing stroke.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Douketis JD, et al. ACCP perioperative antithrombotic guideline (2022) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35964704/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AFP. Perioperative management of antithrombotic medications (2023) (via search summary). <a href="https://www.aafp.org/afp/2023/0800/practice-guidelines-perioperative-management-antithrombotic-medi" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">ACP Hospitalist. New periop antithrombotic guideline (via search summary). <a href="https://acphospitalist.acponline.org/archives/2022/08/17/free/new-guideline-released-on-periop-management-of-antithrombotic-therapy.htm" target="_blank" rel="noopener">ACP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["No bridging, DOAC hold/resume, aspirin", "<span class='warn'>Search summary</span>", "ACCP 2022"],["Warfarin 5 days, P2Y12 days, stents, reversal", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "periopacalc"]], "qc")}
` }
]
});
