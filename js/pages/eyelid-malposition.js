/* Eyelid malposition (entropion and ectropion) — NEW (batch N-291, 22 Dec 2026). Related: eyelid-disorders, ptosis, trachoma, watery-eye-adult, bells-palsy-adult, blepharitis, dry-eye, keratitis, redeye-adult, thyroid-eye-disease. Sources: no search run this batch — recalled from AAO Basic and Clinical Science Course (Oculofacial plastic surgery), RCOphth patient/clinical information, WHO trachoma trichiasis surgery manual (SAFE), Moorfields Manual of Ophthalmology, marked. Calculator: lidmalcalc. */
registerPage({
id: "eyelid-malposition",
title: "Eyelid malposition (entropion and ectropion)",
subtitle: "Abnormal eyelid position, usually of the lower lid (recalled; AAO, RCOphth guidance). Entropion (lid margin turns inward; lashes rub the cornea): Involutional (age-related laxity): most common; Cicatricial: trachoma, which mainly affects the upper lid; chemical burns; Stevens–Johnson syndrome; ocular cicatricial pemphigoid; Spastic; Congenital; Ectropion (lid margin turns outward): Involutional (most common); Paralytic: facial (VII) nerve palsy, Bell's palsy; Cicatricial: skin scarring, burns, actinic damage, tumours; Mechanical: lid masses; Ectropion causes epiphora (punctal eversion), exposure keratopathy, redness and chronic irritation. Assessment: lid laxity (snap-back and distraction tests), corneal staining (fluorescein), Bell's phenomenon, facial nerve function, scarring, and the lid margin to look for a tumour (BCC). Management: Temporising: lubricants, taping the lid (entropion: tape the lower lid down and out; ectropion: tape up and out), bandage contact lens for entropion; Botox for spastic entropion; Definitive: surgery. Lateral tarsal strip, everting (Quickert) sutures or Wies procedure for entropion; medial spindle for punctal ectropion; skin grafts for cicatricial ectropion; Facial palsy: protect the cornea (lubricants, taping at night); consider a gold weight or tarsorrhaphy; Trachomatous trichiasis: WHO SAFE strategy, with surgery (BLTR/PLTR) or epilation; Urgent referral: corneal ulcer, exposure keratopathy with poor Bell's phenomenon.",
age: "Older adults (any age)", specs: ["eye"],
keywords: ["eyelid malposition","entropion involutional","ectropion involutional","cicatricial entropion trachoma","paralytic ectropion facial palsy","trichiasis lashes rubbing cornea","exposure keratopathy","epiphora punctal eversion","lateral tarsal strip","everting sutures Quickert","lid taping lubricants","snap-back test lid laxity"],
related: ["eyelid-disorders","ptosis","trachoma","watery-eye-adult","bells-palsy-adult","blepharitis","dry-eye","keratitis","redeye-adult","thyroid-eye-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An inturned lid (entropion) scratches the cornea; an outturned lid (ectropion) causes watering and exposure — protect the cornea with lubricants and taping, check for trachoma scarring, facial palsy or a lid tumour, and refer for surgery (lateral tarsal strip, everting sutures) — urgently if the cornea is ulcerated or exposed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Entropion</h4><p>Lashes rub.</p></div>
<div><h4>Ectropion</h4><p>Watering.</p></div>
<div><h4>Cause</h4><p>Age, scars, VII.</p></div>
<div><h4>Protect</h4><p>Lubricants, tape.</p></div>
<div><h4>Fix</h4><p>Surgery.</p></div>
<div><h4>Urgent</h4><p>Corneal ulcer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older Bhutanese adults may have cicatricial entropion from past trachoma — refer for trichiasis surgery through the national eye programme, and provide lubricants while waiting ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, correctable cause of irritation and visual loss ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Horizontal laxity, retractor dehiscence, scarring or orbicularis weakness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of surgical technique.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Gritty, red, watering eye; visible malposition.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Trichiasis without entropion, distichiasis, dry eye, blepharitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; fluorescein; biopsy if lid lesion.</li></ul>
` },

{ id: "staging", title: "Eyelid malposition tool", html: `
<p>Tick features: the tool suggests type and urgency.</p>
<div class="calc" data-calc="lidmalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protect cornea, surgery.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lubricants; ${dr("chloramphenicol_eye")} for epithelial defects.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Facial palsy: corneal protection priority.</li><li>Trachoma areas: SAFE.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bell's palsy, poor eye closure", "Lubricants, night taping, refer if keratopathy"],["Lashes touching cornea, scarred lid", "Trichiasis surgery"],["Lid notch with ectropion", "Biopsy — tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Corneal ulcer, scarring, blindness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Post-surgery review; corneal checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lid malposition", [F.s("Type + cornea"), F.a, F.d("Corneal ulcer/exposure?"), F.b([["Yes", F.e("Urgent ophthalmology")], ["No", F.e("Lubricants, taping, routine surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Epilation only", "Recurrence", "Surgery"],["Missing lid tumour", "Delay", "Examine margin"],["No corneal stain", "Missed ulcer", "Fluorescein"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type?", "Involutional.")}
${qa("Intern/MO", "Paralytic ectropion cause?", "Facial nerve palsy.")}
${qa("Specialist", "Laxity operation?", "Lateral tarsal strip.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO. BCSC Oculofacial plastic surgery (recalled, not searched). <a href="https://www.aao.org/" target="_blank" rel="noopener">AAO</a></li>
<li id="ref-2">Royal College of Ophthalmologists (recalled). <a href="https://www.rcophth.ac.uk/" target="_blank" rel="noopener">RCOphth</a></li>
<li id="ref-3">WHO. Trichiasis surgery manual (recalled). <a href="https://www.who.int/" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "lidmalcalc"]], "qc")}
` }
]
});
