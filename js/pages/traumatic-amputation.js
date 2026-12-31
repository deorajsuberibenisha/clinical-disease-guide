/* Traumatic amputation and replantation — NEW (batch N-385, 22 Dec 2026). Related: hand-injuries, flexor-tendon-injury, major-haemorrhage, trauma-adult, crush-syndrome, amputation-prosthetics, peripheral-vascular-injury, tetanus-adult, degloving-injury, wounds. Sources (search summaries): Indications and selection for digital amputation and replantation (PubMed 11884116); replantation reviews (PMC11490447, PMC3842345, PMC3213257 — indications, thumb function, contraindications, ischaemia times); predictive factors for digit survival (PubMed 26763268); UK retrospective cohort (warm ischaemia < 6.5 h, office hours); StatPearls replantation; Hand Clinics 2007. Part preservation technique, limb muscle ischaemia, stump care, smoking, terminalisation, phantom pain recalled, marked. Calculator: amputcalc. */
registerPage({
id: "traumatic-amputation",
title: "Traumatic amputation and replantation",
subtitle: "Reviews (via search summary): replantation indications — thumb (over 40% of hand function), multiple digits, single digit distal to FDS insertion, almost any part in children, and hand/wrist/forearm level; single proximal digit debatable; contraindications — severe crush or mangling, multiple-level injury, gross contamination, frozen parts, prolonged warm ischaemia, part stored in non-physiological solution, life-threatening associated injuries; digits tolerate about 12 h warm or 24 h cold ischaemia (4 °C); UK cohort — warm ischaemia < 6.5 h and daytime surgery predicted survival; hypothermic preservation is standard. Recalled: part care — rinse with saline, wrap in saline-moistened gauze, place in sealed plastic bag, put bag in ice-water (never direct ice or freezing); limbs with muscle tolerate only ~6 h warm; stump — direct pressure, tourniquet for major limb bleeding, elevate, saline dressing; tetanus and antibiotics; X-ray part and stump; early call to hand/plastic centre; smoking and diabetes reduce success; if not replantable — terminalisation, length preservation, prosthetics, phantom limb pain;",
age: "All ages", specs: ["surg","ortho","emerg"],
keywords: ["traumatic amputation","amputated finger","replantation","amputated limb","finger amputation","thumb amputation","preserving amputated part","digit replant","machine amputation","fingertip amputation"],
related: ["hand-injuries","flexor-tendon-injury","major-haemorrhage","trauma-adult","crush-syndrome","amputation-prosthetics","peripheral-vascular-injury","tetanus-adult","degloving-injury","wounds"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After a traumatic amputation, control bleeding at the stump with pressure (tourniquet for a limb), resuscitate, then save the part correctly — rinse, wrap in saline-moistened gauze, seal in a plastic bag and place the bag in ice-water (never directly on ice) — and call a replantation centre immediately: thumbs, several fingers, hands, any part in a child and clean single fingers beyond the middle joint are worth replanting, while crushed, contaminated or frozen parts and long warm ischaemia usually are not.${r(1,2)}</p>
<div class="glance">
<div><h4>Stump</h4><p>Pressure, elevate.</p></div>
<div><h4>Part</h4><p>Gauze, bag, ice-water.</p></div>
<div><h4>Never</h4><p>Direct ice.</p></div>
<div><h4>Replant</h4><p>Thumb, many, child.</p></div>
<div><h4>Not</h4><p>Crushed, dirty.</p></div>
<div><h4>Time</h4><p>Digit 12 h warm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, digit replantation is not routinely available and may require urgent referral abroad (India); preserve the part correctly at the BHU or hospital, phone JDWNRH plastic/orthopaedic surgeons at once to decide on transfer, and give tetanus and antibiotics; power tiller and chaff-cutter injuries are common causes ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Digit replant survival is about 80–90% in specialist centres (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ischaemia injures muscle fastest (limbs ~6 h warm); digits without muscle tolerate longer; cooling slows metabolism.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Single-digit replantation proximal to FDS insertion; ischaemia limits.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Complete or partial (incomplete — some tissue bridge) amputation.</li><li>Bleeding, shock in proximal limb amputations.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Near-amputation with vascular injury (revascularisation), degloving/ring avulsion.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray stump and part.</li><li>Hb, crossmatch; assess other injuries.</li></ul>
` },

{ id: "staging", title: "Amputation tool", html: `
<p>Enter details: the tool advises on replantation suitability.</p>
<div class="calc" data-calc="amputcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ATLS; haemorrhage control; analgesia.${r(1,2)}</li><li>Preserve part (gauze, bag, ice-water at ~4 °C).</li><li>Urgent referral to replant centre with ischaemia time.</li><li>Not replantable: debridement, terminalisation preserving length, early prosthetic planning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefazolin")}; ${dr("tetanus_ig")}; ${dr("morphine")}; ${dr("tranexamic_acid")} for major limb bleeding.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: replant almost all parts.</li><li>Smokers/diabetics: lower success, counsel.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clean thumb amputation, 2 h", "Preserve, urgent replant centre"],["Crushed index finger tip", "Terminalisation"],["Part brought in on direct ice", "Rewrap correctly; frostbite risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Replant failure, infection, cold intolerance, stiffness, phantom pain, psychological distress.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hand therapy, prosthetics, mental health.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Amputation", [F.s("Stop bleeding, preserve part"), F.a, F.d("Replantable?"), F.b([["Yes", F.e("Urgent replant centre")], ["No", F.e("Terminalise, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Part in direct ice/water", "Tissue damage", "Gauze, bag, ice-water"],["Delayed referral", "Ischaemia", "Call immediately"],["Clamping vessels blindly", "Damages vessels for replant", "Pressure/tourniquet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How to transport part?", "Saline gauze, sealed bag, in ice-water.")}
${qa("Intern/MO", "Strong indication?", "Thumb.")}
${qa("Specialist", "Digit warm ischaemia tolerance?", "About 12 hours (24 cold).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Indications and selection for digital replantation (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/11884116/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Replantation of digits: predictive factors (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26763268/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, contraindications, ischaemia", "<span class='warn'>Search summary</span>", "Reviews"],["Part preservation, stump care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "amputcalc"]], "qc")}
` }
]
});
