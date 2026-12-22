/* Cracked heels (heel fissures) — NEW (batch N-164, 22 Dec 2026). Related: corns-calluses, diabeticfoot-adult, asteatotic-eczema, psoriasis, hand-foot-dermatitis, fungal-skin, thyroid-adult, leprosy, plantar-fasciitis. Sources (search summaries): BPAC NZ cracked heels 2014: usually cosmetic but may deepen, become painful, infected; in diabetes can lead to ulcers; 10% urea commonest, 25% for severe fissures; pumice after softening; podiatry for severe. NHS BNSSG diabetes dry skin self-care 2025: 10% urea for prevention, 25% when skin more affected; active monitoring if ulcer risk. RCT (PubMed 28627029) urea–glycerine–petrolatum cream improved open fissure healing in diabetes. Tinea pedis association, hydrocolloid/liquid skin adhesive for fissures, hypothyroid check recalled, marked. Calculator: heelcheck. */
registerPage({
id: "heel-fissures",
title: "Cracked heels (heel fissures)",
subtitle: "Cracked heels come from dry, thickened skin on the heel splitting under pressure. They are common with barefoot walking, open footwear, cold dry climates, diabetes, hypothyroidism, eczema and psoriasis. Soften the skin with urea creams, reduce the thick skin gently, and protect the feet. In diabetes, deep fissures can become ulcers and need foot care review.",
age: "Adults, older adults", specs: ["derm","medicine"],
keywords: ["cracked heels","heel fissures","fissured heels","heel cracks","dry feet","xerosis feet","urea cream","callus heel","bleeding heel cracks"],
related: ["corns-calluses","diabeticfoot-adult","asteatotic-eczema","psoriasis","hand-foot-dermatitis","fungal-skin","thyroid-adult","leprosy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Urea 10% routinely, 25% for severe fissures;${r(1,2)} pumice after softening; podiatry if severe;${r(1)} in diabetes, fissures can become ulcers.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Dry thick skin + pressure.</p></div>
<div><h4>Treat</h4><p>Urea cream twice daily.</p></div>
<div><h4>Reduce</h4><p>Pumice after soaking.</p></div>
<div><h4>Protect</h4><p>Closed heels, socks.</p></div>
<div><h4>Check</h4><p>Diabetes, thyroid, tinea.</p></div>
<div><h4>Danger</h4><p>Diabetic + deep crack.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cold dry winters and barefoot or open-sandal walking make cracked heels very common ${LB.loc()}. Petroleum jelly or locally made butter-based balms under socks overnight are a low-cost alternative when urea cream is unavailable ${LB.exp()}. Numb feet with fissures — check for diabetes and leprosy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in older adults; usually cosmetic but painful fissures limit walking.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Xerosis + hyperkeratosis loses elasticity; heel fat pad expands sideways on weight-bearing; skin splits. Neuropathy (reduced sweating) worsens dryness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Urea strength choice varies; evidence is modest.${r(1,3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Thick yellow callus on heel rim with linear cracks; pain, bleeding in deep fissures.</li><li>Signs of infection: redness, pus, swelling.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tinea pedis (moccasin), psoriasis, eczema/keratoderma, juvenile plantar dermatosis, palmoplantar keratoderma, leprosy neuropathy.</p>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Check sensation (monofilament), pulses, glucose/HbA1c; thyroid if other features; KOH if scaling extends.</li></ul>
` },

{ id: "staging", title: "Heel fissure checker", html: `
<p>Tick features: the tool grades severity and advises care.</p>
<div class="calc" data-calc="heelcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Soak feet 10 minutes, pat dry, pumice gently; urea 10–25% cream twice daily; socks overnight.${r(1,2)}</li><li>Closed-heel footwear; avoid barefoot walking.</li><li>Deep fissures: urea 25%, liquid adhesive or hydrocolloid to close cracks ${LB.exp()}; podiatry.${r(1)}</li><li>Treat tinea, eczema or psoriasis.</li><li>Diabetes: never cut skin yourself; daily foot checks; foot clinic if fissure deep or infected.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Urea cream, petroleum jelly (plain text); ${dr("clotrimazole")} for tinea; ${dr("cloxacillin")} for infected fissure.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes with neuropathy: risk of ulcer and infection — foot care review.${r(1,2)}</li><li>Elderly: reduced ability to reach feet — family help.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, numb feet, bleeding heel crack", "Foot clinic; dressing; off-load"],["Red swollen heel with pus", "Antibiotics, assess for diabetic foot infection"],["Scaling both soles, itchy", "Treat tinea pedis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pain, infection/cellulitis, diabetic foot ulcer.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Daily maintenance with emollient; review in 2–4 weeks if deep fissures; diabetic foot review yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cracked heels", [F.s("Check diabetes, sensation, infection"), F.a, F.d("Diabetes/neuropathy or infection?"), F.b([["Yes", F.e("Foot clinic, treat infection, protect")], ["No", F.e("Soak, pumice, urea cream, closed shoes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cutting callus with a blade at home", "Wounds, infection", "Pumice/podiatry"],["Ignoring diabetes", "Ulcer, amputation", "Check glucose and sensation"],["Plain lotion only", "Little effect on thick skin", "Urea-based cream"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main topical treatment?", "Urea-based emollient.")}
${qa("Intern/MO", "Urea strength for severe fissures?", "25%.")}
${qa("Specialist", "Why do fissures matter in diabetes?", "Can progress to ulcer and infection.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BPAC NZ. Cracked heels. 2014 (via search summary). <a href="https://bpac.org.nz/BPJ/2014/December/cracked-heels.aspx" target="_blank" rel="noopener">BPAC NZ</a></li>
<li id="ref-2">NHS BNSSG. Dry skin: self-care guide for patients with diabetes, 2025 (via search summary). <a href="https://remedy.bnssg.icb.nhs.uk/media/2dab0txu/dry-skin-a-self-care-guide-for-patients-with-diabetes-2025.pdf" target="_blank" rel="noopener">NHS BNSSG</a></li>
<li id="ref-3">Urea, glycerine and petrolatum cream for heel fissures in diabetes: RCT (PubMed 28627029) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28627029/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Urea strengths, diabetes risk", "<span class='warn'>Search summary</span>", "BPAC/NHS"],["Adhesive closure, thyroid check", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "heelcheck"]], "qc")}
` }
]
});
