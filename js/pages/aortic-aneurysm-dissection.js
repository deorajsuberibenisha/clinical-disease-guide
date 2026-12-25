/* Aortic disease — abdominal aortic aneurysm (AAA) and acute aortic dissection — adults. NEW page (batch N-30, 5 Dec 2026, session f75a768b).
   Sources read directly 5 Dec 2026: NICE NG156 Abdominal aortic aneurysm (2020) Recommendations 1.1–1.5 (screening men ≥66, women ≥70 with risk factors —
   COPD, CVD/PAD, family history, lipids, hypertension, smoking; ultrasound if suspected or palpable; refer ≥5.5 cm within 2 weeks, 3.0–5.4 cm within
   12 weeks; stop smoking, BP control; ultrasound surveillance; no single sign/score decides transfer of rupture; cardiac arrest/persistent LOC → negligible
   survival; leave referring unit within 30 min; permissive hypotension in transfer; repair if symptomatic, >4.0 cm and grown >1 cm/year, or ≥5.5 cm;
   open repair default, EVAR if hostile abdomen etc., EVAR or conservative if unfit). Merck Professional AAA (Dec 2024: ≥3 cm; ~10%/year growth;
   0.4–7.6%; men 3×; infrarenal; atherosclerosis, trauma, cystic medial necrosis, vasculitis, mycotic (S aureus, Salmonella), syphilis; smoking strongest,
   hypertension, age 70–80, family history 15–25%, Marfan/EDS/Loeys-Dietz; mostly asymptomatic; boring lumbosacral pain, pulsatile mass (PPV for small
   aneurysm ~55%; >80% only >5 cm); rupture → abdominal/back pain, hypotension, tachycardia; ~50% hospital mortality; distal embolisation; DIC).
   Merck Aortic dissection (Dec 2024: Black, male, older, hypertension; peak 50–65 y, 20–40 y in Marfan/EDS; DeBakey I/II/III, Stanford A/B; hypertension
   in >2/3; tearing chest/interscapular pain that migrates; syncope up to 20%; malperfusion — stroke, MI, gut, kidney, paraplegia; pulse deficit 20–30%,
   limb BP difference >30 mmHg; AR murmur; tamponade; left effusion; CXR wide mediastinum; inferior MI + new AR → type I; CTA first line (sens 90–100%),
   TEE 97–99%, MRA for stable; troponin; ICU, arterial line, cross-match 4–6 units; SBP ≤120 and HR 60–80 with IV beta-blocker (metoprolol, esmolol,
   labetalol), non-DHP CCB if intolerant, nitroprusside only after beta-blockade if SBP >110; type A surgery; type B medical unless complicated → endovascular;
   surgical mortality ~20%; poor-outcome predictors). Bhutan STG: no aortic section. NEML 2025: metoprolol tablets, verapamil tablets, diltiazem injection,
   sodium nitroprusside listed; labetalol 5 mg/mL injection (20 mL) listed at NRH/RRH/DH (corrected 26 Dec 2026); esmolol not found.
   IV labetalol doses, read 26 Dec 2026 in full text: Mancusi 2025 (Italian Society of Hypertension) and Kulkarni 2023 (British and Irish Hypertension Society). Thoracic aneurysm thresholds not read — not covered. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "aortic-aneurysm-dissection",
title: "Aortic Aneurysm and Aortic Dissection",
subtitle: "Older smoker with back or abdominal pain and shock = ruptured AAA until proved otherwise; tearing chest pain with pulse/BP difference = dissection — CT angiogram, beta-blocker, surgeon",
age: "Adult", specs: ["cardio", "surg", "emerg"],
keywords: ["abdominal aortic aneurysm", "AAA", "ruptured AAA", "aortic dissection", "Stanford A", "Stanford B", "DeBakey", "tearing chest pain", "interscapular pain", "pulse deficit", "widened mediastinum", "EVAR", "permissive hypotension", "AAA screening", "Marfan", "mycotic aneurysm", "pulsatile abdominal mass", "acute aortic syndrome"],
related: ["htn-adult", "acs-adult", "pad-adult", "shock-adult", "syncope-adult", "acute-abdomen-adult", "stones-adult", "lbp-adult", "valvular-heart-disease", "vasculitis-adult", "copd-adult", "lipids-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An abdominal aortic aneurysm (AAA) is an aorta ≥3 cm wide; most grow slowly without symptoms but rupture kills most patients before hospital. Aortic dissection is a tear in the aortic wall with blood splitting the layers — a surgical emergency ${r(1)} ${r(2)} ${r(3)}.</p>
<div class="glance">
<div><h4>Rupture</h4><p>Abdominal/back pain + hypotension + tachycardia in an older smoker — emergency vascular transfer within 30 min of acceptance; permissive hypotension ${r(1)} ${r(2)}.</p></div>
<div><h4>Dissection</h4><p>Abrupt tearing chest/back pain, pulse or BP difference, new AR murmur, neuro deficit → CT angiogram ${r(3)}.</p></div>
<div><h4>Control</h4><p>IV beta-blocker (labetalol in Bhutan) to HR 60–80 and SBP ≤120; vasodilator only after beta-blockade ${r(3)}.</p></div>
<div><h4>Elective AAA</h4><p>Refer ≥5.5 cm within 2 weeks; 3.0–5.4 cm within 12 weeks; stop smoking, treat BP ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No aortic section exists in the Bhutan STG. The NEML 2025 lists <b>IV labetalol</b> 5 mg/mL (20 mL vial = 100 mg) at national, regional and district hospitals, so it can be started before transfer. It also lists metoprolol tablets, verapamil tablets, diltiazem injection and sodium nitroprusside; esmolol was not found ${r(4)}. CT angiography is at referral hospitals and aortic surgery/EVAR may need referral abroad — stabilise, control heart rate and BP, cross-match, and arrange transfer early ${LB.exp("LOCAL SERVICE PATHWAY")} ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and risk factors", html: `
${tbl(["Condition", "Key facts"], [
["AAA", "Aorta ≥3 cm, usually infrarenal; men 3× women; peak 70–80 y; grows ~10%/year " + r(2)],
["AAA risk factors", "Smoking (strongest), hypertension, family history (15–25%), male, COPD, vascular disease, connective tissue disorders " + r(1) + " " + r(2)],
["Mycotic aneurysm", "Infection (S. aureus, Salmonella), syphilis — fever, malaise " + r(2)],
["Dissection — Stanford A", "Involves ascending aorta → surgery " + r(3)],
["Dissection — Stanford B", "Descending aorta only (beyond left subclavian) → usually medical " + r(3)],
["Dissection risk", "Hypertension (&gt;2/3), older men, Marfan/Ehlers-Danlos (age 20–40), pregnancy (rare branch dissections) " + r(3)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Aortic wall failure", [F.s("Atherosclerosis, hypertension, medial degeneration, inflammation"), F.a, F.b([["AAA", F.s("Wall weakens → dilatation; rupture risk rises with size")], ["Dissection", F.s("Intimal tear → blood in media → false lumen")]]), F.a, F.e("Rupture, branch malperfusion (heart, brain, gut, kidneys, spine, limbs), aortic regurgitation, tamponade")])} <p>${r(2)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Screening", "NICE: men ≥66 (national programme); women ≥70 with risk factors consider ultrasound " + r(1) + "; Bhutan has no screening programme " + LB.loc()],
["Repair method", "NICE: open repair default; EVAR for hostile abdomen; EVAR or conservative if unfit " + r(1) + "; Merck: surgery or stent graft " + r(2)],
["Ruptured AAA resuscitation", "Restrictive fluids (permissive hypotension) during transfer " + r(1) + " " + LB.exp("TARGET BP NOT STATED")],
["Heart rate target in dissection", "Merck: 60–80/min " + r(3) + "; British and Irish Hypertension Society: under 60/min " + r(6)],
["IV labetalol dose in dissection", "Italian Society of Hypertension: 20 mg, then 20–80 mg every 10 min, total 300 mg " + r(5) + "; British and Irish Hypertension Society: usually 50 mg over 1–2 min, repeat within 5 min if needed, total 200 mg " + r(6) + ". This guide starts with the smaller 20 mg dose"]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<h3>AAA ${r(2)}</h3>
<ul>
<li>Usually silent; incidental on ultrasound/CT. Deep boring low back pain; pulsatile mass (small aneurysms often impalpable); bruit.</li>
<li>Rupture: abdominal or back pain, hypotension, tachycardia, sometimes after minor strain; ~50% die even after reaching hospital.</li>
<li>Embolism to legs (acute limb ischaemia), kidneys, bowel ${P("pad-adult", "PAD")}.</li>
</ul>
<h3>Dissection ${r(3)}</h3>
<ul>
<li>Abrupt excruciating tearing chest or interscapular pain, migrating; syncope in up to 20%.</li>
<li>Pulse deficit (20–30%), arm BP difference &gt;30 mmHg, AR murmur, tamponade, left pleural effusion.</li>
<li>Malperfusion: stroke, MI (often inferior), gut ischaemia, AKI, paraplegia, cold limb.</li>
</ul>
<h3>The typical patient</h3>
<p>A 58-year-old hypertensive man has sudden tearing pain between the shoulder blades; right arm BP 170/90, left 125/80; CXR wide mediastinum. → CT angiogram: Stanford B dissection. ICU, IV beta-blocker to HR 60–80, SBP ≤120, opioid analgesia; endovascular repair only if complicated ${r(3)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Acute coronary syndrome", "ECG/troponin; but dissection can cause inferior MI — check pulses/AR before thrombolysis " + r(3) + " " + P("acs-adult", "ACS")],
["Renal colic", "Older first presentation of 'colic' — exclude AAA " + LB.exp("STANDARD") + " " + P("stones-adult", "Stones")],
["Pulmonary embolism", "Hypoxia, DVT " + P("vte-adult", "VTE")],
["Pericarditis", "Positional pain, rub " + P("pericarditis-adult", "Pericarditis")],
["Perforated ulcer / pancreatitis", "Peritonism, free air, lipase " + P("acute-abdomen-adult", "Acute abdomen")],
["Mechanical back pain", "No shock, mobile " + P("lbp-adult", "Low back pain")]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>AAA: abdominal ultrasound (diagnosis and surveillance); CT if symptomatic/for planning ${r(1)} ${r(2)}.</li>
<li>Dissection: CXR (wide mediastinum, effusion), ECG, troponin; <b>CT angiography</b> first line; TEE at bedside if unstable; MRA in stable/chronic ${r(3)}.</li>
<li>Bloods: FBC, group and cross-match (4–6 units if surgery likely), renal function, lactate/LDH (gut involvement) ${r(3)}.</li>
<li>Echo for aortic regurgitation; early cardiothoracic/vascular surgeon ${r(3)}.</li>
</ul>
` },

{ id: "staging", title: "Aortic decision helper", html: `<div class="calc" data-calc="aortahelp"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Ruptured / symptomatic AAA ${r(1)} ${r(2)}</h3>
<ul>
<li>Large-bore access, cross-match, call vascular team; permissive hypotension (restrict fluids) during transfer; leave within 30 minutes of acceptance.</li>
<li>Cardiac arrest or persistent loss of consciousness with confirmed rupture: survival negligible — consider end-of-life care ${r(1)} ${P("palliative-care", "Palliative care")}.</li>
</ul>
<h3>Asymptomatic AAA ${r(1)}</h3>
<ul>
<li>Stop smoking; control BP ${P("htn-adult", "Hypertension")}; cardiovascular risk reduction (statin, antiplatelet) ${LB.exp("STATIN/ASPIRIN STANDARD, NOT IN NG156 TEXT READ")}.</li>
<li>Ultrasound surveillance; refer 3.0–5.4 cm (12 weeks), ≥5.5 cm (2 weeks).</li>
<li>Repair if symptomatic, ≥5.5 cm, or &gt;4.0 cm and grown &gt;1 cm in a year — open repair by default; EVAR for hostile abdomen; EVAR or conservative if unfit.</li>
</ul>
<h3>Acute dissection ${r(3)}</h3>
<ul>
<li>ICU, arterial line, urinary catheter; intubate if unstable; IV opioid for pain.</li>
<li>Target HR 60–80 and SBP ≤120 (lowest that keeps brain, heart, kidneys perfused): IV beta-blocker first (metoprolol, esmolol, ${dr("labetalol")}); verapamil/diltiazem if beta-blocker not tolerated.</li>
<li><b>IV labetalol dose</b> (vial 5 mg/mL): 20 mg = 4 mL slowly, then 20–80 mg (4–16 mL) every 10 min until the targets are met; total not over 300 mg (60 mL = 3 vials). Or infusion 0.5–2 mg/min ${r(5)}. Not in asthma, second or third degree heart block, bradycardia or systolic heart failure ${r(5)}.</li>
<li>If SBP still &gt;110: nitroprusside infusion — <b>never a vasodilator without beta-blockade</b> (reflex tachycardia worsens shear stress).</li>
<li>Type A → urgent surgery (mortality ~20%). Type B → medical; endovascular repair if malperfusion, persistent pain/hypertension, expansion, extension or rupture.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("metoprolol"), "First-line HR/BP control in dissection (IV in source) " + r(3), "Tablets listed " + r(4)],
[dr("labetalol"), "IV alpha+beta blocker for dissection " + r(3) + ": 20 mg (4 mL), then 20–80 mg every 10 min, total 300 mg " + r(5), "5 mg/mL, 20 mL vial (NRH, RRH, DH) " + r(4)],
["Esmolol", "Short-acting IV beta-blocker " + r(3), "Not found"],
["Diltiazem / verapamil", "If beta-blocker not tolerated " + r(3), "Diltiazem inj., verapamil tab. listed " + r(4)],
["Sodium nitroprusside", "Add-on after beta-blockade if SBP &gt;110 " + r(3), "Listed " + r(4)],
[dr("morphine"), "Pain control " + r(3) + " " + LB.exp("OPIOID CHOICE STANDARD"), LB.exp("CHECK NEML ENTRY")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Marfan / Ehlers-Danlos / Loeys-Dietz:</b> dissection at 20–40 y; surgery for acute distal dissection in Marfan ${r(2)} ${r(3)}.</li>
<li><b>Pregnancy/postpartum:</b> rare coronary/carotid dissections ${r(3)}.</li>
<li><b>Women ≥70 with risk factors:</b> consider ultrasound ${r(1)}.</li>
<li><b>Fever + aneurysm:</b> mycotic aneurysm — blood cultures, specialist ${r(2)} ${P("endocarditis-adult", "Endocarditis")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["70-y smoker, 'renal colic', BP 85/50", "Bedside ultrasound for AAA; call vascular; restrict fluids " + r(1) + " " + r(2)],
["Chest pain, inferior ST elevation, new diastolic murmur", "Think type A dissection before thrombolysis — CT angiogram " + r(3)],
["Dissection, HR 110 on nitroprusside alone", "Stop/hold vasodilator; start IV beta-blocker first " + r(3)],
["Dissection with sudden leg weakness", "Spinal malperfusion — urgent surgical/endovascular team " + r(3)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Rupture (AAA ~50% hospital mortality), distal embolism, DIC; dissection — tamponade, aortic regurgitation, heart failure, stroke, MI, mesenteric/renal ischaemia, paraplegia, limb ischaemia ${r(2)} ${r(3)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>AAA: ultrasound surveillance at screening-programme intervals ${r(1)} ${LB.exp("INTERVALS NOT IN NG156 TEXT")}; imaging after EVAR ${r(1)}.</li><li>Dissection: serial imaging to monitor progression; lifelong BP control ${r(3)}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Suspected acute aortic emergency", [F.s("ABC, two large IV lines, cross-match, BP both arms, pulses"), F.a, F.d("Shock + abdominal/back pain + AAA?"), F.a, F.b([["Yes", F.s("Ruptured AAA: permissive hypotension, vascular transfer <30 min")], ["Chest/back tearing pain", F.s("CXR, ECG, CT angiogram; IV labetalol to HR 60–80, SBP ≤120")]]), F.a, F.e("Type A → surgery; type B → medical ± endovascular")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing renal colic in an older smoker", "Missed leaking AAA", "Ultrasound the aorta " + LB.exp("STANDARD")],
["Aggressive fluids in rupture", "More bleeding", "Permissive hypotension " + r(1)],
["Nitroprusside before beta-blocker", "Raises shear stress", "Beta-block first " + r(3)],
["Thrombolysis for 'MI' with pulse deficit", "Fatal in dissection", "Check pulses, AR, mediastinum " + r(3)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Diameter defining an AAA?", "3 cm or more.")}
${qa("Intern/MO", "BP and HR targets in acute dissection?", "SBP ≤120 mmHg, HR 60–80/min.")}
${qa("Registrar", "NICE repair thresholds for asymptomatic AAA?", "≥5.5 cm, or >4.0 cm and grown >1 cm in a year.")}
${qa("Specialist", "Indications for endovascular repair in type B dissection?", "Malperfusion, persistent pain/hypertension, rapid expansion, extension, rupture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Abdominal aortic aneurysm: diagnosis and management (NG156), Recommendations. <a href="https://www.nice.org.uk/guidance/ng156/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional. Abdominal aortic aneurysms. Dec 2024. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/abdominal-aortic-aneurysms-aaa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional. Aortic dissection. Dec 2024. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/aortic-dissection" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-5">Mancusi C, Basile C, Fucile I, et al. Aortic remodeling in patients with arterial hypertension: position paper from the Heart and Hypertension Working Group of the Italian Society of Hypertension. High Blood Press Cardiovasc Prev 2025;32:255–273. <a href="https://doi.org/10.1007/s40292-025-00710-3" target="_blank" rel="noopener">doi:10.1007/s40292-025-00710-3</a></li>
<li id="ref-6">Kulkarni S, Glover M, Kapil V, et al. Management of hypertensive crisis: British and Irish Hypertension Society position document. J Hum Hypertens 2023;37:863–879. <a href="https://doi.org/10.1038/s41371-022-00776-9" target="_blank" rel="noopener">doi:10.1038/s41371-022-00776-9</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["NICE NG156", "<span class='pass'>Read</span>", "1.1–1.5"], ["Merck AAA + dissection", "<span class='pass'>Read</span>", "Dec 2024"], ["Thoracic aneurysm", "<span class='unv'>Not covered</span>", "—"], ["Labetalol on NEML 2025", "<span class='pass'>Corrected</span>", "5 mg/mL injection, NRH/RRH/DH"], ["IV labetalol dose", "<span class='pass'>Read</span>", "Two position papers"], ["Other IV drug doses", "<span class='unv'>Not in source</span>", "Not given"]], "qc")}` }
]
});
})();
