/* Pulmonary arteriovenous malformation — NEW (batch N-410, 22 Dec 2026). Related: hht, brain-abscess, stroke-adult, cyanosis-approach, clubbing-signs, patent-foramen-ovale, haemoptysis-adult, venous-air-embolism, mpn-polycythaemia, amniotic-fluid-embolism. Sources (search summaries): PubMed 24008954 (PAVM review); Approach to PAVMs comprehensive update (PMC7356967 — TTCE sensitivity 98.6%, 2 mm threshold, antibiotic prophylaxis, mild screens); PMC6039801, PMC6039799 (stroke vs feeding artery size, brain abscess risk); PMC5849101, PMC4401929, PMC3148967 (embolisation, contrast echo persistence, 445-patient abscess series); International HHT guidelines (screen all HHT); Cambridge Uncommon causes of stroke. HHT proportion, other causes, symptoms, pregnancy, CT follow-up intervals, filters, diving recalled, marked. Calculator: pavmcalc. */
registerPage({
id: "pulmonary-arteriovenous-malformation",
title: "Pulmonary arteriovenous malformation",
subtitle: "Reviews and HHT guidelines (via search summary): PAVMs cause right-to-left shunt with paradoxical embolism, stroke and brain abscess; HHT patients with PAVMs several hundred-fold more likely to get brain abscess; larger feeding artery correlates with stroke risk; transthoracic contrast echocardiography most sensitive screening test (up to 98.6%); need for CT/antibiotics after mild (grade 1) positive screens questioned; antibiotic prophylaxis for bacteraemic procedures (e.g. dental) recommended in all PAVM patients; embolise all technically feasible lesions with feeding artery ≥ 2 mm (older 3 mm rule inaccurate); asymptomatic < 2 mm relative contraindication — CT follow-up; screen all possible/confirmed HHT; UK 445-patient series — 8.3% cerebral abscess; contrast echo stays positive after treatment. Recalled: ~80% associated with HHT; others idiopathic, post-Glenn/hepatopulmonary, trauma; features — dyspnoea, cyanosis, clubbing, polycythaemia, orthodeoxia, haemoptysis/haemothorax, migraine; pregnancy — risk of PAVM growth and rupture (screen before/early pregnancy, embolise in second trimester if needed); CT chest confirms; follow-up CT 6–12 months after embolisation then every 3–5 years (reperfusion); IV line air filters; avoid scuba diving.",
age: "Any age; often presents in young adults", specs: ["resp","medicine","cardio"],
keywords: ["pulmonary arteriovenous malformation","pavm","pulmonary avm","right to left shunt lung","paradoxical embolism stroke young","brain abscess hht","cyanosis clubbing young","contrast echo bubble study","orthodeoxia"],
related: ["hht","brain-abscess","stroke-adult","cyanosis-approach","clubbing-signs","patent-foramen-ovale","haemoptysis-adult","venous-air-embolism","mpn-polycythaemia","amniotic-fluid-embolism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person with unexplained stroke, brain abscess or migraine with aura, low oxygen saturations, clubbing or polycythaemia — especially with nosebleeds and skin telangiectasia (HHT) — should have a bubble (contrast) echocardiogram and CT chest for pulmonary AVMs; embolise feeding arteries 2 mm or more, give antibiotic prophylaxis before dental and other bacteraemic procedures, use air filters on IV lines, and screen relatives and pregnant women with HHT.${r(1,2)}</p>
<div class="glance">
<div><h4>Shunt</h4><p>Right-to-left.</p></div>
<div><h4>Risks</h4><p>Stroke, abscess.</p></div>
<div><h4>Screen</h4><p>Bubble echo.</p></div>
<div><h4>Confirm</h4><p>CT chest.</p></div>
<div><h4>Treat</h4><p>Embolise ≥ 2 mm.</p></div>
<div><h4>Always</h4><p>Antibiotic cover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, consider PAVM in young patients with brain abscess or stroke and family history of nosebleeds; bubble echo is available at JDWNRH; embolisation requires interventional radiology referral; give ${dr("amoxicillin")} prophylaxis before dental work ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 2,600; most occur in HHT (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Direct artery-to-vein connections bypass pulmonary capillaries, so emboli, bacteria and air reach the systemic circulation and oxygenation falls.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for CT and antibiotic prophylaxis after mildly positive screens is debated.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often asymptomatic; dyspnoea, cyanosis, clubbing, orthodeoxia.</li><li>Stroke/TIA, brain abscess, migraine.</li><li>Haemoptysis, haemothorax; epistaxis/telangiectasia (HHT).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Patent foramen ovale", "Intracardiac shunt timing on echo"],["Hepatopulmonary syndrome", "Liver disease, diffuse dilatation"],["Cyanotic heart disease", "Echo structural lesion"],["Lung nodule/cancer", "No feeding artery/vein"],["Polycythaemia vera", "JAK2, normal saturation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Transthoracic contrast (bubble) echocardiography — grade shunt.</li><li>CT chest (thin-section, contrast) for feeding artery size.</li><li>Oxygen saturation lying/standing; FBC; HHT genetic testing.</li></ul>
` },

{ id: "staging", title: "PAVM tool", html: `
<p>Enter feeding artery size and findings: the tool suggests treatment.</p>
<div class="calc" data-calc="pavmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Transcatheter embolisation for feeding artery ≥ 2 mm or symptomatic lesions.${r(1,2)}</li><li>Antibiotic prophylaxis (${dr("amoxicillin")}) before dental/bacteraemic procedures.</li><li>IV line air filters; avoid scuba diving.</li><li>Follow-up CT 6–12 months then every 3–5 years.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Iron for HHT-related anaemia; caution with anticoagulants (bleeding) — not contraindicated if needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: risk of growth/haemorrhage — screen and treat (second trimester if needed).</li><li>Children of HHT parents: screen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Brain abscess in young adult", "Bubble echo for PAVM"],["Massive haemoptysis in pregnancy", "Emergency embolisation"],["Grade 1 bubble study, no CT lesion", "Prophylaxis per local guidance, re-screen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, brain abscess, haemorrhage, hypoxaemia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CT surveillance for reperfusion/growth; HHT clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Stroke/abscess/hypoxaemia in young person", [F.s("Bubble echo"), F.a, F.d("Pulmonary shunt?"), F.b([["Yes", F.e("CT chest → embolise ≥ 2 mm, antibiotic cover")], ["No", F.e("Other causes (PFO, cardiac)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not screening HHT patients", "Stroke/abscess", "Bubble echo all"],["No dental prophylaxis", "Brain abscess", "Educate patients"],["Using 3 mm threshold only", "Missed treatable lesions", "Treat ≥ 2 mm"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main associated condition?", "Hereditary haemorrhagic telangiectasia.")}
${qa("Intern/MO", "Best screening test?", "Transthoracic contrast echocardiography.")}
${qa("Specialist", "Feeding artery size threshold for embolisation?", "About 2 mm or more.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Approach to pulmonary arteriovenous malformations: comprehensive update (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7356967/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pulmonary arteriovenous malformations (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24008954/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risks, screening, threshold, prophylaxis", "<span class='warn'>Search summary</span>", "Reviews/HHT guidelines"],["Causes, symptoms, pregnancy, follow-up", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pavmcalc"]], "qc")}
` }
]
});
