/* Tibial shaft fractures (including open fractures) — NEW (batch N-211, 22 Dec 2026). Related: compartment-adult, fracture-adult, trauma-adult, tetanus-adult, surgical-site-infection, fracture-nonunion, fat-embolism-syndrome, vte-prophylaxis, fractures-child, ankle-fractures. Sources (search summaries): BOAST-4 open fractures guidance and reviews (PMC8503759; PMC5994617; PMC8316841; PMC11149744 and PMC11149743; Orthop Res Rev ORR.S534233 2025; Dovepress; PMC12636813; PMC12445132; Pretoria repository): antibiotics as soon as possible, ideally within 1 hour of injury; immediate debridement for heavily contaminated wounds or vascular compromise, 12 hours for other solitary high-energy; literature challenges 6-hour rule and prolonged antibiotics; GA grade 1–3A reamed/unreamed IM nailing; aggressive debridement for GA 3 by experienced orthoplastic surgeons; GA grade and time to debridement predict nonunion/infection; SPRINT trial (1319 patients) made reamed nailing standard. Compartment syndrome assessment, ΔP &lt; 30, fasciotomy, wound photo/dressing, cover within 72 h recalled, marked. Calculator: tibcalc. */
registerPage({
id: "tibial-shaft-fracture",
title: "Tibial shaft fractures (including open fractures)",
subtitle: "Tibial shaft fractures are the commonest long-bone fractures and the commonest open fractures, because the tibia sits subcutaneously. They result from road crashes, sport and falls; a spiral fracture follows twisting. Assess neurovascular status and the soft tissues, and look specifically for compartment syndrome (pain out of proportion, pain on passive toe stretch, tense compartments; pulses are often preserved). Measure compartment pressure if in doubt (ΔP = diastolic BP minus compartment pressure < 30 mmHg), and perform urgent fasciotomy if positive. Open fractures (BOAST 4): IV antibiotics as soon as possible, ideally within 1 hour of injury, tetanus prophylaxis, a photograph of the wound, a saline-soaked dressing, splintage, and no wound washout in the emergency department. Debride immediately for heavily contaminated wounds or vascular compromise, and within 12 hours for other solitary high-energy open fractures, with joint orthoplastic care and soft-tissue cover within 72 hours. Gustilo–Anderson grade and delay to debridement predict infection and nonunion. Definitive treatment: reamed intramedullary nailing for most displaced fractures (the SPRINT trial era standard). Use cast or functional brace for stable low-energy fractures, and external fixation for severe soft-tissue injury or damage control. Delayed union and nonunion are common.",
age: "Adults and adolescents", specs: ["ortho","emerg"],
keywords: ["tibial shaft fracture","tibia fracture","open fracture tibia","BOAST 4","Gustilo Anderson","compartment syndrome leg","intramedullary nail tibia","fasciotomy","antibiotics open fracture 1 hour","orthoplastic","tibial nonunion","spiral fracture tibia"],
related: ["compartment-adult","fracture-adult","trauma-adult","tetanus-adult","surgical-site-infection","fracture-nonunion","fractures-child","ankle-fractures"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Open fracture: antibiotics ideally within 1 h; debride immediately if heavily contaminated/vascular, else within 12 h;${r(1)} GA grade and debridement delay predict nonunion/infection;${r(2)} reamed IM nail standard.${r(3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Open fracture.</p></div>
<div><h4>Watch</h4><p>Compartments.</p></div>
<div><h4>Antibiotics</h4><p>&lt; 1 h.</p></div>
<div><h4>Debride</h4><p>&lt; 12 h.</p></div>
<div><h4>Fix</h4><p>IM nail.</p></div>
<div><h4>Cover</h4><p>&lt; 72 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Give cefazolin (or co-amoxiclav) and tetanus prophylaxis at the first facility, photograph and dress the wound, splint, and transfer; delays over long distances increase infection risk ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Infection rates rise with higher Gustilo grade ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thin soft-tissue cover and limited blood supply of distal tibia → open fractures, delayed union.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Debridement timing (6 vs 12 h).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, deformity, wound, swelling; compartment syndrome signs.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ankle/plateau fractures, soft-tissue injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray full tibia with knee and ankle; CT if joint extension.</li><li>Compartment pressure monitoring if unconscious or unclear.</li></ul>
` },

{ id: "staging", title: "Tibia tool", html: `
<p>Enter details: the tool checks compartment pressure and open-fracture actions.</p>
<div class="calc" data-calc="tibcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Splint, analgesia, neurovascular checks.</li><li>Open: antibiotics, tetanus, photo, saline dressing, no ED washout.${r(1)}</li><li>Debridement within timelines; orthoplastic team.${r(1,2)}</li><li>IM nail; cast for stable; ex-fix for damage control.${r(3)}</li><li>Fasciotomy for compartment syndrome.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("coamoxiclav")}; ${dr("gentamicin")} (grade III); ${dr("td_vaccine")}; ${dr("tetanus_ig")}; ${dr("morphine")}; ${dr("enoxaparin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: most treated in cast.</li><li>Diabetics/smokers: higher nonunion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pain on passive toe flexion", "Compartment syndrome — fasciotomy"],["Farm-contaminated open fracture", "Immediate debridement, add gentamicin"],["Remote site, 6 h to surgeon", "Antibiotics now, splint, transfer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Compartment syndrome, infection, nonunion, malunion, knee pain after nailing.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>X-ray to union (~4–6 months); weight bearing per fixation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tibial shaft fracture", [F.s("Neurovascular + compartment check"), F.a, F.d("Open?"), F.b([["Yes", F.e("Antibiotics &lt; 1 h, debride, fix")], ["No", F.e("IM nail or cast")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on pulses", "Missed compartment syndrome", "Clinical/pressure"],["Delayed antibiotics", "Infection", "&lt; 1 h"],["Washing wound in ED", "Contamination", "Photo + dressing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest open long-bone fracture?", "Tibia.")}
${qa("Intern/MO", "Antibiotic timing?", "Within 1 hour.")}
${qa("Specialist", "Fasciotomy threshold?", "ΔP &lt; 30 mmHg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Open tibial fracture management (BOAST-4) review (PMC8503759) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8503759" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Predictors of nonunion and infection (Orthop Res Rev 2025) (via search summary). <a href="https://www.tandfonline.com/doi/abs/10.2147/ORR.S534233" target="_blank" rel="noopener">ORR</a></li>
<li id="ref-3">Tibial shaft fracture fixation review (PMC5994617) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5994617" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotic/debridement timing, GA predictors, SPRINT", "<span class='warn'>Search summary</span>", "BOAST-4/reviews"],["Compartment ΔP, cover timing", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tibcalc"]], "qc")}
` }
]
});
