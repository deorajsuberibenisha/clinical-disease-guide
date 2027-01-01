/* Baxter neuropathy (inferior calcaneal nerve entrapment) — NEW (batch N-426, 22 Dec 2026). Related: plantar-fasciitis, tarsal-tunnel-syndrome, foot-pain-approach, heel-fissures, neuropathy-adult, lbp-adult, sports-concussion, obesity-adult, small-fibre-neuropathy, joint-aspiration-injection. Sources (search summaries): PMC7905142 and PMC8705479 (anatomy, clinical diagnosis, 2021 combined-release outcomes); Physiopedia Baxter's nerve entrapment (up to 20% of chronic heel pain, features); HMP Global Podiatry Today articles (no first-step pain, medial band release, entrapment neuropathies); AMSSM "When heel pain is not plantar fasciitis" (six-month rule, nerve block); sports injury reviews. Nerve course, causes, examination point, absent skin sensory loss, MRI fatty atrophy sign, nerve conduction limits, conservative ladder recalled, marked. Calculator: baxcalc. */
registerPage({
id: "baxter-neuropathy",
title: "Baxter neuropathy (inferior calcaneal nerve entrapment)",
subtitle: "Reviews and practice articles (via search summary): the inferior calcaneal nerve (ICN) is the first branch of the lateral plantar nerve; commonly cited as causing up to 20% of chronic heel pain (traces to Baxter's own work, not confirmed in a primary study here); recalcitrant heel pain with maximal tenderness over the medial border of the calcaneus; features overlap with plantar fasciitis, which is often present at the same time; consider it when symptoms persist beyond six months despite conservative care; patients often deny first-step pain and instead report symptoms worsening with prolonged activity; paraesthesia across the lateral plantar heel and pain on palpation along the nerve; differential — plantar fasciitis, tarsal tunnel syndrome, seronegative arthritis; diagnosis is clinical, and improvement after a nerve block supports it; conservative care shared with plantar fasciitis but response traditionally poorer; injection/ablative options — cryoablation, radiofrequency, hydrodissection with 5% dextrose, ultrasound-guided corticosteroid; surgery for failures, often with medial band plantar fascial release; a 2021 study combined nerve release with partial plantar fasciectomy and tarsal tunnel release; no optimal strategy established; no systematic review comparing approaches. Recalled: nerve runs between abductor hallucis fascia and quadratus plantae, then under the calcaneal spur to abductor digiti minimi; causes — hypertrophied abductor hallucis, heel spur, plantar fascia thickening, varicosities, obesity, running; examination — tenderness 1–2 cm distal and medial to the medial calcaneal tubercle, deeper and more proximal/medial than plantar fasciitis point, pain may radiate laterally, no sensory loss on the skin (motor branch to abductor digiti minimi); MRI may show fatty atrophy of abductor digiti minimi (useful sign); nerve conduction often unhelpful; treatment — rest, heel cushioning, stretching, orthoses, weight loss, neuropathic agents (gabapentin, amitriptyline), ultrasound-guided injection, then release.",
age: "Adults (runners, middle-aged)", specs: ["ortho","neuro","rehab"],
keywords: ["baxter neuropathy","baxter nerve entrapment","inferior calcaneal nerve","first branch lateral plantar nerve","heel pain not plantar fasciitis","chronic heel pain burning","abductor digiti minimi atrophy","medial heel tenderness"],
related: ["plantar-fasciitis","tarsal-tunnel-syndrome","foot-pain-approach","heel-fissures","neuropathy-adult","lbp-adult","sports-concussion","obesity-adult","small-fibre-neuropathy","joint-aspiration-injection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Heel pain that has not settled after six months of plantar fasciitis treatment — worse after prolonged standing or running rather than on the first steps of the morning, tender deeper and more medial than the fascia insertion, sometimes burning or radiating to the outer heel — suggests entrapment of the inferior calcaneal (Baxter) nerve; diagnosis is clinical, supported by relief after a nerve block and by fatty atrophy of abductor digiti minimi on MRI, and treatment moves from cushioning, stretching and weight loss to ultrasound-guided injection and finally surgical release.${r(1,2)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Medial heel.</p></div>
<div><h4>Timing</h4><p>Worse with activity.</p></div>
<div><h4>Morning</h4><p>Often spared.</p></div>
<div><h4>MRI</h4><p>Muscle atrophy.</p></div>
<div><h4>Block</h4><p>Confirms.</p></div>
<div><h4>Last</h4><p>Release.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, heel pain is common in farmers and those who walk long distances; if it persists beyond six months despite stretching, cushioned footwear and weight management, examine for the deeper medial tender point and consider nerve entrapment before repeating steroid injections — refer to orthopaedics at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A cause of up to roughly 20% of chronic heel pain (cited figure) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The first branch of the lateral plantar nerve is compressed between the deep fascia of abductor hallucis and quadratus plantae, or against a calcaneal spur or thickened fascia; it is largely a motor nerve to abductor digiti minimi, so the skin stays normal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best treatment; how often it truly causes heel pain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chronic medial heel pain, burning, radiating laterally.</li><li>Worse with prolonged activity; first-step pain often absent.</li><li>Tender 1–2 cm distal/medial to the medial tubercle; normal skin sensation.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Plantar fasciitis", "First-step pain, tender at fascia insertion"],["Tarsal tunnel syndrome", "Tinel behind medial malleolus, numbness of sole"],["Calcaneal stress fracture", "Squeeze test, MRI oedema"],["S1 radiculopathy", "Back pain, reflex change"],["Fat pad atrophy", "Central heel, thin pad"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical examination; diagnostic nerve block.</li><li>MRI (abductor digiti minimi fatty atrophy); ultrasound.</li><li>X-ray for spur/fracture; nerve conduction often unhelpful.</li></ul>
` },

{ id: "staging", title: "Baxter neuropathy tool", html: `
<p>Enter symptom duration and pain score: the tool weighs entrapment against fasciitis and suggests the next step.</p>
<div class="calc" data-calc="baxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rest, cushioned heel, stretching, orthoses, weight loss.${r(1,2)}</li><li>Neuropathic pain drugs: ${dr("gabapentin")} or ${dr("amitriptyline")}.</li><li>Ultrasound-guided injection (steroid or hydrodissection).</li><li>Failure: surgical release ± plantar fascia release.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Repeated steroid injections risk fat pad atrophy and fascia rupture.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Runners: gait and training review.</li><li>Diabetes: consider neuropathy as well.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Both fasciitis and entrapment", "Treat both; combined release if surgery"],["No relief after block", "Reconsider diagnosis"],["Numb sole", "Think tarsal tunnel, not Baxter"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic pain, altered gait, scar and nerve injury after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12 weeks of conservative care before escalating.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic heel pain > 6 months", [F.s("Examine tender point; nerve block"), F.a, F.d("Relief after block / MRI atrophy?"), F.b([["Yes", F.e("Baxter neuropathy: injection then release")], ["No", F.e("Recheck fasciitis, fracture, radiculopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling all heel pain fasciitis", "Years of failed treatment", "Reassess at 6 months"],["Expecting numb skin", "Diagnosis dismissed", "It is mainly a motor nerve"],["Repeated steroid shots", "Fat pad atrophy", "Limit injections"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which nerve?", "First branch of the lateral plantar nerve.")}
${qa("Intern/MO", "Distinguishing symptom?", "Pain worse with prolonged activity, not first steps.")}
${qa("Specialist", "MRI sign?", "Fatty atrophy of abductor digiti minimi.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Inferior calcaneal nerve entrapment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7905142" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Physiopedia. Baxter's nerve entrapment (via search summary). <a href="https://www.physio-pedia.com/Baxter%27s_Nerve_Entrapment" target="_blank" rel="noopener">Physiopedia</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anatomy, 20% figure, clinical diagnosis, treatments", "<span class='warn'>Search summary</span>", "Reviews/practice articles"],["Examination point, MRI sign, drug ladder", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "baxcalc"]], "qc")}
` }
]
});
