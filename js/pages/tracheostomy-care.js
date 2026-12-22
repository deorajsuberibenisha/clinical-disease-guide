/* Tracheostomy care and emergencies — NEW (batch N-142, 22 Dec 2026). Related: laryngotracheal-stenosis, vocal-fold-paralysis, laryngeal-cancer, arrest-adult, oxygen-therapy, hospital-acquired-pneumonia. Sources (search summaries): National Tracheostomy Safety Project (NTSP) emergency algorithm as reproduced by hospital versions (BSUH ITU algorithm), LITFL, APSF 2025 and OpenAnesthesia: red flags, 100% oxygen, ETCO2 trace, suction catheter patency, remove attachments and inner tube, deflate cuff, remove blocked/displaced tube early, replace; DOPE mnemonic; separate laryngectomy and paediatric algorithms. Marked: routine care intervals (expert). Calculator: trachem. */
registerPage({
id: "tracheostomy-care",
title: "Tracheostomy care and emergencies",
subtitle: "A blocked or displaced tracheostomy kills quickly. Follow the national tracheostomy emergency algorithm: 100% oxygen to face and stoma, check patency with a suction catheter, remove the inner tube, deflate the cuff, and remove and replace the tube early if still blocked.",
age: "Adults and children", specs: ["ent","emerg","picu"],
keywords: ["tracheostomy","blocked tracheostomy","displaced tracheostomy","trach emergency","laryngectomy","tracheostomy care","NTSP"],
related:["laryngotracheal-stenosis","vocal-fold-paralysis","laryngeal-cancer","arrest-adult","oxygen-therapy","hospital-acquired-pneumonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">If a suction catheter will not pass, <b>assume the tube is blocked</b>; remove attachments and inner tube, deflate the cuff, and remove and replace a blocked or displaced tube early, not as a last resort.${r(1,2)}</p>
<div class="glance">
<div><h4>O₂</h4><p>Face + stoma.</p></div>
<div><h4>ETCO₂</h4><p>Trace?</p></div>
<div><h4>Suction</h4><p>Passes?</p></div>
<div><h4>Inner tube</h4><p>Remove.</p></div>
<div><h4>Cuff</h4><p>Deflate.</p></div>
<div><h4>Laryngectomy</h4><p>Neck only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Long-term tracheostomy patients are mostly cared for at JDWNRH and regional hospitals; families taking patients home must be trained in suction, inner tube cleaning and emergency tube change, with a spare tube one size smaller ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Key point"], [["Tracheostomy (upper airway intact)", "Can be oxygenated from above (mouth/nose) if tube fails"],["Laryngectomy (neck breather)", "No connection to mouth — oxygenate via stoma only"],["Cuffed / uncuffed; with/without inner tube", "Know which"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Secretions crust and block narrow tubes; tubes displace into soft tissues (false passage) especially in obese necks and new tracheostomies (&lt; 7 days).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Adult, paediatric and laryngectomy algorithms differ; use the correct one.${r(2)} Bedhead signs showing airway type and tube details are recommended practice ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Red flags", html: `
<ul><li>Breathing difficulty, noisy breathing, desaturation.</li><li>Absent/altered ETCO₂ trace, suction catheter will not pass.</li><li>Air leak or voice when cuff should be up, surgical emphysema, bleeding.</li></ul>
` },

{ id: "ddx", title: "DOPE", html: `
${tbl(["Letter", "Problem"], [["D", "Displacement"],["O", "Obstruction (secretions, blood)"],["P", "Patient (pneumothorax, bronchospasm)"],["E", "Equipment (ventilator, circuit)"]])}
` },

{ id: "invest", title: "Routine care", html: `
<ul><li>Humidification; regular suction; clean or change inner tube at least 8-hourly ${LB.exp()}.</li><li>Stoma care and tie checks daily.</li><li>Bedside: spare tubes (same size and one smaller), tracheal dilator, suction, oxygen, bag.</li></ul>
` },

{ id: "staging", title: "Emergency tool", html: `
<p>Step through the algorithm: the tool gives the next action (NTSP-based).</p>
<div class="calc" data-calc="trachem"></div>
` },

{ id: "manage", title: "Management (emergency)", html: `
<ul><li>Call for airway help; 100% oxygen to face AND tracheostomy.${r(1)}</li><li>Remove speaking valve, HME, inner tube; try suction catheter.${r(1)}</li><li>Deflate cuff; reassess breathing.</li><li>Still not breathing well: remove the tracheostomy; oxygenate from above (or stoma in laryngectomy); re-insert a new tube or intubate orally.</li><li>No breathing: CPR.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Nebulised saline for thick secretions ${LB.exp()}; ${dr("salbutamol")} for bronchospasm.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: smaller tubes block easily; uncuffed tubes; paediatric algorithm.</li><li>Laryngectomy: cannot be intubated orally.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 3 tracheostomy, sudden desaturation, catheter won't pass", "Remove inner tube, deflate cuff; remove tube if no improvement; oral intubation"],["Laryngectomy patient blue", "Oxygen to stoma, suction stoma — not mouth"],["Home patient's family calls: tube came out", "Insert spare tube; if impossible, cover-and-oxygen, ambulance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blockage, displacement, bleeding (tracheo-innominate fistula), infection, stenosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review of need; decannulation plan.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tracheostomy emergency", [F.s("Call help; O₂ face + stoma; ETCO₂"), F.a, F.e("Remove valve/HME/inner tube; pass suction catheter"), F.a, F.d("Passes and breathing better?"), F.b([["Yes", F.e("Continue assessment (partial obstruction)")], ["No", F.e("Deflate cuff → remove tube → oxygenate → reinsert/intubate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ventilating through a displaced tube", "Surgical emphysema, hypoxia", "Check ETCO₂"],["Oxygen only to face in laryngectomy", "No oxygen reaches lungs", "Know airway type"],["Delaying tube removal", "Hypoxic arrest", "Remove early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DOPE stands for?", "Displacement, Obstruction, Patient, Equipment.")}
${qa("Intern/MO", "Suction catheter won't pass — assume?", "Blocked tube.")}
${qa("Specialist", "Laryngectomy oxygenation?", "Via the stoma only.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Tracheostomy Safety Project emergency algorithm (via hospital reproduction and LITFL summary). <a href="https://litfl.com/airway-tracheostomy-emergencies/" target="_blank" rel="noopener">litfl.com</a></li>
<li id="ref-2">APSF 2025. Keeping patients safe during emergency tracheostomy management (via search summary). <a href="https://www.apsf.org/article/keeping-patients-safe-during-emergency-tracheostomy-management/" target="_blank" rel="noopener">apsf.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NTSP algorithm", "<span class='warn'>Search summary</span>", "Steps"],["Routine care intervals", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "trachem"]], "qc")}
` }
]
});
