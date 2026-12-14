/* Cyclic vomiting syndrome (children and adults) — NEW (batch N-112, 14 Dec 2026).
   Related: headache-child, gastroparesis, cannabis-use, ge-child, intuss-child, functional-abdominal-pain-child, migraine-adult.
   Sources read: Merck Manual Professional, Nausea and vomiting in infants and children (causes, red flags). Search summaries of NASPGHAN 2008
   consensus (Li et al., J Pediatr Gastroenterol Nutr 2008; targeted testing by red flags — abdominal signs, triggers, neurological findings;
   cyproheptadine < 5 y, amitriptyline ≥ 5 y, propranolol second line; triptans for abortive therapy), 2018 review (prophylaxis if episodes
   ≥ every 4–6 weeks or > 2 days/hospitalisation; doses cyproheptadine 0.25–0.5 mg/kg/day, amitriptyline 1–1.5 mg/kg nightly, propranolol
   0.5–1 mg/kg/day; amitriptyline side effects in up to half), NASPGHAN 2025 guideline (supersedes; details not read). NEML 2025: ondansetron,
   amitriptyline 25 mg, propranolol 40 mg (checked); cyproheptadine not checked (plain text). Marked: episode care, doses, triggers (expert). No image used. */
registerPage({
id: "cyclical-vomiting",
title: "Cyclic vomiting syndrome",
subtitle: "Some children — and adults — have repeated, almost identical attacks of intense vomiting lasting hours to days, with complete wellness in between. Once red flags are excluded, recognising cyclic vomiting syndrome (a migraine relative) spares repeated tests and lets you treat episodes early and prevent them.",
age: "Children (peak 3–7 years) and adults", specs: ["paeds", "gi", "medicine"],
keywords: ["cyclic vomiting syndrome", "cyclical vomiting", "CVS", "recurrent vomiting child", "abdominal migraine", "episodic vomiting", "Rome IV cyclic vomiting", "cyproheptadine", "amitriptyline vomiting", "cannabinoid hyperemesis"],
related: ["headache-child", "gastroparesis", "cannabis-use", "ge-child", "intuss-child", "functional-abdominal-pain-child", "headache-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Stereotyped episodes of vomiting with <b>complete wellness between</b> ${LB.exp()}. Use <b>targeted tests by red flags</b> — bilious vomiting/abdominal signs, neurological signs, fasting/illness triggers — not 'shotgun' testing (NASPGHAN 2008).${r(1)} Prophylaxis if frequent/severe: <b>cyproheptadine &lt; 5 y, amitriptyline ≥ 5 y</b>, propranolol second line (NASPGHAN 2008).${r(1)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Same each time.</p></div>
<div><h4>Between</h4><p>Well.</p></div>
<div><h4>Red flags</h4><p>Bile, neuro.</p></div>
<div><h4>Episode</h4><p>Dark room, fluids.</p></div>
<div><h4>Prevent</h4><p>Amitriptyline.</p></div>
<div><h4>Migraine</h4><p>Linked.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers cyclic vomiting ${r(2)}. ${dr("ondansetron")}, ${dr("amitriptyline")} 25 mg and ${dr("propranolol")} 40 mg are on the NEML ${r(2)}. Families often attribute episodes to food or spirits; a symptom diary helps recognise the pattern ${LB.loc()}. In adolescents and adults ask about cannabis, which grows wild in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Diagnostic features (Rome IV, expert)", html: `
${tbl(["Feature", "Source"], [
["≥ 2 episodes of intense nausea/vomiting in 6 months", LB.exp()],
["Stereotyped in each patient", LB.exp()],
["Separated by weeks–months, return to baseline", LB.exp()],
["Not attributable to another condition after evaluation", LB.exp()],
["Personal/family history of migraine common", "NASPGHAN"]])}
` },

{ id: "patho", title: "Phases", html: `
${F.chart("Episode (expert)", [F.e("Prodrome: pallor, nausea, lethargy (minutes–hours)"), F.a, F.e("Emetic phase: up to 4–12 vomits/hour, hours–days"), F.a, F.e("Recovery: rapid return of appetite"), F.a, F.e("Well phase")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "2008 consensus", "Newer", "This guide"], [
["Guideline", "NASPGHAN 2008", "NASPGHAN 2025 supersedes", "2008 framework; check 2025"],
["Abortive", "Triptans", "NK1/5-HT3 antiemetics in prodrome", "Ondansetron early " + LB.exp()]])}
` },

{ id: "presentation", title: "History", html: `
<ul>
<li>Onset time (often early morning), duration, frequency, triggers (infection, stress, excitement, fasting, sleep loss) ${LB.exp()}.</li>
<li>Diary of episodes; migraine history.</li>
<li>Red flags: bilious vomiting, abdominal tenderness, haematemesis, neurological signs, triggered by fasting/illness (NASPGHAN) ${r(1)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Malrotation with intermittent volvulus", "Bilious vomiting — urgent contrast study"],
["Intussusception", "Colicky pain, red currant stool (see intuss-child)"],
["Brain tumour/hydrocephalus", "Morning headache, ataxia, papilloedema"],
["Metabolic disorders (urea cycle, fatty acid oxidation)", "Fasting/illness trigger, hypoglycaemia"],
["Ureteropelvic junction obstruction", "Flank pain episodes " + LB.exp()],
["Cannabinoid hyperemesis", "Cannabis use, hot showers (see cannabis-use)"]])}
` },

{ id: "invest", title: "Investigations (targeted)", html: `
${tbl(["Red flag", "Test"], [
["Bilious vomiting/abdominal signs", "Upper GI contrast, ultrasound, lipase"],
["Neurological signs", "Brain MRI"],
["Fasting/illness trigger", "Glucose, ketones, ammonia, lactate, amino/organic acids in an episode"],
["None", "Basic: electrolytes, glucose, urine; limited (NASPGHAN)"]])}
` },

{ id: "staging", title: "Cyclic vomiting tool", html: `
<p>Enter age and weight and tick features: the tool screens red flags and gives episode and prophylaxis plans (NASPGHAN via reviews; doses expert).</p>
<div class="calc" data-calc="cvsplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Episode</h4>
<ul>
<li>Early treatment in prodrome: ${dr("ondansetron")}, quiet dark room, sleep ${LB.exp()}.</li>
<li>IV fluids with dextrose (e.g. 10% dextrose + saline), correct electrolytes; sedation (e.g. ${dr("midazolam")}/lorazepam) if severe ${LB.exp()}.</li>
</ul>
<h4>Prevention (NASPGHAN 2008)</h4>
<ul>
<li>Lifestyle: regular sleep and meals, avoid triggers.</li>
<li>Drugs if ≥ every 4–6 weeks, > 2 days, or admissions: cyproheptadine (&lt; 5 y), ${dr("amitriptyline")} (≥ 5 y; ECG first), ${dr("propranolol")} second line.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ondansetron"), "0.15 mg/kg (max 8 mg)", "Episode " + LB.exp()],
["Cyproheptadine", "0.25–0.5 mg/kg/day", "Prophylaxis < 5 y (review)"],
[dr("amitriptyline"), "Titrate to 1–1.5 mg/kg at night", "≥ 5 y; QTc, sedation, constipation (review)"],
[dr("propranolol"), "0.5–1 mg/kg/day", "Second line; avoid in asthma (review)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adults", "Often with cannabis, migraine; amitriptyline also used " + LB.exp()],
["Children with migraine family history", "Often evolve into migraine headaches " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["6-year-old, 4th identical 2-day episode, well between", "CVS; diary; amitriptyline if frequent"],
["Green vomiting during an 'episode'", "Malrotation — urgent imaging"],
["18-year-old, daily cannabis, hot showers", "Cannabinoid hyperemesis — stop cannabis"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Dehydration, electrolyte imbalance", LB.exp()],
["Mallory–Weiss tear, oesophagitis", LB.exp()],
["School absence, anxiety", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Diary; review every 2–3 months on prophylaxis ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Recurrent vomiting episodes", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("Targeted tests (imaging, metabolic)")], ["No", F.d("Stereotyped, well between?")]]), F.a, F.b([["Yes", F.e("CVS: episode plan ± prophylaxis")], ["No", F.e("Reconsider diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated full investigations", "Cost, radiation", "Targeted"],
["Missing bilious vomiting", "Volvulus", "Red flag"],
["Amitriptyline without ECG", "QT risk", "ECG first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature between episodes?", "Completely well.")}
${qa("Intern/MO", "Prophylaxis under 5 years?", "Cyproheptadine (NASPGHAN 2008).")}
${qa("Specialist", "Indications for prophylaxis?", "Episodes ≥ every 4–6 weeks, > 2 days, or admissions (review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Li BUK et al. NASPGHAN consensus statement on the diagnosis and management of cyclic vomiting syndrome. J Pediatr Gastroenterol Nutr 2008 (via search summary); NASPGHAN 2025 guideline (not read). <a href="https://pubmed.ncbi.nlm.nih.gov/18728540/" target="_blank" rel="noopener">pubmed.ncbi.nlm.nih.gov</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); National Essential Medicines List 2025. Merck Manual Professional, Nausea and vomiting in infants and children.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NASPGHAN 2008 / 2018 review", "<span class='warn'>Search summaries</span>", "Europe PMC down; NCBI CAPTCHA"],
["Merck N&V in children", "<span class='pass'>Read directly</span>", "Causes"],
["Diagnostic criteria, episode care, doses", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cvsplan"]], "qc")}` }
]
});
