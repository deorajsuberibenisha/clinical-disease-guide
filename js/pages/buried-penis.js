/* Buried (concealed) penis — NEW (batch N-352, 22 Dec 2026). Related: phimosis-child, lichen-sclerosus, obesity-adult, obesity-child, differences-sex-development, undescended-testis-child, bariatric-surgery-aftercare, penile-cancer, diabetes-skin-manifestations, urethral-stricture. Sources (search summaries): Concealed penis: review of multilevel classification and surgical reconstruction (BJUI Compass 2025; PMC11771508 — CCP vs AABP; no gold standard; individualised); Acquired buried penis in adults: review of surgical management (Sex Med Rev; PubMed 31101591 — morbid obesity; weight loss/bariatric surgery if conservative fails); Crawford 1977 classification (PubMed 2873259); Mirastschijski 2018 adult classification (PubMed 30544206 — pseudo-buried); Ho & Gelman 2018 (PMC6127540); Cleveland Clinic (most children need no treatment; delay circumcision). Micropenis distinction, circumcision caution, diabetes, LS/cancer recalled, marked. Calculator: buriedcalc. */
registerPage({
id: "buried-penis",
title: "Buried (concealed) penis",
subtitle: "A normal-sized penis hidden beneath prepubic fat, scrotal skin or scar. Congenital form (in children): Most need no treatment; circumcision may need to be delayed; Recalled: avoid routine neonatal circumcision, because removing too much skin can trap the penis; Adult-acquired form: Mainly caused by morbid obesity; Causes hygiene problems, infection, lichen sclerosus and inability to have sex; Treatment: weight loss (including bariatric surgery), then individualised reconstruction; there is no gold-standard operation; Recalled: Distinguish from micropenis by measuring stretched penile length with the fat pad pressed down; Screen for diabetes; Look for penile cancer in long-standing lichen sclerosus; (via search summary)",
age: "Infants and children (congenital); adult men (acquired, obesity)", specs: ["uro","surg","paeds"],
keywords: ["buried penis","concealed penis","hidden penis","adult acquired buried penis","congenital concealed penis","micropenis differential","stretched penile length","obesity penis","lichen sclerosus penis","circumcision caution","panniculectomy","escutcheonectomy"],
related: ["phimosis-child","lichen-sclerosus","obesity-adult","obesity-child","differences-sex-development","undescended-testis-child","bariatric-surgery-aftercare","penile-cancer","diabetes-skin-manifestations","urethral-stricture"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A penis that looks small but has normal stretched length once the pubic fat pad is pressed back is a buried (concealed) penis, not micropenis: in infants it usually needs only reassurance and avoidance of routine circumcision until a urologist has seen it; in adults it is usually caused by obesity and leads to hygiene problems, infection, lichen sclerosus and sexual difficulty — so screen for diabetes, support weight loss (including bariatric surgery) and refer for reconstructive surgery when symptoms persist.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Check</h4><p>Stretched length.</p></div>
<div><h4>Child</h4><p>Reassure.</p></div>
<div><h4>Avoid</h4><p>Routine circumcision.</p></div>
<div><h4>Adult</h4><p>Obesity.</p></div>
<div><h4>Screen</h4><p>Diabetes, LS.</p></div>
<div><h4>Treat</h4><p>Weight loss, surgery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, parents may worry that a chubby boy has a "small penis"; measuring stretched length with the fat pad depressed usually reassures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Two main groups: congenital and adult-acquired (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Poor penile skin anchoring, prepubic fat, scarring after circumcision or LS.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Classification systems; timing of surgery in children.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Penis hidden, spraying urine, balanitis, odour, difficulty with intercourse.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Micropenis, webbed penis, trapped penis after circumcision, DSD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stretched penile length; HbA1c (adults); none needed in most children.</li></ul>
` },

{ id: "staging", title: "Buried penis tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="buriedcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassurance (child); weight loss, hygiene, surgery (adult).${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical steroid for lichen sclerosus (specialist); treat balanitis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>After bariatric surgery: excess skin may need panniculectomy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stretched length below −2.5 SD", "Micropenis — endocrine"],["Trapped penis after circumcision", "Urology"],["Non-healing lesion", "Biopsy for cancer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>UTI, balanitis, LS, urethral stricture, psychological distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Children: as needed; adults: during weight loss.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Small-looking penis", [F.s("Stretched length, fat pad"), F.a, F.d("Normal length?"), F.b([["Yes", F.e("Buried penis — reassure/weight/surgery")], ["No", F.e("Micropenis — endocrine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Routine circumcision", "Trapped penis", "Urology first"],["Calling it micropenis", "Wrong work-up", "Stretched length"],["Missing diabetes", "Recurrent infection", "HbA1c"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Adult cause?", "Obesity.")}
${qa("Intern/MO", "Distinguish micropenis?", "Stretched length.")}
${qa("Specialist", "Gold-standard surgery?", "None — individualised.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Concealed penis review 2025 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11771508/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Adult acquired buried penis surgery review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31101591/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Buried penis patient information (via search summary). <a href="https://my.clevelandclinic.org/health/articles/buried-penis" target="_blank" rel="noopener">Cleveland Clinic</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, management", "<span class='warn'>Search summary</span>", "Reviews"],["Micropenis, circumcision", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "buriedcalc"]], "qc")}
` }
]
});
