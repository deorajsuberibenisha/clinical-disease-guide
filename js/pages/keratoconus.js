/* Keratoconus. NEW disease (batch N-84, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: sodium chloride 5% (hypertonic) eye drop, cyclopentolate, homatropine.
   Merck Manual Professional, Keratoconus (Jun 2026: slowly progressive thinning and bulging of the cornea, usually bilateral,
   beginning between 10 and 25; cause unknown; risks — family history, atopy, vigorous eye rubbing, lax eyelids, connective tissue
   disorders, Down syndrome, congenital poor-vision disorders, obstructive sleep apnoea; irregular astigmatism not fully corrected by
   glasses, frequent glasses changes; lens ladder toric soft → RGP → hybrid → scleral; transplant if lens vision inadequate, lenses
   not tolerated or significant scar; ring segments and corneal collagen cross-linking (UV light stiffens the cornea)).
   AAO EyeWiki, Keratoconus (Aug 2026: bilateral, usually asymmetric ectasia; prevalence often reported 1 in 700, considerably higher
   in Middle East, India, China, Australia; onset early adolescence, progresses into mid-20s/30s; paediatric ≤ 18; eye rubbing with
   atopy/VKC, sleep apnoea, Down syndrome, connective tissue disorders, floppy eyelid, family history; signs — scissoring reflex,
   Fleischer ring (iron, cobalt-blue), Vogt striae; late — Munson sign, acute hydrops (Descemet break; cycloplegic, NaCl 5%
   ointment, avoid rubbing; weeks–months); topography/Scheimpflug tomography; CXL is the principal disease-modifying treatment for
   progressive keratoconus; epithelium-off strongest evidence; Oct 2025 FDA approval of epithelium-on CXL ≥ 13 years; paediatric
   CXL timely once progression documented; ICRS for mild–moderate, lens-intolerant, thickness > 450 µm, up to 30% complications;
   DALK preferred when endothelium healthy, PK standard; refractive surgery contraindicated; paediatric follow-up 3–6 months). */
registerPage({
id: "keratoconus",
title: "Keratoconus",
subtitle: "The cornea slowly thins and bulges forward into a cone, usually in both eyes, starting in the teens. Vision becomes blurred and distorted, glasses need changing often and soon stop working well. Stopping eye-rubbing and early corneal cross-linking can halt progression; special contact lenses restore vision, and a corneal transplant is the last step.",
age: "Onset 10–25 years; children and young adults", specs: ["eye"],
keywords: ["keratoconus", "corneal ectasia", "cone-shaped cornea", "irregular astigmatism", "frequent glasses change", "eye rubbing", "corneal cross-linking", "CXL", "scleral lens", "rigid gas permeable lens", "Munson sign", "Fleischer ring", "Vogt striae", "acute hydrops", "corneal transplant"],
related: ["allergic-rhinitis", "down-child", "redeye-adult", "keratitis", "dry-eye"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenager whose glasses keep changing, with rising astigmatism and a history of itchy, rubbed eyes, needs corneal topography to look for keratoconus — catching it before it progresses allows cross-linking to save vision (EyeWiki).${r(2)}</p>
<div class="glance">
<div><h4>Onset</h4><p>10–25 years; both eyes, asymmetric (Merck; EyeWiki).</p></div>
<div><h4>Risk</h4><p>Eye rubbing, atopy, Down syndrome, family history (Merck).</p></div>
<div><h4>Clue</h4><p>Frequent glasses changes; vision not fully corrected (Merck).</p></div>
<div><h4>Test</h4><p>Topography / tomography (EyeWiki).</p></div>
<div><h4>Halt it</h4><p>Corneal cross-linking for progression (EyeWiki).</p></div>
<div><h4>See better</h4><p>RGP / scleral lenses; transplant last (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Keratoconus is reported to be considerably more common in India and other parts of Asia than the often-quoted 1 in 700 (EyeWiki). Refer suspected cases to the national referral hospital eye department for topography; cross-linking and specialist lenses may require referral abroad. The simplest protection costs nothing: treat allergic eye itch and teach children not to rub their eyes. NEML hypertonic saline 5% eye drops are used for acute hydrops (EyeWiki).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Prevalence", "Often reported 1 in 700; higher in Middle East, India, China, Australia (EyeWiki)"],
["Course", "Starts early adolescence; progresses to mid-20s/30s (EyeWiki)"],
["Associations", "Atopy/vernal conjunctivitis + rubbing, Down syndrome, connective tissue disease, sleep apnoea, floppy lids (Merck; EyeWiki)"],
["Cause", "Unknown (Merck); mostly environmental (EyeWiki)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Keratoconus", [F.s("Genetic tendency + eye rubbing"), F.a, F.e("Corneal stroma weakens and thins"), F.a, F.e("Cone bulges — irregular astigmatism"), F.a, F.b([["Break in Descemet", F.e("Acute hydrops")], ["Progression", F.e("Scar, poor vision")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki", "This guide"], [
["CXL", "Newer option", "Principal disease-modifying treatment", "Offer once progression shown"],
["Hydrops patch", "—", "Pressure patch may be offered", "Specialist"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "Features (EyeWiki)"], [
["Symptoms", "Blurred, distorted vision not easily corrected; frequent glasses changes"],
["Early signs", "Rising/irregular astigmatism, scissoring reflex, Fleischer ring, Vogt striae"],
["Late signs", "Munson sign (lower lid bulge on down-gaze), scarring"],
["Acute hydrops", "Sudden cloudy cornea, pain, watering, light sensitivity"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Regular astigmatism", "Stable, fully corrected by glasses"],
["Corneal scar", "Injury or infection history"],
["Pellucid marginal degeneration", "Inferior thinning, older (topography)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (EyeWiki)"], [
["Refraction, retinoscopy", "Scissoring reflex"],
["Slit lamp", "Fleischer ring, Vogt striae"],
["Corneal topography / Scheimpflug tomography", "Diagnosis and progression"],
["Pachymetry", "Thickness — CXL and ring eligibility"]])}
` },

{ id: "staging", title: "Keratoconus treatment ladder", html: `
<p>Tick the findings; the tool places the patient on the treatment ladder (Merck; EyeWiki).</p>
<div class="calc" data-calc="kcladder"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Stop eye rubbing</b>; treat allergic itch (EyeWiki).${r(2)}</li>
<li><b>Progressive disease</b>: corneal collagen cross-linking — the main disease-modifying treatment; in children, do it promptly once progression is documented (EyeWiki).</li>
<li><b>Vision</b>: glasses or soft toric lenses (mild) → rigid gas-permeable → hybrid → scleral lenses (Merck).</li>
<li><b>Ring segments</b>: mild–moderate, lens-intolerant, cornea &gt; 450 µm (EyeWiki).</li>
<li><b>Transplant</b> (DALK or PK) when lenses fail, are not tolerated, or a scar blocks vision (Merck; EyeWiki).</li>
<li>No laser refractive surgery (EyeWiki).</li>
<li><b>Acute hydrops</b>: cycloplegic + sodium chloride 5%; settles over weeks–months (EyeWiki).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
["Sodium chloride 5% eye drops/ointment", "Acute hydrops (EyeWiki)", "NEML drops"],
["Cycloplegic (cyclopentolate/homatropine)", "Hydrops pain (EyeWiki)", "NEML"],
["Riboflavin + UV (CXL)", "Progression", "Specialist procedure"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children ≤ 18", "Faster progression risk; review every 3–6 months; early CXL (EyeWiki)"],
["Down syndrome", "Higher risk (Merck)"],
["Atopic / vernal conjunctivitis", "Rubbing — control itch (EyeWiki)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["15-year-old with eczema, third glasses change in a year", "Topography; stop rubbing; CXL if progressing"],
["Sudden white cloudy cornea in known keratoconus", "Acute hydrops — NaCl 5%, cycloplegic, refer"],
["Cannot tolerate RGP lenses", "Scleral lens, ring segments or graft"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Acute hydrops", "Descemet break (EyeWiki)"],
["Corneal scarring", "May need graft (Merck)"],
["Ring segment problems", "Up to 30% (EyeWiki)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Repeat topography to detect progression; children every 3–6 months (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Fleischer ring in keratoconus", src: "images/keratoconus-fleischer.png", mod: "Slit-lamp photograph", ctx: "Keratoconus", loc: "Cornea", find: "A brownish arc of pigment in the cornea around the base of the cone", interp: "The Fleischer ring is an iron deposit at the base of the cone — an early slit-lamp sign (EyeWiki)", by: "Mahmoud MMI, Hamdy AM, Mohamed AB, Diaa El Din YA (EJHM 2022)", page: "https://commons.wikimedia.org/wiki/File:Fleischer_ring_in_keratoconus.png", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person, worsening astigmatism", [F.e("Topography/tomography"), F.a, F.d("Keratoconus?"), F.a, F.d("Progressing?"), F.a, F.b([["Yes", F.e("Cross-linking")], ["No", F.ok("Monitor; lenses")]]), F.a, F.e("Lenses fail → rings or graft")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated new glasses without topography", "Window for CXL lost", "Topography"],
["Ignoring eye rubbing", "Drives progression", "Treat itch, counsel"],
["LASIK in undiagnosed keratoconus", "Contraindicated (EyeWiki)", "Screen before surgery"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign on down-gaze?", "Munson sign (EyeWiki).")}
${qa("Intern/MO", "Main disease-modifying treatment?", "Corneal collagen cross-linking (EyeWiki).")}
${qa("Specialist", "Minimum thickness for ring segments?", "&gt; 450 µm at insertion (EyeWiki).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Keratoconus. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/corneal-disorders/keratoconus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Keratoconus. Aug 2026. <a href="https://eyewiki.org/Keratoconus" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, EyeWiki", "<span class='pass'>Read directly</span>", "2026"],
["Treatment ladder", "<span class='pass'>2 sources</span>", ""],
["Calculator", "<span class='pass'>Tested</span>", "kcladder"]], "qc")}` }
]
});
