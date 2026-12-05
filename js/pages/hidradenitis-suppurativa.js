/* Hidradenitis suppurativa (acne inversa). NEW page (batch N-28, 5 Dec 2026, scheduled run).
   Sources read directly 5 Dec 2026: Merck Manual Professional 'Hidradenitis suppurativa' (last updated Sept 2026: chronic scarring follicular
   inflammation of axillae, groin, inframammary and perianal skin; global prevalence ~1%, women and young adults; associations — obesity, smoking,
   metabolic syndrome, Crohn disease, spondyloarthritis, RA, PAPA; lesions often sterile; pain, discharge, sinus tracts (tunnels), cord-like scars,
   odour; rare SCC in long-standing gluteal/perianal disease (men); diagnosis clinical; culture deep abscesses/tracts in chronic disease; Hurley I
   (abscesses without tracts/scarring), II (recurrent separated abscesses with tracts/scarring), III (diffuse interconnected tracts); stage I: topical
   clindamycin 1% twice daily, resorcinol 15%, zinc gluconate 90 mg daily, intralesional triamcinolone 5–10 mg/mL 0.1–0.5 mL monthly, 7–10 d oral
   tetracycline/doxycycline/minocycline (erythromycin), benzoyl peroxide wash; stage II: 2–3 months oral tetracycline, add clindamycin ± rifampicin,
   antiandrogens in women (combined pill, spironolactone, finasteride), punch debridement/deroofing; incision and drainage relieves pain but does not
   control disease; stage III: infliximab, adalimumab, secukinumab, bimekizumab, retinoids, wide excision/grafting, laser; all: hygiene, minimise
   friction/trauma, psychological support).
   Australasian HS management guidelines (Frew J, et al. Australas J Dermatol 2025;66(2):75–89; PMC11898165) read: modified Dessau criteria (typical
   lesions in typical sites, ≥2 areas within 6 months); Hurley or IHS4; smoking cessation and weight loss (approach sensitively); mild–moderate:
   topical/oral antibiotics, OCP/spironolactone, intralesional steroid for flares, laser hair removal, local surgery; tetracyclines grade A-I;
   rifampicin + clindamycin C-I; erythromycin acceptable in pregnancy; stop OCP, metformin, spironolactone before conception.
   Bhutan: no STG chapter; NEML items (doxycycline, clindamycin, rifampicin) not individually checked — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hidradenitis-suppurativa",
title: "Hidradenitis Suppurativa (Recurrent Armpit and Groin Boils)",
subtitle: "Recurrent painful nodules and boils in the armpits, groin, under the breasts or buttocks that leave tunnels and scars — not simple abscesses; stage with Hurley, stop smoking, lose weight, and treat early with long antibiotic courses rather than repeated incision",
age: "Adolescents and adults", specs: ["derm", "surg", "medicine"],
keywords: ["hidradenitis suppurativa", "acne inversa", "recurrent boils armpit", "groin boils", "axillary abscess recurrent", "sinus tracts skin", "Hurley stage", "HS", "inverse acne", "adalimumab hidradenitis", "deroofing", "smoking boils"],
related: ["ssti-adult", "perianal-abscess", "pilonidal-sinus", "acne-rosacea", "obesity-adult", "crohns-adult", "spondyloarthritis-adult", "pcos-adult", "dm-adult", "depression-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A chronic inflammatory disease of hair follicles in skin folds — about 1% of people, mostly young women ${r(1)}. Often mistaken for repeated 'boils' for years ${r(2)}.</p>
<div class="glance">
<div><h4>Diagnose</h4><p>Typical lesions (nodules, abscesses, tunnels) in typical sites, recurring — ≥2 times in 6 months ${r(2)}.</p></div>
<div><h4>Stage</h4><p>Hurley I–III ${r(1)} ${r(2)}.</p></div>
<div><h4>Everyone</h4><p>Stop smoking, weight loss, loose clothing, pain control, mood support ${r(1)} ${r(2)}.</p></div>
<div><h4>Treat</h4><p>Topical clindamycin / tetracycline courses → clindamycin + rifampicin, hormonal → biologics and surgery ${r(1)} ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG chapter ${LB.exp("NOT IN STG")}. Patients often present repeatedly to OPD/ER for incision of 'abscesses' — record sites and recurrences and think HS after the second episode in a fold ${LB.loc()}. Biologics are not available locally; refer Hurley III to the dermatologist/surgeon at JDWNRH ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Hurley staging", html: `
${tbl(["Stage", "Description " + r(1)], [
["I", "Single or multiple abscesses/nodules without tunnels or scarring"],
["II", "Recurrent, widely separated abscesses with tunnels or scarring"],
["III", "Diffuse involvement — multiple interconnected tunnels and abscesses across the area"]
])}
<p>Sites: armpits, groin, under the breasts, perianal and buttocks ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("How HS develops", [F.s("Genetics + obesity, smoking, hormones"), F.a, F.s("Follicular occlusion and immune activation (Th1/Th17)"), F.a, F.s("Follicle rupture → sterile inflammation, dysbiosis"), F.a, F.e("Recurrent abscesses → tunnels (sinus tracts) → scarring")])}<p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Staging", "Merck: Hurley " + r(1) + "; Australasian: modified Hurley or IHS4 " + r(2)],
["Short antibiotic courses for stage I", "Merck: 7–10 days " + r(1) + "; Australasian: tetracyclines as first systemic therapy (duration not extracted) " + r(2)],
["Weight and smoking", "Both advise; Australasian stresses a non-blaming approach " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Painful deep nodules and abscess-like swellings, often sterile; discharge, odour, itch ${r(1)}.</li>
<li>Tunnels (sinus tracts), double-headed comedones, rope-like scars ${r(1)} ${r(2)}.</li>
<li>Associations: obesity, smoking, metabolic syndrome, Crohn disease, spondyloarthritis ${r(1)} ${P("crohns-adult", "Crohn")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 24-year-old woman (BMI 32, smoker) has had boils in both armpits and groin drained five times in two years; there are now two draining tunnels and scars. → HS Hurley II: stop smoking, weight plan, 2–3 months of doxycycline, then clindamycin + rifampicin if partial, consider combined pill/spironolactone, deroof tunnels ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Simple abscess/furuncle", "Single, cures after drainage, not recurring in folds " + P("ssti-adult", "SSTI")],
["Perianal fistula/Crohn", "Internal opening, bowel symptoms " + P("perianal-abscess", "Perianal abscess")],
["Pilonidal disease", "Natal cleft only " + P("pilonidal-sinus", "Pilonidal")],
["Scrofuloderma (TB)", "Neck/axillary nodes, chronic sinuses — biopsy " + LB.exp("NOT IN SOURCE")],
["Squamous cell carcinoma", "Non-healing ulcer in long-standing buttock disease " + r(1)]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Diagnosis is clinical ${r(1)} ${r(2)}.</li>
<li>Culture deep abscesses/tunnels in chronic disease (often negative) ${r(1)}.</li>
<li>Glucose/HbA1c, lipids, BP (metabolic syndrome); ask about bowel and back symptoms ${r(1)} ${LB.exp("SCREEN LIST")}.</li>
<li>Biopsy any non-healing ulcer in long-standing disease (SCC) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Hurley stage and plan", html: `<div class="calc" data-calc="hscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>All patients ${r(1)} ${r(2)}</h3>
<ul><li>Stop smoking; weight loss (improves response to treatment); loose clothing, reduce friction; gentle hygiene; analgesia; psychological support.</li></ul>
<h3>Hurley I (mild) ${r(1)}</h3>
<ul>
<li>Clindamycin 1% topical twice daily; benzoyl peroxide wash; resorcinol 15% cream; zinc gluconate 90 mg daily.</li>
<li>Intralesional triamcinolone (5–10 mg/mL, 0.1–0.5 mL) for a painful flare nodule.</li>
<li>Short (7–10 day) oral ${dr("doxycycline")} or tetracycline for flares.</li>
</ul>
<h3>Hurley II (moderate) ${r(1)} ${r(2)}</h3>
<ul>
<li>Oral tetracycline/doxycycline for 2–3 months; if incomplete, clindamycin + ${dr("rifampicin")} combination.</li>
<li>Women: combined oral contraceptive, ${dr("spironolactone")}, or finasteride (anti-androgen) ${r(1)} ${r(2)}.</li>
<li>Punch debridement or <b>deroofing</b> of tunnels; incision and drainage only relieves pain — it does not control HS ${r(1)}.</li>
</ul>
<h3>Hurley III (severe) ${r(1)}</h3>
<ul><li>Biologics (adalimumab, infliximab, secukinumab, bimekizumab) — specialist; retinoids in some; wide excision with grafting; CO2 laser; laser hair removal ${r(1)} ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose / use", "Source"], [
["Clindamycin" + " 1% topical", "Twice daily, mild disease", r(1) + " " + r(2)],
[dr("doxycycline"), "7–10 d for flares; 2–3 months for Hurley II (dose " + LB.exp("NOT IN SOURCE") + ")", r(1) + " " + r(2)],
["Clindamycin + rifampicin (oral)", "Hurley II not responding", r(1) + " " + r(2)],
["Zinc gluconate", "90 mg once daily", r(1)],
["Triamcinolone intralesional", "5–10 mg/mL, 0.1–0.5 mL, monthly", r(1)],
[dr("spironolactone") + " / combined pill", "Women, anti-androgen", r(1) + " " + r(2)],
["Erythromycin", "Antibiotic acceptable in pregnancy", r(2)],
["Adalimumab and other biologics", "Hurley III, specialist", r(1) + " " + r(2)]
])}
<p class="small">NEML status of these medicines not individually checked ${LB.exp("NEML")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Pregnancy:</b> stop combined pill, spironolactone, metformin before conception; erythromycin and cephalosporins acceptable; no tetracyclines ${r(2)}.</li>
<li><b>Adolescents:</b> early onset predicts more severe disease ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>PCOS/obesity:</b> address metabolic health ${P("pcos-adult", "PCOS")} ${P("obesity-adult", "Obesity")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sixth incision and drainage requested in ER", "Drain for pain if fluctuant, but start long-term plan and refer to dermatology " + r(1)],
["Long-standing buttock HS with a new hard ulcer", "Biopsy — squamous cell carcinoma " + r(1)],
["Young woman ashamed of odour and scars", "Validate, treat pain and infection, screen for depression " + r(1) + " " + P("depression-adult", "Depression")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic pain, scarring and contractures, fistulae, secondary infection, lymphoedema, anaemia of chronic disease, depression and social isolation, rarely squamous cell carcinoma ${r(1)} ${LB.exp("SOME ITEMS")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review every 2–3 months during antibiotic courses; reassess stage; count flares ${r(1)} ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Recurrent painful nodules in folds", [F.s("HS if ≥2 episodes in 6 months in typical sites"), F.a, F.d("Hurley stage"), F.a, F.b([["I", F.s("Topical clindamycin, short tetracycline, intralesional steroid")], ["II", F.s("2–3 mo tetracycline → clindamycin+rifampicin; hormonal; deroof")]]), F.a, F.e("III → specialist: biologic + surgery")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating each lesion as a new abscess", "Years of delay, tunnels form", "Think HS after recurrence in folds " + r(2)],
["Relying on incision and drainage", "Recurrence guaranteed", "Medical therapy + deroofing " + r(1)],
["Blaming the patient for weight/smoking", "Disengagement", "Supportive approach " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Typical sites of HS?", "Armpits, groin, under the breasts, perianal/buttocks.")}
${qa("Intern/MO", "Two lifestyle factors to address?", "Smoking and obesity.")}
${qa("Registrar", "Hurley stage II definition?", "Recurrent, widely separated abscesses with sinus tracts or scarring.")}
${qa("Specialist", "Biologic options for Hurley III?", "Adalimumab, infliximab, secukinumab, bimekizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hidradenitis suppurativa. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/acne-and-related-disorders/hidradenitis-suppurativa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Frew J, et al. Australasian hidradenitis suppurativa management guidelines. Australas J Dermatol. 2025;66(2):75–89. doi:<a href="https://doi.org/10.1111/ajd.14388" target="_blank" rel="noopener">10.1111/ajd.14388</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck HS", "<span class='pass'>Read</span>", "Sept 2026"], ["Australasian guideline 2025", "<span class='pass'>Read</span>", "PMC11898165"], ["Topical/intralesional doses", "<span class='unv'>One source</span>", "Merck"], ["Oral antibiotic doses", "<span class='unv'>Not in sources</span>", "Use formulary"], ["Bhutan STG/NEML", "<span class='unv'>Not checked/none</span>", "Marked"]], "qc")}` }
]
});
})();
