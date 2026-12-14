/* Pelvic girdle pain and low back pain in pregnancy (symphysis pubis dysfunction) — NEW (batch N-106, 14 Dec 2026).
   Related: antenatal-care, lbp-adult, uti-adult, preterm-labour?, cauda-equina-syndrome, postnatal-care, intrapartum-emergencies.
   Sources read: Bhutan STG 2024 — no section (searched 'pelvic girdle', 'symphysis'). Merck — no dedicated chapter (pregnancy physiology
   page checked). Gutke A et al. 2016, Predictors and consequences of long-term pregnancy-related pelvic girdle pain (PMC4941027, read via
   Europe PMC): European guideline definition (pain between posterior iliac crest and gluteal fold, near SIJ, and/or symphysis), P4
   posterior pelvic pain provocation test, ASLR test, ~10% persistent PGP, disability associated with persistence. Marked: self-care
   advice, belts, exercises, NSAID avoidance, labour planning, red flags (expert). No image used. */
registerPage({
id: "pelvic-girdle-pain-pregnancy",
title: "Pelvic girdle pain in pregnancy",
subtitle: "Pain at the back of the pelvis, over the pubic bone or both affects about one in five pregnant women and can make walking, stairs and turning in bed very hard. It is not harmful to the baby, usually improves after birth, and responds to simple self-care, physiotherapy and a pelvic belt.",
age: "Pregnant and postpartum women", specs: ["obg", "rehab", "ortho"],
keywords: ["pelvic girdle pain", "PGP", "symphysis pubis dysfunction", "SPD", "back pain in pregnancy", "sacroiliac pain pregnancy", "pubic pain pregnancy", "P4 test", "active straight leg raise", "pelvic belt", "lumbopelvic pain"],
related: ["antenatal-care", "lbp-adult", "uti-adult", "cauda-equina-syndrome", "postnatal-care", "intrapartum-emergencies"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Pelvic girdle pain is felt between the back of the iliac crest and the gluteal fold (sacroiliac area) and/or over the symphysis, confirmed by a positive <b>P4</b> or <b>active straight-leg-raise</b> test (European definition, via Gutke 2016).${r(1)} Exclude red flags (labour, infection, nerve compression). Manage with activity advice, <b>knees together</b> movements, physiotherapy, a pelvic belt and ${dr("paracetamol")} ${LB.exp()}. About 10% still have pain long after birth (Gutke 2016).${r(1)}</p>
<div class="glance">
<div><h4>Where</h4><p>Back of pelvis, pubic bone.</p></div>
<div><h4>Tests</h4><p>P4, ASLR.</p></div>
<div><h4>Self-care</h4><p>Knees together.</p></div>
<div><h4>Physio</h4><p>Exercises, belt.</p></div>
<div><h4>Birth</h4><p>Not a reason for caesarean.</p></div>
<div><h4>After</h4><p>Most recover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section covers pelvic girdle pain ${r(2)}. Many Bhutanese women carry loads, farm and climb steep paths through pregnancy; practical advice on carrying, sitting to dress and using a stick on hills helps ${LB.loc()}. Physiotherapy is available at hospitals; a simple cloth binder can substitute for a pelvic belt ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Posterior pelvic girdle pain", "Deep buttock pain near sacroiliac joints, may radiate to thigh (Gutke 2016)"],
["Symphysis pain", "Pubic bone pain, worse walking, parting legs, stairs"],
["Combined (pelvic girdle syndrome)", "Both — most disabling, highest risk of persistence (Gutke 2016)"],
["Pregnancy low back pain", "Lumbar pain above the pelvis, worse bending " + LB.exp()]])}
` },

{ id: "patho", title: "Why it happens", html: `
${F.chart("Mechanism (expert)", [F.e("Hormonal ligament laxity + weight gain + posture change"), F.a, F.e("Poor load transfer between spine and pelvis"), F.a, F.e("Pain on weight-bearing and asymmetric movement")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Common practice", "Evidence/expert", "This guide"], [
["Bed rest", "Advised", "Worsens deconditioning", "Stay active within limits " + LB.exp()],
["Caesarean for PGP", "Requested", "No benefit", "Vaginal birth with positioning " + LB.exp()],
["NSAIDs", "Used", "Avoid after 20 weeks", "Paracetamol " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features and tests", html: `
<ul>
<li>Pain on walking, stairs, standing on one leg, turning in bed, getting out of a car; clicking at the symphysis ${LB.exp()}.</li>
<li>P4 test: woman supine, hip flexed 90°, examiner pushes along the femur — positive if deep posterior pelvic pain (Gutke 2016) ${r(1)}.</li>
<li>ASLR: lifting a straight leg 20 cm feels heavy/difficult; improves with pelvic compression (Gutke 2016).</li>
<li>Symphysis tenderness on palpation.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Preterm labour, abruption", "Rhythmic pain, bleeding, tender uterus"],
["Urinary infection/pyelonephritis", "Dysuria, fever, loin tenderness (see uti-adult)"],
["Disc prolapse, cauda equina", "Leg weakness, numbness, bladder change (see cauda-equina-syndrome)"],
["Symphysis separation (diastasis) after birth", "Severe pain, cannot walk after delivery " + LB.exp()],
["Transient osteoporosis of the hip", "Hip pain late pregnancy " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>Clinical diagnosis; urine dipstick; imaging only for red flags (MRI without contrast) ${LB.exp()}.</li></ul>` },

{ id: "staging", title: "Pelvic girdle pain tool", html: `
<p>Tick pain site, tests and red flags: the tool confirms likely PGP and gives a management plan.</p>
<div class="calc" data-calc="pgpplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Explain: common, not harmful to the baby, usually improves after birth ${LB.exp()}.</li>
<li>Movement: keep knees together when turning/getting out of bed or car; small steps; sit to dress; avoid lifting, carrying on one hip, standing on one leg ${LB.exp()}.</li>
<li>Physiotherapy: stabilising exercises, manual therapy; pelvic support belt; crutches if severe ${LB.exp()}.</li>
<li>${dr("paracetamol")} regularly; avoid NSAIDs after 20 weeks ${LB.exp()}.</li>
<li>Labour: agree positions (side-lying, all fours); measure pain-free hip abduction; avoid excessive leg parting ${LB.exp()}.</li>
<li>After birth: continue exercises; review at 6 weeks; refer if persisting.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("paracetamol"), "1 g up to 4 times daily", "First choice"],
[dr("ibuprofen"), "400 mg three times daily", "Postpartum only; avoid > 20 weeks pregnancy " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Previous PGP", "Likely to recur in next pregnancy " + LB.exp()],
["Heavy manual work", "Workplace adjustment"],
["Twins", "Higher load " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["32 weeks, cannot walk to the farm", "Belt, crutches, physio; work adjustment"],
["Back pain with regular tightenings", "Assess for preterm labour first"],
["Pain persisting 6 months after birth", "Physiotherapy; exclude other causes"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Persistent pain after birth (~10%)", "Gutke 2016"],
["Sick leave, disability, low mood", "Gutke 2016"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Each antenatal visit; 6-week postnatal check ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pelvic/back pain in pregnancy", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("Obstetric/neurological assessment")], ["No", F.d("Pain site + P4/ASLR positive?")]]), F.a, F.b([["Yes", F.e("PGP: self-care, physio, belt, paracetamol")], ["No", F.e("Low back pain: same self-care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Telling women it is 'normal' and nothing helps", "Avoidable disability", "Offer physio and belt"],
["Missing preterm labour", "Preterm birth", "Ask about tightenings, bleeding"],
["Bed rest", "Deconditioning, VTE", "Stay active"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is pelvic girdle pain felt?", "Between posterior iliac crest and gluteal fold and/or at the symphysis (Gutke 2016).")}
${qa("Intern/MO", "What is the P4 test?", "Posterior pelvic pain provocation — femoral pressure with the hip flexed to 90°.")}
${qa("Specialist", "Is PGP an indication for caesarean?", "No " + LB.exp())}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gutke A, Lundberg M, Östgaard HC, Öberg B. Predictors and consequences of long-term pregnancy-related pelvic girdle pain: a longitudinal follow-up study. BMC Musculoskelet Disord 2016 (PMC4941027).</li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG; Merck", "<span class='pass'>Searched</span>", "No section/chapter"],
["Gutke 2016 (European definition, tests, persistence)", "<span class='pass'>Read directly</span>", "Europe PMC full text"],
["Self-care, belts, drugs, labour planning", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pgpplan"]], "qc")}` }
]
});
