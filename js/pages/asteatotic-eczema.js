/* Asteatotic eczema (xerosis, eczema craquelé, winter itch) — NEW (batch N-113, 14 Dec 2026).
   Related: eczema, generalised-pruritus, ichthyosis, nummular-dermatitis, stasis-dermatitis, older-people-health, thyroid-adult.
   Sources read: DermNet NZ Asteatotic eczema (water loss from stratum corneum; low humidity — winter, altitude, heaters; excessive bathing,
   soaps; mostly older people; ichthyosis; hypothyroidism, malnutrition, weight loss, lymphoma; retinoids, diuretics, kinase inhibitors;
   crazy-paving shins; can generalise; TFT if hypothyroid features; investigate if recent onset with systemic symptoms; bathe less, cream
   cleanser, avoid direct heat; thick emollients several times daily; mild steroid for a few days; recurs). Bhutan STG 2024 eczema chapter
   (KMnO4 soaks for weeping; triamcinolone 0.1% ointment; ointments for chronic; moisturise with petroleum gel; daily bathing advice).
   NEML 2025: white soft paraffin, hydrocortisone 1%, betamethasone, clobetasol, mupirocin, cloxacillin (checked). Marked: bukhari/altitude
   context, humidification (expert/local). No image used. */
registerPage({
id: "asteatotic-eczema",
title: "Asteatotic eczema (dry skin eczema, winter itch)",
subtitle: "In a Bhutanese winter, older people sitting by the bukhari and bathing in hot water develop dry, cracked, itchy shins that look like crazy paving. It is eczema from dry skin. Less soap, less heat and lots of paraffin cures it within days.",
age: "Mostly older adults", specs: ["derm", "medicine"],
keywords: ["asteatotic eczema", "eczema craquele", "xerosis", "xerotic eczema", "dry skin", "winter itch", "cracked skin shins", "elderly itch", "bukhari skin", "emollient"],
related: ["eczema", "generalised-pruritus", "ichthyosis", "nummular-dermatitis", "stasis-dermatitis", "older-people-health", "thyroid-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Dermatitis from <b>dry skin</b>: crazy-paving cracks on the shins, mainly in older people (DermNet).${r(1)} Causes: low humidity, heaters, hot baths and soap; also hypothyroidism, malnutrition, lymphoma, diuretics, retinoids (DermNet).${r(1)} Treatment: thick emollients several times daily, mild steroid for a few days, stop soap (DermNet; Bhutan STG).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Shins.</p></div>
<div><h4>Look</h4><p>Crazy paving.</p></div>
<div><h4>When</h4><p>Winter.</p></div>
<div><h4>Cause</h4><p>Soap, heat.</p></div>
<div><h4>Treat</h4><p>Paraffin.</p></div>
<div><h4>Check</h4><p>Thyroid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Winter at altitude, wood-burning bukharis and hot-stone baths (dotsho) dry the skin ${LB.loc()}. The Bhutan STG eczema chapter advises frequent moisturising with petroleum gel, ointments for chronic eczema and KMnO4 soaks for weeping eczema ${r(2)}. NEML has white soft paraffin 1 kg jars — cheap and effective ${r(2)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (DermNet)", html: `
${tbl(["Feature", "Detail"], [
["Skin", "Dry, scaly, diamond-shaped plates with red fissures"],
["Site", "Shins first; arms, trunk"],
["Symptom", "Itch, stinging"],
["Severe", "Generalised redness, swelling, blisters, autosensitisation"]])}
` },

{ id: "patho", title: "Cause", html: `
${F.chart("Mechanism (DermNet)", [F.e("Ageing skin, less sebum + low humidity + hot water/soap"), F.a, F.e("Water loss from stratum corneum"), F.a, F.e("Cracks → inflammation (eczema)")])}
` },

{ id: "conflicts", title: "Where advice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Bathing", "Daily bathing (STG general eczema)", "Bathe less (DermNet)", "Short lukewarm baths without soap, then emollient"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Bathing habits, soap, heater, season, occupation ${LB.exp()}.</li>
<li>Drugs (diuretics, retinoids), thyroid symptoms, weight loss (DermNet).</li>
<li>Skin: crazy paving, infection, venous changes.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Stasis dermatitis", "Varicose veins, oedema, haemosiderin (see stasis-dermatitis)"],
["Nummular dermatitis", "Coin-shaped plaques (see nummular-dermatitis)"],
["Ichthyosis", "Lifelong, fish-scale (see ichthyosis)"],
["Scabies", "Burrows, family itch"],
["Systemic pruritus", "Itch without rash (see generalised-pruritus)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["None", "Typical (DermNet)"],
["TSH", "Hypothyroid features (DermNet)"],
["FBC, LFT, renal, CXR", "Recent onset + weight loss/fever (DermNet)"]])}
` },

{ id: "staging", title: "Dry skin eczema tool", html: `
<p>Enter age and appearance and tick features: the tool builds a care plan (DermNet; Bhutan STG).</p>
<div class="calc" data-calc="xerosiscare"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Short lukewarm baths, no soap; emollient as soap substitute (DermNet) ${r(1)}.</li>
<li>Thick emollient (white soft paraffin) 2–3 times daily (DermNet; Bhutan STG).</li>
<li>Red/inflamed: hydrocortisone 1% or moderate steroid ointment for 1–2 weeks (DermNet; Bhutan STG).</li>
<li>Avoid direct heat; humidify room ${LB.exp()}.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
["White soft paraffin", "Several times daily", "NEML"],
["Hydrocortisone 1% cream", "Mild inflammation", "NEML"],
["Betamethasone / triamcinolone 0.1% ointment", "Moderate inflammation 1–2 weeks", "Bhutan STG"],
[dr("mupirocin"), "Localised infection", "NEML"],
[dr("cloxacillin"), "Spreading infection", "NEML"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Older people", "Most affected; help applying emollient (DermNet)"],
["Diabetes", "Cracks → infection " + LB.exp()],
["Children", "Think atopic eczema"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["78-year-old with itchy shins every winter, sits by the bukhari", "Soap-free, paraffin, steroid 1 week"],
["New generalised dry scaling with weight loss", "Investigate for lymphoma"],
["On furosemide with xerosis", "Emollient; review diuretic"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Secondary infection, cellulitis", LB.exp()],
["Generalised eczema (autosensitisation)", "DermNet"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Continue emollient through winter; recurs if stopped (DermNet).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dry itchy shins", [F.s("Crazy-paving dry skin?"), F.a, F.e("Soap-free, emollient, mild steroid"), F.a, F.d("Systemic symptoms or no response?"), F.a, F.b([["Yes", F.e("TSH, FBC, LFT; review drugs")], ["No", F.e("Continue emollient")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antihistamine only", "Skin still dry", "Emollient"],
["Thin lotion", "Too little lipid", "Ointment/paraffin"],
["Potent steroid long-term", "Atrophy", "Short course"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical site?", "Shins (DermNet).")}
${qa("Intern/MO", "First-line treatment?", "Emollients several times daily, stop soap (DermNet).")}
${qa("Specialist", "When investigate?", "Recent onset with weight loss/fever — lymphoma, malnutrition (DermNet).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">DermNet NZ. Asteatotic eczema. <a href="https://dermnetnz.org/topics/asteatotic-eczema" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, Eczema; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["DermNet", "<span class='pass'>Read directly</span>", "Causes, treatment"],
["Bhutan STG eczema, NEML", "<span class='pass'>Read</span>", "Emollient, steroids"],
["Bukhari/altitude, humidification", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "xerosiscare"]], "qc")}` }
]
});
