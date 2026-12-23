/* Sick day rules: medicines during acute illness — NEW (batch N-237, 22 Dec 2026). Related: aki-adult, ckd-adult, adrenal-insufficiency, long-term-steroid-therapy, dm-adult, dka-adult, metformin-lactic-acidosis, hf-adult, lithium-toxicity, polypharmacy-deprescribing. Sources (search summaries): Pharmacy Times sick-day counselling (Dec 2026): SADMANS = sulfonylureas, ACEi, diuretics, metformin, ARBs, NSAIDs, SGLT2i; resume 24–48 h after normal eating/drinking without doubling; diabetes source citing Diabetes Care 2022 consensus (doi 10.2337/dci22-0027): failing to restart is common error; Society for Endocrinology steroid sick day rules leaflet: carry Steroid Emergency Card, one-month reserve, higher dose with fever, double dose around surgery; UH Bristol and UHMB steroid sick day leaflets (double dose); Pituitary Foundation HC sick day rules (March 2025): adrenal crisis 100 mg IM/IV hydrocortisone then 200 mg IV over 24 h or 50 mg 6-hourly; BSPED AI card. Insulin sick-day details, steroid criteria (≥ 5 mg ≥ 4 weeks), lithium/DOAC, evidence debate recalled, marked. Calculator: sickcalc. */
registerPage({
id: "sick-day-rules",
title: "Sick day rules: medicines during acute illness",
subtitle: "During dehydrating illness (vomiting, diarrhoea, fever with sweats, poor oral intake), some medicines raise the risk of AKI, lactic acidosis, DKA or hypoglycaemia. Medication sick day rules (SADMANS): temporarily stop these if unable to eat or drink normally: Sulfonylureas (hypoglycaemia); ACE inhibitors and ARBs (AKI); Diuretics (AKI, dehydration); Metformin (lactic acidosis); NSAIDs (AKI); SGLT2 inhibitors (euglycaemic DKA, AKI); Restart 24–48 hours after eating and drinking normally (do not double missed doses). Failing to restart is a common error. Insulin (diabetes sick day): never stop insulin. Check glucose every 2–4 hours and ketones if glucose is over 14 mmol/L (type 1). Extra rapid-acting insulin by protocol (10–20% of the total daily dose if ketones are raised). Maintain fluids (sugary drinks if not eating). Seek help if vomiting persists, ketones are over 1.5–3, or there is drowsiness or breathlessness. Steroid sick day rules (adrenal insufficiency, or long-term glucocorticoids ≥ 5 mg prednisolone for ≥ 4 weeks): Fever or illness needing bed rest or antibiotics: double the usual daily glucocorticoid dose until recovered; Vomiting or unable to take tablets: hydrocortisone 100 mg IM, then attend hospital; Carry a Steroid Emergency Card and an emergency injection kit; Surgery and procedures need extra cover; Adrenal crisis: hydrocortisone 100 mg IV/IM, then 200 mg/24 h (or 50 mg 6-hourly), plus IV fluids; Others to consider holding: lithium (toxicity with dehydration), DOACs (bleeding with AKI, by renal function), digoxin, methotrexate, and gabapentinoids in AKI. Give written, individualised advice and a card. Debate continues about the evidence for SADMANS (potential harm from stopping cardioprotective drugs), so target high-risk patients (CKD, heart failure, older adults).",
age: "Adults (children with adrenal insufficiency noted)", specs: ["medicine","endo","neph"],
keywords: ["sick day rules","SADMANS","stop metformin when vomiting","ACE inhibitor sick day","SGLT2 inhibitor sick day DKA","restart medicines 24-48 h","insulin sick day ketones","steroid sick day rules double dose","steroid emergency card","hydrocortisone 100 mg IM","AKI prevention medicines","lithium dehydration"],
related: ["aki-adult","ckd-adult","adrenal-insufficiency","long-term-steroid-therapy","dm-adult","dka-adult","metformin-lactic-acidosis","hf-adult","lithium-toxicity","polypharmacy-deprescribing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">When unable to eat or drink: pause SADMANS (sulfonylureas, ACEi, diuretics, metformin, ARBs, NSAIDs, SGLT2i), restart 24–48 h after recovery; never stop insulin — check glucose and ketones; steroid users double the dose with fever and use IM hydrocortisone 100 mg if vomiting.${r(1,2,3)}</p>
<div class="glance">
<div><h4>SADMANS</h4><p>Pause.</p></div>
<div><h4>Restart</h4><p>24–48 h.</p></div>
<div><h4>Insulin</h4><p>Never stop.</p></div>
<div><h4>Ketones</h4><p>If glucose &gt; 14.</p></div>
<div><h4>Steroids</h4><p>Double.</p></div>
<div><h4>Vomiting</h4><p>IM hydrocortisone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diarrhoeal illness is common in Bhutan; give written sick day advice (in Dzongkha/English) to patients on metformin, ACE inhibitors and diuretics, and an emergency steroid card to those on long-term prednisolone ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Simple rules prevent AKI, DKA and adrenal crisis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypovolaemia plus drug effects on renal perfusion, glucose and cortisol needs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence base for SADMANS.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Vomiting, diarrhoea, fever, reduced intake.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Not applicable.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>U&amp;E, glucose, ketones when unwell.</li></ul>
` },

{ id: "staging", title: "Sick day tool", html: `
<p>Tick medicines and features: the tool gives advice.</p>
<div class="calc" data-calc="sickcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pause, hydrate, restart.${r(1)}</li><li>Steroid and insulin rules.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")}; ${dr("enalapril")}; ${dr("furosemide")}; ${dr("hydrocortisone_iv")}; ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD/HF/older adults: highest benefit.</li><li>Children with AI: BSPED card.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["On empagliflozin, vomiting", "Stop SGLT2i, check ketones"],["Prednisolone 10 mg, fever 39", "Take 20 mg until well"],["Addison's, vomiting twice", "IM hydrocortisone 100 mg, hospital"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, DKA, adrenal crisis, hypoglycaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Check U&amp;E after severe illness; confirm restart.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dehydrating illness", [F.s("Eating/drinking?"), F.a, F.d("Able?"), F.b([["Yes", F.e("Continue medicines")], ["No", F.e("Pause SADMANS; insulin/steroid rules")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping insulin", "DKA", "Continue"],["Not restarting ACEi in HF", "Decompensation", "Restart plan"],["Not doubling steroids", "Adrenal crisis", "Card"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "SADMANS?", "Sulfonylureas, ACEi, diuretics, metformin, ARBs, NSAIDs, SGLT2i.")}
${qa("Intern/MO", "Restart when?", "24–48 h after eating/drinking normally.")}
${qa("Specialist", "Steroid dose with fever?", "Double.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pharmacy Times. Counselling on sick day medication rules (via search summary). <a href="https://www.pharmacytimes.com/view/4-steps-for-counseling-patients-on-sick-day-medication-rules" target="_blank" rel="noopener">Pharmacy Times</a></li>
<li id="ref-2">Society for Endocrinology. Steroid sick day rules (via search summary). <a href="https://www.endocrinology.org/media/2rnpslyh/steroid-sick-day-rules.pdf" target="_blank" rel="noopener">SfE</a></li>
<li id="ref-3">Pituitary Foundation. Hydrocortisone sick day rules (2025) (via search summary). <a href="https://pituitary.org.uk/app/uploads/2025/04/HC-sick-day-rules-March-25.pdf" target="_blank" rel="noopener">Pituitary Foundation</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SADMANS, restart, steroid card/doses", "<span class='warn'>Search summary</span>", "Pharmacy/SfE"],["Insulin rules, steroid criteria, lithium", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sickcalc"]], "qc")}
` }
]
});
