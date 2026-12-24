/* Toilet training — NEW (batch N-136, 16 Dec 2026). Related: constipation-child, enuresis-child, anorectal-child, uti-child, autism, sleep-problems-child. Sources (search summaries): AAFP 2019 Toilet training: common questions and answers (most children ready 18–30 months; anticipatory guidance from 18–24 months; no consensus on required signs; child-oriented (Brazelton) vs structured approaches), AAP HealthyChildren (readiness signs — dry 2 h/after naps; start ~24 months; daytime dry 30–36 months), MSD Manual (sit stably, follow commands; if child resists for days postpone several weeks). Marked: constipation, regression, daytime wetting advice (expert). No image used. */
registerPage({
id: "toilet-training",
title: "Toilet training",
subtitle: "Most children are ready to use the potty between 18 and 30 months: they stay dry for a couple of hours, notice a wet nappy and follow simple instructions. A relaxed, praise-based approach works best. Constipation, pushing too early and family stress are the usual reasons it goes wrong.",
age: "Toddlers", specs: ["paeds"],
keywords: ["toilet training","potty training","readiness for toilet training","toddler wetting","withholding stool","regression toilet"],
related: ["constipation-child","enuresis-child","anorectal-child","uti-child","sleep-problems-child"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most children are ready between <b>18 and 30 months</b> (AAFP).${r(1)} Signs: dry for 2 hours, notices wet nappy, follows simple instructions; use a child-oriented approach; if the child resists, postpone for several weeks (AAP; MSD).${r(1)}</p>
<div class="glance">
<div><h4>Age</h4><p>18–30 months.</p></div>
<div><h4>Signs</h4><p>Dry 2 h.</p></div>
<div><h4>Approach</h4><p>Praise.</p></div>
<div><h4>Resists</h4><p>Pause.</p></div>
<div><h4>Constipation</h4><p>Treat first.</p></div>
<div><h4>Nights</h4><p>Later.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Grandparents often help with care — keep the approach consistent across the family ${LB.loc()}. Disposable nappies are costly; early, gentle potty use is common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Readiness signs (AAP; MSD)", html: `
<ul><li>Dry 2 hours / after naps</li><li>Discomfort with wet nappy</li><li>Follows simple instructions</li><li>Can walk to and sit on potty</li></ul>
` },

{ id: "patho", title: "Development", html: `
<p>Bladder and bowel control mature with age; daytime before night ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Approaches", html: `
<p>Child-oriented vs structured methods; no consensus on signs (AAFP).</p>
` },

{ id: "presentation", title: "Problems", html: `
<ul><li>Refusal, withholding, accidents, regression ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "When to look further", html: `
${tbl(["Problem", "Think"], [["Painful hard stools", "Constipation"],["Daytime wetting > 5 years", "UTI, bladder dysfunction"],["Never dry, constant dribble", "Anatomical (ectopic ureter)"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Tests", html: `
<p>Urine dipstick if wetting/regression ${LB.exp()}.</p>
` },

{ id: "staging", title: "Toilet training tool", html: `
<p>Enter age and tick signs: the tool says whether to start, wait or investigate (AAFP; AAP).</p>
<div class="calc" data-calc="toilettrain"></div>
` },

{ id: "manage", title: "Advice", html: `
<ul><li>Potty in a familiar place; sit after meals; praise; no punishment (AAFP/AAP).</li><li>Treat constipation with ${dr("lactulose")} ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Only for constipation (${dr("lactulose")}) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Developmental delay/autism", html: `
<p>Later readiness; structured visual programmes ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["2-year-old dry after naps, says 'wee'", "Start"],
["Screams on potty", "Pause several weeks"],
["Withholding, hard stools", "Treat constipation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Constipation, UTI, family conflict ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if not dry by day by 4 years ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Toilet training", [F.s("Ready? (signs)"), F.a, F.b([["Yes", F.e("Start gently")], ["No/resists", F.e("Wait weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Starting too early under pressure", "Resistance", "Wait for signs"],
["Ignoring constipation", "Withholding", "Treat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Usual readiness age?", "18–30 months (AAFP).")}
${qa("Intern/MO", "Child resists?", "Postpone several weeks (MSD).")}
${qa("Specialist", "First thing to treat if withholding?", "Constipation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP 2019. Toilet training: common questions and answers; AAP HealthyChildren; MSD Manual toilet training — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["AAFP/AAP", "<span class='warn'>Search summaries</span>", "Readiness"],
["Problem advice", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "toilettrain"]], "qc")}
` }
]
});
