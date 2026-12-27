/* Warfarin and INR management — NEW (batch N-130, 16 Dec 2026). Related: af-adult, vte-adult, valvular-heart-disease, rhd-adult, bleeding-adult, drug-interactions, vte-pregnancy. Sources (search summaries): ACCP 2012 antithrombotic guideline table (INR 4.5–10 without bleeding — vitamin K not routine; INR 5–9 hold 1–2 doses ± oral vitamin K 1–2.5 mg), NHS Borders and Maidstone & Tunbridge Wells algorithms (INR 5–8 and > 8 bands; oral vitamin K 1–5 mg; major bleeding 4-factor PCC 25–50 U/kg max 5000 + 5 mg IV vitamin K; PCC contains heparin), Lifeblood Australia (FFP 15 mL/kg alternative; 10 mg IV for life-threatening), UCSF (no plasma/PCC for non-emergent reversal; SC vitamin K less effective). Merck HF drugs (narrow window drugs). Marked: target ranges, interaction list, valve dose, monitoring intervals (expert). No image used. */
registerPage({
id: "warfarin-inr-management",
title: "Warfarin and high INR",
subtitle: "Warfarin protects people with AF, clots and mechanical valves — common in Bhutan with rheumatic heart disease — but it needs regular INR checks. Most high INRs need only a missed dose; oral vitamin K for very high values; and PCC with IV vitamin K for serious bleeding.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["warfarin","high INR","INR management","vitamin K reversal","warfarin bleeding","anticoagulation clinic","prothrombin complex concentrate","mechanical valve INR"],
related: ["af-adult","vte-adult","valvular-heart-disease","rhd-adult","bleeding-adult","drug-interactions","vte-pregnancy"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">INR 5–9 without bleeding: <b>hold 1–2 doses</b> ± oral vitamin K 1–2.5 mg; oral vitamin K 1–5 mg for INR &gt; 8 (UK algorithms) or &gt; 10 (ACCP 2012); <b>major bleeding: 4-factor PCC + IV vitamin K 5–10 mg</b> (ACCP; UK algorithms).${r(1)} Oral vitamin K works; SC is less effective (summary).${r(1)}</p>
<div class="glance">
<div><h4>Target</h4><p>2–3 (valve higher).</p></div>
<div><h4>INR 5–8</h4><p>Hold doses.</p></div>
<div><h4>INR > 8</h4><p>Oral vit K (UK; ACCP: INR > 10).</p></div>
<div><h4>Bleeding</h4><p>PCC + IV K.</p></div>
<div><h4>New drug</h4><p>Check INR.</p></div>
<div><h4>Diet</h4><p>Steady greens.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Warfarin is used mainly for RHD with AF or mechanical valves; INR is available at JDWNRH and regional/district hospitals ${LB.loc()}. PCC may not be stocked — FFP is the fallback ${LB.loc()}. ${dr("vitamin_k")} injection is on the NEML ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Targets", html: `
${tbl(["Indication", "INR"], [["AF, VTE", "2.0–3.0"],["Mechanical mitral/older valves", "2.5–3.5"]])}<p>${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Blocks vitamin K-dependent factors II, VII, IX, X ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Vitamin K for non-bleeding high INR", html: `
<p>ACCP: not routine for INR 4.5–10; UK: oral vitamin K for INR &gt; 8 (summaries).</p>
` },

{ id: "presentation", title: "Bleeding signs", html: `
<ul><li>Bruising, gum/nose bleeding, haematuria, melaena, headache (intracranial) ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Why INR rose", html: `
${tbl(["Cause", "Example"], [["Interacting drug", "Metronidazole, cotrimoxazole, fluconazole, amiodarone, macrolides"],["Illness", "Diarrhoea, fever, liver disease"],["Diet", "Less vitamin K, alcohol"],["Dosing error", "Tablet strengths"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Monitoring", html: `
<p>INR weekly when starting, then every 4–12 weeks when stable; within 3–5 days of a new drug ${LB.exp()}.</p>
` },

{ id: "staging", title: "INR tool", html: `
<p>Enter INR, weight and bleeding: the tool advises (ACCP; UK algorithms).</p>
<div class="calc" data-calc="inrplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Hold doses; ${dr("vitamin_k")} oral 1–5 mg for INR &gt; 8 (UK algorithms; ACCP 2012 suggests it above 10).</li><li>Major bleed: PCC 25–50 U/kg + vitamin K 5–10 mg IV; FFP 15 mL/kg if no PCC (summary).</li></ul>
` },

{ id: "drugs", title: "Interacting drugs", html: `
${tbl(["Drug", "Effect"], [[dr("metronidazole"), "↑ INR"],[dr("cotrimoxazole"), "↑ INR"],[dr("fluconazole"), "↑ INR"],[dr("rifampicin"), "↓ INR"],[dr("carbamazepine"), "↓ INR"]])}<p>${LB.exp()}</p>
` },

{ id: "populations", title: "Pregnancy", html: `
<p>Avoid warfarin — see vte-pregnancy and heart-disease-pregnancy.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["INR 6.5, well", "Hold 1–2 doses"],
["INR 11, no bleeding", "Hold, oral vitamin K, daily INR"],
["INR 4, melaena, BP 80/50", "PCC/FFP + IV vitamin K"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intracranial and GI bleeding; valve thrombosis if over-reversed ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Recheck INR next day after reversal; restart when in range ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High INR", [F.s("Bleeding?"), F.a, F.b([["Major", F.e("PCC + IV vit K")], ["None", F.e("Hold ± oral vit K")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Full reversal for mechanical valve without bleeding", "Thrombosis", "Low-dose oral K"],
["Starting metronidazole without INR check", "Bleed", "Check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "AF target INR?", "2–3.")}
${qa("Intern/MO", "INR 7 no bleeding?", "Hold 1–2 doses (ACCP).")}
${qa("Specialist", "Major bleed reversal?", "4-factor PCC + IV vitamin K.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACCP 2012 antithrombotic guidelines (table via PMC); NHS Borders warfarin reversal; MTW algorithm; Lifeblood warfarin reversal; UCSF hospital handbook — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Guidance", "<span class='warn'>Search summaries</span>", "Thresholds"],
["Targets, interactions", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "inrplan"]], "qc")}
` }
]
});
