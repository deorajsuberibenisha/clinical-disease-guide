/* Nutcracker syndrome (left renal vein compression) — NEW (batch N-175, 22 Dec 2026). Related: haematuria-adult, haematuria-child, hydrocele-varicocele, renal-vein-thrombosis, endometriosis-dysmenorrhoea, nephrotic-child, varicose-veins-adult. Sources (search summaries): Ananthan K, et al. Eur J Vasc Endovasc Surg 2017 (PubMed 28356209) update; Cardiovasc Diagn Ther 2021 (PMC8569268); Gulleroglu et al. review (PMC6923211); PubMed 34815965, 30643508: no consensus criteria — diagnosis of exclusion; aortomesenteric angle ~35–39° or less; Doppler first-line (PSV ratio compressed vs hilar 4.0–5.0:1; technical pitfalls); CT/MRI/Doppler reasonable first-line; venography with renocaval gradient often for definitive diagnosis; left ureteric orifice haematuria on cystoscopy supports; varicocele, pelvic congestion (NCS in up to 18% of PVCS); conservative first; children often outgrow, ACE inhibitors for orthostatic proteinuria; adults more often invasive (open, laparoscopic, endovascular). Renocaval gradient &gt; 3 mmHg, diameter ratio &gt; 4–5, LRV transposition, stent migration, posterior nutcracker recalled, marked. Calculator: ncscheck2. */
registerPage({
id: "nutcracker-syndrome",
title: "Nutcracker syndrome (left renal vein compression)",
subtitle: "Nutcracker syndrome is symptomatic compression of the left renal vein, usually between the aorta and superior mesenteric artery. Features include left flank pain, haematuria (often microscopic, sometimes gross), orthostatic proteinuria, left varicocele and pelvic congestion. There are no consensus criteria, so it is a diagnosis of exclusion, made with Doppler, CT/MR and sometimes venography. Children often improve with observation, while adults with severe symptoms may need endovascular or surgical treatment.",
age: "Adolescents and young adults, thin build", specs: ["uro","neph","surg"],
keywords: ["nutcracker syndrome","nutcracker phenomenon","left renal vein entrapment","left renal vein compression","aortomesenteric angle","left flank pain haematuria","orthostatic proteinuria","left varicocele","pelvic congestion syndrome","posterior nutcracker"],
related: ["haematuria-adult","haematuria-child","renal-vein-thrombosis","endometriosis-dysmenorrhoea","nephrotic-child","varicose-veins-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">No consensus criteria — diagnosis of exclusion;${r(1,2)} Doppler PSV ratio ≥ 4–5 suggests compression;${r(2)} children often outgrow it.${r(3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Thin young people.</p></div>
<div><h4>Signs</h4><p>Haematuria, flank pain.</p></div>
<div><h4>Also</h4><p>Varicocele, proteinuria.</p></div>
<div><h4>Test</h4><p>Doppler, CT.</p></div>
<div><h4>Children</h4><p>Observe.</p></div>
<div><h4>Adults</h4><p>Stent/surgery if severe.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Exclude common causes of haematuria first (stones, UTI, schistosomiasis is not endemic, glomerulonephritis, TB) ${LB.loc()}. Doppler of the left renal vein can be requested at JDWNRH; intervention requires referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The anatomical "nutcracker phenomenon" is common and often asymptomatic; "syndrome" requires symptoms.${r(2)}</p>
` },

{ id: "patho", title: "Anatomy", html: `
<ul><li>Anterior: LRV between aorta and SMA (narrow angle, low BMI, ptosis).</li><li>Posterior: retro-aortic LRV between aorta and spine ${LB.exp()}.</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Doppler ratio cut-offs vary (4.0–5.0); some argue non-invasive diagnosis suffices.${r(2,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Left flank/abdominal pain (worse standing, exercise), haematuria, orthostatic proteinuria, left varicocele, pelvic congestion (dyspareunia, pelvic pain), fatigue, orthostatic intolerance.${r(1)}</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stones, IgA nephropathy, thin basement membrane disease, renal tumour, loin pain haematuria syndrome, SMA syndrome (coexists).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis, urine protein (supine vs upright), renal function; exclude glomerular disease.</li><li>Doppler: PSV ratio compressed vs hilar ≥ 4–5; diameter ratio.${r(2)}</li><li>CT/MR venography: beak sign, aortomesenteric angle, collaterals.</li><li>Cystoscopy: left ureteric haematuria; venography with renocaval gradient (&gt; 3 mmHg) ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "Nutcracker checker", html: `
<p>Enter values and tick features: the tool interprets.</p>
<div class="calc" data-calc="ncscheck2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative (especially &lt; 18 years): observation 2 years, weight gain, ACE inhibitor for orthostatic proteinuria.${r(3)}</li><li>Adults with severe pain, gross haematuria with anaemia, or renal impairment: LRV transposition, gonadal vein embolisation, endovascular stenting, autotransplantation.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("enalapril")} (orthostatic proteinuria); analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women with pelvic congestion: combined pelvic vein treatment.</li><li>Pregnancy: symptoms may worsen.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Thin teenager, recurrent painless gross haematuria, normal tests", "Doppler LRV; observe if confirmed"],["Adult, severe flank pain, PSV ratio 6", "Venography + vascular referral"],["Left varicocele appearing in adult man", "Ultrasound kidney — exclude renal tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anaemia, chronic pain, varicocele infertility, stent migration after intervention.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urinalysis, Hb, symptoms; imaging after intervention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Left flank pain + haematuria", [F.s("Exclude stones, GN, tumour"), F.a, F.d("Doppler/CT: LRV compression?"), F.b([["Yes", F.e("Conservative; intervene if severe")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing from imaging alone", "Over-treatment", "Needs symptoms"],["Early stenting in children", "Avoidable risk", "Observe"],["Missing renal tumour behind varicocele", "Delay", "Image kidney"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vessels compressing LRV?", "Aorta and superior mesenteric artery.")}
${qa("Intern/MO", "First-line test?", "Doppler ultrasound.")}
${qa("Specialist", "Management in adolescents?", "Observation; ACE inhibitor for orthostatic proteinuria.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ananthan K, et al. Nutcracker syndrome: diagnostic criteria and management. EJVES 2017 (PubMed 28356209) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28356209/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Nutcracker syndrome review. Cardiovasc Diagn Ther 2021 (PMC8569268) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8569268" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Nutcracker syndrome in children (PMC6923211) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6923211" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Nutcracker syndrome: diagnosis and therapy (PubMed 34815965) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34815965/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, Doppler, management by age", "<span class='warn'>Search summary</span>", "EJVES/CDT"],["Gradient threshold, procedures", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ncscheck2"]], "qc")}
` }
]
});
