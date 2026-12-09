/* Vulvodynia (chronic vulval pain). NEW disease (batch N-90, 9 Dec 2026). Related: vulvovaginal-candidiasis, lichen-sclerosus.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: lignocaine 2% gel (30 g) listed.
   NHS, Vulvodynia (read directly 9 Dec 2026: persistent vulval pain ≥ 3 months without a specific cause; burning, throbbing, stabbing,
   soreness; all or part of the vulva; constant or provoked by touch — tampon, sex; vulva usually looks normal; cotton-bud test; swabs to
   rule out other causes; team — gynaecologist, physiotherapist, psychologist, pain specialist; numbing cream or nerve-pain tablets,
   pelvic floor exercises, vaginal trainers, CBT/psychosexual therapy, surgery occasionally; loose cotton underwear, pads not tampons,
   lubricant, avoid scented products, emollient as soap substitute).
   Spinillo et al. 2026, BMC Womens Health, PMC13214167 (systematic review + network meta-analysis, read via Europe PMC: lifetime
   prevalence 8–16%; tissue-based therapies best vs placebo; multimodal physical therapy, acupuncture and psychological approaches
   moderately better than no treatment; pharmacological interventions not superior to placebo; strong placebo response). */
registerPage({
id: "vulvodynia",
title: "Vulvodynia",
subtitle: "Long-lasting pain of the vulva — burning, stinging or soreness for 3 months or more — where the skin looks normal and tests find no infection or skin disease. It is common, real and treatable. Care is gentle skin care, pelvic floor physiotherapy, talking therapy and sometimes numbing gel or nerve-pain tablets, often together.",
age: "Women of any age after puberty", specs: ["obg", "derm", "medicine"],
keywords: ["vulvodynia", "vulval pain", "vulvar pain", "vestibulodynia", "provoked vestibulodynia", "painful sex", "dyspareunia", "burning vulva", "pain with tampon", "chronic vulval pain"],
related: ["vulvovaginal-candidiasis", "lichen-sclerosus", "endometriosis-dysmenorrhoea", "lichen-simplex-chronicus"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Vulval pain for 3 months or more, with a normal-looking vulva and no specific cause found = vulvodynia (NHS).${r(1)} It affects 8–16% of women at some point (Spinillo 2026).${r(2)} No single treatment works for everyone; combined care — skin care, pelvic floor physiotherapy, psychological therapy and sometimes medicines — is the usual plan.</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 3 months, no cause (NHS).</p></div>
<div><h4>Feel</h4><p>Burning, stabbing, soreness.</p></div>
<div><h4>Trigger</h4><p>Touch, tampon, sex — or constant.</p></div>
<div><h4>Exam</h4><p>Looks normal; cotton-bud test.</p></div>
<div><h4>Common</h4><p>8–16% lifetime (Spinillo 2026).</p></div>
<div><h4>Treat</h4><p>Physio, CBT, skin care ± medicine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Many women will not mention this pain unless asked privately. Offer a female clinician and a chaperone (NHS). Rule out thrush, sexually transmitted infections and skin disease first — these are treatable and common. NEML lists lignocaine 2% gel; check nerve-pain tablet availability locally.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Definition", "Vulval pain ≥ 3 months without a specific cause (NHS)"],
["Pain type", "Burning, throbbing, stabbing, soreness (NHS)"],
["Pattern", "All or part of the vulva; constant or on touch (NHS)"],
["Provoked type", "Pain on touch — e.g. tampon, sex (often called vestibulodynia when at the vaginal entrance)"],
["Appearance", "Usually no visible change (NHS)"],
["Frequency", "8–16% of women in their lifetime (Spinillo 2026)"],
["Impact", "Sleep, concentration, sexual relationships (NHS)"]])}
<p>The pain is real. Vulvodynia is a pain condition of the nerves and muscles, not imagined pain and not a sign of infection or cancer.</p>
` },

{ id: "patho", title: "What happens", html: `
<p>The exact cause is not known (NHS). Suggested contributors include irritation or damage of the nerves supplying the vulva, increased nerve sensitivity and pelvic floor muscle tension (NHS).</p>
${F.chart("Vulvodynia cycle", [F.s("Nerve irritation / sensitivity"), F.a, F.e("Burning pain on touch or constant"), F.a, F.e("Fear of pain, pelvic floor tightening"), F.a, F.e("More pain with sex/tampons"), F.a, F.b([["Untreated", F.e("Relationship strain, low mood")], ["Treated", F.ok("Physio + CBT + skin care")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NHS", "Spinillo 2026 NMA", "This guide"], [
["Medicines (numbing cream, nerve-pain tablets)", "Listed as treatment options", "Not superior to placebo in trials", "Offer as part of combined care; do not rely on medicines alone"],
["Physical and psychological therapy", "Recommended", "Moderately better than no treatment (low–moderate confidence)", "Core treatment"],
["Tissue-based therapies (laser, TENS, shockwave)", "Not mentioned", "Best vs placebo, moderate confidence", "Specialist centres only; not available in Bhutan"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Burning, stinging, throbbing or sore vulva", "NHS"],
["Pain inserting a tampon", "NHS"],
["Pain during or after sex", "NHS"],
["Pain sitting long, tight clothes", "NHS"],
["Normal-looking vulva", "NHS"],
["Effect on sleep, mood and relationships", "NHS"]])}
<p><b>Ask kindly and directly:</b> "Is there pain when you use a tampon or have sex?" Many women have had the pain for years.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vaginal thrush (candidiasis)", "Itch, white discharge; swab positive — see vulvovaginal candidiasis"],
["Sexually transmitted infection (herpes, trichomonas)", "Ulcers, discharge; tests positive (NHS)"],
["Lichen sclerosus", "White, thin, shiny skin, itch; scarring"],
["Lichen simplex / dermatitis", "Thick, itchy skin; irritant products"],
["Vaginismus", "Involuntary tightening on attempted penetration (NHS)"],
["Low oestrogen (menopause, breastfeeding)", "Dry, thin tissue"],
["Vulval cancer", "Lump, ulcer, bleeding — biopsy"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["History: pain type, triggers, duration", "≥ 3 months for diagnosis (NHS)"],
["Gentle examination", "Check skin looks normal"],
["Cotton-bud (Q-tip) touch test", "Maps painful areas (NHS)"],
["Vaginal swab", "Thrush, other infection (NHS)"],
["STI tests if risk", "Treatable causes"],
["Biopsy", "Only if skin looks abnormal"]])}
` },

{ id: "staging", title: "Vulval pain helper", html: `
<p>Tick what applies; the tool checks whether the picture fits vulvodynia and gives a treatment plan (NHS; Spinillo 2026).</p>
<div class="calc" data-calc="vulvaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Explain and validate</b>: the pain is real, common and treatable; not an infection, not cancer.</li>
<li><b>Skin care</b>: loose cotton underwear; pads rather than tampons during periods; lubricant for sex; avoid scented soaps and deodorants — use an emollient instead; cool or lukewarm water; avoid sitting in one position for long (NHS).${r(1)}</li>
<li><b>Pelvic floor physiotherapy</b> and graded vaginal trainers (dilators) (NHS).</li>
<li><b>Psychological therapy</b>: CBT or psychosexual therapy (NHS). Psychological approaches gave moderate pain reduction vs no treatment (Spinillo 2026).${r(2)}</li>
<li><b>Medicines</b>: a numbing cream before sex, or nerve-pain tablets (NHS). Trials show medicines alone are not clearly better than placebo — use them within a combined plan (Spinillo 2026).</li>
<li><b>Surgery</b> to remove the painful area is occasionally offered when other treatment fails (NHS).</li>
<li>Team: gynaecologist, physiotherapist, psychologist, pain specialist (NHS).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Topical local anaesthetic (e.g. lidocaine gel)", "Applied before sex/touch to numb (NHS: 'cream to numb the pain')", "NHS"],
["Nerve-pain tablets (e.g. amitriptyline, gabapentin)", "Constant pain (NHS: 'tablets to treat nerve pain')", "NHS; doses not stated — specialist"],
["Emollient", "Soap substitute (NHS)", "NHS"]])}
<p class="small">Doses are not given because the sources read do not give vulvodynia-specific doses. Pharmacological treatment was not superior to placebo in the 2026 network meta-analysis (Spinillo 2026).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Pain with first tampon use; explain gently, avoid forced exams"],
["Postpartum / breastfeeding", "Low oestrogen dryness can mimic — check"],
["Postmenopausal", "Atrophy and lichen sclerosus are commoner — examine carefully"],
["Women who cannot speak about sex easily", "Private room, female clinician, chaperone (NHS)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Repeated antifungal courses, swabs negative, pain persists", "Stop repeating antifungals; consider vulvodynia; cotton-bud test"],
["Newly married woman, cannot have sex due to pain", "Distinguish vaginismus and vulvodynia; physio + psychosexual therapy; involve partner if she wishes"],
["White, thin skin on exam", "Not vulvodynia — think lichen sclerosus; refer/biopsy"],
["Low mood, relationship breakdown", "Psychological support; screen for depression"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Sexual difficulties, relationship strain", "NHS"],
["Poor sleep and concentration", "NHS"],
["Low mood, anxiety", "NHS"],
["Unnecessary repeated treatments", "When thrush is wrongly assumed"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review regularly to adjust the combined plan. Several treatments may need to be tried; no single treatment works for everyone (NHS). Placebo response is strong in vulvodynia, so judge progress over months (Spinillo 2026).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "External female genital anatomy", src: "images/vulva-anatomy.jpg", mod: "Labelled line diagram", ctx: "Anatomy for examination", loc: "Vulva", find: "Labelled drawing of the vulva showing pubic hair area, labia majora and minora, clitoris, urethral and vaginal openings, and anus", interp: "In vulvodynia the skin looks normal; the cotton-bud test maps tender points, often around the vaginal opening (vestibule)", by: "Wikimedia Commons (Vulva anatomy.jpg)", page: "https://commons.wikimedia.org/wiki/File:Vulva_anatomy.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vulval pain", [F.d("Visible skin change, lump or ulcer?"), F.a, F.b([["Yes", F.e("Skin disease / cancer — biopsy")], ["No", F.d("Infection on swab?")]]), F.a, F.b([["Yes", F.e("Treat infection")], ["No, pain ≥ 3 months", F.ok("Vulvodynia — combined care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antifungals without a positive swab", "Irritation, delay", "Swab before treating (NHS)"],
["Telling the patient it is 'in her head'", "Shame, no care", "Explain it is a real pain condition"],
["Relying on medicines alone", "Little effect over placebo", "Physio + psychological therapy (Spinillo 2026)"],
["Missing lichen sclerosus", "Scarring, cancer risk", "Examine the skin carefully"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How long must pain last to call it vulvodynia?", "At least 3 months, without a specific cause (NHS).")}
${qa("Intern/MO", "Simple bedside test?", "Cotton-bud touch test to map painful areas (NHS).")}
${qa("Specialist", "What did the 2026 network meta-analysis find for drug treatment?", "Pharmacological interventions were not superior to placebo; tissue-based, physical and psychological therapies did better (Spinillo 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS. Vulvodynia. <a href="https://www.nhs.uk/conditions/vulvodynia/" target="_blank" rel="noopener">nhs.uk</a></li>
<li id="ref-2">Spinillo A, Dominoni M, Tiranini L, et al. Beyond the placebo effect: a systematic review and network meta-analysis of treatment strategies for vulvodynia. BMC Womens Health 2026. <a href="https://europepmc.org/article/PMC/PMC13214167" target="_blank" rel="noopener">PMC13214167</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["NHS, Spinillo 2026", "<span class='pass'>Read directly</span>", ""],
["Drug doses", "<span class='unv'>Not given</span>", "No vulvodynia-specific dose in sources read"],
["Calculator", "<span class='pass'>Tested</span>", "vulvaplan"]], "qc")}` }
]
});
