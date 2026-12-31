/* Mallet finger — NEW (batch N-371, 22 Dec 2026). Related: hand-injuries, fracture-adult, hand-elbow-tendinopathy, dupuytren-contracture, sprain-adult, hand-pain-approach, nail-disorders, ra-adult, hand-osteoarthritis, fractures-child. Sources (search summaries): Conservative treatment of mallet finger systematic review (PubMed 26003015 — 6–8 weeks, extra weeks for persistent lag); Hull, Cambridge, Wigan, Coventry, Plymouth NHS leaflets (6 weeks bony, 8 weeks soft tissue; restart if bent; night splint 2–4 weeks); PMC10607461. Mechanism, X-ray, surgical indications, late presentation, swan-neck recalled, marked. Calculator: malletcalc. */
registerPage({
id: "mallet-finger",
title: "Mallet finger",
subtitle: "Continuous extension splinting of the fingertip (DIP joint) for about 6 weeks for a bony mallet and 8 weeks for a soft-tissue (tendon) mallet; systematic review of 4 RCTs: 6–8 weeks with extra weeks if a lag persists; if the tip bends even once during full-time splinting, restart the period; then night splinting for a further 2–4 weeks (NHS leaflets; PubMed 26003015; via search summary). Recalled: injury from a ball or sudden flexion of an extended fingertip; drooping fingertip that cannot be straightened actively; X-ray for fracture; surgery for large fracture fragments (> one-third of joint surface) with volar subluxation of the distal phalanx, open injuries, or failed splinting; skin care under the splint; late presentation (up to 3 months) still splint; untreated → swan-neck deformity;",
age: "All ages (sport, domestic injuries)", specs: ["ortho","emerg"],
keywords: ["mallet finger","baseball finger","drooping fingertip","extensor tendon rupture DIP","bony mallet","mallet splint","Stack splint","swan neck deformity","DIP extension lag","fingertip injury"],
related: ["hand-injuries","fracture-adult","hand-elbow-tendinopathy","dupuytren-contracture","sprain-adult","hand-pain-approach","nail-disorders","ra-adult","hand-osteoarthritis","fractures-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A fingertip that droops and cannot be straightened after a knock on the end of the finger is a mallet finger — the extensor tendon has torn or pulled off a fragment of bone; X-ray it, then keep the fingertip straight in a splint day and night without a single bend for 6 weeks (bony) or 8 weeks (tendon only), followed by night splinting; surgery is needed only for big fractures with joint subluxation, open injuries, or failure of splinting.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Drooping tip.</p></div>
<div><h4>Test</h4><p>X-ray.</p></div>
<div><h4>Splint</h4><p>DIP straight.</p></div>
<div><h4>Bony</h4><p>6 weeks.</p></div>
<div><h4>Tendon</h4><p>8 weeks.</p></div>
<div><h4>Rule</h4><p>Never let it bend.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ready-made Stack splints may not be available in BHUs; an aluminium foam splint taped along the back of the finger works — teach the patient to change tape while holding the tip straight on a table ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest closed tendon injury of the hand; middle, ring and little fingers (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Forced flexion of the extended DIP joint ruptures the terminal extensor tendon or avulses its bony insertion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration for bony mallet (3–4 weeks suggested by some vs 6 weeks).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>DIP joint held flexed; cannot actively extend; passive extension possible.</li><li>Swelling, tenderness dorsally; later swan-neck deformity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Distal phalanx fracture, jersey finger (flexor avulsion — cannot flex), DIP dislocation, osteoarthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>X-ray (lateral view): fragment size, joint subluxation.</li></ul>
` },

{ id: "staging", title: "Mallet tool", html: `
<p>Enter findings: the tool gives the plan.</p>
<div class="calc" data-calc="malletcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Splint DIP in neutral/slight extension; PIP free.${r(1,2)}</li><li>Bony: 6 weeks continuous; soft tissue: 8 weeks; then night splint 2–4 weeks.</li><li>If tip flexes during splinting: restart period.</li><li>Check skin weekly; hand therapy.</li><li>Surgery: fragment &gt; one-third of joint with volar subluxation, open injury, or splint failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} or ${dr("ibuprofen")} for pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: physeal fracture (Seymour fracture with nail bed injury) — open injury, needs washout and antibiotics.</li><li>Surgeons, musicians: discuss work needs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drooping tip, X-ray normal", "Soft-tissue mallet — 8 weeks splint"],["Large fragment, DIP subluxed", "Hand surgery referral"],["Presents 6 weeks later", "Still splint for 8 weeks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent extension lag, swan-neck deformity, skin maceration, stiffness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2 weeks (skin, splint), at end of splinting, and 4 weeks after.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Drooping fingertip", [F.s("X-ray lateral"), F.a, F.d("Large fragment with subluxation or open?"), F.b([["Yes", F.e("Hand surgery")], ["No", F.e("Splint 6–8 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing splint to wash finger bent", "Tendon re-tears", "Keep tip straight on table"],["Splinting PIP too", "Stiffness", "PIP free"],["No X-ray", "Missed subluxation", "Always X-ray"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which tendon is injured?", "Terminal extensor tendon at DIP.")}
${qa("Intern/MO", "Splint duration for tendon mallet?", "8 weeks continuous.")}
${qa("Specialist", "Surgical indication?", "Large fragment with volar subluxation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Conservative treatment of mallet finger, systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26003015/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Mallet finger leaflet, Hull NHS (via search summary). <a href="https://www.hey.nhs.uk/patient-leaflet/mallet-finger-symptoms-and-management/" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Splint durations, restart rule", "<span class='warn'>Search summary</span>", "Review, NHS leaflets"],["Surgical indications, complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "malletcalc"]], "qc")}
` }
]
});
