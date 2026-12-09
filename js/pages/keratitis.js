/* Keratitis / corneal ulcer (bacterial, herpes simplex, fungal, Acanthamoeba). NEW disease (batch N-56, 9 Dec 2026).
   Sources read: Bhutan STG 2024 §15.4 Corneal ulcer (breach in corneal epithelium; causes — virus, bacteria, fungus, lids that do
   not close e.g. Bell palsy, foreign bodies, severe dry eye, contact lenses; red painful eye with circumcorneal redness, white
   spot on cornea; remove visible foreign body; if no foreign body suspect ulcer — start antibiotic ointment 6 times a day or drops
   every 1–2 hours and chloramphenicol ointment at bedtime and refer; untreated ulcer may perforate and blind; protective goggles at
   work, separate cloths, smokeless chula). NEML 2025: moxifloxacin 0.5%, tobramycin 0.3%, chloramphenicol 0.4% drops and 1% eye
   ointment, natamycin 5% drops, fluconazole 0.3% drops (DH with ophthalmologist), acyclovir 3% eye ointment (DH with
   ophthalmologist), homatropine 2%, cyclopentolate, prednisolone acetate 1%.
   Merck Manual Professional, Corneal ulcer (Jun 2026: bacterial ulcers most often from contact lenses — esp. worn during sleep or
   poorly disinfected; Pseudomonas rapid, deep necrosis; fungal mostly after trauma with vegetable material, more chronic, satellite
   lesions; Acanthamoeba intensely painful; redness, foreign-body sensation, ache, photophobia, tearing; hypopyon; infiltrate with
   overlying fluorescein-staining defect is diagnostic; culture all but small ulcers by scraping; moxifloxacin 0.5% or gatifloxacin
   for small ulcers; fortified tobramycin 15 mg/mL + cefazolin 50 mg/mL for significant ulcers; every 15 min for 4 doses then hourly
   around the clock; patching contraindicated; steroids very selectively, contraindicated in HSV or thinning; atropine 1% 3 times a
   day for photophobia; natamycin drug of choice for filamentous fungi; voriconazole broadest; amphotericin for yeast; PHMB and
   chlorhexidine compounded, miltefosine for recalcitrant Acanthamoeba; untreated — perforation, hypopyon, panophthalmitis).
   Merck Herpes simplex keratitis (Jun 2026: dendrite confirms; topical ganciclovir or trifluridine, oral acyclovir/valacyclovir/
   famciclovir; tapered over 2–3 weeks; topical steroids contraindicated in epithelial disease). AAO EyeWiki HSV epithelial
   keratitis (Nov 2026: ganciclovir 0.15% gel 5 times daily until healed then 3 times daily 1 week; trifluridine 1% 8–9 times a day,
   stop within 10–14 days; oral antivirals 10–14 days; HEDS — acyclovir 400 mg twice daily for 1 year halves recurrence; topical
   acyclovir used outside the US). CDC Acanthamoeba keratitis clinical overview (Mar 2025: most patients wear contact lenses; tap
   water, swimming/showering in lenses; pain out of proportion; PHMB 0.02% or chlorhexidine 0.02% with propamidine or hexamidine
   0.1%; 6–12 months or longer; steroids not often recommended). */
registerPage({
id: "keratitis",
title: "Keratitis and Corneal Ulcer",
subtitle: "Infection or inflammation of the clear front window of the eye. A painful red eye with light sensitivity and a white spot on the cornea is a corneal ulcer — bacteria (often from contact lenses), herpes virus, fungus after a plant or soil injury (common in farming communities), or Acanthamoeba from tap water on lenses. Start drops at once and get the patient to an eye doctor the same day: untreated ulcers can perforate and blind.",
age: "All ages; contact-lens wearers, farmers after eye injury", specs: ["eye", "emerg"],
keywords: ["keratitis", "corneal ulcer", "bacterial keratitis", "microbial keratitis", "contact lens keratitis", "pseudomonas keratitis", "herpes simplex keratitis", "dendritic ulcer", "fungal keratitis", "fusarium", "natamycin", "acanthamoeba keratitis", "hypopyon", "fortified antibiotics", "moxifloxacin eye drops"],
related: ["redeye-adult", "redeye-child", "eye-injury", "uveitis", "bells-palsy-adult", "eyelid-disorders"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Red, painful, light-sensitive eye + a white spot that stains with fluorescein = corneal ulcer. Do not patch it and do not give steroid drops; start antibiotic drops and refer the same day (STG; Merck).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Bacterial</h4><p>Contact lenses — esp. slept in (Merck).</p></div>
<div><h4>Fungal</h4><p>Injury with plant matter; slower, satellite lesions (Merck).</p></div>
<div><h4>Herpes</h4><p>Branching dendrite on fluorescein (Merck).</p></div>
<div><h4>Acanthamoeba</h4><p>Lenses + tap water; pain out of proportion (CDC).</p></div>
<div><h4>First drops</h4><p>${dr("moxifloxacin")} 0.5% small ulcer (Merck); STG — drops 1–2-hourly.</p></div>
<div><h4>Never</h4><p>Patch; steroid drops in HSV (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §15.4: if no foreign body is seen, suspect an ulcer, start antibiotic ointment 6 times a day or drops every 1–2 hours plus chloramphenicol ointment at bedtime, and refer. NEML eye drops: moxifloxacin 0.5%, tobramycin 0.3%, chloramphenicol 0.4% (and 1% ointment); natamycin 5%; fluconazole 0.3% and acyclovir 3% ointment (district hospitals with an ophthalmologist); homatropine 2% for pain. In a farming country, an ulcer after a plant, grain or soil injury should raise fungal keratitis — antibacterial drops alone will not cure it.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Cause", "Clue (Merck; CDC)"], [
["Bacterial", "Contact lens wear; Pseudomonas — fast, deep"],
["Fungal", "Trauma with vegetable matter; satellite lesions, chronic course"],
["Herpes simplex", "Dendritic epithelial ulcer; recurrences"],
["Acanthamoeba", "Lens + tap water/swimming; severe pain"],
["Exposure / dry eye", "Lids not closing — e.g. Bell palsy (STG)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Corneal ulcer", [F.s("Epithelial break (lens, injury, dryness)"), F.a, F.e("Organism invades stroma"), F.a, F.e("Infiltrate, pain, hypopyon"), F.a, F.b([["Treated", F.ok("Heals with scar")], ["Untreated", F.e("Perforation, endophthalmitis")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Bhutan STG", "Merck", "This guide"], [
["Frequency", "Drops every 1–2 h or ointment 6×/day", "Every 15 min × 4, then hourly round the clock", "Loading then hourly where possible"],
["Fortified drops", "—", "Tobramycin 15 mg/mL + cefazolin 50 mg/mL for big ulcers", "Specialist"],
["Culture", "Refer", "Scrape all but small ulcers", "At eye unit"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Symptoms", "Pain, foreign-body feeling, photophobia, tearing, blurred vision (Merck)"],
["Signs", "Circumcorneal redness, white spot on cornea (STG)"],
["Fluorescein", "Stains the epithelial defect; HSV — branching dendrite (Merck)"],
["Severe", "Hypopyon (pus level in anterior chamber), thinning (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Conjunctivitis", "Discharge, no corneal spot, little pain"],
["Corneal abrasion / foreign body", "Injury history; linear stain"],
["Acute angle-closure glaucoma", "Mid-dilated pupil, hazy cornea, headache"],
["Anterior uveitis", "Photophobia, small pupil, no ulcer"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["Fluorescein + blue light / slit lamp", "Infiltrate with staining defect is diagnostic (Merck)"],
["Corneal scraping — Gram, KOH, culture", "All but small ulcers (Merck)"],
["Contact lens and case", "Culture in Acanthamoeba suspicion"],
["Acuity", "Baseline"]])}
` },

{ id: "staging", title: "Corneal ulcer helper", html: `
<p>Tick the clues; the tool suggests the likely cause, the first drops (STG/NEML; Merck) and the urgency.</p>
<div class="calc" data-calc="ulcerplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>All</b>: stop contact lenses; no patch; no steroid drops before specialist review (Merck).</li>
<li><b>Bacterial (small)</b>: ${dr("moxifloxacin")} 0.5% drops (Merck) — every 15 minutes for 4 doses then hourly (Merck); STG — drops every 1–2 hours + chloramphenicol ointment at night, refer.</li>
<li><b>Significant ulcers</b>: fortified tobramycin 15 mg/mL + cefazolin 50 mg/mL hourly round the clock at the eye unit (Merck).</li>
<li><b>Fungal</b>: natamycin (first choice for filamentous fungi); voriconazole; amphotericin for yeast (Merck).</li>
<li><b>HSV epithelial</b>: ganciclovir 0.15% gel 5 times daily until healed then 3 times daily for 1 week, or trifluridine 1% 8–9 times daily (stop by 10–14 days), or oral antiviral 10–14 days (EyeWiki); acyclovir 3% ointment is the NEML option.</li>
<li><b>Acanthamoeba</b>: PHMB 0.02% or chlorhexidine 0.02% with propamidine/hexamidine 0.1%, for 6–12 months or longer (CDC).</li>
<li>Pain/photophobia: cycloplegic (atropine 1% 3 times a day, Merck; NEML homatropine 2%).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Notes"], [
[dr("moxifloxacin") + " 0.5% eye drops", "Small bacterial ulcer (Merck)", "NEML"],
["Tobramycin 0.3% / fortified 15 mg/mL", "Bacterial (Merck)", "NEML 0.3%"],
["Chloramphenicol 1% eye ointment", "At bedtime (STG)", "NEML"],
["Natamycin 5% drops", "Filamentous fungi (Merck)", "NEML"],
["Acyclovir 3% eye ointment", "HSV keratitis", "NEML (DH with ophthalmologist)"],
["Acyclovir 400 mg oral twice daily", "1 year after recurrence — halves recurrences (HEDS via EyeWiki)", "Specialist"],
["Homatropine 2% / atropine 1%", "Pain, photophobia", "NEML homatropine"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Contact-lens wearers", "Bacterial (Pseudomonas) and Acanthamoeba; never tap water on lenses (CDC)"],
["Farmers", "Fungal after plant/soil injury (Merck); goggles (STG)"],
["Bell palsy / coma", "Exposure ulcers — lubricate, protect lid closure (STG)"],
["Pain out of proportion", "Think Acanthamoeba (CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Rice farmer, paddy leaf hit eye 10 days ago, ulcer not better on antibiotics", "Fungal — scrape, natamycin, refer"],
["Lens wearer, pain far worse than the eye looks", "Acanthamoeba — specialist; culture lens case"],
["Branching stain, previous cold sores", "HSV — antiviral, no steroid"],
["Hypopyon and thinning", "Same-day eye unit; perforation risk"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Corneal scar", "Reduced vision"],
["Perforation, iris prolapse", "Merck; STG"],
["Panophthalmitis / loss of eye", "Merck"],
["HSV recurrence", "Stromal disease"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Daily review until improving. HSV: no response after 1 week — consider resistance, toxicity or another diagnosis (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Bacterial corneal ulcer with fluorescein", src: "images/corneal-ulcer-fluor.png", mod: "Slit-lamp photograph, cobalt-blue light", ctx: "Bacterial keratitis", loc: "Cornea", find: "A large area of the cornea glows green-blue with fluorescein; the eye is red", interp: "The stained epithelial defect over an infiltrate confirms a corneal ulcer (Merck) — start intensive antibiotic drops and refer", by: "Yoanmb", page: "https://commons.wikimedia.org/wiki/File:Corneal_Ulcer.png", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red painful eye + corneal spot", [F.e("Fluorescein; remove foreign body if seen"), F.a, F.d("Dendrite?"), F.a, F.b([["Yes", F.e("Antiviral; no steroid")], ["No", F.d("Plant injury / lenses + severe pain?")]]), F.a, F.b([["Plant", F.e("Fungal — natamycin")], ["Lenses", F.e("Bacterial ± Acanthamoeba")], ["Neither", F.e("Antibiotic drops 1–2-hourly; refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Steroid drops for red eye", "HSV and fungi spread", "Fluorescein first"],
["Eye patch", "Contraindicated (Merck)", "No patch"],
["Antibiotics only after a plant injury", "Fungal missed", "Think natamycin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sign of HSV keratitis?", "Branching dendritic ulcer on fluorescein (Merck).")}
${qa("Intern/MO", "Bhutan STG first step?", "Antibiotic drops 1–2-hourly (or ointment 6×/day) + chloramphenicol ointment at night, refer.")}
${qa("Specialist", "Drug of choice for Fusarium keratitis?", "Natamycin (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §15.4 Corneal ulcer. National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional. Corneal ulcer; Herpes simplex keratitis. Jun 2026. <a href="https://www.merckmanuals.com/professional/eye-disorders/corneal-disorders/corneal-ulcer" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">American Academy of Ophthalmology EyeWiki. Herpes simplex epithelial keratitis. Nov 2026. <a href="https://eyewiki.org/Herpes_Simplex_Virus_Keratitis" target="_blank" rel="noopener">eyewiki.org</a></li>
<li id="ref-4">Centers for Disease Control and Prevention. Clinical overview of Acanthamoeba keratitis. Mar 2025. <a href="https://www.cdc.gov/acanthamoeba/hcp/clinical-overview-acanthamoeba-keratitis/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "§15.4"],
["Merck", "<span class='pass'>Read directly</span>", "Jun 2026"],
["EyeWiki, CDC", "<span class='pass'>Read directly</span>", ""],
["HSV oral treatment doses", "<span class='unv'>Not read</span>", "Sources give duration only"],
["Calculator", "<span class='pass'>Tested</span>", "ulcerplan"]], "qc")}` }
]
});
