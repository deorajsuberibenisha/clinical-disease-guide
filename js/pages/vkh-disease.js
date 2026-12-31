/* Vogt–Koyanagi–Harada disease — NEW (batch N-391, 22 Dec 2026). Related: uveitis, sympathetic-ophthalmia, vitiligo, hearing-loss, meningitis-adult, sarcoidosis, behcet-disease, central-serous-chorioretinopathy, retinal-detachment, hair-loss. Sources (search summaries): Read et al. 1999 revised diagnostic criteria (as summarised in PMC8727674, PMC6407152); SUN Working Group 2020 VKH classification criteria (UCL repository); Eye 2022 review (s41433-021-01573-3 — dual therapy); EyeWiki VKH disease; NCT03399175 early immunosuppression trial. Clinical phases, extraocular features, demographics, investigations, doses, complications recalled, marked. Calculator: vkhcalc. */
registerPage({
id: "vkh-disease",
title: "Vogt–Koyanagi–Harada disease",
subtitle: "Revised diagnostic criteria (1999 international workshop), SUN 2020 classification and reviews (via search summary): complete, incomplete and probable VKH; ocular depigmentation (sunset-glow fundus or Sugiura sign) marks late disease; SUN 2020 — early stage: bilateral exudative retinal detachments, or panuveitis with neurological features; late stage: sunset-glow fundus or uveitis with skin features; reviews argue for prompt high-dose steroid plus early non-steroidal immunosuppression to prevent chronic choroidal inflammation; early high-dose steroid alone may still relapse. Recalled: bilateral granulomatous panuveitis with neurological (headache, meningism, CSF pleocytosis), auditory (tinnitus, hearing loss) and skin (vitiligo, poliosis, alopecia) features; no history of penetrating trauma or surgery; commoner in Asian, Hispanic, Middle Eastern and Native American people; women 20–50 years; phases — prodromal (flu-like, headache), acute uveitic (bilateral blurred vision, serous detachments), convalescent (depigmentation), chronic recurrent (anterior uveitis); OCT shows subretinal fluid with septa; angiography — pinpoint leaks; ultrasound choroidal thickening; lumbar puncture lymphocytes; exclude syphilis, TB, sarcoidosis; prednisolone 1–1.5 mg/kg or IV methylprednisolone, taper at least 6 months; ciclosporin, azathioprine, mycophenolate, adalimumab; complications — cataract, glaucoma, choroidal neovascularisation, subretinal fibrosis.",
age: "Adults 20–50 years (women more often); children occasionally", specs: ["eye","neuro","derm"],
keywords: ["vogt koyanagi harada","vkh","harada disease","uveitis with headache and hearing loss","bilateral serous retinal detachment","sunset glow fundus","uveomeningoencephalitis","poliosis vitiligo uveitis","panuveitis asian"],
related: ["uveitis","sympathetic-ophthalmia","vitiligo","hearing-loss","meningitis-adult","sarcoidosis","behcet-disease","central-serous-chorioretinopathy","retinal-detachment","hair-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Sudden blurred vision in both eyes a few days after a flu-like illness with headache, ringing ears or neck stiffness, in someone with no eye injury, suggests Vogt–Koyanagi–Harada disease — an autoimmune attack on pigment cells in the eyes, inner ear, meninges and skin; look for bilateral serous retinal detachments, exclude infection (syphilis, TB), and start high-dose corticosteroids quickly with early steroid-sparing immunosuppression, tapered over at least 6 months, to prevent chronic disease and the later "sunset-glow" fundus.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Bilateral, serous RD.</p></div>
<div><h4>Plus</h4><p>Headache, tinnitus.</p></div>
<div><h4>Later</h4><p>Vitiligo, poliosis.</p></div>
<div><h4>Exclude</h4><p>Trauma, TB, syphilis.</p></div>
<div><h4>Treat</h4><p>High-dose steroid.</p></div>
<div><h4>Add</h4><p>Early IMT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>VKH is relatively common in Asian populations, including Bhutan; bilateral sudden blurring with headache should be referred the same day to the ophthalmologists at JDWNRH; ${dr("prednisolone")} and ${dr("azathioprine")} are available; screen for TB first given its prevalence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest causes of non-infectious uveitis in East and South Asia (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>T-cell autoimmunity against melanocyte proteins (e.g. tyrosinase) in genetically susceptible people (HLA-DR4/DRB1*0405); inflames choroid (thickening, serous detachment), meninges, inner ear and skin; melanocyte loss gives depigmentation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How quickly to add non-steroidal immunosuppression: some advise it from the start for all; others reserve it for relapse or steroid side effects.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Prodrome: headache, fever, neck stiffness, tinnitus, vertigo, scalp tenderness.</li><li>Acute uveitis: bilateral blurred vision; serous detachments, disc swelling, vitritis.</li><li>Convalescent: sunset-glow fundus, perilimbal depigmentation (Sugiura sign), vitiligo, poliosis, alopecia.</li><li>Chronic recurrent: granulomatous anterior uveitis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sympathetic ophthalmia", "Penetrating injury or surgery history"],["Central serous chorioretinopathy", "No inflammation; often one eye"],["Syphilitic or TB uveitis", "Positive tests"],["Sarcoidosis", "Lung/node disease, raised ACE"],["Posterior scleritis", "Pain, ultrasound T-sign"],["Hypertensive choroidopathy / pre-eclampsia", "Very high BP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OCT: subretinal fluid with septa, choroidal thickening.</li><li>Fluorescein angiography: multiple pinpoint leaks; ICG: dark dots.</li><li>B-scan ultrasound: diffuse choroidal thickening.</li><li>Lumbar puncture (lymphocytic pleocytosis) if diagnosis uncertain; audiometry.</li><li>Syphilis serology, TB testing, chest X-ray, blood pressure, pregnancy test (pre-eclampsia).</li></ul>
` },

{ id: "staging", title: "VKH tool", html: `
<p>Enter weight and features: the tool sorts early vs late VKH features and suggests steroid doses.</p>
<div class="calc" data-calc="vkhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Start quickly after excluding infection: oral ${dr("prednisolone")} 1–1.5 mg/kg/day, or IV ${dr("methylprednisolone")} 1 g daily for 3 days in severe cases, then oral.${r(1,2)}</li><li>Taper slowly over at least 6 months.</li><li>Early steroid-sparing therapy: ${dr("ciclosporin")}, ${dr("azathioprine")}, mycophenolate, ${dr("methotrexate")}; adalimumab for refractory disease.</li><li>Topical steroid and cycloplegic for anterior inflammation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>TB screening before immunosuppression (isoniazid preventive therapy if latent TB); steroid side effects — glucose, blood pressure, bones, stomach; monitor kidney function on ciclosporin.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: more aggressive course; early steroid-sparing.</li><li>Pregnancy: steroids acceptable; choose immunosuppressant carefully.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral serous detachment, latent TB positive", "Steroid with isoniazid preventive therapy, specialist"],["Relapse at 5 mg prednisolone", "Increase steroid, add/adjust IMT"],["Hearing loss and headache only, eyes normal", "Monitor eyes; consider incomplete VKH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cataract, glaucoma, choroidal neovascularisation, subretinal fibrosis, chronic recurrent uveitis, permanent vision loss; skin and hair depigmentation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology every 1–2 weeks initially, then monthly during taper; OCT and ICG to detect subclinical choroiditis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bilateral sudden blur + headache/tinnitus", [F.s("OCT, angiography, exclude infection"), F.a, F.d("Bilateral serous detachments, no trauma?"), F.b([["Yes", F.e("High-dose steroid + early IMT")], ["No", F.e("Consider other uveitis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Short steroid course (weeks)", "Chronic recurrent disease", "Taper ≥ 6 months"],["Calling it bilateral CSCR and giving no steroid", "Vision loss", "Look for inflammation, ICG"],["Missing TB before steroids", "Reactivation", "Screen first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Extraocular features of VKH?", "Meningism, tinnitus/hearing loss, vitiligo, poliosis, alopecia.")}
${qa("Intern/MO", "What separates VKH from sympathetic ophthalmia?", "No history of penetrating trauma or eye surgery.")}
${qa("Specialist", "Late-stage fundus sign?", "Sunset-glow fundus.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SUN Working Group. Classification criteria for VKH disease, 2020 (via search summary). <a href="https://discovery-pp.ucl.ac.uk/10126644/1/Dick_SUN_VKH_classification_criteria_2020.pdf" target="_blank" rel="noopener">UCL</a></li>
<li id="ref-2">EyeWiki. Vogt–Koyanagi–Harada disease (via search summary). <a href="https://eyewiki.aao.org/Vogt-Koyanagi-Harada_Disease" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, early IMT debate", "<span class='warn'>Search summary</span>", "SUN/reviews"],["Phases, tests, doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vkhcalc"]], "qc")}
` }
]
});
