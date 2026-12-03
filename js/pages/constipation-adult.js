/* Constipation — adults. NEW disease (batch N-8, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Constipation (reviewed Apr 2026, updated Oct 2026; red flags, evaluation,
   laxative classes, faecal impaction) read in browser; AGA–ACG 2023 guideline on pharmacological management of chronic idiopathic
   constipation (Chang et al., Gastroenterology 2023 — recommendations 1–10, PMC10542656); Rome IV bowel disorders (Lacy 2016,
   citation); Bhutan STG 2024 (constipation covered only for children, §12.4.2; hypothyroidism lists constipation); Bhutan NEML 2025
   (lactulose 10 g/15 mL, senna 15 mg, glycerin suppository 4 g, magnesium hydroxide 400 mg; no macrogol/PEG, ispaghula or bisacodyl).
   NICE CKS constipation is UK-only — not accessed. */
registerPage({
id: "constipation-adult",
title: "Constipation — Adults",
subtitle: "Hard, infrequent or difficult-to-pass stools are common, especially with low-fibre diets, little water, older age, pregnancy and medicines such as opioids and iron. Look for red flags that point to cancer or obstruction, stop constipating drugs, add fibre and fluid, then use laxatives in a sensible order — and clear an impaction before anything else",
age: "Adults", specs: ["gi", "medicine", "surg"],
keywords: ["constipation", "chronic constipation", "functional constipation", "chronic idiopathic constipation", "faecal impaction", "fecal impaction", "overflow diarrhoea", "opioid-induced constipation", "laxatives", "lactulose", "senna", "glycerin suppository", "ispaghula", "polyethylene glycol", "macrogol", "bisacodyl", "Rome IV", "defecatory disorder", "red flags", "colorectal cancer"],
related: ["constipation-child", "ibs-adult", "haemorrhoids-adult", "thyroid-adult", "calcium-adult", "palliative-care", "lgib-adult", "acute-abdomen-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most adult constipation is functional — related to diet, fluid, activity and habit — or caused by medicines. A small number have a serious cause such as colorectal cancer or obstruction. The job is to spot those few, then treat the rest simply and step by step.</p>
<div class="glance">
<div><h4>Red flags</h4><p>Weight loss, blood in stool, anaemia, <b>new constipation after 50</b>, severe pain, vomiting, distension (Merck).</p></div>
<div><h4>Check drugs</h4><p>Opioids, iron, calcium, antacids, anticholinergics, verapamil, amitriptyline, ondansetron.</p></div>
<div><h4>First</h4><p>Fibre 15–20 g/day (vegetables, fruit, whole grains), fluid, activity, unhurried toilet time after breakfast.</p></div>
<div><h4>Laxatives (NEML)</h4><p>${dr("lactulose", "Lactulose")} 15–30 mL daily; add ${dr("senna", "senna")} 15 mg at night; ${dr("glycerin_supp", "glycerin suppository")} for rescue.</p></div>
<div><h4>Impaction</h4><p>Clear it first: enemas, then manual disimpaction if needed; then regular laxatives.</p></div>
<div><h4>Opioids</h4><p>Start a laxative with every regular opioid — stimulant + softener.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 covers constipation only in children (§12.4.2) and lists it as a symptom of hypothyroidism and other conditions. NEML 2025 has <b>lactulose 10 g/15 mL</b>, <b>senna 15 mg</b>, <b>glycerin suppositories 4 g</b> and magnesium hydroxide 400 mg; <b>polyethylene glycol (macrogol), ispaghula and bisacodyl are not listed</b>. Colonoscopy is available at JDWNRH and regional referral hospitals. Traditional diets rich in rice with few vegetables and low water intake in cold weather add to the problem. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Group", "Examples"], [
["<b>Functional</b> (commonest)", "Low fibre, low fluid, inactivity, ignoring the urge, travel; irritable bowel syndrome with constipation"],
["<b>Medicines</b>", "Opioids (morphine, tramadol, codeine), iron, calcium and aluminium antacids, anticholinergics, tricyclics, antipsychotics, verapamil, diuretics, ondansetron"],
["<b>Structural</b>", "<b>Colorectal cancer</b>, strictures (diverticular, ischaemic), anal fissure or haemorrhoids (pain avoidance), rectocele, pelvic floor dysfunction"],
["<b>Metabolic / endocrine</b>", "Hypothyroidism, hypercalcaemia, hypokalaemia, diabetes, pregnancy, uraemia"],
["<b>Neurological</b>", "Parkinson's disease, spinal cord injury, multiple sclerosis, stroke, dementia"],
["<b>Acute</b>", "Bowel obstruction, ileus, bed rest after surgery"]])}
<p>Merck;${r(1)} Rome IV defines functional constipation by symptom pattern over at least 3 months.${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Constipation", [F.s("Slow colonic transit (low fibre, drugs, hypothyroidism)"), F.a, F.s("More water absorbed → hard small stools"), F.a, F.e("Straining, incomplete emptying"), F.a, F.s("Or: outlet problem — pelvic floor does not relax (defecatory disorder)"), F.a, F.e("Impaction → overflow 'diarrhoea' around hard faeces"), F.a, F.ok("Fibre and osmotic laxatives soften and bulk; stimulants increase movement")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "AGA–ACG 2023", "Merck 2026", "Bhutan NEML reality", "This guide"], [
["First step", "Fibre supplement (conditional), especially psyllium", "Fibre 15–20 g/day; brief osmotic trial", "No ispaghula on NEML — dietary fibre", "Diet fibre + fluid first"],
["Osmotic laxative", "PEG strongly recommended; magnesium oxide (conditional); lactulose if OTC agents fail (conditional — more bloating)", "Osmotic agents safe for regular use", "Lactulose only (PEG not listed)", "Lactulose; magnesium hydroxide if kidneys normal"],
["Stimulant", "Bisacodyl/picosulfate short-term or rescue (strong); senna (conditional)", "Bisacodyl effective rescue", "Senna 15 mg; no bisacodyl", "Senna at night"],
["Newer agents", "Linaclotide, plecanatide, prucalopride, lubiprostone if OTC agents fail", "Listed", "None available", "Refer if refractory"],
["Colonoscopy", "—", "Most patients without a clear cause, and all with red flags", "Available at referral hospitals", "Red flags or age 50+ with new symptoms"]])}
<p>AGA–ACG 2023;${r(2)} Merck.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>Rome IV functional constipation (2 or more, for 3 months, started 6 months ago)</h3>
<ul><li>Straining in more than a quarter of bowel movements.</li><li>Lumpy or hard stools in more than a quarter.</li><li>Sense of incomplete evacuation, or of blockage, in more than a quarter.</li><li>Manual help needed in more than a quarter.</li><li>Fewer than 3 spontaneous bowel movements a week.</li></ul>
<p>Loose stools rarely present without laxatives; not enough criteria for IBS.${r(3)}</p>
${box("red", "Red flags — investigate (Merck)", `<ul><li>Severe or persistent abdominal pain; distended, tympanitic abdomen; vomiting</li><li>Blood in the stool; iron-deficiency anaemia</li><li>Weight loss</li><li>Severe constipation of recent onset or worsening in older adults</li><li>Family history of colorectal cancer or IBD</li></ul>`)}
<h3>Examine</h3>
<ul><li>Abdomen (distension, masses, faecal loading), anus and rectum (fissure, haemorrhoids, impacted stool, rectal mass, sphincter tone, straining pattern).</li><li>Thyroid signs, neurological signs.</li></ul>
<h3>The typical patient</h3>
<p>Aum Dema, 68, has been constipated for 3 weeks since starting tramadol for knee pain and calcium for her bones. She passes small hard stools every 4–5 days. No weight loss or bleeding; Hb normal. <b>Drug-induced constipation</b>: switch tramadol to paracetamol where possible, review the calcium, increase vegetables and water, lactulose 15 mL twice daily plus senna 15 mg at night, review in 2 weeks.</p>
` },

{ id: "ddx", title: "Patterns to recognise", html: `
${tbl(["Pattern", "Points to"], [
["Recent change in an older adult, blood or anaemia", "<b>Colorectal cancer</b> — colonoscopy"],
["Tense, tympanitic abdomen, vomiting, no flatus", "Bowel obstruction — surgical emergency"],
["Watery leakage in a frail, bed-bound person", "Faecal impaction with overflow"],
["Pain with altered bowel habit, relieved by defecation", "IBS with constipation"],
["Straining, sense of blockage, digital help", "Defecatory (pelvic floor) disorder"],
["Started with a new drug", "Medication"],
["Tiredness, cold intolerance, weight gain", "Hypothyroidism"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Clear functional or drug cause, no red flags, under about 50"],
["Full blood count, glucose, calcium, TSH, creatinine/electrolytes", "Chronic or unexplained constipation (Merck)"],
["Plain abdominal X-ray (erect and supine)", "Suspected obstruction or impaction"],
["Colonoscopy", "Red flags; new constipation over 50; no clear cause (Merck)"],
["Anorectal function tests", "Specialist, suspected defecatory disorder"]])}
` },

{ id: "staging", title: "Constipation step plan", html: `
<p>Answer the questions to get the next step using NEML laxatives.</p>
<div class="calc" data-calc="constipplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Exclude red flags and treat causes</h3>
<ul><li>Refer red flags for colonoscopy or surgery. Stop or reduce constipating drugs. Treat hypothyroidism, hypercalcaemia, hypokalaemia.</li></ul>
<h3>2. Lifestyle</h3>
<ul><li>Fibre 15–20 g/day from vegetables, fruit, pulses and whole grains; increase gradually to limit bloating.</li><li>Fluids (extra 1–1.5 L/day if intake is low); daily walking.</li><li>Regular, unhurried toilet time 15–45 minutes after breakfast; feet on a small stool to raise the knees.</li><li>Explain that a daily bowel movement is not essential (Merck).</li></ul>
<h3>3. Laxatives in steps</h3>
<ol><li><b>Osmotic</b>: ${dr("lactulose")} 15–30 mL once or twice daily (NEML); polyethylene glycol 17 g daily where available (AGA–ACG strong). Magnesium hydroxide is an alternative if kidney function is normal.</li><li><b>Add stimulant</b>: ${dr("senna")} 7.5–15 mg at night (NEML 15 mg); bisacodyl 5–10 mg where available — short-term or rescue.</li><li><b>Rescue</b>: ${dr("glycerin_supp", "glycerin suppository 4 g")} rectally.</li><li>Refractory despite adherence: refer — secretagogues and prucalopride are not available in Bhutan; consider defecatory disorder (biofeedback).</li></ol>
<h3>4. Faecal impaction</h3>
<ul><li>Tap-water enema, then small hypertonic enemas; manual fragmentation with analgesia if needed (Merck); then a regular laxative plan to prevent recurrence.</li></ul>
<h3>5. Opioid-induced constipation</h3>
<ul><li>Start a stimulant (senna) with or without an osmotic laxative with every regular opioid; do not use bulk-forming fibre alone. Peripheral opioid antagonists are not available.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Adult dose", "Notes"], [
[dr("lactulose", "Lactulose 10 g/15 mL"), "15–30 mL once or twice daily; titrate", "Works in 1–2 days; bloating, wind"],
[dr("senna", "Senna 15 mg"), "7.5–15 mg at night (up to 30 mg)", "Works in 8–12 h; cramps"],
[dr("glycerin_supp", "Glycerin suppository 4 g"), "1 rectally, moisten first", "Works in 15–30 min"],
["Magnesium hydroxide 400 mg (NEML)", "Per label", "Avoid in kidney impairment (hypermagnesaemia)"],
["Polyethylene glycol 3350 (not on NEML)", "17 g in water daily", "AGA–ACG strong recommendation"],
[dr("ispaghula", "Ispaghula/psyllium (not on NEML)"), "1 sachet once or twice daily with water", "Fibre supplement; not for opioid constipation"]])}
<p>Drug choices: AGA–ACG 2023;${r(2)} classes and cautions: Merck;${r(1)} strengths: NEML 2025.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Pregnancy</b>", "Very common; fibre, fluid, lactulose, senna short-term; avoid castor oil"],
["<b>Older and frail adults</b>", "Impaction and overflow; review drugs; regular laxatives; check for cancer"],
["<b>Palliative care / opioids</b>", "Prescribe a laxative with every opioid (see palliative care)"],
["<b>Kidney disease</b>", "Avoid magnesium and phosphate laxatives"],
["<b>Children</b>", "See constipation in children"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["'Diarrhoea' in a bed-bound elderly man", "Rectal examination — likely impaction with overflow; disimpact"],
["Patient using laxatives daily for years", "Review need; fibre; avoid overuse of stimulants; explain normal frequency"],
["New constipation in a 60-year-old with anaemia", "Colonoscopy — do not just give laxatives"],
["Severe pain, vomiting, distension", "Treat as obstruction — no laxatives; surgical review"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Haemorrhoids, anal fissure, rectal prolapse.</li><li>Faecal impaction, overflow incontinence, urinary retention (older adults).</li><li>Stercoral ulcer and perforation (rare).</li><li>From laxatives: electrolyte imbalance, dehydration, bloating.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review in 2–4 weeks; step up or down.</li><li>Once regular, reduce laxatives gradually while keeping diet changes.</li><li>Any new red flag → investigate.</li></ul>
` },

{ id: "images", title: "Images", html: `
${fig({ title: "Bristol stool chart", src: "images/bristol-stool.png", mod: "Chart", ctx: "Describing stool form", loc: "—", find: "Types 1–2 hard lumps (constipation); 3–4 normal; 5–7 loose", interp: "Use to agree a goal with the patient (type 3–4)", by: "Cabot Health / Wikimedia Commons", page: "https://commons.wikimedia.org/wiki/File:BristolStoolChart_(cropped).png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult with constipation", [F.d("Red flags or obstruction?"), F.a, F.b([["Yes", F.e("Investigate / surgical review; colonoscopy")], ["No", F.d("Impacted?")]]), F.a, F.b([["Yes", F.e("Enemas ± manual disimpaction")], ["No", F.s("Stop constipating drugs; fibre, fluid, routine")]]), F.a, F.e("Lactulose → add senna → glycerin suppository rescue"), F.a, F.d("Better in 2–4 weeks?"), F.a, F.b([["No", F.e("Check adherence, TSH, Ca; refer")], ["Yes", F.ok("Taper slowly; keep diet changes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Laxatives for new constipation in an older adult with anaemia", "Missed colorectal cancer", "Colonoscopy"],
["Treating overflow as diarrhoea", "Worse impaction", "Rectal examination"],
["Opioid without a laxative", "Severe constipation", "Prescribe together"],
["Fibre alone for opioid constipation", "Bloating, impaction", "Stimulant + softener"],
["Laxatives with obstruction", "Perforation", "Check for obstruction first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name four red flags in adult constipation.", "Weight loss, blood in stool or anaemia, new or worsening constipation in an older adult, severe pain/vomiting/distension (Merck).")}
${qa("Intern/MO", "Which laxatives are on the Bhutan NEML?", "Lactulose 10 g/15 mL, senna 15 mg, glycerin suppository 4 g (and magnesium hydroxide).")}
${qa("Intern/MO", "Laxative plan for a patient starting morphine?", "Regular stimulant (senna) with or without an osmotic laxative from day one; not fibre alone.")}
${qa("Specialist", "Which osmotic laxative does AGA–ACG 2023 strongly recommend?", "Polyethylene glycol (PEG).")}
${qa("Specialist", "How is faecal impaction managed?", "Tap-water enema, then small hypertonic enemas; manual disimpaction with analgesia if needed; then maintenance laxatives (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gotfried J. Constipation. Merck Manual Professional Version. Reviewed April 2026, updated October 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/constipation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Chang L, Chey WD, Imdad A, et al. American Gastroenterological Association–American College of Gastroenterology clinical practice guideline: pharmacological management of chronic idiopathic constipation. Gastroenterology 2023;164(7):1086–1106. <a href="https://doi.org/10.1053/j.gastro.2023.03.214" target="_blank" rel="noopener">doi:10.1053/j.gastro.2023.03.214</a></li>
<li id="ref-3">Lacy BE, Mearin F, Chang L, et al. Bowel disorders (Rome IV). Gastroenterology 2016;150(6):1393–1407. <a href="https://doi.org/10.1053/j.gastro.2016.02.031" target="_blank" rel="noopener">doi:10.1053/j.gastro.2016.02.031</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (§12.4.2) and National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Red flags, evaluation, laxative classes, impaction"],
["AGA–ACG 2023", "<span class='pass'>Read directly</span>", "Recommendations 1–10 (PMC)"],
["Rome IV criteria", "<span class='unv'>Not read</span>", "Standard criteria quoted; paper cited, not re-read"],
["NICE CKS", "<span class='unv'>Not read</span>", "UK-only access — not bypassed"],
["Laxative doses", "<span class='pass'>Checked</span>", "NEML strengths + existing drug cards"],
["NEML 2025", "<span class='pass'>Checked</span>", "Lactulose, senna, glycerin, Mg hydroxide; no PEG, ispaghula, bisacodyl"],
["Calculator", "<span class='pass'>Tested</span>", "constipplan"]], "qc")}` }
]
});
