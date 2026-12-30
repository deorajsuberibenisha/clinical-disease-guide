/* Melasma (chloasma) and facial hyperpigmentation. NEW disease (batch N-36, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Hyperpigmentation: melasma (2026: symmetric facial patches, pregnancy and OCP,
   darker skin, aggravators — thyroid autoimmunity, photosensitising and antiseizure drugs, hormones; strict photoprotection SPF ≥ 50
   broad-spectrum + tinted (iron oxide/zinc) for visible light; triple therapy hydroquinone 2–4% + tretinoin + class V–VII steroid first line;
   hydroquinone alone 2–4%, ochronosis risk; azelaic acid 15–20%; pregnancy: azelaic acid and glycolic peel safe, hydroquinone, tranexamic
   acid, TCA peels and tretinoin not; oral tranexamic acid RCT, relapse); Sarkar et al., Indian J Dermatol 2017 — Indian Pigmentary Expert
   Group consensus (full text: sunscreen cornerstone; triple combination cream daily ~8 weeks then taper/maintenance up to 1 year;
   > 6 months daily causes atrophy/telangiectasia; steroid misuse common in India; HQ lightening after 5–7 weeks, continue ≥ 3 months;
   oral TXA 250 mg twice daily 8–12 weeks in Indian studies). Bhutan NEML 2025: no hydroquinone, tretinoin cream or sunscreen; tranexamic
   acid tablets. STG 2024: no section. */
registerPage({
id: "melasma",
title: "Melasma (Facial Pigmentation)",
subtitle: "Symmetric brown patches on the cheeks, forehead and upper lip — common in women, worse with sun, pregnancy and the pill. Sun protection every day is the treatment; add a lightening cream for a limited time, and never use steroid 'fairness' creams long-term",
age: "Adults (mostly women)", specs: ["derm"],
keywords: ["melasma", "chloasma", "mask of pregnancy", "facial pigmentation", "brown patches face", "hyperpigmentation", "hydroquinone", "triple combination cream", "Kligman", "tranexamic acid melasma", "sunscreen", "fairness cream", "steroid misuse face", "post-inflammatory hyperpigmentation", "dark patches face", "dark patches on face", "pregnancy mask"],
related: ["vitiligo", "acne-rosacea", "contraception-adult", "thyroid-adult", "antenatal-care", "skin-cancer"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Melasma is a long-lasting, relapsing pigment disorder of sun-exposed facial skin. It mainly affects women during or after pregnancy and those on hormones, and lasts longer in darker skin (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Symmetric brown patches with irregular edges on cheeks, forehead, nose, upper lip, temples.</p></div>
<div><h4>Triggers</h4><p>Sun (UV and visible light), pregnancy, the pill, thyroid disease, some drugs, cosmetics.</p></div>
<div><h4>Cornerstone</h4><p><b>Broad-spectrum sunscreen SPF 50, tinted</b>, every day, reapplied; hat and shade (Merck; Indian consensus).</p></div>
<div><h4>First-line cream</h4><p>Triple combination: hydroquinone + tretinoin + mild steroid, nightly for about 8 weeks, then taper.</p></div>
<div><h4>Pregnancy</h4><p>Sunscreen and azelaic acid only — no hydroquinone, tretinoin or tranexamic acid (Merck).</p></div>
<div><h4>Harm</h4><p>Long-term steroid creams: thin skin, acne, red veins, worse pigment.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no melasma section. At Bhutan's altitude UV exposure is high, so photoprotection matters even on cloudy days. NEML 2025 has <b>no hydroquinone, tretinoin cream or sunscreen</b>; tranexamic acid tablets are on NEML (for bleeding), but using them for melasma is off-label and specialist-led. Many over-the-counter "fairness" creams brought from India contain potent steroids — ask about every cream used. Refer to dermatology at JDWNRH or a regional referral hospital for prescription lightening creams. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features", "Response"], [
["Epidermal", "Light brown, sharp edges; darker under Wood's light", "Responds to creams (Merck)"],
["Dermal", "Blue-grey, ill-defined; no change with Wood's light", "Poor response"],
["Mixed", "Both", "Partial"]])}
<p>In an Indian series, onset was most often after pregnancy (42%) or during it (26%) (Indian consensus).${r(2)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Melasma", [F.s("Genetic tendency + hormones (pregnancy, pill)"), F.a, F.e("Sun (UV and visible light) stimulates overactive melanocytes"), F.a, F.e("Excess melanin in epidermis ± dermis"), F.a, F.e("Patches darken each sunny season; relapse after treatment stops")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Indian consensus 2017", "This guide"], [
["Triple cream duration", "Not stated", "Daily about 8 weeks, then taper/intermittent up to 1 year; daily > 6 months → atrophy", "8 weeks daily, then twice weekly, stop by 6 months"],
["Hydroquinone alone", "2–4% if triple not available; 2% for maintenance; ochronosis risk", "Lightening seen at 5–7 weeks; continue ≥ 3 months", "Up to 3–4 months, then breaks"],
["Oral tranexamic acid", "RCT benefit; relapse after stopping", "250 mg twice daily 8–12 weeks in Indian studies", "Specialist only; screen for clot risk"],
["Sunscreen", "SPF ≥ 50 broad spectrum + tinted for visible light", "Cornerstone; iron-oxide tinted better", "Same"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Pattern", "Where"], [
["Centrofacial (commonest)", "Forehead, cheeks, nose, upper lip, chin"],
["Malar", "Cheeks and nose"],
["Mandibular", "Jaw line"]])}
<p>No itch or scale. Ask about pregnancy, contraception, thyroid symptoms, drugs (antiseizure, photosensitising) and all creams used (Merck).${r(1)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Post-inflammatory hyperpigmentation", "After acne, eczema, burns — follows previous lesions"],
["Steroid-induced or exogenous ochronosis", "Blue-black speckles after long hydroquinone/steroid creams"],
["Drug pigmentation", "Antimalarials, minocycline, amiodarone"],
["Lichen planus pigmentosus", "Grey-brown, sometimes itchy, neck and folds"],
["Addison's disease", "Pigmented creases, gums, low BP"],
["Acanthosis nigricans", "Velvety neck and folds, insulin resistance"]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Clinical diagnosis. Wood's lamp shows epidermal vs dermal pigment (Merck).${r(1)} Thyroid function if symptoms or goitre; pregnancy test before hydroquinone or tretinoin; biopsy only if atypical.</p>` },

{ id: "staging", title: "Assessment and plan tool", html: `
<p>Answer the questions to get a safe plan.</p>
<div class="calc" data-calc="melasmaplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Everyone</h4>
<ul>
<li><b>Daily broad-spectrum SPF 50 sunscreen, tinted</b> (blocks visible light), every morning and reapplied; wide-brimmed hat; avoid midday sun (Merck).${r(1)}</li>
<li>Stop triggers where possible (change from combined pill to another method; review drugs); gentle skincare; stop all unprescribed steroid creams.</li>
</ul>
<h4>Lightening (not in pregnancy)</h4>
<ol>
<li><b>Triple combination cream</b> (hydroquinone 2–4% + tretinoin + mild steroid) at night for about 8 weeks, then taper to 2–3 nights a week; do not use daily beyond 6 months (Indian consensus).${r(2)}</li>
<li>If triple cream unavailable: <b>hydroquinone 2–4%</b> alone for 3–4 months, then breaks; patch-test first (Merck).</li>
<li>Alternatives or maintenance: <b>azelaic acid 15–20%</b>, kojic acid, vitamin C.</li>
<li>Second line (dermatologist): glycolic acid peels, oral tranexamic acid, lasers.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
["Sunscreen SPF 50 broad-spectrum, tinted", "Morning, reapply every 2–3 h outdoors", "Not on NEML"],
["Triple combination cream (HQ 4% + tretinoin 0.05% + fluocinolone 0.01%)", "Thin layer at night, 8 weeks, then taper", "Not on NEML; prescription only"],
["Hydroquinone 2–4% cream", "Nightly; 3–4 months then break", "Ochronosis with long use"],
["Azelaic acid 15–20%", "Twice daily", "Safe in pregnancy (Merck)"],
[dr("tranexamic_acid", "Tranexamic acid (oral)"), "250 mg twice daily for 8–12 weeks (Indian studies)", "Off-label; not in pregnancy, clot history, OCP + smoking"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Sunscreen, azelaic acid, glycolic peel only; often fades after delivery (Merck)"],
["Breastfeeding", "Sunscreen, azelaic acid; avoid tranexamic acid without advice"],
["Men", "Rarely fades (Merck); check drugs and sun exposure"],
["Thyroid disease", "Treat it; may help melasma"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman using a 'fairness cream' for 2 years with thin red skin and acne", "Stop it gradually; treat steroid rosacea; sunscreen; dermatology"],
["Pregnant teacher upset by forehead patches", "Sunscreen, azelaic acid; reassure many fade after delivery"],
["Relapse every summer after successful treatment", "Strict tinted sunscreen year-round; maintenance azelaic acid or twice-weekly cream"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Relapse (very common)</li><li>Steroid damage: atrophy, telangiectasia, acne, hypertrichosis (Indian consensus)</li><li>Exogenous ochronosis from long hydroquinone</li><li>Irritation, post-inflammatory darkening from strong peels</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review at 8 weeks (response, side effects), then every 2–3 months; plan maintenance and sunscreen for life.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Melasma", src: "images/melasma-cheek.jpg", mod: "Clinical photograph", ctx: "Facial pigmentation", loc: "Cheek", find: "Brown patch with irregular border", interp: "Typical melasma; protect from sun", by: "Elord (WikiDoc)", page: "https://commons.wikimedia.org/wiki/File:Melasmablemish.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Brown facial patches", [F.s("Confirm melasma; ask creams, pregnancy, pill, drugs, thyroid"), F.a, F.s("Daily tinted SPF 50 sunscreen + stop steroid creams"), F.a, F.d("Pregnant or breastfeeding?"), F.a, F.b([["Yes", F.ok("Azelaic acid only; reassess after delivery")], ["No", F.e("Triple cream 8 weeks → taper; or HQ 3–4 months")]]), F.a, F.e("Not better: dermatologist (peels, oral TXA, laser)")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Cream without sunscreen", "Fails, relapses", "Sunscreen first"],
["Untinted sunscreen only", "Visible light still darkens", "Tinted (iron oxide)"],
["Triple cream daily for months", "Steroid damage", "8 weeks then taper"],
["Tranexamic acid without screening", "Clot risk", "Ask about clots, OCP, smoking"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the mask of pregnancy?", "Melasma (chloasma).")}
${qa("Intern/MO", "Most important treatment?", "Daily broad-spectrum tinted sunscreen.")}
${qa("Intern/MO", "Which lightening agent is safe in pregnancy?", "Azelaic acid (Merck).")}
${qa("Specialist", "Main risk of prolonged triple combination cream?", "Steroid atrophy and telangiectasia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hyperpigmentation (melasma). Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/pigmentation-disorders/hyperpigmentation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Sarkar R, Gokhale N, Godse K, et al. Medical management of melasma: a review with consensus recommendations by Indian pigmentary expert group. Indian J Dermatol 2017;62(6):450. <a href="https://doi.org/10.4103/ijd.ijd_489_17" target="_blank" rel="noopener">doi:10.4103/ijd.ijd_489_17</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Melasma section of hyperpigmentation"],
["Indian consensus 2017", "<span class='pass'>Read directly</span>", "Full text (Europe PMC)"],
["Triple cream regimen", "<span class='pass'>Two sources</span>", "Merck + Indian consensus"],
["Oral TXA dose", "<span class='pass'>Checked</span>", "Indian studies cited in consensus; Merck RCT"],
["Sunscreen reapplication interval", "<span class='unv'>Not read</span>", "Common practice"],
["Bhutan NEML", "<span class='pass'>Checked</span>", "No HQ, tretinoin or sunscreen; TXA tablets"],
["DOI", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "melasmaplan"]], "qc")}` }
]
});
