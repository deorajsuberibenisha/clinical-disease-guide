/* Botulism — foodborne, wound, infant, adult enteric, iatrogenic, inhalational; symmetric descending cranial-nerve-first flaccid
   paralysis without sensory loss or fever; antitoxin early (do not wait for tests); vital capacity monitoring; public health report.
   NEW page (batch N-77, 7 Dec 2026, session f75a768b).
   Sources read directly 7 Dec 2026:
   - Merck Manual Professional — Botulism (Bush LM, Vazquez-Pertejo MT; Full Review Dec 2025, updated Jun 2026): toxin blocks ACh
     release irreversibly; types A, B, E (rarely F, F/A hybrid) affect humans; forms — infant (most common), wound, adult enteric,
     foodborne, iatrogenic, inhalation; spores survive boiling for hours, killed by 120 °C moist heat 30 min; toxin destroyed by
     cooking 80 °C 30 min; type E made at 3 °C (refrigeration not protective); home-canned low-acid foods commonest source; dry mouth,
     blurred/double vision, ptosis, slurred speech, dysphagia, reduced pupillary reflex; bilateral symmetric, cranial nerves first,
     descending; no sensory loss, clear sensorium, no fever, pulse normal/slow; constipation; foodborne onset 18–36 h (4 h–8 days),
     GI symptoms precede; wound — no GI symptoms, wound within 2 weeks (skin popping); DDx Miller Fisher GBS, polio, stroke, MG, tick
     paralysis, heavy metals, belladonna; EMG augmented response to rapid repetitive stimulation; toxin in serum/gastric/stool/food;
     serial vital capacity, ICU; mortality ~5–8%; NG feeding; wound debridement + penicillin or metronidazole; HBAT antitoxin ASAP, not
     delayed for tests, less benefit > 72 h, halts progression but does not reverse; anaphylaxis/serum sickness risk; no immunity
     after illness.
   - Merck Manual Professional — Infant Botulism (Bush LM, Vazquez-Pertejo MT; Dec 2025): < 6 months mostly (2 weeks–12 months);
     spores (honey — no honey < 12 months); constipation first in 90%; ptosis, weak cry, poor suck, pooling secretions, floppy,
     expressionless face; DDx sepsis, SMA, hypothyroidism, congenital myopathy; stool toxin/organism; BabyBIG; antibiotics not given
     (lysis releases toxin); contact precautions (excreted for weeks–months).
   - Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical guidelines for diagnosis and treatment of botulism, 2021. MMWR Recomm
     Rep 2021;70(2):1–30 — cited by Merck for antitoxin; read in full via Europe PMC (PMC8112830) 7 Dec: cranial nerve palsies then descending
     symmetric flaccid paralysis, proximal before distal; consider botulism whenever MG or GBS suspected; at admission 34% had 1–2
     cranial palsies, 32% 3–4, 35% ≥ 5, 7% none recorded; serial exams; FVC < 20 mL/kg, MIP < 30 cmH2O, MEP < 40 cmH2O predicted
     ventilation in GBS; single breath count (each number ≈ 116 mL FVC; ≥ 25 ≈ normal) or sniff pressure if no spirometry; skin
     testing before antitoxin no longer recommended; second dose within 2 weeks if progression > 24 h after first; aminoglycosides
     act as neuromuscular blockers and aggravate botulism; pregnancy — 11/17 (69%) needed ventilation, antitoxin trend to benefit. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "botulism",
title: "Botulism (foodborne, wound and infant)",
subtitle: "Drooping eyelids, double vision and difficulty swallowing in an alert, afebrile patient, spreading downward — ask about home-preserved food, wounds and honey, and give antitoxin without waiting for tests",
age: "All ages; infant form < 12 months", specs: ["neuro", "id", "emerg", "paeds", "ph"],
keywords: ["botulism", "Clostridium botulinum", "botulinum toxin", "foodborne botulism", "wound botulism", "infant botulism", "floppy baby", "honey infant", "descending paralysis", "ptosis diplopia dysphagia", "antitoxin", "HBAT", "BabyBIG", "home canned food", "fermented fish"],
related: ["gbs-adult", "myasthenia-adult", "stroke-adult", "tetanus-adult", "poisoning-adult", "anaphylaxis-adult", "neosepsis-child"],
updated: "7 Dec 2026", review: "Dec 2027", evidenceTo: "Jun 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Pattern</h4><p>Symmetric cranial palsies then descending flaccid weakness; no sensory loss, alert, afebrile ${r(1)}.</p></div>
<div><h4>Killer</h4><p>Respiratory failure — check vital capacity serially; patients cannot look distressed ${r(1)}.</p></div>
<div><h4>Treat</h4><p>Antitoxin on clinical suspicion; best within 72 h ${r(1)}.</p></div>
<div><h4>Infant</h4><p>Constipation, weak cry, poor suck, floppy; no honey &lt; 12 months ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Antitoxin is not stocked routinely — call the national referral hospital and the Ministry of Health surveillance unit immediately; supply may need to come from India or WHO ${LB.loc()} ${LB.exp("SUPPLY")}. Home-preserved and fermented foods sealed without air (pickled meat, fermented fish, oil-stored garlic) are plausible sources ${LB.exp("FOOD")}. Keep the suspect food for testing ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Overview", html: `
${tbl(["Form", "Mechanism", "Clue"], [
["Foodborne", "Preformed toxin eaten", "Others who shared food; GI symptoms first " + r(1)],
["Wound", "Toxin made in infected tissue", "Injecting drug use, deep wound in past 2 weeks " + r(1)],
["Infant", "Spores colonise gut", "Constipation, honey " + r(2)],
["Adult enteric", "Spores colonise abnormal gut", "Bowel surgery, IBD, antibiotics " + r(1)],
["Iatrogenic / inhalation", "Injected therapeutic toxin; aerosol", "Recent injections; bioterror " + r(1)]
])}` },

{ id: "patho", title: "Pathophysiology", html: `<p>Toxin travels in the blood and irreversibly blocks acetylcholine release at the neuromuscular junction and autonomic nerve endings ${r(1)}. Recovery needs new nerve terminals, over weeks–months ${r(1)}. Spores survive boiling; the toxin is destroyed by cooking at 80 °C for 30 min; type E forms even at 3 °C ${r(1)}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Charcoal/purgatives", "May help in recent ingestion; protect airway first " + r(1)],
["Antibiotics", "Wound: penicillin or metronidazole; infant: avoid (toxin release) " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Dry mouth, blurred/double vision, ptosis, slurred speech, dysphagia; poor pupil reflexes ${r(1)}.</li>
<li>Descending weakness to arms, trunk, diaphragm; constipation; pulse normal or slow ${r(1)}.</li>
<li>Foodborne onset 18–36 h (4 h–8 days); nausea, vomiting, diarrhoea first ${r(1)}.</li>
<li>Infant: constipation (90%), weak cry, poor feeding, floppy, expressionless ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Miller Fisher / GBS", "Ascending, sensory symptoms, areflexia, high CSF protein " + P("gbs-adult", "GBS")],
["Myasthenia gravis", "Fatigable, pupils spared " + P("myasthenia-adult", "Myasthenia")],
["Brainstem stroke", "Asymmetric, sudden " + P("stroke-adult", "Stroke")],
["Organophosphate / atropine-like poisoning", "Exposure history " + P("poisoning-adult", "Poisoning")],
["Infant sepsis, SMA, hypothyroidism", "Fever, tongue fasciculation, TSH " + r(2)]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Toxin assay: serum, stool, gastric fluid, suspect food — via reference laboratory ${r(1)}.</li>
<li>Wound anaerobic culture ${r(1)}.</li>
<li>EMG: augmented response to rapid repetitive stimulation ${r(1)}.</li>
<li>Serial vital capacity; if no spirometer, single breath count (≥ 25 ≈ normal) ${r(1)} ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Botulism suspicion and action check", html: `<div class="calc" data-calc="botcheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Admit; ICU-level monitoring, intubate for falling vital capacity ${r(1)}.</li>
<li>Antitoxin (heptavalent equine) as soon as suspected — no skin test needed; watch for anaphylaxis — ${P("anaphylaxis-adult", "anaphylaxis")} kit ready ${r(1)}.</li>
<li>Infant: human botulism immune globulin where available; no antibiotics ${r(2)}.</li>
<li>Wound: debride + penicillin or metronidazole ${r(1)}.</li>
<li>NG feeding; notify public health; trace food ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use"], [
["Heptavalent equine antitoxin", "Adults/children " + r(1)],
["BabyBIG", "Infant types A/B " + r(2)],
["Penicillin / metronidazole", "Wound botulism only " + r(1)],
["Avoid aminoglycosides", "Act as neuromuscular blockers, aggravate botulism " + r(3)]
])}` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Infants:</b> contact precautions; toxin in stool for weeks–months ${r(2)}.</li>
<li><b>Pregnancy:</b> 69% of reported cases needed ventilation; antitoxin trend to benefit — give it ${r(3)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Two family members with diplopia after shared preserved meat", "Botulism until proven otherwise; antitoxin, report " + r(1)],
["Alert patient, normal SpO₂, VC falling", "Intubate electively " + r(1)],
["4-month-old, constipated, weak suck, ptosis", "Infant botulism — admit, stool toxin " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Respiratory failure, aspiration, hospital infection ${r(1)}.</li><li>Antitoxin anaphylaxis or serum sickness ${r(1)}.</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Slow recovery over weeks–months; no immunity after illness ${r(1)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Descending symmetric weakness", [F.s("Exposure history; keep food"), F.a, F.s("Send toxin samples"), F.a, F.d("Clinical suspicion?"), F.a, F.b([["Yes", F.s("Antitoxin now")], ["No", F.s("Other cause")]]), F.a, F.e("Serial VC, ICU")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Thinking only of GBS/myasthenia", "Botulism missed", "Consider in any symmetric cranial palsy " + r(3)],
["Waiting for toxin result", "Antitoxin only stops progression", "Treat clinically " + r(1)],
["Trusting SpO₂", "Paralysed patients don't show distress", "Measure VC " + r(1)],
["Antibiotics in infant", "Releases toxin", "Avoid " + r(2)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Direction of weakness?", "Descending, cranial nerves first.")}
${qa("Intern/MO", "Food to avoid < 12 months?", "Honey.")}
${qa("Registrar", "Antitoxin benefit window?", "Less likely > 72 h after onset.")}
${qa("Specialist", "EMG finding?", "Augmented response to rapid repetitive stimulation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Botulism. Bush LM, Vazquez-Pertejo MT. Dec 2025, updated Jun 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/anaerobic-bacteria/botulism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Infant botulism. Bush LM, Vazquez-Pertejo MT. Dec 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/anaerobic-bacteria/infant-botulism" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Rao AK, Sobel J, Chatham-Stephens K, Luquez C. Clinical guidelines for diagnosis and treatment of botulism, 2021. MMWR Recomm Rep 2021;70(2):1–30. <a href="https://europepmc.org/article/PMC/PMC8112830" target="_blank" rel="noopener">Europe PMC</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck botulism + infant botulism", "<span class='pass'>Read</span>", "Dec 2025"],
["CDC 2021 guideline", "<span class='pass'>Read</span>", "Monitoring, antitoxin, aminoglycosides"],
["Local supply, local foods", "<span class='warn'>Open</span>", "Marked"]
])}` }
]
});
})();
