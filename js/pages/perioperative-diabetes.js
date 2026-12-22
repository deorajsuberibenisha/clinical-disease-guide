/* Diabetes and surgery (perioperative diabetes management) — NEW (batch N-167, 22 Dec 2026). Related: dm-adult, perioperative-care, dka-adult, hypo-adult, steroid-induced-hyperglycaemia, aki-adult, iv-fluid-therapy, postoperative-fever, diabeticfoot-adult. Sources (search summaries): CPOC Perioperative care of people with diabetes undergoing elective and emergency surgery (March 2021; updated 2023): pragmatic HbA1c &lt; 69 mmol/mol (8.5%) before elective surgery where safe; glucose 6–12 mmol/L (PMC8813019). SBUHB adaptation: take non-insulin meds except SGLT2i. AAFP 2026 perioperative diabetes review. Metformin hold rules, SGLT2i stop 2–3 days before (ertugliflozin 4), insulin reductions (long-acting 80% evening before), VRIII criteria (missed &gt; 1 meal, type 1 without basal, poor control), first on list recalled, marked. Calculator: periopdm. */
registerPage({
id: "perioperative-diabetes",
title: "Diabetes and surgery (perioperative diabetes management)",
subtitle: "People with diabetes have more complications after surgery. Optimise glucose before elective surgery (HbA1c ideally below 69 mmol/mol, 8.5%), put them first on the list, adjust tablets and insulin the day before and on the day, and keep glucose at about 6–12 mmol/L. Stop SGLT2 inhibitors beforehand to avoid euglycaemic DKA. Use variable-rate insulin when fasting is prolonged or control is poor.",
age: "Adults", specs: ["surg","medicine","endo"],
keywords: ["perioperative diabetes","diabetes surgery","diabetes and surgery","VRIII","variable rate insulin infusion","sliding scale","SGLT2 inhibitor surgery","euglycaemic DKA surgery","insulin before surgery","metformin before surgery","HbA1c before surgery"],
related: ["dm-adult","perioperative-care","dka-adult","hypo-adult","steroid-induced-hyperglycaemia","aki-adult","iv-fluid-therapy","postoperative-fever","diabeticfoot-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HbA1c &lt; 69 mmol/mol (8.5%) before elective surgery where safe;${r(1,2)} glucose 6–12 mmol/L;${r(2)} withhold SGLT2 inhibitors.${r(3)}</p>
<div class="glance">
<div><h4>Before</h4><p>HbA1c &lt; 8.5%.</p></div>
<div><h4>List</h4><p>First on list.</p></div>
<div><h4>SGLT2i</h4><p>Stop days before.</p></div>
<div><h4>Basal</h4><p>Reduce ~20%, keep.</p></div>
<div><h4>Target</h4><p>6–12 mmol/L.</p></div>
<div><h4>VRIII</h4><p>&gt; 1 missed meal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many patients present for emergency surgery with undiagnosed or poorly controlled diabetes — check glucose and HbA1c in all adults before surgery ${LB.loc()}. VRIII requires infusion pumps and hourly glucose checks; where pumps are unavailable, use subcutaneous basal insulin with correction doses and frequent monitoring ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Diabetes increases surgical infection, AKI, MI and length of stay; both hyper- and hypoglycaemia are harmful ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Surgical stress hormones raise glucose; fasting and insulin cause hypoglycaemia; SGLT2 inhibitors with fasting can cause euglycaemic DKA.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Glucose target 6–10 vs 6–12 mmol/L; SGLT2i stop timing.${r(2,3)}</p>
` },

{ id: "presentation", title: "Pre-operative assessment", html: `
<ul><li>Type of diabetes, medicines, HbA1c (within 3 months), complications (renal, cardiac, autonomic neuropathy).</li><li>Plan: first on list, short fast, written medicine plan.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stress hyperglycaemia without diabetes; undiagnosed diabetes; DKA presenting as acute abdomen (treat DKA first).</p>
` },

{ id: "invest", title: "Day-before and day-of plan", html: `
${tbl(["Medicine", "Day before", "Day of surgery (1 missed meal)"], [["Metformin", "Take", "Omit if more than one meal missed or contrast/AKI risk"],["Sulfonylurea", "Take", "Omit morning dose"],["SGLT2 inhibitor", "Stop 2–3 days before (or day before minor)", "Omit; restart when eating"],["DPP-4i / GLP-1 RA", "Take", "Usually take (check GLP-1 for aspiration/fasting)"],["Long-acting basal insulin", "Reduce ~20%", "Reduce ~20%"],["Premixed insulin", "Take", "Halve morning dose"],["Short-acting insulin", "Take", "Omit with missed meal"]])}
` },

{ id: "staging", title: "Perioperative plan tool", html: `
<p>Enter regimen and surgery details: the tool builds a plan.</p>
<div class="calc" data-calc="periopdm"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Monitor capillary glucose hourly in theatre and recovery; 6–12 mmol/L.${r(2)}</li><li>VRIII with glucose-containing fluid (e.g. 0.45% saline + 5% glucose + KCl) if: more than one missed meal, type 1 without basal, poorly controlled, emergency surgery ${LB.exp()}.</li><li>Continue basal insulin alongside VRIII in type 1.</li><li>Hypoglycaemia &lt; 4 mmol/L: treat promptly (IV glucose if fasting).</li><li>Restart usual medicines when eating; check ketones if SGLT2i restarted early.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("insulin_soluble")} (VRIII); ${dr("insulin_nph")}; ${dr("metformin")}; ${dr("dapagliflozin")} (stop before surgery); ${dr("dextrose")}; ${dr("kcl")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type 1: never omit basal insulin; risk of DKA.</li><li>Day-case: shortest fast, early discharge with glucose plan.</li><li>Emergency surgery: check ketones and gas; treat DKA before theatre if possible.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Elective hernia repair, HbA1c 9.8%", "Defer and optimise if safe"],["On dapagliflozin, emergency laparotomy, glucose 9, ketones 4", "Euglycaemic DKA — DKA protocol"],["Type 1 on pump, minor surgery", "Diabetes team plan; keep basal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoglycaemia, DKA/HHS, wound infection, AKI, cardiovascular events.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Discharge with medicine plan; review glycaemic control after recovery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetic patient for surgery", [F.s("HbA1c, regimen, length of fast"), F.a, F.d("&gt; 1 missed meal, type 1 without basal, or poor control?"), F.b([["Yes", F.e("VRIII + glucose/KCl fluid; continue basal")], ["No", F.e("Adjust tablets/insulin; hourly CBG; first on list")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping all insulin in type 1", "DKA", "Keep basal"],["Continuing SGLT2i with fasting", "Euglycaemic DKA", "Stop days before"],["Sliding scale alone for days", "Swings", "Basal + correction"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pragmatic HbA1c target before elective surgery?", "&lt; 69 mmol/mol (8.5%).")}
${qa("Intern/MO", "Which drug risks euglycaemic DKA?", "SGLT2 inhibitors.")}
${qa("Specialist", "When to use VRIII?", "More than one missed meal, type 1 without basal, poor control, emergency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Centre for Perioperative Care. Perioperative care of people with diabetes undergoing surgery, 2021 (via search summary). <a href="https://cpoc.org.uk/sites/cpoc/files/documents/2021-05/CPOC-Diabetes-Guideline2021.pdf" target="_blank" rel="noopener">CPOC</a></li>
<li id="ref-2">Perioperative diabetes review summarising CPOC (PMC8813019) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8813019" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Swansea Bay UHB. Perioperative management of diabetes guideline (Oct 2023) (via search summary). <a href="https://sbuhb.nhs.wales/files/freedom-of-information-disclosure-log-2025/january/25-a-056-cid126-a-perioperative-management-of-diabetes-guideline-revised-october-2023-redacted-pdf/" target="_blank" rel="noopener">SBUHB</a></li>
<li id="ref-4">Perioperative management of diabetes. Am Fam Physician 2026 (via search summary). <a href="https://www.aafp.org/afp/2026/1200/perioperative-management-diabetes" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HbA1c, glucose target, SGLT2i hold", "<span class='warn'>Search summary</span>", "CPOC/PMC/SBUHB"],["Medicine table, VRIII criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "periopdm"]], "qc")}
` }
]
});
