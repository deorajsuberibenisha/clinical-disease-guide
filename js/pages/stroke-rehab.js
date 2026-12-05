/* Rehabilitation after stroke — adults. NEW page (batch N-23, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Stroke rehabilitation' (last updated Dec 2025: aims ROM, strength, bowel/bladder, function,
   cognition; begin as soon as medically stable; pressure-injury prevention even before; sit up when fully conscious and deficits not progressing,
   usually ≤48 h; flaccid limbs passive ROM 3–4×/day; transfers; pillows/sling to prevent shoulder subluxation; posterior foot splint at 90° against
   equinus/footdrop; resistive exercise controversial (spasticity); coordination within ~1 week; strengthen unaffected quadriceps; safe gait rather than
   normal gait; CIMT, robotics, partial weight-supported treadmill, vibration; standing from sitting, parallel bars; feet >15 cm apart; stairs 'good leads
   up, bad leads down'; falls commonest accident → hip fracture; orthostatic hypotension — stockings, tilt table; shoes heels ≤2 cm; spasticity: ROM
   several times daily, splints at night, heat/cold, baclofen, tizanidine, botulinum toxin, phenol; benzodiazepines not for spasticity long term;
   hemianopia scanning, approach from unaffected side, red line when reading; OT home safety, grab bars, one-handed ADLs, medication organisers).
   Merck 'Overview of rehabilitation' (May 2026: referral with diagnosis, goals, precautions; settings and intensity).
   NICE NG236 Stroke rehabilitation in adults (18 Oct 2023, recommendations read): ≥3 h/day on ≥5 days/week multidisciplinary therapy; if unable/unwilling,
   still therapy ≥5 days/week; specialist team follow-up within 72 h after transfer home; communication screen within 72 h; hearing screen within 6 weeks;
   CIMT if ≥20° wrist and ≥10° finger extension; mirror therapy as adjunct; dysphagia information; shoulder pain section exists.
   Bhutan STG 2024: physiotherapy is mentioned in several chapters (grep); no stroke rehabilitation protocol found. NEML: baclofen not checked → plain text. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "stroke-rehab",
title: "Rehabilitation After Stroke",
subtitle: "Start as soon as the patient is stable: position the weak arm and foot, sit up within about 48 hours, practise transfers and daily tasks, prevent falls and contractures — aim for 3 hours of therapy a day, 5 days a week",
age: "Adult", specs: ["rehab", "neuro", "medicine"],
keywords: ["stroke rehabilitation", "hemiplegia rehabilitation", "post-stroke physiotherapy", "occupational therapy stroke", "spasticity", "shoulder subluxation", "foot drop", "constraint-induced movement therapy", "CIMT", "mirror therapy", "hemianopia", "aphasia therapy", "dysphagia after stroke", "falls after stroke", "activities of daily living", "Barthel"],
related: ["stroke-adult", "sah-adult", "depression-adult", "osteoporosis-adult", "hipfx-adult", "vte-adult", "palliative-care", "dementia-adult", "neuropathy-adult", "sci-rehab"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Rehabilitation preserves movement, strength, continence, cognition and independence after stroke. It should start as soon as the patient is medically stable; pressure-injury prevention starts even earlier ${r(1)}.</p>
<div class="glance">
<div><h4>Day 1–2</h4><p>Position weak arm on pillows, foot splint at 90°, passive range of motion 3–4×/day; sit up when awake and stable (usually ≤48 h) ${r(1)}.</p></div>
<div><h4>Intensity</h4><p>At least 3 h/day, 5 days/week if tolerated (NICE) ${r(2)}.</p></div>
<div><h4>Goals</h4><p>Safe transfers, safe (not perfect) gait, self-care, communication, swallowing ${r(1)} ${r(2)}.</p></div>
<div><h4>Prevent</h4><p>Falls, shoulder subluxation, contractures, pressure injuries, depression ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Physiotherapy units are at district and referral hospitals; much rehabilitation happens at home with family as carers — teach them positioning, range-of-motion exercises and safe transfers before discharge ${LB.loc()}. NICE's 3 hours a day is rarely available; give therapy at least 5 days a week where possible ${r(2)} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Problems to address", html: `
${tbl(["Problem", "Approach"], [
["Hemiplegia", "Positioning, passive → active-assisted → active exercise; coordination training; strengthen the good leg " + r(1)],
["Gait", "Stand from sitting, parallel bars, cane/walker; safe gait is the goal " + r(1)],
["Spasticity", "Daily stretching, splints, heat/cold; baclofen, tizanidine, botulinum toxin " + r(1)],
["Hemianopia", "Teach head-turning to the blind side; approach from the good side " + r(1)],
["Aphasia, swallowing", "Screen communication within 72 h; speech and language therapy; dysphagia information " + r(2)],
["ADLs, cognition", "OT: one-handed techniques, home adaptations, medication organisers " + r(1)],
["Mood", "Watch for depression " + r(2) + " " + P("depression-adult", "Depression")]
])}
` },

{ id: "patho", title: "How recovery happens", html: `${F.chart("Recovery", [F.s("Brain injury → weakness, flaccid then often spastic"), F.a, F.s("Neuroplasticity: repetition of task-specific movement"), F.a, F.s("Most rapid gains in first weeks–months"), F.a, F.e("Secondary disability (contracture, deconditioning) prevented by early rehab")])} <p>${r(1)} ${LB.exp("RECOVERY TIMELINE NOT IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Resistive exercise of the hemiplegic limb", "Controversial (may increase spasticity) " + r(1)],
["Correcting gait", "Merck: do not try if the patient walks safely — risks spasticity and falls " + r(1)],
["Intensity", "NICE ≥3 h/day, ≥5 days/week " + r(2) + "; resource-limited settings " + LB.loc()],
["Benzodiazepines", "For anxiety early; not for long-term spasticity " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Function: bed mobility, sitting balance, transfers, standing, walking, stairs, self-care ${r(1)}.</li>
<li>Arm/hand: wrist and finger extension (CIMT if ≥20° wrist, ≥10° finger extension) ${r(2)}.</li>
<li>Communication within 72 h; hearing within 6 weeks; swallowing ${r(2)}.</li>
<li>Vision (hemianopia), cognition, mood, continence, skin, home situation and carers ${r(1)} ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 64-year-old woman, day 3 after a left MCA infarct, has a flaccid right arm, weak right leg and word-finding difficulty. → Pillows under the right arm, foot splint, passive ROM 3–4×/day, sitting out, swallow and communication screens, OT/physio daily, teach her son transfers ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "When progress stalls — check", html: `
${tbl(["Problem", "Clue"], [
["Shoulder pain/subluxation", "Painful flaccid arm — support, sling " + r(1)],
["Depression", "Low motivation, tearfulness " + P("depression-adult", "Depression")],
["Recurrent stroke", "New deficit " + P("stroke-adult", "Stroke")],
["Infection (UTI, pneumonia)", "Fever, confusion"],
["Hip fracture after fall", "Fell on hemiplegic side " + r(1) + " " + P("hipfx-adult", "Hip fracture")]
])}
` },

{ id: "invest", title: "Measuring progress", html: `
<ul>
<li>Set specific goals in the referral (e.g. independent transfer, walking 10 m with cane) ${r(3)}.</li>
<li>Use a simple ADL score (e.g. Barthel index) to track change ${LB.exp("BARTHEL NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Stroke rehab plan", html: `<div class="calc" data-calc="strokerehab"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Early (stable patient) ${r(1)}</h3>
<ul>
<li>Pressure-injury prevention, positioning; 1–2 pillows under the affected arm; sling if flaccid; posterior foot splint at 90°.</li>
<li>Passive ROM of every joint 3–4×/day while flaccid; sit up once conscious and deficits stable (≤48 h).</li>
<li>Practise bed mobility, turning, sitting, transfers.</li>
</ul>
<h3>Recovery phase ${r(1)} ${r(2)}</h3>
<ul>
<li>Coordination and active exercises (often within 1 week); strengthen the unaffected quadriceps.</li>
<li>Standing → parallel bars (feet &gt;15 cm apart) → cane/walker; stairs: good leg leads up, bad leg leads down.</li>
<li>Upper limb: CIMT if criteria met; mirror therapy as an adjunct.</li>
<li>Spasticity: stretching several times a day, night splints; baclofen or tizanidine; botulinum toxin for focal spasticity.</li>
<li>Hemianopia: scanning training, red-line reading cue.</li>
<li>OT: home safety, grab bars, bath bench, one-handed dressing, rimmed plates.</li>
</ul>
<h3>After discharge ${r(2)}</h3><ul><li>Specialist rehab follow-up within 72 h; continue therapy at least 5 days/week if possible; secondary prevention ${P("stroke-adult", "Stroke")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
["Baclofen", "Spasticity " + r(1)],
["Tizanidine", "Spasticity " + r(1)],
["Botulinum toxin (injection)", "Focal spasticity, contracture prevention " + r(1)],
["Benzodiazepine", "Short-term anxiety only, not spasticity " + r(1)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older, frail:</b> lower-intensity, longer programmes ${r(3)}.</li>
<li><b>Aphasia/cognitive impairment:</b> comprehension problems make rehab harder — involve family ${r(1)}.</li>
<li><b>Orthostatic hypotension:</b> stockings, tilt table, slow position changes ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Family wants the patient kept in bed 'to rest'", "Explain early mobilisation prevents contractures, pneumonia, depression " + r(1)],
["Clenched spastic hand, hygiene impossible", "Daily stretching, night splint; botulinum toxin referral " + r(1)],
["Repeated falls at home", "Strengthen trunk/legs, lean affected side to rail, shoes ≤2 cm heels, home review " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Falls and hip fracture, shoulder subluxation and pain, contractures, pressure injuries, spasticity, DVT, depression, orthostatic hypotension ${r(1)} ${P("vte-adult", "VTE")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review goals regularly; reassess mood and fatigue at sessions ${r(2)}.</li><li>Long-term exercise and fitness activities; report shoulder pain ${r(2)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Stroke patient", [F.s("Medically stable → rehab starts"), F.a, F.s("Positioning, passive ROM, pressure care, sit up ≤48 h"), F.a, F.s("Screens: swallow, communication (72 h), mood, vision"), F.a, F.s("Active therapy ≥5 days/week; transfers → standing → gait"), F.a, F.e("Discharge with home plan; follow-up within 72 h")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Pulling the patient up by the weak arm", "Shoulder subluxation/pain", "Support arm; teach carers " + r(1)],
["Chasing a 'normal' gait", "Spasticity, falls", "Aim for safe gait " + r(1)],
["Diazepam for spasticity long term", "Sedation, falls", "Baclofen/tizanidine/botulinum " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "When can most stroke patients start sitting up?", "Once fully conscious and deficits are not progressing — usually within 48 hours.")}
${qa("Intern/MO", "Stairs rule for hemiplegia?", "Good leg leads up, bad leg leads down.")}
${qa("Registrar", "NICE intensity target?", "At least 3 hours a day on at least 5 days a week.")}
${qa("Specialist", "Criteria for constraint-induced movement therapy (NICE)?", "At least 20° wrist extension and 10° finger extension.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Stroke rehabilitation. Last updated Dec 2025. <a href="https://www.merckmanuals.com/professional/special-subjects/rehabilitation/stroke-rehabilitation" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">NICE NG236. Stroke rehabilitation in adults. 18 Oct 2023. <a href="https://www.nice.org.uk/guidance/ng236" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-3">Merck Manual Professional. Overview of rehabilitation. Last updated May 2026.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck stroke rehab + overview", "<span class='pass'>Read</span>", "2025–2026"], ["NICE NG236", "<span class='pass'>Read</span>", "Intensity, screens, CIMT"], ["Spasticity drug doses", "<span class='unv'>Not given</span>", "Specialist"], ["Bhutan rehab protocol", "<span class='unv'>Not found</span>", "Marked"]], "qc")}` }
]
});
})();
