/* Joint aspiration and corticosteroid injection — NEW (batch N-248, 22 Dec 2026). Related: synovial-fluid-analysis, septic-arthritis-adult, gout-adult, cppd-pseudogout, oa-adult, ra-adult, acute-monoarthritis-approach, knee-pain-adult, shoulder-adult, haemophilia-vwd. Sources: no search run for this topic this batch — content recalled from NICE NG226 osteoarthritis (2022: intra-articular corticosteroid for short-term relief), BSR/BHPR 2006 hot swollen joint guideline (aspirate before antibiotics), EULAR 2021 recommendations on intra-articular therapies, and standard procedure texts (landmarks, complication rates), marked. Calculator: jointinjcalc. */
registerPage({
id: "joint-aspiration-injection",
title: "Joint aspiration and corticosteroid injection",
subtitle: "Joint aspiration (arthrocentesis) can be diagnostic or therapeutic. Diagnostic: an acute hot swollen joint should be aspirated before antibiotics. Septic arthritis must be excluded. Send fluid for Gram stain, culture, cell count and crystal microscopy; Therapeutic: relieves tense effusions and haemarthrosis; Synovial fluid: WCC over 50,000/µL suggests septic arthritis (but a lower count does not exclude it). Negatively birefringent needles: gout. Positively birefringent rhomboids: CPPD. Blood: trauma, haemophilia, anticoagulation. Intra-articular corticosteroid injection (for example methylprednisolone acetate 40–80 mg knee, or triamcinolone): short-term pain relief (weeks) in OA flares, inflammatory arthritis (RA, gout when oral options are unsuitable), frozen shoulder, subacromial pain. NICE OA (2022): consider for short-term relief when other treatments are ineffective. Contraindications: Absolute: suspected joint or overlying skin infection, bacteraemia, prosthetic joint (refer orthopaedics); Relative: anticoagulation (INR in therapeutic range is generally acceptable; DOACs are usually continued for large joints), uncontrolled diabetes (glucose rises for 2–3 days), recent injection (limit to 3–4 per year per joint); Technique: Consent, aseptic no-touch technique, landmark or ultrasound guidance; Knee: superolateral or lateral patellar approach; Local anaesthetic to skin; aspirate before injecting; Avoid injecting into a tendon; Complications: post-injection flare (24–48 hours), septic arthritis (about 1 in 10,000–50,000; seek care for increasing pain, fever or redness), skin atrophy or depigmentation, tendon rupture, transient hyperglycaemia, facial flushing.",
age: "Adults", specs: ["rheum","ortho","emerg"],
keywords: ["joint aspiration","arthrocentesis","synovial fluid analysis","aspirate before antibiotics septic arthritis","intra-articular steroid injection","methylprednisolone acetate knee","triamcinolone injection","knee aspiration technique","joint injection contraindications prosthetic","steroid injection diabetes glucose","post-injection flare","NICE osteoarthritis injection"],
related: ["synovial-fluid-analysis","septic-arthritis-adult","gout-adult","cppd-pseudogout","oa-adult","ra-adult","acute-monoarthritis-approach","knee-pain-adult","shoulder-adult","haemophilia-vwd"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hot swollen joint → aspirate before antibiotics (Gram, culture, cells, crystals); steroid injection gives short-term relief in OA flares and inflammatory arthritis — never into an infected joint or a prosthesis; warfarin in range and DOACs are usually acceptable; warn about flare, infection signs and glucose rise.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hot joint</h4><p>Aspirate first.</p></div>
<div><h4>WCC &gt; 50k</h4><p>Septic likely.</p></div>
<div><h4>Needles</h4><p>Gout.</p></div>
<div><h4>Rhomboids</h4><p>CPPD.</p></div>
<div><h4>Never</h4><p>Infected/prosthesis.</p></div>
<div><h4>Diabetes</h4><p>Glucose ↑.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Knee aspiration and injection are feasible at district hospitals with aseptic technique; Gram stain is widely available, crystal microscopy mainly at JDWNRH — send fluid before starting antibiotics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Simple, high-value procedure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Steroid reduces synovial inflammation temporarily.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hyaluronic acid (NICE: do not offer) vs some international use.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Effusion, warmth, range, systemic features.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Septic arthritis, crystal, haemarthrosis, inflammatory, OA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Synovial fluid analysis; blood cultures if septic.</li><li>X-ray, ultrasound.</li></ul>
` },

{ id: "staging", title: "Injection safety tool", html: `
<p>Tick features: the tool checks suitability and advice.</p>
<div class="calc" data-calc="jointinjcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aspirate/inject safely.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")} (acetate depot); triamcinolone; lidocaine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Diabetes: monitor glucose.</li><li>Anticoagulation: usually continue.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hot knee, fever, on no antibiotics", "Aspirate, then antibiotics"],["Knee replacement, effusion", "Orthopaedics — do not aspirate in ED"],["OA flare, 4th injection this year", "Consider other options"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, flare, atrophy, tendon rupture.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review response at 4–6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen joint", [F.s("Hot/possible infection?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Aspirate, send fluid, no steroid")], ["No", F.e("Consider aspiration ± steroid")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics before aspiration", "Culture negative", "Aspirate first"],["Steroid into septic joint", "Joint destruction", "Exclude infection"],["Frequent repeated injections", "Cartilage damage", "≤ 3–4/year"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gout crystals?", "Negatively birefringent needles.")}
${qa("Intern/MO", "Absolute contraindication?", "Infection; prosthetic joint.")}
${qa("Specialist", "Diabetes effect?", "Transient hyperglycaemia 2–3 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG226. Osteoarthritis in over 16s (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng226" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">BSR/BHPR. Management of the hot swollen joint in adults (recalled). <a href="https://academic.oup.com/rheumatology/article/45/8/1039/2206026" target="_blank" rel="noopener">Rheumatology</a></li>
<li id="ref-3">EULAR 2021 recommendations for intra-articular therapies (recalled). <a href="https://ard.bmj.com/content/80/10/1299" target="_blank" rel="noopener">ARD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, contraindications, technique", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "jointinjcalc"]], "qc")}
` }
]
});
