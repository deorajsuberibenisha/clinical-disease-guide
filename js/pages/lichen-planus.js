/* Lichen planus (cutaneous, oral, genital, scalp — lichen planopilaris, nail) and lichenoid drug eruption — adults. NEW page (batch N-34, 5 Dec 2026,
   session f75a768b).
   Sources read directly 5 Dec 2026: Merck Manual Professional — Lichen planus (Nov 2025, updated Feb 2026: chronic T-cell-mediated disease of skin,
   mucosa, scalp, nails; oral LP most common subtype; more in women, rises after 40; drugs — beta-blockers, NSAIDs, ACE inhibitors, sulfonylureas,
   gold, antimalarials, penicillamine, thiazides; associations — hepatitis B, HBV vaccine, hepatitis C, PBC; pruritic violaceous polygonal flat-topped
   papules 2–4 mm, sheen; more brown on dark skin; flexor wrists, legs, trunk, glans, oral/vaginal mucosa; face rare; Koebner; hypertrophic,
   atrophic, vesiculobullous, hyperpigmented; lichen planopilaris scarring alopecia; Wickham striae; erosive oral LP may rarely become cancerous;
   vulval LP in up to ~60% of women with oral LP; nails up to 10% — ridging, thinning, pterygium; DDx papulosquamous disease, cutaneous lupus,
   secondary syphilis; oral — leukoplakia, candidiasis, carcinoma, aphthae, pemphigus, MMP, erythema multiforme; biopsy ± DIF; test liver incl. HBV/
   HCV; asymptomatic needs no treatment; stop trigger drugs (weeks–months to resolve); topical steroids first-line — high potency for thick limb
   lesions, low potency face/groin/axillae; intralesional triamcinolone 5–10 mg/mL every 4 weeks; prednisone 20 mg/day 2–6 weeks then taper for
   severe — rebound, no long-term use; acitretin; NB-UVB; methotrexate, ciclosporin, MMF, hydroxychloroquine, azathioprine; JAK inhibitors under
   study; oral LP — viscous lidocaine ≤ 200 mg (adult) 4 times daily, tacrolimus 0.1% ointment, topical/intralesional/systemic steroids;
   hydroxychloroquine, MMF, ciclosporin rinses for erosive). Bhutan STG mentions lichen planus only in passing (grep 5 Dec 2026). */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "lichen-planus",
title: "Lichen Planus",
subtitle: "Itchy, flat-topped, violet papules on the wrists and shins with white lace in the mouth — treat with potent topical steroid, check for trigger drugs and hepatitis C, and biopsy any non-healing oral erosion",
age: "Adult", specs: ["derm", "medicine", "ent"],
keywords: ["lichen planus", "oral lichen planus", "erosive lichen planus", "Wickham striae", "lichenoid drug eruption", "violaceous papules", "flat-topped papules", "Koebner phenomenon", "hypertrophic lichen planus", "lichen planopilaris", "nail lichen planus", "pterygium nail", "vulval lichen planus", "hepatitis C skin", "itchy purple rash"],
related: ["psoriasis", "eczema", "oral-lesions", "hepatitis-adult", "rash-approach", "pr-papular-fde", "hair-loss", "bullous-skin", "sti-adult", "fungal-skin", "sle-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Look</h4><p>Itchy, shiny, flat-topped, polygonal violet (brown on dark skin) papules on wrists, shins, trunk, glans; Koebner lines ${r(1)}.</p></div>
<div><h4>Mouth</h4><p>Lacy white streaks (Wickham striae) on the inner cheeks; erosive painful ulcers in some ${r(1)}.</p></div>
<div><h4>Check</h4><p>Drug history (beta-blockers, NSAIDs, ACE inhibitors, thiazides, antimalarials); hepatitis B/C and liver tests; biopsy if unsure ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Potent topical steroid; intralesional triamcinolone for thick plaques; short oral prednisolone for severe; stop trigger drugs ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no lichen planus section (it appears only as a differential) ${LB.loc()}. Doma (betel) chewers with white or red oral patches need biopsy to exclude oral cancer — do not label them lichen planus without histology ${P("oral-lesions", "Oral lesions")}. Use NEML topical steroids by potency ${LB.exp("NEML TOPICAL STEROID LIST")}.</p>`)}
` },

{ id: "overview", title: "Forms", html: `
${tbl(["Form", "Features"], [
["Classic cutaneous", "Violaceous flat papules, flexor wrists, legs, trunk " + r(1)],
["Hypertrophic", "Thick warty plaques on shins " + r(1)],
["Oral", "Commonest subtype; reticular (white lace) or erosive " + r(1)],
["Genital", "Glans penis; vulva/vagina — in up to ~60% of women with oral LP " + r(1)],
["Lichen planopilaris", "Scalp — patchy scarring alopecia " + r(1) + " " + P("hair-loss", "Hair loss")],
["Nail", "Up to 10%: ridging, thinning, pterygium, nail loss " + r(1)],
["Lichenoid drug eruption", "Like LP or more eczematous; slow to clear after stopping the drug " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>T-cell-mediated autoimmune attack on basal keratinocytes in predisposed people; triggered by drugs and associated with hepatitis C (and B), hepatitis B vaccine and primary biliary cholangitis ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Biopsy", "Merck: typically biopsy to confirm (DIF for oral); classic skin LP often diagnosed clinically " + r(1)],
["Newer systemic agents", "JAK/TYK2 inhibitors, apremilast, biologics — limited evidence, under evaluation " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Intense itch but few excoriations; lesions 2–4 mm, angular, shiny in side-light, symmetrical; face rarely ${r(1)}.</li>
<li>New lesions in scratches (Koebner phenomenon); healed lesions leave brown pigmentation, especially in dark skin ${r(1)}.</li>
<li>Oral: often painless white lace; erosive form painful, chronic, relapsing ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 45-year-old man has 2 months of very itchy purple bumps on both wrists and shins; white lacy lines on his buccal mucosa. He started a thiazide 4 months ago. → Check HCV/HBV and LFT, consider drug change, potent topical steroid ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Psoriasis", "Silvery scale, extensor surfaces " + P("psoriasis", "Psoriasis")],
["Secondary syphilis", "Palms/soles, systemic symptoms — serology " + r(1) + " " + P("sti-adult", "STI")],
["Cutaneous lupus", "Photosensitive, scarring " + r(1)],
["Oral: candidiasis", "Wipes off " + r(1)],
["Oral: leukoplakia / carcinoma", "Fixed patch/ulcer in tobacco or doma user — biopsy " + r(1) + " " + P("oral-lesions", "Oral cancer")],
["Oral: pemphigus / pemphigoid", "Blisters, Nikolsky " + P("bullous-skin", "Bullous disease")],
["Lichen simplex / eczema", "Lichenified, excoriated " + P("eczema", "Eczema")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Clinical diagnosis; skin or mucosal biopsy ± direct immunofluorescence when uncertain or oral ${r(1)}.</li>
<li>Liver tests, hepatitis B and C serology ${r(1)}.</li>
<li>Biopsy any persistent erosion or indurated oral lesion (rare malignant change) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Treatment step helper", html: `<div class="calc" data-calc="lpstep"></div>` },

{ id: "manage", title: "Management", html: `
<ol>
<li>No treatment needed if asymptomatic; stop suspected trigger drugs (clearing takes weeks–months) ${r(1)}.</li>
<li><b>Localised skin:</b> high-potency topical steroid (clobetasol, betamethasone) for limbs; low-potency for face, groin, axillae; limit courses to avoid atrophy ${r(1)}.</li>
<li><b>Thick plaques, scalp, resistant lesions:</b> intralesional triamcinolone 5–10 mg/mL every 4 weeks ${r(1)}.</li>
<li><b>Generalised/severe:</b> ${dr("prednisolone")} ~20 mg/day for 2–6 weeks then taper (rebound possible; no long-term use); acitretin; narrowband UVB; others — ${dr("methotrexate")}, ciclosporin, mycophenolate, ${dr("hydroxychloroquine")}, ${dr("azathioprine")} ${r(1)}.</li>
<li><b>Oral:</b> topical steroid in adhesive base, tacrolimus 0.1% ointment; ${dr("lignocaine_gel")} / viscous lidocaine for painful erosions (adult maximum 200 mg per dose, 4 times daily); erosive — hydroxychloroquine, mycophenolate, ciclosporin rinses ${r(1)}.</li>
<li>Itch: antihistamine such as ${dr("cetirizine")} ${LB.exp("ANTIHISTAMINE BENEFIT IN LP")}.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Note"], [
["Clobetasol / betamethasone (topical)", "First-line for limb lesions " + r(1)],
["Triamcinolone (intralesional)", "5–10 mg/mL every 4 weeks " + r(1)],
[dr("prednisolone"), "20 mg/day 2–6 weeks, taper " + r(1)],
[dr("hydroxychloroquine"), "Erosive oral or resistant LP " + r(1)],
[dr("lignocaine_gel"), "Oral pain; do not exceed 200 mg/dose (adult) " + r(1)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Women with oral LP:</b> ask about vulval soreness — examine ${r(1)}.</li>
<li><b>Children:</b> uncommon — consider other diagnoses ${r(1)}.</li>
<li><b>Hepatitis C:</b> screen and treat ${r(1)} ${P("hepatitis-adult", "Hepatitis")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Non-healing erosive patch on tongue edge", "Biopsy to exclude carcinoma " + r(1)],
["Rash returns after prednisolone stopped", "Rebound — use topical/steroid-sparing therapy, not long-term steroid " + r(1)],
["Patch of scalp hair loss with scarring", "Lichen planopilaris — dermatology early " + r(1)]
])}
` },

{ id: "complications", title: "Complications and prognosis", html: `<p>Post-inflammatory pigmentation, scarring alopecia, nail loss, vulval/vaginal scarring, rare malignant change in long-standing erosive oral LP. Chronic exacerbations and remissions are common ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review response at 4–6 weeks; long-term oral review for erosive disease ${LB.exp("ORAL LP SURVEILLANCE INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Itchy violaceous papules ± oral lace", [F.s("Drug history · HBV/HCV · biopsy if unsure"), F.a, F.b([["Localised", F.s("Potent topical / intralesional steroid")], ["Generalised", F.s("Short prednisolone, NB-UVB, acitretin, steroid-sparing")], ["Oral erosive", F.s("Topical steroid/tacrolimus; biopsy if persistent")]]), F.a, F.e("Review 4–6 weeks")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term oral steroids", "Toxicity, rebound", "Short courses only " + r(1)],
["Not testing for hepatitis C", "Missed liver disease", "HBV/HCV serology " + r(1)],
["Calling every white patch LP", "Missed cancer", "Biopsy persistent lesions " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "The 'P's of lichen planus lesions?", "Pruritic, purple, polygonal, planar (flat-topped) papules.")}
${qa("Intern/MO", "Oral sign?", "Wickham striae — lacy white streaks on the buccal mucosa.")}
${qa("Registrar", "Infection to screen for?", "Hepatitis C (and B).")}
${qa("Specialist", "Scalp variant?", "Lichen planopilaris — scarring alopecia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Lichen planus. Nov 2025 (updated Feb 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/lichen-planus" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck LP", "<span class='pass'>Read</span>", "2026"], ["Bhutan STG", "<span class='unv'>No section</span>", "NEML steroid list marked"]], "qc")}` }
]
});
})();
