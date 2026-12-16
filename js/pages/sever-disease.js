/* Sever disease (calcaneal apophysitis) — NEW (batch N-121, 16 Dec 2026).
   Related: plantar-fasciitis, achilles-tendon-rupture, clubfoot-child, knee-pain-adult.
   Sources read: healthdirect Australia, Sever's disease: common cause of heel pain in children; usually 8–12 years during growth; uncommon
   > 15 years; highly active children most at risk; one or both feet; heel pain/tenderness during or after exercise, mild swelling, limp;
   better with rest; growth spurt tightens Achilles, stressing the calcaneal growth plate; running/jumping and studded shoes increase risk;
   diagnosis clinical, X-rays/blood tests not normally needed; rest from painful activities, cold packs, calf stretches, cushioned heel pads,
   avoid studded shoes; low-impact sport (swimming, cycling) continues; resolves in months to 2–3 years, no long-term problems. NHS Heel pain
   (fracture/Achilles rupture red flags; ice, soft insoles, stretching, paracetamol/ibuprofen). Marked: squeeze test, red flags for tumour/
   infection/fracture (night pain, fever, constant pain) (expert). */
registerPage({
id: "sever-disease",
title: "Sever disease (heel pain in active children)",
subtitle: "The commonest cause of heel pain in children aged 8–12 who run and jump. The heel's growth plate is irritated by a tight Achilles tendon during a growth spurt. Diagnosis is clinical — no X-ray needed unless there are red flags — and it settles with load management, ice, heel cushions and calf stretches, then disappears when growth finishes.",
age: "Children 8–15 years", specs: ["ortho", "paeds", "rehab"],
keywords: ["Sever disease", "Sever's disease", "calcaneal apophysitis", "heel pain child", "child heel pain sport", "growing pains heel", "heel growth plate", "squeeze test heel"],
related: ["achilles-tendon-rupture", "clubfoot-child", "knee-pain-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Sever disease is a common cause of heel pain in children, usually first appearing between <b>8 and 12 years</b> during rapid growth, and uncommon after 15 (healthdirect).${r(1)} Pain and tenderness at the heel during or after running and jumping, sometimes a limp, better with rest (healthdirect).${r(1)} Diagnosis is clinical; X-rays and blood tests are not normally needed (healthdirect).${r(1)} It resolves without long-term problems (healthdirect).${r(1)}</p>
<div class="glance">
<div><h4>Age</h4><p>8–12 years.</p></div>
<div><h4>Who</h4><p>Very active.</p></div>
<div><h4>Sign</h4><p>Tender heel sides.</p></div>
<div><h4>X-ray?</h4><p>Not needed.</p></div>
<div><h4>Treat</h4><p>Load, ice, stretch.</p></div>
<div><h4>Outcome</h4><p>Resolves.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Children who play football, archery-related running, basketball or walk long distances to school on hard ground are typical; school PE teachers and physiotherapists at district hospitals can guide stretches ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Who gets it", html: `<p>Highly active children in a growth spurt; one or both feet; running/jumping sports and studded boots increase risk (healthdirect).${r(1)}</p>` },

{ id: "patho", title: "Mechanism", html: `<p>During a growth spurt the leg bones lengthen faster than the calf muscles and Achilles tendon, which tighten and pull on the weaker calcaneal growth plate, causing inflammation and pain (healthdirect).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Stop all sport", "Yes", "Modify — continue low-impact", "Modify (healthdirect)"],
["X-ray", "Routine", "Only red flags", "Only red flags (healthdirect; red flags expert)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Heel pain during/after exercise, mild swelling, limping; better with rest (healthdirect).</li>
<li>Tender at the back and sides of the heel; positive squeeze test (pain when pressing both sides of the heel) ${LB.exp()}.</li>
<li>Tight calves; pain on tiptoe ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Calcaneal stress fracture", "Older/adolescent, sudden increase in running " + LB.exp()],
["Achilles tendinopathy", "Pain above heel (NHS)"],
["Plantar fasciitis", "Under heel, first steps (NHS); rare in children"],
["Osteomyelitis, bone cyst/tumour", "Night pain, fever, constant pain " + LB.exp()],
["Juvenile arthritis (enthesitis)", "Other joints, morning stiffness " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `<p>None for typical cases (healthdirect).${r(1)} X-ray if red flags: night pain, pain at rest, fever, swelling/redness, under 7 or over 15, trauma, one-sided and not improving ${LB.exp()}.</p>` },

{ id: "staging", title: "Child heel pain tool", html: `
<p>Enter age and tick features: the tool judges whether this fits Sever disease, flags red flags and gives a plan (healthdirect; red flags expert).</p>
<div class="calc" data-calc="severchk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Reduce running/jumping sports while painful; continue swimming/cycling (healthdirect).</li>
<li>Ice after activity; ${dr("paracetamol")} or ${dr("ibuprofen")} for pain (healthdirect; NHS).</li>
<li>Daily calf stretches; cushioned heel pads; avoid studded shoes; supportive footwear (healthdirect).</li>
<li>Return to sport as pain allows (healthdirect).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `<p>Short courses of simple analgesia only; no injections ${LB.exp()}.</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Competitive young athletes", "Load management with coach " + LB.exp()],
["Flat feet / overweight children", "Possible contributors " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["10-year-old footballer, both heels, worse after games", "Typical — advice, stretches"],
["8-year-old with night pain and fever", "Not Sever — X-ray, bloods"],
["Parent wants complete sports ban", "Explain modification is enough"]])}
` },

{ id: "complications", title: "Course", html: `<p>Pain comes and goes for months to 2–3 years; no long-term problems (healthdirect).${r(1)}</p>` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 4–6 weeks if not improving; re-assess for other causes ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with heel pain", [F.d("Red flags (night pain, fever, rest pain)?"), F.a, F.b([["Yes", F.e("X-ray, bloods")], ["No", F.e("Age 8–15, active → Sever: load, ice, stretch")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["X-ray every child", "Unneeded radiation", "Clinical diagnosis (healthdirect)"],
["Total rest for months", "Deconditioning", "Modify activity"],
["Missing night pain", "Tumour/infection", "Ask red flags"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical age?", "8–12 years (healthdirect).")}
${qa("Intern/MO", "Is X-ray required?", "No, unless red flags (healthdirect).")}
${qa("Specialist", "Mechanism?", "Achilles traction on calcaneal apophysis during growth spurt.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">healthdirect Australia. Sever's disease. <a href="https://www.healthdirect.gov.au/severs-disease" target="_blank" rel="noopener">healthdirect.gov.au</a></li>
<li id="ref-2">NHS. Heel pain. <a href="https://www.nhs.uk/conditions/heel-pain/" target="_blank" rel="noopener">nhs.uk</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["healthdirect", "<span class='pass'>Read directly</span>", "Features, treatment"],
["NHS heel pain", "<span class='pass'>Read directly</span>", "Self-care"],
["Red flags", "<span class='warn'>Expert</span>", "—"],
["Calculator", "<span class='pass'>Tested</span>", "severchk"]], "qc")}` }
]
});
