/* Pityriasis alba (white patches on children's faces) — NEW (batch N-113, 14 Dec 2026).
   Related: eczema, vitiligo, leprosy, fungal-skin, seb-napkin-dermatitis.
   Sources read: DermNet NZ Pityriasis alba (low-grade eczema; prevalence ~5% of children; age 3–16; more prominent in dark skin; coexists with dry
   skin and atopic dermatitis; follows sun exposure; 1–20 patches 0.5–5 cm, face (cheeks, chin), neck, shoulders, upper arms; minimal itch;
   pink scaly → hypopigmented scaly → macule → resolution; Wood lamp no enhancement; mycology negative; no treatment needed; moisturiser;
   hydrocortisone 0.5–1%; calcineurin inhibitors; sunscreen; clears in ~1 year, range months–2–3 years). Bhutan STG 2024 eczema section
   (moisturise; petroleum gel) and leprosy section (hypopigmented anaesthetic patches). NEML 2025: hydrocortisone 1% cream, white soft paraffin,
   tacrolimus 0.1% ointment (checked). Marked: local beliefs, duration of steroid (expert/local). No image used. */
registerPage({
id: "pityriasis-alba",
title: "Pityriasis alba (white patches on the face in children)",
subtitle: "Pale, faintly scaly patches on a child's cheeks are one of the commonest reasons parents bring children to a skin clinic. It is a mild form of eczema that fades by itself. The job is to reassure — after making sure it is not vitiligo, fungal infection or leprosy.",
age: "Children and adolescents 3–16 years", specs: ["derm", "paeds"],
keywords: ["pityriasis alba", "white patches face child", "hypopigmented patches", "pale patches cheeks", "dry patches face", "seyay", "worm patches", "hypopigmentation child"],
related: ["eczema", "vitiligo", "leprosy", "fungal-skin", "seb-napkin-dermatitis"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A low-grade eczema in ~5% of children aged 3–16, more prominent in dark skin (DermNet).${r(1)} Ill-defined pale, finely scaly patches on cheeks and chin; minimal itch (DermNet). Treatment: moisturiser, sunscreen, brief hydrocortisone if pink; clears in about <b>1 year</b> (DermNet).${r(1)} Exclude <b>leprosy</b> (numb patch), vitiligo and fungal infection ${r(2)}.</p>
<div class="glance">
<div><h4>Who</h4><p>Children.</p></div>
<div><h4>Where</h4><p>Cheeks.</p></div>
<div><h4>Look</h4><p>Pale, fine scale.</p></div>
<div><h4>Exclude</h4><p>Leprosy.</p></div>
<div><h4>Treat</h4><p>Moisturise.</p></div>
<div><h4>Course</h4><p>~1 year.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Many families attribute the patches to worms or poor nutrition and ask for deworming or vitamins ${LB.loc()}. Dry winters and high-altitude sun make patches more obvious ${LB.loc()}. Bhutan still detects new leprosy cases — always test sensation in a pale patch ${LB.loc()}. NEML has hydrocortisone 1% cream and white soft paraffin ${r(2)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (DermNet)", html: `
${tbl(["Feature", "Detail"], [
["Number/size", "1–20 patches, 0.5–5 cm"],
["Site", "Face (cheeks, chin); neck, shoulders, upper arms"],
["Edge", "Usually poorly defined"],
["Seasons", "Pale more obvious in summer, dry/scaly in winter"],
["Association", "Dry skin, atopic dermatitis"]])}
` },

{ id: "patho", title: "Stages (DermNet)", html: `
${F.chart("Evolution", [F.e("Slightly scaly pink patch"), F.a, F.e("Hypopigmented with fine scale"), F.a, F.e("Pale macule, no scale"), F.a, F.e("Resolution")])}
` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Treatment", "None", "Hydrocortisone/tacrolimus", "Moisturiser; steroid only if inflamed (DermNet)"],
["Deworming", "Commonly given", "No link", "Not for the patches " + LB.exp()]])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li>Test sensation (cotton wisp) in every hypopigmented patch ${LB.exp()}.</li>
<li>Look for atopic eczema elsewhere, dry skin.</li>
<li>Wood lamp if available: no enhancement (DermNet).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vitiligo", "Chalk-white, sharp edge, no scale (see vitiligo)"],
["Leprosy (indeterminate/tuberculoid)", "Reduced sensation, thick nerve (see leprosy)"],
["Pityriasis versicolor", "Trunk, KOH positive (see fungal-skin)"],
["Post-inflammatory hypopigmentation", "Previous rash at site"],
["Naevus depigmentosus", "Since birth, stable " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical (DermNet)"],
["KOH scraping", "Doubt about fungal infection (DermNet)"],
["Slit-skin smear / referral", "Sensory loss"]])}
` },

{ id: "staging", title: "Pale patch tool", html: `
<p>Tick features: the tool separates pityriasis alba from vitiligo, versicolor, tinea and leprosy (DermNet).</p>
<div class="calc" data-calc="palbachk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reassure; explain it is a mild eczema that fades (DermNet) ${r(1)}.</li>
<li>Emollient (white soft paraffin) daily; avoid harsh soaps ${LB.exp()}.</li>
<li>Sunscreen/hat to reduce contrast (DermNet).</li>
<li>Hydrocortisone 1% for 1–2 weeks if pink/itchy; tacrolimus as alternative (DermNet).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["White soft paraffin", "Daily", "NEML"],
["Hydrocortisone 1% cream", "BD 1–2 weeks if inflamed", "NEML"],
["Tacrolimus 0.1% ointment", "Alternative", "NEML; specialist"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Atopic children", "Treat eczema overall (see eczema)"],
["Adults", "Uncommon — consider other causes " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Parents want 'worm medicine'", "Explain; deworm only per schedule"],
["Single pale patch on the arm, reduced touch", "Leprosy work-up"],
["Patch present for 2 years", "Still typical; reassure"]])}
` },

{ id: "complications", title: "Complications", html: `<p>None; cosmetic concern (DermNet).</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Not routinely needed ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pale patch on face", [F.s("Sensation reduced?"), F.a, F.b([["Yes", F.e("Leprosy work-up")], ["No", F.d("Chalk-white sharp edge?")]]), F.a, F.b([["Yes", F.e("Vitiligo")], ["No", F.e("Pityriasis alba: reassure, moisturise")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not testing sensation", "Missed leprosy", "Always test"],
["Potent steroid on face", "Atrophy", "Hydrocortisone only"],
["Antifungal for every pale patch", "Wrong treatment", "KOH if doubt"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is pityriasis alba?", "A low-grade eczema in children (DermNet).")}
${qa("Intern/MO", "One essential exam step?", "Test sensation to exclude leprosy.")}
${qa("Specialist", "Wood lamp finding?", "No enhancement (vs vitiligo) (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet NZ. Pityriasis alba (Oakley A, revised 2020). <a href="https://dermnetnz.org/topics/pityriasis-alba" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (eczema, leprosy); National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["DermNet", "<span class='pass'>Read directly</span>", "All core facts"],
["Bhutan STG/NEML", "<span class='pass'>Checked</span>", "Eczema, leprosy, NEML"],
["Local beliefs, steroid duration", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "palbachk"]], "qc")}` }
]
});
