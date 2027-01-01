/* Alström syndrome — NEW (batch N-436, 22 Dec 2026). Related: bardet-biedl-syndrome, retinitis-pigmentosa, cardiomyopathy-adult, dilated-cardiomyopathy, obesity-child, hearing-loss, prediabetes, ckd-adult, lipids-adult, genetic-counselling. Sources (search summaries): Tahani N et al. Consensus clinical management guidelines for Alström syndrome, Orphanet J Rare Dis 2020;15:253 (PMC7504843, 10.1186/s13023-020-01468-8 — absence of prior guidelines, ALMS1 autosomal recessive multisystem disease, feature list including visual disturbance, hearing impairment, cardiomyopathy, childhood obesity, extreme insulin resistance, accelerated NAFLD, renal, respiratory, endocrine and urological disease, benefit of early diagnosis, multidisciplinary team, audiology at diagnosis and annually with hearing aids or cochlear implants, dietetic review every 6–12 months). Ciliary biology and contrast with Bardet–Biedl, infantile nystagmus and photophobia, the biphasic cardiomyopathy pattern, metabolic complications including hypertriglyceridaemia and pancreatitis, preserved intelligence, and the practical surveillance and treatment list recalled, marked. Calculator: alstcalc. */
registerPage({
id: "alstrom-syndrome",
title: "Alström syndrome",
subtitle: "Consensus clinical management guidelines (via search summary): the 2020 European consensus by the European Alström Syndrome society notes there are no national or international management guidelines to guide how best to care for these patients, and describes the condition as a progressive, multisystemic disorder caused by autosomal recessive variants in ALMS1, characterised by visual disturbance, hearing impairment, cardiomyopathy, childhood obesity, extreme insulin resistance, accelerated non-alcoholic fatty liver disease, renal dysfunction, respiratory disease, and endocrine and urological disorders; early diagnosis and intervention can slow the progression of multi-organ dysfunction and improve longevity and quality of life, and a multidisciplinary team of allied healthcare professionals, preferably with expertise in the condition, should provide care and follow-up; audiological evaluation of both ears is recommended at diagnosis and annually thereafter, with hearing aids or cochlear implants offered when appropriate as a strong recommendation; dietetic review is listed every 6–12 months or as clinically needed. Recalled: ALMS1 is another ciliary protein, so like Bardet–Biedl this is a ciliopathy, but the distinguishing features are the absence of polydactyly and the presence of sensorineural deafness and cardiomyopathy; the earliest sign is in infancy — nystagmus and severe photophobia from a cone–rod dystrophy, so the child avoids light and may be thought to have a behavioural problem, and vision deteriorates to blindness usually by the teens or twenties; an infantile dilated cardiomyopathy appears in about 40% in the first year and often resolves, only for a second cardiomyopathy — dilated or restrictive — to develop in adolescence or adult life, which is why cardiac surveillance must continue even after apparent recovery; obesity begins in early childhood, with acanthosis nigricans, extreme insulin resistance and type 2 diabetes often before the teens, severe hypertriglyceridaemia that can cause pancreatitis, fatty liver progressing to fibrosis and cirrhosis, and progressive renal impairment; hearing loss begins in childhood and is progressive; intelligence is usually normal, which distinguishes it from Bardet–Biedl syndrome and matters greatly for education and expectations; management — metformin and insulin sensitisers for diabetes, aggressive triglyceride control with fibrates and diet, annual echocardiography and natriuretic peptides, annual audiology with hearing aids or cochlear implants, annual renal and liver assessment with elastography, early registration for visual impairment and Braille teaching while some vision remains, and weight management.",
age: "Infants, children and adults", specs: ["paeds","cardio","endo"],
keywords: ["alstrom syndrome","alms1","cone rod dystrophy infant nystagmus","photophobia baby","obesity with deafness and cardiomyopathy","extreme insulin resistance child","ciliopathy without polydactyly","acanthosis nigricans child"],
related: ["bardet-biedl-syndrome","retinitis-pigmentosa","cardiomyopathy-adult","dilated-cardiomyopathy","obesity-child","hearing-loss","prediabetes","ckd-adult","lipids-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with nystagmus and such severe photophobia that they turn away from light, who later becomes obese with acanthosis nigricans, deafness and type 2 diabetes before the teens, has Alström syndrome — a ciliopathy without polydactyly; a dilated cardiomyopathy in the first year may resolve completely and then return in adolescence, so annual echocardiography must continue regardless, and intelligence is normal, which changes everything about schooling and expectations.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Nystagmus, light-averse.</p></div>
<div><h4>Ears</h4><p>Progressive deafness.</p></div>
<div><h4>Heart</h4><p>Twice over.</p></div>
<div><h4>Sugar</h4><p>Extreme resistance.</p></div>
<div><h4>Liver</h4><p>Fatty, fibrotic.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an infant with nystagmus and marked light avoidance should have an eye assessment rather than reassurance; if obesity, deafness or acanthosis nigricans follow, think of this syndrome. Local priorities are annual echocardiography even after an infantile cardiomyopathy resolves, HbA1c and triglycerides, hearing aids, and school support that assumes normal intelligence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare autosomal recessive ciliopathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ALMS1 is a centrosomal and ciliary protein; its loss damages photoreceptors, hair cells, cardiac and metabolic tissues, producing progressive multi-organ disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals and metabolic targets.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile nystagmus and photophobia from cone–rod dystrophy; blindness by the teens or twenties.</li><li>Progressive sensorineural deafness; obesity with extreme insulin resistance and diabetes.</li><li>Dilated or restrictive cardiomyopathy, fatty liver, renal impairment; normal intelligence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Bardet–Biedl syndrome", "Polydactyly and learning difficulty; no deafness or cardiomyopathy"],["Leber congenital amaurosis", "Isolated retinal disease"],["Wolfram syndrome", "Diabetes insipidus, optic atrophy, type 1 diabetes"],["Prader–Willi syndrome", "Neonatal hypotonia, hyperphagia, methylation test"],["Mitochondrial disease", "Lactate, different organ pattern"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ALMS1 sequencing; electroretinography.</li><li>Echocardiography and natriuretic peptides; audiometry.</li><li>HbA1c, insulin, triglycerides, liver function and elastography, creatinine.</li></ul>
` },

{ id: "staging", title: "Alström syndrome tool", html: `
<p>Enter age, HbA1c and triglycerides: the tool sets out the surveillance programme.</p>
<div class="calc" data-calc="alstcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Annual echocardiography lifelong, even after infantile cardiomyopathy resolves.${r(1,2)}</li><li>${dr("metformin")} and insulin sensitisers; aggressive triglyceride control.</li><li>Audiology at diagnosis and annually; hearing aids or cochlear implants.</li><li>Annual renal and liver assessment; early low-vision and Braille teaching.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Insulin resistance is extreme — very large insulin doses may be needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: cardiomyopathy may be the presenting problem.</li><li>Adults: fibrosis, renal failure and restrictive cardiomyopathy dominate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infantile cardiomyopathy recovers", "Keep annual echocardiography — a second cardiomyopathy is common"],["Triglycerides very high", "Fibrate and diet; risk of pancreatitis"],["Child labelled as having learning difficulty", "Intelligence is usually normal — reassess support needs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, deafness, heart failure, diabetes complications, cirrhosis, renal failure, pancreatitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual multisystem review in a specialist team; dietetics every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant nystagmus and photophobia, later obesity and deafness", [F.s("Electroretinography, audiometry, echocardiogram; ALMS1 testing"), F.a, F.d("ALMS1 variants confirmed?"), F.b([["Yes", F.e("Alström syndrome: lifelong multisystem surveillance")], ["No", F.e("Other ciliopathies and retinal dystrophies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping cardiac follow-up after recovery", "Second cardiomyopathy missed", "Annual echocardiography"],["Assuming learning difficulty", "Education withheld", "Intelligence is usually normal"],["Treating diabetes with standard doses", "Poor control", "Expect extreme insulin resistance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ALMS1.")}
${qa("Intern/MO", "What distinguishes it from Bardet–Biedl syndrome?", "Deafness and cardiomyopathy, without polydactyly.")}
${qa("Specialist", "What is the cardiac pattern?", "Infantile cardiomyopathy that may resolve, then a second cardiomyopathy later.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Consensus clinical management guidelines for Alström syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7504843/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Alström syndrome consensus, Orphanet J Rare Dis 2020 (via search summary). <a href="https://link.springer.com/10.1186/s13023-020-01468-8" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Feature list, multidisciplinary model, audiology and dietetic recommendations", "<span class='warn'>Search summary</span>", "2020 consensus"],["Infantile eye signs, biphasic cardiomyopathy, metabolic detail, normal intelligence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "alstcalc"]], "qc")}
` }
]
});
