/* Fitness to fly (medical advice for air travel) — NEW (batch N-166, 22 Dec 2026). Related: travel-medicine, copd-adult, pneumothorax-adult, hf-adult, acs-adult, anaemia-adult, vte-adult, altitude-adult, jet-lag, motion-sickness, sickle-cell-disease, ild-adult. Sources (search summaries): UK CAA guidance for health professionals (respiratory disease; physiology of flight): cabin SpO2 falls to ~90% in healthy travellers; respiratory, cardiac disease, severe anaemia may not tolerate; walk 50 m or climb one flight without severe dyspnoea as practical test; pneumothorax absolute contraindication, travel ~2 weeks after successful drainage with full expansion (Heimlich valve if earlier). Gold Coast HCT information: hypoxic challenge 15% O₂ for 20 min simulates 8000 ft; PaO₂ ≥ 6.6 kPa / SpO₂ ≥ 85% — no in-flight oxygen; PaO₂ &lt; 55 mmHg oxygen indicated (UK source). PMC6442792: SpO₂ &gt; 96% still 23% hypoxaemic on HCT. Pregnancy 36 weeks (32 multiple), MI/surgery waiting periods, Hb 8 g/dL, DVT advice recalled, marked. Calculator: flycheck. */
registerPage({
id: "fitness-to-fly",
title: "Fitness to fly (medical advice for air travel)",
subtitle: "Aircraft cabins are pressurised to about 6000–8000 ft, so oxygen levels fall and trapped gas expands. Most people tolerate this well, but patients with lung or heart disease, severe anaemia, recent surgery, pneumothorax or late pregnancy need assessment. Use the walk test or hypoxic challenge, arrange in-flight oxygen when needed, and advise deferral after certain conditions.",
age: "All ages", specs: ["medicine","resp","cardio"],
keywords: ["fitness to fly","fit to fly","air travel medical","flying after surgery","flying with COPD","in-flight oxygen","hypoxic challenge test","flying pregnancy","flying after pneumothorax","cabin altitude","MEDIF"],
related: ["travel-medicine","copd-adult","pneumothorax-adult","hf-adult","acs-adult","anaemia-adult","vte-adult","altitude-adult","jet-lag","motion-sickness","sickle-cell-disease","ild-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cabin SpO₂ falls to ~90% in healthy people;${r(1)} walk 50 m / one flight test;${r(1)} pneumothorax is an absolute contraindication until resolved;${r(2)} hypoxic challenge decides in-flight oxygen.${r(3)}</p>
<div class="glance">
<div><h4>Cabin</h4><p>~8000 ft.</p></div>
<div><h4>Gas</h4><p>Expands ~30%.</p></div>
<div><h4>Simple test</h4><p>50 m walk.</p></div>
<div><h4>Oxygen</h4><p>Per HCT.</p></div>
<div><h4>Pregnancy</h4><p>To 36 weeks.</p></div>
<div><h4>DVT</h4><p>Move, hydrate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paro airport sits at about 2,200 m, and patients flying out are often already adapted to altitude; referrals by air to India for specialist care are common — complete the airline medical form (MEDIF) early, especially when oxygen or a stretcher is needed ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>In-flight medical events are uncommon; most are syncope, GI and respiratory problems ${LB.exp()}.</p>
` },

{ id: "patho", title: "Physiology", html: `
<p>At 8000 ft, alveolar PO₂ falls; gas in body cavities expands ~30% (Boyle's law) — pneumothorax, recent abdominal/eye/brain surgery, middle ear and sinus problems.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HCT thresholds (PaO₂ 6.6 vs 7.4 kPa) and waiting periods differ between airlines and societies.${r(2,3)}</p>
` },

{ id: "presentation", title: "Usual waiting periods", html: `
${tbl(["Condition", "Typical advice (airline-dependent)"], [["Uncomplicated MI", "~7–10 days"],["Complicated MI / heart failure decompensated", "Until stable (weeks)"],["Pneumothorax", "~2 weeks after full re-expansion (7 days after radiological resolution in some guidance)"],["Abdominal surgery", "~10 days (laparoscopic ~1–5 days)"],["Eye surgery with gas", "Until gas absorbed (weeks)"],["Stroke", "Stable, often ~10 days"],["Pregnancy", "Up to 36 weeks singleton (32 multiple); letter after 28 weeks"],["Anaemia", "Hb &gt; ~8 g/dL unless chronic and compensated"],["Newborn", "After ~48 h–7 days"]])}
` },

{ id: "ddx", title: "Who needs assessment", html: `
<ul><li>Chronic lung or heart disease, recent hospital admission, recent surgery or injury, severe anaemia, late pregnancy, infectious disease, unstable psychiatric illness, need for oxygen or stretcher ${LB.exp()}.</li></ul>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Can the patient walk 50 m or climb one flight without severe breathlessness?${r(1)}</li><li>Resting SpO₂; HCT for chronic lung disease when uncertain.${r(3,4)}</li></ul>
` },

{ id: "staging", title: "Fit-to-fly checker", html: `
<p>Enter SpO₂ and conditions: the tool suggests advice.</p>
<div class="calc" data-calc="flycheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>In-flight oxygen (usually 2 L/min) when HCT shows hypoxaemia; book through airline in advance.${r(3)}</li><li>Medications in hand luggage; adjust insulin across time zones.</li><li>VTE: move, hydrate, aisle seat; compression stockings for higher risk; LMWH only for very high risk ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("enoxaparin")} for selected high VTE risk travellers; nasal decongestant for blocked ears (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>COPD/ILD: HCT if borderline.</li><li>Sickle cell disease: oxygen, hydration.</li><li>Infants: feed during ascent/descent for ear pressure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD, SpO₂ 93%, breathless on one flight", "HCT or in-flight oxygen"],["Chest drain removed yesterday", "Delay ~2 weeks after full re-expansion"],["34 weeks pregnant, uncomplicated", "Usually allowed with letter"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypoxaemia, tension pneumothorax, VTE, barotrauma, in-flight cardiac events.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Give the patient a clear written summary and airline forms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient wants to fly", [F.s("Condition, recent events, SpO₂, walk test"), F.a, F.d("Contraindication or hypoxaemia risk?"), F.b([["Yes", F.e("Delay, treat, or arrange oxygen/HCT")], ["No", F.e("Fit — general advice, VTE precautions")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal SpO₂ = safe", "Hypoxaemia in flight", "HCT when risk"],["Flying with untreated pneumothorax", "Tension", "Delay"],["Late MEDIF", "Denied boarding", "Plan early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical cabin pressure altitude?", "6000–8000 ft.")}
${qa("Intern/MO", "Absolute contraindication to flying?", "Untreated pneumothorax.")}
${qa("Specialist", "What does HCT simulate?", "Breathing 15% oxygen (≈ 8000 ft).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">UK CAA. Guidance for health professionals — respiratory disease; physiology of flight (via search summary). <a href="https://www.caa.co.uk/passengers-and-public/passenger-guidance/health-guidance/guidance-for-health-professionals/respiratory-disease/" target="_blank" rel="noopener">CAA</a></li>
<li id="ref-2">Air travel and pneumothorax (PMC8579310) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8579310" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Gold Coast Health. Hypoxic challenge (high altitude simulation) test (via search summary). <a href="https://www.goldcoast.health.qld.gov.au/referrals/conditions/hypoxic-challenge-high-altitude-simulation-test" target="_blank" rel="noopener">Gold Coast Health</a></li>
<li id="ref-4">Hypoxic challenge test and SpO₂ (PMC6442792) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6442792" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cabin physiology, walk test, pneumothorax, HCT", "<span class='warn'>Search summary</span>", "CAA/PMC"],["Waiting periods table", "<span class='warn'>Recalled</span>", "Marked — airline-specific"],["Calculator", "<span class='pass'>Tested</span>", "flycheck"]], "qc")}
` }
]
});
