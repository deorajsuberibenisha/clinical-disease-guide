/* Cutaneous lupus erythematosus (discoid, subacute, acute, tumid). NEW disease (batch N-90, 9 Dec 2026). Related: sle-adult, hair-loss.
   Sources read: Bhutan STG 2024 (no CLE section). NEML 2025: hydroxychloroquine 200 mg tablet (specialist), prednisolone 5/20 mg,
   tacrolimus 0.1% ointment listed.
   DermNet, Cutaneous lupus erythematosus (read directly 9 Dec 2026: classification ACLE, SCLE, intermittent (tumid), CCLE incl. discoid,
   profundus, chilblain; incidence 4/100,000, prevalence 73/100,000; women 20–50; skin of colour predisposes; up to 75% of SLE develop skin
   signs, first sign in 25%; causes — genetics, smoking, sun, medications; ACLE = malar rash with SLE flare, associated with nephritis or
   cerebritis; SCLE ~50% mild SLE, 20–40% drug-induced, annular/psoriasiform, trunk/arms, no scarring; tumidus — smooth, sun-exposed, no
   scarring; ~25% of SLE have CCLE; DLE — scalp, ears, cheeks, nose, lips; destructive scaly plaques with follicular plugging (carpet tack),
   scarring alopecia; only 1–2% of localised DLE progress to SLE; diagnosis — biopsy with direct immunofluorescence, FBC, renal function,
   inflammatory markers, ANA/ENA; CLASI scoring; treatment — SPF 50+ sunscreen, UPF 50+ clothing, smoking cessation, vitamin D; topical and
   intralesional steroids; hydroxychloroquine (may reduce progression to SLE); methotrexate, mycophenolate, dapsone, ciclosporin; anifrolumab;
   systemic corticosteroids).
   Merck Manual Professional, SLE (read 9 Dec 2026: hydroxychloroquine 5 mg/kg actual body weight once daily, max 400 mg/day; baseline
   ophthalmologic exam; DLE section present; mycophenolate teratogenic). */
registerPage({
id: "cutaneous-lupus",
title: "Cutaneous Lupus Erythematosus (incl. Discoid Lupus)",
subtitle: "Lupus that shows in the skin — scaly scarring patches on the face, ears and scalp (discoid lupus), ring-shaped sun-sensitive rashes (subacute), or a butterfly rash with a lupus flare (acute). Some people have skin disease only; others have systemic lupus too, so everyone needs a simple check. Sun protection, stopping smoking, steroid creams and hydroxychloroquine are the mainstays.",
age: "Mostly women 20–50; any age", specs: ["derm", "rheum", "medicine"],
keywords: ["cutaneous lupus", "discoid lupus", "DLE", "subacute cutaneous lupus", "SCLE", "lupus tumidus", "chilblain lupus", "lupus profundus", "scarring alopecia lupus", "carpet tack sign", "butterfly rash", "photosensitive rash"],
related: ["sle-adult", "hair-loss", "lichen-planus", "scleroderma-ctd"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Scaly, scarring plaques on the scalp, ears or face = discoid lupus; ring-shaped sun-provoked rash on the upper trunk = subacute cutaneous lupus (DermNet).${r(1)} Every patient needs an SLE screen. Treatment: strict sun protection, stop smoking, potent topical or intralesional steroid, and hydroxychloroquine — up to 5 mg/kg actual body weight, max 400 mg/day (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Women 20–50; skin of colour.</p></div>
<div><h4>DLE</h4><p>Scarring, hair loss; 1–2% → SLE.</p></div>
<div><h4>SCLE</h4><p>~50% mild SLE; 20–40% drug.</p></div>
<div><h4>ACLE</h4><p>Butterfly rash = SLE flare.</p></div>
<div><h4>Triggers</h4><p>Sun, smoking, drugs.</p></div>
<div><h4>HCQ</h4><p>≤ 5 mg/kg, max 400 mg/day.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML lists hydroxychloroquine 200 mg (specialist level), prednisolone and tacrolimus 0.1% ointment. Sun protection is the foundation of treatment (DermNet). Discoid lupus in darker skin causes marked pigment change and scarring (DermNet) — early treatment protects the face and scalp.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Features (DermNet)", "Link with SLE"], [
["Acute (ACLE)", "Malar 'butterfly' rash; or widespread papular rash sparing knuckles", "Usually active SLE; associated with nephritis"],
["Subacute (SCLE)", "Ring-shaped or psoriasis-like plaques on trunk/arms, sun-triggered, no scarring", "~50% mild SLE; 20–40% drug-induced"],
["Intermittent (tumidus)", "Smooth red swelling on sun-exposed skin, no scale, no scar", "Rare"],
["Chronic — discoid (DLE)", "Scaly plaques with follicular plugs; scars and hair loss", "1–2% of localised DLE progress"],
["Chronic — profundus", "Deep tender nodules leaving dents", "Variable"],
["Chronic — chilblain", "Painful fingers/toes in cold, damp; smokers", "Some sporadic cases"]])}
<p>Incidence about 4 per 100,000 per year; up to 75% of people with SLE develop skin signs, the first sign in 25% (DermNet).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cutaneous lupus", [F.s("Genes + sun, smoking, drugs"), F.a, F.e("Immune attack at skin base"), F.a, F.b([["DLE", F.e("Scarring, hair loss, pigment change")], ["SCLE/tumid", F.e("Heals without scar")]]), F.a, F.d("Systemic features?"), F.a, F.e("Check for SLE")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "DermNet", "Merck", "This guide"], [
["Hydroxychloroquine role", "First systemic option; may reduce progression to SLE", "Used in virtually all SLE; 5 mg/kg actual weight, max 400 mg", "Use for widespread or resistant CLE, with eye screening"],
["Second-line", "Methotrexate, mycophenolate, dapsone, ciclosporin, anifrolumab", "Mycophenolate teratogenic", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Red scaly plaques on scalp, ears, cheeks, nose, lips", "DermNet (DLE)"],
["Scarring hair loss with plugged follicles", "DermNet"],
["Pale centre, dark rim after healing", "DermNet (dyspigmentation)"],
["Ring-shaped rash after sun exposure", "DermNet (SCLE)"],
["Butterfly rash with fever, joint pains", "DermNet (ACLE)"],
["Painful, purple fingers in cold weather", "DermNet (chilblain lupus)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Psoriasis", "Silvery scale, elbows/knees, no scarring"],
["Tinea (ringworm)", "Scraping positive; spreading edge"],
["Lichen planus / lichen planopilaris", "Purple flat papules; scalp scarring — biopsy"],
["Rosacea", "Flushing, pustules; no scale or scar"],
["Seborrhoeic dermatitis", "Greasy scale on folds"],
["Sarcoidosis", "Purple nodules; biopsy granulomas"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Skin biopsy ± direct immunofluorescence", "Confirms lupus-specific lesion (DermNet)"],
["FBC, renal function, inflammatory markers", "SLE screen (DermNet)"],
["Urinalysis", "Lupus nephritis"],
["ANA, ENA (incl. Ro)", "Serology (DermNet)"],
["Baseline eye examination", "Before hydroxychloroquine (Merck)"],
["CLASI score", "Activity and damage (DermNet)"]])}
` },

{ id: "staging", title: "CLE helper", html: `
<p>Choose the rash type and enter weight; the tool flags SLE screening and gives the hydroxychloroquine ceiling dose (DermNet; Merck).</p>
<div class="calc" data-calc="clecheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Sun</b>: SPF 50+ broad-spectrum sunscreen, UPF 50+ clothing, hat (DermNet).${r(1)}</li>
<li><b>Stop smoking</b> (DermNet).</li>
<li>Vitamin D supplement (DermNet).</li>
<li><b>Local</b>: potent topical steroid or intralesional steroid for discoid plaques (DermNet).</li>
<li><b>Systemic</b>: hydroxychloroquine — 5 mg/kg actual body weight once daily, maximum 400 mg/day, baseline eye examination (Merck).${r(2)}</li>
<li>Resistant: methotrexate, mycophenolate, dapsone, ciclosporin or anifrolumab (specialist) (DermNet).</li>
<li>Drug-induced SCLE: stop the suspect medicine (DermNet).</li>
<li>Short systemic corticosteroid courses for severe flares (DermNet).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Source"], [
["Hydroxychloroquine", "5 mg/kg actual weight once daily, max 400 mg/day; baseline eye exam", "Merck"],
["Potent topical corticosteroid", "Discoid plaques", "DermNet"],
["Intralesional corticosteroid", "Thick discoid plaques", "DermNet"],
["Tacrolimus ointment", "NEML 0.1%; face", "NEML"],
[dr("prednisolone"), "Short courses for severe flares", "DermNet"],
["Methotrexate, mycophenolate, dapsone", "Specialist second line; mycophenolate teratogenic", "DermNet; Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Skin of colour", "More dyspigmentation and scarring (DermNet)"],
["Pregnancy", "Mycophenolate teratogenic (Merck); neonatal lupus erythematosus is a recognised form (DermNet) — plan with specialist"],
["Smokers", "Worse disease; stop (DermNet)"],
["Outdoor workers, high altitude", "Strict sun protection"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman, 35, scaly scars on ears and a bald patch", "DLE — biopsy, SLE screen, topical/intralesional steroid, HCQ"],
["Ring-shaped rash on chest after starting a new drug", "Drug-induced SCLE — stop drug; SLE screen"],
["Butterfly rash, ankle swelling, protein in urine", "Active SLE with nephritis — urgent referral"],
["On HCQ for 5 years, blurred vision", "Urgent eye review (retinal toxicity — Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Permanent scarring, scarring alopecia", "DermNet (DLE)"],
["Pigment change", "DermNet"],
["Progression to SLE", "1–2% localised DLE; higher in others (DermNet)"],
["Hydroxychloroquine retinopathy", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review skin activity and ask about systemic symptoms at each visit; repeat urine and blood checks. Eye screening on long-term hydroxychloroquine (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Discoid lupus near the eye", src: "images/discoid-lupus-face.jpg", mod: "Clinical photograph", ctx: "Chronic cutaneous lupus", loc: "Cheek below the eye", find: "A dark, slightly scaly plaque with a lighter centre on brown skin", interp: "Discoid lupus: scaly plaque that heals with pigment change and scarring", by: "Leonard C. Sperling, MD, Uniformed Services University (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Discoid_lupus_erythematosus.JPG", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected cutaneous lupus", [F.s("Biopsy + SLE screen"), F.a, F.d("Systemic features or abnormal urine/bloods?"), F.a, F.b([["Yes", F.e("Manage as SLE — specialist")], ["No", F.d("Localised?")]]), F.a, F.b([["Yes", F.ok("Sun + topical/intralesional steroid")], ["Widespread/resistant", F.e("Hydroxychloroquine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating DLE as fungal infection", "Scarring progresses", "Scrape; biopsy if unsure"],
["No SLE screen", "Missed nephritis", "Urine + bloods (DermNet)"],
["HCQ dosed by ideal weight above limit", "Retinal toxicity", "≤ 5 mg/kg, max 400 mg (Merck)"],
["Forgetting smoking", "Poor response", "Ask and help stop (DermNet)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign of follicular plugging in DLE?", "Carpet tack sign (DermNet).")}
${qa("Intern/MO", "What proportion of SCLE is drug-induced?", "20–40% (DermNet).")}
${qa("Specialist", "Hydroxychloroquine maximum dose?", "5 mg/kg actual body weight daily, maximum 400 mg/day (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet. Cutaneous lupus erythematosus. <a href="https://dermnetnz.org/topics/cutaneous-lupus-erythematosus" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-2">Merck Manual Professional. Systemic lupus erythematosus (SLE). <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/autoimmune-rheumatic-disorders/systemic-lupus-erythematosus-sle" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; NEML HCQ, prednisolone, tacrolimus"],
["DermNet, Merck", "<span class='pass'>Read directly</span>", ""],
["Hydroxychloroquine dose", "<span class='unv'>1 source</span>", "Merck"],
["Calculator", "<span class='pass'>Tested</span>", "clecheck"]], "qc")}` }
]
});
