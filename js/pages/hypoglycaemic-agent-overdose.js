/* Overdose of sulfonylureas, insulin and other glucose-lowering drugs — NEW (batch N-281, 22 Dec 2026). Related: hypoglycaemia-adult, poisoning-adult, poisoning-child, dm-adult, insulin-therapy-adult, metformin-lactic-acidosis, suicide-self-harm, potassium-adult, diabetes-older-adults, dm-child. Sources (search summaries): Royal Children's Hospital Melbourne Clinical Practice Guideline Oral hypoglycaemic poisoning (observe any child with possible sulfonylurea exposure 24 h; single 2 mg tablet can cause hypoglycaemia; hourly glucose ≥ 12 h after octreotide/dextrose stopped); Austin Health Sulphonylurea guideline 2023 (octreotide 50–100 mcg SC 6-hourly or 50 mcg IV then 25 mcg/h); Br J Clin Pharmacol 2016 review PMC4767194 (initial IV dextrose; observe 12 h after stopping); Glatstein M, et al. Octreotide for sulfonylurea poisoning (2012; PMID 23046209: reduced dextrose need, recurrence 22–50%); WA toxicology review (continuous dextrose stimulates insulin, rebound). Insulin overdose, other agents, dextrose doses and charcoal recalled, marked. Calculator: oralhypocalc. */
registerPage({
id: "hypoglycaemic-agent-overdose",
title: "Overdose of sulfonylureas, insulin and other glucose-lowering drugs",
subtitle: "Overdose of glucose-lowering drugs: intentional (self-harm), accidental (children taking a grandparent's tablets), or therapeutic error (wrong insulin dose, sulfonylurea with kidney failure or poor intake). Sulfonylureas (gliclazide, glibenclamide, glimepiride, glipizide): cause prolonged and recurrent hypoglycaemia by stimulating insulin release. Onset can be delayed up to 8–16 hours (later with modified-release forms), and effects may last days, especially with renal impairment. In young children a single tablet (e.g. one 2 mg glimepiride or a glibenclamide tablet) can cause hypoglycaemia (RCH Melbourne). Insulin overdose (usually by injection): hypoglycaemia lasting hours to days depending on the preparation (long-acting analogues prolonged), with hypokalaemia and sometimes hypophosphataemia. Meglitinides cause shorter hypoglycaemia. Metformin rarely causes hypoglycaemia but large overdose can cause severe lactic acidosis (see metformin-associated lactic acidosis). SGLT2 inhibitors, DPP-4 inhibitors and GLP-1 agonists rarely cause significant hypoglycaemia alone. Management: Check capillary glucose immediately and frequently (hourly). Treat hypoglycaemia with oral glucose if alert, or IV dextrose (e.g. 10% dextrose 2 mL/kg in children; 10% dextrose 150–200 mL or 50 mL of 50% in adults), then food or an infusion. Glucagon IM if no IV access (less effective with sulfonylureas or depleted glycogen); Sulfonylurea: octreotide is the antidote of choice (suppresses insulin release). Use it for any recurrent hypoglycaemia after initial dextrose. Adults 50–100 micrograms SC 6-hourly or 50 micrograms IV bolus then 25 micrograms/hour (Austin Health). Paediatric doses per local guideline. It reduces dextrose requirements and rebound, since continuous dextrose stimulates further insulin release; recurrence still occurs in 22–50%; Observe children with possible sulfonylurea exposure for 24 hours (hospital) with regular glucose checks; observe for at least 12 hours after octreotide and dextrose are stopped before discharge (RCH); Insulin: large dextrose requirements; monitor and replace potassium; consider surgical excision of the injection depot in massive overdose (rare); Activated charcoal for oral ingestions within 1 hour if airway protected; Psychiatric assessment after intentional overdose; review diabetes regimen and safe storage;",
age: "Children and adults", specs: ["emerg","endo","paeds"],
keywords: ["sulfonylurea overdose","insulin overdose","oral hypoglycaemic poisoning","octreotide antidote sulfonylurea","delayed hypoglycaemia gliclazide glibenclamide","one tablet can kill child sulfonylurea","recurrent rebound hypoglycaemia dextrose","observe 24 hours child sulfonylurea","hypokalaemia insulin overdose","glucagon less effective","metformin overdose lactic acidosis","self-harm diabetes medication"],
related: ["hypoglycaemia-adult","poisoning-adult","poisoning-child","dm-adult","insulin-therapy-adult","metformin-lactic-acidosis","suicide-self-harm","potassium-adult","diabetes-older-adults","dm-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glucose-lowering drug overdose causes prolonged, recurrent hypoglycaemia — check glucose hourly, give IV dextrose then feed, use octreotide for any recurrence after sulfonylurea ingestion (dextrose alone triggers rebound), admit children who may have swallowed even one sulfonylurea tablet for 24 h of observation, replace potassium after insulin overdose, and arrange psychiatric review after intentional overdose.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Check</h4><p>Glucose hourly.</p></div>
<div><h4>Treat</h4><p>IV dextrose.</p></div>
<div><h4>SU antidote</h4><p>Octreotide.</p></div>
<div><h4>Child</h4><p>1 tablet = admit.</p></div>
<div><h4>Observe</h4><p>24 h.</p></div>
<div><h4>Insulin</h4><p>Watch K+.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, glibenclamide and gliclazide are widely used — counsel families to store tablets out of children's reach; at BHUs give oral/IV glucose and refer any child who may have swallowed a sulfonylurea for 24-hour hospital observation; check octreotide availability at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Important cause of toxic hypoglycaemia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sulfonylureas close K-ATP channels → insulin release; octreotide inhibits via somatostatin receptor.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Octreotide first-line vs after recurrence; observation duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sweating, confusion, seizures, coma; may be delayed.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sepsis, alcohol, liver failure, adrenal insufficiency, insulinoma, factitious insulin use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, U&amp;E (K+, creatinine), lactate; insulin/C-peptide if unclear (exogenous insulin = low C-peptide).</li></ul>
` },

{ id: "staging", title: "Hypoglycaemic overdose tool", html: `
<p>Enter details: the tool suggests observation and treatment.</p>
<div class="calc" data-calc="oralhypocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dextrose, octreotide, observation, psychiatric review.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")}; ${dr("octreotide")}; ${dr("glucagon")}; ${dr("activated_charcoal")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly with CKD on SU: prolonged hypoglycaemia — admit.</li><li>Children: observe 24 h.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Toddler may have taken grandmother's gliclazide", "Admit 24 h, hourly glucose"],["Recurrent hypoglycaemia after 3 dextrose boluses", "Octreotide"],["Insulin glargine 1000 units self-injected", "Dextrose infusion, potassium, ICU"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, brain injury, arrhythmia (hypokalaemia), death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Mental health, diabetes regimen review, safe storage.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypoglycaemic drug overdose", [F.s("Glucose; dextrose if low"), F.a, F.d("Sulfonylurea + recurrent low?"), F.b([["Yes", F.e("Octreotide, admit, hourly glucose")], ["No", F.e("Observe (24 h child SU), feed, K+")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging after one normal glucose", "Delayed hypoglycaemia", "Observe 24 h"],["Repeated dextrose without octreotide", "Rebound", "Use octreotide"],["Ignoring potassium after insulin", "Arrhythmia", "Monitor K+"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antidote for sulfonylurea overdose?", "Octreotide.")}
${qa("Intern/MO", "Child observation time?", "24 hours.")}
${qa("Specialist", "Why does dextrose alone fail?", "Stimulates further insulin release (rebound).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCH Melbourne. Oral hypoglycaemic poisoning guideline (via search summary). <a href="https://www.rch.org.au/clinicalguide/guideline_index/Oral_Hypoglycaemic_Poisoning/" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-2">Glatstein M, et al. Octreotide for sulfonylurea poisoning (2012) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23046209/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Review of sulfonylurea poisoning management (Br J Clin Pharmacol 2016) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4767194" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Octreotide, observation, recurrence", "<span class='warn'>Search summary</span>", "RCH, Austin, reviews"],["Insulin overdose, dextrose doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "oralhypocalc"]], "qc")}
` }
]
});
