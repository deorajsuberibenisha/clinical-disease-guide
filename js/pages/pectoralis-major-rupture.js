/* Pectoralis major tendon rupture — NEW (batch N-346, 22 Dec 2026). Related: shoulder-adult, biceps-tendon, shoulder-dislocation, anabolic-steroid-misuse, achilles-tendon-rupture, knee-extensor-mechanism-injuries, chest-pain-adult-approach, rhabdomyolysis, sprain-adult, elbow-injuries. Sources (search summaries): Reviews PMC6378447, PMC6391551, PMC7560649, PMC9797018, PMC3666500 (men 20–40 bench press; MRI with dedicated sequences investigation of choice; chronic ≥ 6 weeks; earlier repair better function; repair recommended over nonoperative; high RTS); 2018 meta-analysis (no significant difference by timing; low-quality evidence); HSS (sling 4–6 weeks); military chronic direct repair series (PubMed 25556808); graft reconstruction when direct repair not possible. Clinical signs, steroid history, non-operative indications recalled, marked. Calculator: pecmajcalc. */
registerPage({
id: "pectoralis-major-rupture",
title: "Pectoralis major tendon rupture",
subtitle: "Rupture of the pectoralis major tendon, most often in men aged 20–40 during bench press (eccentric load), often linked to anabolic steroid use (via search summary). Via search summary: MRI is the investigation of choice; Surgical repair beats non-operative care for pain and function, with high return to sport; Earlier repair is favoured; tears are chronic after 6 weeks (timing evidence is low quality); Chronic tears: direct repair or graft reconstruction; Sling for 4–6 weeks after surgery; Recalled: A pop with axillary fold asymmetry and bruising; Weak adduction and internal rotation; Ask about anabolic steroids; Non-operative care for elderly, low-demand or muscle-belly tears;",
age: "Men 20–40 (weightlifters); rarely older adults", specs: ["ortho","emerg"],
keywords: ["pectoralis major rupture","bench press injury","chest wall tendon tear","axillary fold asymmetry","anabolic steroid tendon rupture","MRI pectoralis","surgical repair pectoralis","chronic pectoralis tear graft","pop chest weightlifting","weak adduction","sling after repair","weightlifter injury"],
related: ["shoulder-adult","biceps-tendon","shoulder-dislocation","anabolic-steroid-misuse","achilles-tendon-rupture","knee-extensor-mechanism-injuries","chest-pain-adult-approach","rhabdomyolysis","sprain-adult","elbow-injuries"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A sudden pop and pain in the chest or upper arm during a bench press, followed by bruising and loss of the front fold of the armpit, is a pectoralis major tendon rupture: confirm with MRI, refer active patients for early surgical repair (ideally within a few weeks; tears are chronic after 6), ask about anabolic steroids, and manage elderly or low-demand patients and muscle-belly tears non-operatively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men 20–40.</p></div>
<div><h4>How</h4><p>Bench press.</p></div>
<div><h4>Sign</h4><p>Lost axillary fold.</p></div>
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Treat</h4><p>Early repair.</p></div>
<div><h4>Ask</h4><p>Anabolic steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, gym use and supplement/steroid use are rising among young men — urgent referral to orthopaedics at JDWNRH for MRI and repair ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasing with weight training (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Eccentric overload at humeral insertion (sternal head first).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Importance of timing.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pop, bruising of arm/chest, webbing loss, weak adduction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Muscle strain, shoulder dislocation, biceps rupture, ACS (if atypical).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI; ultrasound if MRI unavailable.</li></ul>
` },

{ id: "staging", title: "Pectoralis tool", html: `
<p>Enter details: the tool suggests pathway.</p>
<div class="calc" data-calc="pecmajcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgical repair for active; non-operative for selected.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; short ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: rupture may be atraumatic; non-operative often fine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Presents after 6 weeks", "Chronic — repair/graft still possible"],["Muscle belly tear", "Non-operative"],["Steroid user", "Counsel; check other tendons"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Weakness, cosmetic deformity, re-rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Sling 4–6 weeks; return to lifting ~6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pop during bench press", [F.s("Axillary fold; MRI"), F.a, F.d("Tendon rupture, active?"), F.b([["Yes", F.e("Early surgical repair")], ["No", F.e("Non-operative rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Called 'strain'", "Delayed repair", "Check fold"],["Waiting for swelling to settle", "Chronic tear", "Refer early"],["Not asking steroids", "Recurrence", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical exercise?", "Bench press.")}
${qa("Intern/MO", "Imaging?", "MRI.")}
${qa("Specialist", "Chronic after?", "6 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pectoralis major rupture review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6378447/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Pectoralis major management review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9797018/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Chronic pectoralis repair (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/25556808" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, repair", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, non-op", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pecmajcalc"]], "qc")}
` }
]
});
