/* Conservative kidney management (non-dialysis care) — NEW (batch N-257, 22 Dec 2026). Related: ckd-adult, dialysis-adult, palliative-care, advance-care-planning, anaemia-of-ckd, ckd-electrolytes, prescribing-renal-hepatic, frailty, dementia-adult, cancer-pain. Sources: no search run for this topic this batch — content recalled from KDIGO Controversies Conference on supportive care in CKD (Davison et al., Kidney Int 2015), NICE NG107 renal replacement therapy and conservative management (2018), UK Kidney Association/RSC guidance, Verberne 2016 and Carson 2009 cohort data (survival with CKM vs dialysis in elderly), and renal palliative care prescribing guidance, marked. Calculator: ckmcalc. */
registerPage({
id: "conservative-kidney-management",
title: "Conservative kidney management (non-dialysis care)",
subtitle: "Conservative kidney management (CKM) is planned, holistic, person-centred care for people with CKD stage 5 who choose not to have dialysis or transplant. It is not \"no treatment\". Consider it, and discuss it as an option, especially with: Older age (over 75–80); Frailty, multimorbidity, dementia; Poor functional status; Limited life expectancy; In these groups dialysis may offer little or no survival gain: in frail people over 80 with comorbidity, survival is often similar, with more hospital time. The surprise question (\"Would I be surprised if this patient died within 12 months?\") and prognostic tools help. Shared decision-making (KDIGO 2015 controversies, UKKA/NICE NG107): Early discussion of all options (dialysis, transplant, CKM); Explore values; involve family; revisit over time; Advance care planning; CKM continues all useful kidney care: BP control, diuretics for fluid, potassium management (diet, binders); Acidosis (sodium bicarbonate), anaemia (ESA or iron for symptoms); Mineral bone management only if it helps symptoms; Avoid nephrotoxins; dose-adjust drugs; Symptom control (common symptoms: fatigue, pruritus, breathlessness, pain, nausea, poor appetite, restless legs, low mood, insomnia): Pruritus: emollients; gabapentin low dose; difelikefalin is for dialysis patients; Nausea: haloperidol low dose; Pain: avoid morphine (metabolites accumulate); use fentanyl, buprenorphine, or oxycodone with care; Breathlessness: diuretics, opioids, fan; Plan for end of life: preferred place, anticipatory medicines (renal-safe), and recognising dying (rising creatinine, drowsiness, reduced oral intake).",
age: "Older and frail adults with CKD 5", specs: ["neph","pall"],
keywords: ["conservative kidney management","non-dialysis pathway","CKD stage 5 elderly frail","shared decision making dialysis","surprise question","renal supportive care","uraemic pruritus gabapentin","renal palliative care opioids fentanyl","morphine avoid CKD","advance care planning kidney","end of life kidney failure","dialysis survival benefit elderly"],
related: ["ckd-adult","dialysis-adult","palliative-care","anaemia-of-ckd","ckd-electrolytes","prescribing-renal-hepatic","frailty","dementia-adult","cancer-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Offer every person approaching CKD 5 an informed choice including conservative kidney management — especially frail, elderly or multimorbid people, in whom dialysis adds little survival and much burden; CKM keeps all helpful kidney care, manages symptoms (pruritus, breathlessness, nausea, pain with renal-safe opioids), and plans for end of life.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Frail, elderly.</p></div>
<div><h4>How</h4><p>Shared decisions.</p></div>
<div><h4>Continue</h4><p>BP, fluid, K.</p></div>
<div><h4>Itch</h4><p>Gabapentin low.</p></div>
<div><h4>Pain</h4><p>Not morphine.</p></div>
<div><h4>Plan</h4><p>End of life.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Haemodialysis capacity in Bhutan is limited to a few centres; for frail elderly patients far from dialysis, CKM with community and family support may best match their values — discuss early and document advance care plans ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A valid, active treatment choice ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Progressive uraemia, fluid and electrolyte derangement.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Age thresholds; survival comparisons are observational.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, itch, nausea, breathlessness, oedema, confusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Reversible AKI on CKD; depression; drug effects.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>eGFR trend, K, bicarbonate, Hb; frailty assessment; KFRE.</li></ul>
` },

{ id: "staging", title: "CKM decision tool", html: `
<p>Enter age, frailty and comorbidity: the tool frames the discussion.</p>
<div class="calc" data-calc="ckmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Kidney care + symptom care + ACP.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("sodium_bicarbonate")}; ${dr("epoetin")}; ${dr("haloperidol")} (nausea, low dose); gabapentin (itch); fentanyl/buprenorphine (pain).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: best interests, family.</li><li>Patients who later change mind: dialysis remains possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["88, CFS 7, eGFR 9, asks about dialysis", "Discuss CKM vs dialysis honestly"],["CKM patient with severe itch", "Emollients, low-dose gabapentin"],["Dying, on morphine, myoclonus", "Switch to fentanyl/alfentanil"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperkalaemia, fluid overload, uraemic symptoms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular CKM clinic; community palliative care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CKD 4–5 approaching", [F.s("Discuss all options"), F.a, F.d("Chooses CKM?"), F.b([["Yes", F.e("Kidney + symptom care, ACP")], ["No", F.e("Dialysis/transplant preparation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling CKM 'no treatment'", "Abandonment", "Active care"],["Morphine in CKD 5", "Toxicity", "Renal-safe opioids"],["Late discussion", "Crisis dialysis", "Early SDM"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is CKM?", "Planned non-dialysis kidney care.")}
${qa("Intern/MO", "Opioid to avoid?", "Morphine.")}
${qa("Specialist", "Who benefits least from dialysis?", "Frail elderly with comorbidity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Davison SN, et al. KDIGO supportive care in CKD (2015) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26221752/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">NICE NG107. Renal replacement therapy and conservative management (recalled). <a href="https://www.nice.org.uk/guidance/ng107" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Verberne WR, et al. CKM vs dialysis survival in elderly (2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27006438/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SDM, symptom care, survival data", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ckmcalc"]], "qc")}
` }
]
});
