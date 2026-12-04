/* Juvenile idiopathic arthritis (JIA) — children. NEW page (batch N-13, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Juvenile idiopathic arthritis (Mehta, Feb 2025: arthritis beginning by age 16; ILAR categories
   oligoarticular (persistent/extended), polyarticular RF−/RF+, enthesitis-related, psoriatic, undifferentiated, systemic; ~5% analogous to adult RA;
   joint stiffness on waking, swelling, sometimes painless; growth problems (micrognathia, limb-length inequality); enthesitis sites; iridocyclitis
   usually asymptomatic, ~20% in oligoarticular especially ANA-positive, causes synechiae, cataract, glaucoma, band keratopathy; systemic JIA —
   quotidian fever, evanescent rash, splenomegaly, adenopathy, serositis; macrophage activation syndrome in 7–10%; diagnosis clinical — chronic
   non-infectious arthritis >6 weeks without other cause; RF, anti-CCP, ANA (by immunofluorescence), HLA-B27; systemic JIA raised ESR, ferritin,
   CRP, leucocytosis, anaemia, thrombocytosis; slit-lamp screening; methotrexate for oligo/psoriatic/poly with CBC, AST/ALT, albumin monitoring;
   TNF inhibitors; IL-1 (anakinra, canakinumab) and IL-6 (tocilizumab) for systemic; abatacept, JAK; avoid systemic steroids except severe;
   intra-articular steroid; NSAIDs (naproxen, ibuprofen, indomethacin) for symptoms/enthesitis; iridocyclitis — steroid drops, mydriatics,
   methotrexate/anti-TNF; physiotherapy, splints); Kelly E et al. BJGP 2023 (JIA eye screening every 3–4 months) — via the uveitis page.
   Methotrexate child dose and leukaemia-mimic red flags are standard — marked. Covers remaining-list item 'Juvenile idiopathic arthritis (child)'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "jia-child",
title: "Juvenile Idiopathic Arthritis (JIA)",
subtitle: "A child under 16 with a swollen, stiff joint for more than 6 weeks and no infection: exclude septic arthritis, leukaemia and rheumatic fever, refer to paediatric rheumatology, start methotrexate early, and screen the eyes regularly — the uveitis is silent",
age: "Child", specs: ["paeds", "rheum", "eye"],
keywords: ["juvenile idiopathic arthritis", "JIA", "juvenile rheumatoid arthritis", "oligoarticular JIA", "polyarticular JIA", "systemic JIA", "Still disease", "macrophage activation syndrome", "enthesitis-related arthritis", "child joint swelling", "limp child", "iridocyclitis child", "methotrexate child", "quotidian fever rash"],
related: ["uveitis", "bonejoint-child", "leukaemia-lymphoma", "rhd-child", "spondyloarthritis-adult", "reactive-arthritis", "sle-adult", "fever-approach"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">JIA is chronic arthritis starting before 16 that lasts more than 6 weeks with no other cause. Several types exist; the biggest dangers are <b>silent eye inflammation</b>, growth damage and, in systemic JIA, macrophage activation syndrome ${r(1)}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Morning stiffness, limp, swollen joint (may be painless), prolonged daily fever with rash ${r(1)}.</p></div>
<div><h4>Exclude</h4><p>Septic arthritis, leukaemia (night bone pain, cytopenias), rheumatic fever, TB, reactive arthritis ${LB.exp("MIMICS STANDARD")} ${P("leukaemia-lymphoma", "Leukaemia")}.</p></div>
<div><h4>Treat</h4><p>Methotrexate early; joint injections; NSAIDs for symptoms; biologics for refractory/systemic disease ${r(1)}.</p></div>
<div><h4>Eyes</h4><p>Slit-lamp screening every 3–4 months, especially oligoarticular ANA-positive ${r(1)} ${r(2)} ${P("uveitis", "Uveitis")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Methotrexate, ibuprofen, indomethacin and prednisolone are on the NEML; biologics are not ${LB.loc()}. Paediatric rheumatology and slit-lamp exams are at JDWNRH ${LB.loc()}. A single hot joint with fever is septic until proven otherwise ${P("bonejoint-child", "Bone & joint infection (child)")}.</p>`)}
` },

{ id: "overview", title: "Types (ILAR)", html: `
${tbl(["Type", "Features"], [
["Oligoarticular (≤4 joints)", "Young girls, knees/ankles; ANA+ in up to 75%; uveitis ~20% " + r(1)],
["Polyarticular RF-negative", "≥5 joints " + r(1)],
["Polyarticular RF-positive", "Adolescent girls; like adult RA " + r(1)],
["Enthesitis-related", "Older boys, HLA-B27, heel/hip pain; acute painful uveitis " + r(1)],
["Psoriatic", "Psoriasis, dactylitis, nail pits " + r(1)],
["Systemic", "Daily fever, evanescent rash, nodes, spleen, serositis; MAS in 7–10% " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("JIA", [F.s("Genetic predisposition + autoimmune/autoinflammatory pathways"), F.a, F.s("Chronic synovitis, enthesitis; systemic cytokine storm in sJIA"), F.a, F.e("Joint damage, growth disturbance, uveitis, MAS")])} <p>${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Merck 2025", "Local reality", "This guide"], [
["After methotrexate failure", "TNF inhibitor; IL-1/IL-6 for systemic", "Biologics not on NEML", "Joint injections, specialist referral " + r(1) + " " + LB.loc()],
["Eye screening", "Slit lamp; systemic 1–2×/year", "Few slit lamps", "Prioritise oligo ANA+ every 3–4 months " + r(1) + " " + r(2)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Joint swelling, effusion, morning stiffness, limp; pain may be absent ${r(1)}.</li>
<li>Enthesitis: heel, knee (tibial tuberosity), hip ${r(1)}.</li>
<li>Growth: leg-length difference, small jaw ${r(1)}.</li>
<li>Systemic JIA: quotidian (once-daily) fever for weeks, salmon-pink evanescent rash, nodes, spleen, pericarditis/pleuritis ${r(1)}.</li>
<li>MAS: persistent fever, falling blood counts and ESR, rising ferritin, liver dysfunction, bleeding — emergency ${r(1)} ${LB.exp("MAS LABS STANDARD")}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 3-year-old girl from Paro has had a swollen right knee for 2 months and limps in the morning; no fever, blood count normal, ANA positive. <b>Oligoarticular JIA</b>: paediatric rheumatology, knee joint injection, NSAID, <b>urgent slit-lamp exam</b> and 3-monthly eye screening ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis / osteomyelitis", "Fever, hot joint, acute " + P("bonejoint-child", "Bone & joint infection")],
["Leukaemia", "Night bone pain, pallor, bruising, cytopenias " + P("leukaemia-lymphoma", "Leukaemia")],
["Rheumatic fever", "Migratory arthritis after sore throat, carditis " + P("rhd-child", "RHD")],
["Reactive arthritis", "Recent diarrhoea " + P("reactive-arthritis", "Reactive arthritis")],
["TB arthritis", "Chronic single joint, TB contact " + P("tb-child", "TB (child)")],
["Henoch–Schönlein purpura, SLE", "Purpura; multisystem " + P("hsp-child", "HSP")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>FBC and film (exclude leukaemia), ESR, CRP; ferritin in systemic JIA ${r(1)}.</li>
<li>ANA (immunofluorescence), RF, anti-CCP, HLA-B27 — help classify, negative does not exclude ${r(1)}.</li>
<li>Joint aspiration if infection possible; X-ray/ultrasound ${LB.exp("STANDARD")}.</li>
<li>Slit-lamp examination at diagnosis ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Child joint swelling helper", html: `<div class="calc" data-calc="jiacheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Refer to paediatric rheumatology ${r(1)}.</li>
<li>${dr("methotrexate")} for oligo (extended), polyarticular and psoriatic JIA (commonly 10–15 mg/m² once weekly with folic acid); monitor FBC, AST/ALT, albumin ${r(1)} ${LB.exp("DOSE STANDARD")}.</li>
<li>Intra-articular steroid injections to avoid systemic steroids ${r(1)}.</li>
<li>NSAIDs (${dr("ibuprofen")}, naproxen, indomethacin) for symptoms and enthesitis — they do not change the disease course ${r(1)}.</li>
<li>Systemic steroids only for severe systemic/polyarticular disease, lowest dose (growth, bones) ${r(1)}.</li>
<li>Biologics (TNF, IL-1, IL-6 inhibitors) for refractory or systemic JIA (specialist) ${r(1)}.</li>
<li>Physiotherapy, splints; school support ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("methotrexate"), "First DMARD " + r(1), "2.5 mg"],
[dr("ibuprofen"), "Symptoms " + r(1), "Listed"],
[dr("prednisolone"), "Severe systemic disease only " + r(1), "Listed"],
["TNF/IL-1/IL-6 inhibitors", "Refractory/systemic " + r(1), "Not listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Adolescents:</b> transition to adult rheumatology; RF+ disease behaves like RA ${r(1)} ${P("ra-adult", "RA")}.</li><li><b>Vaccines:</b> avoid live vaccines on biologics/high-dose steroids ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Child with 'JIA' and night bone pain, pallor", "FBC/film — leukaemia first"],
["Systemic JIA child, fever persists, platelets and ESR falling", "Macrophage activation syndrome — emergency " + r(1)],
["No slit lamp nearby", "Refer at least every 3–4 months for eye checks " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Uveitis with cataract/glaucoma/blindness, joint damage and contractures, growth disturbance, osteoporosis, MAS, medication toxicity ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Eye screening every 3–4 months (higher risk) ${r(2)}; blood monitoring on methotrexate ${r(1)}.</li><li>Growth, function, school attendance ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Child with swollen joint", [F.d("Fever/hot joint or abnormal blood count?"), F.a, F.b([["Yes", F.e("Exclude septic arthritis and leukaemia first")], ["No, &gt;6 weeks", F.s("JIA likely: refer, methotrexate/injection, eye screening")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroids before excluding leukaemia", "Masks diagnosis", "FBC and film first"],
["No eye screening", "Silent blindness", "Slit lamp at diagnosis and regularly " + r(1)],
["Relying on NSAIDs alone", "Ongoing joint damage", "Early methotrexate " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Minimum duration for JIA diagnosis?", "Arthritis lasting more than 6 weeks, onset before 16, no other cause.")}
${qa("Intern/MO", "Which JIA type has the most uveitis?", "Oligoarticular, especially ANA-positive (~20%).")}
${qa("Registrar", "Fever pattern in systemic JIA?", "Quotidian — once-daily spikes, often afternoon/evening, with evanescent rash.")}
${qa("Specialist", "Life-threatening complication of systemic JIA?", "Macrophage activation syndrome (7–10%).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Juvenile idiopathic arthritis (Mehta J, Feb 2025).</li>
<li id="ref-2">Kelly E, et al. Uveitis in children. Br J Gen Pract 2023;73(735):475–7. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10544533/" target="_blank" rel="noopener">PMC10544533</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck JIA", "<span class='pass'>Read</span>", "4 Dec 2026"], ["BJGP child uveitis", "<span class='pass'>Read</span>", "N-12 notes"], ["Methotrexate dose, mimics", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
