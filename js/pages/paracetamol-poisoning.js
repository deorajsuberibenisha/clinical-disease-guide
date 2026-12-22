/* Paracetamol (acetaminophen) poisoning — NEW (batch N-147, 22 Dec 2026). Related: poisoning-adult, poisoning-child, acute-liver-failure-adult, suicide-self-harm, alcohol-adult, aki-adult, opioid-overdose. Sources (search summaries): NHS GGC/Lanarkshire SNAP protocol (12-hour acetylcysteine: two sequential infusions; fewer adverse reactions; used for all overdoses including staggered, late and therapeutic excess); NHS Scotland flowcharts May 2025 (staggered — start NAC in all; plot level against time); UK Defence CGO paracetamol guideline (level not used for staggered). Treatment line 100 mg/L at 4 h (UK) vs 150 mg/L (Rumack-Matthew, US/Australia), SNAP doses, King's College criteria and stopping rules recalled, marked. Calculator: paracetamolcalc. */
registerPage({
id: "paracetamol-poisoning",
title: "Paracetamol (acetaminophen) poisoning",
subtitle: "The commonest overdose worldwide. It is silent for the first day but can cause liver failure from day 2–4. Treat with acetylcysteine according to a timed blood level plotted on the nomogram, or straight away when the time is unknown, the overdose was staggered, or the patient presents late. Check ALT, INR, creatinine and blood gas.",
age: "Adults and children", specs: ["emerg","medicine","gi","picu","psych"],
keywords: ["paracetamol overdose","paracetamol poisoning","acetaminophen overdose","acetylcysteine","NAC","SNAP regimen","nomogram","treatment line","staggered overdose","Tylenol"],
related:["poisoning-adult","poisoning-child","acute-liver-failure-adult","suicide-self-harm","alcohol-adult","aki-adult","opioid-overdose"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Take a level at <b>4–15 h</b> after a single acute ingestion and treat if it is on or above the line; <b>start acetylcysteine at once</b> if the overdose was staggered, the time is unknown, or the patient presents more than 8 h after a toxic dose.${r(1,2)}</p>
<div class="glance">
<div><h4>Level</h4><p>At ≥ 4 h.</p></div>
<div><h4>Line</h4><p>UK 100 / US 150 mg/L.</p></div>
<div><h4>Staggered</h4><p>Treat all.</p></div>
<div><h4>&gt; 8 h</h4><p>Start NAC now.</p></div>
<div><h4>SNAP</h4><p>12-hour NAC.</p></div>
<div><h4>Bloods</h4><p>ALT, INR, Cr, gas.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paracetamol is freely sold in shops and pharmacies across Bhutan. IV acetylcysteine and paracetamol levels are available at JDWNRH and regional referral hospitals; district hospitals should start NAC on history and transfer ${LB.loc()}. Liver transplant is not available in-country — early discussion with JDWNRH for referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Toxic dose", html: `
<ul><li>Acute ingestion ≥ 150 mg/kg (or ≥ 75 mg/kg in high-risk groups by some protocols) is potentially toxic ${LB.exp()}.</li><li>Staggered: excess doses over more than 1 hour, not for pain or fever.${r(3)}</li><li>Therapeutic excess: repeated supratherapeutic dosing for pain.</li></ul>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Excess paracetamol is metabolised to NAPQI, which depletes glutathione and causes centrilobular liver necrosis; acetylcysteine replenishes glutathione and is near-fully protective if started within 8 h ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The UK treats from a line at 100 mg/L at 4 h; the US and Australia use 150 mg/L ${LB.exp()}. Many UK and Australian centres now use the 12-hour SNAP or two-bag regimen instead of the older three-bag 21-hour regimen.${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Often well or nausea and vomiting only in the first 24 h.</li><li>Day 2–3: right upper quadrant pain, rising ALT, INR.</li><li>Day 3–5: liver failure — jaundice, encephalopathy, hypoglycaemia, kidney injury, lactic acidosis.</li><li>Very large ingestions: early coma and metabolic acidosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Co-ingestion", "Opioids, alcohol, NSAIDs, antidepressants"],["Raised ALT without overdose history", "Viral or alcoholic hepatitis, ischaemic hepatitis"],["Coma with acidosis", "Toxic alcohols, salicylates, massive paracetamol"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paracetamol level at 4 h (or on arrival if later); salicylate level.</li><li>ALT, INR, creatinine, glucose, venous gas with lactate, phosphate.</li><li>Pregnancy test; ECG if co-ingestants.</li><li>Repeat level, ALT and INR near the end of the infusion.${r(1)}</li></ul>
` },

{ id: "staging", title: "Nomogram and NAC dose tool", html: `
<p>Enter weight, dose, time and level: the tool decides on acetylcysteine and gives SNAP and 21-hour doses (thresholds recalled; check local protocol/TOXBASE).</p>
<div class="calc" data-calc="paracetamolcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Activated charcoal 50 g if within 1 h of a toxic dose and airway safe ${LB.exp()}.</li><li>Single acute, time known, 4–8 h: wait for level; treat if on/above line.</li><li>Time unknown, staggered, &gt; 8 h, or level not available within 8 h: start NAC immediately.${r(2,3)}</li><li>SNAP: 100 mg/kg over 2 h then 200 mg/kg over 10 h ${LB.exp()}; weight capped at 110 kg in many protocols.</li><li>Stop at end if INR ≤ 1.3, ALT normal (or not rising), paracetamol undetectable/low; otherwise continue at the second-bag rate ${LB.exp()}.</li><li>Psychiatric assessment before discharge after intentional overdose.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("acetylcysteine")} IV; ${dr("activated_charcoal")} early; ${dr("ondansetron")} for vomiting. Anaphylactoid reactions (flushing, wheeze) — pause, give antihistamine, restart at slower rate; not a true allergy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat as non-pregnant; NAC protects the fetus.</li><li>Children: accidental single ingestion &lt; 150 mg/kg rarely needs treatment.</li><li>Malnourished, chronic alcohol, enzyme inducers: lower threshold (some protocols) ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Took 30 tablets 'over the day' yesterday", "Staggered — NAC now, bloods"],["Level 120 mg/L at 4 h, 70 kg", "Above UK line — NAC"],["Presents 20 h after, ALT 1500, INR 2.8", "NAC, liver unit discussion, King's criteria"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Acute liver failure, kidney injury, hypoglycaemia, lactic acidosis, death; NAC reactions.</p>
` },

{ id: "followup", title: "King's College criteria (transplant referral)", html: `
<ul><li>Arterial pH &lt; 7.30 after fluid resuscitation, or</li><li>INR &gt; 6.5 and creatinine &gt; 300 µmol/L and grade 3–4 encephalopathy within 24 h; lactate &gt; 3.5 after resuscitation adds risk ${LB.exp("RECALLED")}.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Paracetamol overdose", [F.s("Time, amount, pattern"), F.a, F.d("Staggered, unknown time, or &gt; 8 h?"), F.b([["Yes", F.e("Start NAC now; level, ALT, INR")], ["No", F.e("Level at 4 h; plot → NAC if on/above line")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Level before 4 h", "Falsely reassuring", "Wait until 4 h"],["Waiting for level after 8 h", "Liver injury", "Start NAC"],["Plotting a staggered overdose", "Undertreatment", "Treat all staggered"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Toxic metabolite?", "NAPQI.")}
${qa("Intern/MO", "When start NAC without a level?", "Staggered, unknown time, &gt; 8 h after toxic dose.")}
${qa("Specialist", "SNAP regimen?", "100 mg/kg over 2 h then 200 mg/kg over 10 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS GGC/Lanarkshire. Paracetamol overdose: 12-hour SNAP acetylcysteine protocol (via search summary). <a href="https://clinicalguidelines.scot.nhs.uk/nhsggc-guidelines/nhsggc-guidelines/emergency-medicine/rhcg-paracetamol-overdose-guidance-12-hr-shortened-n-acetylcysteine-dosing-schedule-snap-protocol" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-2">NHS Scotland paracetamol overdose flowcharts (staggered; May 2025) (via search summary). <a href="https://clinicalguidelines.scot.nhs.uk/media/dstagwxm/paracetamol-overdose-flowchart-staggered-for-printing-may25.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">UK Defence Clinical Guidelines for Operations: Paracetamol overdose (via search summary). <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/urgent-and-emergency-care-guidelines/paracetamol-overdose/" target="_blank" rel="noopener">CGO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SNAP protocol", "<span class='warn'>Search summary</span>", "Structure"],["Treatment lines, doses, King's", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "paracetamolcalc"]], "qc")}
` }
]
});
