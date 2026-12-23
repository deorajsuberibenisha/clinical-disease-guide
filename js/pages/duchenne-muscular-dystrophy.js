/* Duchenne muscular dystrophy — NEW (batch N-185, 22 Dec 2026). Related: neuromuscular-child, spinal-muscular-atrophy, devdelay-child, dilated-cardiomyopathy, scoliosis, osteoporosis-adult, learning-disorders, palliative-child, limping-child. Sources (search summaries): Birnkrant DJ, et al. Diagnosis and management of DMD 2018 care considerations parts 1–3 (Lancet Neurol; PubMed 29395990; PMC5869704, PMC5889091; MDA PDF; CDC stacks; Parent Project MD; DMD Imperatives): check CK with developmental delay or raised liver enzymes; CK &gt; 800 in males → full genetic testing; discuss steroid benefits/side effects by age 3 or as early as possible; review at each neuromuscular visit; long-term glucocorticoid effects across lifespan; spirometry from ~5–6 years; earlier thresholds for assisted cough/ventilation than 2010; cardiomyopathy and respiratory complications common causes of death. Adult consensus (PMC8673515): steroids delay respiratory decline ~2 years. Gowers sign, prednisolone 0.75 mg/kg or deflazacort 0.9 mg/kg, start before decline (age 4–6), cardiac MRI/echo yearly from diagnosis, ACEi by age 10, bone density/vitamin D, stress-dose steroids, avoid suxamethonium/volatile anaesthetics, exon-skipping/gene therapy, female carriers cardiomyopathy recalled, marked. Calculator: dmdcheck. */
registerPage({
id: "duchenne-muscular-dystrophy",
title: "Duchenne muscular dystrophy",
subtitle: "Duchenne muscular dystrophy is an X-linked recessive disorder caused by dystrophin gene variants, affecting about 1 in 3,500–5,000 boys. It presents at 2–5 years with delayed walking, frequent falls, difficulty climbing stairs, Gowers sign, calf pseudohypertrophy, and sometimes learning or speech delay or unexplained raised liver enzymes (ALT/AST from muscle). CK is markedly raised: if CK is over 800, do genetic testing. Corticosteroids from around age 4–5 preserve strength and delay respiratory decline. Multidisciplinary care covers cardiac, respiratory, bone, orthopaedic and psychosocial needs.",
age: "Boys 2–5 years at presentation", specs: ["neuro","paeds","rehab"],
keywords: ["Duchenne muscular dystrophy","DMD","Becker muscular dystrophy","dystrophin","Gowers sign","calf pseudohypertrophy","raised CK child","deflazacort","corticosteroids DMD","cardiomyopathy DMD","X-linked muscle disease","exon skipping"],
related: ["neuromuscular-child","spinal-muscular-atrophy","devdelay-child","dilated-cardiomyopathy","scoliosis","osteoporosis-adult","learning-disorders","palliative-child","limping-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CK &gt; 800 in a boy → genetic testing;${r(1)} discuss corticosteroids by age 3;${r(1)} spirometry from 5–6 years; cardiac and respiratory complications drive mortality.${r(2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Gowers.</p></div>
<div><h4>Calves</h4><p>Pseudohypertrophy.</p></div>
<div><h4>Test</h4><p>CK, genetics.</p></div>
<div><h4>Treat</h4><p>Steroids.</p></div>
<div><h4>Heart</h4><p>Echo/MRI, ACEi.</p></div>
<div><h4>Lungs</h4><p>Spirometry, NIV.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check CK in any boy with delayed walking, frequent falls or unexplained high ALT/AST — avoid liver biopsy for "hepatitis" that is really muscle ${LB.loc()}. Steroids and physiotherapy are available locally; genetic confirmation and specialised cardiac/respiratory care may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Loss of ambulation typically ~12 years without steroids; survival now into 30s with multidisciplinary care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Absent dystrophin → sarcolemmal fragility → muscle necrosis, fibrosis and fatty replacement; heart and smooth muscle involved. Becker: partially functional dystrophin, milder.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Deflazacort vs prednisolone (efficacy similar; side-effect profiles differ); timing of steroid start.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Delayed motor milestones, waddling gait, toe-walking, falls, Gowers sign, calf hypertrophy, proximal weakness, speech/learning difficulties, later scoliosis, cardiomyopathy, respiratory failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Becker MD, limb-girdle dystrophies, SMA, inflammatory myositis, congenital myopathies, liver disease (if transaminases high).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CK (10–100× normal); ALT/AST raised (muscle origin).${r(1)}</li><li>Genetic testing (deletion/duplication, then sequencing); muscle biopsy rarely needed.</li><li>Echo/cardiac MRI, ECG; spirometry; bone density, vitamin D.</li></ul>
` },

{ id: "staging", title: "DMD tool", html: `
<p>Enter age/CK and tick features: the tool gives next steps.</p>
<div class="calc" data-calc="dmdcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Corticosteroids (prednisolone or deflazacort daily) before motor decline; monitor growth, weight, BP, bone, eyes, glucose; stress-dose cover.${r(1)}</li><li>Cardiac: yearly assessment; ACEi/ARB by ~10 years or earlier with dysfunction; HF therapy.</li><li>Respiratory: spirometry, cough assist, nocturnal NIV when indicated; vaccinations.${r(2)}</li><li>Physiotherapy, stretching, orthoses; scoliosis surgery; bone health.</li><li>Psychological/educational support; genetic counselling (carrier testing of mother/sisters).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; deflazacort (plain text); ${dr("enalapril")}; ${dr("alendronate")}; ${dr("hydrocortisone_iv")} for stress dosing.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Female carriers: risk of cardiomyopathy — cardiac screening.</li><li>Anaesthesia: avoid suxamethonium and volatile agents (rhabdomyolysis/hyperkalaemia).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-year-old boy, ALT 300, otherwise well", "Check CK before liver work-up"],["Boy on steroids with vomiting illness", "Stress-dose hydrocortisone"],["Teen with orthopnoea and morning headaches", "Nocturnal hypoventilation — sleep study, NIV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiomyopathy, respiratory failure, scoliosis, fractures, obesity, adrenal suppression, behavioural issues.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neuromuscular review 6-monthly; cardiac yearly; respiratory per stage.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with motor delay / falls / high ALT", [F.s("CK"), F.a, F.d("CK &gt; 800?"), F.b([["Yes", F.e("Genetic testing → DMD care pathway")], ["No", F.e("Other causes of delay")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Liver biopsy for raised ALT", "Missed DMD", "Check CK"],["Late steroid start", "Lost function", "Discuss by age 3"],["Suxamethonium anaesthesia", "Hyperkalaemic arrest", "Alert card"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked recessive.")}
${qa("Intern/MO", "Key screening test?", "Creatine kinase.")}
${qa("Specialist", "Disease-modifying standard therapy?", "Daily corticosteroids (prednisolone/deflazacort).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Birnkrant DJ, et al. DMD care considerations 2018 part 1 (PMC5869704) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5869704" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Birnkrant DJ, et al. DMD care considerations 2018 part 2 (PMC5889091) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5889091" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Adult DMD consensus guideline (PMC8673515) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8673515" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CK &gt; 800, steroid timing, spirometry, causes of death", "<span class='warn'>Search summary</span>", "Care considerations 2018"],["Doses, cardiac protocol, anaesthesia", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dmdcheck"]], "qc")}
` }
]
});
