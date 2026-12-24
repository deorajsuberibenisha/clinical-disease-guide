/* Penile fracture — NEW (batch N-329, 22 Dec 2026). Related: genitourinary-trauma, urethral-stricture, ed-adult, peyronie-disease, scrotal-swelling-approach, trauma-adult, acute-urinary-retention, haematuria-adult, penile-cancer, urethral-diverticulum. Sources (search summaries): StatPearls Penile Fracture (NBK551618 — clinical features; US/MRI for equivocal; urethral injury 10–20%; RUG; prompt repair within days; delays up to 7 days not shown harmful in some data); systematic review (repair within 24 h favoured; > 8.23 h delay worse erectile function); VUMC Global Surgical Atlas (single-layer absorbable watertight; subcoronal incision); PMC1472832, PMC3104433, PMC6565403, PubMed 31869082 (complications of conservative management; regional urethral injury variation 0–38%). Analgesia and catheter caution recalled, marked. Calculator: penfraccalc. */
registerPage({
id: "penile-fracture",
title: "Penile fracture",
subtitle: "A rupture of the tunica albuginea of the erect penis, usually during intercourse or manipulation (via search summary). Features (via search summary): a \"pop\", rapid loss of erection, pain, swelling (\"aubergine\" deformity) and deviation; the diagnosis is clinical. Urethral injury (via search summary): Occurs in 10–20% (regional range 0–38%); Suspect with blood at the meatus, haematuria, voiding difficulty or bilateral corporal tears; assess with retrograde urethrogram; Treatment (via search summary): Prompt surgical exploration and watertight repair with absorbable sutures; within 24 hours is favoured; Imaging (US/MRI) only for equivocal cases; Conservative or delayed care risks curvature, abscess, missed urethral injury and erectile dysfunction; Recalled: analgesia; urethral catheter only after urethral injury is excluded, or suprapubic catheter.",
age: "Adult men (30s–40s)", specs: ["uro","emerg","surg"],
keywords: ["penile fracture","tunica albuginea rupture","pop sound loss of erection","aubergine deformity penis","urethral injury blood at meatus","retrograde urethrogram","immediate surgical repair","erectile dysfunction after trauma","penile haematoma","curvature after injury","urological emergency","suprapubic catheter"],
related: ["genitourinary-trauma","urethral-stricture","ed-adult","peyronie-disease","scrotal-swelling-approach","trauma-adult","acute-urinary-retention","haematuria-adult","penile-cancer","urethral-diverticulum"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A "pop" with sudden loss of erection, pain, swelling and bending of the penis during sex is a penile fracture — a urological emergency: assess for urethral injury (blood at meatus, haematuria, voiding difficulty → retrograde urethrogram, avoid blind catheterisation), and arrange prompt surgical repair, ideally within 24 hours, to protect erectile function.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Story</h4><p>Pop, detumescence.</p></div>
<div><h4>Sign</h4><p>Aubergine penis.</p></div>
<div><h4>Check</h4><p>Urethra.</p></div>
<div><h4>Test</h4><p>RUG if suspicious.</p></div>
<div><h4>Treat</h4><p>Surgery &lt; 24 h.</p></div>
<div><h4>Avoid</h4><p>Blind catheter.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, urology is at JDWNRH and regional referral hospitals; refer urgently — embarrassment often delays presentation, so reassure and maintain privacy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon but likely under-reported ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Thin, tense tunica in erection ruptures with bending force.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Acceptable delay to surgery.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, swelling, bruising, deviation, rolling sign (palpable defect).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Dorsal vein rupture, suspensory ligament injury, non-specific dartos bleeding.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; urinalysis; RUG if urethral signs; US/MRI if equivocal.</li></ul>
` },

{ id: "staging", title: "Penile fracture tool", html: `
<p>Enter details: the tool suggests next steps.</p>
<div class="calc" data-calc="penfraccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early surgical repair.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Analgesia; perioperative antibiotics per protocol.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral tear: high urethral injury risk.</li><li>Late presenter: still repair.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blood at meatus, cannot void", "RUG; suprapubic catheter; repair"],["Swelling without pop or detumescence", "Consider dorsal vein injury; US"],["Presented after 3 days", "Repair anyway"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Erectile dysfunction, curvature, plaques, stricture, fistula.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urology review 6 weeks; abstain from sex ~6 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pop + detumescence + swelling", [F.s("Analgesia; urethral assessment"), F.a, F.d("Urethral signs?"), F.b([["Yes", F.e("RUG; repair urethra + tunica")], ["No", F.e("Surgical repair < 24 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Conservative care", "ED, curvature", "Surgery"],["Blind catheter", "Worsens urethral tear", "RUG first"],["Delay from embarrassment", "Worse outcome", "Privacy, reassurance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sound?", "Pop.")}
${qa("Intern/MO", "Urethral injury rate?", "10–20%.")}
${qa("Specialist", "Ideal repair timing?", "Within 24 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls penile fracture (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK551618/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Global Surgical Atlas penile fracture (via search summary). <a href="https://www.vumc.org/global-surgical-atlas/sites/default/files/public_files/PDF/Penile-Fracture.pdf" target="_blank" rel="noopener">VUMC</a></li>
<li id="ref-3">Penile fracture review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3104433/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, urethral, timing", "<span class='warn'>Search summary</span>", "StatPearls/review"],["Catheter caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "penfraccalc"]], "qc")}
` }
]
});
