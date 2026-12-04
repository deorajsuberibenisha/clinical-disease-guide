/* Reactive arthritis — adults (child note). NEW page (batch N-13, 4 Dec 2026, session f75a768b).
   Sources read directly: Merck Manual Professional — Reactive arthritis (Yaseen, May 2026: acute spondyloarthropathy after genitourinary
   (Chlamydia trachomatis; men 20–40) or enteric infection (Shigella, Salmonella, Campylobacter, Yersinia); asymmetric oligoarthritis of lower limbs
   and toes, large often minimally painful knee effusions, dactylitis, enthesitis (plantar fasciitis, Achilles), back pain in severe disease;
   mucocutaneous ulcers, circinate balanitis, keratoderma blennorrhagicum, conjunctivitis, anterior uveitis, urethritis 7–14 days after contact;
   diagnosis clinical; consider HIV in severe cases; disseminated gonococcal infection mimics (more migratory, upper and lower limbs, tenosynovitis);
   NSAIDs e.g. indomethacin 25–50 mg three times daily; doxycycline 100 mg twice daily up to 3 months for chlamydia-induced — controversial;
   sulfasalazine, methotrexate, then TNF inhibitors; local steroid injection; physiotherapy; uveitis treated as usual; screen HIV/STIs and treat
   partners; often resolves in 3–4 months, up to 50% recurrent/prolonged, esp. chlamydia and HLA-B27). NEML 2025 (indomethacin, diclofenac,
   sulfasalazine, methotrexate, doxycycline, azithromycin IV only). Septic arthritis exclusion and joint aspiration are standard — marked.
   Covers remaining-list item 'Reactive arthritis'. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "reactive-arthritis",
title: "Reactive Arthritis",
subtitle: "A swollen knee, ankle or 'sausage' toe 1–4 weeks after diarrhoea or a urethral discharge: exclude septic and gonococcal arthritis by aspiration, treat with an NSAID, test and treat sexually transmitted infection in patient and partner, and watch the eyes",
age: "Adult (child note)", specs: ["rheum", "id", "ortho"],
keywords: ["reactive arthritis", "Reiter syndrome", "post-dysenteric arthritis", "sexually acquired reactive arthritis", "chlamydia arthritis", "dactylitis", "sausage toe", "enthesitis", "keratoderma blennorrhagicum", "circinate balanitis", "conjunctivitis arthritis urethritis", "HLA-B27", "acute oligoarthritis", "gonococcal arthritis"],
related: ["spondyloarthritis-adult", "bonejoint-adult", "gout-adult", "sti-adult", "ge-adult", "uveitis", "hiv-adult", "ra-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">An immune arthritis triggered by a gut or genital infection elsewhere. The joint itself is <b>sterile</b> — but septic and gonococcal arthritis must be excluded first ${r(1)} ${LB.exp("SEPTIC EXCLUSION — STANDARD")}.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Acute asymmetric arthritis of knees, ankles, toes; dactylitis; heel pain; after diarrhoea or urethritis ${r(1)}.</p></div>
<div><h4>Look for</h4><p>Conjunctivitis/uveitis, mouth ulcers, circinate balanitis, scaly palms/soles (keratoderma) ${r(1)}.</p></div>
<div><h4>Treat</h4><p>NSAID (e.g. indomethacin); joint injection for resistant joints; sulfasalazine if persistent ${r(1)}.</p></div>
<div><h4>Don't forget</h4><p>STI and HIV screen; treat partners ${r(1)} ${P("sti-adult", "STI")}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Indomethacin, diclofenac, sulfasalazine, methotrexate and doxycycline are on the NEML ${r(2)}. Dysentery (Shigella) outbreaks and STIs are common triggers ${LB.loc()}. A hot single joint with fever is septic until proven otherwise ${P("bonejoint-adult", "Bone & joint infection")}.</p>`)}
` },

{ id: "overview", title: "Triggers", html: `
${tbl(["Form", "Organisms / group"], [
["Sexually acquired", "Chlamydia trachomatis; mainly men 20–40 " + r(1)],
["Post-dysenteric", "Shigella, Salmonella, Campylobacter, Yersinia; men and women " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Reactive arthritis", [F.s("Gut or genital infection"), F.a, F.s("Immune response cross-reacts at joints, entheses, eyes, skin (HLA-B27 increases risk/chronicity)"), F.a, F.e("Sterile arthritis 1–4 weeks later")])} <p>${r(1)} ${LB.exp("TIMING STANDARD")}</p>` },

{ id: "conflicts", title: "Where evidence differs", html: `
${tbl(["Topic", "Merck 2026", "This guide"], [
["Long doxycycline for chlamydia-triggered", "May speed recovery — controversial", "Treat the STI and partner; long courses only via specialist " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Asymmetric oligoarthritis, mainly lower limbs and toes; large knee effusions that are surprisingly little painful ${r(1)}.</li>
<li>Enthesitis (heel, Achilles), dactylitis; back pain in severe disease ${r(1)}.</li>
<li>Urethritis 7–14 days after sex, conjunctivitis, anterior uveitis; mouth ulcers, circinate balanitis, keratoderma blennorrhagicum ${r(1)}.</li>
<li>Fever, fatigue, weight loss ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 31-year-old man from Gelephu has a swollen left knee and a sausage-shaped second toe 3 weeks after a burning urethral discharge; his eyes were red last week. Knee aspirate: inflammatory, Gram stain and culture negative. <b>Sexually acquired reactive arthritis</b>: NSAID, chlamydia/gonorrhoea treatment for him and his partner, HIV and syphilis tests, eye check ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Septic arthritis", "Single hot joint, fever, organisms on aspirate " + P("bonejoint-adult", "Bone & joint infection")],
["Disseminated gonococcal infection", "Migratory, upper and lower limbs, tenosynovitis, pustules " + r(1)],
["Gout", "Crystals, first MTP, older men " + P("gout-adult", "Gout")],
["Psoriatic arthritis", "Psoriasis, nail pits " + P("psoriasis", "Psoriasis")],
["Rheumatic fever (young)", "Migratory, recent sore throat " + P("rhd-adult", "RHD")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li><b>Joint aspiration</b>: cell count, Gram stain, culture, crystals ${LB.exp("STANDARD")}.</li>
<li>Urine/urethral/cervical NAAT for chlamydia and gonorrhoea; stool culture if diarrhoea persists ${LB.exp("STANDARD")}.</li>
<li>HIV and syphilis tests ${r(1)}; CRP/ESR; HLA-B27 (prognosis) ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Acute arthritis helper", html: `<div class="calc" data-calc="reacheck"></div>` },

{ id: "manage", title: "Management", html: `
<ul>
<li>NSAIDs, e.g. <a href="#/fdb/indometacin">indomethacin</a> 25–50 mg three times daily with food ${r(1)}.</li>
<li>Intra-articular or enthesis steroid injection for resistant joints (after infection excluded) ${r(1)}.</li>
<li>Persistent: ${dr("sulfasalazine")}, then ${dr("methotrexate")}, then TNF inhibitor (specialist) ${r(1)}.</li>
<li>Treat the triggering STI and partners per STI guide; long doxycycline only on specialist advice ${r(1)} ${P("sti-adult", "STI")}.</li>
<li>Uveitis: same-day ophthalmology; conjunctivitis and skin lesions — symptomatic ${r(1)} ${P("uveitis", "Uveitis")}.</li>
<li>Physiotherapy during recovery ${r(1)}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[`<a href="#/fdb/indometacin">Indomethacin</a>`, "25–50 mg three times daily " + r(1), "25 mg capsule"],
[dr("sulfasalazine"), "Persistent arthritis " + r(1), "500 mg"],
[dr("methotrexate"), "Severe/persistent " + r(1), "2.5 mg"],
[dr("doxycycline"), "Chlamydia (STI treatment) " + r(1), "Listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Children:</b> post-dysenteric reactive arthritis occurs; exclude septic arthritis and JIA ${P("jia-child", "JIA")} ${LB.exp("STANDARD")}.</li><li><b>HIV:</b> severe reactive arthritis — test ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["No aspiration possible, hot knee + fever", "Treat as septic arthritis until proven otherwise " + LB.exp("STANDARD")],
["Recurrent episodes over years", "HLA-B27 chronic SpA — rheumatology " + P("spondyloarthritis-adult", "axSpA")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Chronic or recurrent arthritis (up to 50%), sacroiliitis/spondylitis, uveitis with vision loss, rarely aortitis ${r(1)} ${LB.exp("AORTITIS STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Most settle in 3–4 months ${r(1)}.</li><li>Review at 3 months; refer if persistent ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Acute oligoarthritis", [F.s("Aspirate: Gram, culture, crystals"), F.a, F.d("Infection or crystals?"), F.a, F.b([["Yes", F.s("Septic / gout pathway")], ["No + recent diarrhoea/urethritis", F.e("Reactive arthritis: NSAID, STI care, eye check")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling a septic joint 'reactive'", "Joint destruction, sepsis", "Aspirate first"],
["Not treating the partner", "Reinfection", "Partner notification " + r(1)],
["Ignoring red eye", "Uveitis vision loss", "Same-day eye review"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Two common triggering infections?", "Genital Chlamydia trachomatis; enteric Shigella, Salmonella, Campylobacter or Yersinia.")}
${qa("Intern/MO", "First-line treatment?", "NSAIDs, e.g. indomethacin.")}
${qa("Registrar", "Main mimic to exclude?", "Septic (including disseminated gonococcal) arthritis.")}
${qa("Specialist", "Who gets chronic disease?", "Up to 50%, especially chlamydia-triggered and HLA-B27-positive patients.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Edition. Reactive arthritis (Yaseen K, May 2026).</li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck reactive arthritis", "<span class='pass'>Read</span>", "4 Dec 2026"], ["Aspiration, septic exclusion", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
