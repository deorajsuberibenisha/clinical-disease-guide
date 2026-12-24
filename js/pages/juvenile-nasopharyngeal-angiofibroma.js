/* Juvenile nasopharyngeal angiofibroma (JNA) — NEW (batch N-315, 22 Dec 2026). Related: epistaxis-child, epistaxis-adult, nasal-obstruction, nasal-polyps, rhinosporidiosis, nasal-septum-disorders, childhood-solid-tumours, rhabdomyosarcoma, sinusitis-child, recurrent-respiratory-papillomatosis. Sources (search summaries): JNA reviews (PMC4443565, PMC5288123, PMC8215977 — almost exclusively young males; subtle early symptoms; Radkowski most used, Andrews, UPMC/Onerci; endoscopic approach of choice early, open/endoscopic in advanced); Lund. Current management of juvenile angiofibromas (UCL — embolisation not obligatory); revised staging (PubMed 16550949); non-embolised advanced series 2024 (PMC11187787 — embolisation debated; endoscopic for Ia–IIb). Presentation, imaging signs, no-biopsy rule, radiotherapy, recurrence recalled, marked. Calculator: jnacalc. */
registerPage({
id: "juvenile-nasopharyngeal-angiofibroma",
title: "Juvenile nasopharyngeal angiofibroma (JNA)",
subtitle: "A benign, highly vascular, locally aggressive tumour arising near the sphenopalatine foramen, found almost exclusively in adolescent males (via search summary). Presentation (recalled): unilateral nasal obstruction and recurrent heavy unilateral epistaxis in a teenage boy; later facial swelling, proptosis, cheek mass. Early symptoms are subtle (via search summary). Recalled: diagnosis is by CT/MRI (anterior bowing of the posterior maxillary wall, Holman-Miller sign; widened pterygopalatine fossa). Do NOT biopsy in clinic because of haemorrhage risk. Staging (via search summary): Radkowski most used; also Andrews, and UPMC/Onerci for endoscopic era. Treatment (via search summary): endoscopic resection is the approach of choice in early stages (Radkowski Ia–IIb); advanced disease needs open or extended endoscopic approaches. Preoperative embolisation reduces bleeding but is debated and not mandatory. Recalled: radiotherapy for unresectable intracranial disease; recurrence 10–20%, mostly residual; MRI follow-up.",
age: "Adolescent males (10–25)", specs: ["ent","paeds","surg"],
keywords: ["juvenile nasopharyngeal angiofibroma","adolescent boy unilateral epistaxis","unilateral nasal obstruction teenager","sphenopalatine foramen vascular tumour","Holman-Miller sign","do not biopsy vascular nasal mass","Radkowski staging","preoperative embolisation","endoscopic resection angiofibroma","pterygopalatine fossa widening","proptosis cheek swelling adolescent","recurrent residual angiofibroma MRI"],
related: ["epistaxis-child","epistaxis-adult","nasal-obstruction","nasal-polyps","rhinosporidiosis","nasal-septum-disorders","childhood-solid-tumours","rhabdomyosarcoma","sinusitis-child","recurrent-respiratory-papillomatosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenage boy with unilateral nasal blockage and recurrent heavy one-sided nosebleeds has juvenile nasopharyngeal angiofibroma until proven otherwise — get contrast CT/MRI (do not biopsy in clinic: catastrophic bleeding), stage it (Radkowski), and refer for endoscopic resection with or without preoperative embolisation; follow with MRI for residual disease.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Teenage boys.</p></div>
<div><h4>Symptoms</h4><p>Unilateral block + bleed.</p></div>
<div><h4>Imaging</h4><p>CT/MRI.</p></div>
<div><h4>Never</h4><p>Clinic biopsy.</p></div>
<div><h4>Rx</h4><p>Endoscopic resection.</p></div>
<div><h4>Adjunct</h4><p>Embolisation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any adolescent boy with recurrent unilateral epistaxis should have CT at JDWNRH before biopsy; embolisation and complex resection may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.5% of head and neck tumours (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Androgen-sensitive vascular tumour, possibly from remnant first branchial arch artery.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for embolisation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Obstruction, epistaxis, rhinorrhoea, hyponasal voice, facial swelling, proptosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Antrochoanal polyp, rhinosporidiosis, rhabdomyosarcoma, lymphoma, nasopharyngeal carcinoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Nasal endoscopy (look, don't biopsy), contrast CT, MRI, angiography with embolisation.</li></ul>
` },

{ id: "staging", title: "JNA tool", html: `
<p>Enter extent: the tool stages approximately.</p>
<div class="calc" data-calc="jnacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical resection; radiotherapy selected.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")} for bleeding (adjunct).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Girls with nasal mass: think other diagnoses.</li><li>Intracranial extension: skull base team.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old, recurrent left epistaxis", "CT before anything"],["Torrential bleed in clinic", "Pack, resuscitate, IR"],["Residual on MRI", "Observe or re-resect"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, recurrence, visual loss, intracranial extension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI at 3–6 months post-op, then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adolescent male, unilateral obstruction + epistaxis", [F.s("Endoscopy (no biopsy) + CT/MRI"), F.a, F.d("JNA?"), F.b([["Yes", F.e("Stage → embolise ± endoscopic resection")], ["No", F.e("Other nasal mass")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Clinic biopsy", "Massive haemorrhage", "Image first"],["Repeated cautery for epistaxis", "Delay", "Unilateral + male teen = image"],["No post-op MRI", "Missed residual", "Scheduled MRI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Adolescent boy.")}
${qa("Intern/MO", "What not to do?", "Biopsy in clinic.")}
${qa("Specialist", "Staging system?", "Radkowski.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">JNA review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4443565/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Lund. Current management of juvenile angiofibromas (via search summary). <a href="https://discovery.ucl.ac.uk/1542903/" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-3">JNA revised staging (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/16550949/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Staging, surgery, embolisation", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, imaging, no-biopsy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "jnacalc"]], "qc")}
` }
]
});
