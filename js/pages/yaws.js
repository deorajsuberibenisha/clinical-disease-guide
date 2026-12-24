/* Yaws (endemic treponematosis) — NEW (batch N-323, 22 Dec 2026). Related: syphilis, syphilis-serology, leprosy, buruli-ulcer, leg-ulcer-approach, cutaneous-leishmaniasis, travel-medicine, fever-returned-traveller, mycetoma-sporotrichosis, bonejoint-child. Sources (search summaries): WHO yaws fact sheet (azithromycin 30 mg/kg max 2 g; benzathine penicillin fallback; clinical diagnosis, serological confirmation of ulcerative form; PCR; DPP; eradication criteria 3 years no new cases); WHO yaws eradication strategy activities (TCT vs TTT); PNG study (three MDA rounds better; CDC EID 26/11); WHO AFRO yaws page (TCT in Cameroon, CAR, Congo since 2020). Endemic geography, stages, India status, serology overlap recalled, marked. Calculator: yawscalc. */
registerPage({
id: "yaws",
title: "Yaws (endemic treponematosis)",
subtitle: "A non-venereal infection by Treponema pallidum pertenue, spread by skin contact among children in poor, humid tropical communities (via search summary; WHO). Recalled endemic areas: West and Central Africa, Pacific, Southeast Asia (Indonesia, Timor-Leste); India declared free in 2016. Recalled clinical stages: Primary \"mother yaw\": papilloma or ulcer; Secondary: multiple papillomas, palmoplantar hyperkeratosis, bone pain (dactylitis, periostitis); Tertiary: gummas, sabre tibia, gangosa; Diagnosis (via search summary): often clinical; ulcerative forms need serological confirmation; PCR confirms; the DPP test detects past and present infection. Treatment and eradication (via search summary; Morges strategy): Single oral azithromycin 30 mg/kg (max 2 g); benzathine penicillin IM if azithromycin fails or cannot be taken; Total community treatment or total targeted treatment (cases plus contacts); Repeated mass treatment rounds lower prevalence; Recalled: non-treponemal tests cannot separate yaws from syphilis.",
age: "Children (< 15 years) in endemic areas", specs: ["id","derm","paeds","ph"],
keywords: ["yaws","Treponema pertenue","papilloma ulcer child tropical","mother yaw","palmoplantar hyperkeratosis crab yaws","dactylitis periostitis child","azithromycin single dose 30 mg/kg","total community treatment","Morges strategy eradication","dual path platform test","benzathine penicillin","neglected tropical disease skin"],
related: ["syphilis","syphilis-serology","leprosy","buruli-ulcer","leg-ulcer-approach","cutaneous-leishmaniasis","travel-medicine","fever-returned-traveller","mycetoma-sporotrichosis","bonejoint-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child from a humid tropical community with a raspberry-like papilloma or chronic ulcer, multiple skin papillomas, thick painful soles or bone pain may have yaws — confirm with treponemal/DPP serology or PCR, treat with a single oral dose of azithromycin 30 mg/kg (max 2 g) or benzathine penicillin, and treat contacts or the whole community per the WHO eradication strategy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Children, tropics.</p></div>
<div><h4>Skin</h4><p>Papillomas, ulcers.</p></div>
<div><h4>Bone</h4><p>Dactylitis.</p></div>
<div><h4>Test</h4><p>DPP, PCR.</p></div>
<div><h4>Rx</h4><p>Azithro single dose.</p></div>
<div><h4>Contacts</h4><p>Treat all.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, yaws is not known to be endemic (recalled); consider it in children who have lived in endemic countries (Indonesia, Pacific, Africa); azithromycin is available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Target for global eradication ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Treponemes enter through skin breaks; spread to skin and bone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>TCT vs TTT; number of MDA rounds.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Papillomas, ulcers, hyperkeratosis, bone pain, swelling.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>H. ducreyi ulcers, tropical ulcer, Buruli ulcer, impetigo, scabies, syphilis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>DPP/RPR/TPHA, lesion PCR (also H. ducreyi), X-ray for bone.</li></ul>
` },

{ id: "staging", title: "Yaws tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="yawscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Azithromycin; community treatment.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("azithromycin")}; benzathine penicillin; benzylpenicillin is not standard.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: azithromycin acceptable.</li><li>Infants: weight-based dosing.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcer, PCR negative for yaws", "Consider H. ducreyi (also azithromycin)"],["Persistent lesion after azithromycin", "Check resistance; benzathine penicillin"],["New case after MDA", "Treat case + contacts"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Bone deformity, disfigurement (gangosa), disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical healing in 2–4 weeks; surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with tropical skin papilloma/ulcer", [F.s("DPP/PCR"), F.a, F.d("Yaws?"), F.b([["Yes", F.e("Azithromycin; treat contacts")], ["No", F.e("Other ulcer causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as syphilis abuse", "Harm to family", "Consider yaws in endemic"],["Treating case only", "Ongoing transmission", "Contacts"],["Relying on RPR alone", "Cannot distinguish", "DPP/PCR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Organism?", "T. pallidum pertenue.")}
${qa("Intern/MO", "Treatment?", "Single-dose azithromycin.")}
${qa("Specialist", "Eradication strategy?", "Morges (TCT/TTT).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO yaws fact sheet (via search summary). <a href="https://who.int/news-room/fact-sheets/detail/yaws" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO yaws eradication strategy (via search summary). <a href="https://www.who.int/activities/supporting-endemic-countries-to-implement-yaws-eradication-strategy" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">Yaws MDA rounds study (via search summary). <a href="https://wwwnc.cdc.gov/eid/article/26/11/19-1491" target="_blank" rel="noopener">CDC EID</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment, diagnosis, strategy", "<span class='warn'>Search summary</span>", "WHO"],["Stages, geography", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "yawscalc"]], "qc")}
` }
]
});
