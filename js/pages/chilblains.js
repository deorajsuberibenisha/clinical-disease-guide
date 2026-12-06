/* Chilblains (pernio) and other non-freezing cold injuries (frostnip, immersion/trench foot). NEW disease (batch N-61, 6 Dec 2026).
   Sources read: Bhutan STG 2024 — hypothermia/frostbite content (this guide's hypothermia-frostbite page); no chilblains section;
   NEML 2025 (nifedipine 20 mg SR at DH; betamethasone dipropionate 0.05%; amitriptyline, gabapentin). Merck Manual Professional,
   Nonfreezing Tissue Injuries (Aug 2026: frostnip — cheeks/ears/nose, rewarm; immersion (trench) foot — wet cold < 15 °C, numb,
   red then pale, oedematous; on rewarming hyperaemia and hyperalgesia 6–10 weeks; ulcer/eschar; autonomic dysfunction; prevention —
   rotate out of wet cold, loose boots, dry feet, change socks; treat hypothermia/frostbite first, passive rewarming, elevation,
   sterile dressings; chronic pain amitriptyline then gabapentin; chilblains — damp non-freezing cold, erythema, swelling, pain,
   itch, blisters/ulcers; fingers, pretibial; self-limited, recurs; women; Raynaud, lupus; keep warm/dry, avoid nicotine; nifedipine,
   topical steroids most used; pentoxifylline, tadalafil). DermNet, Chilblains (Feb 2021: young–middle-aged women; risk factors
   smoking, low BMI, outdoor workers incl. farmers, marrow disorders, CTD (chilblain lupus), Raynaud, family; late winter/spring;
   COVID toes; fingers, toes, ears; > 24 h; itch/burning, swelling, red-purple; blistering/ulceration; Mayo criteria — major: acral
   redness/swelling ≥ 24 h; minor ≥ 1: cooler months, histology, improves with warming; secondary work-up FBC, ANA, RF, aPL,
   complement, SPEP, cold agglutinins, cryoglobulins; prevention measures; topical nitroglycerine 0.2%, betamethasone valerate 0.1%
   twice daily; nifedipine 20–60 mg/day; pentoxifylline; resolve 1–3 weeks, may recur). */
registerPage({
id: "chilblains",
title: "Chilblains (Pernio) & Non-Freezing Cold Injury",
subtitle: "Itchy, burning, red-purple swellings on the fingers, toes or ears that appear hours after exposure to damp cold that is not freezing — very common in Bhutan's winters. They settle in 1–3 weeks with warmth and dryness; nifedipine helps severe or recurrent cases. Persistent or unusual chilblains can signal lupus. Feet kept wet and cold for days can develop 'trench foot'.",
age: "Children to adults; women more often; outdoor workers", specs: ["derm", "medicine", "emerg"],
keywords: ["chilblains", "pernio", "perniosis", "itchy red swollen toes in winter", "cold fingers swelling", "chilblain lupus", "trench foot", "immersion foot", "non-freezing cold injury", "frostnip", "COVID toes", "nifedipine chilblains"],
related: ["raynaud-phenomenon", "hypothermia-frostbite", "sle-adult", "sarcoidosis", "complex-regional-pain-syndrome"],
updated: "6 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chilblains are tender, itchy acral swellings after damp, non-freezing cold — a localised vasculitis that usually resolves in 1–3 weeks (DermNet; Merck).${r(2)}${r(3)}</p>
<div class="glance">
<div><h4>Looks like</h4><p>Red-purple swollen bumps on fingers, toes, ears; itch or burning.</p></div>
<div><h4>Timing</h4><p>Appear hours after cold, last &gt; 24 h; late winter/spring.</p></div>
<div><h4>Risk</h4><p>Women, smokers, thin people, farmers/outdoor workers, Raynaud, lupus.</p></div>
<div><h4>Treat</h4><p>Warm and dry; stop smoking; topical steroid for itch.</p></div>
<div><h4>Severe/recurrent</h4><p>${dr("nifedipine")} 20–60 mg daily (DermNet).</p></div>
<div><h4>Check</h4><p>Older patient or persistent → lupus and blood disorders.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chilblains are common in Bhutan's cold, damp winters — especially in schoolchildren, farmers and people in unheated homes. Warm dry socks and gloves, dry footwear and heated sleeping areas prevent them. ${dr("nifedipine")} 20 mg SR is on the NEML (district hospitals). For freezing injury see the hypothermia and frostbite page.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Injury", "Detail (Merck; DermNet)"], [
["Chilblains (pernio)", "Damp non-freezing cold; fingers, toes, ears, shins; self-limited; may recur each winter"],
["Chilblain lupus", "Chilblains with lupus — persistent, scarring"],
["Frostnip", "Cheeks, ears, nose numb, red, swollen; no ice crystals; rewarm"],
["Immersion (trench) foot", "Prolonged wet cold below 15 °C; nerves and microvessels injured"],
["'COVID toes'", "Chilblain-like toes after COVID-19, often without cold (DermNet)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Chilblains", [F.s("Damp cold"), F.a, F.e("Prolonged vasoconstriction; abnormal vascular reaction"), F.a, F.e("Hypoxaemia, lymphocytic vasculitis"), F.a, F.e("Red-purple swelling, itch, burning; blisters/ulcers if severe")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Nifedipine", "Commonly used; limited data (Merck)", "20–60 mg/day hastens healing, reduces relapse (DermNet)", "For severe or recurrent cases"],
["Topical", "Topical glucocorticoids (Merck)", "Betamethasone valerate 0.1% BD; nitroglycerine 0.2% (DermNet)", "Topical steroid for itch"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Site", "Fingers, toes, ears; thighs in horse riders (DermNet)"],
["Lesion", "Blanchable red-purple swelling, itch, burning pain"],
["Duration", "> 24 h; resolve 1–3 weeks"],
["Severe", "Blisters, erosions, ulcers"],
["Trench foot", "Numb, then pale, swollen, cold foot; on rewarming red, hot, painful for weeks (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue (DermNet)"], [
["Frostbite", "Freezing exposure; hard white tissue"],
["Raynaud phenomenon", "Episodic white-blue-red colour change, minutes"],
["Chilblain lupus / SLE", "Persistent, other lupus features"],
["Lupus pernio (sarcoidosis)", "Nose, cheeks, persistent violaceous"],
["Vasculitis, cryoglobulinaemia", "Systemic features, purpura"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When (DermNet)"], [
["None", "Typical young patient"],
["FBC, ANA, RF, antiphospholipid antibodies, complement, protein electrophoresis", "Older, persistent, atypical, systemic symptoms"],
["Cold agglutinins, cryoglobulins", "Children; suspected cold diseases"],
["Skin biopsy", "Uncertain diagnosis"],
["Nailfold capillaroscopy", "Suspected connective tissue disease"]])}
` },

{ id: "staging", title: "Mayo criteria helper", html: `
<div class="calc" data-calc="chilcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Chilblains (Merck; DermNet)</h4>
<ul><li>Keep warm and dry: gloves, socks, warm dry rooms, dry footwear; warm hands in water before going out; exercise.</li>
<li>Stop smoking and other vasoconstrictors.</li>
<li>Itch/pain: topical steroid (betamethasone valerate 0.1% twice daily, or NEML betamethasone dipropionate sparingly).</li>
<li>Severe or recurrent: ${dr("nifedipine")} 20–60 mg daily during the cold season (DermNet); pentoxifylline or tadalafil are alternatives (Merck).</li>
<li>Do not rub or rapidly heat with fire or hot water.</li>
<li>Ulcers: clean dressings; watch for infection.</li></ul>
<h4>Immersion (trench) foot (Merck)</h4>
<ul><li>Treat hypothermia/frostbite first; passive rewarming at room temperature; elevate; sterile dressings.</li>
<li>Persistent neuropathic pain: ${dr("amitriptyline")}, then ${dr("gabapentin")}.</li>
<li>Prevent: rotate out of wet cold, loose boots, dry feet, change socks often.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Notes"], [
[dr("nifedipine"), "20–60 mg daily (DermNet)", "NEML 20 mg SR (DH); headache, flushing, low BP"],
["Betamethasone valerate 0.1%", "Twice daily (DermNet)", "NEML has dipropionate 0.05%"],
["Topical nitroglycerine 0.2%", "Option (DermNet)", "Not on NEML"],
[dr("amitriptyline"), "Trench-foot neuropathic pain", "Merck"],
[dr("gabapentin"), "If amitriptyline fails", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Schoolchildren in cold classrooms", "Warm dry clothing; heated rooms"],
["Farmers, outdoor workers", "Occupational risk (DermNet)"],
["Women with Raynaud or lupus", "Screen if persistent (Merck; DermNet)"],
["Older adults, first episode", "Look for underlying cause (DermNet)"],
["Soldiers, trekkers, flood victims", "Trench foot prevention"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child with itchy purple toes each winter", "Warm dry socks, heated sleeping room; steroid cream"],
["Young woman, chilblains all winter + joint pains + mouth ulcers", "Chilblain lupus — ANA, rheumatology"],
["Trekker's feet wet for 3 days, numb and swollen", "Trench foot — rewarm passively, elevate, dressings"],
["Recurrent ulcerating chilblains", "Nifedipine through winter"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Blisters, ulcers, infection", "Severe chilblains (DermNet)"],
["Chronic recurrence", "Each winter"],
["Chronic neuropathic pain, hyperhidrosis, cold sensitivity", "Trench foot (Merck)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Usually none. Review persistent (beyond the cold season), ulcerating or atypical cases and screen for lupus or blood disorders.</p>` },

{ id: "images", title: "Images", html: `
${F.chart("Prevention (DermNet)", [F.s("Avoid damp cold; dry warm clothing"), F.a, F.e("Gloves, socks, keep rooms warm and dry"), F.a, F.e("Exercise; warm hands before going out"), F.a, F.ok("Stop smoking")])}
<p>No licensed clinical photographs were added for this page.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red swollen fingers/toes after cold", [F.d("Frozen, hard white tissue?"), F.a, F.b([["Yes", F.e("Frostbite — see that page")], ["No", F.d("Mayo criteria met?")]]), F.a, F.ok("Warm, dry, steroid cream; nifedipine if severe"), F.a, F.e("Atypical/persistent → lupus screen")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Warming at the fire / hot water", "Worse pain, burns", "Gradual warming"],
["Missing chilblain lupus", "Untreated SLE", "Screen persistent or older cases"],
["Ignoring smoking", "Recurrence", "Cessation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical timing of chilblains?", "Hours after damp non-freezing cold; last > 24 h; settle in 1–3 weeks.")}
${qa("Intern/MO", "Drug for severe recurrent chilblains?", "Nifedipine 20–60 mg daily (DermNet).")}
${qa("Specialist", "Temperature threshold for immersion foot?", "Prolonged wet cold below about 15 °C (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Nonfreezing Tissue Injuries. Aug 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/cold-injury/nonfreezing-tissue-injuries" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Tang GT, Nixon R, Oakley A. Chilblains. DermNet. Feb 2021. <a href="https://dermnetnz.org/topics/chilblains" target="_blank" rel="noopener">dermnetnz.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No chilblains section; nifedipine on NEML"],
["Merck nonfreezing injuries", "<span class='pass'>Read directly</span>", "Aug 2026"],
["DermNet chilblains", "<span class='pass'>Read directly</span>", "Feb 2021"],
["Nifedipine use", "<span class='pass'>2 sources</span>", "Merck (no dose) + DermNet 20–60 mg"],
["Calculator", "<span class='pass'>Tested</span>", "chilcheck"]], "qc")}` }
]
});
