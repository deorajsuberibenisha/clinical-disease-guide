/* Whiplash injury (whiplash-associated disorder) — NEW (batch N-121, 16 Dec 2026).
   Related: neckpain-adult, spinal-injury-adult, headinjury-adult, trauma-adult, cervical-spondylotic-myelopathy, headache-adult.
   Sources read: NHS Whiplash: neck injury from sudden head movement, usually better in 2–3 months, some longer; causes — traffic accidents,
   falls, sport; neck pain, stiffness, headaches, shoulder/arm pain and spasm; symptoms may start hours after; paracetamol or ibuprofen; keep
   active; do NOT use a collar; don't rest the neck for long; see GP if no improvement at 1 week; urgent if severe pain despite analgesia,
   tingling, problems walking/sitting, electric-shock sensation, weakness; stronger analgesia (codeine), physiotherapy, pain specialist,
   psychological support. Marked: Canadian C-spine rule (Stiell 2001, standard emergency practice; expert), Quebec Task Force grades, chronic
   whiplash risk factors, Bhutan road-traffic context (local). */
registerPage({
id: "whiplash-injury",
title: "Whiplash injury (neck sprain after a jolt)",
subtitle: "A sudden jolt — usually a rear-end vehicle crash, a fall or a sports tackle — strains the soft tissues of the neck. The priority is to rule out a fracture or nerve injury using a clinical rule, not to X-ray everyone. Then: pain relief, keep moving, no collar, and reassurance that most recover within weeks to a few months.",
age: "Adolescents and adults", specs: ["emerg", "ortho", "rehab"],
keywords: ["whiplash", "whiplash injury", "whiplash associated disorder", "WAD", "neck sprain", "neck strain", "rear-end collision neck", "Canadian C-spine rule", "cervical collar", "neck injury car accident"],
related: ["neckpain-adult", "spinal-injury-adult", "headinjury-adult", "trauma-adult", "cervical-spondylotic-myelopathy", "headache-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Whiplash is a neck injury from sudden head movement — usually traffic accidents, falls or sport — and usually gets better within <b>2–3 months</b> (NHS).${r(1)} Symptoms (neck pain, stiffness, headache, shoulder/arm pain) may start hours later (NHS).${r(1)} Treat with paracetamol or ibuprofen, <b>keep active, do not use a collar</b> (NHS).${r(1)} Urgent review for tingling, weakness, walking problems or electric-shock sensations (NHS).${r(1)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Rear-end crash.</p></div>
<div><h4>Image?</h4><p>Canadian C-spine rule.</p></div>
<div><h4>Treat</h4><p>Analgesia, move.</p></div>
<div><h4>No</h4><p>Soft collar.</p></div>
<div><h4>Recovery</h4><p>2–3 months.</p></div>
<div><h4>Red flag</h4><p>Neuro signs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Road traffic crashes on mountain highways are common; X-ray is available at district hospitals but CT only at referral centres — use the clinical rule to decide who needs imaging or referral ${LB.loc()}. Physiotherapy is available at most district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Grades (Quebec Task Force)", html: `
${tbl(["Grade", "Features"], [
["0", "No neck complaint " + LB.exp()],
["I", "Pain, stiffness, tenderness only " + LB.exp()],
["II", "Plus reduced range and point tenderness " + LB.exp()],
["III", "Plus neurological signs " + LB.exp()],
["IV", "Fracture or dislocation " + LB.exp()]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Rapid acceleration–deceleration causes an S-shaped neck curve, straining facet joints, ligaments, muscles and discs ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Soft collar", "Comfort", "Delays recovery (NHS)", "Avoid"],
["Imaging", "X-ray all crashes", "Clinical rule", "Canadian C-spine rule " + LB.exp()]])}
` },

{ id: "presentation", title: "Symptoms", html: `
<ul>
<li>Neck pain and stiffness, headache, shoulder/arm pain and spasm (NHS).</li>
<li>Dizziness, tinnitus, poor concentration, low mood in some ${LB.exp()}.</li>
<li>Onset can be delayed hours (NHS).</li>
</ul>
` },

{ id: "ddx", title: "Must exclude", html: `
${tbl(["Condition", "Clue"], [
["Cervical fracture/dislocation", "High-risk mechanism, midline tenderness, age ≥ 65 " + LB.exp()],
["Spinal cord/nerve root injury", "Tingling, weakness (NHS)"],
["Vertebral artery dissection", "Severe headache, neuro signs " + LB.exp()],
["Head injury", "LOC, amnesia, vomiting"]])}
` },

{ id: "invest", title: "Imaging decisions", html: `${tbl(["Canadian C-spine rule step", "Detail (expert)"], [
["High-risk factor → image", "Age ≥ 65, dangerous mechanism (fall ≥ 1 m/5 stairs, axial load, high-speed/rollover/ejection crash, bicycle collision), limb paraesthesia"],
["Low-risk factor allows ROM test", "Simple rear-end crash, sitting in ED, ambulatory, delayed onset, no midline tenderness"],
["Can rotate 45° left and right?", "Yes → no imaging; No → image"]])}` },

{ id: "staging", title: "Whiplash tool (C-spine rule + grade)", html: `
<p>Tick the findings: the tool applies the Canadian C-spine rule, gives the whiplash grade and advice (rule expert; advice NHS).</p>
<div class="calc" data-calc="whiplashcs"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>${dr("paracetamol")} or ${dr("ibuprofen")}; short course stronger analgesia if needed (NHS).</li>
<li>Keep active; gentle neck movement exercises; no collar; no prolonged rest (NHS).</li>
<li>Physiotherapy if not improving; pain specialist and psychological support for persistent symptoms (NHS).</li>
<li>Review if not better at 1 week or worsening (NHS).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("paracetamol"), "First line", "NHS"],
[dr("ibuprofen"), "First line", "Avoid in GI/renal risk"],
["Codeine", "Short course", "NHS; dependence risk"],
["Muscle relaxants", "Limited role", LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older adults (≥ 65)", "Image — fracture risk higher " + LB.exp()],
["Ankylosing spondylitis/rheumatoid", "Low threshold for CT " + LB.exp()],
["Children", "Different rules; ligamentous injuries " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Taxi rear-ended, walking, no midline tenderness, rotates 45°", "No X-ray; advice"],
["70-year-old after fall down stairs", "Imaging"],
["Pain at 3 months, anxious about legal claim", "Physio, psychological support"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Issue", "Note"], [
["Chronic neck pain", "Some people > 3 months (NHS)"],
["Post-traumatic stress, depression", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review every few weeks until improving (NHS).${r(1)}</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neck pain after jolt", [F.d("High-risk factor?"), F.a, F.b([["Yes", F.e("Immobilise, image")], ["No", F.e("Low-risk + rotates 45° → no image; advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Soft collar for weeks", "Stiffness, delay", "Keep moving (NHS)"],
["X-ray for everyone", "Radiation, cost", "Clinical rule"],
["Missing arm tingling", "Nerve injury", "Neuro exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual recovery time?", "2–3 months (NHS).")}
${qa("Intern/MO", "Should a collar be used?", "No (NHS).")}
${qa("Specialist", "High-risk factors in Canadian C-spine rule?", "Age ≥ 65, dangerous mechanism, limb paraesthesia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS. Whiplash. <a href="https://www.nhs.uk/conditions/whiplash/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NHS whiplash", "<span class='pass'>Read directly</span>", "Advice, red flags"],
["Canadian C-spine rule", "<span class='warn'>Expert</span>", "Standard ED rule"],
["Calculator", "<span class='pass'>Tested</span>", "whiplashcs"]], "qc")}` }
]
});
