/* Urinary catheter care and catheter-associated UTI — NEW (batch N-129, 16 Dec 2026). Related: uti-adult, bph-adult, urethral-stricture, perioperative-care, iv-cannula-phlebitis, sepsis-adult. Sources read: NICE CG139 (1.2 long-term urinary catheters — consider alternatives; review need and remove ASAP; document; intermittent preferred; hydrophilic/gel catheters for ISC; balloon 10 mL adults, 3–5 mL children; aseptic insertion; ISC clean; lubricant single-use; closed drainage; hand hygiene and gloves; aseptic sampling port; bag below bladder off floor; link overnight bag; empty frequently; meatus washed daily soap and water; no bladder washouts to prevent infection; change when clinically necessary; no routine antibiotic prophylaxis at change). Merck Postoperative care (remove catheter ASAP; retention from anticholinergics/opioids). Marked: CAUTI diagnosis/treatment, asymptomatic bacteriuria advice (expert). No image used. */
registerPage({
id: "urinary-catheter-care",
title: "Urinary catheter care and catheter-associated UTI",
subtitle: "Every day a catheter stays in raises the risk of infection. Insert only when truly needed, use a closed system, keep the bag below the bladder, review the need daily and remove it as soon as possible. Treat infection only when there are symptoms — not cloudy urine alone.",
age: "Adults (hospital and community)", specs: ["medicine","uro","surg"],
keywords: ["urinary catheter","catheter care","CAUTI","catheter-associated UTI","Foley catheter","intermittent self-catheterisation","suprapubic catheter","asymptomatic bacteriuria catheter"],
related: ["uti-adult","bph-adult","urethral-stricture","perioperative-care","iv-cannula-phlebitis","sepsis-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use indwelling catheters only after alternatives; review the need regularly and <b>remove as soon as possible</b>; prefer intermittent catheterisation (NICE).${r(1)} Closed system, bag below bladder, meatal hygiene; no washouts or routine prophylaxis (NICE).${r(1)}</p>
<div class="glance">
<div><h4>Need</h4><p>Daily review.</p></div>
<div><h4>Remove</h4><p>ASAP.</p></div>
<div><h4>System</h4><p>Closed.</p></div>
<div><h4>Bag</h4><p>Below bladder.</p></div>
<div><h4>Cloudy urine</h4><p>Don't treat.</p></div>
<div><h4>Fever</h4><p>CAUTI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Long-term catheters are common in older men with BPH and urethral stricture waiting for surgery ${LB.loc()}. Teach families bag care and hand hygiene before discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Valid indications", html: `
${tbl(["Indication", "Note"], [["Retention/obstruction", "Merck"],["Critical illness output monitoring", LB.exp()],["Perioperative (short)", "Merck"],["Sacral wound in incontinence", LB.exp()]])}
` },

{ id: "patho", title: "Why infection", html: `
<p>Biofilm on the catheter; bacteriuria rises daily ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Prophylaxis at change", html: `
<p>Not routine; consider only after symptomatic UTI with changes or traumatic insertion (NICE).</p>
` },

{ id: "presentation", title: "CAUTI features", html: `
<ul><li>Fever, rigors, loin pain, confusion, new urgency after removal ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Asymptomatic bacteriuria", "No symptoms"],["Other sepsis source", "Chest, wound"],["Blocked catheter", "Bypassing"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Culture from a new catheter (or sampling port) only if symptomatic (NICE sampling; timing expert).</p>
` },

{ id: "staging", title: "Catheter tool", html: `
<p>Choose catheter type and tick features: the tool advises removal, care and infection management (NICE).</p>
<div class="calc" data-calc="cathcare"></div>
` },

{ id: "manage", title: "Management (NICE)", html: `
<ul><li>Aseptic insertion; balloon 10 mL sterile water.</li><li>Closed drainage; daily meatal soap and water.</li><li>CAUTI: change catheter, culture, ${dr("ceftriaxone")} or ${dr("nitrofurantoin")} (lower tract, not in CKD) ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Note"], [[dr("tamsulosin"), "Trial without catheter in BPH " + LB.exp()],[dr("ceftriaxone"), "Systemic CAUTI"]])}
` },

{ id: "populations", title: "Self-catheterisation", html: `
<p>Clean technique; hydrophilic catheters (NICE).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Catheter placed for 'incontinence' 2 weeks ago", "Remove"],
["Cloudy urine, well", "No antibiotics"],
["Fever, rigors, long-term catheter", "Change, culture, treat"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CAUTI, urosepsis, stones, encrustation, urethral trauma ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Trial without catheter planning; long-term care plan (NICE).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Catheter", [F.s("Still needed?"), F.a, F.b([["No", F.e("Remove")], ["Yes", F.e("Closed system, review daily")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Dipstick in catheterised patient", "Always positive", "Clinical"],
["Bladder washouts to prevent infection", "No benefit (NICE)", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Balloon volume adult?", "10 mL sterile water (NICE).")}
${qa("Intern/MO", "Preferred over indwelling?", "Intermittent catheterisation (NICE).")}
${qa("Specialist", "Antibiotic at catheter change?", "Not routine (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG139. Healthcare-associated infections: prevention and control in primary and community care — long-term urinary catheters. <a href="https://www.nice.org.uk/guidance/cg139/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Merck Manual Professional Version. Postoperative care.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE CG139", "<span class='pass'>Read directly</span>", "Care"],
["CAUTI treatment", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "cathcare"]], "qc")}
` }
]
});
