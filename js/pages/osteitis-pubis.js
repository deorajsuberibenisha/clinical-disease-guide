/* Osteitis pubis — NEW (batch N-404, 22 Dec 2026). Related: athletic-groin-pain, hip-pain-adult-approach, stress-fractures, pelvic-girdle-pain-pregnancy, septic-arthritis-adult, inguinal-hernia-adult, spondyloarthritis-adult, sports-concussion, groin-lump-adult, lbp-adult. Sources (search summaries): Giai Via et al. 2019 management review (conservative first line, shock wave, MRI first-line); BJSM systematic review (PubMed 18812419 — level 4 evidence); PMC6307487, PMC4610909, PMC3719975, PMC4140431, PMC8600924 (MRI marrow oedema correlation, youth soccer criteria-based rehab, 11-week protocol, longer recovery in footballers/older, aetiology, overlap); StatPearls NBK556168. Sports and obstetric risk groups, symptoms, signs, X-ray changes, septic symphysitis, stress fracture and treatment specifics recalled, marked. Calculator: opubcalc. */
registerPage({
id: "osteitis-pubis",
title: "Osteitis pubis",
subtitle: "Reviews (via search summary): individualised conservative treatment is first line and works for most athletes; systematic review found only level 4 evidence; MRI first-line imaging (ultrasound and X-ray as needed) — parasymphyseal bone marrow oedema common and correlates with positive clinical tests; shock wave therapy enabled return within 3 months in one report; non-operative protocol return in about 11 weeks in a series; criteria-based staged rehabilitation used in youth soccer; recovery longer in footballers and older athletes; cause — muscular imbalance/pelvic instability, biomechanical overload causing parasymphyseal bone stress and symphyseal cartilage degeneration; overlaps with adductor strain and femoroacetabular impingement. Recalled: kicking and running sports (football, rugby, distance running), also after pregnancy/childbirth and pelvic surgery; gradual central groin/pubic pain radiating to adductors or lower abdomen, worse with running, kicking, sit-ups; tender pubic symphysis, painful squeeze test and single-leg stance; X-ray later — irregularity, sclerosis, widening; exclude septic pubic symphysitis (fever, after surgery, injecting drug use) and stress fracture; treatment — relative rest, analgesia, core/adductor strengthening; steroid injection selected; surgery rarely.",
age: "Adolescent and adult athletes; postpartum women", specs: ["ortho","rehab"],
keywords: ["osteitis pubis","pubic symphysis pain","groin pain footballer","pubic bone stress","pubic symphysitis","central groin pain athlete","adductor pubic pain","pubalgia","pubic bone oedema mri"],
related: ["athletic-groin-pain","hip-pain-adult-approach","stress-fractures","pelvic-girdle-pain-pregnancy","septic-arthritis-adult","inguinal-hernia-adult","spondyloarthritis-adult","sports-concussion","groin-lump-adult","lbp-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Gradual pain over the front of the pelvis at the pubic bone, spreading into the inner thighs or lower abdomen, worse with running, kicking or sit-ups, in a footballer or runner (or after childbirth), with a tender pubic symphysis and painful adductor squeeze, suggests osteitis pubis — a stress overload of the pubic joint; MRI shows marrow oedema; most recover with relative rest, analgesia and a staged strength programme over about 3 months; fever or recent pelvic surgery means septic symphysitis must be excluded.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Kicking athletes.</p></div>
<div><h4>Pain</h4><p>Pubic, adductor.</p></div>
<div><h4>Sign</h4><p>Squeeze test.</p></div>
<div><h4>MRI</h4><p>Marrow oedema.</p></div>
<div><h4>Treat</h4><p>Rehab programme.</p></div>
<div><h4>Exclude</h4><p>Infection.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, football and archery are popular; young athletes with chronic groin pain should have physiotherapy-led rehabilitation; postpartum women with pubic pain need pelvic support advice; fever with pubic pain needs urgent referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Accounts for a notable share of chronic groin pain in kicking sports (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive shear and traction forces from adductor and abdominal muscles across the symphysis cause bone stress, marrow oedema and cartilage degeneration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for injections, shock wave therapy and surgery is low level.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Insidious central groin/pubic pain, adductor and lower abdominal radiation.</li><li>Worse with running, kicking, cutting, sit-ups, stairs.</li><li>Tender symphysis, painful adductor squeeze, reduced hip rotation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Adductor strain/tendinopathy", "Tender adductor origin, acute injury"],["Inguinal-related groin pain", "Inguinal canal tenderness"],["Femoroacetabular impingement", "Hip flexion/internal rotation pain"],["Pubic stress fracture", "Runners, women, fracture line on MRI"],["Septic symphysitis", "Fever, after surgery/IV drug use, raised CRP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI pelvis (parasymphyseal oedema); X-ray in chronic cases.</li><li>CRP, blood count, cultures/aspiration if infection suspected.</li></ul>
` },

{ id: "staging", title: "Osteitis pubis tool", html: `
<p>Enter details: the tool suggests diagnosis and return-to-sport plan.</p>
<div class="calc" data-calc="opubcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Relative rest from aggravating activities; ${dr("paracetamol")}, short-term ${dr("ibuprofen")}.${r(1,2)}</li><li>Staged physiotherapy: core stability, adductor strengthening, then running and sport-specific drills.</li><li>Corticosteroid injection or shock wave therapy for refractory cases; surgery rarely.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid prolonged NSAIDs; use as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum women: pelvic support belt, physiotherapy.</li><li>Adolescents: consider apophysitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Footballer pain for 4 months", "MRI, structured rehab"],["Fever and pubic pain after prostate surgery", "Septic symphysitis — urgent"],["Returns to sport too early", "Criteria-based progression"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, prolonged absence from sport, symphyseal instability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy review every few weeks; return-to-sport criteria.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Athlete with pubic groin pain", [F.s("Exam: squeeze test; CRP if febrile"), F.a, F.d("Infection features?"), F.b([["Yes", F.e("Urgent imaging, cultures, antibiotics")], ["No", F.e("MRI, staged rehabilitation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Complete rest only", "Deconditioning", "Active rehab"],["Missing septic symphysitis", "Severe infection", "Check fever/CRP"],["Ignoring hip pathology", "Ongoing pain", "Examine hip"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical sport?", "Football (kicking sports).")}
${qa("Intern/MO", "Key MRI finding?", "Parasymphyseal bone marrow oedema.")}
${qa("Specialist", "First-line treatment?", "Individualised conservative rehabilitation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatment of osteitis pubis in athletes: systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/18812419/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">StatPearls. Osteitis pubis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK556168/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Conservative care, MRI, aetiology", "<span class='warn'>Search summary</span>", "Reviews/series"],["Risk groups, signs, infection exclusion", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "opubcalc"]], "qc")}
` }
]
});
