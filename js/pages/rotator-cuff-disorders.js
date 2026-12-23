/* Rotator cuff disorders (tendinopathy and tears) — NEW (batch N-195, 22 Dec 2026). Related: shoulder-adult, shoulder-dislocation, hemiplegic-shoulder-pain, neckpain-adult, oa-adult, bursitis, ra-adult, cppd-pseudogout, septic-arthritis-adult. Sources (search summaries): AAOS Management of Rotator Cuff Injuries Evidence-Based CPG (18 Aug 2025; review report; AAOS Now 2025): seven moderate-strength recommendations incl. operative vs nonoperative; against routine PRP for tendinopathy/partial tears; against nonoperative management of full-thickness tears (as phrased in summary); against multiple steroid injections for tears; supervised PT no added benefit over well-taught home exercise after repair of small tears. HAS 2023 synthesis — management of rotator cuff tendinopathies (validated 31 Aug 2023): without full-thickness tear surgery has no proven benefit, consider only after failed appropriate conservative management. BJSM MSK playbook 2023: high-energy traumatic tear supports repair; urgent specialist referral once acute tear confirmed. ACOEM Shoulder 2023. CSAW trial (decompression no better than placebo arthroscopy), BESS/BOA subacromial pain pathway, exercise 12 weeks, ultrasound-guided injection, US/MRI imaging, massive irreparable tear options, cuff tear arthropathy reverse arthroplasty recalled, marked. Calculator: rccheck. */
registerPage({
id: "rotator-cuff-disorders",
title: "Rotator cuff disorders (tendinopathy and tears)",
subtitle: "Rotator cuff disorders are the commonest cause of shoulder pain in adults. They range from tendinopathy (formerly \"impingement\"/subacromial pain syndrome) to partial and full-thickness tears, which are often degenerative and asymptomatic in older people. They cause lateral upper-arm pain, worse with overhead activity and at night, with a painful arc and weakness (supraspinatus, infraspinatus, subscapularis tests). Most tendinopathy and degenerative tears improve with structured exercise-based physiotherapy, analgesia and activity modification. Corticosteroid injection gives short-term relief, but avoid repeated injections. HAS 2023 notes surgery has no proven benefit without a full-thickness tear and only after failed conservative care. Acute traumatic tears (sudden loss of function after injury, especially in people < 65) need urgent imaging and surgical referral for early repair. AAOS 2025 advises against routine PRP.",
age: "Adults > 40 (tendinopathy any age in overhead workers/athletes)", specs: ["ortho","rehab","medicine"],
keywords: ["rotator cuff","rotator cuff tear","rotator cuff tendinopathy","subacromial pain syndrome","shoulder impingement","supraspinatus","painful arc","shoulder pain night","subacromial injection","rotator cuff repair","acute traumatic cuff tear","shoulder physiotherapy"],
related: ["shoulder-adult","shoulder-dislocation","neckpain-adult","oa-adult","bursitis","ra-adult","cppd-pseudogout","septic-arthritis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Without a full-thickness tear, surgery has no proven benefit — only after failed conservative care;${r(1)} acute traumatic tear → urgent specialist referral for repair;${r(2)} avoid routine PRP and repeated steroid injections.${r(3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Lateral arm, night.</p></div>
<div><h4>Sign</h4><p>Painful arc.</p></div>
<div><h4>First</h4><p>Exercise physio.</p></div>
<div><h4>Injection</h4><p>Short-term.</p></div>
<div><h4>Trauma</h4><p>Urgent imaging.</p></div>
<div><h4>Surgery</h4><p>Selected.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Farmers and labourers with overhead work commonly develop cuff pain — teach a home exercise programme and refer to physiotherapy at district/regional hospitals ${LB.loc()}. A younger patient who cannot lift the arm after a fall needs prompt ultrasound/MRI and orthopaedic review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Shoulder pain prevalence 7–26%; full-thickness tears in ~25% of people over 60, many asymptomatic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Age-related tendon degeneration, overload, reduced vascularity; extrinsic factors (acromial shape) less important than once thought; traumatic tears from fall or dislocation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of decompression (CSAW negative) and timing of repair for degenerative full-thickness tears.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain over deltoid region, painful arc 60–120°, night pain lying on side, weakness in abduction/external rotation, positive Jobe/empty can, drop arm, lift-off/belly press; passive range preserved (unlike frozen shoulder).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Frozen shoulder (loss of passive external rotation), glenohumeral OA, ACJ disease, calcific tendinopathy, cervical radiculopathy, referred pain (cardiac, diaphragmatic), septic arthritis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis for tendinopathy.</li><li>X-ray if trauma, suspected OA, calcific tendinopathy or red flags.</li><li>Ultrasound/MRI if traumatic tear suspected, failed conservative care, or surgery considered.${r(2)}</li></ul>
` },

{ id: "staging", title: "Rotator cuff tool", html: `
<p>Tick features: the tool suggests pathway.</p>
<div class="calc" data-calc="rccheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education, activity modification, analgesia (paracetamol, NSAID short-term).</li><li>Structured progressive exercise physiotherapy for 12 weeks.${r(1)}</li><li>Subacromial corticosteroid injection for short-term relief to facilitate rehab; avoid repeated injections.${r(3)}</li><li>Acute traumatic tear: urgent imaging and surgical repair referral (ideally within weeks).${r(2)}</li><li>Surgery after failed conservative care for persisting full-thickness tears; reverse arthroplasty for cuff arthropathy.</li><li>Avoid routine PRP.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("methylprednisolone")} or triamcinolone injection (plain text for triamcinolone).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: injection raises glucose; frozen shoulder overlap.</li><li>Athletes/overhead workers: graded return.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["50-year-old, painful arc, no trauma", "Exercise physio ± injection"],["45-year-old cannot lift arm after fall", "Urgent US/MRI, orthopaedic repair"],["70-year-old with large degenerative tear, good function", "Conservative care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Persistent pain, tear progression, cuff arthropathy, stiffness, injection-related tendon weakening.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–12 weeks; imaging/referral if no improvement.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lateral shoulder pain", [F.s("Trauma? weakness? red flags?"), F.a, F.d("Acute traumatic tear?"), F.b([["Yes", F.e("Urgent imaging + surgical referral")], ["No", F.e("Exercise physio ± injection; review 6–12 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing traumatic tear in young patient", "Irreparable later", "Image early"],["Repeated injections", "Tendon damage", "Limit"],["Routine decompression surgery", "No benefit", "Conservative first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most commonly affected tendon?", "Supraspinatus.")}
${qa("Intern/MO", "First-line treatment?", "Exercise-based physiotherapy.")}
${qa("Specialist", "Indication for urgent repair?", "Acute traumatic full-thickness tear.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HAS. Synthesis — management of rotator cuff tendinopathies (2023) (via search summary). <a href="https://www.has-sante.fr/upload/docs/application/pdf/2026-09/dir1/synthesis_-_management_of_rotator_cuff_tendinopathies.pdf" target="_blank" rel="noopener">HAS</a></li>
<li id="ref-2">BJSM. The MSK playbook: rotator cuff tears and tendinopathy (via search summary). <a href="https://blogs.bmj.com/bjsm/2023/09/25/the-msk-playbook-rotator-cuff-tears-and-tendinopathy/" target="_blank" rel="noopener">BJSM</a></li>
<li id="ref-3">AAOS. Management of rotator cuff injuries CPG (2025) (via search summary). <a href="https://www.aaos.org/rccpg2025" target="_blank" rel="noopener">AAOS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery without FT tear, traumatic tear referral, PRP/steroid advice", "<span class='warn'>Search summary</span>", "HAS 2023/AAOS 2025/BJSM"],["Clinical tests, CSAW, exercise duration", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rccheck"]], "qc")}
` }
]
});
