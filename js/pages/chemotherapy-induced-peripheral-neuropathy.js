/* Chemotherapy-induced peripheral neuropathy (CIPN) — NEW (batch N-335, 22 Dec 2026). Related: neuropathy-adult, neuropathic-pain, chemo-symptoms, cancer-survivorship, small-fibre-neuropathy, diabetic-neuropathy, falls-older-adults, cancer-pain, vitamin-b12-deficiency, colorectal-cancer-adult. Sources (search summaries): Loprinzi CL et al. ASCO guideline update — prevention and management of CIPN in survivors of adult cancers (J Clin Oncol 2020; PubMed 32663120 — no preventive agents recommended; cryotherapy/compression/exercise promising but no recommendation; assess and consider delaying, reducing, substituting or stopping; duloxetine may be offered for painful CIPN, limited benefit); ASCO Post and Healio summaries; ASCO guideline page (current, updated 2023). Drug list, oxaliplatin acute syndrome, coasting, exclusions, rehabilitation recalled, marked. Calculator: cipncalc. */
registerPage({
id: "chemotherapy-induced-peripheral-neuropathy",
title: "Chemotherapy-induced peripheral neuropathy (CIPN)",
subtitle: "A sensory-predominant, length-dependent neuropathy from neurotoxic anticancer drugs (recalled): platinum (oxaliplatin, cisplatin), taxanes, vinca alkaloids, bortezomib and thalidomide. ASCO 2020 guideline (via search summary): No agent is recommended for prevention; cryotherapy, compression and exercise look promising but are unproven; Consider delaying, reducing, substituting or stopping the neurotoxic drug when neuropathy is substantial or affects function; Duloxetine is the only drug with evidence for painful CIPN, with modest benefit; Recalled: Oxaliplatin causes acute cold-induced dysaesthesia, and symptoms can worsen after stopping (\"coasting\"); Falls risk; grading with CTCAE; Exclude diabetes, B12 deficiency and alcohol; Physiotherapy and balance training;",
age: "Adults on or after chemotherapy", specs: ["onc","neuro"],
keywords: ["chemotherapy induced peripheral neuropathy","CIPN","oxaliplatin cold dysaesthesia","taxane neuropathy","vincristine neuropathy","bortezomib neuropathy","duloxetine painful neuropathy","dose reduction neurotoxic chemotherapy","coasting phenomenon","cryotherapy compression prevention","falls cancer survivor","CTCAE neuropathy grading"],
related: ["neuropathy-adult","neuropathic-pain","chemo-symptoms","cancer-survivorship","small-fibre-neuropathy","diabetic-neuropathy","falls-older-adults","cancer-pain","vitamin-b12-deficiency","colorectal-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Numbness, tingling or burning in the hands and feet during or after oxaliplatin, cisplatin, taxane, vincristine or bortezomib therapy is chemotherapy-induced neuropathy: grade it at every cycle, discuss dose delay, reduction or substitution with oncology when function is affected, exclude other causes (diabetes, B12, alcohol), offer duloxetine for painful neuropathy, and support balance and falls prevention — no drug prevents it.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Drugs</h4><p>Platinum, taxane.</p></div>
<div><h4>Grade</h4><p>Each cycle.</p></div>
<div><h4>Act</h4><p>Dose modify.</p></div>
<div><h4>Pain</h4><p>Duloxetine.</p></div>
<div><h4>Prevent</h4><p>No proven drug.</p></div>
<div><h4>Safety</h4><p>Falls.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, chemotherapy at JDWNRH's oncology unit should include neuropathy grading at each visit; duloxetine availability may be limited — amitriptyline or gabapentin are used locally despite weaker evidence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~30–40% of patients months after neurotoxic chemotherapy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dorsal root ganglion toxicity, microtubule disruption, mitochondrial injury, channelopathy (oxaliplatin).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of cryotherapy/compression.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stocking-glove sensory loss, pain, cold sensitivity, imbalance, autonomic (vincristine).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Diabetic, B12, paraneoplastic, cord compression, CIDP.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical grading; glucose, B12, TFT; NCS if atypical.</li></ul>
` },

{ id: "staging", title: "CIPN tool", html: `
<p>Enter details: the tool grades and suggests action.</p>
<div class="calc" data-calc="cipncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Dose modification; symptom control; rehab.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Duloxetine; ${dr("gabapentin")} / ${dr("amitriptyline")} (weaker evidence); topical options.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children on vincristine: constipation, jaw pain, foot drop.</li><li>Pre-existing neuropathy: choose less neurotoxic regimens.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Grade 2 sensory, cycle 6 FOLFOX", "Discuss stopping oxaliplatin"],["Asymmetric weakness", "Look for other cause"],["Falls after taxanes", "Physio, home safety"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, disability, chronic pain, reduced chemotherapy dose.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Grade each cycle; survivorship review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neuropathy on chemotherapy", [F.s("Grade; exclude other causes"), F.a, F.d("Functional impairment?"), F.b([["Yes", F.e("Delay/reduce/switch drug")], ["No", F.e("Monitor; duloxetine if painful")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Permanent damage", "Ask every cycle"],["Prevention supplements", "No benefit", "Follow ASCO"],["Ignoring falls", "Fractures", "Balance training"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic drug?", "Oxaliplatin.")}
${qa("Intern/MO", "Painful CIPN drug?", "Duloxetine.")}
${qa("Specialist", "Coasting means?", "Worsening after stopping.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ASCO CIPN guideline 2020 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32663120" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ASCO Post summary (via search summary). <a href="https://ascopost.com/articles/2020/08-august/updated-asco-guideline-revisits-evidence-on-prevention-and-treatment-of-chemotherapy-induced-neuropathy/" target="_blank" rel="noopener">ASCO Post</a></li>
<li id="ref-3">ASCO guideline page (via search summary). <a href="https://ace.asco.org/guidelines/9541" target="_blank" rel="noopener">ASCO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevention, treatment", "<span class='warn'>Search summary</span>", "ASCO"],["Drugs, features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cipncalc"]], "qc")}
` }
]
});
