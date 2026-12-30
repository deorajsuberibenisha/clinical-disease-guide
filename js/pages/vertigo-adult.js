/* Vertigo and dizziness — adults (BPPV, vestibular neuronitis/labyrinthitis, Ménière disease, central causes). NEW page (batch N-17, 4 Dec 2026, session f75a768b).
   Sources read directly 4 Dec 2026: Merck Manual Professional — Benign paroxysmal positional vertigo (Oct 2025: <60 s positional episodes, no hearing loss;
   otoconia in posterior canal mostly; risk factors incl. head trauma, viral neuritis, bed rest, osteoporosis; Dix-Hallpike — latency 5–10 (up to 30) s, lasts
   10–30 s, torsional, fatigues; central positional nystagmus lacks latency/fatigue, persists, vertical or direction-changing; no imaging if criteria met
   and no atypical features; medicines not routinely recommended; Epley/Semont/Brandt-Daroff (5 cycles 3×/day ~2 weeks); avoid neck flexion/extension 1–2 days
   after Epley/Semont; citing AAO-HNS BPPV guideline 2017); Vestibular neuronitis (Sept 2026: single severe attack, unidirectional horizontal nystagmus
   toward unaffected side, 7–10 days, no hearing loss/tinnitus (labyrinthitis has them); HINTS table — peripheral: abnormal head impulse, unidirectional
   horizontal nystagmus, no skew; central: normal head impulse, direction-changing/vertical/torsional nystagmus, skew; any central feature or neuro symptom
   → emergency work-up; HINTS by skilled examiners can beat imaging (GRACE-3 2023, Cochrane 2023); short-term antiemetic/antihistamine/benzodiazepine,
   optional steroid burst; avoid suppressants >several weeks — delay compensation, falls; vestibular rehabilitation); Ménière disease (Sept 2026:
   vertigo + fluctuating SNHL + tinnitus + aural fullness; acute — prochlorperazine/promethazine, ondansetron second line, antihistamine or diazepam;
   prophylaxis — salt <1.5 g/day, less caffeine/alcohol, diuretic (HCTZ/triamterene or acetazolamide 250 mg BD), betahistine; evidence weak).
   Bhutan STG ENT section: mentions BPPV with positional dizziness and Ménière with tinnitus/vertigo/hearing loss (no treatment detail).
   NEML 2025: betahistine 16 mg, cinnarizine 15 mg, promethazine 10 mg/25 mg/mL listed; prochlorperazine not found. Betahistine/cinnarizine doses NOT stated
   (not read) — marked. Covers remaining-list items 'Vertigo: BPPV, vestibular neuritis' and 'Vertigo and dizziness (central causes)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "vertigo-adult",
title: "Vertigo and Dizziness — Adults",
subtitle: "Spinning on turning in bed (BPPV), days of constant vertigo after a cold (vestibular neuritis), attacks with deafness and tinnitus (Ménière) — and the stroke that mimics them: timing, triggers, Dix-Hallpike, HINTS, Epley",
age: "Adult", specs: ["ent", "neuro", "emerg"],
keywords: ["vertigo", "dizziness", "giddiness", "BPPV", "benign paroxysmal positional vertigo", "Dix-Hallpike", "Epley manoeuvre", "vestibular neuritis", "vestibular neuronitis", "labyrinthitis", "Meniere disease", "HINTS", "head impulse test", "posterior circulation stroke", "cerebellar stroke", "betahistine", "cinnarizine", "spinning head"],
related: ["stroke-adult", "hearing-loss", "headache-adult", "syncope-adult", "otitis-adult", "ms-adult", "anaemia-adult", "hypo-adult", "arrhythmia-adult", "altitude-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">"Dizziness" may mean vertigo (spinning), light-headedness (pre-syncope) or imbalance. For vertigo, the <b>timing and trigger</b> point to the cause, and the bedside exam separates a harmless inner-ear problem from a cerebellar or brainstem stroke ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Triggered, seconds</h4><p><b>BPPV</b>: rolling in bed, looking up; &lt;60 s; Dix-Hallpike positive; treat with Epley ${r(1)}.</p></div>
<div><h4>Continuous, days</h4><p><b>Vestibular neuritis</b> (no hearing loss) or labyrinthitis (with hearing loss) — but do <b>HINTS</b> to exclude stroke ${r(2)}.</p></div>
<div><h4>Attacks, hours</h4><p><b>Ménière</b>: vertigo + fluctuating hearing loss, tinnitus, ear fullness ${r(3)}.</p></div>
<div><h4>Danger</h4><p>Any central HINTS sign, new headache, neck pain, diplopia, dysarthria, limb ataxia, inability to walk → emergency stroke work-up ${r(2)} ${P("stroke-adult", "Stroke")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG names BPPV and Ménière disease as common ENT causes of dizziness ${r(4)}. NEML 2025 lists betahistine 16 mg, cinnarizine 15 mg and promethazine; prochlorperazine was not found ${r(5)}. Epley and Brandt-Daroff need no equipment and can be done in any BHU ${LB.exp("PRACTICAL NOTE")}. MRI is available only at referral centres ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Causes by pattern", html: `
${tbl(["Pattern", "Peripheral (ear)", "Central (brain)"], [
["Brief, positional (seconds)", "BPPV " + r(1), "Central positional nystagmus (no latency, no fatigue, vertical) " + r(1)],
["Acute continuous (days)", "Vestibular neuritis, labyrinthitis " + r(2), "Cerebellar/brainstem stroke, MS " + r(2)],
["Recurrent attacks (minutes–hours)", "Ménière disease " + r(3), "Vestibular migraine, TIA " + r(3) + " " + LB.exp("STANDARD")]
])}
<p>BPPV is the commonest cause of recurrent otogenic vertigo (lifetime prevalence 2.4% in one German survey), more in women and older people ${r(1)}. Vestibular neuritis incidence ~12–16/100 000/year, mean age ~52 ${r(2)}. Ménière prevalence ~190/100 000 adults in US data ${r(3)}.</p>
<p>Non-vertigo dizziness: think of hypotension, arrhythmia, anaemia, hypoglycaemia and drugs ${P("syncope-adult", "Syncope")} ${LB.exp("STANDARD")}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Vertigo", [F.s("Asymmetric vestibular input"), F.a, F.b([["Ear", F.s("Loose otoconia (BPPV), nerve inflammation (neuritis), endolymph pressure (Ménière)")], ["Brain", F.s("Cerebellum/brainstem infarct, demyelination")]]), F.a, F.e("Illusion of motion, nystagmus, nausea, imbalance")])} <p>${r(1)} ${r(2)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position", "This guide"], [
["Drugs for BPPV", "Not routinely recommended; may worsen imbalance and mask nystagmus " + r(1), "Manoeuvres, not tablets"],
["Long-term vestibular suppressants (betahistine/cinnarizine/promethazine)", "Short-term only; long-term delays compensation and raises falls " + r(2), "Stop within days; rehabilitation"],
["Imaging in acute vertigo", "HINTS by trained examiner can be more accurate than early imaging " + r(2), "HINTS first; MRI if central"],
["Ménière prophylaxis", "Salt restriction, diuretics, betahistine — weak evidence " + r(3), "Offer, review benefit"]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li><b>BPPV:</b> brief spinning with head movement (rolling over, bending), worse in the morning; nausea; no hearing loss or tinnitus; recurs for weeks ${r(1)}.</li>
<li><b>Vestibular neuritis:</b> one severe attack, vomiting, horizontal nystagmus beating away from the bad ear, lasting 7–10 days; walks unsteadily but can walk ${r(2)}.</li>
<li><b>Labyrinthitis:</b> as neuritis plus hearing loss/tinnitus ${r(2)}.</li>
<li><b>Ménière:</b> attacks of vertigo with fluctuating sensorineural hearing loss, tinnitus and ear fullness ${r(3)}.</li>
<li><b>Central:</b> cannot stand or walk, other neurological signs, sudden headache/neck pain, vascular risk factors ${r(2)} ${LB.exp("ATAXIA/HEADACHE FLAGS STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 62-year-old woman wakes and spins for 20 seconds each time she turns to the right in bed. Hearing is normal. Right Dix-Hallpike: after a 5-second delay, torsional upbeating nystagmus that fades in 20 seconds → right posterior-canal BPPV. Right Epley in the clinic; no tablets; Brandt-Daroff at home if it recurs ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Posterior circulation stroke/TIA", "Central HINTS, ataxia, diplopia, dysarthria " + P("stroke-adult", "Stroke")],
["Arrhythmia / orthostatic hypotension", "Light-headedness, syncope " + P("syncope-adult", "Syncope") + " " + P("arrhythmia-adult", "Arrhythmia")],
["Hypoglycaemia", "Diabetes, sweating " + P("hypo-adult", "Hypoglycaemia")],
["Otitis media / cholesteatoma", "Ear discharge, deafness " + P("otitis-adult", "Otitis")],
["Multiple sclerosis", "Young adult, other neuro episodes " + P("ms-adult", "MS")],
["Acute mountain sickness", "Recent ascent, headache " + P("altitude-adult", "Altitude")]
])}
` },

{ id: "invest", title: "Examination and tests", html: `
<ul>
<li><b>Dix-Hallpike:</b> sit patient so head extends beyond couch, turn head 45° to one side, lie back quickly with head 45° below horizontal; watch for torsional nystagmus after 5–10 s lasting 10–30 s that fatigues; repeat other side ${r(1)}.</li>
<li><b>HINTS</b> (continuous vertigo with nystagmus): head impulse abnormal + unidirectional horizontal nystagmus + no skew = peripheral; normal head impulse, direction-changing/vertical/torsional nystagmus, or skew = central → emergency ${r(2)}.</li>
<li>Gait (can the patient walk unaided?), cerebellar signs, cranial nerves, ears and hearing (tuning fork) ${LB.exp("STANDARD")}.</li>
<li>BP lying/standing, ECG, glucose, Hb if light-headed ${LB.exp("STANDARD")}.</li>
<li>No imaging for typical BPPV; MRI with gadolinium (internal auditory canals) if central signs or asymmetric hearing loss; audiometry for Ménière ${r(1)} ${r(2)} ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Vertigo pattern and HINTS helper", html: `<div class="calc" data-calc="vertigopath"></div>` },

{ id: "manage", title: "Management", html: `
<h3>BPPV ${r(1)}</h3>
<ul>
<li>Epley manoeuvre (posterior canal) or Semont; avoid neck flexion/extension for 1–2 days; repeat if needed; can be taught for home use.</li>
<li>Brandt-Daroff exercises: 5 cycles, 3 times a day, ~2 weeks or until no vertigo.</li>
<li>No routine medicines; only rarely a short antihistamine/benzodiazepine for severe symptoms before repositioning.</li>
</ul>
<h3>Vestibular neuritis / labyrinthitis ${r(2)}</h3>
<ul>
<li>Short-term antiemetic (${dr("promethazine")} or prochlorperazine), antihistamine or ${dr("diazepam")}; IV fluids if vomiting persists; optional early steroid burst (${dr("prednisolone")}).</li>
<li>Stop suppressants within days; start vestibular rehabilitation (head and eye movement exercises) early.</li>
<li>Labyrinthitis with sudden hearing loss: urgent ENT/audiology ${P("hearing-loss", "Hearing loss")} ${LB.exp("URGENCY STANDARD")}.</li>
</ul>
<h3>Ménière disease ${r(3)}</h3>
<ul>
<li>Acute attack: antiemetic (promethazine/prochlorperazine; ${dr("ondansetron")} second line) ± antihistamine or diazepam.</li>
<li>Prevention: salt &lt;1.5 g/day, less caffeine and alcohol; diuretic (e.g. acetazolamide 250 mg twice daily); betahistine — evidence weak; refer refractory cases to ENT.</li>
</ul>
<h3>Central vertigo</h3>
<ul><li>Treat as stroke: urgent referral, imaging, stroke pathway ${P("stroke-adult", "Stroke")} ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("promethazine"), "Acute nausea/vertigo, short-term " + r(2) + " " + r(3), "10 mg tab, 25 mg/mL inj"],
["Prochlorperazine", "Acute nausea/vertigo, short-term " + r(2), "Not found"],
["Cinnarizine", "Short-term vestibular suppressant " + LB.exp("DOSE NOT VERIFIED"), "15 mg tab"],
["Betahistine", "Ménière maintenance " + r(3), "16 mg tab"],
[dr("diazepam"), "Severe acute vertigo, short-term " + r(2), "Listed"],
[dr("prednisolone"), "Optional early burst in neuritis; severe Ménière " + r(2) + " " + r(3), "Listed"]
])}
<p>Avoid long-term vestibular suppressants, especially in older people (falls) ${r(2)}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Older adults:</b> BPPV and suppressant drugs cause falls — treat BPPV with manoeuvres, review sedatives ${r(1)} ${r(2)}.</li><li><b>Pregnancy:</b> hyperemesis and anaemia can mimic; promethazine is commonly used for nausea ${LB.exp("STANDARD")} ${P("hyperemesis-preg", "Hyperemesis")}.</li><li><b>Children:</b> vestibular migraine and otitis media are common causes ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["70-year-old hypertensive, acute vertigo, cannot walk, normal head impulse", "Central until proven otherwise — stroke pathway " + r(2)],
["Neck can't be extended (arthritis) but BPPV suspected", "Side-lying test / Semont; avoid forceful neck extension " + LB.exp("STANDARD")],
["Patient on cinnarizine for months, still dizzy", "Stop; vestibular rehabilitation; reassess cause " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Falls and fractures, dehydration from vomiting, persistent imbalance (incomplete compensation), anxiety; missed stroke ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>BPPV: review if not settled after manoeuvres; recurrences are common — repeat Epley ${r(1)}.</li><li>Neuritis: review at 1–2 weeks; if imbalance persists, vestibular rehabilitation ${r(2)}.</li><li>Ménière: audiometry and ENT follow-up ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Vertigo", [F.d("Red flags (new neuro signs, can't walk, sudden headache)?"), F.a, F.b([["Yes", F.s("Stroke pathway")], ["No", F.s("Timing/trigger")]]), F.a, F.b([["Positional seconds", F.s("Dix-Hallpike → Epley")], ["Continuous days", F.s("HINTS → peripheral: neuritis care")], ["Attacks + hearing loss", F.s("Ménière: audiometry, ENT")]]), F.a, F.e("Short-term drugs only; rehabilitation")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term cinnarizine/betahistine for BPPV", "Doesn't fix crystals; falls", "Epley " + r(1)],
["Calling acute vertigo 'labyrinthitis' without HINTS", "Missed cerebellar stroke", "HINTS + gait " + r(2)],
["Imaging typical BPPV", "Waste, delay", "Clinical diagnosis " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Test for BPPV?", "Dix-Hallpike manoeuvre (latent, torsional, fatiguing nystagmus).")}
${qa("Intern/MO", "Treatment for posterior-canal BPPV?", "Epley canalith repositioning manoeuvre.")}
${qa("Registrar", "HINTS features of a central cause?", "Normal head impulse, direction-changing/vertical nystagmus, or skew deviation.")}
${qa("Specialist", "Why avoid prolonged vestibular suppressants?", "They delay central compensation and increase falls.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Benign paroxysmal positional vertigo. Oct 2025 (cites AAO-HNS BPPV guideline 2017). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/benign-paroxysmal-positional-vertigo" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Vestibular neuronitis. Sept 2026 (cites GRACE-3 2023; Cochrane HINTS 2023). <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/vestibular-neuronitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Ménière disease. Sept 2026. <a href="https://www.merckmanuals.com/professional/ear-nose-and-throat-disorders/inner-ear-disorders/meniere-disease" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines — ENT section (dizziness, BPPV, Ménière).</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck BPPV, neuronitis, Ménière", "<span class='pass'>Read</span>", "2025–2026"], ["NICE CKS vertigo", "<span class='unv'>Not accessible</span>", "UK-only"], ["Cinnarizine/betahistine doses", "<span class='unv'>Not stated</span>", "Marked"]], "qc")}` }
]
});
})();
