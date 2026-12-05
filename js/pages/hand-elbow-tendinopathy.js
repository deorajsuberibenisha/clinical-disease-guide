/* Trigger finger, de Quervain tenosynovitis, tennis elbow (lateral epicondylitis) and golfer's elbow. NEW page (batch N-28, 5 Dec 2026, scheduled run).
   Sources read directly 5 Dec 2026: Merck Manual Professional 'Trigger finger (stenosing flexor tenosynovitis)' (May 2024: idiopathic, common in RA and
   diabetes, repetitive gripping; nodule at A1 pulley; painful snapping/locking; clinical diagnosis, no imaging; splint, moist heat, NSAIDs; steroid
   injection into flexor sheath with splinting; surgical release if fails); 'De Quervain syndrome' (May 2024: APL/EPB first dorsal compartment;
   multifactorial; pain over radial styloid; Finkelstein test, hitchhiker manoeuvre; steroid injection + thumb spica splint help 60–80%; inject sheath
   not tendon (rupture); surgical release); 'Lateral epicondylitis' (Nov 2025: ECRB tendinopathy from repetitive forceful supination/pronation and
   gripping — racquets, screwdrivers, typing; pain with resisted wrist or middle-finger extension; rest, ice, NSAIDs, extensor stretches, activity
   change, counterforce brace, then eccentric/concentric resistive exercise; steroid injection for short-term relief only; surgery after ≥1 year of
   failed conservative care). Medial epicondylitis page listed but not read — golfer's elbow mentioned briefly, marked.
   Second source: Corticosteroid injection in trigger finger — narrative review, J Hand Surg Glob Online 2026 (PMC13814560) read: injection first line;
   triamcinolone 20 mg most reliable short-term; lidocaine adds little; ultrasound guidance not better long term; diabetes may reduce success; repeat
   injection ~39% long-term relief, third rarely durable; A1 pulley release for refractory/persistent locking.
   Bhutan STG 2024: no entry found; NEML injectable steroid (triamcinolone/methylprednisolone) not checked — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "hand-elbow-tendinopathy",
title: "Trigger Finger, De Quervain and Tennis Elbow",
subtitle: "Common overuse tendon problems of the hand, wrist and elbow — diagnosed by examination (no imaging); start with rest, splint, NSAID and exercises; a steroid injection helps trigger finger and de Quervain; surgery when these fail",
age: "Adults", specs: ["ortho", "rheum", "rehab"],
keywords: ["trigger finger", "trigger thumb", "stenosing tenosynovitis", "locking finger", "de Quervain", "De Quervain tenosynovitis", "Finkelstein test", "mother's wrist", "tennis elbow", "lateral epicondylitis", "golfer's elbow", "medial epicondylitis", "tendinopathy", "steroid injection hand", "counterforce brace", "A1 pulley release"],
related: ["carpal-tunnel-adult", "ra-adult", "dm-adult", "oa-adult", "gout-adult", "shoulder-adult", "neckpain-adult", "occupational-health", "fracture-adult", "breastfeeding"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Trigger finger</h4><p>Finger clicks or locks bent; tender nodule at base of finger; diabetes and RA common ${r(1)}.</p></div>
<div><h4>De Quervain</h4><p>Pain over the thumb side of the wrist; Finkelstein positive ${r(2)}.</p></div>
<div><h4>Tennis elbow</h4><p>Lateral elbow pain on gripping/lifting with palm down ${r(3)}.</p></div>
<div><h4>Treatment</h4><p>Rest, splint, NSAID, exercises → steroid injection (trigger, de Quervain) → surgery ${r(1)} ${r(2)} ${r(4)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG entry ${LB.exp("NOT IN STG")}. Common in farmers (sickles, hand tools), weavers, carpenters, and mothers lifting babies (de Quervain) ${LB.loc()}. Steroid injections can be given at district level by trained doctors; refer for surgical release to a regional hospital ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Condition", "Structure", "Key test"], [
["Trigger finger/thumb", "Flexor tendon nodule catching at the A1 pulley", "Snapping or locking on making a fist " + r(1)],
["De Quervain tenosynovitis", "APL + EPB in first dorsal compartment", "Finkelstein: thumb in fist, ulnar deviate wrist → sharp pain " + r(2)],
["Lateral epicondylitis (tennis elbow)", "Extensor carpi radialis brevis origin", "Pain on resisted wrist/middle-finger extension, elbow straight " + r(3)],
["Medial epicondylitis (golfer's elbow)", "Flexor-pronator origin", "Pain on resisted wrist flexion " + LB.exp("NOT READ")]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Repetitive load causes tendon degeneration (tendinosis) and sheath thickening more than true inflammation; in trigger finger a tendon nodule catches under the tight A1 pulley ${r(1)} ${r(3)}. De Quervain is multifactorial — hormonal (pregnancy, post-partum), genetic, anatomical, and repetitive strain ${r(2)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Steroid injection in tennis elbow", "Short-term relief only " + r(3) + "; not first line " + LB.exp("NOT READ (other trials)")],
["Repeat trigger-finger injection", "Second injection helps some (~39% long-term); third rarely lasting " + r(4)],
["Ultrasound-guided injection", "Better early, same long-term " + r(4)]
])}
` },

{ id: "presentation", title: "Examination", html: `
<ul>
<li><b>Trigger finger:</b> painful clicking/locking, often worse in the morning; tender nodule over the palm at the metacarpophalangeal crease; may need the other hand to straighten ${r(1)} ${r(4)}.</li>
<li><b>De Quervain:</b> aching at wrist and thumb on movement; tenderness just above the radial styloid; Finkelstein and hitchhiker (resisted thumb extension) tests ${r(2)}.</li>
<li><b>Tennis elbow:</b> pain at lateral epicondyle radiating to the forearm; resisted middle-finger or wrist extension with elbow straight reproduces pain ${r(3)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 56-year-old woman with type 2 diabetes wakes with her right ring finger locked bent; it straightens with a painful snap; tender nodule at the palm crease. → Trigger finger: splint at night, NSAID; flexor sheath steroid injection (triamcinolone 20 mg); release if it fails after one or two injections ${r(1)} ${r(4)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Dupuytren contracture", "Painless cords, fixed flexion " + LB.exp("NOT IN SOURCE")],
["Carpal tunnel syndrome", "Night tingling thumb–ring fingers " + P("carpal-tunnel-adult", "Carpal tunnel")],
["Thumb base osteoarthritis", "Pain at CMC joint, grind test " + P("oa-adult", "OA")],
["Scaphoid fracture", "Fall, snuffbox tenderness " + P("fracture-adult", "Fracture")],
["Cervical radiculopathy", "Neck pain, dermatomal symptoms " + P("neckpain-adult", "Neck pain")],
["Gout/RA tenosynovitis", "Multiple joints, swelling " + P("ra-adult", "RA") + " " + P("gout-adult", "Gout")]
])}
` },

{ id: "invest", title: "Tests", html: `<ul><li>Clinical diagnosis — imaging not needed ${r(1)} ${r(2)} ${r(3)}.</li><li>Check glucose/HbA1c in trigger finger without a known cause ${LB.exp("NOT IN SOURCE")}; X-ray only if trauma or arthritis suspected.</li></ul>` },

{ id: "staging", title: "Which condition, and what next?", html: `<div class="calc" data-calc="tendcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Trigger finger ${r(1)} ${r(4)}</h3>
<ul><li>Splint, moist heat, NSAID, reduce gripping.</li><li>Steroid injection into the flexor tendon sheath (triamcinolone 20 mg most reliable short-term; lidocaine optional) with splinting.</li><li>Second injection if partial response; surgical A1 pulley release if persistent locking or failure.</li></ul>
<h3>De Quervain ${r(2)}</h3>
<ul><li>Very mild: rest, warm soaks, NSAID.</li><li>Steroid injection into the sheath + thumb spica splint — 60–80% improve; stop if strong resistance (needle in tendon — rupture risk).</li><li>Surgical release of first compartment if conservative care fails.</li></ul>
<h3>Tennis elbow ${r(3)}</h3>
<ul><li>Rest from painful activity, ice, NSAID, extensor stretches; counterforce brace.</li><li>When pain settles: progressive eccentric/concentric resisted wrist exercises (physiotherapy).</li><li>Steroid injection only for short-term relief; surgery only after ≥1 year of failed treatment, results variable.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("ibuprofen"), "Pain, short course " + r(1) + " " + r(3), "GI/renal cautions"],
["Triamcinolone injection", "20 mg into flexor sheath (trigger finger) " + r(4), "Diabetes: transient glucose rise " + LB.exp("NOT IN SOURCE")],
["Methylprednisolone injection", "Alternative steroid " + r(4), "—"]
])}
<p class="small">NEML injectable steroid availability not checked ${LB.exp("NEML")}.</p>
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Diabetes:</b> trigger finger more common, often with carpal tunnel; injection may work less well ${r(1)} ${r(4)} ${P("dm-adult", "Diabetes")}.</li>
<li><b>New mothers:</b> de Quervain common (lifting baby); splint and injection ${r(2)} ${LB.exp("POST-PARTUM")}.</li>
<li><b>Manual workers:</b> modify tools/grip; occupational advice ${r(3)} ${P("occupational-health", "Occupational health")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Finger locked and cannot be straightened", "Early injection or surgical release " + r(1)],
["Third injection requested", "Unlikely to last — offer release " + r(4)],
["Carpenter with tennis elbow, cannot stop work", "Brace, technique/tool change, graded exercises; injection only for short relief " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Fixed flexion contracture (untreated trigger finger); tendon rupture, skin atrophy, depigmentation after injection; chronic pain ${r(2)} ${LB.exp("SOME ITEMS")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review 4–6 weeks after injection or starting exercises ${LB.exp("INTERVAL")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Hand/wrist/elbow tendon pain", [F.d("Which site?"), F.a, F.b([["Finger locks / wrist radial pain", F.s("Splint + NSAID → steroid injection")], ["Lateral elbow", F.s("Rest, brace, exercises")]]), F.a, F.e("Failure → surgical release (finger, de Quervain) / surgery only after ≥1 year (elbow)")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Ordering X-ray/ultrasound routinely", "Cost, delay", "Clinical diagnosis " + r(1)],
["Injecting into the tendon", "Rupture", "Stop if strong resistance " + r(2)],
["Repeated elbow injections", "Short-term only", "Exercise programme " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Test for de Quervain tenosynovitis?", "Finkelstein test.")}
${qa("Intern/MO", "Where is the trigger-finger nodule?", "Flexor tendon at the A1 pulley (palm, MCP crease).")}
${qa("Registrar", "Which tendon is affected in tennis elbow?", "Extensor carpi radialis brevis.")}
${qa("Specialist", "When is surgery for lateral epicondylitis considered?", "After at least 1 year of failed conservative treatment.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Trigger finger (stenosing flexor tenosynovitis). May 2024. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/trigger-finger-stenosing-flexor-tenosynovitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. De Quervain syndrome. May 2024. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/hand-disorders/de-quervain-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Lateral epicondylitis. Last updated Nov 2025. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/sports-injury/lateral-epicondylitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Corticosteroid injection in trigger finger: current evidence, technical considerations, and clinical pearls — a narrative review. J Hand Surg Glob Online. 2026;9(1):101207. doi:<a href="https://doi.org/10.1016/j.jhsg.2026.101207" target="_blank" rel="noopener">10.1016/j.jhsg.2026.101207</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck trigger finger, de Quervain, lateral epicondylitis", "<span class='pass'>Read</span>", "2024–2025"], ["Trigger finger injection review", "<span class='pass'>Read</span>", "PMC13814560"], ["Triamcinolone 20 mg", "<span class='unv'>One source</span>", "Review only"], ["Medial epicondylitis", "<span class='unv'>Not read</span>", "Brief mention"], ["Bhutan STG/NEML", "<span class='unv'>None/not checked</span>", "Marked"]], "qc")}` }
]
});
})();
