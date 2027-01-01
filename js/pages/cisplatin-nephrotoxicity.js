/* Cisplatin nephrotoxicity — NEW (batch N-461, 22 Dec 2026). Related: aki-adult, ckd-adult, familial-hypomagnesaemia, nasopharyngeal-cancer, testicular-cancer, cancer-survivorship, oncology-emergencies, methotrexate-toxicity, bleomycin-lung-toxicity, compartment-syndrome-limb. Sources (search summaries): systematic review of hydration methods, PubMed 37995306 (all six studies of duration and volume favouring short hydration; seven of nine electrolyte studies finding magnesium supplementation reduced risk; recommendation of short-duration low-volume outpatient hydration with magnesium and selective mannitol forced diuresis); eviQ guidance (shared sodium and water channels in the outer medulla with cisplatin-induced magnesium depletion enhancing nephrotoxicity; monitoring urine output through hydration; preventing salt wasting with magnesium and potassium; no good evidence for diuretics); Oncology Nursing Society review (monitor magnesium and replace as needed); a consensus statement doubting the role of magnesium and restricting intravenous magnesium to below-normal levels, and advising against dextrose-based hydration. Sources are reviews and national guidance and recommendations vary. The polyuric tubular pattern and the false reassurance of good urine output, the refractory hypomagnesaemia with dependent hypokalaemia and hypocalcaemia, the delayed creatinine rise and the function that matters before the next cycle, the practical prevention package including carboplatin substitution, and the incomplete reversibility recalled, marked. Calculator: cisnephcalc. */
registerPage({
id: "cisplatin-nephrotoxicity",
title: "Cisplatin nephrotoxicity",
subtitle: "Systematic review and national guidance (via search summary): nephrotoxicity is the main dose-limiting toxicity, and a systematic review found that all six studies investigating duration and amount of volume of hydration found that a short-hydration scheme resulted in less nephrotoxicity than a longer hydration scheme, while seven of nine articles evaluating the role of electrolytes found that magnesium supplementation reduced the risk, one review recommending short-duration, low-volume, outpatient hydration with magnesium supplementation and mannitol forced diuresis in selected patients; the mechanism given is that cisplatin and magnesium affect the same sodium and water channels in the outer medulla, leading to magnesium depletion induced by cisplatin, and this depletion can enhance the nephrotoxicity; monitoring advice is to monitor magnesium levels and give magnesium if necessary, and to monitor urine output throughout hydration before and after the infusion while preventing salt wasting with magnesium and potassium supplementation; a dissenting consensus statement holds that numerous basic and clinical studies make it doubtful about the role of magnesium in prevention and recommends intravenous magnesium only when serum levels are below normal; there is no good evidence that diuretics provide any added benefit, and hydration with dextrose does not attenuate the nephrotoxicity and should be avoided; the sources are reviews and national guidance rather than a single international guideline and the magnesium recommendation varies. Recalled: the feature that distinguishes this injury from ordinary acute kidney injury, and the reason it is so often mismanaged, is that cisplatin damages the TUBULES rather than reducing perfusion, so the classic picture is not oliguria but POLYURIA with profound electrolyte wasting, and a patient whose urine output is good can be losing renal function steadily while the team is reassured by the chart; the electrolyte pattern is the clue and should be looked for deliberately — a persistently low magnesium that will not correct with oral replacement, often with hypokalaemia and hypocalcaemia that resolve only when the magnesium is restored, since hypomagnesaemia causes refractory hypokalaemia and hypocalcaemia through its effect on potassium channels and parathyroid hormone release; the time course matters because the creatinine rise is DELAYED, typically appearing 7 to 10 days after the dose and often after discharge, so the patient who seemed well on the ward returns with established injury, and the renal function that matters for dose decisions is the one measured before the NEXT cycle rather than at discharge; the practical prevention is short low-volume hydration with magnesium and potassium added routinely, avoidance of dextrose-based fluid and of diuretics, withholding nephrotoxic co-prescriptions including non-steroidals, contrast and aminoglycosides around the dose, and substitution of carboplatin where renal function is borderline; and the injury is often only partly reversible, so magnesium wasting and a reduced filtration rate can persist for years, which belongs in survivorship care.",
age: "Adults", specs: ["onc","neph"],
keywords: ["cisplatin nephrotoxicity","polyuric tubular injury not oliguria","refractory hypomagnesaemia","creatinine rises 7 to 10 days later","short low-volume hydration with magnesium","avoid dextrose and diuretics","check function before the next cycle","often only partly reversible"],
related: ["aki-adult","ckd-adult","familial-hypomagnesaemia","nasopharyngeal-cancer","testicular-cancer","cancer-survivorship","oncology-emergencies","methotrexate-toxicity","bleomycin-lung-toxicity","compartment-syndrome-limb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">This is TUBULAR injury, so the picture is POLYURIA with electrolyte wasting, not oliguria — a good urine output reassures wrongly. Look for a low magnesium that will not correct orally, with hypokalaemia and hypocalcaemia that resolve only when magnesium is restored. The creatinine rise is DELAYED to 7 to 10 days, so the function that matters is the one before the NEXT cycle.${r(1,2)}</p>
<div class="glance">
<div><h4>Urine</h4><p>High, not low.</p></div>
<div><h4>Clue</h4><p>Low magnesium.</p></div>
<div><h4>Rise</h4><p>Day 7 to 10.</p></div>
<div><h4>Fluid</h4><p>Short, saline.</p></div>
<div><h4>Avoid</h4><p>Dextrose, diuretics.</p></div>
<div><h4>Later</h4><p>Partly permanent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, give short low-volume saline hydration with magnesium and potassium added routinely rather than long pre-hydration, avoid dextrose-based fluid and diuretics, and hold non-steroidals, contrast and aminoglycosides around the dose. Check creatinine and magnesium BEFORE the next cycle, not only at discharge, and consider carboplatin where renal function is borderline ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The dose-limiting toxicity of cisplatin; a tubular injury ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Accumulation in proximal tubular cells causes direct injury; cisplatin and magnesium share sodium and water channels in the outer medulla, so magnesium depletion follows and itself worsens the nephrotoxicity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The role of magnesium prophylaxis is disputed between a systematic review and a consensus statement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>POLYURIA with salt and magnesium wasting rather than oliguria; good urine output despite falling function.</li><li>Refractory hypomagnesaemia with hypokalaemia and hypocalcaemia that correct only after magnesium is restored.</li><li>A creatinine rise delayed to about 7 to 10 days after the dose, often after discharge.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pre-renal acute kidney injury", "Oliguria, responds to fluid, low fractional sodium excretion"],["Obstructive uropathy", "Hydronephrosis on ultrasound"],["Tumour lysis syndrome", "Urate, phosphate and potassium rise after treatment"],["Contrast-associated injury", "Temporal relation to contrast"],["Other tubulopathy or drug effect", "Aminoglycosides, non-steroidals"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine and electrolytes INCLUDING magnesium before each cycle, not only at discharge.</li><li>Urine output monitoring through hydration before and after the infusion.</li><li>Calculated glomerular filtration rate for dose decisions; urine electrolytes where wasting is unclear.</li></ul>
` },

{ id: "staging", title: "Cisplatin nephrotoxicity tool", html: `
<p>Enter creatinine, magnesium, potassium and day since dose: the tool identifies tubular injury and sets prevention.</p>
<div class="calc" data-calc="cisnephcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Short-duration, low-volume saline hydration with magnesium and potassium supplementation; ${dr("mannitol")} forced diuresis in selected patients only.${r(1,2)}</li><li>Avoid dextrose-based hydration, which does not attenuate the injury, and avoid diuretics, for which there is no good evidence of benefit.</li><li>Replace magnesium intravenously where oral replacement fails, and correct potassium and calcium AFTER magnesium.</li><li>Hold nephrotoxic co-prescriptions around the dose; consider carboplatin where renal function is borderline.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Non-steroidals, contrast and aminoglycosides around the dose compound the injury.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients already with reduced filtration: substitute carboplatin.</li><li>Survivors: magnesium wasting and reduced filtration may persist for years.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Good urine output, rising creatinine", "Expected — this is tubular, not pre-renal"],["Potassium will not correct", "Correct the magnesium first"],["Normal creatinine at discharge", "Recheck before the next cycle"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute kidney injury, chronic kidney disease, persistent magnesium and potassium wasting, treatment delay or dose reduction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function and magnesium in survivorship care; lifelong awareness of nephrotoxic exposures.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Rising creatinine after cisplatin", [F.s("Check magnesium, potassium and calcium with creatinine; review urine output, fluids used and nephrotoxic co-prescriptions"), F.a, F.d("Polyuria with magnesium wasting?"), F.b([["Yes", F.e("Cisplatin tubular injury: intravenous magnesium then potassium and calcium, saline hydration, hold nephrotoxins, reconsider carboplatin")], ["No", F.e("Consider pre-renal, obstructive or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Reassured by urine output", "Function falls regardless", "Watch creatinine and magnesium"],["Correcting potassium first", "It will not hold", "Correct magnesium first"],["Dextrose hydration or diuretics", "No benefit, possible harm", "Use short low-volume saline"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Oliguria or polyuria?", "Polyuria, with electrolyte wasting.")}
${qa("Intern/MO", "When does creatinine rise?", "About 7 to 10 days after the dose.")}
${qa("Specialist", "Why does potassium not correct?", "Because the magnesium is low.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hydration methods for cisplatin-containing chemotherapy: systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37995306/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Nephrotoxicity associated with cisplatin: prevention and treatment (via search summary). <a href="https://www.eviq.org.au/clinical-resources/supporting-documents/184-nephrotoxicity-associated-with-cisplatin" target="_blank" rel="noopener">eviQ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Short versus long hydration evidence, magnesium evidence and the dissenting view, shared channel mechanism, monitoring advice, lack of benefit from diuretics and dextrose", "<span class='warn'>Search summary</span>", "Systematic review/eviQ"],["Polyuric tubular pattern and false reassurance, refractory hypomagnesaemia with dependent electrolytes, delayed creatinine rise and timing of assessment, prevention package with carboplatin substitution, incomplete reversibility", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cisnephcalc"]], "qc")}
` }
]
});
