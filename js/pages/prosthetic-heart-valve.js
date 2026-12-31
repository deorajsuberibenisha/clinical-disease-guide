/* Living with a prosthetic heart valve — NEW (batch N-375, 22 Dec 2026). Related: warfarin-inr-management, valvular-heart-disease, rhd-adult, endocarditis-adult, endocarditis-prophylaxis, heart-disease-pregnancy, af-adult, stroke-adult, aortic-stenosis, mitral-regurgitation. Sources (search summaries): ESC e-journal "Prosthetic heart valves part 2: antithrombotic management" (INR 2.5/3.0 by risk; tricuspid 3.0); 2025 ESC/EACTS VHD guideline antithrombotic spotlight (VKA lifelong, DOAC contraindicated); RE-ALIGN, PROACT Xa trials; EHRA table (bridging for mechanical valves). Bioprosthetic regimen, thrombosis, endocarditis, pregnancy, interactions recalled, marked. Calculator: phvcalc. */
registerPage({
id: "prosthetic-heart-valve",
title: "Living with a prosthetic heart valve",
subtitle: "Mechanical valves need lifelong vitamin K antagonist (warfarin); DOACs are contraindicated (RE-ALIGN dabigatran — excess stroke and bleeding; PROACT Xa apixaban — failed for On-X aortic valve); 2025 ESC/EACTS keeps VKA for mechanical valves; INR targets by valve and risk (ESC): bileaflet/new-generation aortic valve without risk factors 2.5, with risk factors (AF, previous embolism, LV dysfunction, mitral stenosis) 3.0; mitral and tricuspid mechanical valves higher (3.0); bridging with heparin is recommended when warfarin must be stopped (ESC; via search summary). Recalled: bioprosthetic valves — VKA or aspirin for 3 months, then aspirin; valve thrombosis — new breathlessness, embolism, muffled clicks → urgent echo/fluoroscopy; endocarditis prophylaxis before dental procedures; fever + new murmur = blood cultures ×3 before antibiotics; pregnancy — warfarin embryopathy (weeks 6–12), specialist plan; avoid NSAIDs, check interactions; INR self-monitoring;",
age: "Adults and children with valve replacement", specs: ["cardio","medicine"],
keywords: ["prosthetic heart valve","mechanical valve","metallic valve","valve replacement warfarin","INR target mechanical valve","bioprosthetic valve","valve thrombosis","prosthetic valve endocarditis","DOAC mechanical valve","bridging anticoagulation"],
related: ["warfarin-inr-management","valvular-heart-disease","rhd-adult","endocarditis-adult","endocarditis-prophylaxis","heart-disease-pregnancy","af-adult","stroke-adult","aortic-stenosis","mitral-regurgitation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">People with a metal (mechanical) heart valve must take warfarin for life — never a DOAC — with an INR target of about 2.5 for a modern aortic valve and about 3.0 for mitral valves or when there are extra risks such as AF or previous stroke; they need antibiotic cover before dental work, urgent echo for new breathlessness or a stroke (valve clot), blood cultures before antibiotics if they get a fever, heparin bridging when warfarin is stopped for surgery, and expert planning before pregnancy.${r(1,2)}</p>
<div class="glance">
<div><h4>Mechanical</h4><p>Warfarin for life.</p></div>
<div><h4>Never</h4><p>DOAC.</p></div>
<div><h4>Aortic</h4><p>INR 2.5.</p></div>
<div><h4>Mitral/risk</h4><p>INR 3.0.</p></div>
<div><h4>Fever</h4><p>Cultures ×3.</p></div>
<div><h4>Surgery</h4><p>Bridge.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many valve recipients had rheumatic heart disease surgery abroad and rely on warfarin clinics at JDWNRH and regional hospitals; INR testing access, diet and drug interactions (antibiotics, herbal medicines) need regular counselling ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Valve thrombosis and bleeding are the main hazards; risk of thromboembolism about 1–2% per year on good anticoagulation (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Foreign surface activates clotting, especially at low flow (mitral); bioprostheses degenerate over 10–15 years.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact INR targets for different valve types; newer low-INR valves.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Normal crisp clicks (mechanical).</li><li>Thrombosis: breathlessness, muffled clicks, new murmur, embolism.</li><li>Endocarditis: fever, new regurgitation, embolic signs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Heart failure from other causes, patient–prosthesis mismatch, paravalvular leak, haemolysis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>INR regularly; FBC, LDH (haemolysis).</li><li>Echo (TTE/TEE), fluoroscopy of leaflets; blood cultures ×3 if fever.</li></ul>
` },

{ id: "staging", title: "Valve tool", html: `
<p>Enter valve and risks: the tool gives the INR target and flags.</p>
<div class="calc" data-calc="phvcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Warfarin to target; add low-dose aspirin only for specific indications.${r(1,2)}</li><li>Bioprosthesis: 3 months VKA or aspirin, then aspirin (DOAC allowed if AF after 3 months).</li><li>Bridging with heparin for surgery; dental work usually without stopping warfarin.</li><li>Suspected thrombosis: urgent cardiology — heparin, thrombolysis or surgery.</li><li>Endocarditis: cultures first, then specialist antibiotics.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")}; ${dr("enoxaparin")} or ${dr("heparin_ufh")} bridging; ${dr("vitamin_k")} for over-anticoagulation (small doses); ${dr("amoxicillin")} dental prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high-risk — LMWH in first trimester or low-dose warfarin per specialist.</li><li>Children: growth, valve size changes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["INR 1.4 with mechanical mitral valve", "Bridge with LMWH; adjust warfarin"],["INR 9, no bleeding", "Hold warfarin; small oral vitamin K"],["Fever 2 weeks, mechanical valve", "Blood cultures ×3 before antibiotics; echo"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Valve thrombosis, stroke, bleeding, endocarditis, haemolysis, valve failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>INR every 1–4 weeks; yearly cardiology; echo per valve type.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mechanical valve patient", [F.s("INR in range?"), F.a, F.d("New breathlessness/embolism or fever?"), F.b([["Yes", F.e("Urgent echo; cultures if fever")], ["No", F.e("Routine warfarin care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Switching to a DOAC", "Valve thrombosis", "Warfarin only"],["Antibiotics before cultures", "Missed endocarditis", "Cultures ×3 first"],["Large vitamin K dose", "Warfarin resistance, thrombosis", "Small doses"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anticoagulant for mechanical valve?", "Warfarin.")}
${qa("Intern/MO", "INR target modern aortic valve, no risk factors?", "2.5.")}
${qa("Specialist", "Trial showing DOAC harm?", "RE-ALIGN (dabigatran).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC — Prosthetic heart valves part 2: antithrombotic management (via search summary). <a href="https://escardio.org/Journals/E-Journal-of-Cardiology-Practice/Volume-20/prosthetic-heart-valves-part-2-antithrombotic-management" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">2025 ESC/EACTS VHD guideline — antithrombotic aspects (via search summary). <a href="https://www.escardio.org/Working-groups/Working-Group-on-Cardiovascular-Pharmacotherapy/Publications/a-spotlight-on-antithrombotic-aspects-of-the-2025-esc-eacts-guidelines-on-valvular-heart-disease" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["VKA, DOAC contraindication, INR, bridging", "<span class='warn'>Search summary</span>", "ESC"],["Bioprosthetic, pregnancy, thrombosis", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phvcalc"]], "qc")}
` }
]
});
