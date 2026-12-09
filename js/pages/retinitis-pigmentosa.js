/* Retinitis pigmentosa. NEW disease (batch N-84, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: acetazolamide 250 mg, dorzolamide 2% eye drops (DH with ophthalmologist),
   retinol (vitamin A) 200,000 units (deficiency dosing, not RP dose). Merck Manual Professional, Retinitis pigmentosa (Jun 2026:
   slowly progressive bilateral degeneration of retina and RPE from many gene mutations; night blindness, sometimes from early
   childhood; peripheral ring scotoma widening; may reach legal blindness; bone-spicule pigment midperiphery, arteriolar narrowing,
   CME, waxy disc, posterior subcapsular cataract, myopia; ERG confirms; AR, AD, infrequently X-linked; Usher (congenital deafness),
   abetalipoproteinaemia, Laurence-Moon; vitamin A palmitate 15,000 IU daily may slow progression in some — regular liver tests;
   lutein + zeaxanthin may slow loss; acetazolamide or dorzolamide for CME; voretigene neparvovec for biallelic RPE65; retinal chips;
   genetic counselling). AAO EyeWiki, Retinitis pigmentosa (Jun 2026: prevalence 1:3000–1:5000; > 100 genes; ~50% unknown; triad
   arteriolar attenuation, pigment, waxy disc pallor; central vision preserved until late — central island until 50s–60s; at age
   ≥ 45 one-quarter 20/200 or worse in both eyes, only 0.5% completely blind; vitamin A 15,000 IU/day slowed ERG decline; high-dose
   vitamin E faster decline; DHA no overall benefit; vitamin A: check serum level and LFTs before and yearly; not in pregnancy or
   planning pregnancy, not in renal failure, not with long-term doxycycline; bone density concern; CME ~30% — acetazolamide,
   dorzolamide/brinzolamide; UV/blue-blocking sunglasses; audiology for Usher; low-vision services; genetic counselling; yearly
   acuity and Goldmann fields; defer cataract surgery until can't read with better eye — 83% gained 2 lines; AD best prognosis,
   X-linked worst). */
registerPage({
id: "retinitis-pigmentosa",
title: "Retinitis Pigmentosa",
subtitle: "A group of inherited diseases in which the retina's rod cells slowly die. It starts with poor night vision, then the side vision closes in until only a central 'tunnel' remains — usually over decades. Central reading vision often lasts into later life and total blindness is rare. There is no cure for most types, but cataract and macular-swelling treatment, low-vision help and genetic counselling make a real difference.",
age: "Onset childhood to adulthood; lifelong", specs: ["eye", "paeds"],
keywords: ["retinitis pigmentosa", "RP", "night blindness", "nyctalopia", "tunnel vision", "rod-cone dystrophy", "bone spicule pigment", "inherited retinal dystrophy", "Usher syndrome", "RPE65", "voretigene", "Luxturna", "vitamin A palmitate RP", "ERG"],
related: ["hearing-loss", "cataract", "macular-degeneration", "glaucoma", "squint-amblyopia"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Night blindness plus a slowly shrinking field in both eyes, with dark bone-spicule pigment in the mid-periphery, is retinitis pigmentosa. Only 0.5% of people aged 45 or older were completely blind in both eyes in a large series (EyeWiki).${r(2)}</p>
<div class="glance">
<div><h4>Frequency</h4><p>1 in 3,000–5,000 (EyeWiki).</p></div>
<div><h4>First</h4><p>Night blindness, then ring scotoma (Merck).</p></div>
<div><h4>Fundus</h4><p>Bone spicules, thin vessels, waxy disc (EyeWiki).</p></div>
<div><h4>Confirm</h4><p>ERG (Merck).</p></div>
<div><h4>Treatable</h4><p>Cataract, macular oedema, RPE65 gene therapy (Merck).</p></div>
<div><h4>Support</h4><p>Low vision, genetic counselling (EyeWiki).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Acetazolamide tablets and dorzolamide drops (for macular oedema) are on the NEML. Consanguineous marriage raises the risk of autosomal recessive types — genetic counselling helps families understand risk. Night blindness in a child in Bhutan should first prompt a check for vitamin A deficiency (diet, measles history); RP is suspected when the fundus shows pigment and the family history fits. Low-vision aids, mobility training and school support matter more than any medicine.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Genetics", "AR, AD, X-linked; &gt; 100 genes; ~50% unknown (EyeWiki)"],
["Syndromes", "Usher (deafness), abetalipoproteinaemia, Laurence-Moon (Merck)"],
["Prognosis by type", "AD best; X-linked worst (EyeWiki)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("RP", [F.s("Gene defect in photoreceptors/RPE"), F.a, F.e("Rods die first — night blindness"), F.a, F.e("Mid-peripheral ring scotoma → tunnel"), F.a, F.e("Cones last — central island until late")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki", "This guide"], [
["Vitamin A 15,000 IU", "May help some", "Slowed ERG decline; debated; many cautions", "Specialist decision with monitoring"],
["DHA", "Omega-3 listed", "No overall benefit", "Not routinely"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Night blindness", "Often in adolescence, sometimes childhood (Merck; EyeWiki)"],
["Fields", "Ring scotoma, then tunnel vision (Merck)"],
["Fundus", "Bone-spicule pigment, arteriolar narrowing, waxy pale disc (EyeWiki)"],
["Other", "Posterior subcapsular cataract, macular oedema, myopia (Merck)"],
["Hearing loss", "Usher syndrome (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vitamin A deficiency", "Diet, xerosis, Bitot spots; reversible"],
["Glaucoma", "Disc cupping, raised pressure"],
["Old retinal infection/inflammation", "Asymmetric pigment, history"],
["Drug toxicity", "Medication history"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["ERG", "Confirms; reduced/absent rod responses (Merck; EyeWiki)"],
["Goldmann/automated fields", "Ring scotoma, tunnel (EyeWiki)"],
["OCT", "Macular oedema (~30%) (EyeWiki)"],
["Genetic testing", "Type; gene therapy eligibility (RPE65)"],
["Hearing test", "Usher syndrome"]])}
` },

{ id: "staging", title: "RP care checklist", html: `
<p>Tick what applies; the tool builds a care checklist (Merck; EyeWiki).</p>
<div class="calc" data-calc="rpcare"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Low vision</b>: aids, mobility training, UV/blue-blocking sunglasses (EyeWiki).${r(2)}</li>
<li><b>Macular oedema</b>: oral ${dr("acetazolamide")} or topical dorzolamide (Merck; EyeWiki).</li>
<li><b>Cataract</b>: defer until the patient can no longer read with the better eye; 83% gained 2 lines (EyeWiki).</li>
<li><b>Vitamin A palmitate 15,000 IU daily</b> may slow progression in some adults — check serum vitamin A and liver tests first and yearly; not in pregnancy, renal failure or with long-term doxycycline (Merck; EyeWiki).</li>
<li><b>Gene therapy</b>: voretigene neparvovec for confirmed biallelic RPE65 (Merck).</li>
<li>Genetic counselling; hearing assessment for Usher (Merck; EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose / use", "Notes"], [
["Vitamin A palmitate", "15,000 IU daily (Merck; EyeWiki)", "Not the NEML 200,000 unit capsule; monitor liver"],
[dr("acetazolamide"), "Macular oedema (Merck)", "NEML"],
["Dorzolamide 2%", "Macular oedema (Merck)", "NEML (DH with ophthalmologist)"],
["High-dose vitamin E", "Avoid — faster decline (EyeWiki)", ""]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "School support; check for vitamin A deficiency first"],
["Pregnancy / planning", "No high-dose vitamin A (EyeWiki)"],
["Usher syndrome", "Hearing aids/cochlear implant support"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["16-year-old bumps into things at dusk, pigment in mid-periphery", "ERG, fields, genetics; counselling"],
["RP, vision suddenly worse centrally", "OCT — macular oedema; acetazolamide"],
["Young woman with RP asks about vitamin A", "Not if pregnant/planning (EyeWiki)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Legal blindness", "Possible (Merck); 1/4 at ≥ 45 had 20/200 or worse both eyes (EyeWiki)"],
["Cataract", "Posterior subcapsular (Merck)"],
["Macular oedema", "~30% (EyeWiki)"],
["Falls, depression", "Support"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Yearly acuity and visual fields; yearly vitamin A level and liver tests if on vitamin A (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Retinitis pigmentosa, mid stage", src: "images/rp-fundus-mid.jpg", mod: "Colour fundus photograph", ctx: "Retinitis pigmentosa", loc: "Fundus", find: "Dark bone-spicule pigment clumps in the mid-periphery with atrophy, thin vessels and a preserved central macula", interp: "Bone spicules + attenuated arterioles + spared macula: the central 'tunnel' that keeps reading vision (EyeWiki)", by: "Christian Hamel (Orphanet J Rare Dis 2006)", page: "https://commons.wikimedia.org/wiki/File:Fundus_of_patient_with_retinitis_pigmentosa,_mid_stage.jpg", lic: "CC BY 2.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Night blindness", [F.d("Vitamin A deficiency likely?"), F.a, F.b([["Yes", F.e("Treat deficiency")], ["No", F.e("Fundus, fields, ERG")]]), F.a, F.d("RP?"), F.a, F.e("Treat CME/cataract; low vision; genetics")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Telling patients they will go totally blind", "Rarely true (EyeWiki)", "Explain central island"],
["Missing treatable macular oedema", "Avoidable loss", "OCT"],
["Early cataract surgery", "Little gain", "Defer until reading fails"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic fundus sign?", "Bone-spicule pigmentation (Merck).")}
${qa("Intern/MO", "Test that confirms RP?", "Electroretinogram (Merck).")}
${qa("Specialist", "Gene therapy target?", "Biallelic RPE65 — voretigene neparvovec (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Retinitis pigmentosa. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/retinal-disorders/retinitis-pigmentosa" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Retinitis pigmentosa. Jun 2026. <a href="https://eyewiki.org/Retinitis_Pigmentosa" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, EyeWiki", "<span class='pass'>Read directly</span>", "2026"],
["Vitamin A dose", "<span class='pass'>2 sources</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "rpcare"]], "qc")}` }
]
});
