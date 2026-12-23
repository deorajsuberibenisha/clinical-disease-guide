/* Ankle–brachial pressure index (ABPI): measurement and interpretation — NEW (batch N-247, 22 Dec 2026). Related: pad-adult, calf-pain-approach, leg-ulcer-approach, acute-limb-ischaemia, diabeticfoot-adult, stasis-dermatitis, blood-pressure-measurement, cardiovascular-risk-assessment, lipids-adult, unilateral-leg-swelling. Sources: the batch search did not return ABPI content — content recalled from ESC 2024 peripheral arterial and aortic diseases guideline (ABPI ≤ 0.90 diagnostic, &gt; 1.40 non-compressible, TBI &lt; 0.70), AHA/ACC 2024 lower extremity PAD guideline (borderline 0.91–0.99, exercise ABI), NICE CG147, Wounds UK/SIGN compression thresholds (0.8 and 0.5), marked. Calculator: abpitoecalc. */
registerPage({
id: "ankle-brachial-index",
title: "Ankle–brachial pressure index (ABPI): measurement and interpretation",
subtitle: "ABPI is the highest ankle systolic pressure (dorsalis pedis or posterior tibial, by handheld Doppler) divided by the higher of the two brachial pressures. Calculate for each leg. Interpretation: Over 1.4: non-compressible, calcified arteries (diabetes, CKD, elderly). Unreliable: use the toe–brachial index (TBI; under 0.7 abnormal) or waveforms; 1.0–1.4: normal; 0.91–0.99: borderline; 0.9 or less: PAD (diagnostic; also a marker of high cardiovascular risk); 0.5–0.8: moderate; Under 0.5: severe. Ankle pressure under 50 mmHg or toe pressure under 30 mmHg suggests chronic limb-threatening ischaemia; Normal ABPI with typical claudication: do an exercise ABPI (a fall over 20% or of 30 mmHg after exercise suggests PAD). Compression for venous ulcers: ABPI 0.8–1.3: full compression is safe; 0.5–0.8: reduced compression under specialist supervision; Under 0.5: no compression; vascular referral; Recheck ABPI every 3–6 months in people on compression; Technique: patient supine for 10 minutes, appropriate cuff size, Doppler probe at 45°, avoid in suspected DVT or very painful ulcers. Measure both arms (a difference of 15 mmHg or more suggests subclavian stenosis). Abnormal ABPI: treat as PAD. Antiplatelet, high-intensity statin, BP and diabetes control, stop smoking, supervised exercise, and refer to vascular for rest pain, tissue loss, or lifestyle-limiting claudication.",
age: "Adults", specs: ["cardio","surg","medicine"],
keywords: ["ABPI","ankle brachial index","ABPI interpretation 0.9","non-compressible arteries ABPI over 1.4","toe brachial index 0.7","exercise ABPI","compression bandaging ABPI 0.8","chronic limb-threatening ischaemia","handheld Doppler ankle pressure","peripheral arterial disease diagnosis","venous ulcer compression safety","subclavian stenosis arm difference"],
related: ["pad-adult","calf-pain-approach","leg-ulcer-approach","acute-limb-ischaemia","diabeticfoot-adult","stasis-dermatitis","blood-pressure-measurement","cardiovascular-risk-assessment","lipids-adult","unilateral-leg-swelling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ABPI = highest ankle pressure ÷ highest brachial pressure (per leg): ≤ 0.9 = PAD (and high CV risk); &lt; 0.5 = severe; &gt; 1.4 = non-compressible — use toe pressures; full compression only if ≥ 0.8; normal resting ABPI with claudication → exercise ABPI.${r(1,2,3)}</p>
<div class="glance">
<div><h4>≤ 0.9</h4><p>PAD.</p></div>
<div><h4>&lt; 0.5</h4><p>Severe.</p></div>
<div><h4>&gt; 1.4</h4><p>Calcified.</p></div>
<div><h4>TBI</h4><p>&lt; 0.7 abnormal.</p></div>
<div><h4>Compression</h4><p>≥ 0.8.</p></div>
<div><h4>Normal + claudication</h4><p>Exercise ABPI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Handheld Doppler and sphygmomanometer are enough to measure ABPI at district level — essential before compression bandaging for leg ulcers and in diabetic foot assessment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A cheap, bedside, high-value test ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arterial narrowing lowers distal pressure; calcification raises it falsely.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Compression thresholds (0.8 vs 0.6).${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Claudication, rest pain, ulcers, weak pulses.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-compressible vessels, measurement error, DVT (avoid cuff).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABPI, TBI, waveforms.</li><li>Duplex, CTA for planning.</li></ul>
` },

{ id: "staging", title: "ABPI calculator", html: `
<p>Enter pressures: the tool calculates ABPI and interprets.</p>
<div class="calc" data-calc="abpitoecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CV risk reduction, exercise; vascular referral.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("atorvastatin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes/CKD: often non-compressible — toe pressure.</li><li>Leg ulcers: ABPI before compression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, ABPI 1.6, foot ulcer", "Non-compressible — toe pressure"],["Venous ulcer, ABPI 0.65", "Reduced compression, specialist"],["Claudication, ABPI 1.05", "Exercise ABPI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulcer from inappropriate compression; missed CLTI.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat every 3–6 months on compression.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ABPI result", [F.s("Calculate per leg"), F.a, F.d("> 1.4?"), F.b([["Yes", F.e("Toe pressure/TBI")], ["No", F.e("≤ 0.9 PAD; < 0.5 severe; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting high ABPI in diabetes", "Missed PAD", "TBI"],["Compression without ABPI", "Limb ischaemia", "Always measure"],["Using lower brachial pressure", "Wrong ABPI", "Use higher arm"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PAD threshold?", "≤ 0.9.")}
${qa("Intern/MO", "Non-compressible?", "&gt; 1.4.")}
${qa("Specialist", "Full compression safe?", "ABPI ≥ 0.8.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2024 peripheral arterial and aortic diseases guideline (recalled, not searched). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Peripheral-Artery-and-Aortic-Diseases" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">AHA/ACC 2024 lower extremity PAD guideline (recalled). <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000001251" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">SIGN 120. Chronic venous leg ulcers (recalled). <a href="https://www.sign.ac.uk/" target="_blank" rel="noopener">SIGN</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, compression, technique", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "abpitoecalc"]], "qc")}
` }
]
});
