/* Raynaud phenomenon (primary and secondary). NEW disease (batch N-39, 5 Dec 2026). Scleroderma page covers SSc-related Raynaud.
   Sources read directly: Merck Manual Professional — Raynaud phenomenon (Jones, Jul 2025: vasospasm of digits with cold or emotional
   stress; pallor, cyanosis, then erythema; prevalence ~3–5%, women and younger people; primary 80–90%; secondary causes — systemic
   rheumatic disease, hypothyroidism, cold agglutinins, polycythaemia, carcinoid, carpal tunnel, frostbite, vibration, thoracic outlet,
   beta-blockers, cocaine, ergots, nicotine, sympathomimetics; not proximal to MCP joints; middle 3 fingers, rarely thumb; primary
   features — onset < 40, mild symmetric, no necrosis, ANA negative or < 1:40; secondary — onset > 40, severe painful asymmetric,
   ischaemic lesions; acrocyanosis is persistent; tests ESR/CRP, ANA, anti-DNA, RF, anticentromere, anti-CCP, anti-Scl-70; treatment
   cold avoidance, smoking cessation, biofeedback; long-acting dihydropyridine CCB (extended-release nifedipine, amlodipine, felodipine)
   first-line; alternatives topical nitrates, sildenafil, ARBs, fluoxetine; beta-blockers, clonidine, ergots contraindicated; ulcers —
   antibiotics, analgesia, debridement; IV prostaglandins for severe ischaemia; sympathectomy controversial).
   Klein-Weigel et al., Dtsch Arztebl Int 2021 (full text via aerzteblatt.de: white phase required by ESVM definition; attacks average
   20 min; transition from apparent primary to secondary ~10% over 10 years; primary-care probability of secondary 10–20%; red flags for
   systemic sclerosis — puffy fingers, specific antibodies, abnormal capillaroscopy; negative ANA and no occlusion → 2% developed CTD;
   ANA PPV ~30%, capillaroscopy PPV 47%; childhood onset rare and points to secondary; tumour screen if B symptoms or new onset in old
   age; Raynaud diary; drug treatment not needed for infrequent mild attacks; CCBs reduce attack frequency (about 1/day to 1 every 2
   days); high trial doses e.g. nifedipine 20 mg 2–3 times daily limited by hypotension, oedema, palpitations, constipation; losartan,
   fluoxetine small studies; PDE-5 inhibitors and iloprost mainly in systemic sclerosis). Bhutan: STG 2024 no Raynaud section (cold
   injury in hypothermia section). NEML 2025: nifedipine 20 mg SR, amlodipine, losartan, fluoxetine 20 mg, sildenafil not listed. */
registerPage({
id: "raynaud-phenomenon",
title: "Raynaud Phenomenon",
subtitle: "Fingers (sometimes toes, nose or ears) turn white, then blue, then red with cold or stress, and recover on warming. Most cases are primary and harmless: young, symmetrical, no ulcers, normal ANA. Onset after 40, one-sided or severe attacks, finger ulcers, puffy fingers or a positive ANA suggest a secondary cause such as systemic sclerosis. Keep the whole body warm, stop smoking and stop vasoconstricting drugs; nifedipine for frequent attacks",
age: "Adolescents and adults (childhood onset is rare — think secondary)", specs: ["rheum", "medicine", "cardio", "derm"],
keywords: ["Raynaud", "Raynaud's phenomenon", "Raynaud disease", "Raynaud syndrome", "white fingers", "fingers turn white in cold", "blue fingers cold", "vasospasm fingers", "cold hands", "digital ulcers", "nailfold capillaroscopy", "vibration white finger", "nifedipine Raynaud", "secondary Raynaud", "acrocyanosis"],
related: ["scleroderma-ctd", "sle-adult", "hypothermia-frostbite", "headache-adult", "thyroid-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Raynaud phenomenon is a reversible spasm of the small arteries of the fingers or toes, set off by cold or emotional stress. The fingers turn sharply <b>white</b>, then <b>blue</b>, then <b>red</b> as blood returns (Merck; Klein-Weigel).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>How common</h4><p>About 3–5% of people; more women and younger people (Merck).</p></div>
<div><h4>Primary (80–90%)</h4><p>Onset under 40, both hands, mild, no ulcers, ANA negative.</p></div>
<div><h4>Secondary</h4><p>Systemic sclerosis, lupus, other connective tissue disease, drugs, vibration tools, smoking.</p></div>
<div><h4>Check</h4><p>History, pulses, skin and nails; ANA; specialist capillaroscopy if features suggest secondary.</p></div>
<div><h4>Treat</h4><p>Warm whole body, gloves, no smoking, stop triggering drugs; <b>nifedipine</b> (long-acting) if attacks are frequent.</p></div>
<div><h4>Urgent</h4><p>Finger ulcers, gangrene or a persistently white painful finger → same-day specialist care.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no Raynaud section. NEML 2025 has <b>nifedipine 20 mg sustained-release</b> (DH level), amlodipine, losartan and fluoxetine; sildenafil and topical nitrates for this use are not listed. Cold winters at altitude and outdoor work make cold protection important: gloves, warm socks, a hat and warm core clothing. ANA testing is available at referral hospitals; nailfold capillaroscopy needs a rheumatology or dermatology service. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Features"], [
["Primary (Raynaud disease)", "No underlying disease; 80–90% of cases; begins young; benign (Merck)"],
["Secondary (Raynaud syndrome)", "Due to another disorder; 10–20% at first presentation; about 10% of apparently primary cases become secondary over 10 years (Klein-Weigel)"]])}
${tbl(["Secondary cause group", "Examples (Merck)"], [
["Systemic rheumatic disease", "Systemic sclerosis, lupus, Sjögren disease, mixed CTD, myositis, rheumatoid arthritis"],
["Medicines and substances", "Beta-blockers, ergots, nicotine, cocaine, sympathomimetics (some migraine drugs)"],
["Occupational and trauma", "Vibrating tools (hand-arm vibration), frostbite"],
["Vascular and neurological", "Thoracic outlet syndrome, carpal tunnel syndrome"],
["Blood and endocrine", "Cold agglutinin disease, polycythaemia vera, hypothyroidism"],
["Cancer", "Carcinoid, paraneoplastic syndrome"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("A Raynaud attack", [F.s("Cold or emotional stress"), F.a, F.e("Exaggerated sympathetic (alpha-2) vasoconstriction of digital arteries"), F.a, F.e("White: no blood flow"), F.a, F.e("Blue: deoxygenated blood"), F.a, F.ok("Red: reactive hyperaemia on rewarming")])}
<p>Attacks last about 20 minutes on average (Klein-Weigel) but can last minutes to hours (Merck). In primary disease tissue loss is rare; in secondary disease fixed narrowing of the arteries adds to spasm and causes ulcers and gangrene.${r(1)}${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "Klein-Weigel 2021", "This guide"], [
["Colour change needed for diagnosis", "Biphasic white and blue (pallor or duskiness in dark skin)", "White phase required (ESVM); some accept blue alone", "Ask for clear-cut white or blue fingers with cold"],
["Who needs specialist follow-up", "Evaluate for underlying disorder", "Very likely primary cases (young, normal antibodies and capillaroscopy) need none; specific antibodies or abnormal capillaroscopy → review every 2–3 years", "Refer if any secondary feature"],
["Drug choice", "Long-acting dihydropyridine CCB first", "CCB modest benefit; adverse effects limit high doses", "Nifedipine SR (NEML) only if attacks are frequent or disabling"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Coldness, numbness, tingling or burning pain with <b>sharply demarcated colour change</b> of one or more digits on cold, stress or vibration (Merck).${r(1)}</li>
<li>Usually the <b>middle 3 fingers</b>, rarely the thumb; never above the knuckles (MCP joints); often symmetrical.</li>
<li>Rewarming restores colour and feeling.</li>
<li>Secondary disease: severe, painful, asymmetric attacks; fingertip ulcers or pits; puffy fingers; skin thickening; joint pain, rash, dry eyes and mouth, swallowing problems.</li>
</ul>
${tbl(["Suggests primary", "Suggests secondary (Merck)"], [
["Onset < 40 years", "Onset > 40 years (or in childhood — Klein-Weigel)"],
["Mild, symmetric, both hands", "Severe, painful, asymmetric or one hand"],
["No ulcers or gangrene", "Ischaemic ulcers, pits, gangrene"],
["ANA negative or low (< 1:40)", "Positive ANA or specific antibodies"],
["No other symptoms", "Features of connective tissue disease, smoking, vibration, drugs"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Acrocyanosis", "Persistent blue hands, not easily reversed, no pain or ulcers (Merck)"],
["Chilblains (perniosis)", "Itchy or painful red-purple swellings after cold, lasting days"],
["Frostbite", "Tissue injury after freezing exposure"],
["Arterial embolism or occlusion", "Sudden, one-sided, persistent pallor, absent pulse"],
["Thoracic outlet syndrome", "One arm, symptoms with arm position"],
["Normal cold hands", "No sharp colour demarcation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>History and examination</b>: pulses, Allen test, fingertip ulcers or pits, nailfolds, skin thickening, joints (Merck; Klein-Weigel).${r(1)}${r(2)}</li>
<li><b>ANA</b>: negative ANA with no artery occlusion makes later connective tissue disease unlikely (2% in one cohort); positive ANA alone has a low positive predictive value (about 30%), so follow with specific antibodies (Klein-Weigel).</li>
<li>If secondary is suspected: ESR or CRP, full blood count, anti-centromere, anti-Scl-70, anti-dsDNA, rheumatoid factor and anti-CCP, thyroid function (Merck).</li>
<li><b>Nailfold capillaroscopy</b> (specialist): normal capillaries argue against systemic sclerosis; giant capillaries, haemorrhages and loss of capillaries suggest it (Klein-Weigel).</li>
<li>Vascular studies (digital pressures, Doppler) for one-sided or fixed ischaemia; cancer screen if weight loss, fever or night sweats, or new onset in old age (Klein-Weigel).</li>
</ul>
` },

{ id: "staging", title: "Primary or secondary? tool", html: `
<p>Tick the features present; the tool flags features of secondary Raynaud and suggests next steps (Merck; Klein-Weigel).</p>
<div class="calc" data-calc="raynaudcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>For everyone (Merck; Klein-Weigel)</h4>
<ol>
<li><b>Keep warm</b>: gloves, warm socks, hat and warm core clothing; warm the hands at the first sign of an attack. Protect from cold, wet and wind.${r(1)}${r(2)}</li>
<li><b>Stop smoking</b> — nicotine is a common, overlooked trigger.</li>
<li><b>Stop or switch triggering drugs</b>: beta-blockers, ergots, some migraine medicines, decongestants and other sympathomimetics, cocaine.</li>
<li>Stress-related attacks: relaxation, biofeedback or counselling.</li>
<li>Keep a <b>Raynaud diary</b> (number, length and severity of attacks) to judge treatment (Klein-Weigel).</li>
</ol>
<h4>Medicines — only if attacks are frequent or disabling</h4>
<p>Infrequent mild attacks need no drug (Klein-Weigel). First choice is a long-acting dihydropyridine calcium channel blocker: <b>extended-release nifedipine</b> or amlodipine (Merck). Expect fewer attacks rather than none (about one a day reduced to about one every 2 days in trials) (Klein-Weigel). Alternatives if not tolerated: losartan, fluoxetine, topical nitrate, sildenafil (Merck).</p>
<h4>Secondary Raynaud and ulcers</h4>
<p>Treat the underlying disease. Ulcers need wound care, antibiotics if infected, and analgesia; severe ischaemia may need IV prostaglandin (iloprost) in hospital (Merck). Refer urgently.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
[dr("nifedipine") + " (NEML 20 mg SR)", "First-line, extended-release (Merck); trials used up to 20 mg 2–3 times daily (Klein-Weigel)", "Headache, flushing, ankle swelling, low BP, palpitations, constipation"],
[dr("amlodipine"), "Alternative long-acting CCB (Merck)", "Ankle swelling"],
[dr("losartan"), "If CCB not tolerated (Merck; small trial — Klein-Weigel)", "Low BP, dizziness; avoid in pregnancy"],
[dr("fluoxetine"), "If CCB not tolerated (Merck; small trial — Klein-Weigel)", "Weak evidence"],
[dr("sildenafil"), "Mainly systemic sclerosis with digital ulcers (Klein-Weigel)", "Not with nitrates; not NEML for this use"],
["Beta-blockers, clonidine, ergots", "<b>Avoid</b> — worsen vasospasm (Merck)", "Review migraine and BP medicines"]])}
<p>Exact dosing and titration: see each drug card.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Onset in childhood is rare and points to a secondary cause — refer (Klein-Weigel)"],
["Onset after 40 or older age", "Secondary more likely; screen for cancer if B symptoms (Klein-Weigel)"],
["Pregnancy", "Non-drug measures; avoid losartan"],
["Migraine", "Raynaud is common in migraine; some migraine drugs worsen it (Klein-Weigel)"],
["Vibration-tool workers", "Hand-arm vibration syndrome — occupational review"],
["Smokers", "Stop smoking (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["22-year-old woman, white fingers in winter, normal exam, ANA negative", "Primary Raynaud; warmth and reassurance; no specialist follow-up needed (Klein-Weigel)"],
["48-year-old with new Raynaud, puffy fingers and heartburn", "Red flags for systemic sclerosis — ANA, specific antibodies, rheumatology"],
["Hypertensive patient started on atenolol, now Raynaud", "Switch to a dihydropyridine CCB"],
["Painful black fingertip", "Urgent hospital review — critical ischaemia"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Digital ulcers, pits and infection (mainly secondary)</li><li>Gangrene and finger loss (secondary, rare in primary — Merck)</li><li>Medicine side effects (hypotension, oedema)</li><li>Missed underlying connective tissue disease</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Primary Raynaud with no warning features: no routine specialist follow-up; return if attacks worsen or fingers swell (Klein-Weigel). Specific antibodies or abnormal capillaroscopy without disease: specialist review every 2–3 years (Klein-Weigel). Review drug benefit with the diary.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Raynaud attack — white phase", src: "images/raynaud-fingers.jpg", mod: "Clinical photograph", ctx: "Hand after cold exposure", loc: "Index, middle and ring fingers", find: "Sharply demarcated pallor of three fingers; thumb and little finger spared; dusky red hand", interp: "Typical demarcated white (ischaemic) phase of Raynaud phenomenon affecting the middle digits", by: "Jmesy", page: "https://commons.wikimedia.org/wiki/File:3_finger_raynauds.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cold-induced finger colour change", [F.d("Ulcer, gangrene or persistent ischaemia?"), F.a, F.b([["Yes", F.e("Urgent specialist / hospital")], ["No", F.d("Any secondary feature? (onset > 40 or in child, asymmetric, puffy fingers, CTD symptoms, positive ANA)")]]), F.a, F.b([["Yes", F.e("Bloods + specific antibodies; rheumatology; capillaroscopy")], ["No", F.ok("Primary: warmth, no smoking, stop triggers; nifedipine SR if frequent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing a beta-blocker", "Worsens vasospasm", "Use a dihydropyridine CCB for BP"],
["Warming only the hands", "Whole-body cold triggers attacks", "Core warmth too"],
["Ignoring new Raynaud after 40", "Missed systemic sclerosis or cancer", "Check secondary features"],
["Drug treatment for rare mild attacks", "Side effects without benefit", "Non-drug measures"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic colour sequence?", "White (pallor) → blue (cyanosis) → red (reactive hyperaemia).")}
${qa("Intern/MO", "Four features of primary Raynaud?", "Onset under 40, mild symmetric attacks, no ulcers or gangrene, ANA negative or low, no other cause.")}
${qa("Intern/MO", "First-line drug?", "A long-acting dihydropyridine calcium channel blocker such as extended-release nifedipine.")}
${qa("Specialist", "Which two tests best predict progression to systemic sclerosis?", "Scleroderma-specific antibodies and abnormal nailfold capillaroscopy, especially together.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Jones WS. Raynaud phenomenon. Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/peripheral-arterial-disorders/raynaud-syndrome" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Klein-Weigel P, Sander O, Reinhold S, Nielitz J, Steindl J, Richter JG. Raynaud's phenomenon: a vascular acrosyndrome that requires long-term care. Dtsch Arztebl Int 2021;118:273-80. <a href="https://doi.org/10.3238/arztebl.m2021.0023" target="_blank" rel="noopener">doi:10.3238/arztebl.m2021.0023</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Full chapter"],
["Klein-Weigel 2021", "<span class='pass'>Read directly</span>", "Full text (aerzteblatt.de)"],
["Primary vs secondary features", "<span class='pass'>2 sources</span>", "Merck + Klein-Weigel"],
["Nifedipine dose", "<span class='unv'>Not read</span>", "Trial dose from Klein-Weigel only; Merck gives no dose — use drug card"],
["Follow-up interval 2–3 years", "<span class='unv'>Not read</span>", "Klein-Weigel authors' opinion only"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "raynaudcheck"]], "qc")}` }
]
});
