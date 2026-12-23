/* Incidental renal cyst: Bosniak classification and management — NEW (batch N-244, 22 Dec 2026). Related: pkd-adult, renal-cell-carcinoma, ckd-adult, haematuria-adult, adrenal-incidentaloma, focal-liver-lesions, pulmonary-nodule, bladder-kidney-cancer, htn-adult, urinalysis-interpretation. Sources (search summaries): Silverman SG, et al. Bosniak classification of cystic renal masses, version 2019 (Radiology 2019; RSNA doi 10.1148/radiol.2019182646; RadioGraphics 2021 rg.2021200160; Radiopaedia): incorporates MRI; Canadian Urological Association 2023 guideline (PMC10263289): classify by v2019; Bosniak I/II intervention only if symptomatic; IIF follow-up 6–12 months in year 1 then yearly if stable; III/IV ≤ 2 cm active surveillance preferred; 2–4 cm surveillance or surgery (conditional, very low certainty); IV biopsy if significant solid component and result alters management; validation study: v2019 fewer benign resections, reduced inter-observer agreement. Malignancy rates, prevalence, ultrasound criteria, ADPKD and syndromes recalled, marked. Calculator: bosniakcalc. */
registerPage({
id: "renal-cyst-incidental",
title: "Incidental renal cyst: Bosniak classification and management",
subtitle: "Simple renal cysts are very common: over 25–50% of people over 50. Classify every renal cyst by the Bosniak 2019 classification (CT or MRI). Bosniak I: simple cyst, thin smooth wall, water density, no septa or enhancement. Benign; Bosniak II: few thin septa, fine calcification, homogeneous high-attenuation cyst under 3 cm (non-enhancing). Benign. No follow-up; Bosniak IIF: more thin septa or minimally thickened smooth wall or septa, with enhancement. Malignancy around 5–10%. Follow up at 6–12 months, then yearly if stable (for 5 years); Bosniak III: thick or irregular enhancing walls or septa. Malignancy around 50%; Bosniak IV: enhancing nodule or solid component. Malignancy around 85–90%; Management (CUA 2023): III or IV under 2 cm: active surveillance preferred. III or IV 2–4 cm: surveillance or surgery (shared decision). Larger: usually surgery (partial nephrectomy). Biopsy may help in Bosniak IV with an accessible solid component. Ultrasound alone cannot fully characterise complex cysts. A simple cyst on good-quality ultrasound (anechoic, thin wall, posterior enhancement) needs no follow-up. Anything complex needs contrast CT or MRI (renal protocol). Also consider: Multiple bilateral cysts: ADPKD (age-based Pei criteria, family history, hypertension, kidney size); Acquired cystic kidney disease in dialysis patients (RCC risk); Tuberous sclerosis and von Hippel–Lindau syndrome; Infected or haemorrhagic cyst; Symptomatic large simple cysts (pain, obstruction) are rare: aspiration with sclerotherapy or laparoscopic deroofing.",
age: "Adults", specs: ["uro","neph","onc"],
keywords: ["renal cyst","incidental renal cyst","Bosniak classification 2019","Bosniak IIF follow-up","Bosniak III IV surgery","complex renal cyst","simple renal cyst ultrasound","cystic renal cell carcinoma","ADPKD vs simple cysts","acquired cystic kidney disease dialysis","renal cyst active surveillance","renal protocol CT MRI"],
related: ["pkd-adult","renal-cell-carcinoma","ckd-adult","haematuria-adult","adrenal-incidentaloma","focal-liver-lesions","pulmonary-nodule","bladder-kidney-cancer","htn-adult","urinalysis-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify by Bosniak 2019 on CT/MRI: I–II benign (no follow-up); IIF — surveillance at 6–12 months then yearly; III (~50% malignant) and IV (~85–90%) — urology; small (≤ 2 cm) III/IV may be watched; a simple cyst on good ultrasound needs nothing; many bilateral cysts → think ADPKD.${r(1,2,3)}</p>
<div class="glance">
<div><h4>I–II</h4><p>Benign.</p></div>
<div><h4>IIF</h4><p>Surveil.</p></div>
<div><h4>III</h4><p>~50% cancer.</p></div>
<div><h4>IV</h4><p>~90% cancer.</p></div>
<div><h4>≤ 2 cm III/IV</h4><p>Surveillance.</p></div>
<div><h4>Many cysts</h4><p>ADPKD?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most renal cysts are found on district ultrasound — a clearly simple cyst needs no follow-up; refer complex cysts for contrast CT at JDWNRH or regional hospitals and urology review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most cysts are benign; classification prevents over- and under-treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tubular diverticula (simple cysts) vs cystic neoplasms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance vs surgery for 2–4 cm Bosniak III.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually incidental; rarely pain, haematuria, hypertension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple cyst, cystic RCC, ADPKD, acquired cystic disease, abscess, haemorrhagic cyst.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ultrasound; renal-protocol CT or MRI.</li><li>Renal function, urinalysis.</li></ul>
` },

{ id: "staging", title: "Bosniak tool", html: `
<p>Tick features: the tool assigns a Bosniak category and plan.</p>
<div class="calc" data-calc="bosniakcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Category-based.${r(2)}</li><li>Shared decision for small complex cysts.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None specific; manage blood pressure with ${dr("amlodipine")} or ${dr("losartan")} if hypertensive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dialysis: acquired cystic disease — surveillance.</li><li>Young with many cysts: genetic disorders.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 cm cyst, thin septa on US", "CT/MRI to classify"],["Bosniak IV 1.8 cm, age 80", "Active surveillance"],["Bilateral enlarged kidneys, many cysts, FH", "ADPKD — nephrology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cystic RCC, unnecessary surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>IIF: 6–12 months, then yearly up to 5 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Renal cyst", [F.s("Simple on good ultrasound?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("No follow-up")], ["No", F.e("CT/MRI → Bosniak category")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surveilling simple cysts", "Anxiety, cost", "Bosniak I"],["Classifying on ultrasound only", "Missed RCC", "CT/MRI"],["Ignoring IIF follow-up", "Missed progression", "Schedule"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bosniak I?", "Simple cyst — benign.")}
${qa("Intern/MO", "IIF management?", "Surveillance imaging.")}
${qa("Specialist", "Bosniak IV ≤ 2 cm?", "Active surveillance option.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Silverman SG, et al. Bosniak classification v2019 (Radiology) (via search summary). <a href="https://pubs.rsna.org/doi/full/10.1148/radiol.2019182646" target="_blank" rel="noopener">RSNA</a></li>
<li id="ref-2">Canadian Urological Association 2023 guideline on cystic renal lesions (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10263289" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RadioGraphics 2021. Bosniak v2019 review (via search summary). <a href="https://pubs.rsna.org/doi/full/10.1148/rg.2021200160" target="_blank" rel="noopener">RSNA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bosniak v2019 categories, CUA management", "<span class='warn'>Search summary</span>", "RSNA/CUA"],["Malignancy rates, ultrasound criteria, ADPKD", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bosniakcalc"]], "qc")}
` }
]
});
