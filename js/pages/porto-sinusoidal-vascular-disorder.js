/* Porto-sinusoidal vascular disorder (non-cirrhotic portal hypertension, NRH) — NEW (batch N-317, 22 Dec 2026). Related: cirrhosis-adult, portal-vein-thrombosis, ugib-adult, splenomegaly-approach, primary-immunodeficiency, liver-transplant-recipient, ascites-approach, sinusoidal-obstruction-syndrome, hepatopulmonary-syndrome, budd-chiari-syndrome. Sources (search summaries): De Gottardi A et al. VALDIG PSVD proposal (Lancet Gastroenterol Hepatol 2019; reviewed PMC11090185, MDPI Livers 2026 — umbrella term; biopsy without cirrhosis; three feature sets); 2026 multisociety consensus (Annals of Hepatology — PSVD/NCPF interchangeable; standardised histology); Baveno VII (screening endoscopy required in all PSVD). Associations, presentation, variceal/anticoagulation management, TIPS recalled, marked. Calculator: psvdcalc. */
registerPage({
id: "porto-sinusoidal-vascular-disorder",
title: "Porto-sinusoidal vascular disorder (non-cirrhotic portal hypertension, NRH)",
subtitle: "Portal hypertension or typical portal/sinusoidal lesions without cirrhosis. VALDIG 2019 proposed the umbrella term, which includes nodular regenerative hyperplasia, obliterative portal venopathy and incomplete septal cirrhosis (via search summary). Diagnosis (via search summary): an adequate liver biopsy without cirrhosis plus one of three VALDIG feature sets (specific portal hypertension signs, or specific/non-specific histology). A 2026 multisociety consensus treats PSVD and NCPF as interchangeable and adds standardised histological criteria. Varices (via search summary): Baveno VII says endoscopic variceal screening is required in all PSVD, because elastography rules do not apply. Recalled: Associations: immunodeficiency (CVID), HIV/didanosine, thiopurines, oxaliplatin, autoimmune disease, thrombophilia, arsenic; NCPF in South Asia; Liver function usually preserved; presents with variceal bleeding and splenomegaly; liver stiffness lower than expected; Manage varices as in cirrhosis (NSBB, band ligation); treat portal vein thrombosis with anticoagulation; TIPS or transplant if refractory;",
age: "Adults (young–middle age)", specs: ["gi","medicine"],
keywords: ["porto-sinusoidal vascular disorder","non-cirrhotic portal hypertension","nodular regenerative hyperplasia","idiopathic portal hypertension","VALDIG criteria","variceal bleed normal liver function","splenomegaly varices no cirrhosis","thiopurine oxaliplatin NRH","CVID liver","non-cirrhotic portal fibrosis India","liver biopsy portal venopathy","portal vein thrombosis anticoagulation"],
related: ["cirrhosis-adult","portal-vein-thrombosis","ugib-adult","splenomegaly-approach","primary-immunodeficiency","liver-transplant-recipient","ascites-approach","sinusoidal-obstruction-syndrome","hepatopulmonary-syndrome","budd-chiari-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Variceal bleeding or splenomegaly with preserved liver function and liver stiffness too low for cirrhosis suggests porto-sinusoidal vascular disorder — confirm with liver biopsy (no cirrhosis), look for causes (thiopurines, oxaliplatin, CVID, HIV, autoimmune, thrombophilia), screen all patients endoscopically for varices, manage varices as in cirrhosis, and anticoagulate portal vein thrombosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Varices, normal LFT.</p></div>
<div><h4>Biopsy</h4><p>No cirrhosis.</p></div>
<div><h4>Includes</h4><p>NRH.</p></div>
<div><h4>Screen</h4><p>Endoscopy all.</p></div>
<div><h4>Varices</h4><p>NSBB/EVL.</p></div>
<div><h4>PVT</h4><p>Anticoagulate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, young patients with variceal bleeding and normal liver tests should have Doppler and biopsy consideration at JDWNRH; endoscopic band ligation is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised cause of portal hypertension ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obliteration of small portal veins and sinusoidal changes → presinusoidal/sinusoidal hypertension.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Anticoagulation without thrombosis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Variceal bleed, splenomegaly, cytopenias, ascites (late).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cirrhosis, PVT, Budd-Chiari, schistosomiasis, SOS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Elastography, Doppler/CT, endoscopy, biopsy, HVPG (often normal), thrombophilia screen.</li></ul>
` },

{ id: "staging", title: "PSVD tool", html: `
<p>Enter findings: the tool suggests diagnosis and care.</p>
<div class="calc" data-calc="psvdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Varices, PVT, cause.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")}; ${dr("carvedilol")}; ${dr("enoxaparin")}/${dr("warfarin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: variceal screening before/early pregnancy.</li><li>CVID: immunology co-care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Variceal bleed, stiffness 8 kPa", "Think PSVD — biopsy"],["Azathioprine + splenomegaly", "NRH — review drug"],["New PVT", "Anticoagulate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Variceal bleeding, PVT, hepatopulmonary syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopy surveillance; Doppler for PVT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Portal hypertension, low stiffness", [F.s("Doppler + biopsy"), F.a, F.d("No cirrhosis?"), F.b([["Yes", F.e("PSVD: endoscopy, find cause, PVT check")], ["No", F.e("Cirrhosis pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled cryptogenic cirrhosis", "Wrong prognosis", "Biopsy"],["Skipping endoscopy by stiffness", "Missed varices", "Screen all"],["Missing drug cause", "Progression", "Drug review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Portal hypertension without cirrhosis.")}
${qa("Intern/MO", "Drug causes?", "Thiopurines, oxaliplatin.")}
${qa("Specialist", "Variceal screening rule?", "Endoscopy in all.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PSVD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PSVD/NCPF multisociety consensus 2026 (via search summary). <a href="https://www.elsevier.es/en-revista-annals-hepatology-16-articulo-a-multisociety-consensus-statement-on-S1665268126000402" target="_blank" rel="noopener">Ann Hepatol</a></li>
<li id="ref-3">PSVD review (Livers 2026) (via search summary). <a href="https://www.mdpi.com/2673-4389/6/2/27" target="_blank" rel="noopener">MDPI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, screening", "<span class='warn'>Search summary</span>", "VALDIG/Baveno"],["Associations, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "psvdcalc"]], "qc")}
` }
]
});
