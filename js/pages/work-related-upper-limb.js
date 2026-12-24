/* Work-related upper limb disorders — NEW (batch N-293, 22 Dec 2026). Related: carpal-tunnel-adult, hand-elbow-tendinopathy, hand-arm-vibration-syndrome, rotator-cuff-disorders, shoulder-adult, ulnar-neuropathy-cubital, occupational-health, hand-pain-approach, neckpain-adult, chronic-pain. Sources (search summaries): UK Health and Safety Executive — Upper limb disorders (risk factors: repetition, awkward posture, force, no breaks, power tools, psychosocial factors; symptoms; ART tool; HSG60 worksheets; filter for low-risk tasks; occupational health advice on fitness for work and adaptations; no specific regulations but HSWA/MHSWR duties); INDG171 Managing upper limb disorders. Clinical management of non-specific arm pain recalled, marked. Calculator: wruldcalc. */
registerPage({
id: "work-related-upper-limb",
title: "Work-related upper limb disorders",
subtitle: "Musculoskeletal conditions of the shoulder, arm, elbow, wrist, hand and neck caused or worsened by work, also called repetitive strain injury (HSE, via search summary). Specific disorders: Carpal tunnel syndrome; Lateral and medial epicondylalgia; De Quervain's tenosynovitis; Trigger finger; Rotator cuff tendinopathy; Hand–arm vibration syndrome; Cubital tunnel syndrome; Non-specific arm pain (diffuse pain without a clear diagnosis) is common. Risk factors (HSE): prolonged repetitive work, awkward postures, sustained or excessive force, long tasks without rest breaks, prolonged use of hand-held power tools, and psychosocial factors (high workload, tight deadlines, lack of control). Symptoms: aches, tenderness, weakness, tingling, numbness, cramp, burning, redness, swelling. Clinical approach (recalled): Identify specific disorders and treat them (see the separate chapters); For non-specific pain: reassurance, staying active, simple analgesia (paracetamol, topical NSAID), and physiotherapy with graded activity; Avoid prolonged rest or splinting; Workplace (HSE): risk assessment (ART tool, HSG60 worksheets); involve workers in solutions; task rotation, breaks, workstation and tool redesign, and reducing force and repetition. Seek occupational health advice on fitness for work, adjustments or restrictions, and a graded return to work. Early intervention prevents chronicity. Red flags: trauma, systemic features, progressive neurological deficit, inflammatory arthritis, tumour.",
age: "Working-age adults", specs: ["ortho","rehab","ph"],
keywords: ["work-related upper limb disorders","repetitive strain injury RSI","non-specific arm pain","computer keyboard mouse arm pain","repetitive work awkward posture force","psychosocial factors workload control","ART tool assessment repetitive tasks","HSE HSG60 upper limb","ergonomic workstation assessment","graded return to work occupational health","carpal tunnel epicondylalgia tenosynovitis work","rest breaks task rotation"],
related: ["carpal-tunnel-adult","hand-elbow-tendinopathy","hand-arm-vibration-syndrome","rotator-cuff-disorders","shoulder-adult","ulnar-neuropathy-cubital","occupational-health","hand-pain-approach","neckpain-adult","chronic-pain"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Arm, wrist or shoulder pain in someone doing repetitive, forceful or awkward work is a work-related upper limb disorder — diagnose specific conditions (carpal tunnel, epicondylalgia, De Quervain's, rotator cuff) and treat them; for non-specific pain keep the person active with analgesia and physiotherapy, and fix the job (risk assessment, breaks, rotation, ergonomic redesign, graded return to work).${r(1,2)}</p>
<div class="glance">
<div><h4>Risks</h4><p>Repetition, force.</p></div>
<div><h4>Psychosocial</h4><p>Workload.</p></div>
<div><h4>Diagnose</h4><p>Specific vs non-specific.</p></div>
<div><h4>Treat</h4><p>Active, physio.</p></div>
<div><h4>Workplace</h4><p>ART tool.</p></div>
<div><h4>Return</h4><p>Graded.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Office computer work, weaving (thagzo) and construction are common sources of upper limb strain in Bhutan — give ergonomic advice, schedule breaks, and involve physiotherapy services at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A leading cause of work absence ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cumulative microtrauma of tendons, nerves and muscles; central sensitisation in chronic pain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Non-specific arm pain as a diagnosis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, tingling, weakness, swelling related to tasks.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cervical radiculopathy, inflammatory arthritis, thoracic outlet syndrome, CRPS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; nerve conduction for entrapment; ultrasound for tendinopathy if unclear.</li></ul>
` },

{ id: "staging", title: "Upper limb workplace risk tool", html: `
<p>Enter exposure: the tool scores risk and suggests actions.</p>
<div class="calc" data-calc="wruldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Specific treatment, activity, workplace adjustment.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}; ${dr("ibuprofen")}; ${dr("diclofenac")} (topical); ${dr("amitriptyline")} for chronic pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: carpal tunnel risk.</li><li>Older workers: slower recovery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Data entry clerk with diffuse arm pain", "Ergonomics, breaks, physio, stay at work"],["Night tingling after factory shifts", "Carpal tunnel — splint, NCS"],["Off work 3 months", "Occupational health, graded return"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, disability, job loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review 4–6 weeks; occupational health liaison.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Work-related arm pain", [F.s("Red flags?"), F.a, F.d("Specific diagnosis?"), F.b([["Yes", F.e("Treat condition + workplace changes")], ["No", F.e("Non-specific: active rehab, ergonomics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prolonged sick leave", "Chronicity", "Modified duties"],["Ignoring psychosocial factors", "Persistence", "Ask"],["Missing radiculopathy", "Wrong diagnosis", "Neck exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main physical risk factors?", "Repetition, force, awkward posture.")}
${qa("Intern/MO", "HSE assessment tool?", "ART tool.")}
${qa("Specialist", "Approach to non-specific arm pain?", "Stay active, physio, ergonomics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">HSE. Upper limb disorders (via search summary). <a href="https://www.hse.gov.uk/msd/uld/" target="_blank" rel="noopener">HSE</a></li>
<li id="ref-2">HSE. HSG60 Upper limb disorders in the workplace (via search summary). <a href="https://www.hse.gov.uk/pubns/books/hsg60.htm" target="_blank" rel="noopener">HSE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk factors, assessment", "<span class='warn'>Search summary</span>", "HSE"],["Clinical management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "wruldcalc"]], "qc")}
` }
]
});
