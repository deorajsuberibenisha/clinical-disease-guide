/* Blastocystis and Dientamoeba fragilis in stool — NEW (batch N-352, 22 Dec 2026). Related: chronic-diarrhoea-adult, ibs-adult, worms-child, soil-transmitted-helminths-adult, fever-returned-traveller, travel-medicine, toddler-diarrhoea, cyclosporiasis, coeliac-malabsorption, crohns-adult. Sources (search summaries): Update on pathogenic potential and treatment options for Blastocystis (PMC4039988 — controversy; metronidazole; resistance; paromomycin, TMP-SMX alternatives); Eradication of Blastocystis in humans: really necessary for all? (PubMed 26780545 — do not treat few cysts asymptomatic); Eradication of Blastocystis carriage: reality or delusion (PubMed 19834337); PubMed 22075794; PMC5554277 (subtypes inconsistent); 2026 Clin Microbiol Infect narrative review (detection ≠ disease in immunocompetent; harms of treatment). Exclude other causes, no test of cure recalled, marked. Calculator: blastocalc. */
registerPage({
id: "blastocystis-dientamoeba",
title: "Blastocystis and Dientamoeba fragilis in stool",
subtitle: "Common intestinal protists often reported on stool PCR or microscopy (via search summary). Via search summary: Pathogenicity is disputed; in healthy hosts, detection does not mean disease; Do not treat asymptomatic carriers; treating causes unnecessary antibiotics, anxiety and repeat testing; Consider treatment only for persistent symptoms after other causes are excluded: metronidazole first; alternatives paromomycin or co-trimoxazole; failures are common; Recalled: Look first for other causes: giardia, coeliac disease, IBS, IBD; Do not repeat stool tests to \"prove clearance\";",
age: "All ages", specs: ["id","gi"],
keywords: ["Blastocystis","Dientamoeba fragilis","stool parasite PCR","intestinal protozoa","asymptomatic carriage","metronidazole protozoa","paromomycin","IBS overlap","chronic diarrhoea parasite","stool microscopy","antimicrobial stewardship","test of cure"],
related: ["chronic-diarrhoea-adult","ibs-adult","worms-child","soil-transmitted-helminths-adult","fever-returned-traveller","travel-medicine","toddler-diarrhoea","cyclosporiasis","coeliac-malabsorption","crohns-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A stool report showing Blastocystis or Dientamoeba fragilis usually reflects harmless carriage: do not treat people without symptoms, look first for other causes of persistent diarrhoea, pain or bloating (giardia, coeliac disease, IBS, IBD), and consider a course of metronidazole only for persistent symptoms with no other explanation — and avoid repeat stool tests to "prove clearance".${r(1,2,3)}</p>
<div class="glance">
<div><h4>Usually</h4><p>Carriage.</p></div>
<div><h4>No symptoms</h4><p>Don't treat.</p></div>
<div><h4>First</h4><p>Other causes.</p></div>
<div><h4>If treating</h4><p>Metronidazole.</p></div>
<div><h4>Alternatives</h4><p>Paromomycin.</p></div>
<div><h4>Avoid</h4><p>Test of cure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, stool microscopy often reports protozoa; prioritise giardia, amoebiasis and helminths, which are treatable and pathogenic ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Blastocystis is among the commonest gut organisms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Uncertain; subtypes may differ.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pathogenicity.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; possibly diarrhoea, pain, bloating, urticaria.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Giardiasis, coeliac, IBS, IBD, bile-acid diarrhoea.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full stool PCR panel, coeliac serology, FBC, CRP, faecal calprotectin.</li></ul>
` },

{ id: "staging", title: "Stool protist tool", html: `
<p>Enter details: the tool helps decide on treatment.</p>
<div class="calc" data-calc="blastocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure; treat selectively.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metronidazole")}; alternatives paromomycin or ${dr("cotrimoxazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Immunocompromised: lower threshold to treat.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Alarm features", "Investigate (colonoscopy)"],["Failed metronidazole", "Reconsider diagnosis"],["Patient wants clearance test", "Explain carriage"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Mostly from unnecessary treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom-based.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blastocystis/Dientamoeba reported", [F.s("Symptoms?"), F.a, F.d("Persistent, no other cause?"), F.b([["Yes", F.e("Consider metronidazole")], ["No", F.e("No treatment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating carriers", "Side effects", "Symptom-based"],["Stopping work-up", "Missed coeliac/IBD", "Look further"],["Repeat testing", "Anxiety", "No test of cure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Treat asymptomatic?", "No.")}
${qa("Intern/MO", "Drug if needed?", "Metronidazole.")}
${qa("Specialist", "Alternatives?", "Paromomycin, TMP-SMX.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Blastocystis pathogenicity and treatment (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4039988/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Eradication of Blastocystis: necessary? (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26780545/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Blastocystis subtypes (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5554277/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment approach", "<span class='warn'>Search summary</span>", "Reviews"],["Work-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "blastocalc"]], "qc")}
` }
]
});
