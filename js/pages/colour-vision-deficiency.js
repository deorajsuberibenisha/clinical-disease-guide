/* Colour vision deficiency (colour blindness) — NEW (batch N-120, 16 Dec 2026).
   Related: refractive-error, squint-amblyopia, optic-neuritis, tb-adult, glaucoma, cataract.
   Sources read: NHS Colour vision deficiency (reviewed Mar 2023): difficulty telling colours apart; inherited or acquired at any age; child
   signs (wrong colours in drawing, difficulty sorting colours, lack of interest in colouring); tests — Ishihara plates, colour arrangement tests;
   inherited form untreatable, people adapt; tell school; some careers barred for safety (pilot, train driver); acquired causes — glaucoma,
   diabetes, liver disease, multiple sclerosis, eye/head injury, stroke, medicines; treating the cause or changing medicine may help.
   This guide's TB chapter: vision change on ethambutol is a red flag. Marked: X-linked inheritance, prevalence (~8% of men, ~0.5% of women
   of European descent; lower in many Asian groups), red–green vs blue–yellow types, ethambutol and hydroxychloroquine screening practice,
   Bhutan licensing/career rules (local). */
registerPage({
id: "colour-vision-deficiency",
title: "Colour vision deficiency (colour blindness)",
subtitle: "About one boy in twelve to twenty is born unable to tell reds from greens reliably. It is not a disease to treat but a difference to know about — for schoolwork, careers and safety. New colour loss in an adult is different: it can signal optic nerve damage from ethambutol, glaucoma or other disease and needs examining.",
age: "All ages", specs: ["eye", "paeds", "ph"],
keywords: ["colour blindness", "color blindness", "colour vision deficiency", "color vision deficiency", "red green colour blindness", "Ishihara test", "daltonism", "protanopia", "deuteranopia", "tritanopia", "ethambutol colour vision"],
related: ["refractive-error", "squint-amblyopia", "optic-neuritis", "tb-adult", "glaucoma", "cataract"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Colour vision deficiency means difficulty telling colours apart; it can be <b>inherited</b> or <b>acquired</b> at any age (NHS).${r(1)} Inherited forms have no treatment and people adapt; schools should be told and some safety-critical careers (pilot, train driver) may be barred (NHS).${r(1)} Acquired colour loss can come from glaucoma, diabetes, liver disease, multiple sclerosis, injury, stroke or medicines (NHS).${r(1)} Test with <b>Ishihara plates</b> (NHS).${r(1)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Red–green, boys.</p></div>
<div><h4>Inherited</h4><p>X-linked.</p></div>
<div><h4>Test</h4><p>Ishihara plates.</p></div>
<div><h4>Treat?</h4><p>No — adapt.</p></div>
<div><h4>New loss</h4><p>Examine optic nerve.</p></div>
<div><h4>Drug</h4><p>Ethambutol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ethambutol is part of the standard 2HRZE TB regimen in Bhutan; ask about colour and visual change at every TB visit (TB chapter red flag) ${r(2)}. Ishihara plates are available in eye units and are used for driving-licence and some job medicals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Detail"], [
["Inherited red–green (protan/deutan)", "X-linked; ~8% of men and ~0.5% of women of European descent, lower in many Asian groups " + LB.exp()],
["Inherited blue–yellow (tritan)", "Rare, autosomal " + LB.exp()],
["Achromatopsia", "Very rare; poor acuity, light sensitivity " + LB.exp()],
["Acquired", "Optic nerve or macular disease, glaucoma, diabetes, MS, injury, stroke, drugs (NHS)"]])}
` },

{ id: "patho", title: "Mechanism", html: `<p>Three cone types sense long (red), medium (green) and short (blue) wavelengths; a missing or shifted cone pigment causes inherited deficiency ${LB.exp()}. Acquired loss reflects damage to the macula or optic nerve ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["School screening", "Screen all boys", "Test on concern", "Test on concern or before career choices " + LB.exp()],
["Colour-correcting glasses", "Helpful", "Do not restore normal vision", "May enhance contrast; not a cure " + LB.exp()]])}
` },

{ id: "presentation", title: "Clues", html: `
<ul>
<li>Child uses odd colours in drawing, struggles sorting colours, avoids colouring (NHS).</li>
<li>Adult: trouble with traffic lights, ripe fruit, cooked meat, colour-coded charts, wiring ${LB.exp()}.</li>
<li>Acquired: one eye worse than the other, colours look "washed out", with reduced acuity or field loss ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Inherited or acquired?", html: `
${tbl(["Feature", "Inherited", "Acquired"], [
["Onset", "From birth", "Later life " + LB.exp()],
["Eyes", "Both equal", "Often asymmetric " + LB.exp()],
["Acuity", "Normal", "Often reduced " + LB.exp()],
["Progression", "Stable", "May progress " + LB.exp()]])}
` },

{ id: "invest", title: "Tests", html: `${tbl(["Test", "Use"], [
["Ishihara plates", "Screens red–green (NHS)"],
["Colour arrangement (e.g. D-15)", "Grades severity, detects blue–yellow (NHS)"],
["Visual acuity, fundus, fields", "Acquired loss " + LB.exp()],
["OCT, VEP", "Optic neuropathy/maculopathy " + LB.exp()]])}` },

{ id: "staging", title: "Colour vision assessment tool", html: `
<p>Enter the Ishihara result and tick the context: the tool interprets and gives the next step (NHS; scoring expert).</p>
<div class="calc" data-calc="colourvis"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Inherited: explain, reassure; tell the school; adapt materials (labels, patterns, not colour alone) (NHS).</li>
<li>Career guidance early — aviation, some military, railway, electrical work may require colour standards (NHS; specifics local).</li>
<li>Acquired: treat the cause, stop or change the drug (NHS) — ethambutol optic neuropathy needs prompt stopping and specialist review ${LB.exp()}.</li>
<li>Apps and filters can help identify colours ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines that affect colour vision", html: `
${tbl(["Drug", "Note"], [
[dr("ethambutol"), "Optic neuropathy — red–green loss first; dose-related " + LB.exp()],
["Hydroxychloroquine", "Maculopathy with long use " + LB.exp()],
["Digoxin", "Yellow vision in toxicity " + LB.exp()],
["Sildenafil", "Transient blue tinge " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Learning with colour-coded materials (NHS)"],
["People on TB treatment", "Ask about vision monthly " + LB.exp()],
["Drivers", "Most can drive; know light positions " + LB.exp()],
["Women carriers", "Sons have 50% chance " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Boy fails Ishihara at school", "Explain inherited form; guide career choices"],
["TB patient on month 2 says colours look dull", "Stop ethambutol, urgent eye review"],
["Adult with new unilateral colour loss and eye pain", "Optic neuritis — see chapter"]])}
` },

{ id: "complications", title: "Consequences", html: `${tbl(["Issue", "Note"], [
["School misunderstanding", "NHS"],
["Career restrictions", "NHS"],
["Permanent vision loss (missed drug toxicity)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Inherited: none needed. Acquired: follow the cause; repeat colour testing to monitor ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used (Ishihara plates are copyrighted).</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Colour difficulty", [F.d("Since childhood, both eyes, normal acuity?"), F.a, F.b([["Yes", F.e("Inherited — explain, school, career")], ["No", F.e("Acquired — acuity, fundus, drugs, refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not asking TB patients about colour", "Ethambutol blindness", "Ask every visit"],
["Calling acquired loss 'colour blindness'", "Serious disease missed", "Check acuity and fundus"],
["Late career advice", "Disappointment", "Test before choices"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance of red–green deficiency?", "X-linked recessive.")}
${qa("Intern/MO", "Screening test?", "Ishihara plates (NHS).")}
${qa("Specialist", "TB drug causing colour loss?", "Ethambutol.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS. Colour vision deficiency (colour blindness). Reviewed Mar 2023. <a href="https://www.nhs.uk/conditions/colour-vision-deficiency/" target="_blank" rel="noopener">nhs.uk</a></li>
<li id="ref-2">This guide: Tuberculosis — adults (Bhutan 2HRZE regimen; ethambutol vision red flag).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NHS colour vision deficiency", "<span class='pass'>Read directly</span>", "Tests, causes, careers"],
["Prevalence/genetics", "<span class='warn'>Expert</span>", "Standard teaching"],
["Calculator", "<span class='pass'>Tested</span>", "colourvis"]], "qc")}` }
]
});
