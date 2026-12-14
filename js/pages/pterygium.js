/* Pterygium and pinguecula — NEW (batch N-101, 14 Dec 2026).
   Related: redeye-adult, dry-eye, refractive-error, cataract, eye-injury, keratitis, eyelid-disorders, hiv-adult.
   Sources read: Bhutan STG 2024 section 15.10.3 Pterygium: definition (conjunctival growth over the cornea), symptoms (redness, fleshy growth,
   foreign-body sensation, watering), investigation (vision assessment), management (UV-protective sunglasses, minimise wind and dust).
   Merck Manual Professional, Pinguecula and pterygium: chronic actinic (UV) irritation; pinguecula = raised yellow-white bulbar conjunctival
   mass at 3/9 o'clock, does not grow onto the cornea, lubricants/short steroids, rarely excised; pterygium = fleshy triangular vascular
   growth at 3/9 o'clock that invades the cornea, can induce astigmatism and block vision; hat and UV-blocking glasses slow growth;
   artificial tears and short steroid drops for symptoms; surgery — excision with conjunctival autograft has the lowest recurrence;
   mitomycin/5-FU adjuncts reduce recurrence but risk scleral/corneal melt; bevacizumab studied. Marked: grading by corneal extent, surgical
   thresholds, recurrence figures, OSSN red flags and HIV link (expert); Bhutan UV/altitude and surgical access (local). No image used. */
registerPage({
id: "pterygium",
title: "Pterygium and pinguecula",
subtitle: "Sun-related growths on the white of the eye. A pinguecula is a yellowish bump beside the cornea that stays put; a pterygium is a fleshy triangle of conjunctiva that grows onto the cornea and can blur vision. Both are common in people who work outdoors at high altitude. Sun protection slows them; surgery with a conjunctival graft is used when vision is threatened.",
age: "Adults (mainly outdoor workers)", specs: ["eye"],
keywords: ["pterygium", "pinguecula", "pingueculitis", "surfer's eye", "fleshy growth eye", "conjunctival growth", "conjunctival autograft", "mitomycin", "OSSN", "ocular surface squamous neoplasia", "UV eye damage", "astigmatism"],
related: ["redeye-adult", "dry-eye", "refractive-error", "cataract", "eye-injury", "keratitis", "eyelid-disorders"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A triangular fleshy growth at 3 or 9 o'clock (usually nasal) crossing onto the cornea is a pterygium; a yellow nodule that stays off the cornea is a pinguecula (Merck).${r(1)} Treat symptoms with lubricants, slow growth with <b>UV-blocking sunglasses and a hat</b> (Bhutan STG; Merck),${r(2)} and refer for <b>excision with conjunctival autograft</b> when it approaches the pupil, causes astigmatism or restricts movement (Merck). An atypical lesion may be cancer (OSSN).</p>
<div class="glance">
<div><h4>Cause</h4><p>Chronic UV, wind, dust.</p></div>
<div><h4>Site</h4><p>3 or 9 o'clock, mostly nasal.</p></div>
<div><h4>Pinguecula</h4><p>Does not cross onto cornea.</p></div>
<div><h4>Symptoms</h4><p>Lubricants ± short steroid drops.</p></div>
<div><h4>Surgery</h4><p>Excision + conjunctival autograft.</p></div>
<div><h4>Red flag</h4><p>Gelatinous/white, feeder vessels, atypical site.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 (15.10.3): pterygium presents with redness, a fleshy growth, foreign-body sensation and watering; assess vision; advise UV-protective sunglasses and avoiding wind and dust ${r(2)}. High-altitude UV, snow glare and dusty roads make pterygium common among farmers, herders, road workers and drivers in Bhutan ${LB.loc()}. Pterygium surgery is done at JDWNRH and regional referral hospitals; eye camps also operate in the districts ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Feature", "Pinguecula", "Pterygium"], [
["Look", "Raised yellow-white nodule in the conjunctiva", "Fleshy, vascular triangle with apex on the cornea"],
["Grows onto cornea", "No", "Yes"],
["Vision", "Not affected", "Astigmatism; blocks vision if near the pupil"],
["Treatment", "Lubricants; steroid drops if inflamed (pingueculitis)", "Lubricants, steroids for flares; surgery when indicated"],
["Source", "Merck", "Merck; Bhutan STG"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pterygium (Merck)", [F.e("Chronic UV (+ wind, dust, dryness)"), F.a, F.e("Limbal stem-cell damage + fibrovascular growth of conjunctiva"), F.a, F.b([["Onto cornea", F.e("Flattens cornea → astigmatism")], ["Towards pupil", F.e("Blocks vision")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Surgical technique", "Conjunctival autograft (lowest recurrence)", "Bare sclera excision still done", "Autograft " + LB.exp("bare sclera recurrence high")],
["Antimetabolites", "Mitomycin/5-FU reduce recurrence but scleral melt risk", "Used routinely in some centres", "Specialist decision only"],
["Steroid drops", "Short course for symptoms", "Long-term use", "Short courses; check pressure"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Redness, gritty or foreign-body feeling, watering, cosmetic concern (Bhutan STG) ${r(2)}.</li>
<li>Blurred vision from astigmatism or growth over the pupil; rarely double vision from tethering (Merck) ${r(1)}.</li>
<li>Inflamed episodes after sun, wind or dust exposure.</li>
<li>Examine: extent onto the cornea (mm), vascularity, thickness, iron line at the head, visual acuity; both eyes.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Ocular surface squamous neoplasia (OSSN)", "Gelatinous, leukoplakic (white), papillary, feeder vessels, any clock position, rapid growth, HIV " + LB.exp()],
["Pseudopterygium", "After injury/burn/ulcer; any position; probe passes under it " + LB.exp()],
["Episcleritis/scleritis", "Sectoral redness, pain (see redeye-adult)"],
["Conjunctival naevus/melanoma", "Pigmented"],
["Phlyctenule", "Nodule at limbus with TB/staph allergy, young person"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Visual acuity with pinhole", "Every visit (Bhutan STG)"],
["Slit-lamp, measure corneal extent (mm)", "Grading and growth"],
["Refraction / keratometry", "Astigmatism"],
["Photograph", "Monitor growth"],
["Excision biopsy + histology", "Atypical lesions (OSSN) " + LB.exp()],
["HIV test", "Young patient with OSSN-like lesion " + LB.exp()]])}
` },

{ id: "staging", title: "Pterygium plan tool", html: `
<p>Choose how far it extends onto the cornea and the symptoms, and tick any red flags: the tool gives the plan. Grading and surgical thresholds are expert practice ${LB.exp()}; surgery type and prevention follow Merck and the Bhutan STG.</p>
<div class="calc" data-calc="pterygplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Protection</b>: UV-blocking sunglasses (wrap-around), wide-brimmed hat, avoid wind and dust (Bhutan STG; Merck) ${r(2)}${r(1)}.</li>
<li><b>Symptoms</b>: artificial tears/lubricant gel; a short course (1–2 weeks) of mild steroid drops (e.g. prednisolone acetate 1%) for inflamed episodes — check eye pressure if longer (Merck; pressure check ${LB.exp()}).</li>
<li><b>Refer for surgery</b> if it reaches or threatens the visual axis, causes astigmatism or reduced vision, restricts eye movement, is recurrent and growing, or is atypical (Merck; thresholds ${LB.exp()}).</li>
<li><b>Surgery</b>: excision with conjunctival autograft (lowest recurrence); adjuncts (mitomycin C, 5-FU, anti-VEGF) only by specialists (Merck).</li>
<li>After surgery: steroid/antibiotic drops (${dr("chloramphenicol_eye")}) as directed, sun protection, review for recurrence (most within 6–12 months) ${LB.exp()}.</li>
<li>Pinguecula: lubricants; short steroid drops for pingueculitis; excision rarely needed (Merck).</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["Artificial tears (hypromellose, carboxymethylcellulose)", "Irritation", "Frequent; preservative-free if &gt; 4 times/day " + LB.exp()],
["Prednisolone acetate 1% eye drops", "Inflamed pterygium/pingueculitis", "Short course; on Bhutan NEML " + LB.loc()],
[dr("chloramphenicol_eye"), "Post-operative", "As directed"],
["Mitomycin C", "Intra-operative adjunct", "Specialist only — scleral melt risk (Merck)"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Outdoor workers at altitude", "Highest risk — protective eyewear at work " + LB.loc()],
["Young patients", "Faster recurrence after surgery " + LB.exp()],
["People with HIV", "OSSN more common — low threshold for biopsy " + LB.exp()],
["Contact lens or refractive surgery candidates", "Pterygium affects fitting and measurements"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Farmer, 2 mm nasal pterygium, gritty", "Lubricants, sunglasses, hat; review yearly"],
["Pterygium 1 mm from the pupil, vision 6/18", "Refer for excision with autograft"],
["White gelatinous lesion at 12 o'clock in a 30-year-old", "Possible OSSN — refer for biopsy; HIV test"],
["Recurrence 6 months after bare-sclera excision", "Refer to a specialist — autograft ± adjuncts"],
["Wants removal for appearance only", "Discuss recurrence risk; protect from UV"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Astigmatism and reduced vision", "Merck"],
["Recurrence after surgery (more aggressive)", "Merck"],
["Scleral/corneal melt after antimetabolites", "Merck"],
["Restricted eye movement, diplopia", LB.exp()],
["Missed OSSN", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Small, stable: every 6–12 months with acuity and measurement ${LB.exp()}.</li>
<li>After surgery: 1 week, 1 month, 3 and 6 months for recurrence ${LB.exp()}.</li>
<li>Return early if vision blurs or the lesion grows quickly.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Growth on the white of the eye", [F.d("Atypical (white/gelatinous, odd site, fast)?"), F.a, F.b([["Yes", F.e("Refer: biopsy for OSSN")], ["No", F.d("Onto the cornea?")]]), F.a, F.b([["No", F.e("Pinguecula: lubricants, protection")], ["Yes", F.d("Near pupil / vision ↓ / astigmatism?")]]), F.a, F.b([["Yes", F.e("Surgery: excision + autograft")], ["No", F.e("Lubricants, UV protection, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Long-term steroid drops", "Glaucoma, cataract", "Short courses only"],
["Bare sclera excision", "High recurrence", "Conjunctival autograft"],
["Calling every growth a pterygium", "Missed OSSN", "Look for atypical features"],
["Waiting until the pupil is covered", "Worse vision and surgery", "Refer when approaching the visual axis"],
["No sun protection advice", "Growth and recurrence", "Sunglasses and hat"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Pterygium vs pinguecula?", "Pterygium grows onto the cornea; pinguecula stays on the conjunctiva (Merck).")}
${qa("Student", "Main risk factor?", "Chronic UV exposure (plus wind and dust) (Merck; Bhutan STG).")}
${qa("Intern/MO", "How does a pterygium reduce vision?", "Induced astigmatism and covering the visual axis (Merck).")}
${qa("Intern/MO", "Which surgical technique has the lowest recurrence?", "Excision with conjunctival autograft (Merck).")}
${qa("Specialist", "Features suggesting OSSN?", "Gelatinous or leukoplakic surface, feeder vessels, atypical location, rapid growth, HIV — biopsy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Pinguecula and pterygium. <a href="https://www.merckmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/pinguecula-and-pterygium" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, section 15.10.3 Pterygium.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG 15.10.3", "<span class='pass'>Read</span>", "Symptoms, vision check, UV protection"],
["Merck pinguecula and pterygium", "<span class='pass'>Read directly</span>", "Definitions, autograft, antimetabolites"],
["Grading, surgical thresholds, OSSN/HIV, recurrence timing, Bhutan access", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pterygplan"]], "qc")}` }
]
});
