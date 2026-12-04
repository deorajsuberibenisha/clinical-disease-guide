/* Polymyalgia rheumatica (PMR) and giant cell arteritis (GCA) — adults over 50. NEW page (batch N-13, 4 Dec 2026, session f75a768b).
   Sources read directly: 2025 EULAR recommendations for the management of PMR and primary large vessel vasculitis (Mukhtyar CB, et al. Ann Rheum
   Dis 2026, doi:10.1016/j.ard.2026.06.009 — abstract read: refer all suspected PMR/GCA/Takayasu for specialist assessment, suspected GCA within
   24 h; strong suspicion of GCA → start glucocorticoids without delay, before confirmation; most suspected PMR can wait for confirmation;
   induction prednisone-equivalent 15–25 mg/day for PMR and 40–60 mg/day for GCA/Takayasu; tapering guidance; IL-6 receptor inhibitors (PMR,
   GCA) or upadacitinib (GCA) as adjuncts; methotrexate an alternative); Merck Manual Professional — Giant cell arteritis (Villa-Forte, Dec 2024,
   updated Sept 2026: aorta and cranial branches; PMR symptoms common; fever, weight loss; new headache, scalp tenderness, jaw/tongue claudication,
   diplopia, amaurosis fugax → irreversible blindness, other eye at risk; suspect if >50 with new headache, cranial ischaemia, jaw pain, temporal
   tenderness, unexplained fever/anaemia; ESR, CRP, CBC, temporal artery biopsy (still positive up to 2 weeks on steroids) or ultrasound;
   prednisone 40–60 mg 4 weeks then taper; visual symptoms → IV methylprednisolone 500–1000 mg daily 3–5 days; ≥2 years treatment; >half get
   steroid complications; tocilizumab; low-dose aspirin selected). PMR clinical features (bilateral shoulder/hip girdle aching, morning stiffness)
   are standard — marked. NEML 2025: prednisolone, methylprednisolone, methotrexate, aspirin, calcium/vitamin D; no tocilizumab. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "pmr-gca-adult",
title: "Polymyalgia Rheumatica & Giant Cell Arteritis",
subtitle: "An older adult with new stiff, aching shoulders and hips, or a new headache with jaw pain and scalp tenderness: check ESR/CRP; for possible giant cell arteritis start high-dose prednisolone the same day and refer within 24 hours — sight is at stake",
age: "Adult (over 50)", specs: ["rheum", "medicine", "eye", "neuro"],
keywords: ["polymyalgia rheumatica", "PMR", "giant cell arteritis", "temporal arteritis", "GCA", "jaw claudication", "scalp tenderness", "shoulder girdle stiffness", "high ESR elderly", "prednisolone PMR", "temporal artery biopsy", "large vessel vasculitis", "Takayasu arteritis", "amaurosis fugax"],
related: ["sudden-vision-loss", "headache-adult", "ra-adult", "osteoporosis-adult", "myeloma-adult", "fever-approach", "shoulder-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">PMR and GCA are linked inflammatory diseases of people over 50. PMR causes girdle pain and stiffness; GCA inflames large arteries and can <b>blind within days</b> ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>GCA red flags</h4><p>New headache, scalp tenderness, jaw/tongue claudication, visual disturbance, tender thick temporal artery ${r(2)}.</p></div>
<div><h4>GCA action</h4><p>Strong suspicion → ${dr("prednisolone")} 40–60 mg today, specialist within 24 h; visual symptoms → IV methylprednisolone ${r(1)} ${r(2)}.</p></div>
<div><h4>PMR</h4><p>Bilateral shoulder ± hip aching with morning stiffness, high ESR/CRP → confirm, then prednisolone 15–25 mg/day ${r(1)} ${LB.exp("PMR FEATURES STANDARD")}.</p></div>
<div><h4>Long course</h4><p>Taper slowly; GCA usually ≥2 years; protect bones and stomach ${r(2)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Prednisolone, methylprednisolone, methotrexate, aspirin and calcium/vitamin D are on the NEML; tocilizumab is not ${LB.loc()}. Temporal artery biopsy/ultrasound is limited — treat GCA on clinical suspicion, as EULAR advises ${r(1)}.</p>`)}
` },

{ id: "overview", title: "Spectrum", html: `
${tbl(["Condition", "Features"], [
["Polymyalgia rheumatica", "Age &gt;50; bilateral shoulder/hip girdle pain and stiffness; raised ESR/CRP " + LB.exp("STANDARD")],
["Cranial GCA", "Headache, scalp tenderness, jaw claudication, vision loss " + r(2)],
["Large-vessel GCA", "Aorta and arm arteries: arm claudication, bruits, unequal BP, fever of unknown origin " + r(2)],
["Takayasu arteritis", "Younger (often women); large-vessel; same EULAR set " + r(1)]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("GCA", [F.s("Granulomatous inflammation of large/medium arteries"), F.a, F.s("Narrowing of ophthalmic, posterior ciliary and cranial branches"), F.a, F.e("Optic nerve ischaemia → irreversible blindness; stroke; aortic aneurysm")])} <p>${r(2)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "EULAR 2025", "Local reality", "This guide"], [
["Confirm before treating GCA", "No — start steroids without delay on strong suspicion", "Biopsy rarely available", "Treat on suspicion " + r(1)],
["Adjunct therapy", "IL-6R inhibitor or upadacitinib; methotrexate alternative", "Only methotrexate on NEML", "Methotrexate for relapses/steroid toxicity " + r(1)]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>GCA: severe new headache, scalp pain when combing, jaw/tongue claudication, diplopia, amaurosis fugax, sudden vision loss; fever, weight loss, sweats ${r(2)}.</li>
<li>PMR: aching and stiffness of both shoulders (± neck, hips), worse in the morning, difficulty getting out of bed or raising arms ${LB.exp("STANDARD")}.</li>
<li>Labs: high ESR/CRP, anaemia of chronic disease, high platelets, low albumin ${r(2)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 74-year-old man from Bumthang has 3 weeks of headache, pain when chewing, and stiff aching shoulders; today he saw a curtain over his left eye for 5 minutes. Tender, thickened temporal artery; ESR 95. <b>GCA with visual symptoms</b>: IV methylprednisolone now (or prednisolone 60 mg if IV not possible), same-day ophthalmology, rheumatology within 24 h ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Rheumatoid arthritis (late onset)", "Small joint synovitis, anti-CCP " + P("ra-adult", "RA")],
["Myeloma / cancer", "Bone pain, paraprotein " + P("myeloma-adult", "Myeloma")],
["Shoulder capsulitis, rotator cuff", "Unilateral, normal ESR " + P("shoulder-adult", "Shoulder")],
["Hypothyroidism, myositis", "TSH, CK " + LB.exp("STANDARD")],
["Infection (endocarditis, TB)", "Fever, cultures " + P("endocarditis-adult", "Endocarditis")]
])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>ESR, CRP, FBC ${r(2)}; also for PMR mimics: TSH, CK, calcium, protein electrophoresis, RF/anti-CCP, urinalysis ${LB.exp("STANDARD")}.</li>
<li>GCA: temporal artery biopsy (still positive up to 2 weeks after starting steroids) or temporal artery ultrasound ${r(2)}.</li>
<li>Do not delay steroids for tests when GCA is strongly suspected ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "PMR / GCA helper", html: `<div class="calc" data-calc="pmrgca"></div>` },

{ id: "manage", title: "Management", html: `
<h3>GCA ${r(1)} ${r(2)}</h3>
<ul>
<li>${dr("prednisolone")} 40–60 mg/day immediately on strong suspicion; refer within 24 h.</li>
<li>Visual symptoms: IV ${dr("methylprednisolone")} 500–1000 mg daily for 3–5 days, then oral.</li>
<li>Continue ~4 weeks, then taper slowly (e.g. by 5–10 mg/week to 40 mg, then 2.5–5 mg/week to 10–20 mg, then slower); usually ≥2 years.</li>
<li>Adjunct to spare steroids: tocilizumab (not on NEML) or ${dr("methotrexate")}; low-dose ${dr("aspirin")} in selected patients.</li>
</ul>
<h3>PMR ${r(1)}</h3>
<ul><li>Confirm diagnosis first (most cases); prednisolone 15–25 mg/day, then gradual taper; methotrexate if relapsing.</li></ul>
<h3>Everyone on steroids</h3>
<ul><li>Calcium and vitamin D, bone protection, PPI if GI risk, glucose and BP checks ${r(2)} ${LB.exp("STANDARD")} ${P("osteoporosis-adult", "Osteoporosis")}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("prednisolone"), "GCA 40–60 mg; PMR 15–25 mg " + r(1), "5, 20 mg"],
[dr("methylprednisolone"), "GCA with visual loss 500–1000 mg IV × 3–5 d " + r(2), "500 mg injection"],
[dr("methotrexate"), "Steroid-sparing " + r(1), "2.5 mg"],
[dr("aspirin"), "Selected GCA " + r(2), "Listed"],
["Tocilizumab", "Steroid-sparing " + r(1) + " " + r(2), "Not listed"]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul><li><b>Diabetes:</b> steroids worsen control — monitor ${LB.exp("STANDARD")}.</li><li><b>Under 50 with large-vessel disease:</b> think Takayasu ${r(1)}.</li></ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["ESR normal but classic GCA symptoms", "Still treat and refer — normal ESR does not exclude " + LB.exp("STANDARD")],
["PMR not improving within a week on 15–25 mg", "Reconsider diagnosis " + LB.exp("STANDARD")],
["Relapse on tapering", "Increase to last effective dose; consider methotrexate " + r(1)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Permanent blindness, stroke, aortic aneurysm/dissection (late), steroid toxicity in more than half (fractures, diabetes, infection) ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Symptoms + CRP (better than ESR alone) at each taper step ${r(2)}.</li><li>Long-term watch for aortic aneurysm in GCA ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Age &gt;50: girdle pain or new headache", [F.d("Headache, jaw claudication, scalp tenderness or visual symptoms?"), F.a, F.b([["Yes (GCA)", F.e("Steroid today (IV if vision); refer &lt;24 h; biopsy/ultrasound")], ["No (PMR picture)", F.s("ESR/CRP, exclude mimics → prednisolone 15–25 mg")]])])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for biopsy before GCA steroids", "Blindness", "Treat on suspicion " + r(1)],
["Treating PMR with GCA doses", "Unnecessary toxicity", "15–25 mg for PMR " + r(1)],
["Missing GCA symptoms in PMR", "Silent progression to vision loss", "Ask about headache, jaw, vision at every visit"]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Starting prednisolone dose in GCA vs PMR (EULAR 2025)?", "GCA 40–60 mg/day; PMR 15–25 mg/day.")}
${qa("Intern/MO", "Should GCA treatment wait for biopsy?", "No — start without delay; biopsy remains positive for up to 2 weeks.")}
${qa("Registrar", "Treatment of GCA with visual symptoms?", "IV methylprednisolone 500–1000 mg daily for 3–5 days.")}
${qa("Specialist", "Adjunct steroid-sparing options?", "IL-6 receptor inhibitor (tocilizumab), upadacitinib (GCA), or methotrexate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mukhtyar CB, et al. 2025 EULAR recommendations for the management of polymyalgia rheumatica and primary large vessel vasculitis. Ann Rheum Dis 2026. doi:10.1016/j.ard.2026.06.009</li>
<li id="ref-2">Merck Manual Professional Edition. Giant cell arteritis (Villa-Forte A, Dec 2024, updated Sept 2026).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["EULAR 2025 PMR/LVV", "<span class='pass'>Abstract read</span>", ""], ["Merck GCA", "<span class='pass'>Read</span>", "4 Dec 2026"], ["PMR features, mimics tests", "<span class='unv'>Standard</span>", "Marked"]], "qc")}` }
]
});
})();
