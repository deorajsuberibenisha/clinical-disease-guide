/* Stoma care and complications (colostomy, ileostomy) — NEW (batch N-142, 22 Dec 2026). Related: colorectal-cancer-adult, crohns-adult, uc-adult, bowel-obstruction-adult, aki-adult, perioperative-care, magnesium-adult, sodium-adult. Sources (search summaries): NHS Scotland Right Decisions management of high output stoma guideline v3 (&gt; 1500 mL/day for &gt; 72 h); BAPEN BIFA top tips (depletion &gt; 2 L/day; loperamide up to 16 mg qds 30–60 min before food with caution; restrict hypotonic fluids; glucose/salt solution; magnesium; exclude obstruction); UCSF medication pathway (loperamide 16 mg/day non-short gut; PPI in early post-resection or &gt; 3 L); Vanderbilt protocol; ECG before high-dose loperamide. Marked: St Mark's solution recipe, skin care (expert). Calculator: stomaout. */
registerPage({
id: "stoma-care",
title: "Stoma care and complications (colostomy, ileostomy)",
subtitle: "Know the stoma type and its normal output. High-output ileostomy (over about 1.5 L/day) causes dehydration, low sodium and magnesium and kidney injury — restrict plain water, give oral rehydration solution and loperamide before meals.",
age: "Adults", specs: ["surg","gi"],
keywords: ["stoma","colostomy","ileostomy","high output stoma","stoma complications","parastomal hernia","stoma prolapse"],
related:["colorectal-cancer-adult","crohns-adult","uc-adult","bowel-obstruction-adult","aki-adult","perioperative-care","magnesium-adult","sodium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">High-output stoma = more than about 1.5 L/day for &gt; 72 h.${r(1)} Restrict hypotonic fluids, give a glucose–salt solution, loperamide before meals, and check sodium, magnesium and creatinine.${r(2)}</p>
<div class="glance">
<div><h4>Colostomy</h4><p>Formed stool.</p></div>
<div><h4>Ileostomy</h4><p>0.5–1 L/day.</p></div>
<div><h4>High</h4><p>&gt; 1.5 L/day.</p></div>
<div><h4>Fluids</h4><p>ORS, limit water.</p></div>
<div><h4>Loperamide</h4><p>Before meals.</p></div>
<div><h4>Mg, Na</h4><p>Check.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stoma bags and accessories are supplied through hospital stores; stoma nurse services are limited, so patients and families must be taught bag changes and skin care before discharge ${LB.loc()}. WHO ORS is widely available and can be used as the glucose–salt drink ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Site", "Output"], [["End colostomy", "Left iliac fossa, flush", "Formed"],["Loop/end ileostomy", "Right iliac fossa, spouted", "Liquid–porridge"],["Urostomy (ileal conduit)", "Right iliac fossa", "Urine"],["Jejunostomy", "Upper", "Very high"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Loss of colon removes water and sodium reabsorption; the shorter the remaining bowel, the higher the output and the more sodium is lost.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>High-output thresholds range from 1 L to 2 L/day across protocols;${r(1,2)} PPIs help early after resection or with very high outputs but some protocols advise against them in end ileostomy ${r(3)}.</p>
` },

{ id: "presentation", title: "Problems", html: `
<ul><li>Early: ischaemia/necrosis (dark stoma), retraction, high output, leaks.</li><li>Late: parastomal hernia, prolapse, stenosis, skin irritation, obstruction.</li></ul>
` },

{ id: "ddx", title: "Differential of high output", html: `
${tbl(["Cause", "Note"], [["Short bowel/early post-op", "Commonest"],["Infection (C. difficile, enteric)", "Test stool"],["Partial obstruction", "Intermittent high output with pain"],["Drugs: prokinetics, laxatives, steroid withdrawal", "Review"],["Recurrent Crohn's", "Inflammation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Daily output chart, weight, U&amp;E, magnesium; urine sodium (&lt; 20 mmol/L = depleted) ${LB.exp()}.</li><li>Stool cultures/C. difficile; imaging if obstruction suspected.</li></ul>
` },

{ id: "staging", title: "Output tool", html: `
<p>Enter output and labs: the tool grades output and suggests steps (NHS Scotland/BAPEN; thresholds vary).</p>
<div class="calc" data-calc="stomaout"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High output: restrict hypotonic drinks (water, tea) to ~1 L/day; sip glucose–salt solution (ORS) ~1 L/day ${LB.exp()}.</li><li>Loperamide 30–60 min before meals, titrate; ECG before high doses.${r(2)}</li><li>Correct sodium, magnesium; IV fluids if AKI.</li><li>Stop laxatives/prokinetics; dietitian.${r(2)}</li><li>Skin: correctly sized appliance, barrier products.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("loperamide")} (beyond standard 16 mg/day only under specialist advice); ${dr("omeprazole")} for very high output/early post-resection; ${dr("ors")}; magnesium supplement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: AKI quickly with high output.</li><li>Diabetes: SGLT2 inhibitors worsen dehydration — hold during high output ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New ileostomy, 2.5 L/day, creatinine rising", "Admit: IV fluids, restrict water, ORS, loperamide"],["Dark purple stoma day 1", "Ischaemia — urgent surgical review"],["Bulge around stoma when coughing", "Parastomal hernia — support belt, surgical review if obstructive"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, hyponatraemia, hypomagnesaemia, skin breakdown, obstruction, necrosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Stoma review at 2–6 weeks; reversal plan if temporary ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High stoma output", [F.s("Output &gt; 1.5 L/day"), F.a, F.e("Exclude infection, obstruction, drugs"), F.a, F.e("Limit water, ORS, loperamide before meals"), F.a, F.e("Check Na, Mg, creatinine; dietitian")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Encouraging lots of water", "More output, low Na", "ORS, limit hypotonic"],["Loperamide after meals", "Less effective", "30–60 min before"],["Ignoring magnesium", "Refractory hypokalaemia", "Check Mg"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where is an ileostomy usually sited?", "Right iliac fossa, spouted.")}
${qa("Intern/MO", "High-output threshold?", "&gt; 1.5 L/day for &gt; 72 h (thresholds vary).")}
${qa("Specialist", "Why restrict water?", "Hypotonic fluid draws sodium into the gut and increases output.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Scotland Right Decisions. Management of high output stoma guideline v3 (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/media/y1acdhdq/management-of-high-output-stoma-guideline-v3.pdf" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-2">BAPEN BIFA top tips (via search summary). <a href="https://www.bapen.org.uk/pdfs/bifa/bifa-top-tips-series-1-updated.pdf" target="_blank" rel="noopener">bapen.org.uk</a></li>
<li id="ref-3">UCSF Colorectal Surgery. Medication management of high output ostomies; Vanderbilt high ostomy output protocol (via search summary). <a href="https://colorectalsurgery.ucsf.edu/sites/default/files/2025-07/medication-management-of-high-output-ostomies.pdf" target="_blank" rel="noopener">ucsf.edu</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NHS/BAPEN/UCSF", "<span class='warn'>Search summary</span>", "High output"],["Fluid volumes, skin care", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stomaout"]], "qc")}
` }
]
});
