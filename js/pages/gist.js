/* Gastrointestinal stromal tumour (GIST). NEW disease (batch N-95, 9 Dec 2026). Related: gastric-cancer-adult, ugib-adult, neurocutaneous-syndromes, hypereosinophilic-syndrome.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: imatinib not found — referral.
   Merck Manual Professional, Gastrointestinal stromal tumors (May 2025, read directly 9 Dec 2026: from interstitial cells of Cajal; a
   soft-tissue sarcoma, commonest GI sarcoma; rare; most KIT mutations, some PDGFRA, some after abdominal radiotherapy, rest wild-type;
   one study 51% stomach, 36% small bowel; syndromes — NF1, Carney-Stratakis (SDH); malignant potential by site, size and mitotic rate —
   small gastric low-mitotic tumours best; symptoms bleeding, dyspepsia, obstruction; often incidental on imaging; diagnosis endoscopy with
   biopsy and EUS; CD117 (KIT) and DOG-1 positive; staging CT chest/abdomen/pelvis; localized — surgical removal; metastatic (usually liver)
   sometimes surgery; imatinib for unresectable/metastatic CD117-positive and as adjuvant for high-risk after resection, usually 3 years;
   neoadjuvant for borderline resectable; sunitinib, regorafenib if imatinib-refractory; avapritinib first line for PDGFRA exon 18 incl. D842V).
   Hirano H et al. Updated Asian consensus guidelines for GIST (2025). Gastric Cancer 2026 (PMC13525072, open access, read directly:
   mutational analysis incl. NGS when diagnosis indeterminate; KIT exon 9 ~10%, mostly duodenum/small bowel/rectum; PDGFRA D842V imatinib-
   resistant; modified NIH (Joensuu) and AFIP risk classifications; rupture adverse; adjuvant imatinib 3 years strongly recommended for
   high-risk GIST (SSG XVIII/AIO); 800 mg vs 400 mg adjuvant no survival benefit in exon 9; dose escalation to 800 mg daily may be
   considered for exon 9 especially after progression on standard dose). */
registerPage({
id: "gist",
title: "Gastrointestinal Stromal Tumour (GIST)",
subtitle: "An uncommon tumour that grows from the wall of the stomach or small bowel. It may cause bleeding (black stools or vomiting blood), indigestion, a lump or blockage — or be found by chance on a scan. Surgery cures many. A targeted tablet, imatinib, has transformed outcomes for tumours that have spread or are at high risk of coming back.",
age: "Adults", specs: ["onc", "gi", "surg"],
keywords: ["GIST", "gastrointestinal stromal tumour", "gastrointestinal stromal tumor", "submucosal gastric tumour", "imatinib", "CD117", "DOG1", "KIT mutation", "GI sarcoma", "stomach lump bleeding"],
related: ["gastric-cancer-adult", "ugib-adult", "neurocutaneous-syndromes"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A submucosal tumour of the stomach or small bowel that bleeds, causes dyspepsia or obstruction, or is found incidentally may be a GIST; confirm by biopsy staining for CD117 (KIT) and DOG-1 (Merck).${r(1)} Localised tumours are removed surgically. Risk of recurrence depends on site, size, mitotic count and rupture; high-risk tumours get 3 years of adjuvant imatinib (Asian consensus 2025).${r(2)}</p>
<div class="glance">
<div><h4>Origin</h4><p>Interstitial cells of Cajal.</p></div>
<div><h4>Where</h4><p>Stomach ~50%; small bowel ~⅓.</p></div>
<div><h4>Presents</h4><p>Bleeding, dyspepsia, mass.</p></div>
<div><h4>Stains</h4><p>CD117 (KIT), DOG-1.</p></div>
<div><h4>Treat</h4><p>Surgery.</p></div>
<div><h4>Drug</h4><p>Imatinib.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section, and imatinib was not found on the NEML 2025. Endoscopy, CT and surgery are needed; immunohistochemistry, mutation testing and imatinib need referral. A patient with upper GI bleeding and a smooth submucosal lump on endoscopy should be referred for biopsy and staging.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Type", "Soft-tissue sarcoma; commonest sarcoma of the GI tract (Merck)"],
["Genetics", "Mostly KIT; some PDGFRA; KIT exon 9 ~10% (Asian consensus); some wild-type (Merck)"],
["Sites", "Stomach 51%, small bowel 36% in one study (Merck)"],
["Syndromes", "Neurofibromatosis type 1; Carney-Stratakis (SDH deficiency) (Merck)"],
["Behaviour", "Often slow-growing, but variable malignant potential (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("GIST", [F.s("KIT or PDGFRA activating mutation"), F.a, F.e("Growth of gut-wall pacemaker (Cajal) cells"), F.a, F.b([["Mucosal ulceration", F.e("Bleeding")], ["Growth", F.e("Mass, obstruction")], ["Spread", F.e("Liver, peritoneum")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>Merck says adjuvant imatinib is "generally" given for 3 years; the Asian consensus "strongly recommends" 3 years for high-risk GIST and accepts either the AFIP or modified NIH risk classification.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["GI bleeding — melaena, haematemesis, anaemia", "Merck"],
["Dyspepsia", "Merck"],
["Obstruction", "Merck"],
["Incidental finding on imaging", "Merck"],
["Liver metastases", "Merck"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Gastric adenocarcinoma", "Mucosal lesion on biopsy — see gastric-cancer-adult"],
["Other submucosal tumours", "CD117/DOG-1 staining separates GIST (Merck)"],
["Lymphoma", "Immunohistochemistry"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Endoscopy with biopsy", "Diagnosis (Merck)"],
["Endoscopic ultrasound", "Local staging; guided biopsy (Merck; Asian consensus)"],
["Immunohistochemistry CD117, DOG-1", "Pathognomonic (Merck)"],
["CT chest, abdomen, pelvis", "Staging (Merck)"],
["Mutation analysis (KIT, PDGFRA; NGS)", "Drug choice; indeterminate cases (Asian consensus)"],
["Mitotic count, size, rupture", "Recurrence risk (Asian consensus)"]])}
` },

{ id: "staging", title: "GIST recurrence risk (modified NIH)", html: `
<p>Enter site, size and mitotic count after surgery; the tool gives the modified NIH risk group (Asian consensus 2025).</p>
<div class="calc" data-calc="gistrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Localised</b>: surgical removal (Merck).${r(1)}</li>
<li><b>High risk after resection</b>: adjuvant imatinib for 3 years (Asian consensus 2025; Merck).${r(2)}</li>
<li><b>Borderline resectable</b>: imatinib before surgery to shrink (Merck).</li>
<li><b>Unresectable or metastatic</b> (CD117-positive): imatinib; surgery for selected liver metastases (Merck).</li>
<li><b>Imatinib-refractory</b>: sunitinib or regorafenib (Merck).</li>
<li><b>PDGFRA exon 18 (D842V)</b>: avapritinib first line (Merck).</li>
<li><b>KIT exon 9</b>: imatinib 800 mg daily may be considered, especially after progression (Asian consensus).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use / dose", "Source"], [
["Imatinib", "Adjuvant 3 years (high risk); metastatic; standard dose 400 mg daily, 800 mg for some exon 9", "Asian consensus 2025 (1 source for dose); Merck"],
["Sunitinib, regorafenib", "After imatinib failure", "Merck"],
["Avapritinib", "PDGFRA D842V", "Merck"]])}
<p class="small">Oncology prescription only.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Neurofibromatosis type 1", "Higher GIST risk (Merck)"],
["Carney-Stratakis (SDH deficiency)", "Familial GIST syndrome (Merck)"],
["Small gastric tumours, low mitoses", "Best outcome (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man, 60, melaena; smooth gastric submucosal mass", "EUS-guided biopsy, CD117/DOG-1, CT"],
["Resected 7 cm gastric GIST, 3 mitoses/50 HPF", "Intermediate risk (modified NIH) — oncology follow-up"],
["Resected 6 cm small-bowel GIST, 3 mitoses/50 HPF", "High risk — adjuvant imatinib 3 years"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["GI haemorrhage", "Merck"],
["Obstruction", "Merck"],
["Liver metastases", "Merck"],
["Recurrence (higher after rupture)", "Asian consensus"],
["Imatinib resistance", "Merck; Asian consensus"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Oncology follow-up with imaging according to recurrence risk (Asian consensus 2025).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "GIST — DOG1 immunostain", src: "images/gist-dog1.jpg", mod: "Histology, DOG1 immunohistochemistry", ctx: "Gastrointestinal stromal tumour", loc: "Tumour tissue", find: "Sheets of spindle cells with strong diffuse brown cytoplasmic staining", interp: "DOG-1 positivity (with CD117) confirms GIST (Merck)", by: "CoRus13 (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Gastrointestinal_stromal_tumor_(GIST)_-_DOG1,_intermed._mag.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Submucosal GI mass", [F.s("Endoscopy + EUS biopsy; CD117/DOG-1"), F.a, F.s("CT staging; mutation testing"), F.a, F.d("Resectable?"), F.a, F.b([["Yes", F.s("Surgery → risk score")], ["No/metastatic", F.e("Imatinib")]]), F.a, F.d("High risk?"), F.a, F.b([["Yes", F.e("Adjuvant imatinib 3 y")], ["No", F.ok("Follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating every GIST the same", "Risk varies hugely", "Site, size, mitoses, rupture (Asian consensus)"],
["Imatinib for D842V", "Resistant", "Mutation test (Asian consensus; Merck)"],
["Stopping adjuvant early", "Recurrence", "3 years for high risk"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cell of origin?", "Interstitial cells of Cajal (Merck).")}
${qa("Intern/MO", "Two confirmatory stains?", "CD117 (KIT) and DOG-1 (Merck).")}
${qa("Specialist", "Adjuvant imatinib duration for high-risk GIST?", "3 years (Asian consensus 2025).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Gastrointestinal stromal tumors (May 2025). <a href="https://www.merckmanuals.com/professional/gastrointestinal-disorders/tumors-of-the-gastrointestinal-tract/gastrointestinal-stromal-tumors-gists" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Hirano H, et al. Updated Asian consensus guidelines for the diagnosis and management of GIST (2025). Gastric Cancer 2026. <a href="https://europepmc.org/article/PMC/PMC13525072" target="_blank" rel="noopener">Europe PMC (open access)</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; imatinib not on NEML"],
["Merck + Asian consensus", "<span class='pass'>Read directly</span>", ""],
["Imatinib dose", "<span class='unv'>1 source</span>", "Asian consensus"],
["Calculator", "<span class='pass'>Tested</span>", "gistrisk"]], "qc")}` }
]
});
