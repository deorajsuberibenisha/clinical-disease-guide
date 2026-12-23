/* Third stage of labour and retained placenta — NEW (batch N-268, 22 Dec 2026). Related: pph-preg, labour-preg, placenta-accreta-spectrum, intrapartum-emergencies, maternal-collapse, puerperal-preg, perineal-tears, anaemia-preg, major-haemorrhage, antenatal-care. Sources (search summaries): WHO recommendation on umbilical vein injection of oxytocin for retained placenta (2020) — supersedes 2012 recommendation (umbilical vein oxytocin not recommended); WHO 2012 PPH guideline (NBK131942/NBK148662) — questions on uterotonics for retained placenta; WHO-derived note that CCT is not recommended where skilled birth attendants are unavailable (risk of uterine inversion); NSW local protocol — escalate if placenta not delivered by 30 min of active third stage. Oxytocin dosing, extra oxytocin dose, ergometrine avoidance, antibiotic choice, MROP and accreta handling recalled from WHO 2012 and RCOG GTG 52 (2016), marked. Calculator: placentacalc. */
registerPage({
id: "retained-placenta",
title: "Third stage of labour and retained placenta",
subtitle: "Third stage: from birth of the baby to delivery of the placenta and membranes. Active management (WHO, recommended for all births): Uterotonic immediately after birth: oxytocin 10 IU IM or IV (first choice). Alternatives: heat-stable carbetocin, misoprostol 400–600 micrograms orally (where oxytocin is not available), ergometrine or syntometrine (avoid in hypertension or pre-eclampsia); Delayed cord clamping (1–3 minutes) for neonatal benefit; Controlled cord traction (CCT) only by skilled attendants (optional; small reduction in blood loss and manual removal); Uterine tone assessment after delivery of the placenta (sustained massage not recommended if oxytocin was given); Physiological (expectant) management: up to 1 hour is considered normal. Retained placenta: not delivered within 30 minutes of birth with active management (60 minutes with physiological management). Occurs in about 1–3% of vaginal births. Causes: an atonic uterus, a trapped placenta (closed cervix) or an adherent placenta (including the placenta accreta spectrum). Major cause of PPH and maternal death in low-resource settings. Management: Call for help; IV access (two large-bore cannulae); FBC and group and crossmatch; empty the bladder (catheter); breastfeeding or nipple stimulation; repeat CCT once the uterus is contracted; If not bleeding: a further dose of oxytocin 10 IU IM or IV may be given (WHO 2012); umbilical vein oxytocin injection is NOT recommended (WHO 2020); ergometrine is not recommended (it can trap the placenta by tetanic contraction); If bleeding: treat as PPH (oxytocin infusion, tranexamic acid 1 g IV, resuscitation) and do urgent manual removal; Manual removal of placenta (MROP) in theatre under regional or general anaesthesia (or with sedation and analgesia where theatre is not available), with a single dose of prophylactic antibiotic (WHO: ampicillin or a first-generation cephalosporin), followed by uterotonics and checking the placenta is complete; If no plane of cleavage: suspect placenta accreta. Do not forcibly remove; get senior help (possible hysterectomy or conservative management); Remote settings: refer urgently with IV access, oxytocin and fluids; anti-shock garment (NASG) if bleeding during transfer; Always examine the placenta and membranes for completeness. Retained fragments cause secondary PPH and endometritis.",
age: "Pregnant women (birth)", specs: ["obg","emerg"],
keywords: ["third stage of labour","active management third stage","oxytocin 10 IU IM after birth","controlled cord traction","delayed cord clamping","retained placenta 30 minutes","manual removal of placenta","antibiotic manual removal placenta","umbilical vein oxytocin not recommended","ergometrine retained placenta","placenta accreta no cleavage plane","incomplete placenta secondary PPH"],
related: ["pph-preg","labour-preg","placenta-accreta-spectrum","intrapartum-emergencies","maternal-collapse","puerperal-preg","perineal-tears","anaemia-preg","major-haemorrhage","antenatal-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Give oxytocin 10 IU IM/IV at every birth, delay cord clamping, and use controlled cord traction if skilled; placenta retained &gt; 30 min (active) or &gt; 60 min (physiological) → call help, IV access, crossmatch, empty bladder, repeat oxytocin if not bleeding (no umbilical-vein oxytocin, no ergometrine); if bleeding treat as PPH; manual removal in theatre with single-dose antibiotic; no cleavage plane = suspect accreta.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Every birth</h4><p>Oxytocin 10 IU.</p></div>
<div><h4>Retained</h4><p>&gt; 30 min.</p></div>
<div><h4>Bladder</h4><p>Empty.</p></div>
<div><h4>Avoid</h4><p>Ergometrine.</p></div>
<div><h4>MROP</h4><p>+ antibiotic.</p></div>
<div><h4>No plane</h4><p>Accreta.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Most Bhutanese births are in facilities; oxytocin and misoprostol are available at BHUs and hospitals — for retained placenta at a BHU, start IV fluids, give oxytocin, catheterise and refer early to a hospital with theatre, keeping the woman warm and monitored during transfer on mountain roads ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A leading preventable cause of PPH ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of retroplacental myometrial contraction, cervical closure, or abnormal placental invasion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CCT optional; time thresholds 30 vs 60 min.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Placenta not delivered; ± bleeding, uterine atony, pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Uterine inversion (shock, no fundus palpable), accreta, trapped placenta.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hb, group and crossmatch; ultrasound if uncertain.</li></ul>
` },

{ id: "staging", title: "Third stage tool", html: `
<p>Enter time since birth and bleeding: the tool advises next steps.</p>
<div class="calc" data-calc="placentacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Escalate, uterotonic, manual removal, antibiotics.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("oxytocin")}; ${dr("misoprostol")}; ${dr("carboprost")} (PPH); ${dr("tranexamic_acid")}; ${dr("ampicillin")}/${dr("cefazolin")} (single dose before MROP).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Previous caesarean + placenta praevia: high accreta risk — plan delivery in a centre.</li><li>Preterm births: retained placenta more common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["45 min, no bleeding, BHU", "IV, oxytocin, catheter, refer"],["Retained + brisk bleeding", "PPH protocol + urgent MROP"],["No cleavage plane at MROP", "Stop, senior help — accreta"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PPH, infection, uterine inversion, perforation, hysterectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Hb check; endometritis signs; iron.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Placenta not delivered", [F.s("> 30 min (active)?"), F.a, F.d("Bleeding?"), F.b([["Yes", F.e("PPH protocol + urgent MROP")], ["No", F.e("Oxytocin, empty bladder, CCT → MROP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ergometrine for retained placenta", "Traps placenta", "Avoid"],["Pulling cord on relaxed uterus", "Inversion", "CCT with counter-traction"],["No antibiotic for MROP", "Endometritis", "Single dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First-choice uterotonic?", "Oxytocin 10 IU IM/IV.")}
${qa("Intern/MO", "Retained placenta definition (active)?", "&gt; 30 minutes.")}
${qa("Specialist", "Umbilical vein oxytocin?", "Not recommended (WHO 2020).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO recommendation on umbilical vein injection of oxytocin for retained placenta (2020) (via search summary). <a href="https://www.who.int/publications/i/item/9789240013940" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO recommendations for the prevention and treatment of PPH (2012) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK131942/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">SESLHD. Retained placenta local guideline (via search summary). <a href="https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/retainedplacenta19.pdf" target="_blank" rel="noopener">SESLHD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Umbilical vein oxytocin, CCT, 30-min escalation", "<span class='warn'>Search summary</span>", "WHO 2020/2012, NSW"],["Doses, antibiotic, MROP, accreta", "<span class='warn'>Recalled</span>", "Check WHO/RCOG"],["Calculator", "<span class='pass'>Tested</span>", "placentacalc"]], "qc")}
` }
]
});
