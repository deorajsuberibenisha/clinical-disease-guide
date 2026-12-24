/* Genitourinary trauma — NEW (batch N-149, 22 Dec 2026, session fac334e4). Sources (search summaries): AUA Urotrauma guideline (CT with IV contrast in stable blunt trauma with gross haematuria, or microscopic haematuria with SBP < 90; non-invasive management for stable renal injury; retrograde cystography with gross haematuria and concerning mechanism or pelvic ring fracture); Tintinalli summary SESLHD (blood at meatus suggests urethral injury; catheterisation can convert partial to complete; PR for high-riding prostate; bladder rupture more likely with pelvic fracture); UTHealth guideline (70–97% of blunt bladder ruptures have pelvic fracture; blood at meatus in 37–93% of urethral injuries; microhaematuria alone not an indication for imaging); LITFL (intraperitoneal rupture needs laparotomy; renal pedicle injury exception to delayed repair; traditional RUG before catheter may be overly cautious); Wikipedia GU injury (lower ribs → kidney; pelvic fracture → bladder/urethra); JTS CPG 2024 (difficulty with catheter → RUG). Bhutan STG: no section. Marked: suprapubic technique (expert). */
registerPage({
id: "genitourinary-trauma",
title: "Kidney, Bladder and Urethral Injuries",
subtitle: "Blood in the urine after trauma means a urinary tract injury until proven otherwise. Lower rib fractures point to the kidney, pelvic fractures to the bladder and urethra. Never push a catheter when there is blood at the urethral meatus.",
age: "Adults and children", specs: ["uro","surg","emerg"],
keywords: ["genitourinary trauma","renal trauma","kidney injury trauma","bladder rupture","urethral injury","blood at meatus","retrograde urethrogram","cystogram","straddle injury","pelvic fracture urethra","testicular trauma"],
related: ["abdominal-trauma","trauma-adult","urethral-stricture","testicular-torsion","haematuria-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lower rib or flank injury → kidney; pelvic fracture or straddle injury → bladder and urethra.${r(1)} <b>Blood at the meatus, high-riding prostate, perineal butterfly bruise or inability to void → no urethral catheter</b>; retrograde urethrogram or suprapubic catheter.${r(2,3)} Stable renal injuries are managed without surgery.${r(4)}</p>
<div class="glance">
<div><h4>Kidney</h4><p>CT if gross haematuria or shock.</p></div>
<div><h4>Bladder</h4><p>Cystogram with pelvic fracture.</p></div>
<div><h4>Urethra</h4><p>Blood at meatus — no catheter.</p></div>
<div><h4>Intraperitoneal</h4><p>Laparotomy repair.</p></div>
<div><h4>Extraperitoneal</h4><p>Catheter drainage.</p></div>
<div><h4>Testis</h4><p>Ultrasound; explore rupture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Urology and CT are at JDWNRH and regional referral hospitals; at district level, when blood is at the meatus and the bladder is full, a suprapubic catheter by a trained doctor is safer than repeated urethral attempts ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Injuries", html: `
${tbl(["Site", "Clue", "Usual care"], [["Kidney", "Flank bruise, lower rib fracture, haematuria", "Non-operative if stable; embolisation/surgery if bleeding"],["Ureter", "Often iatrogenic, missed", "Stent/repair"],["Bladder", "Pelvic fracture + gross haematuria", "Intraperitoneal → repair; extraperitoneal → catheter"],["Urethra", "Blood at meatus, straddle, pelvic fracture", "Suprapubic catheter, delayed repair"],["Genitalia", "Scrotal haematoma, penile fracture", "Ultrasound, surgery"]])}
<p>${r(1,2,5)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Deceleration tears the renal pedicle; a full bladder bursts at the dome (intraperitoneal); pelvic fractures shear the posterior urethra; falls astride a beam crush the bulbar urethra.${r(2,5)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["One gentle catheter attempt with blood at meatus", "LITFL: RUG-first may be overly cautious; Tintinalli/JTS: RUG first", "RUG or suprapubic first unless experienced urologist " + LB.exp()],["Microscopic haematuria imaging", "Only with shock or concerning mechanism (AUA)", "AUA"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Haematuria (gross or microscopic), flank pain, bruising.${r(4)}</li><li>Blood at meatus, perineal/scrotal haematoma, high-riding prostate, cannot pass urine.${r(2,3)}</li><li>Suprapubic pain, inability to void with pelvic fracture.</li></ul>
` },

{ id: "ddx", title: "Look also for", html: `
${tbl(["Finding", "Think of"], [["Haematuria + shock", "Renal pedicle, other bleeding"],["Peritonitis + urinary ascites", "Intraperitoneal bladder rupture"],["Swollen painful testis after kick", "Rupture vs torsion — ultrasound"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["Urine dipstick", "All trauma"],["CT with IV contrast + delayed phase", "Stable with gross haematuria or microscopic + SBP < 90"],["Retrograde cystogram", "Gross haematuria + pelvic fracture"],["Retrograde urethrogram", "Suspected urethral injury"],["Scrotal ultrasound", "Testicular trauma"]])}
` },

{ id: "staging", title: "GU trauma tool", html: `
<p>Tick the findings: the tool advises catheter safety, imaging and likely management.</p>
<div class="calc" data-calc="gutrauma"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>Trauma primary survey first; bleeding control.</li><li>Kidney: stable → bed rest, observation, serial Hb; unstable → embolisation or surgery.${r(4)}</li><li>Bladder: intraperitoneal → laparotomy repair; extraperitoneal → urethral catheter 10–14 days ${LB.exp()}.${r(5)}</li><li>Urethra: suprapubic catheter; delayed repair by urology.${r(2,5)}</li><li>Testis: ultrasound; explore if rupture or doubt (torsion).</li><li>Antibiotics for open/contaminated injuries; tetanus.</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("morphine"), "Analgesia"],[dr("ceftriaxone"), "Open injuries " + LB.exp()],[dr("tranexamic_acid"), "Major trauma within 3 h"],[dr("td_vaccine"), "Tetanus"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: kidneys more exposed (less fat, lower ribs); straddle injuries common ${LB.exp()}. Women: urethral injury rare and easy to miss; examine the vagina.${r(2)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Fall astride a log, blood at meatus, full bladder", "No urethral catheter; suprapubic catheter; urology"],["Crash, pelvic fracture, gross haematuria", "CT + cystogram"],["Stable, microscopic haematuria, no shock", "No renal imaging needed unless mechanism concerning (AUA)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Urinoma, abscess, renal hypertension, loss of kidney function, urethral stricture, erectile dysfunction.${r(6)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urethral injuries: stricture surveillance; renal: BP check ${LB.exp()} (see urethral-stricture).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Haematuria after trauma", [F.s("Blood at meatus?"), F.a, F.b([["Yes", F.e("No catheter → RUG / suprapubic")], ["No", F.e("Catheter; CT ± cystogram by findings")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forcing a catheter", "Complete urethral disruption", "Look at the meatus first"],["CT without delayed phase", "Missed collecting-system leak", "Delayed images"],["Missing intraperitoneal bladder rupture", "Urinary peritonitis", "Cystogram with pelvic fracture"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign forbidding urethral catheter?", "Blood at the urethral meatus.")}
${qa("Intern/MO", "Bladder rupture with pelvic fracture — test?", "Retrograde cystography.")}
${qa("Specialist", "Stable renal laceration — management?", "Non-operative.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wikipedia: Genitourinary tract injury (citing ATLS) — summary.</li>
<li id="ref-2">Tintinalli summary (SESLHD): Genitourinary trauma — summary.</li>
<li id="ref-3">UTHealth Houston: Evaluation of genitourinary trauma — summary.</li>
<li id="ref-4">AUA Urotrauma guideline (auanet.org) — summary.</li>
<li id="ref-5">LITFL Trauma tribulation: genitourinary injuries; JTS CPG ID42 2024 — summaries.</li>
<li id="ref-6">AMBOSS: Genitourinary trauma — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "AUA, trauma texts"],["Bhutan STG", "<span class='warn'>No section</span>", "—"],["Catheter duration", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gutrauma"]], "qc")}
` }
]
});
