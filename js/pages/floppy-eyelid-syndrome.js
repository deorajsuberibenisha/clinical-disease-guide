/* Floppy eyelid syndrome — NEW (batch N-396, 22 Dec 2026). Related: osa-adult, obesity-adult, keratoconus, eyelid-malposition, eyelid-disorders, blepharitis, dry-eye, ptosis, obesity-hypoventilation-syndrome, glaucoma. Sources (search summaries): EyeWiki Floppy eyelid syndrome; AAO EyeNet "Floppy eyelid syndrome: associations and etiology" (virtually all FES have OSA; causality debate); StatPearls NBK592408 (definition, lubricants, taping/shield, wedge resection, lateral tarsal strip, CPAP); case-control study (OR 12.5 OSA, 19.3 keratoconus); AAO editors' choice keratoconus lid laxity. Typical patient, symptoms, signs and other associations recalled, marked. Calculator: fescalc. */
registerPage({
id: "floppy-eyelid-syndrome",
title: "Floppy eyelid syndrome",
subtitle: "EyeWiki, AAO EyeNet, StatPearls NBK592408 and case-control studies (via search summary): upper eyelid laxity from a lax, rubbery tarsal plate — easily everted upper lid with chronic reactive papillary conjunctivitis; probably the commonest eye disorder linked to obstructive sleep apnoea (OSA) — virtually all FES patients have OSA but few OSA patients have FES; associated with OSA (OR 12.5) and keratoconus (OR 19.3); obesity, male sex and age are shared risk factors so causality uncertain; also occurs without obesity or sleep disorder; initial treatment — lubricating drops and ointment, protect the lid during sleep with taping or a shield; surgery — full-thickness pentagonal tarsal wedge resection or lateral tarsal strip tightening; CPAP and weight loss improve OSA and conjunctival inflammation. Recalled: typical patient obese middle-aged man; symptoms worse on waking on the side he sleeps on — red, irritated, mucous discharge, lid eversion during sleep; signs — lid lifts and everts with minimal upward pull, lash ptosis, superior papillae, punctate keratopathy; associations — glaucoma (normal-tension), NAION, papilloedema/IIH, diabetes, hypertension; refer for sleep study.",
age: "Adults (mostly obese middle-aged men)", specs: ["eye","resp"],
keywords: ["floppy eyelid syndrome","floppy eyelid","lax upper eyelid","eyelid eversion sleep","red eye on waking obese","sleep apnoea eye","papillary conjunctivitis upper lid","rubbery tarsus","fes eye"],
related: ["osa-adult","obesity-adult","keratoconus","eyelid-malposition","eyelid-disorders","blepharitis","dry-eye","ptosis","obesity-hypoventilation-syndrome","glaucoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An overweight adult (often a man who snores) with a chronically red, irritated eye with stringy mucus, worse on waking on the side he sleeps on, whose upper lid flips inside out with a gentle pull, has floppy eyelid syndrome; protect the eye at night (shield or tape, lubricant ointment), and — most importantly — send for a sleep study, because nearly all have obstructive sleep apnoea, whose treatment (CPAP, weight loss) also helps the eye; lid-tightening surgery is for persistent cases.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Obese, snorer.</p></div>
<div><h4>Sign</h4><p>Lid flips easily.</p></div>
<div><h4>Eye</h4><p>Red, mucus, morning.</p></div>
<div><h4>Link</h4><p>Sleep apnoea.</p></div>
<div><h4>Night</h4><p>Shield, ointment.</p></div>
<div><h4>Surgery</h4><p>Lid tightening.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rising obesity makes sleep apnoea more common; patients with a floppy eyelid should be asked about snoring and daytime sleepiness and referred to the physicians at JDWNRH for sleep assessment; eye shields and lubricants are cheap first steps at district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised; common among people with severe OSA (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced elastin and increased enzyme activity (MMPs) make the tarsal plate lax; during sleep the lid everts against the pillow, exposing and rubbing the conjunctiva; repeated hypoxia from OSA may contribute.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether OSA causes FES or both share risk factors (obesity, male sex, age) is uncertain; FES also occurs in slim people without sleep disorders.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chronic redness, irritation, mucous discharge, worse in the morning and on the side slept on.</li><li>Upper lid everts with minimal pull; rubbery tarsus; lash ptosis; upper lid papillae.</li><li>Punctate corneal staining; association with keratoconus.</li><li>Snoring, witnessed apnoeas, daytime sleepiness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Allergic/vernal conjunctivitis", "Itch, atopy, normal lid tone"],["Giant papillary conjunctivitis", "Contact lens or prosthesis wear"],["Blepharitis", "Lid margin crusting, normal laxity"],["Chronic bacterial conjunctivitis", "Purulent discharge, cultures"],["Superior limbic keratoconjunctivitis", "Thyroid disease, superior bulbar redness"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lid laxity test (upward pull), slit lamp with fluorescein, corneal topography if keratoconus suspected.</li><li>Sleep questionnaire (STOP-BANG) and sleep study.</li><li>Check pressure and optic discs (glaucoma, NAION associations).</li></ul>
` },

{ id: "staging", title: "Floppy eyelid tool", html: `
<p>Enter BMI and findings: the tool suggests sleep referral and eye steps.</p>
<div class="calc" data-calc="fescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Night protection: eye shield or taping, lubricant ointment at bedtime; avoid sleeping face-down on the affected side.${r(1,2)}</li><li>Treat OSA: CPAP, weight loss — improves the eye too.</li><li>Lubricant drops by day; treat associated blepharitis.</li><li>Surgery if persistent: full-thickness wedge resection or lateral tarsal strip.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short courses of mild topical steroid for papillary inflammation only under eye specialist supervision.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Keratoconus patients: check lid laxity and sleep habits (eye rubbing).</li><li>Before anaesthesia: undiagnosed OSA risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Conjunctivitis' not responding to many drops", "Evert lid — FES?"],["Patient refuses CPAP", "Shield, ointment, weight loss, consider surgery"],["Recurrence after lid surgery", "Treat OSA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic keratopathy, corneal ulcer, keratoconus progression; consequences of untreated OSA (hypertension, arrhythmia, road accidents).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after 4–6 weeks of night protection and OSA treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic red eye, worse on waking", [F.s("Evert upper lid"), F.a, F.d("Lid everts easily?"), F.b([["Yes", F.e("FES: shield, ointment, sleep study")], ["No", F.e("Other conjunctivitis causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not everting the lid", "Missed diagnosis", "Lid laxity test"],["Not asking about snoring", "Missed OSA", "Sleep history"],["Endless antibiotic drops", "Toxicity, no benefit", "Treat mechanism"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Systemic condition linked to FES?", "Obstructive sleep apnoea.")}
${qa("Intern/MO", "Key bedside sign?", "Upper lid everts with minimal upward pull.")}
${qa("Specialist", "Surgical options?", "Full-thickness wedge resection or lateral tarsal strip.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Floppy eyelid syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK592408/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">AAO EyeNet. Floppy eyelid syndrome: associations and etiology (via search summary). <a href="https://aao.org/eyenet/article/floppy-eyelid-syndrome-associations-and-etiology" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, OSA/keratoconus link, treatment", "<span class='warn'>Search summary</span>", "StatPearls/AAO"],["Typical patient, signs, associations", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fescalc"]], "qc")}
` }
]
});
