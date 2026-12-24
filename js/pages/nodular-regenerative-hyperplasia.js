/* Nodular regenerative hyperplasia of the liver — NEW (batch N-350, 22 Dec 2026). Related: abnormal-lfts, cirrhosis-adult, portal-vein-thrombosis, budd-chiari-syndrome, ugib-adult, crohns-adult, uc-adult, ra-adult, hepatic-hydrothorax, chylous-ascites. Sources (search summaries): Hartleb M et al. NRH: evolving concepts (World J Gastroenterol 2011; PMC3070012 — diffuse nodules, little fibrosis; NCPH; associations; imaging problematic; reticulin histology; prognosis depends on underlying disease); Kaze et al. 82 patients + systematic review 2024 (PubMed 39569693 — 33% incidental; epiphenomenon); thiopurine IBD reports (PubMed 21472097); chemotherapy-associated vascular injury; HIV-associated NRH; NRH and liver transplantation systematic review (PMC11235372). Clinical picture, drug withdrawal, portal hypertension management recalled, marked. Calculator: nrhcalc. */
registerPage({
id: "nodular-regenerative-hyperplasia",
title: "Nodular regenerative hyperplasia of the liver",
subtitle: "Diffuse small regenerative liver nodules without fibrosis that cause non-cirrhotic portal hypertension (via search summary). Via search summary: Associations: thiopurines (azathioprine), chemotherapy (vascular injury), rheumatological, haematological and immune diseases, HIV; Imaging is unreliable; biopsy excludes cirrhosis; A third are incidental; Severe portal hypertension may need transplant; Recalled: Typical picture: varices or splenomegaly with normal liver function and normal or near-normal elastography; Stop the offending drug; Manage portal hypertension as in cirrhosis (beta-blocker, banding); TIPS if refractory;",
age: "Adults (any age with associated diseases)", specs: ["gi"],
keywords: ["nodular regenerative hyperplasia","non-cirrhotic portal hypertension","azathioprine liver","thiopurine NRH","oxaliplatin liver injury","varices normal liver function","liver biopsy reticulin","porto-sinusoidal vascular disease","HIV liver NRH","splenomegaly varices","elastography normal portal hypertension","rheumatoid Felty"],
related: ["abnormal-lfts","cirrhosis-adult","portal-vein-thrombosis","budd-chiari-syndrome","ugib-adult","crohns-adult","uc-adult","ra-adult","hepatic-hydrothorax","chylous-ascites"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Varices, splenomegaly or low platelets with largely normal liver tests and no cirrhosis on elastography should raise nodular regenerative hyperplasia — a cause of non-cirrhotic portal hypertension linked to azathioprine, oxaliplatin-type chemotherapy, autoimmune and blood disorders, and HIV: confirm with liver biopsy (reticulin stain), stop any offending drug, manage portal hypertension as in cirrhosis (beta-blocker or banding), and refer refractory cases for TIPS or transplant.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Picture</h4><p>Varices, normal LFT.</p></div>
<div><h4>Drugs</h4><p>Azathioprine.</p></div>
<div><h4>Other</h4><p>Autoimmune, HIV.</p></div>
<div><h4>Confirm</h4><p>Biopsy.</p></div>
<div><h4>Stop</h4><p>Offending drug.</p></div>
<div><h4>Treat</h4><p>Portal hypertension.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients on long-term azathioprine for IBD, autoimmune hepatitis or transplants should have platelets and spleen size monitored ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in ~2.6% of autopsies (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obliterative portal venopathy → uneven perfusion → nodular regeneration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Disease vs epiphenomenon.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often silent; variceal bleed, splenomegaly, ascites rarely.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cirrhosis, portal vein thrombosis, schistosomiasis, idiopathic NCPH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Elastography, Doppler, endoscopy, biopsy with reticulin.</li></ul>
` },

{ id: "staging", title: "NRH tool", html: `
<p>Enter findings: the tool estimates likelihood.</p>
<div class="calc" data-calc="nrhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Drug withdrawal; portal hypertension care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("propranolol")} or ${dr("carvedilol")} for varices; stop ${dr("azathioprine")} if implicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV on older antiretrovirals (didanosine): NRH risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Variceal bleed", "Standard UGIB/variceal care"],["Thiopurine essential", "Specialist risk-benefit"],["Refractory ascites/bleeds", "TIPS, transplant"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Variceal haemorrhage, portal vein thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Endoscopic surveillance; platelets.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Portal hypertension, normal LFTs", [F.s("Elastography, Doppler"), F.a, F.d("No cirrhosis/PVT?"), F.b([["Yes", F.e("Biopsy → NRH")], ["No", F.e("Cirrhosis/PVT pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming cirrhosis", "Missed cause", "Elastography"],["Continuing culprit drug", "Progression", "Review drugs"],["No variceal screening", "Bleed", "Endoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Portal hypertension without cirrhosis.")}
${qa("Intern/MO", "Drug cause?", "Azathioprine.")}
${qa("Specialist", "Biopsy stain?", "Reticulin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NRH review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3070012/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NRH 82 patients and systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39569693/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NRH and liver transplantation (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11235372/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Associations, diagnosis", "<span class='warn'>Search summary</span>", "Reviews"],["Management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nrhcalc"]], "qc")}
` }
]
});
