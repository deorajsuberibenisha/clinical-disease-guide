/* Osteopetrosis ("marble bone disease") — NEW (batch N-173, 22 Dec 2026). Related: osteogenesis-imperfecta, pancytopenia-aplastic, hepatomegaly-approach, hearing-loss, low-vision, fracture-adult, ckd-adult, calcium-adult. Sources (search summaries): GeneReviews CLCN7-related osteopetrosis (NBK1127/PubMed 20301306): HSCT can cure ARO but cranial nerve damage usually irreversible — transplant early; annual FBC, ophthalmology, audiology. PMC2654865 (Stark & Savarirayan 2009): ARO fatal within first decade without HSCT; HSCT only cure for infantile malignant form; supportive — calcium for hypocalcaemic seizures, transfusions, antibiotics, immunoglobulin; ADO II supportive, normal life expectancy. PMC6389615 table: TCIRG1 severe → HSCT; CLCN7 depends on CNS involvement. ESID osteopetrosis registry protocol. Radiology (bone-in-bone, sandwich vertebrae, Erlenmeyer flask), osteomyelitis jaw, carbonic anhydrase II with RTA recalled, marked. Calculator: opcheck. */
registerPage({
id: "osteopetrosis",
title: "Osteopetrosis (\"marble bone disease\")",
subtitle: "Osteopetrosis is a group of inherited disorders in which osteoclasts fail, so bones become dense but brittle. The severe infantile autosomal recessive form causes marrow failure, enlarged liver and spleen, blindness and deafness from cranial nerve compression, and hypocalcaemia. It is fatal without haematopoietic stem cell transplant (HSCT). The milder autosomal dominant form (Albers-Schönberg) causes fractures, osteomyelitis of the jaw and back pain in adults. X-rays show uniform dense bone.",
age: "Infants (recessive), adolescents/adults (dominant)", specs: ["paeds","ortho","onc"],
keywords: ["osteopetrosis","marble bone disease","Albers-Schonberg disease","autosomal recessive osteopetrosis","infantile malignant osteopetrosis","CLCN7","TCIRG1","dense bones x-ray","bone-in-bone","osteoclast failure"],
related: ["osteogenesis-imperfecta","pancytopenia-aplastic","hepatomegaly-approach","hearing-loss","fracture-adult","ckd-adult","calcium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Infantile recessive osteopetrosis is fatal within 10 years without HSCT;${r(2)} transplant early — cranial nerve damage is usually irreversible;${r(1)} dominant (Albers-Schönberg) form is supportive care with normal lifespan.${r(2)}</p>
<div class="glance">
<div><h4>X-ray</h4><p>Dense bones.</p></div>
<div><h4>Infant</h4><p>Pancytopenia, HSM.</p></div>
<div><h4>Nerves</h4><p>Blind, deaf.</p></div>
<div><h4>Calcium</h4><p>Low (seizures).</p></div>
<div><h4>Cure</h4><p>Early HSCT.</p></div>
<div><h4>Adult form</h4><p>Fractures, jaw OM.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Infants with pancytopenia, hepatosplenomegaly and dense bones on X-ray need urgent referral abroad for HSCT assessment ${LB.loc()}. Consanguinity increases recessive risk ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Osteoclasts fail to resorb bone; marrow space is lost causing extramedullary haematopoiesis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Type", "Genes", "Features"], [["Autosomal recessive (infantile)", "TCIRG1, CLCN7, OSTM1, others", "Marrow failure, HSM, blindness, deafness, hypocalcaemia, failure to thrive"],["Intermediate", "CLCN7, others", "Childhood fractures, anaemia"],["Autosomal dominant (ADO II)", "CLCN7", "Fractures, scoliosis, hip OA, jaw osteomyelitis; often incidental"],["CA II deficiency", "CA2", "Renal tubular acidosis, cerebral calcification"]])}
<p>${r(2,3)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HSCT indication for CLCN7 and intermediate forms is individualised.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Infant: macrocephaly, nystagmus/visual loss, hearing loss, facial palsy, anaemia, bleeding, infections, hypocalcaemic seizures, delayed dentition. Adult: fractures, bone pain, dental abscesses, mandibular osteomyelitis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pycnodysostosis, fluorosis, lead poisoning, myelofibrosis, sclerotic metastases, renal osteodystrophy, hypoparathyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Skeletal survey: diffuse sclerosis, bone-in-bone, sandwich vertebrae, Erlenmeyer flask femora ${LB.exp()}.</li><li>FBC, film (leukoerythroblastic), calcium, phosphate, PTH, ALP, CK-BB.</li><li>Genetic testing; ophthalmology (VEP), audiology, brain MRI.${r(1)}</li></ul>
` },

{ id: "staging", title: "Osteopetrosis checker", html: `
<p>Tick features: the tool suggests form and actions.</p>
<div class="calc" data-calc="opcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Infantile: urgent HSCT referral (before irreversible nerve damage).${r(1,2)}</li><li>Supportive: calcium for hypocalcaemia, transfusions, antibiotics, immunoglobulin, nutrition.${r(2)}</li><li>ADO: fracture care (difficult surgery), dental hygiene, treat osteomyelitis, physiotherapy.</li><li>Optic nerve decompression in selected cases.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("calcium_gluconate")} for hypocalcaemic seizures; ${dr("calcium_vitd")}; antibiotics such as ${dr("cloxacillin")} for osteomyelitis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-HSCT: hypercalcaemia risk as osteoclasts recover.</li><li>Pregnancy (ADO): fracture risk, obstetric planning.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["4-month-old, pancytopenia, HSM, nystagmus, dense bones", "Infantile osteopetrosis — urgent HSCT referral"],["Adult incidental dense skeleton", "ADO II — supportive, dental care"],["Jaw swelling and discharge in ADO", "Osteomyelitis — antibiotics, maxillofacial"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Marrow failure, infection, blindness, deafness, hydrocephalus, fractures, osteomyelitis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual FBC, vision and hearing.${r(1)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diffusely dense bones", [F.s("Age, FBC, cranial nerves"), F.a, F.d("Infant with cytopenias/nerve involvement?"), F.b([["Yes", F.e("Recessive — urgent HSCT")], ["No", F.e("Dominant/intermediate — supportive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating pancytopenia as leukaemia only", "Delayed HSCT", "Skull/long-bone X-ray"],["Delay in referral", "Permanent blindness", "Early HSCT"],["Ignoring hypocalcaemia", "Seizures", "Check calcium"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cell failing?", "Osteoclast.")}
${qa("Intern/MO", "Cure for infantile form?", "Haematopoietic stem cell transplant.")}
${qa("Specialist", "Gene in dominant form?", "CLCN7.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. CLCN7-related osteopetrosis (NBK1127) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1127" target="_blank" rel="noopener">GeneReviews</a></li>
<li id="ref-2">Stark Z, Savarirayan R. Osteopetrosis. Orphanet J Rare Dis 2009 (PMC2654865) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2654865" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Osteopetrosis genetics and HSCT indications (PMC6389615) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6389615" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prognosis, HSCT, supportive care", "<span class='warn'>Search summary</span>", "GeneReviews/OJRD"],["Radiology signs, CA II", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "opcheck"]], "qc")}
` }
]
});
