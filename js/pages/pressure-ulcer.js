/* Pressure injuries (pressure ulcers, bedsores) — prevention, staging, treatment — all ages. NEW page (batch N-25, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Pressure injuries' (full review Sept 2025, last updated Feb 2026: necrosis/ulceration over bony
   prominences from unrelieved pressure plus friction, shear and moisture; risks — age >65, immobility (hospital stay, coma, SCI, sedation, weakness,
   cognitive impairment), incontinence, impaired healing (undernutrition, diabetes, PAD, venous insufficiency), impaired sensation; children with spina
   bifida, cerebral palsy, SCI; Norton scale — physical condition, mental condition, activity, mobility, incontinence, each 1–4, total <14 = high risk;
   Braden — sensory perception, moisture, activity, mobility, nutrition, friction/shear; scales plus skilled clinical assessment recommended; capillary
   pressure 12–32 mmHg, injury can develop in 3–4 h; sites sacrum, ischial tuberosities, trochanters, malleoli, heels; stages 1 (non-blanchable erythema,
   intact skin), 2 (partial thickness, blister), 3 (full thickness to fascia), 4 (muscle, tendon, bone exposed), unstageable (slough/eschar), deep tissue;
   nutrition assessment — albumin/prealbumin unreliable alone; osteomyelitis in up to 32% of non-healing ulcers; Marjolin ulcer; reservoir of resistant
   organisms; treatment — pressure reduction, wound care (dressing, debridement, cleansing), pain, infection control, nutrition, surgery for advanced;
   turn at least every 2 h with written schedule; 30° lateral tilt; minimal head-of-bed elevation (shear); lift with sheets/devices, do not drag; chair
   users reposition hourly and shift every 15 min; pillows, foam wedges, heel protectors; windows in casts; static (foam, gel, air, water) vs dynamic
   (alternating-air, low-air-loss, air-fluidised) surfaces; egg-crate mattresses no advantage; do not debride stable dry eschar just to stage;
   prevention — risk scoring, repositioning, daily skin inspection in good light, family teaching, hygiene and dryness, pat dry, zinc oxide barrier,
   anticandidal creams, minimise tape, avoid immobilisation and sedatives).
   Bhutan STG 2024 spinal injury: 'prevention of bed sores' listed (no protocol). NEML: zinc oxide/dressings not checked — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pressure-ulcer",
title: "Pressure Injuries (Bedsores) — Prevention and Care",
subtitle: "Score the risk, turn at least every 2 hours, check the skin every day, keep it clean and dry, feed well — a stage 1 red patch that does not blanch is the warning to act now",
age: "All ages", specs: ["rehab", "surg", "derm", "medicine"],
keywords: ["pressure ulcer", "pressure injury", "bedsore", "bed sore", "decubitus ulcer", "pressure sore", "Norton scale", "Braden scale", "repositioning", "turning chart", "sacral ulcer", "heel ulcer", "non-blanchable erythema", "pressure-relieving mattress", "wound care", "Marjolin ulcer"],
related: ["sci-rehab", "stroke-rehab", "spinal-injury-adult", "dementia-adult", "palliative-care", "wounds", "diabeticfoot-adult", "nutrition-adult", "older-people-health", "bonejoint-adult", "neural-tube-defects"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pressure injuries form when skin and muscle are squeezed between bone and a surface long enough to cut off blood flow — sometimes within 3–4 hours. Most are preventable ${r(1)}.</p>
<div class="glance">
<div><h4>Who</h4><p>Older, immobile, sedated, incontinent, undernourished, numb skin (SCI, stroke, diabetes) ${r(1)}.</p></div>
<div><h4>Score</h4><p>Norton &lt;14 = high risk (with clinical judgement) ${r(1)}.</p></div>
<div><h4>Prevent</h4><p>Turn ≥2-hourly (30° tilt), chair users shift every 15 min, daily skin checks, dry skin, nutrition ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Off-load, clean, dress, debride, treat infection, feed; surgery for deep ulcers ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG lists prevention of bed sores in spinal injury care but gives no protocol ${r(2)}. Families often provide most bedside care — teach turning, skin checks and positioning with pillows before discharge ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Stages", html: `
${tbl(["Stage", "Description " + r(1)], [
["Stage 1", "Intact skin, non-blanchable redness over a bony point"],
["Stage 2", "Partial-thickness loss: blister or shallow erosion; fat not visible"],
["Stage 3", "Full-thickness skin loss into fat, not through fascia"],
["Stage 4", "Muscle, tendon or bone exposed"],
["Unstageable", "Base hidden by slough or eschar"],
["Deep tissue injury", "Purple/maroon intact skin or blood blister — deeper damage " + LB.exp("DESCRIPTION")]
])}
<p>Commonest sites: sacrum, ischial tuberosities, greater trochanters, malleoli, heels ${r(1)}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("How a bedsore forms", [F.s("Pressure above capillary pressure (12–32 mmHg)"), F.a, F.s("Ischaemia — muscle more sensitive than skin"), F.a, F.s("+ shear (sliding down bed), friction, moisture"), F.a, F.e("Necrosis within 3–4 h of unrelieved pressure; deeper than it looks")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Risk scales", "Not proven better than skilled assessment, but recommended together " + r(1)],
["Mattresses", "Dynamic surfaces for stage 3–4 or hyperaemia on static; evidence low certainty; egg-crate no use " + r(1)],
["Debriding heel eschar", "Stable dry eschar should not be debrided just to stage " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Inspect all bony points daily in good light; feel for warmth, bogginess ${r(1)}.</li>
<li>Stage, size, depth, undermining, slough, smell, surrounding cellulitis ${r(1)}.</li>
<li>Nutrition by history and examination (albumin alone unreliable) ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>An 82-year-old woman with dementia, bed-bound after a stroke and incontinent of urine, has a 3 cm red area over the sacrum that does not blanch. Norton score 8. → Stage 1, high risk: 2-hourly turning with 30° tilt, foam mattress, heel protectors, barrier cream, incontinence care, nutrition review, teach family ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Moisture/incontinence dermatitis", "Diffuse, shallow, in skin folds " + LB.exp("NOT IN SOURCE")],
["Venous or arterial ulcer", "Lower leg, not over pressure point " + r(1) + " " + P("pad-adult", "PAD")],
["Diabetic foot ulcer", "Neuropathic foot " + P("diabeticfoot-adult", "Diabetic foot")],
["Necrotising infection", "Rapid spread, systemic illness " + P("necfasc-fournier", "NSTI")]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Non-healing or deep ulcer, fever: FBC, blood cultures, ESR/CRP — osteomyelitis in up to 32% ${r(1)}; MRI or bone biopsy when feasible ${r(1)}.</li>
<li>Glucose; nutrition assessment ${r(1)}.</li>
<li>Biopsy a chronic ulcer with unusual edges (Marjolin) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Norton risk score", html: `<div class="calc" data-calc="nortoncheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Pressure off ${r(1)}</h3>
<ul>
<li>Turn at least every 2 h with a written schedule; 30° side tilt; head of bed as low as possible; lift with sheet, never drag.</li>
<li>In a chair: reposition hourly; patient shifts weight every 15 min; cushion.</li>
<li>Pillows/foam between knees and ankles; float heels; windows in casts over pressure points.</li>
<li>Support surface: foam/gel/air overlay for prevention and stage 1; alternating-air or low-air-loss for stage 3–4.</li>
</ul>
<h3>Wound ${r(1)}</h3>
<ul><li>Clean, dress (keep moist, protect from faeces/urine), debride dead tissue (except stable dry heel eschar), analgesia; antibiotics only for infection/cellulitis/osteomyelitis ${P("wounds", "Wounds")}.</li><li>Surgery (flap) for advanced or extensive ulcers.</li></ul>
<h3>Skin and body ${r(1)}</h3>
<ul><li>Clean and pat dry; zinc oxide barrier; treat candida; minimise tape; manage incontinence promptly.</li><li>Nutrition: correct undernutrition, protein supplements ${P("nutrition-adult", "Nutrition")}.</li><li>Mobilise early; minimise sedatives.</li></ul>
` },

{ id: "drugs", title: "Products and medicines", html: `
${tbl(["Item", "Use"], [
["Zinc oxide barrier cream", "Protect skin from moisture " + r(1)],
["Anticandidal cream", "Candida in moist folds " + r(1)],
["Analgesics", "Before dressing changes " + r(1)],
["Antibiotics", "Only for cellulitis, bacteraemia, osteomyelitis " + r(1)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children:</b> spina bifida, cerebral palsy, SCI ${r(1)} ${P("neural-tube-defects", "NTD")}.</li>
<li><b>Neonates and older adults:</b> fragile skin ${r(1)}.</li>
<li><b>Palliative care:</b> comfort-focused turning and dressings ${P("palliative-care", "Palliative care")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Only one carer at home at night", "Pillow-supported 30° positions, pressure-relieving mattress, check heels morning and evening " + LB.loc()],
["Stage 4 sacral ulcer, fever", "Osteomyelitis/sepsis work-up, surgical review " + r(1)],
["Ulcer not healing for months", "Osteomyelitis, nutrition, pressure still present? Biopsy for Marjolin " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Cellulitis, osteomyelitis, bacteraemia/sepsis, sinus tracts, resistant-organism colonisation, squamous cell carcinoma (Marjolin ulcer), pain, prolonged stay ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Daily skin inspection; reassess risk score on admission and when condition changes; measure ulcers weekly ${r(1)} ${LB.exp("INTERVALS")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Every admitted or bed-bound patient", [F.s("Risk score (Norton/Braden) + clinical judgement"), F.a, F.d("High risk?"), F.a, F.b([["Yes", F.s("2-hourly turns, surface, skin care, nutrition")], ["No", F.s("Daily skin check; reassess if condition changes")]]), F.a, F.d("Ulcer present?"), F.a, F.e("Stage → off-load, wound care, infection check, surgery if deep")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Relying on a special mattress alone", "Still need turning", "Turn even on low-pressure mattresses " + r(1)],
["Head of bed raised high all day", "Shear on sacrum", "Keep as low as possible " + r(1)],
["Rubbing reddened skin", "Further damage", "Pat dry, off-load " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "How often should a bed-bound patient be turned?", "At least every 2 hours.")}
${qa("Intern/MO", "Norton score indicating high risk?", "Below 14.")}
${qa("Registrar", "Stage of ulcer with exposed bone?", "Stage 4.")}
${qa("Specialist", "Why does a non-healing pressure ulcer need investigation?", "Osteomyelitis (up to 32%) or Marjolin squamous cell carcinoma.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Pressure injuries. Last updated Feb 2026. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/pressure-injury/pressure-injuries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, spinal injury (prevention of bed sores).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck pressure injuries", "<span class='pass'>Read</span>", "Feb 2026"], ["Second guideline (NICE CG179/EPUAP)", "<span class='unv'>Not read</span>", "Merck only"], ["Deep tissue injury description", "<span class='unv'>Not in extract</span>", "Marked"]], "qc")}` }
]
});
})();
