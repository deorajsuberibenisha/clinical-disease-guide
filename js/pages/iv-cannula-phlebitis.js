/* Peripheral IV cannula care and phlebitis — NEW (batch N-129, 16 Dec 2026). Related: surgical-site-infection, ssti-adult, sepsis-adult, urinary-catheter-care, amr-stewardship. Sources read: NICE CG139 Healthcare-associated infections: prevention and control in primary and community care (vascular access device site care — chlorhexidine 2% in 70% alcohol before insertion; sterile transparent semipermeable dressing; leave on peripheral cannula for its life if intact). Search summaries: Visual Infusion Phlebitis score (Jackson 1998; ivteam.com — score ≥ 2 remove/resite; 3–5 treat phlebitis/thrombophlebitis), Cochrane 2010 clinically indicated vs routine replacement (similar phlebitis 1.6 vs 1.5 per 1000 catheter-days), CDC 72–96 h recommendation, Irish HSE PVC bundle. Marked: treatment of phlebitis, extravasation (expert). No image used. */
registerPage({
id: "iv-cannula-phlebitis",
title: "IV cannula care and phlebitis",
subtitle: "Peripheral cannulas are the commonest device in hospital and a common source of bloodstream infection. Insert with chlorhexidine-alcohol, cover with a clear dressing, score the site every shift, remove any cannula that is red and painful or no longer needed.",
age: "Hospital patients", specs: ["medicine","surg","id"],
keywords: ["phlebitis","IV cannula","peripheral venous catheter","VIP score","cannula infection","thrombophlebitis","extravasation"],
related: ["surgical-site-infection","ssti-adult","sepsis-adult","urinary-catheter-care","amr-stewardship"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">VIP score ≥ 2 → <b>remove and resite</b>; 3–5 → treat phlebitis/thrombophlebitis (VIP).${r(1)} Insert with chlorhexidine 2% in 70% alcohol and a transparent dressing (NICE).${r(2)} Routine vs clinically indicated replacement give similar phlebitis rates (Cochrane).${r(1)}</p>
<div class="glance">
<div><h4>Score</h4><p>VIP every shift.</p></div>
<div><h4>≥ 2</h4><p>Remove.</p></div>
<div><h4>Not used</h4><p>Remove.</p></div>
<div><h4>Prep</h4><p>CHG-alcohol.</p></div>
<div><h4>Dressing</h4><p>Transparent.</p></div>
<div><h4>Fever</h4><p>Cultures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cannulas are often left in 'just in case' on wards ${LB.loc()}. Introduce a daily VIP check on the nursing chart ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "VIP score", html: `
${tbl(["Score", "Meaning"], [["0", "Healthy"],["1", "Possible — observe"],["2", "Early — resite"],["3", "Medium"],["4", "Advanced/thrombophlebitis"],["5", "With fever"]])}
` },

{ id: "patho", title: "Types", html: `
<p>Mechanical, chemical (irritant drugs), infective ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Routine resiting", html: `
${tbl(["Point", "CDC", "Cochrane", "This guide"], [["Replace", "72–96 h", "When clinically indicated — similar phlebitis", "Local policy; inspect daily"]])}
` },

{ id: "presentation", title: "Signs", html: `
<ul><li>Pain, redness, swelling, cord, pus, fever (VIP).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Extravasation", "Swelling, cool, drug"],["Cellulitis", "Spreading"],["DVT (arm)", "Whole-limb swelling"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Tip and site culture, blood cultures if fever ${LB.exp()}.</p>
` },

{ id: "staging", title: "VIP tool", html: `
<p>Choose the site appearance: the tool gives the action (VIP; NICE).</p>
<div class="calc" data-calc="vipscore"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove at VIP ≥ 2 (VIP).</li><li>Infection: ${dr("cloxacillin")} ${LB.exp()}.</li><li>Warm compress, NSAID for chemical phlebitis ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Irritant drugs", html: `
<p>Potassium, calcium, vancomycin, erythromycin, amiodarone, hypertonic glucose — dilute, large vein ${LB.exp()}.</p>
` },

{ id: "populations", title: "Children", html: `
<p>Inspect hourly with infusions; splint ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["Red, painful site day 3", "Remove, resite"],
["Fever, pus at old cannula", "Cultures, cloxacillin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Staphylococcus aureus bacteraemia, endocarditis ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Inspect old site 48 h after removal ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cannula check", [F.s("VIP score"), F.a, F.b([["0–1", F.e("Observe")], ["≥ 2", F.e("Remove, resite")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Keeping unused cannulas", "Infection", "Remove"],
["Gauze dressing", "Cannot inspect", "Transparent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "VIP score to remove?", "≥ 2.")}
${qa("Intern/MO", "Skin prep?", "Chlorhexidine 2% in 70% alcohol (NICE).")}
${qa("Specialist", "Routine vs indicated replacement?", "Similar phlebitis (Cochrane).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Visual Infusion Phlebitis score (Jackson 1998; ivteam.com); Cochrane review CD007798 (2010); Irish HSE PVC bundle — via search summaries.</li>
<li id="ref-2">NICE CG139. Healthcare-associated infections: prevention and control in primary and community care. <a href="https://www.nice.org.uk/guidance/cg139/chapter/Recommendations" target="_blank" rel="noopener">nice.org.uk</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["NICE CG139", "<span class='pass'>Read directly</span>", "Insertion"],
["VIP, Cochrane", "<span class='warn'>Search summaries</span>", "Score"],
["Calculator", "<span class='pass'>Tested</span>", "vipscore"]], "qc")}
` }
]
});
