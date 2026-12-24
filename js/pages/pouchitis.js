/* Pouchitis and ileal pouch disorders — NEW (batch N-311, 22 Dec 2026). Related: uc-adult, crohns-adult, colorectal-polyps, stoma-care, ibd-child, microscopic-colitis, colorectal-cancer-adult, anal-fissure, perianal-abscess, desmoid-tumour. Sources (search summaries): Management of acute and chronic pouchitis (PubMed 35905290; PMC8239975 — 2-week ciprofloxacin or metronidazole; cipro superior efficacy/tolerability; CADP low-dose cipro 250–500 or metronidazole 500 mg/day; tendon/neuropathy risk; rifaximin; rotation 1–3 week intervals; combination; probiotic after antibiotic remission; vedolizumab refractory); microbiome study (avoid progression to antibiotic dependence). Incidence, PDAI, differentials, budesonide, surgery recalled, marked. Calculator: pouchcalc. */
registerPage({
id: "pouchitis",
title: "Pouchitis and ileal pouch disorders",
subtitle: "Inflammation of the ileal pouch after restorative proctocolectomy with ileal pouch–anal anastomosis (IPAA) for ulcerative colitis or FAP. It is the commonest long-term complication, affecting up to about 50% (recalled). Features (recalled): increased stool frequency, urgency, cramps, incontinence, sometimes fever or bleeding. Confirm by pouchoscopy with biopsy (PDAI). Exclude cuffitis, Crohn's of the pouch, pouch strictures, CMV and C. difficile. Treatment (via search summary): Acute: 2-week antibiotics, ciprofloxacin (possibly better than metronidazole) or metronidazole; Chronic antibiotic-dependent: low-dose ciprofloxacin 250–500 mg/day or metronidazole 500 mg/day (watch tendinopathy and neuropathy); rifaximin alternative; rotation or combination antibiotics; Probiotic maintenance after antibiotic remission; Refractory: biologics, especially vedolizumab; Recalled: budesonide; pouch excision or diversion for failure;",
age: "Adults with IPAA", specs: ["gi","surg"],
keywords: ["pouchitis","ileal pouch anal anastomosis IPAA","J-pouch ulcerative colitis","increased stool frequency after pouch","pouchoscopy PDAI","ciprofloxacin metronidazole pouchitis","chronic antibiotic-dependent pouchitis","probiotic maintenance pouch","vedolizumab chronic pouchitis","cuffitis","Crohn's disease of the pouch","pouch failure excision"],
related: ["uc-adult","crohns-adult","colorectal-polyps","stoma-care","ibd-child","microscopic-colitis","colorectal-cancer-adult","anal-fissure","perianal-abscess","desmoid-tumour"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient with an ileal pouch whose stool frequency and urgency increase should have pouchoscopy with biopsy (excluding cuffitis, Crohn's, CMV, C. difficile and strictures) — treat acute pouchitis with 2 weeks of ciprofloxacin or metronidazole, manage chronic antibiotic-dependent pouchitis with low-dose or rotating antibiotics and probiotics, and use vedolizumab or other biologics for refractory disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>IPAA for UC.</p></div>
<div><h4>Common</h4><p>Up to ~50%.</p></div>
<div><h4>Confirm</h4><p>Pouchoscopy.</p></div>
<div><h4>Acute</h4><p>Cipro 2 weeks.</p></div>
<div><h4>Chronic</h4><p>Low-dose/rotate.</p></div>
<div><h4>Refractory</h4><p>Vedolizumab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with pouches are few — ciprofloxacin and metronidazole are available; pouchoscopy at JDWNRH; refer for biologics or pouch failure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most patients have at least one episode ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dysbiosis in a UC-prone host → pouch mucosal inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Probiotic efficacy; biologic choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Frequency, urgency, cramps, nocturnal seepage, malaise.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cuffitis, Crohn's of pouch, irritable pouch, infection, stricture, sepsis/fistula.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pouchoscopy + biopsy, stool C. difficile, CRP, calprotectin, MRI pelvis if fistula.</li></ul>
` },

{ id: "staging", title: "Pouch tool", html: `
<p>Enter details: the tool suggests treatment.</p>
<div class="calc" data-calc="pouchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antibiotic-based; step up for chronic.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ciprofloxacin")}; ${dr("metronidazole")}; ${dr("rifaximin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>FAP pouch: pouchitis rare — look for adenomas.</li><li>PSC: higher pouchitis risk (recalled).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Third episode this year", "Low-dose maintenance or rotation"],["Fistula/abscess", "Consider Crohn's; MRI"],["Antibiotic failure", "Biologic (vedolizumab)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pouchitis, pouch failure, antibiotic toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom review; pouchoscopy surveillance if dysplasia risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pouch symptoms", [F.s("Pouchoscopy + biopsy; exclude infection"), F.a, F.d("Pouchitis?"), F.b([["Yes", F.e("Cipro/metronidazole 2 weeks")], ["No", F.e("Cuffitis/Crohn's/IBS-like pouch")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Empirical antibiotics forever", "Resistance, toxicity", "Confirm; rotate"],["Missing Crohn's of pouch", "Pouch loss", "Biopsy, MRI"],["Ignoring C. difficile", "Worsening", "Stool test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which surgery?", "IPAA.")}
${qa("Intern/MO", "First-line antibiotic?", "Ciprofloxacin.")}
${qa("Specialist", "Refractory biologic?", "Vedolizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Management of acute and chronic pouchitis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35905290/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Pouchitis treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8239975/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Pouchitis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8913311/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotics, probiotics, biologics", "<span class='warn'>Search summary</span>", "Reviews"],["Incidence, differentials", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pouchcalc"]], "qc")}
` }
]
});
