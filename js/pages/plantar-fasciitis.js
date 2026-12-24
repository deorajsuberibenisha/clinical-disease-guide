/* Plantar fasciitis (plantar heel pain) — adults. NEW page (batch N-11, 4 Dec 2026).
   Sources read directly: Merck Manual Professional — Plantar Fasciitis (Plantar Fasciosis) (Connors, full review Oct 2025, updated Sept 2026);
   Trojian T, Tucker AK. Plantar Fasciitis. Am Fam Physician 2019;99(12):744–750 (aafp.org, SORT table read).
   Bhutan STG 2024 has no plantar fasciitis section; NEML 2025: ibuprofen 400 mg, paracetamol 500 mg; triamcinolone/methylprednisolone
   injection availability not checked (marked). */
registerPage({
id: "plantar-fasciitis",
title: "Plantar Fasciitis (Heel Pain)",
subtitle: "Sharp pain under the heel with the first steps in the morning is plantar fasciitis. It is a degenerative overuse problem, not an inflammation, and 80% recover within a year with daily calf and plantar-fascia stretching, heel cushions, weight loss and short NSAID courses. Injections give short relief only",
age: "Adults", specs: ["ortho", "rehab", "medicine"],
keywords: ["plantar fasciitis", "plantar fasciosis", "plantar fasciopathy", "heel pain", "calcaneal spur", "heel spur", "first step pain", "morning heel pain", "windlass test", "Achilles stretching", "night splint", "heel cup", "orthotics", "shock wave therapy", "steroid injection heel", "Sever disease", "calcaneal apophysitis"],
related: ["gout-adult","obesity-adult","diabeticfoot-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Plantar fasciitis is the commonest cause of heel pain in adults, with a lifetime risk of about 10%, peaking in women aged 40–60 and in runners (AFP 2019). Because tissue shows degeneration rather than inflammation, it is better called <b>plantar fasciosis</b> (Merck, AFP).</p>
<div class="glance">
<div><h4>Key symptom</h4><p>Stabbing pain under the inner heel with the <b>first steps in the morning</b> or after sitting, easing in 5–10 minutes, returning by evening (Merck).</p></div>
<div><h4>Key sign</h4><p>Tender at the inner front of the heel bone (where the fascia attaches), worse with toes pulled up (Merck, AFP).</p></div>
<div><h4>Tests</h4><p>None needed in most. X-ray/ultrasound only if not better after 3 months or red flags (AFP).</p></div>
<div><h4>Treat</h4><p><b>Stretching</b> of calf and plantar fascia daily, heel cushion/arch support, supportive shoes, no barefoot walking, weight loss, ice, short NSAID course (Merck, AFP).</p></div>
<div><h4>Expect</h4><p>80% improve within 12 months (AFP).</p></div>
<div><h4>Injections</h4><p>Steroid gives short-term relief only and risks fascia rupture and fat-pad atrophy — limit (Merck, AFP).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no heel-pain section. Common in teachers, shopkeepers, nurses, monks doing long standing prayers and people walking long distances on hard or steep paths. Physiotherapy is available at most district hospitals; silicone heel cups and insoles are bought privately. NEML 2025 has ibuprofen and paracetamol. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Risk factors", html: `
${tbl(["Risk factor", "Note"], [
["Body mass index over 27", "Odds ratio about 3.7 in non-athletes (AFP)"],
["Limited ankle dorsiflexion / tight calf", "Greatest risk in non-athletes (AFP); Achilles shortening (Merck)"],
["Prolonged standing or walking on hard surfaces", "Occupational (Merck, AFP)"],
["Running, dancing", "5–10% of runners (AFP)"],
["Flat or high-arched feet", "Abnormal loading"],
["Sedentary life, high heels", "Shortened calf and fascia (Merck)"],
["Spondyloarthritis (ankylosing spondylitis, reactive, psoriatic arthritis)", "Think if bilateral or young man with back pain (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Overuse of the plantar fascia", [F.s("Plantar fascia runs from the inner heel to the toe bases and holds up the arch"), F.a, F.s("Repeated strain: tight calf, weight, standing, running"), F.a, F.e("Micro-tears and degeneration at the heel attachment (myxoid change, no inflammation)"), F.a, F.e("Pain when the fascia is suddenly stretched — first steps after rest"), F.a, F.ok("Most heal slowly over months with load reduction and stretching")])}
<p>A heel spur on X-ray is common in people without pain; it is neither needed for diagnosis nor the cause (Merck).${r(1)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Treatment", "Merck 2025/26", "AFP 2019 (SORT)", "This guide"], [
["Stretching", "Most effective with heel cushions and arch supports", "Effective (B)", "First line for everyone"],
["Night splints", "Among the most effective", "Inconclusive (B)", "Optional if morning pain is severe"],
["Orthoses", "Helpful", "Benefit up to 12 weeks, not clinically meaningful long term (B)", "Cheap heel cushion/arch support; no costly custom orthoses first"],
["Steroid injection", "Occasional; limit — rupture risk", "Short-term relief at best (B)", "Only after 6–12 weeks of failed care, not repeated often"],
["Shock-wave therapy", "For recalcitrant cases", "May help chronic cases (B)", "Specialist; rarely available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sharp, stabbing, non-radiating pain under the front-inner part of the heel (Merck, AFP).</li><li>Worst with the first steps in the morning or after sitting; eases after a few minutes; returns at the end of the day or after long standing (Merck).</li><li>Tenderness at the inner front of the calcaneus; pain on pulling the big toe up (windlass test — specific but insensitive: specificity 100%, sensitivity 32%) (AFP).</li><li>Tight calf: ankle cannot be bent up beyond about 10° with the knee straight.</li><li>Sudden "pop" with severe pain and bruising suggests fascia rupture (Merck: MRI).</li></ul>
<h3>The typical patient</h3>
<p>Aum Dema, 48, a primary school teacher who stands all day, has had pain under her right heel for 2 months, worst getting out of bed. Her BMI is 30. The inner front of the heel is tender; her calf is tight. No swelling, no night pain, no back pain. <b>Plantar fasciitis</b>. She is shown calf and plantar-fascia stretches to do three times a day, advised supportive shoes with a soft heel cushion, no barefoot walking on the stone floor, ice massage with a frozen water bottle, ibuprofen for 10 days, and weight loss. At 3 months she is much better.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Calcaneal stress fracture", "Pain on squeezing the heel from both sides; runner/soldier; increasing activity"],
["Heel fat-pad atrophy or bruise", "Central heel pain, older or after steroid injections"],
["Tarsal tunnel syndrome / nerve entrapment", "Burning, tingling, numbness of the sole (AFP)"],
["S1 radiculopathy", "Pain from the back down to the heel (Merck)"],
["Achilles tendinopathy, retrocalcaneal bursitis", "Pain at the back of the heel"],
["Gout or infection", "Hot, red, swollen heel (Merck)"],
["Spondyloarthritis", "Bilateral heel pain, morning back stiffness, young (Merck)"],
["Bone tumour, osteomyelitis", "Night pain, constant pain, fever, weight loss"],
["Sever disease (calcaneal apophysitis)", "Child 8–15 years with heel pain (AFP)"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis — no tests at the first visit (Merck, AFP).</li><li>Plain X-ray (lateral heel) if not improving after about 3 months, or red flags (stress fracture, tumour); a spur does not confirm the diagnosis (Merck, AFP).</li><li>Ultrasound: thickened fascia (over 4 mm) at the heel supports the diagnosis; useful after 3 months of failed treatment (AFP) ${LB.exp()} for the 4 mm figure.</li><li>MRI if suspected rupture or stress fracture (Merck).</li><li>Bilateral or inflammatory picture: ESR/CRP, HLA-B27 per spondyloarthritis work-up; uric acid if gout suspected.</li></ul>
` },

{ id: "staging", title: "Heel pain planner", html: `
<p>Tick findings to check red flags and get a staged treatment plan (Merck 2025/26, AFP 2019).</p>
<div class="calc" data-calc="heelpaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Everyone (first 6–12 weeks)</h3>
<ul><li><b>Stretching</b> three times a day: (a) plantar fascia stretch — sit, cross the leg, pull the toes back towards the shin for 10 seconds × 10, especially before the first steps in the morning; (b) calf stretch — lean against a wall, back knee straight, heel down, 30 seconds × 3, then with the knee bent (AFP, Merck).</li><li><b>Footwear:</b> supportive shoes with a cushioned heel; soft heel cup or arch support; avoid walking barefoot on hard floors and avoid flat slippers (Merck).</li><li><b>Load:</b> shorter steps, reduce running and jumping; cycling or swimming instead (Merck).</li><li><b>Ice massage</b> — roll the foot over a frozen water bottle 10–15 minutes after activity (AFP).</li><li><b>NSAID:</b> ibuprofen 400 mg 8-hourly with food for 1–2 weeks if no contraindication; paracetamol otherwise (Merck, AFP).</li><li><b>Weight loss</b> if overweight (Merck).</li></ul>
<h3>2. Not better after 6–12 weeks</h3>
<ul><li>Physiotherapy referral for a structured stretching and strengthening programme (Merck: early physiotherapy).</li><li>Night splint holding the ankle at 90° (Merck; AFP evidence inconclusive).</li><li>Consider a single corticosteroid injection by a trained clinician (short-term benefit only; risk of fascia rupture and fat-pad atrophy) (Merck, AFP).</li></ul>
<h3>3. Not better after 6–12 months</h3>
<ul><li>Below-knee walking cast for a few weeks before surgery is considered (Merck).</li><li>Extracorporeal shock-wave therapy where available (Merck, AFP).</li><li>Orthopaedic referral: partial plantar fascia release (endoscopic or open) as a last resort (AFP).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Use"], [
[dr("ibuprofen"), "400 mg 8-hourly with food, 1–2 weeks", "Pain (Merck, AFP)"],
[dr("paracetamol"), "1 g 6-hourly (max 4 g/day)", "If NSAID unsuitable"],
["Corticosteroid injection (e.g., methylprednisolone 40 mg or triamcinolone 40 mg with lidocaine)", "Single injection by a trained clinician; avoid repeated injections", "Recalcitrant pain — short-term only"]])}
<p>No drug changes the long-term course; stretching and load management do.${r(1)}${r(2)} NEML 2025: ibuprofen 400 mg, paracetamol 500 mg.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Children 8–15 years</b>", "Heel pain is usually Sever disease (calcaneal apophysitis) — rest from impact sport, heel raise, stretching (AFP)"],
["<b>Diabetes</b>", "Check sensation and pulses; avoid steroid injection where possible (glucose rise, infection); proper footwear"],
["<b>Runners and soldiers</b>", "Reduce mileage; check for stress fracture"],
["<b>Older adults</b>", "Consider fat-pad atrophy; cushioning"],
["<b>Pregnancy</b>", "Weight and ligament laxity; stretching and footwear; avoid NSAIDs after 20 weeks"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Wants repeated steroid injections", "Explain rupture and fat-pad atrophy risk; physiotherapy, splint, ESWT instead"],
["Sudden 'pop' and bruising after an injection", "Plantar fascia rupture — MRI, offload, orthopaedics"],
["Both heels sore and lower back stiff in a 25-year-old man", "Screen for spondyloarthritis (ESR/CRP, X-ray sacroiliac joints)"],
["Night pain, constant, weight loss", "X-ray and bloods — tumour or infection"],
["Health worker on night shifts who cannot reduce standing", "Cushioned shoes, stretching during breaks, workplace advice"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Chronic pain and limping; knee, hip or back pain from altered gait.</li><li>After steroid injection: plantar fascia rupture, fat-pad atrophy, infection (Merck).</li><li>After surgery: nerve injury, arch collapse, lateral foot pain.</li><li>NSAID side effects with long use.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Review at 6–8 weeks; check stretching technique and footwear.</li><li>Not better at 3 months: X-ray or ultrasound to confirm; physiotherapy.</li><li>Explain that recovery commonly takes 6–12 months (AFP: 80% within a year).</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult with heel pain", [F.d("Red flags: night/constant pain, fever, trauma, numbness, hot swollen heel?"), F.a, F.b([["Yes", F.e("X-ray ± bloods; treat cause")], ["No", F.d("First-step pain, tender inner heel?")]]), F.a, F.b([["Yes", F.s("Plantar fasciitis: stretch, cushion, load, ice, NSAID, weight")], ["No", F.s("Back of heel or burning sole → other causes")]]), F.a, F.d("Better by 6–12 weeks?"), F.a, F.b([["No", F.s("Physio, night splint, consider one injection; imaging at 3 months")], ["Yes", F.ok("Continue stretches 3–6 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Blaming the heel spur", "Unneeded spur surgery", "Spur is not the cause (Merck)"],
["X-ray at the first visit", "Wasted test", "Clinical diagnosis"],
["Repeated steroid injections", "Rupture, fat-pad loss", "Limit; physiotherapy"],
["No stretching instruction", "Slow recovery", "Demonstrate and give a handout"],
["Missing spondyloarthritis", "Untreated inflammatory disease", "Ask about back stiffness, bilateral pain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic symptom of plantar fasciitis?", "Sharp inner-heel pain with the first steps in the morning, easing after a few minutes.")}
${qa("Student", "Does a heel spur on X-ray confirm the diagnosis?", "No — spurs are common without pain and are not the cause.")}
${qa("Intern/MO", "First-line treatment?", "Calf and plantar-fascia stretching, heel cushioning/supportive shoes, activity modification, ice, short NSAID course, weight loss.")}
${qa("Intern/MO", "Main risks of steroid injection?", "Plantar fascia rupture and heel fat-pad atrophy.")}
${qa("Specialist", "Heel pain in a 10-year-old footballer?", "Sever disease (calcaneal apophysitis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Connors JC. Plantar Fasciitis (Plantar Fasciosis). Merck Manual Professional Version. Full review October 2025, updated September 2026. <a href="https://www.merckmanuals.com/professional/musculoskeletal-and-connective-tissue-disorders/foot-and-ankle-disorders/plantar-fasciosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Trojian T, Tucker AK. Plantar Fasciitis. Am Fam Physician 2019;99(12):744–750. <a href="https://www.aafp.org/pubs/afp/issues/2019/0615/p744.html" target="_blank" rel="noopener">aafp.org</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025/26", "<span class='pass'>Read directly</span>", "Causes, signs, differentials, treatment, injections"],
["AFP 2019", "<span class='pass'>Read directly</span>", "Risk factors, windlass test, SORT recommendations, prognosis"],
["Treatment (two sources)", "<span class='pass'>Checked</span>", "Both: stretching, cushioning, NSAID; injections limited"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists"],
["Steroid injection drug/dose; ultrasound 4 mm cut-off", "<span class='unv'>Expert opinion</span>", "Marked"],
["Image", "<span class='pass'>Checked</span>", "CC BY-SA 4.0"],
["Calculator", "<span class='pass'>Tested</span>", "heelplan"]], "qc")}` }
]
});
