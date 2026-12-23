/* Pelvic ring fractures and pelvic haemorrhage — NEW (batch N-211, 22 Dec 2026). Related: trauma-adult, major-haemorrhage, shock-adult, genitourinary-trauma, abdominal-trauma, osteoporosis-adult, hipfx-adult, vte-prophylaxis, fracture-adult, fat-embolism-syndrome. Sources (search summaries): Pelvic binder and haemorrhage control reviews (PMC8892196; PMC7793992; Korean PPP experience PMC4712461; Eur J Trauma Emerg Surg s00068-023-02389-4 and s00068-020-01510-1; PMC7808063; PMC4369045; PMC3577592; DTIC report): binder compresses pelvis to reduce bleeding, quick prehospital application, not to be left indefinitely, may displace LC fractures; European practice favours preperitoneal pelvic packing, American angioembolisation; AE often delayed &gt; 3 h; AE vs PPP sequence debated; triage between angiography and OR packing/stabilisation. Young–Burgess classes, WSES 2017 principles, urethral injury, open fracture, VTE, older adult rami fractures recalled, marked. Calculator: pelviccalc. */
registerPage({
id: "pelvic-fractures",
title: "Pelvic ring fractures and pelvic haemorrhage",
subtitle: "Pelvic fractures range from low-energy pubic rami fractures in older people with osteoporosis (common, usually managed by mobilising with analgesia) to high-energy pelvic ring disruption from road crashes, falls from height and crush injuries. Ring disruption can cause massive retroperitoneal haemorrhage (mostly venous plexus and bone, about 10–15% arterial) and associated injuries to the bladder, urethra, rectum, vagina and lumbosacral nerves. Young–Burgess classification: lateral compression (LC, commonest), anteroposterior compression (\"open book\"), vertical shear and combined. Trauma care (ATLS/WSES): suspect pelvic injury in any high-energy trauma with shock, and apply a pelvic binder centred over the greater trochanters early, ideally prehospital. Do not \"spring\" the pelvis. Use a pelvic X-ray or eFAST in the resuscitation room and CT when stable. For haemodynamic instability, give a major haemorrhage protocol and tranexamic acid, then haemorrhage control by angioembolisation (arterial bleeding) or preperitoneal pelvic packing with external fixation; local resources determine the sequence. Look for urethral injury (meatal blood, high-riding prostate) before catheterising, and perform a rectal/vaginal examination for open fractures. Definitive fixation follows once the patient is physiologically stable. VTE risk is high, so start prophylaxis once bleeding is controlled. Older people with pubic rami fractures need analgesia, early mobilisation, falls and osteoporosis assessment, and screening for sacral insufficiency fractures.",
age: "Adults (all ages)", specs: ["ortho","emerg","surg"],
keywords: ["pelvic fracture","pelvic ring injury","pelvic binder","open book pelvis","lateral compression fracture","vertical shear","pubic rami fracture","pelvic haemorrhage","angioembolisation","preperitoneal packing","urethral injury pelvic fracture","sacral insufficiency fracture"],
related: ["trauma-adult","major-haemorrhage","shock-adult","osteoporosis-adult","hipfx-adult","fracture-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Binder early in high-energy trauma with shock; may displace LC fractures; angioembolisation vs preperitoneal packing — sequence debated and resource-dependent;${r(1,2)} AE often delayed &gt; 3 h.${r(1)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>High energy + shock.</p></div>
<div><h4>First</h4><p>Binder at trochanters.</p></div>
<div><h4>Don't</h4><p>Spring pelvis.</p></div>
<div><h4>Bleeding</h4><p>MHP + TXA.</p></div>
<div><h4>Control</h4><p>AE or packing.</p></div>
<div><h4>Check</h4><p>Urethra, rectum.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Road crashes on mountain highways and falls cause most high-energy pelvic injuries; improvise a binder with a folded sheet tied at the trochanters, give TXA and blood, and transfer to JDWNRH early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Unstable pelvic fractures with shock carry high mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ring disruption increases pelvic volume; venous plexus and fracture surfaces bleed; arterial (internal iliac branches) in a minority.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Angioembolisation first vs packing first.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pelvic/groin pain, leg length discrepancy, perineal bruising, meatal blood, shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hip fracture/dislocation, acetabular fracture, intra-abdominal bleeding.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pelvic X-ray, eFAST; CT with contrast when stable.</li><li>Retrograde urethrogram if urethral injury suspected.</li></ul>
` },

{ id: "staging", title: "Pelvic tool", html: `
<p>Enter findings: the tool suggests priorities.</p>
<div class="calc" data-calc="pelviccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ABCDE, binder, MHP, TXA within 3 h.${r(1)}</li><li>Unstable despite resuscitation: angioembolisation or preperitoneal packing + external fixation.${r(1,2)}</li><li>Definitive fixation when stable.</li><li>Low-energy rami fractures: analgesia, mobilise, osteoporosis care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("tranexamic_acid")}; ${dr("morphine")}; ${dr("paracetamol")}; ${dr("enoxaparin")} (when bleeding controlled); ${dr("alendronate")} (fragility).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: sacral insufficiency fractures missed on X-ray — CT/MRI.</li><li>Pregnancy: fetal injury, placental abruption.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shock, open book on X-ray, no IR", "Binder, packing + ex-fix, transfer"],["Meatal blood", "No urethral catheter; urology"],["Elderly fall, pubic rami fracture", "Analgesia, mobilise, falls review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death from haemorrhage, urethral stricture, impotence, nerve injury, VTE, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Orthopaedic and rehab; osteoporosis treatment for fragility fractures.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("High-energy trauma + shock", [F.s("Binder, MHP, TXA, eFAST/X-ray"), F.a, F.d("Responds?"), F.b([["Yes", F.e("CT, definitive plan")], ["No", F.e("AE or packing + ex-fix")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Binder over iliac crests", "Ineffective", "Centre on trochanters"],["Springing the pelvis", "Dislodges clot", "Don't"],["Catheter with meatal blood", "Urethral damage", "Urology first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest pelvic ring pattern?", "Lateral compression.")}
${qa("Intern/MO", "Binder position?", "Over the greater trochanters.")}
${qa("Specialist", "Options for unstable bleeding?", "Angioembolisation or preperitoneal packing + ex-fix.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pelvic fracture haemorrhage review (PMC8892196) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8892196" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Angioembolisation vs preperitoneal packing (Eur J Trauma Emerg Surg 2023) (via search summary). <a href="https://link.springer.com/10.1007/s00068-023-02389-4" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Binder role/caution, AE vs PPP debate, AE delays", "<span class='warn'>Search summary</span>", "Reviews"],["Classification, urethral injury, older adults", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pelviccalc"]], "qc")}
` }
]
});
