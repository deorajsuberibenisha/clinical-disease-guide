/* Whipple disease (Tropheryma whipplei) — NEW (batch N-363, 22 Dec 2026). Related: coeliac-malabsorption, chronic-diarrhoea-adult, endocarditis-adult, reactive-arthritis, sarcoidosis, crohns-adult, uveitis, dementia-adult, ntm-infection, hiv-adult. Sources (search summaries): MSD/Merck Manual Professional Whipple disease (endoscopy + small-bowel biopsy; PAS-positive macrophages; gram-positive acid-fast-negative bacilli; differentiate MAI; IV ceftriaxone or penicillin G 2–4 weeks then long-term TMP-SMX or doxycycline + hydroxychloroquine; penicillin VK/ampicillin if sulfa allergy; BBB-penetrating antibiotics; relapses years later); StatPearls NBK441937 (arthralgia and fever first; cure 1–2 years; biopsy/PCR monitoring); PMC5355640, PMC4513828 (PCR, IHC). Demographics, extra-intestinal signs, anti-TNF unmasking recalled, marked. Calculator: whipcalc. */
registerPage({
id: "whipple-disease",
title: "Whipple disease (Tropheryma whipplei)",
subtitle: "A rare chronic infection. Arthralgia and fever often come first, years before diarrhoea, weight loss and malabsorption (via search summary). Diagnosis: duodenal biopsy with PAS-positive foamy macrophages; PCR or immunohistochemistry if suspected but the biopsy is negative. Exclude MAI (acid-fast positive). Treatment: IV ceftriaxone or penicillin G for 2–4 weeks, then long-term oral co-trimoxazole (or doxycycline plus hydroxychloroquine). Cure may take 1–2 years and relapses are common, including CNS relapse. Recalled: Typical patient: middle-aged white men; Lymphadenopathy, pigmentation, culture-negative endocarditis; CNS signs (oculomasticatory myorhythmia); Immunosuppression (anti-TNF for presumed seronegative arthritis) can unmask it;",
age: "Middle-aged adults (men more)", specs: ["id","gi","rheum"],
keywords: ["Whipple disease","Tropheryma whipplei","PAS macrophages","duodenal biopsy","malabsorption arthralgia","culture-negative endocarditis","seronegative arthritis","ceftriaxone Whipple","cotrimoxazole long-term","hydroxychloroquine doxycycline","CNS Whipple","weight loss diarrhoea"],
related: ["coeliac-malabsorption","chronic-diarrhoea-adult","endocarditis-adult","reactive-arthritis","sarcoidosis","crohns-adult","uveitis","dementia-adult","ntm-infection","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think of Whipple disease in a middle-aged person with years of migratory joint pains or "seronegative arthritis" who then develops diarrhoea, weight loss, fever, lymph nodes or neurological symptoms (especially if they worsened on anti-TNF therapy): confirm with duodenal biopsies for PAS-positive macrophages plus T. whipplei PCR, treat with two to four weeks of IV ceftriaxone followed by at least a year of oral co-trimoxazole, and follow up for relapse, which can occur in the brain years later.${r(1,2,3)}</p>
<div class="glance">
<div><h4>First</h4><p>Arthralgia, fever.</p></div>
<div><h4>Later</h4><p>Diarrhoea, weight loss.</p></div>
<div><h4>Test</h4><p>Duodenal PAS + PCR.</p></div>
<div><h4>Start</h4><p>IV ceftriaxone.</p></div>
<div><h4>Then</h4><p>Co-trimoxazole ≥ 1 y.</p></div>
<div><h4>Watch</h4><p>CNS relapse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, PAS staining of duodenal biopsies can be requested at JDWNRH pathology; T. whipplei PCR requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; ~1 per million per year (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Environmental actinomycete; defective macrophage clearance in susceptible hosts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Doxycycline + hydroxychloroquine vs co-trimoxazole maintenance.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Arthralgia, diarrhoea, weight loss, abdominal pain, fever, lymphadenopathy, hyperpigmentation, cognitive change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Coeliac, MAI in HIV, lymphoma, sarcoidosis, IBD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OGD with multiple duodenal biopsies, PAS, PCR (biopsy, CSF, joint fluid); albumin, B12, folate, iron.</li></ul>
` },

{ id: "staging", title: "Whipple tool", html: `
<p>Enter features: the tool estimates suspicion and plan.</p>
<div class="calc" data-calc="whipcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Induction then prolonged maintenance; nutritional repletion.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")} 2 g daily IV 2–4 weeks; ${dr("cotrimoxazole")} 960 mg twice daily ≥ 12 months; or ${dr("doxycycline")} + hydroxychloroquine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CNS disease: longer IV course; CSF PCR follow-up.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seronegative arthritis worse on anti-TNF + diarrhoea", "Duodenal biopsy, PCR"],["Culture-negative endocarditis", "Valve PCR for T. whipplei"],["Worsening after starting treatment", "IRIS vs relapse — specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition, CNS damage, endocarditis, death if untreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review, PCR at intervals; lifelong vigilance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Arthralgia + weight loss + diarrhoea", [F.s("OGD with duodenal biopsies"), F.a, F.d("PAS+ / PCR+?"), F.b([["Yes", F.e("IV ceftriaxone, then co-trimoxazole")], ["No", F.e("Other malabsorption work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Anti-TNF for 'arthritis'", "Accelerates disease", "Think Whipple"],["Short oral course", "Relapse", "≥ 1 year"],["Not checking CNS", "Late relapse", "CSF PCR"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biopsy stain?", "PAS-positive macrophages.")}
${qa("Intern/MO", "Initial treatment?", "IV ceftriaxone 2–4 weeks.")}
${qa("Specialist", "Mimic on PAS?", "MAI — acid-fast positive.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Whipple disease (via search summary). <a href="https://www.msdmanuals.com/professional/gastrointestinal-disorders/malabsorption-syndromes/whipple-disease" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">StatPearls Whipple disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK441937/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Whipple disease review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5355640/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, treatment", "<span class='warn'>Search summary</span>", "MSD/StatPearls"],["Epidemiology, signs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "whipcalc"]], "qc")}
` }
]
});
