/* Leg amputation rehabilitation and prosthetics — adults. NEW page (batch N-23, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Leg amputation rehabilitation' (last updated Dec 2025: pre-amputation explanation and
   counselling; team decides prosthesis vs wheelchair; ambulation skills, conditioning, balance, hip/knee stretching, strengthening; energy cost of walking
   +10–40% below-knee, +60–100% above-knee; start when medically stable; older patients stand/balance in parallel bars early; flexion contracture of hip/knee
   develops rapidly — extension braces; residual limb care and early skin-breakdown signs; conditioning — skin care, physio, pain control; shrinkage;
   elastic shrinker or bandages 24 h/day; early temporary prosthesis (activity, shrinkage, prevents contracture, reduces phantom pain); snug pylon socket;
   permanent prosthesis delayed until shrinkage stops; BKA — patellar tendon-bearing socket, SACH foot, suprapatellar cuff; AKA knee-lock options,
   microprocessor joints; remove prosthesis at night; inspect limb with mirror, wash, dry; dry skin lanolin; sweating antiperspirant; inflamed skin
   remove irritant, low-potency steroid; broken skin — no prosthesis until healed; daily sock change; prosthesis not waterproof; complications: residual
   limb pain — poorly fitted socket commonest, neuroma, bone spur; phantom sensation common, falls at night; phantom pain — exercise, massage, percussion,
   vibration, ultrasound, gabapentin; skin breakdown prevention — good fit, stable weight, diet/water, glucose control in diabetes, alignment).
   Merck 'Overview of rehabilitation' (May 2026). Bhutan: no amputation rehab protocol found; prosthetic services at national referral level LB.loc.
   Common causes (diabetes, PAD, trauma) linked to existing pages. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "amputation-prosthetics",
title: "Amputation Rehabilitation and Prosthetics",
subtitle: "Prevent hip and knee flexion contractures from day one, shape the stump with a shrinker, stand early, fit a temporary limb — and check the socket first whenever the stump hurts",
age: "Adult", specs: ["rehab", "surg", "ortho", "endo"],
keywords: ["amputation", "below-knee amputation", "above-knee amputation", "BKA", "AKA", "residual limb", "stump care", "prosthesis", "artificial limb", "phantom limb pain", "phantom sensation", "stump shrinker", "flexion contracture", "neuroma", "socket fit", "diabetic amputation"],
related: ["diabeticfoot-adult", "pad-adult", "dm-adult", "trauma-adult", "fracture-adult", "wounds", "depression-adult", "neuropathy-adult", "stroke-rehab", "necfasc-fournier"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">After leg amputation the aim is safe walking with a prosthesis or independent wheelchair use. Walking costs much more energy — 10–40% more after below-knee and 60–100% more after above-knee amputation — so conditioning matters ${r(1)}.</p>
<div class="glance">
<div><h4>Day one</h4><p>Prevent hip/knee flexion contracture (extension braces, no pillow under the knee); start rehab once stable ${r(1)} ${LB.exp("PILLOW ADVICE")}.</p></div>
<div><h4>Shape</h4><p>Elastic shrinker or bandage 24 h/day to reduce oedema and shrink the limb ${r(1)}.</p></div>
<div><h4>Limb</h4><p>Early temporary prosthesis; permanent once shrinkage stops ${r(1)}.</p></div>
<div><h4>Pain</h4><p>Check socket fit first; then neuroma, spur, phantom pain ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No national amputation-rehabilitation protocol was found. Prosthetic fitting is centralised; plan referral and travel early and train family in stump care ${LB.loc()}. Diabetic foot disease is a leading preventable cause — see ${P("diabeticfoot-adult", "Diabetic foot")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Phases", html: `
${tbl(["Phase", "Focus " + r(1) + " " + r(2)], [
["Before surgery", "Explain programme, counselling, decide prosthesis vs wheelchair"],
["Early post-op", "Wound care, pain control, contracture prevention, shrinker, balance and standing in parallel bars"],
["Pre-prosthetic", "Residual limb conditioning, strengthening, endurance"],
["Temporary prosthesis", "Gait training on parallel bars → crutches/canes"],
["Permanent prosthesis", "Lightweight, matched to activity; regular review"]
])}
` },

{ id: "patho", title: "Why problems happen", html: `${F.chart("Residual limb", [F.s("Oedema then shrinkage over weeks"), F.a, F.s("Changing volume → socket fit changes daily"), F.a, F.s("Pressure + moisture → skin breakdown"), F.a, F.e("Pain, infection, unable to wear limb")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Shrinker vs bandage", "Shrinker easier; bandages control pressure better but need skill and frequent reapplication " + r(1)],
["Prosthesis vs wheelchair", "Team and patient decide — frailty, heart/lung reserve, other leg " + r(1)],
["Phantom pain drugs", "Gabapentin may help; non-drug measures reported effective " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Level (below/above knee), wound, other leg (diabetes, PAD), heart/lung fitness, cognition, home and family ${r(1)}.</li>
<li>Hip and knee range of motion — look for flexion contracture ${r(1)}.</li>
<li>Pain type: socket, neuroma (palpable tender lump), spur, phantom ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 60-year-old man with diabetes is 10 days after a below-knee amputation for a gangrenous foot; he lies with a pillow under the knee. → Remove pillow, knee extension brace, shrinker 24 h/day, parallel-bar standing, strengthening, glucose control, plan temporary prosthesis ${r(1)} ${P("dm-adult", "Diabetes")}.</p>
` },

{ id: "ddx", title: "Residual limb pain — causes", html: `
${tbl(["Cause", "Clue / action " + r(1)], [
["Poor socket fit (commonest)", "Pain on wearing; adjust socks/liner, prosthetist"],
["Neuroma", "Palpable tender lump; ultrasound therapy, injection, cryotherapy, bandaging; surgery if refractory"],
["Bone spur", "Palpable, x-ray; surgical resection"],
["Phantom limb pain", "Pain felt in the missing part; exercise, massage, percussion, vibration; gabapentin"],
["Infection, ischaemia", "Red, warm, wound breakdown " + LB.exp("NOT IN SOURCE") + " " + P("pad-adult", "PAD")]
])}
` },

{ id: "invest", title: "Tests", html: `<ul><li>X-ray for spur; glucose and HbA1c; vascular assessment of the other leg ${r(1)} ${LB.exp("VASCULAR")}.</li></ul>` },

{ id: "staging", title: "Amputee check", html: `<div class="calc" data-calc="ampcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Early ${r(1)}</h3>
<ul>
<li>Rehab as soon as medically stable; older patients stand and balance in parallel bars early.</li>
<li>Hip/knee stretching; extension braces to prevent flexion contracture; strengthen all limbs; endurance work.</li>
<li>Elastic shrinker or bandage 24 h/day.</li>
</ul>
<h3>Prosthesis ${r(1)}</h3>
<ul>
<li>Early temporary prosthesis with adjustable socket: activity, faster shrinkage, fewer contractures, less phantom pain.</li>
<li>Permanent prosthesis after shrinkage stops (a few weeks); BKA: patellar tendon-bearing socket, SACH foot, suprapatellar cuff.</li>
</ul>
<h3>Daily residual-limb care ${r(1)}</h3>
<ul>
<li>Remove prosthesis at night; inspect (mirror), wash with mild soap and warm water, dry thoroughly.</li>
<li>Dry skin: lanolin/petrolatum; sweating: unscented antiperspirant; inflamed skin: remove irritant, powder or low-potency steroid; broken skin: no prosthesis until healed.</li>
<li>Change sock daily; keep prosthesis dry.</li>
<li>Stable weight, healthy diet, glucose control.</li>
</ul>
<h3>Mind</h3><ul><li>Counselling before and after; watch for depression ${r(1)} ${P("depression-adult", "Depression")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
["Gabapentin", "Phantom limb pain " + r(1)],
["Low-potency topical steroid", "Inflamed skin (after removing irritant) " + r(1)],
["Corticosteroid/analgesic injection", "Neuroma " + r(1)],
[dr("paracetamol"), "Pain"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> protect the other foot; glucose control helps skin ${r(1)} ${P("diabeticfoot-adult", "Diabetic foot")}.</li>
<li><b>Older/frail, heart disease:</b> above-knee walking may cost too much energy — wheelchair may be better ${r(1)}.</li>
<li><b>Children (trauma):</b> growth needs frequent prosthesis changes ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Fell getting up at night", "Phantom sensation — teach to check before standing, night light, wheelchair by bed " + r(1)],
["Red blister under socket", "Stop wearing until healed; prosthetist to adjust " + r(1)],
["Knee won't straighten at 3 weeks", "Flexion contracture — intensive stretching, extension brace " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Flexion contracture, residual limb pain (socket, neuroma, spur), phantom pain, skin breakdown and infection, falls, deconditioning, depression ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Prosthetist review when fit changes (weight, swelling); skin checks; protect the other limb ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("After leg amputation", [F.s("Stable → rehab: stretch, strengthen, balance"), F.a, F.s("Shrinker 24 h; prevent flexion contracture"), F.a, F.d("Prosthesis candidate?"), F.a, F.b([["Yes", F.s("Temporary limb → gait training → permanent limb")], ["No", F.s("Wheelchair skills, transfers, home adaptation")]]), F.a, F.e("Daily stump care, lifelong review")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Pillow under the knee", "Knee flexion contracture", "Keep knee straight " + LB.exp("PILLOW NOT IN SOURCE")],
["Wearing the prosthesis over broken skin", "Ulcer, infection", "Rest until healed " + r(1)],
["Blaming phantom pain first", "Socket problem missed", "Check fit first " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Extra energy cost of walking after above-knee amputation?", "About 60–100% (10–40% after below-knee).")}
${qa("Intern/MO", "Commonest cause of residual-limb pain?", "A poorly fitting socket.")}
${qa("Registrar", "Benefits of an early temporary prosthesis?", "Activity, faster shrinkage, prevents flexion contracture, less phantom pain.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Leg amputation rehabilitation. Last updated Dec 2025. <a href="https://www.merckmanuals.com/professional/special-subjects/rehabilitation/leg-amputation-rehabilitation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Overview of rehabilitation. Last updated May 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck leg amputation rehab", "<span class='pass'>Read</span>", "Dec 2025"], ["Second guideline", "<span class='unv'>Not read</span>", "Merck only"], ["Gabapentin dose", "<span class='unv'>Not given</span>", "Use drug reference"]], "qc")}` }
]
});
})();
