/* High-pressure injection injury — NEW (batch N-385, 22 Dec 2026). Related: hand-injuries, flexor-tendon-injury, compartment-adult, traumatic-amputation, ssti-adult, tetanus-adult, wounds, occupational-health, degloving-injury, necfasc-fournier. Sources (search summaries): High-pressure injection injury of the hand — a rare but true surgical emergency (PMC11721198); PMC2291478 review; MSD/Merck Manual high-pressure injection injuries (no expressing/ice, open wound, amputation 50–80% solvents, delay ≥ 6 h); BOA guidance; Medscape; HealthLinkBC. Clinical appearance, X-ray, tendon sheath spread, antibiotics, avoidance of digital block (reasoned), steroids, air/water injections recalled, marked. Calculator: hpicalc. */
registerPage({
id: "high-pressure-injection-injury",
title: "High-pressure injection injury",
subtitle: "Reviews and manuals (via search summary): a true surgical emergency — paint, grease, solvents, hydraulic fluid injected through a tiny wound; standard care is surgical exploration with removal of as much foreign material as possible by irrigation and debridement in theatre; amputation rates up to 50–80% with solvents/paint; risk rises if treatment delayed 6 hours or more; do not express fluid or apply ice; wounds usually left open to heal by secondary intention; most in non-dominant hand of men in their 30s. Recalled: innocent-looking pinhole on index finger tip/palm with later severe pain and swelling; X-ray (radio-opaque paint, air); spreads along tendon sheaths; compartment syndrome; broad-spectrum antibiotics, tetanus, elevation; avoid digital ring block (adds volume) — use proximal block/general anaesthesia; steroids debated; air/water injection less harmful but still assess; repeat debridement; hand therapy;",
age: "Adults (workers using spray guns, grease guns, hydraulics)", specs: ["surg","ortho","emerg"],
keywords: ["high-pressure injection injury","grease gun injury","paint gun injury","injection injury finger","hydraulic fluid injury","spray gun hand injury","airless paint sprayer","diesel injection injury","pinhole finger wound"],
related: ["hand-injuries","flexor-tendon-injury","compartment-adult","traumatic-amputation","ssti-adult","tetanus-adult","wounds","occupational-health","degloving-injury","necfasc-fournier"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A tiny pinhole wound on a finger from a grease gun, paint sprayer or hydraulic line can hide paint or solvent forced deep along tendon sheaths — it looks trivial at first but destroys tissue within hours: treat it as a surgical emergency, do not squeeze the wound or apply ice, X-ray, give antibiotics and tetanus, elevate, and get the patient to a hand surgeon for debridement in theatre within 6 hours — delay and solvents raise the amputation risk to over half.${r(1,2)}</p>
<div class="glance">
<div><h4>Looks</h4><p>Pinhole only.</p></div>
<div><h4>Agents</h4><p>Paint, grease, solvent.</p></div>
<div><h4>Do not</h4><p>Squeeze, ice.</p></div>
<div><h4>Do</h4><p>Theatre &lt; 6 h.</p></div>
<div><h4>Risk</h4><p>Amputation.</p></div>
<div><h4>Leave</h4><p>Wound open.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, these injuries occur in vehicle workshops, hydropower plants and construction (grease guns, hydraulic lines, paint sprayers); refer immediately to the surgeons at JDWNRH or the nearest referral hospital even if the wound looks minor ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but often under-triaged as a minor puncture (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Material under thousands of psi spreads along fascial planes and tendon sheaths, causing chemical inflammation, vascular compression and necrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of corticosteroids; open vs closed wound management.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Small entry wound, initially little pain.</li><li>Over hours: severe pain, swelling, pallor, numbness.</li><li>Signs of tenosynovitis or compartment syndrome.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Simple puncture wound, flexor tenosynovitis, cellulitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray hand (paint, air spread).</li><li>Identify substance (safety data sheet).</li></ul>
` },

{ id: "staging", title: "HPI tool", html: `
<p>Enter details: the tool rates urgency.</p>
<div class="calc" data-calc="hpicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Urgent hand surgery: wide exploration, debridement, irrigation; wound left open; repeat debridement.${r(1,2)}</li><li>Elevate, splint, analgesia; no digital block.</li><li>Antibiotics, tetanus.</li><li>Hand therapy after.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("coamoxiclav")} or ${dr("cefazolin")}; ${dr("tetanus_ig")}; ${dr("morphine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Air/water injection: less tissue damage, but observe and assess.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painless pinhole from grease gun", "Urgent hand surgeon"],["Paint injection, 8 h delay", "Theatre now; counsel amputation risk"],["Air injection, no swelling", "Observe, review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Amputation, infection, stiffness, chronic pain, oleogranuloma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hand therapy, occupational safety.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Injection wound", [F.s("Substance, time"), F.a, F.d("Paint/grease/solvent?"), F.b([["Yes", F.e("Theatre urgently")], ["No", F.e("Assess, observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Discharging with dressing", "Amputation", "Surgical emergency"],["Digital block", "Increased pressure", "Proximal block/GA"],["Squeezing wound", "Further spread", "Do not express"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why dangerous despite small wound?", "Material spreads deep, causes necrosis.")}
${qa("Intern/MO", "Time target?", "Theatre within 6 hours.")}
${qa("Specialist", "Worst substances?", "Solvents and paint.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">High-pressure injection injury — a true surgical emergency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11721198/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MSD Manual — High-pressure injection injuries (via search summary). <a href="https://msdmanuals.com/professional/special-subjects/occupational-and-environmental-medicine/high-pressure-injection-injuries" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Emergency surgery, amputation risk, no ice", "<span class='warn'>Search summary</span>", "Reviews, manual"],["Digital block avoidance, steroids", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hpicalc"]], "qc")}
` }
]
});
