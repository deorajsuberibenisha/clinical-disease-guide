/* Hypoglycaemia in adults (diabetic and non-diabetic) — NEW (batch N-208, 22 Dec 2026). Related: dm-adult, hypo-child, perioperative-diabetes, coma-adult, alcohol-intoxication, adrenal-insufficiency, bariatric-surgery-aftercare, neuroendocrine-tumours, sepsis-adult, ckd-adult. Sources (search summaries): JBDS-IP The hospital management of hypoglycaemia in adults with diabetes mellitus (2018/2021/2023 revisions; Diabetes Times PDF; Scribd JBDS 2021) and local adaptations (NNUH guideline and traffic-light algorithm; CEM Scotland adult hypoglycaemia; Swansea Bay CID208 2022; NHS Tayside TAM530; NHS Lothian algorithm; MKUH quick reference): conscious — 15–20 g quick-acting carbohydrate (glucose tablets, 150–200 mL juice), retest after 10–15 min; repeat up to 3 times if &lt; 4.0; IV 100 mL 20% or 200 mL 10% glucose over 15 min; glucagon 1 mg IM if no IV access; glucagon may take 15 min, ineffective in malnutrition, severe liver disease, sulfonylurea-induced and repeated hypoglycaemia; then 20 g long-acting carbohydrate; 10%/20% glucose preferred to 50%; stop IV insulin. ADA levels, Whipple triad, non-diabetic work-up, octreotide, impaired awareness recalled, marked. Calculator: hypocalc. */
registerPage({
id: "hypoglycaemia-adult",
title: "Hypoglycaemia in adults (diabetic and non-diabetic)",
subtitle: "Hypoglycaemia in adults is a blood glucose below 4.0 mmol/L in people with diabetes (\"4 is the floor\"). ADA levels: level 1 < 3.9 mmol/L (70 mg/dL); level 2 < 3.0 mmol/L (54 mg/dL), clinically significant; level 3 severe, needing assistance. It is most often caused by insulin or sulfonylureas, with missed meals, exercise, alcohol, renal impairment or weight loss as precipitants. Symptoms are autonomic (sweating, tremor, palpitations, hunger) then neuroglycopenic (confusion, behaviour change, seizures, coma). Elderly people and those with impaired awareness may have no warning. JBDS treatment for a conscious patient who can swallow: 15–20 g quick-acting carbohydrate (e.g. 150–200 mL fruit juice or glucose tablets), recheck after 10–15 minutes and repeat up to 3 times, then give long-acting carbohydrate. If unconscious, fitting or nil by mouth: IV 10% glucose 200 mL (or 20% glucose 100 mL) over 15 minutes, or glucagon 1 mg IM if no IV access. Glucagon is less effective with sulfonylureas, liver disease or malnutrition. Sulfonylurea hypoglycaemia needs admission with a glucose infusion (octreotide for refractory cases). In people without diabetes, confirm Whipple's triad, then investigate with glucose, insulin, C-peptide, beta-hydroxybutyrate and a sulfonylurea screen during an episode. Causes include drugs, alcohol, critical illness, adrenal insufficiency, insulinoma, post-bariatric surgery and factitious insulin use.",
age: "Adults", specs: ["endo","emerg","medicine"],
keywords: ["hypoglycaemia adult","low blood sugar","hypo treatment 15-20 g","IV glucose 10%","glucagon 1 mg","sulfonylurea hypoglycaemia","impaired awareness of hypoglycaemia","Whipple triad","insulinoma","non-diabetic hypoglycaemia","level 2 hypoglycaemia","JBDS hypoglycaemia"],
related: ["dm-adult","hypo-child","perioperative-diabetes","coma-adult","adrenal-insufficiency","bariatric-surgery-aftercare","neuroendocrine-tumours","sepsis-adult","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Conscious: 15–20 g quick-acting carbohydrate, retest 10–15 min, repeat up to 3 times;${r(1,2)} unconscious: 200 mL 10% or 100 mL 20% glucose IV over 15 min, or glucagon 1 mg IM;${r(2)} glucagon less effective with sulfonylureas, liver disease, malnutrition.${r(2)}</p>
<div class="glance">
<div><h4>Define</h4><p>&lt; 4.0 mmol/L.</p></div>
<div><h4>Conscious</h4><p>15–20 g sugar.</p></div>
<div><h4>Unconscious</h4><p>IV 10% glucose.</p></div>
<div><h4>No IV</h4><p>Glucagon 1 mg.</p></div>
<div><h4>Then</h4><p>Long-acting carb.</p></div>
<div><h4>SU</h4><p>Admit.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Glucometers and 10%/25% dextrose are available at all hospitals and most BHUs; glucagon may not be. Teach families to give sugar/juice and recognise symptoms; review glibenclamide use in older people and those with CKD ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Severe hypoglycaemia increases falls, arrhythmia, dementia risk and mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Insulin excess relative to glucose supply; counter-regulation (glucagon, adrenaline) blunted in long-standing diabetes → impaired awareness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>20% glucose volume (75 vs 100 mL).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sweating, tremor, palpitations, hunger, anxiety; confusion, slurred speech, focal signs, seizures, coma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stroke, seizure, intoxication, sepsis, psychiatric presentation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Capillary glucose; confirm lab glucose if unclear.</li><li>Diabetes: review insulin/SU, renal function, alcohol, meals.</li><li>Non-diabetic (during episode): glucose, insulin, C-peptide, β-hydroxybutyrate, SU screen, cortisol.</li></ul>
` },

{ id: "staging", title: "Hypo tool", html: `
<p>Enter glucose and state: the tool gives treatment.</p>
<div class="calc" data-calc="hypocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conscious: 15–20 g quick-acting carbohydrate; retest 10–15 min.${r(2)}</li><li>Unconscious/NBM: IV 10% glucose 200 mL or 20% 100 mL; glucagon 1 mg IM if no IV.${r(2)}</li><li>Follow with long-acting carbohydrate; do not omit insulin in type 1.${r(2)}</li><li>SU: admit, glucose infusion, monitor 24 h+; octreotide if refractory.</li><li>Review cause; adjust regimen; driving advice.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")}; ${dr("glucagon")}; ${dr("octreotide")}; ${dr("thiamine")} (alcohol/malnutrition); ${dr("hydrocortisone_iv")} (adrenal crisis).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/CKD: avoid glibenclamide; relax targets.</li><li>Alcohol: thiamine; glucagon ineffective.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Glibenclamide overdose", "Admit, glucose infusion, octreotide"],["Recurrent hypos in type 1", "Impaired awareness — specialist, CGM"],["Non-diabetic with hypo", "Whipple triad, insulin/C-peptide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, coma, arrhythmia, falls, brain injury, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hypo review; education; driving rules.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Glucose &lt; 4.0", [F.s("Can swallow safely?"), F.a, F.d("Conscious?"), F.b([["Yes", F.e("15–20 g carb, retest 10–15 min")], ["No", F.e("IV 10% glucose / glucagon 1 mg")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["50% glucose routinely", "Extravasation injury", "10%/20%"],["Discharging SU hypo", "Recurrence", "Admit"],["Omitting insulin after hypo (type 1)", "DKA", "Continue, adjust"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Hypo threshold in diabetes?", "&lt; 4.0 mmol/L.")}
${qa("Intern/MO", "First treatment if conscious?", "15–20 g quick-acting carbohydrate.")}
${qa("Specialist", "Why admit SU hypo?", "Prolonged action; recurrence.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">JBDS. Hospital management of hypoglycaemia in adults with diabetes (via search summary). <a href="https://diabetestimes.co.uk/wp-content/uploads/2018/03/JBDS_HypoGuideline.pdf-FINAL-08.03.181.pdf" target="_blank" rel="noopener">JBDS</a></li>
<li id="ref-2">NNUH. Hypoglycaemia in adults with diabetes (via search summary). <a href="https://www.nnuh.nhs.uk/publication/download/hypoglycaemia-in-adults-with-diabetes-mellitus" target="_blank" rel="noopener">NNUH</a></li>
<li id="ref-3">CEM Scotland. Adult hypoglycaemia (via search summary). <a href="https://www.cem.scot.nhs.uk/adult/hypoglycaemia.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["JBDS treatment steps, glucagon caveats", "<span class='warn'>Search summary</span>", "JBDS/NHS"],["ADA levels, non-diabetic work-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypocalc"]], "qc")}
` }
]
});
