/* Immune checkpoint inhibitor toxicity (immune-related adverse events) — NEW (batch N-181, 22 Dec 2026). Related: oncology-emergencies, adrenal-insufficiency, thyroid-adult, uc-adult, dka-adult, myocarditis, ild-adult, renal-cell-carcinoma, lung-cancer-adult, skin-cancer. Sources (search summaries): Melanoma irAE management review (PMC7359990; table PMC9072166): pneumonitis grade 2–4 hold ICI, steroids 1–2 mg/kg/day + broad-spectrum antibiotics; grade 3–4 hepatitis hold, hepatology, 1–2 mg/kg steroids; no improvement in 48–72 h → second-line immunosuppression (infliximab 5 mg/kg for colitis/pneumonitis); infliximab not for hepatitis — mycophenolate. SITC toxicity table (JITC s40425-017-0300-z); Cancer Care Ontario ICI guideline: colitis not responding to steroids in 3–5 days → infliximab (3 doses), vedolizumab if persistent; corticosteroids for liver toxicity grade ≥ 2; withhold for moderate irAEs or symptomatic endocrinopathy; ASCO Educational Book challenging cases; Guideline Central irAE summary. Grade 1 continue, grade 4 permanently stop (most), endocrine — replacement not high-dose steroid (hypophysitis with mass effect exception), myocarditis troponin, steroid taper ≥ 4–6 weeks, PCP prophylaxis with prolonged steroids, rechallenge recalled, marked. Calculator: iraecalc. */
registerPage({
id: "immune-checkpoint-inhibitor-toxicity",
title: "Immune checkpoint inhibitor toxicity (immune-related adverse events)",
subtitle: "Immune checkpoint inhibitors (anti-PD-1, anti-PD-L1 and anti-CTLA-4, such as pembrolizumab, nivolumab and ipilimumab) can cause autoimmune inflammation of almost any organ. The commonest sites are skin, colon, liver, lungs, thyroid, pituitary and adrenals. Rarer events such as myocarditis, myositis and type 1 diabetes can be fatal. Grade each event (CTCAE). For grade 2, hold the drug and start steroids. For grade 3–4, give steroids 1–2 mg/kg/day and seek specialist input, adding infliximab if there is no response in 48–72 hours (not for hepatitis, where mycophenolate is used). Endocrinopathies are treated with hormone replacement.",
age: "Adults on immunotherapy (any time, even after stopping)", specs: ["onc","medicine","emerg"],
keywords: ["immune checkpoint inhibitor toxicity","immune-related adverse events","irAE","pembrolizumab","nivolumab","ipilimumab","immunotherapy colitis","immune hepatitis","checkpoint pneumonitis","hypophysitis","ICI myocarditis","immunotherapy thyroiditis"],
related: ["oncology-emergencies","adrenal-insufficiency","thyroid-adult","uc-adult","dka-adult","myocarditis","ild-adult","renal-cell-carcinoma","lung-cancer-adult","skin-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Grade 2–4 pneumonitis: hold ICI, steroids 1–2 mg/kg;${r(1)} no response 48–72 h: infliximab (not in hepatitis — mycophenolate);${r(1)} endocrinopathies: hormone replacement.${r(3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>"On immunotherapy?"</p></div>
<div><h4>Grade</h4><p>CTCAE 1–4.</p></div>
<div><h4>G2</h4><p>Hold + steroid.</p></div>
<div><h4>G3–4</h4><p>IV methylpred.</p></div>
<div><h4>Refractory</h4><p>Infliximab.</p></div>
<div><h4>Endocrine</h4><p>Replace.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients returning from treatment abroad on immunotherapy should carry an alert card; any diarrhoea, breathlessness, jaundice or profound fatigue needs same-day assessment and discussion with the treating oncologist ${LB.loc()}. Check cortisol/TSH before giving steroids if feasible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>irAEs occur in most patients (any grade); grade 3–4 in ~10–20% on monotherapy and more with combination ipilimumab–nivolumab ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Releasing T-cell brakes breaks self-tolerance → organ-specific autoimmunity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Second-line agents (infliximab vs vedolizumab vs mycophenolate) and timing vary by guideline.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rash/itch; diarrhoea/colitis; hepatitis (raised ALT); cough/dyspnoea (pneumonitis); fatigue, headache, visual change (hypophysitis); thyroiditis (hyper → hypo); adrenal crisis; new diabetes/DKA; myocarditis (chest pain, arrhythmia, troponin); myositis, myasthenia, neuropathy; nephritis; arthritis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection (C. difficile, CMV, PCP), disease progression, drug toxicity, PE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline and each cycle: FBC, U&E, LFT, glucose, TSH/fT4, cortisol.</li><li>Diarrhoea: stool culture/C. difficile, CRP; flexible sigmoidoscopy if grade ≥ 2.</li><li>Dyspnoea: CT chest, SpO₂; troponin/ECG/echo if cardiac symptoms.</li></ul>
` },

{ id: "staging", title: "irAE grading tool", html: `
<p>Select organ and grade: the tool gives the action.</p>
<div class="calc" data-calc="iraecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Grade 1: continue ICI, monitor (most organs).</li><li>Grade 2: hold ICI; prednisolone 0.5–1 mg/kg/day; resume when ≤ grade 1 and steroid ≤ 10 mg.${r(2)}</li><li>Grade 3–4: hold (permanently for most grade 4); methylprednisolone 1–2 mg/kg/day; admit; specialist.${r(1)}</li><li>Steroid-refractory 48–72 h: infliximab (colitis/pneumonitis), mycophenolate (hepatitis), vedolizumab (colitis).${r(1,3)}</li><li>Taper steroids over ≥ 4–6 weeks; PCP prophylaxis if prolonged high dose.</li><li>Endocrine: thyroxine, hydrocortisone, insulin — usually lifelong; ICI can often continue.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("infliximab")}; ${dr("hydrocortisone_iv")}; ${dr("thyroxine")}; ${dr("cotrimoxazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pre-existing autoimmune disease: flare risk; shared decision.</li><li>Transplant recipients: high rejection risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6 watery stools/day on pembrolizumab", "Grade 2 colitis — hold, steroids, exclude infection"],["Fatigue, headache, low Na", "Hypophysitis — cortisol, ACTH, MRI; hydrocortisone"],["Chest pain, troponin rise, ptosis", "Myocarditis ± myositis/myasthenia — emergency high-dose steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fulminant myocarditis, colonic perforation, adrenal crisis, DKA, steroid complications/infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bloods every cycle and for months after stopping; endocrine follow-up.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New symptom on checkpoint inhibitor", [F.s("Grade it; exclude infection/progression"), F.a, F.d("Grade?"), F.b([["1", F.e("Continue, monitor")], ["2", F.e("Hold, oral steroids")], ["3–4", F.e("Admit, IV steroids, specialist; infliximab if refractory")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating ICI diarrhoea as gastroenteritis", "Perforation", "Grade + steroids"],["Infliximab for hepatitis", "Hepatotoxic", "Mycophenolate"],["Fast steroid taper", "Relapse", "≥ 4–6 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest irAE organs?", "Skin, colon, liver, lung, endocrine.")}
${qa("Intern/MO", "Grade 2 colitis action?", "Hold ICI, prednisolone 0.5–1 mg/kg.")}
${qa("Specialist", "Steroid-refractory hepatitis agent?", "Mycophenolate (avoid infliximab).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Management of immune-related adverse events review (PMC7359990) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7359990" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Cancer Care Ontario. Immune checkpoint inhibitor toxicity guideline (via search summary). <a href="https://www.cancercareontario.ca/sites/ccocancercare/files/guidelines/full/ImmuneCheckpointInhibitor.pdf" target="_blank" rel="noopener">CCO</a></li>
<li id="ref-3">SITC toxicity management recommendations (JITC 2017) (via search summary). <a href="https://jitc.biomedcentral.com/articles/10.1186/s40425-017-0300-z/tables/3" target="_blank" rel="noopener">JITC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Steroid doses, infliximab, hepatitis exception", "<span class='warn'>Search summary</span>", "Reviews/CCO"],["Grade 1 continue, taper, endocrine", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "iraecalc"]], "qc")}
` }
]
});
