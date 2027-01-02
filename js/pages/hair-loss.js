/* Hair loss (alopecia) — adults and children. NEW page (batch N-21, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional, 'Alopecia' (full review and last updated Sept 2026: growth cycle anagen 2–6 y, catagen
   3 wk, telogen 2–3 mo; 50–100 scalp hairs shed daily; anagen effluvium, telogen effluvium; scarring vs nonscarring, focal vs diffuse; androgenetic
   alopecia commonest (>70% men and 57% women over 80); medications incl. chemotherapy, infection (tinea capitis, kerion), systemic (fever, endocrine),
   alopecia areata, trauma (trichotillomania, traction, burns, radiation, pressure); history incl. hair practices, drugs, stressors, thyroid symptoms,
   virilisation, diet, family history; examine distribution, scarring, part width, hair shafts, whole skin, thyroid; red flags virilisation in women,
   systemic illness/poisoning; male pattern = temples/vertex; female = widened central part; anagen effluvium 2–4 wk after chemo/radiation; telogen
   effluvium 3–4 months after stressor; testing guided by suspicion — women with virilisation: testosterone, DHEAS; women with suspected AGA: iron,
   ferritin, vitamin D, thyroid as indicated; pull test ~40 hairs, >4–6 per pull positive (telogen effluvium, also others); treatment AGA: topical
   minoxidil (2% BD or 5% foam OD women; 5% BD men), regrowth ≥6 months, indefinite; low-dose oral minoxidil 0.625–5 mg/day; finasteride 1 mg/day men
   (sexual adverse effects, lowers PSA, teratogenic); spironolactone/contraceptives for female pattern; laser, PRP, transplant; treat underlying cause).
   'Alopecia areata' (last updated Sept 2026: sudden patchy nonscarring loss, exclamation-mark hairs, nail pitting; autoimmune, with vitiligo/thyroiditis;
   ddx tinea capitis, trichotillomania, traction, lupus, secondary syphilis — KOH, culture, syphilis serology, biopsy; intralesional triamcinolone
   acetonide 2.5–5 mg/mL, 0.1–3 mL every 4–8 weeks (adults, treatment of choice); clobetasol 0.05% BD ~4 weeks; anthralin; minoxidil; topical
   immunotherapy; JAK inhibitors; methotrexate 15–25 mg weekly refractory; hairpieces).
   Bhutan STG 2024 superficial fungal infections: tinea capitis = patchy hair loss with scaling; KOH mount (grep, read). NEML 2025: griseofulvin 250 mg,
   clobetasol 0.05% (RRH), betamethasone (RRH), triamcinolone 40 mg/mL (DH) listed; finasteride 5 mg (DH, for prostate) listed; minoxidil and finasteride 1 mg not found. Child griseofulvin dose: see
   fungal-skin page / drug card. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hair-loss",
title: "Hair Loss (Alopecia)",
subtitle: "Patchy or diffuse? Scarred or not? Pattern baldness, shedding after illness or childbirth, alopecia areata and scalp ringworm cover most cases — check thyroid, iron and drugs",
age: "All ages", specs: ["derm", "endo"],
keywords: ["hair loss", "alopecia", "baldness", "male pattern baldness", "female pattern hair loss", "androgenetic alopecia", "telogen effluvium", "hair shedding after delivery", "alopecia areata", "patchy hair loss", "tinea capitis", "kerion", "traction alopecia", "trichotillomania", "minoxidil", "finasteride", "exclamation mark hairs", "scarring alopecia"],
related: ["fungal-skin", "thyroid-adult", "anaemia-adult", "pcos-adult", "vitiligo", "sle-adult", "chemo-symptoms", "sti-adult", "nutrition-adult", "anxiety-adult", "menopause-adult", "eczema"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Hair loss upsets patients and is sometimes a sign of systemic disease. Decide whether it is <b>focal or diffuse</b> and <b>scarring or non-scarring</b>; the history (timing after stress, drugs, family) usually gives the answer ${r(1)}.</p>
<div class="glance">
<div><h4>Diffuse</h4><p>Pattern hair loss; telogen effluvium 3–4 months after illness, delivery, surgery or stress; drugs; thyroid; iron ${r(1)}.</p></div>
<div><h4>Patchy</h4><p>Alopecia areata (smooth, exclamation-mark hairs); tinea capitis (scaly, children); traction; trichotillomania ${r(1)} ${r(2)} ${r(3)}.</p></div>
<div><h4>Red flags</h4><p>Virilisation in women; systemic illness or possible poisoning; scarring ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Cause first; minoxidil for pattern loss; steroid for areata; oral antifungal for tinea capitis ${r(1)} ${r(2)} ${r(3)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists patchy hair loss with scaling as tinea capitis; confirm with KOH mount ${r(3)}. Griseofulvin is on the NEML 2025; clobetasol and betamethasone are supplied to referral hospitals; minoxidil and the 1 mg finasteride hair tablet are not listed; finasteride 5 mg is listed down to district hospitals, for an enlarged prostate ${r(4)}. Tight hair styles (traction) and post-partum shedding are common complaints ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Causes " + r(1)], [
["Androgenetic (pattern)", "Commonest; men: temples and crown; women: widening central part"],
["Telogen effluvium (diffuse shedding)", "3–4 months after fever, childbirth, surgery, crash diet, severe stress, new drug"],
["Anagen effluvium", "2–4 weeks after chemotherapy/radiation; toxins"],
["Alopecia areata", "Autoimmune patches; may become totalis/universalis " + r(2)],
["Infection", "Tinea capitis, kerion; secondary syphilis (moth-eaten) " + r(2) + " " + r(3)],
["Trauma", "Traction (tight braids), trichotillomania, burns, pressure"],
["Systemic / endocrine", "Thyroid disease, iron deficiency, hyperandrogenism, lupus"],
["Scarring", "Discoid lupus, lichen planopilaris, frontal fibrosing alopecia — permanent"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Hair cycle", [F.s("Anagen (growing) 2–6 years"), F.a, F.s("Catagen (transition) 3 weeks"), F.a, F.s("Telogen (resting) 2–3 months → shed (50–100/day)"), F.a, F.e("Stress shifts many hairs into telogen → shedding months later; chemo stops anagen → rapid loss")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Oral vs topical minoxidil", "Similar efficacy; oral low-dose (0.625–5 mg) increasingly used; watch fluid retention, tachycardia " + r(1)],
["Finasteride", "Men only (teratogenic); sexual side effects may persist " + r(1)],
["Alopecia areata — treat or wait?", "Patches may regrow; intralesional steroid if treating adults " + r(2)],
["Routine blood tests", "Pattern loss in men needs none; women: iron/ferritin, thyroid ± vitamin D as indicated " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>History: onset, shedding vs thinning, patchy vs diffuse, itch/scale, hair care (braids, heat), drugs, illness/delivery 3–4 months ago, diet, thyroid symptoms, menstrual/virilisation, family history ${r(1)}.</li>
<li>Examination: pattern, scarring, scale, broken hairs, part width, pull test, nails (pitting in areata), whole skin, thyroid ${r(1)} ${r(2)}.</li>
<li>Pull test: ~40 hairs gently pulled in 3 areas; 2 hairs or fewer per pull is normal ${r(1)} ${r(5)}; 3 or more is above normal, so repeat in other places; &gt;4–6 hairs per pull = active shedding ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 29-year-old woman delivered 4 months ago and now finds handfuls of hair on her pillow; the scalp is normal and the pull test is positive. → Telogen effluvium: reassure that it regrows over months; check haemoglobin/ferritin and thyroid if symptoms ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Finding", "Think of"], [
["Smooth round patch, exclamation-mark hairs, nail pits", "Alopecia areata " + r(2)],
["Scaly patch, broken hairs, child, boggy swelling", "Tinea capitis / kerion " + r(3) + " " + P("fungal-skin", "Fungal skin")],
["Irregular patch, hairs of different lengths", "Trichotillomania " + r(2) + " " + P("anxiety-adult", "Anxiety")],
["Hair loss at hairline with tight braids", "Traction alopecia " + r(1)],
["Scarred shiny patch, red/dark plaques", "Discoid lupus " + P("sle-adult", "SLE")],
["Moth-eaten patches + rash", "Secondary syphilis " + r(2) + " " + P("sti-adult", "STI")],
["Hair loss + acne + hirsutism + irregular periods", "Hyperandrogenism / PCOS " + r(1) + " " + P("pcos-adult", "PCOS")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>Male pattern loss: usually no tests; ask about anabolic steroids in young men without family history ${r(1)}.</li>
<li>Women with pattern loss/shedding: Hb, ferritin, TSH ± vitamin D as indicated ${r(1)}.</li>
<li>Virilisation: testosterone, DHEAS ${r(1)}.</li>
<li>Patchy scaly loss: KOH mount/fungal culture ${r(2)} ${r(3)}; syphilis serology if suspicious ${r(2)}.</li>
<li>Scarring or unclear: scalp biopsy (dermatology) ${r(1)} ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "Hair loss sorter", html: `<div class="calc" data-calc="hairlosscheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Pattern hair loss ${r(1)}</h3>
<ul>
<li>Topical minoxidil: women 2% solution twice daily or 5% foam once daily; men 5% twice daily. Regrowth takes ≥6 months; loss resumes if stopped. Initial shedding, scalp irritation, facial hair.</li>
<li>Men: finasteride 1 mg daily (results in 6–8 months; sexual side effects; lowers PSA). Never in women who could be pregnant.</li>
<li>Women: spironolactone or hormonal contraceptives may help (specialist).</li>
<li>Others: low-level laser, platelet-rich plasma, hair transplant.</li>
</ul>
<h3>Telogen / anagen effluvium ${r(1)}</h3><ul><li>Remove/treat trigger (iron, thyroid, drug); reassure — regrowth over months.</li></ul>
<h3>Alopecia areata ${r(2)}</h3>
<ul>
<li>Small patches in adults: intralesional triamcinolone acetonide 2.5–5 mg/mL, 0.1–3 mL every 4–8 weeks (dilute the NEML 40 mg/mL vial) ${LB.exp("DILUTION STEP")}.</li>
<li>Potent topical steroid: clobetasol 0.05% twice daily for ~4 weeks (children, needle-averse).</li>
<li>Extensive/refractory: dermatology — minoxidil, anthralin, immunotherapy, JAK inhibitors, methotrexate; wigs and camouflage.</li>
<li>Check thyroid if features ${r(2)}.</li>
</ul>
<h3>Tinea capitis ${r(3)}</h3><ul><li>Needs oral antifungal (griseofulvin) — topical alone does not cure; see ${P("fungal-skin", "Fungal skin infections")} ${LB.exp("ORAL NEED STATED IN FUNGAL PAGE, NOT IN STG TEXT READ")}.</li></ul>
<h3>Traction / trichotillomania</h3><ul><li>Loosen hairstyles early (before scarring); behavioural therapy for hair pulling ${r(1)} ${LB.exp("THERAPY DETAIL")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025 " + r(4)], [
["Minoxidil (topical/oral)", "Pattern loss; adjunct in areata " + r(1), "Not found"],
["Finasteride 1 mg", "Male pattern loss " + r(1), "1 mg not listed. 5 mg is listed (DH), for enlarged prostate"],
["Triamcinolone acetonide", "Intralesional, alopecia areata " + r(2), "40 mg/mL listed (DH)"],
["Clobetasol 0.05%", "Topical, alopecia areata " + r(2), "Listed (RRH)"],
["Griseofulvin", "Tinea capitis " + r(3), "250 mg listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> patchy scaly loss = tinea capitis until proven otherwise; alopecia areata and trichotillomania also occur ${r(2)} ${r(3)}.</li>
<li><b>After childbirth:</b> telogen effluvium 3–4 months post-partum ${r(1)}.</li>
<li><b>Pregnancy:</b> avoid finasteride (teratogenic) and oral minoxidil ${r(1)} ${LB.exp("ORAL MINOXIDIL IN PREGNANCY NOT IN SOURCE")}.</li>
<li><b>Chemotherapy:</b> anagen effluvium 2–4 weeks after; usually regrows ${r(1)} ${P("chemo-symptoms", "Chemotherapy symptoms")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Woman with hair loss, deep voice, clitoromegaly", "Red flag: virilisation — testosterone, DHEAS, urgent endocrine referral (androgen-secreting tumour) " + r(1)],
["Sudden diffuse hair loss + abdominal pain, neuropathy", "Possible poisoning (e.g. thallium/arsenic) — red flag " + r(1) + " " + LB.exp("SPECIFIC TOXINS NOT NAMED IN SOURCE")],
["Teenage girl with irregular patches, hairs of varying length", "Trichotillomania — gentle mental-health assessment " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Psychological distress, permanent loss in scarring alopecia and late traction alopecia; finasteride sexual adverse effects; oral minoxidil fluid retention/tachycardia; kerion scarring if untreated ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Minoxidil/finasteride: assess at 6 months; continue indefinitely if helpful ${r(1)}.</li><li>Alopecia areata: review every 4–8 weeks during injections ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hair loss", [F.d("Scarring?"), F.a, F.b([["Yes", F.s("Dermatology + biopsy (lupus, lichen planopilaris)")], ["No", F.d("Patchy or diffuse?")]]), F.a, F.b([["Patchy", F.s("Areata / tinea (KOH) / traction / pulling")], ["Diffuse", F.s("Pattern vs telogen effluvium (trigger 3–4 mo ago?) vs drugs, thyroid, iron")]]), F.a, F.e("Treat cause; minoxidil for pattern loss; steroid for areata; oral antifungal for tinea")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Topical antifungal only for tinea capitis", "Does not reach the hair root", "Oral antifungal " + P("fungal-skin", "Fungal skin")],
["Finasteride for a young woman", "Teratogenic", "Men only " + r(1)],
["Missing virilisation", "Androgen-secreting tumour", "Examine; testosterone/DHEAS " + r(1)],
["Stopping minoxidil at 2 months", "Too early to judge", "Wait ≥6 months " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Hair shedding 3 months after typhoid fever — diagnosis?", "Telogen effluvium.")}
${qa("Intern/MO", "Characteristic hairs at the edge of alopecia areata patches?", "Short broken 'exclamation-mark' hairs.")}
${qa("Registrar", "Positive pull test?", "More than 4–6 hairs per pull of ~40 hairs. Normal is 2 or fewer, so 3 or more is already above normal: repeat in other places.")}
${qa("Specialist", "First-line treatment of limited alopecia areata in adults?", "Intralesional triamcinolone acetonide (2.5–5 mg/mL every 4–8 weeks).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Alopecia. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hair-disorders/alopecia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Alopecia areata. Last updated Sept 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/hair-disorders/alopecia-areata" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, superficial fungal infections (tinea capitis).</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">McDonald KA, et al. Hair pull test: evidence-based update and revision of guidelines. J Am Acad Dermatol 2017;76:472–7. <a href="https://doi.org/10.1016/j.jaad.2016.10.002" target="_blank" rel="noopener">doi</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck alopecia + areata", "<span class='pass'>Read</span>", "Sept 2026"], ["Bhutan STG tinea", "<span class='pass'>Read</span>", "Patchy loss with scale"], ["Minoxidil/finasteride doses", "<span class='unv'>Single source</span>", "Merck only; minoxidil and finasteride 1 mg not on NEML"], ["Griseofulvin child dose", "<span class='unv'>Not on this page</span>", "Use drug card / fungal page"]], "qc")}` }
]
});
})();
