/* Joint replacement aftercare (hip and knee arthroplasty) — NEW (batch N-213, 22 Dec 2026). Related: prosthetic-joint-infection, oa-adult, vte-prophylaxis, vte-adult, hipfx-adult, fracture-rehab, older-people-health, perioperative-care, surgical-site-infection, polypharmacy-deprescribing. Sources (search summaries): NICE NG89 Venous thromboembolism in over 16s (guideline PDF; research recommendations; draft guideline; GPnotebook summaries; PMC6289021 cost-effectiveness): published 21 March 2018, updated 13 August 2019; hip replacement LMWH 10 days then aspirin 75/150 mg for 28 days option; knee replacement aspirin 75/150 mg for 14 days option; LMWH 10 days then aspirin most cost-effective for hip; 28-day duration evidence very low quality (research recommendation). Other NG89 options, enhanced recovery, dislocation, Vancouver periprosthetic fractures, stiffness, loosening, dental prophylaxis stance recalled, marked. Calculator: arthrocalc. */
registerPage({
id: "joint-replacement-aftercare",
title: "Joint replacement aftercare (hip and knee arthroplasty)",
subtitle: "After total hip or knee replacement, most patients mobilise on day 0–1 within enhanced recovery pathways and go home in 1–3 days. Generalists need to manage the common problems. VTE prophylaxis (NICE NG89): for hip replacement, LMWH for 10 days then aspirin for 28 days, LMWH for 28 days, or rivaroxaban or apixaban. For knee replacement, aspirin for 14 days, LMWH for 14 days, or rivaroxaban or apixaban. Add mechanical prophylaxis while in hospital. Analgesia: multimodal (paracetamol, NSAID if suitable, short opioid course, regional blocks). Wound care: watch for prolonged drainage beyond 5–7 days, which suggests infection. Hip dislocation (mostly within 3 months): the leg is short and rotated with sudden pain. Reduce under sedation and look for the cause. Periprosthetic fractures follow falls: hip fractures use the Vancouver classification (B2/B3 loose stem needs revision). Knee fractures are usually distal femoral. Stiff knee: physio, and manipulation under anaesthesia if under 90° at 6–12 weeks. Persistent pain: think infection, loosening or referred spinal pain. Long-term: aseptic loosening and wear (pain on weight bearing, start-up pain). Any painful prosthesis needs CRP and X-ray, and a PJI work-up before antibiotics. Dental antibiotic prophylaxis is not routinely recommended in the UK and Europe. Treat bacteraemia sources promptly. Return to driving (about 6 weeks), flying and work, and avoid high-impact sport.",
age: "Adults", specs: ["ortho","medicine","rehab"],
keywords: ["hip replacement aftercare","knee replacement aftercare","arthroplasty complications","hip dislocation after replacement","periprosthetic fracture","Vancouver classification","VTE prophylaxis arthroplasty","NICE NG89","aseptic loosening","stiff knee replacement","enhanced recovery arthroplasty","painful joint replacement"],
related: ["prosthetic-joint-infection","oa-adult","vte-adult","hipfx-adult","fracture-rehab","older-people-health","perioperative-care","surgical-site-infection","polypharmacy-deprescribing"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">NG89: hip — LMWH 10 days then aspirin 28 days (or alternatives); knee — aspirin 14 days (or alternatives);${r(1,2)} any painful prosthesis: CRP + X-ray before antibiotics.</p>
<div class="glance">
<div><h4>VTE</h4><p>NG89 options.</p></div>
<div><h4>Wound</h4><p>Leak &gt; 7 d = worry.</p></div>
<div><h4>Hip</h4><p>Dislocation.</p></div>
<div><h4>Knee</h4><p>Stiffness.</p></div>
<div><h4>Falls</h4><p>Periprosthetic fracture.</p></div>
<div><h4>Pain</h4><p>Exclude PJI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients often return to districts days after surgery at JDWNRH — ensure they continue thromboprophylaxis, know dislocation and infection warning signs, and can reach the operating team ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Over 90% of hip and knee replacements function well at 10 years ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Wear particles cause osteolysis and loosening; soft-tissue imbalance causes instability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extended VTE prophylaxis duration evidence.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Calf swelling (DVT), wound ooze, sudden hip pain with shortening (dislocation), start-up pain (loosening).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>PJI, DVT, periprosthetic fracture, referred spinal pain, CRPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (compare previous), CRP/ESR.</li><li>Doppler for DVT; aspiration if PJI suspected.</li></ul>
` },

{ id: "staging", title: "Arthroplasty tool", html: `
<p>Enter details: the tool suggests VTE prophylaxis and flags problems.</p>
<div class="calc" data-calc="arthrocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>VTE prophylaxis per NG89.${r(1)}</li><li>Multimodal analgesia; early physiotherapy.</li><li>Dislocation: reduce, assess component position.</li><li>Periprosthetic fracture: refer (fixation vs revision).</li><li>Painful joint: CRP, X-ray, aspiration.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enoxaparin")}; ${dr("aspirin")}; ${dr("apixaban")}; ${dr("paracetamol")}; ${dr("ibuprofen")}; rivaroxaban (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients on anticoagulants: bridging plan.</li><li>Frail older: delirium prevention.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wound oozing day 10", "Surgical review, no blind antibiotics"],["Fall, thigh pain, stem in situ", "X-ray — periprosthetic fracture"],["Knee flexion 70° at 8 weeks", "Consider MUA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>VTE, infection, dislocation, fracture, stiffness, loosening, leg length discrepancy, nerve injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surgeon review 6 weeks; long-term X-ray surveillance per local policy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Problem after arthroplasty", [F.s("Examine, CRP, X-ray"), F.a, F.d("Infection signs?"), F.b([["Yes", F.e("PJI pathway — aspirate")], ["No", F.e("Mechanical — orthopaedics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for wound ooze", "Masks PJI", "Surgical review"],["Stopping prophylaxis at discharge", "VTE", "Complete course"],["Ignoring start-up pain", "Loosening missed", "X-ray"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic hip dislocation sign?", "Short, rotated leg.")}
${qa("Intern/MO", "NG89 knee option?", "Aspirin 14 days.")}
${qa("Specialist", "Vancouver B2?", "Fracture around loose stem — revision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG89. VTE in over 16s (via search summary). <a href="https://www.nice.org.uk/guidance/ng89/resources/venous-thromboembolism-in-over-16s-reducing-the-risk-of-hospitalacquired-deep-vein-thrombosis-or-pulmonary-embolism-pdf-1837703092165" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG89. Recommendations for research (via search summary). <a href="https://nice.org.uk/guidance/NG89/chapter/recommendations-for-research" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["VTE options, research note", "<span class='warn'>Search summary</span>", "NICE NG89"],["Dislocation, Vancouver, stiffness, dental stance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "arthrocalc"]], "qc")}
` }
]
});
