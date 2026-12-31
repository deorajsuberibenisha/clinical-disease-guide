/* Flexor tendon injury of the hand — NEW (batch N-378, 22 Dec 2026). Related: hand-injuries, mallet-finger, wounds, animal-bite-wounds, hand-pain-approach, hand-elbow-tendinopathy, congenital-hand-differences, trauma-adult, achilles-tendon-rupture, biceps-tendon. Sources (search summaries): Flexor tendon repair reviews (PMC8094509, PMC3293389, PubMed 26793293 — delayed primary repair 2–3 weeks equivalent, multistrand repair, partial early active motion); zone 2/3 outcomes cohort (PMC10382891); early active mobilisation zones II–V (PMC2911933); Cochrane rehabilitation review. Anatomy, zones, FDP/FDS tests, nerve checks, jersey finger, splinting, complications recalled, marked. Calculator: flexcalc. */
registerPage({
id: "flexor-tendon-injury",
title: "Flexor tendon injury of the hand",
subtitle: "Reviews (via search summary): delayed primary repair within 2–3 weeks gives outcomes similar to immediate primary repair; later repair possible but harder with slightly worse results; zone 3 more forgiving than zone 2; multistrand (4–6 strand) locking repair allows early active motion; partial-range active flexion in the first weeks; Cochrane — little RCT evidence for rehabilitation, very low-certainty benefit of early active flexion over modified Kleinert. Recalled: anatomy — FDP (DIP flexion), FDS (PIP flexion); zones I (distal to FDS insertion), II (\"no man's land\", A1 pulley to FDS insertion), III palm, IV carpal tunnel, V forearm; tests — loss of normal finger cascade, FDP (hold PIP, flex DIP), FDS (hold other fingers extended, flex PIP); check digital nerves (two-point discrimination) and perfusion; jersey finger (FDP avulsion, ring finger); management — wash out, close skin, splint wrist and MCPs flexed with IPs extended (dorsal blocking), antibiotics/tetanus, hand surgery referral; hand therapy 12 weeks; complications — adhesions, rupture, stiffness;",
age: "Children and adults", specs: ["ortho","surg","emerg","rehab"],
keywords: ["flexor tendon injury","cut tendon finger","FDP injury","FDS injury","zone 2 flexor tendon","no man's land","jersey finger","finger cascade","tendon repair hand","hand laceration tendon"],
related: ["hand-injuries","mallet-finger","wounds","animal-bite-wounds","hand-pain-approach","hand-elbow-tendinopathy","congenital-hand-differences","trauma-adult","achilles-tendon-rupture","biceps-tendon"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A cut on the palm side of a finger or hand that leaves a finger lying straight when the hand rests (loss of the normal cascade), or unable to bend at the end joint (FDP) or middle joint (FDS), means a flexor tendon is divided — check finger sensation and circulation, wash and close the skin, splint with the wrist and knuckles bent, give antibiotics and tetanus cover and refer to a hand surgeon for repair, ideally within days and no later than 2–3 weeks, followed by about 12 weeks of hand therapy.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Lost cascade.</p></div>
<div><h4>FDP</h4><p>DIP flexion.</p></div>
<div><h4>FDS</h4><p>PIP flexion.</p></div>
<div><h4>Check</h4><p>Nerves, perfusion.</p></div>
<div><h4>Repair</h4><p>Within 2–3 weeks.</p></div>
<div><h4>Rehab</h4><p>Hand therapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, knife and sickle injuries during farming and cooking are common causes; test every finger's FDP and FDS before suturing a palm laceration, and refer to orthopaedics/plastics at JDWNRH within the first week ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in young working adults; zone II injuries have the worst outcomes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Divided tendons retract; healing depends on repair strength, sheath, and controlled motion to prevent adhesions.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best rehabilitation protocol.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Laceration on volar hand; finger held extended at rest.</li><li>Loss of active DIP (FDP) or PIP (FDS) flexion; pain on resisted flexion (partial).</li><li>Numbness (digital nerve injury).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Partial tendon laceration, nerve injury causing weakness, jersey finger, trigger finger, fracture.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical tests; X-ray for foreign body/fracture/bony avulsion.</li><li>Ultrasound if uncertain.</li></ul>
` },

{ id: "staging", title: "Tendon tool", html: `
<p>Enter findings: the tool localises and plans.</p>
<div class="calc" data-calc="flexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Irrigate, close skin, dorsal blocking splint (wrist 20–30° flexion, MCP 70–90° flexion, IPs straight).${r(1,2)}</li><li>Antibiotics if contaminated; tetanus.</li><li>Primary repair ideally within days; delayed primary up to 2–3 weeks.</li><li>Early protected active motion with hand therapist.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cefalexin")} or ${dr("coamoxiclav")} for contaminated wounds/bites; analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: test by tenodesis/cascade; repair under GA.</li><li>Bites: fight bite — washout in theatre.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ring finger can't flex DIP after rugby", "Jersey finger — urgent surgery"],["Palm cut, finger extended at rest", "Divided FDP/FDS — refer"],["Presents 5 weeks after injury", "Secondary reconstruction/grafting"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adhesions, rupture of repair, stiffness, quadriga, bowstringing.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hand therapy 12 weeks; no heavy lifting until 12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Volar hand laceration", [F.s("Cascade, FDP/FDS, nerves"), F.a, F.d("Tendon deficit?"), F.b([["Yes", F.e("Splint, refer for repair")], ["No", F.e("Close wound; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Suturing skin without testing tendons", "Missed injury", "Test FDP/FDS each finger"],["Splinting fingers in flexion only", "Contracture", "Dorsal blocking position"],["Late referral", "Retraction, poorer outcome", "Refer within days"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test for FDP?", "Hold PIP straight, ask to flex DIP.")}
${qa("Intern/MO", "Which zone is 'no man's land'?", "Zone II.")}
${qa("Specialist", "Latest time for delayed primary repair?", "About 2–3 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Flexor tendon repair review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8094509/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Current concepts in flexor tendon repair (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26793293/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Repair timing, technique, rehab", "<span class='warn'>Search summary</span>", "Reviews"],["Anatomy, tests, splint", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "flexcalc"]], "qc")}
` }
]
});
