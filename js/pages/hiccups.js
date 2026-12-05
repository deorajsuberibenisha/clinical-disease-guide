/* Hiccups (singultus) — persistent and intractable. NEW disease (batch N-36, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Hiccups (2026: transient common; persistent > 2 days, intractable > 1 month; causes —
   GERD, oesophageal, abdominal surgery, pancreatitis, hepatitis, pregnancy, pleurisy, pericarditis, pneumonia, alcohol, posterior fossa
   tumour/infarct, uraemia; red flag neurological signs; tests for long hiccups — electrolytes, urea, creatinine, CXR, ECG, endoscopy/pH,
   MRI brain, CT chest; manoeuvres; baclofen, chlorpromazine, metoclopramide, gabapentin, empiric PPI; IM/IV chlorpromazine for severe;
   phrenic nerve block); Chang & Lu, J Neurogastroenterol Motil 2012 (review — full text: persistent ≥ 48 h, intractable > 2 months;
   chlorpromazine the only FDA-approved drug); Zhang 2014 Trials RCT (baclofen 10 mg three times daily for 5 days after stroke stopped
   hiccups more than placebo, RR 7.0). Bhutan NEML 2025: baclofen 10 mg, chlorpromazine 100 mg tablet and 25 mg/mL injection,
   metoclopramide, omeprazole. STG 2024: no section. */
registerPage({
id: "hiccups",
title: "Hiccups — Persistent and Intractable",
subtitle: "Ordinary hiccups stop on their own. Hiccups lasting more than 2 days are a symptom: look for reflux, abdominal or chest disease, kidney failure, drugs and — above all — a brainstem stroke or tumour if there are any neurological signs. Treat the cause; baclofen or chlorpromazine for the rest",
age: "Adults", specs: ["medicine", "gi", "neuro"],
keywords: ["hiccups", "hiccough", "singultus", "persistent hiccups", "intractable hiccups", "baclofen hiccups", "chlorpromazine hiccups", "hiccups after surgery", "hiccups stroke", "lateral medullary", "hiccups uraemia", "phrenic nerve"],
related: ["gerd-adult", "stroke-adult", "pericarditis-adult", "pancreatitis-adult", "ckd-adult", "palliative-care", "pneumonia-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A hiccup is a sudden spasm of the diaphragm followed by closure of the glottis. Short bouts are very common and harmless; long bouts are uncommon but exhausting and may signal disease (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Transient</h4><p>Minutes to hours: full stomach, fizzy drinks, alcohol, hot or spicy food.</p></div>
<div><h4>Persistent</h4><p>More than 2 days (48 h). <b>Intractable</b>: more than 1 month (Merck) or 2 months (review).</p></div>
<div><h4>Red flag</h4><p><b>Any neurological symptom or sign</b> — think brainstem stroke (lateral medulla) or tumour.</p></div>
<div><h4>Tests</h4><p>Electrolytes, urea, creatinine, chest X-ray, ECG; then endoscopy, MRI brain, CT chest if needed.</p></div>
<div><h4>Drugs</h4><p>Treat cause (PPI for reflux); <b>baclofen</b> or chlorpromazine; metoclopramide or gabapentin as alternatives.</p></div>
<div><h4>Simple tricks</h4><p>Breath-holding, sipping iced water, swallowing sugar — may work, little evidence.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no hiccups section. NEML 2025 has <b>baclofen 10 mg</b>, <b>chlorpromazine</b> (100 mg tablets, 25 mg/mL injection), metoclopramide and omeprazole, so treatment is possible at district level. Common causes seen in Bhutan: alcohol-related gastritis and liver disease, uraemia in chronic kidney disease, stroke, and post-operative hiccups. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Causes of long-lasting hiccups", html: `
${tbl(["Group", "Examples (Merck)"], [
["Oesophageal", "Gastro-oesophageal reflux, oesophageal cancer or stricture"],
["Abdominal", "Abdominal surgery, gallbladder disease, pancreatitis, hepatitis, liver metastases, bowel disease, pregnancy"],
["Thoracic", "Diaphragmatic pleurisy, pericarditis, pneumonia, thoracic surgery"],
["Central nervous system", "Posterior fossa stroke or tumour, MS, Parkinson's"],
["Metabolic and toxic", "Uraemia, alcohol use disorder, low Na⁺/K⁺/Ca²⁺"],
["Drugs", "Steroids (dexamethasone), benzodiazepines, opioids, chemotherapy (common in practice)"]])}
<p>Hiccups are more common in men (Merck). The cause is often never found.${r(1)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Hiccup reflex arc", [F.s("Irritation of vagus or phrenic nerves (stomach, oesophagus, chest, diaphragm)"), F.a, F.e("Brainstem hiccup centre (medulla)"), F.a, F.e("Phrenic nerve → diaphragm contracts suddenly"), F.a, F.e("Glottis closes → 'hic' sound")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Chang & Lu 2012", "This guide"], [
["Intractable", "> 1 month", "> 2 months", "Either — what matters is > 48 h needs a cause"],
["First drug", "Baclofen may be effective; chlorpromazine, metoclopramide, gabapentin, empiric PPI", "Chlorpromazine the only FDA-approved drug", "Baclofen (fewer side effects); chlorpromazine for severe"],
["Evidence", "Anecdotal series for most drugs", "Small trials", "One RCT for baclofen (after stroke)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ask (Merck): how long, what has been tried, link to recent illness, surgery, drugs or alcohol; reflux or swallowing problems; cough or chest pain; any neurological symptom (vertigo, double vision, numbness, swallowing difficulty, ataxia). Effects: exhaustion, poor sleep, weight loss, wound dehiscence after surgery, distress.${r(1)}</p>
<p>Examine: full neurological examination, chest, abdomen, signs of chronic disease.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Belching (eructation)", "Air expelled from stomach, no glottic click"],
["Myoclonus", "Jerks elsewhere"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Step", "Tests (Merck)"], [
["Short bout, normal examination", "None"],
["Persistent, no obvious cause", "Electrolytes (Na, K, Ca), urea, creatinine, chest X-ray, ECG"],
["If unrevealing", "Upper GI endoscopy ± pH monitoring for reflux"],
["Still unexplained or neurological signs", "MRI brain (posterior fossa), CT chest"]])}
` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Enter the duration and tick the findings.</p>
<div class="calc" data-calc="hiccupplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Treat the cause</b>: PPI for reflux, correct electrolytes, dialysis for uraemia, stop or reduce an offending drug (Merck).${r(1)}</li>
<li><b>Physical manoeuvres</b>: breath-holding, rebreathing into a <b>paper</b> bag (never plastic), swallowing granulated sugar, dry bread or crushed ice, pulling the tongue.</li>
<li><b>Baclofen</b> 5–10 mg three times daily (10 mg three times daily for 5 days stopped hiccups after stroke in an RCT).${r(3)}</li>
<li><b>Chlorpromazine</b> orally, or IM/IV for severe hiccups — watch BP and sedation.</li>
<li>Alternatives: metoclopramide, gabapentin; empiric PPI trial.</li>
<li>Intractable: specialist phrenic nerve block or stimulation (risk of pneumothorax, breathing problems).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("baclofen"), "5–10 mg three times daily; reduce in kidney failure", "Drowsiness, confusion; avoid abrupt stop after long use"],
[dr("chlorpromazine"), "25–50 mg orally 3–4 times daily; 25–50 mg IM/slow IV for severe", "Hypotension, sedation; caution in elderly"],
[dr("metoclopramide"), "10 mg three times daily", "Extrapyramidal effects; max 5 days in many guidelines"],
[dr("omeprazole"), "20–40 mg daily", "Reflux-related hiccups"],
[dr("gabapentin"), "300 mg up to three times daily", "Palliative care, neurological causes"]])}
<p>Baclofen dose from the stroke RCT;${r(3)} other doses from the drug cards in this guide.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After surgery", "Gastric distension — NG tube; electrolytes; avoid excess sedatives"],
["Cancer / palliative", "Dexamethasone and chemotherapy are causes; baclofen, metoclopramide, PPI"],
["Kidney failure", "Uraemia causes hiccups; baclofen builds up — low dose"],
["Pregnancy", "Usually benign; PPI for reflux"],
["Infants", "Normal after feeds; reflux if distressed"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Hiccups for 3 days with vertigo and hoarse voice", "Lateral medullary (brainstem) stroke until proven otherwise — urgent imaging"],
["Hiccups in a man on haemodialysis who missed sessions", "Dialysis; low-dose baclofen"],
["Hiccups after starting dexamethasone in chemotherapy", "Consider dose change; baclofen or metoclopramide"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Exhaustion, insomnia, weight loss, dehydration</li><li>Aspiration, wound breakdown after surgery</li><li>Depression</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review after 3–5 days of treatment; taper and stop drugs once hiccups stop. Investigate further if they recur.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "The diaphragm", src: "images/diaphragm-gray.png", mod: "Diagram", ctx: "Anatomy", loc: "Thorax/abdomen", find: "Diaphragm and its openings", interp: "Hiccups are sudden diaphragmatic spasms via the phrenic nerve", by: "Henry Vandyke Carter (Gray's Anatomy)", page: "https://commons.wikimedia.org/wiki/File:Diaphragm_-_2.png", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hiccups", [F.d("Lasting > 48 h?"), F.a, F.b([["No", F.ok("Reassure; manoeuvres")], ["Yes", F.d("Neurological signs?")]]), F.a, F.b([["Yes", F.e("Urgent brain imaging (stroke, tumour)")], ["No", F.s("Electrolytes, renal, CXR, ECG; drug review")]]), F.a, F.e("Treat cause; baclofen → chlorpromazine/metoclopramide/gabapentin; endoscopy, MRI if unexplained")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No neurological examination", "Missed brainstem stroke", "Always examine"],
["Plastic bag rebreathing", "Suffocation risk", "Paper bag only (Merck)"],
["Ignoring the drug chart", "Steroid or benzodiazepine cause", "Review drugs"],
["Full-dose baclofen in kidney failure", "Toxicity", "Low dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When are hiccups called persistent?", "When they last more than 48 hours.")}
${qa("Intern/MO", "Red flag with persistent hiccups?", "Neurological symptoms or signs — brainstem lesion.")}
${qa("Intern/MO", "First tests for persistent hiccups?", "Electrolytes, urea/creatinine, chest X-ray, ECG.")}
${qa("Specialist", "Which drug has RCT evidence after stroke?", "Baclofen 10 mg three times daily.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hiccups. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/symptoms-of-gastrointestinal-disorders/hiccups" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Chang FY, Lu CL. Hiccup: mystery, nature and treatment. J Neurogastroenterol Motil 2012;18(2):123–130. <a href="https://doi.org/10.5056/jnm.2012.18.2.123" target="_blank" rel="noopener">doi:10.5056/jnm.2012.18.2.123</a></li>
<li id="ref-3">Zhang C, Zhang R, Zhang S, et al. Baclofen for stroke patients with persistent hiccups: a randomized, double-blind, placebo-controlled trial. Trials 2014;15:295. <a href="https://doi.org/10.1186/1745-6215-15-295" target="_blank" rel="noopener">doi:10.1186/1745-6215-15-295</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Causes, tests, treatment"],
["Chang & Lu 2012", "<span class='pass'>Read directly</span>", "Full text: definitions, chlorpromazine approval"],
["Baclofen RCT 2014", "<span class='pass'>Read directly</span>", "Abstract"],
["Chlorpromazine, metoclopramide, gabapentin doses", "<span class='unv'>Not read</span>", "From drug cards; no hiccup-specific dose source read"],
["Drug causes (dexamethasone etc.)", "<span class='unv'>Not read</span>", "Practice knowledge; not in sources read"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "hiccupplan"]], "qc")}` }
]
});
