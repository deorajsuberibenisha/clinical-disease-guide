/* Acanthosis nigricans. NEW disease (batch N-96, page written 11 Dec 2026). Related: obesity-adult, dm-adult, dm-child, pcos-adult,
   gastric-cancer-adult, cushing-syndrome.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: metformin 500 mg tablet and 1 g SR listed; salicylic acid powder listed;
   topical retinoids, calcipotriol not checked as AN treatments.
   DermNet, Acanthosis nigricans (Ida JA; last reviewed March 2025; read 11 Dec 2026): velvety papillomatous epidermal overgrowth in
   flexures (axillae, groin, inframammary, neck); usually a sign of metabolic/hormonal disease, most often type 2 diabetes; <1% of
   Caucasians; US estimates 13.3% African Americans, 5.5% Latinos, 34.2% Native Americans; US study n = 1730: AN in 18.2% of children and
   19.5% of adults, type 2 diabetes 35.4% vs 17.6%; insulin acts on type 1 IGF receptors of keratinocytes; types — insulin resistance,
   drug-related (nicotinic acid, fusidic acid ointment, SC insulin, oral contraceptives, oral corticosteroids, diethylstilbestrol,
   testosterone, triazinate, aripiprazole), familial (FGFR3, autosomal dominant), autoimmune (SLE, Sjögren, scleroderma, Hashimoto),
   acral acanthotic anomaly, unilateral naevoid, facial; malignant AN — rare paraneoplastic, abrupt in middle-aged non-obese, gastric
   adenocarcinoma 60%, oral involvement 25–50%, pruritus common; tripe palms 90% association with internal cancer; mean survival about
   2 years from diagnosis of malignant AN. Diagnosis clinical; biopsy if uncertain. DDx confluent and reticulated papillomatosis,
   erythrasma (coral-red Wood lamp), intertrigo, post-inflammatory hyperpigmentation, tinea versicolor. Treatment: treat cause, weight
   loss, diet, exercise; metformin/rosiglitazone moderately improve AN; withdraw causative drug; cyproheptadine for malignant AN;
   cosmetic — keratolytics (salicylic, glycolic, TCA), topical retinoids (adapalene, tretinoin), calcipotriol, omega-3, intralesional
   vitamin D3, podophyllin; PUVA, dermabrasion, long-pulsed alexandrite laser. No strengths given.
   American Academy of Dermatology, Acanthosis nigricans overview and diagnosis/treatment (read 11 Dec 2026): not contagious, not
   harmful; warning sign of pre-diabetes, thyroid or adrenal disease; diagnosis by looking, blood tests for cause; treating the cause
   often fades it; options — prescription creams to lighten, laser to reduce thickness, topical antibiotics/antibacterial soap for odour,
   retinoids (cream or pill); "not necessary to treat".
   NOT READ: Merck professional page (404 at the tried URL); Europe PMC (503) — no Indian study read. */
const D = (id, t) => `<a href="#/fdb/${id}">${t}</a>`;
registerPage({
id: "acanthosis-nigricans",
title: "Acanthosis Nigricans",
subtitle: "Dark, thick, velvety skin in the folds — the back of the neck, armpits and groin. It is not contagious and not harmful in itself, but it is a visible warning sign of insulin resistance and pre-diabetes. Rarely, sudden widespread patches in a thin older adult signal a hidden cancer.",
age: "Any age; commonest in young people with obesity", specs: ["derm", "endo", "paeds", "medicine"],
keywords: ["acanthosis nigricans", "dark neck", "black neck", "velvety skin", "insulin resistance skin sign", "pre-diabetes skin", "tripe palms", "malignant acanthosis nigricans", "dark armpits", "pseudoacanthosis nigricans"],
related: ["obesity-adult","dm-adult","dm-child","pcos-adult","gastric-cancer-adult","cushing-syndrome"],
updated: "11 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Symmetric brown, velvety, thickened patches in the neck, armpits or groin, often with skin tags, are acanthosis nigricans (AN) — diagnosed by looking (DermNet; AAD).${r(1)}${r(2)} Treat it as a sign: check glucose/HbA1c, weight, blood pressure and periods. The skin improves when the cause is treated — weight loss, exercise and, where indicated, ${dr("metformin")} (DermNet). Sudden, itchy, spreading AN with mouth or palm involvement in a thin middle-aged adult needs a search for cancer, especially of the stomach.</p>
<div class="glance">
<div><h4>Where</h4><p>Neck, armpits, groin.</p></div>
<div><h4>Means</h4><p>Insulin resistance.</p></div>
<div><h4>Test</h4><p>Glucose / HbA1c.</p></div>
<div><h4>Treat</h4><p>Weight, exercise.</p></div>
<div><h4>Red flag</h4><p>Sudden, thin, older.</p></div>
<div><h4>Contagious?</h4><p>No (AAD).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. ${dr("metformin")} 500 mg tablets and salicylic acid powder are on the NEML 2025. A dark neck in a school child or young adult is a cheap screening clue: check weight, waist, blood pressure and a glucose test at the BHU or hospital.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Key points (DermNet)"], [
["Insulin-resistance (commonest)", "Obesity, type 2 diabetes, metabolic syndrome, PCOS, lipodystrophy"],
["Drug-related", "Nicotinic acid, oral corticosteroids, oral contraceptives, insulin injections, testosterone, aripiprazole, fusidic acid ointment"],
["Familial", "Autosomal dominant (FGFR3); from childhood, stabilises after puberty"],
["Autoimmune", "SLE, Sjögren, scleroderma, Hashimoto thyroiditis"],
["Acral acanthotic anomaly", "Darker skin; elbows, knees, backs of hands and feet"],
["Unilateral (naevoid)", "Along Blaschko lines; rare"],
["Malignant (paraneoplastic)", "Rare; abrupt; gastric adenocarcinoma in 60%; tripe palms"]])}
<p>Prevalence varies by ethnicity: under 1% of white people, 34.2% of Native Americans in US estimates; in one US study (n = 1,730) AN was found in 18.2% of children and 19.5% of adults (DermNet).</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cause", [F.b([["High insulin", F.e("Binds IGF-1 receptors on keratinocytes and fibroblasts → thick, dark, velvety skin")], ["Tumour", F.e("Growth factors released by the cancer → abrupt, widespread AN")], ["Gene (FGFR3)", F.e("Familial AN from childhood")]])])}
<p>The dark colour comes mainly from thickened, folded epidermis rather than extra melanin (DermNet: papillomatous epidermal hyperplasia).</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>DermNet lists many topical options; AAD notes that none of them is designed for AN, that AN is sometimes hard to treat, and that treatment is not necessary. Both agree that treating the cause comes first. No drug strengths are given in either source.</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Symmetric brown–grey velvety plaques: back and sides of neck, armpits, groin, under breasts", "DermNet"],
["Skin tags in the same areas", "DermNet"],
["Maceration and odour in deep folds", "DermNet; AAD"],
["Darker, leathery skin in darker skin types; may occur without insulin resistance", "DermNet"],
["Face (forehead, cheeks) in darker skin — linked to obesity", "DermNet"],
["Malignant AN: abrupt, extensive, itchy, mouth involved (25–50%), tripe palms", "DermNet"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (DermNet)"], [
["Confluent and reticulated papillomatosis", "Young women; net-like pattern on trunk"],
["Erythrasma", "Red-brown patches; coral-red under Wood lamp"],
["Intertrigo / candida", "Red, moist, fissured; satellite pustules"],
["Post-inflammatory pigmentation", "After rash or rubbing"],
["Tinea (pityriasis) versicolor", "Scaly; 'spaghetti and meatballs' on scraping"],
["Dirt or 'terra firma-forme' dermatosis", "Rubs off with alcohol swab (clinical tip)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why"], [
["Weight, BMI, waist, blood pressure", "Obesity and metabolic syndrome — see obesity-adult"],
["Fasting glucose or HbA1c", "Pre-diabetes / diabetes (AAD; DermNet)"],
["Lipids", "Metabolic syndrome"],
["Thyroid tests; cortisol if Cushingoid", "Thyroid or adrenal cause (AAD)"],
["Menstrual and androgen history (± tests)", "PCOS (DermNet)"],
["Medicine review", "Drug-induced AN (DermNet)"],
["If abrupt, not obese, older: examination, upper GI endoscopy, imaging", "Malignant AN — stomach cancer commonest (DermNet)"],
["Skin biopsy", "Only if the diagnosis is uncertain (DermNet)"]])}
` },

{ id: "staging", title: "AN checker", html: `
<p>Tick what applies; the tool suggests the likely cause, tests and red flags (DermNet; AAD).</p>
<div class="calc" data-calc="ancheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Treat the cause</b>: this is the mainstay; the skin often fades when the cause is treated (DermNet; AAD).${r(1)}${r(2)}</li>
<li><b>Insulin resistance</b>: weight loss, healthy diet and regular exercise; ${dr("metformin")} lowers insulin and moderately improves AN (DermNet) — use when it is indicated for pre-diabetes or diabetes (see dm-adult, dm-child).</li>
<li><b>Drug-induced</b>: stop or change the suspected medicine with the prescriber (DermNet; AAD).</li>
<li><b>PCOS</b>: treat the syndrome, eg combined oral contraceptive (DermNet) — see pcos-adult.</li>
<li><b>Malignant AN</b>: find and treat the cancer (DermNet).</li>
<li><b>Cosmetic</b> (optional; AAD says treatment is not necessary): keratolytics such as salicylic acid, topical retinoids such as ${D("tretinoin", "tretinoin")} cream, ${D("calcipotriol", "calcipotriol")}; laser for thickness; topical antibacterials or antibacterial soap for odour (DermNet; AAD).</li>
<li>Explain that it is not dirt and not infectious, and that scrubbing does not remove it (AAD: not contagious).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
[dr("metformin"), "Insulin resistance / pre-diabetes; dose as for diabetes (no AN-specific dose given)", "DermNet; NEML"],
["Salicylic acid (keratolytic)", "Cosmetic thinning; strength not given", "DermNet"],
[D("tretinoin", "tretinoin"), "Topical retinoid; strength not given", "DermNet; AAD"],
[D("calcipotriol", "calcipotriol"), "Topical; strength not given", "DermNet"],
["Topical antibiotic / antibacterial soap", "Odour and maceration", "AAD"]])}
<p>No AN-specific doses were found in the sources read — marked "Not read" in the quality table.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children and adolescents with obesity", "AN is common (18.2% of children in one US study) — screen for pre-diabetes (DermNet)"],
["Women with irregular periods, hirsutism", "Think PCOS (DermNet)"],
["Darker skin", "AN may occur without insulin resistance (DermNet)"],
["Thin middle-aged or older adult, sudden onset", "Malignant AN until proven otherwise (DermNet)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Girl, 14, BMI high, dark neck; mother thinks it is dirt", "Explain; check BP and HbA1c/fasting glucose; lifestyle plan with family"],
["Woman, 26, dark armpits, irregular periods, acne", "PCOS work-up; glucose; see pcos-adult"],
["Man, 58, thin, weight loss, new itchy dark patches and velvety palms", "Malignant AN — urgent upper GI endoscopy and cancer work-up"],
["Patient started on prednisolone 3 months ago with new AN", "Drug-related — review the steroid with the prescriber"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Type 2 diabetes (about twice as common with AN)", "DermNet"],
["Maceration, odour", "DermNet; AAD"],
["Distress about appearance", "AAD"],
["Underlying cancer in malignant AN; average survival about 2 years", "DermNet"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review weight, glucose and blood pressure every few months during lifestyle change; the skin may take months to fade and may not clear fully (AAD). Any rapid change in pattern needs re-assessment for malignancy (DermNet).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Acanthosis nigricans of the neck", src: "images/acanthosis-nigricans-neck.jpg", mod: "Clinical photograph", ctx: "Acanthosis nigricans", loc: "Back of neck", find: "Dark, thickened, velvety skin in the neck crease", interp: "Typical insulin-resistance pattern — check glucose and weight", by: "Madhero88 (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Acanthosis-nigricans4.jpg", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dark velvety skin folds", [F.d("Abrupt, extensive, itchy, mouth/palms, thin older adult?"), F.a, F.b([["Yes", F.e("Malignant AN — endoscopy, cancer work-up")], ["No", F.s("Weight, BP, glucose/HbA1c, drugs, PCOS, thyroid")]]), F.a, F.ok("Treat cause; lifestyle; metformin if indicated; optional cosmetic topicals")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling it dirt or poor hygiene", "Shame; missed pre-diabetes", "Explain; test glucose (AAD)"],
["Treating the skin only", "Diabetes progresses", "Treat the cause (DermNet)"],
["Missing malignant AN in a thin older adult", "Late cancer diagnosis", "Ask about onset, weight loss, itch; look in the mouth and palms (DermNet)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest association of acanthosis nigricans?", "Insulin resistance — obesity and type 2 diabetes (DermNet).")}
${qa("Intern/MO", "Which cancer is most often linked to malignant AN?", "Gastric adenocarcinoma, about 60% (DermNet).")}
${qa("Specialist", "What are tripe palms and their significance?", "Thick velvety palms with exaggerated ridges; about 90% association with internal malignancy (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ida JA, Ngan V, Haroon A. Acanthosis nigricans. DermNet; last reviewed March 2025. <a href="https://dermnetnz.org/topics/acanthosis-nigricans" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-2">American Academy of Dermatology. Acanthosis nigricans: overview; diagnosis and treatment. <a href="https://www.aad.org/public/diseases/a-z/acanthosis-nigricans-treatment" target="_blank" rel="noopener">aad.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No STG section; metformin, salicylic acid on NEML"],
["DermNet + AAD", "<span class='pass'>Read directly</span>", "11 Dec 2026"],
["Merck professional", "<span class='unv'>Not read</span>", "Page not found at tried URL"],
["Topical strengths, metformin dose for AN", "<span class='unv'>Not read</span>", "No source gave them"],
["Calculator", "<span class='pass'>Tested</span>", "ancheck"]], "qc")}` }
]
});
