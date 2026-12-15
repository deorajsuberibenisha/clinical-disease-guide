/* Perioral (periorificial) dermatitis — NEW (batch N-113, 14 Dec 2026).
   Related: acne-rosacea, seb-napkin-dermatitis, eczema, melasma, photodermatoses.
   Sources read: Merck Manual Professional, Perioral dermatitis (Sept 2026: papulopustular facial eruption resembling acne/rosacea starting
   around the mouth; triggers — glucocorticoids by any route, fluoride in toothpaste/water, occlusive emollients, UV/wind/heat; hormonal factors;
   mainly women of childbearing age and children; starts at nasolabial folds, spares a zone around the vermilion border; can spread periorbitally;
   clinical diagnosis — no comedones (vs acne), rosacea lacks perioral/periocular lesions; exclude seborrhoeic and contact dermatitis; treatment —
   avoid triggers, topical erythromycin 2% or metronidazole 0.75% BD, oral tetracyclines (doxycycline/minocycline 50–100 mg BD) 4 weeks then
   taper, antibiotics usually can stop; pimecrolimus > 2 y; isotretinoin for granulomatous). DermNet NZ Periorificial dermatitis (wean steroids
   via lower potency; medically necessary inhaled/nasal steroids continue; children 7 months–13 years; childhood granulomatous variant; occlusive
   paraffin emollients and physical sunscreens). Bhutan STG 2024: no section; NEML 2025 has doxycycline 100 mg, erythromycin 250 mg tablet,
   metronidazole 400 mg tablet, tacrolimus 0.1% ointment; no topical metronidazole/erythromycin (checked). Marked: Bhutan context, durations. No image used. */
registerPage({
id: "perioral-dermatitis",
title: "Perioral dermatitis",
subtitle: "Small red bumps and pustules around the mouth, nose or eyes — often in a young woman or child who has been putting steroid cream on the face. The steroid makes it look better for a few days and worse in the long run. Stopping it, plus a few weeks of antibiotic, clears it.",
age: "Women 16–45, children 7 months–13 years", specs: ["derm"],
keywords: ["perioral dermatitis", "periorificial dermatitis", "periorbital dermatitis", "steroid-induced rosacea", "rash around mouth", "topical steroid abuse face", "fairness cream steroid", "granulomatous perioral dermatitis", "red bumps around mouth"],
related: ["acne-rosacea", "seb-napkin-dermatitis", "eczema", "melasma", "photodermatoses"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Papulopustular facial rash starting at the nasolabial folds, <b>sparing the lip border</b> (Merck).${r(1)} Main trigger: <b>steroids</b> (creams, inhalers, nasal sprays), also fluoride toothpaste and heavy emollients (Merck).${r(1)} Stop triggers; topical metronidazole or erythromycin; <b>doxycycline 4 weeks then taper</b> if moderate (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Where</h4><p>Mouth, nose, eyes.</p></div>
<div><h4>Clue</h4><p>Spares lip rim.</p></div>
<div><h4>Trigger</h4><p>Steroid cream.</p></div>
<div><h4>No</h4><p>Comedones.</p></div>
<div><h4>Treat</h4><p>Stop, doxycycline.</p></div>
<div><h4>Expect</h4><p>Rebound flare.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section ${r(3)}. Steroid-containing 'fairness' and mixed creams (clobetasol/betamethasone with antifungal and antibiotic) are sold over the counter across the border and used on faces ${LB.loc()}. NEML 2025 has ${dr("doxycycline")} 100 mg, ${dr("erythromycin")} tablets and tacrolimus 0.1% ointment, but no topical metronidazole or erythromycin ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Features (Merck)", html: `
${tbl(["Feature", "Detail"], [
["Lesions", "1–2 mm red papules, pustules, fine scale; burning more than itch"],
["Distribution", "Nasolabial folds → perioral; spares vermilion border; perinasal, periorbital"],
["Who", "Women of childbearing age; children"],
["Course", "Chronic, relapsing while trigger continues"]])}
` },

{ id: "patho", title: "Cause", html: `
${F.chart("Triggers (Merck; DermNet)", [F.e("Topical/inhaled/nasal/systemic steroids, fluoride, occlusive emollients, UV, hormones"), F.a, F.e("Skin barrier dysfunction + follicular inflammation"), F.a, F.e("Steroid suppresses then rebounds → dependence")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Stopping potent steroid", "Stop at once", "Step down via hydrocortisone", "Step down if potent, long use (DermNet)"],
["Oral antibiotic length", "4 weeks", "8–12 weeks", "4 weeks then taper (Merck)"]])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Ask about every product on the face: steroid/'fairness'/mixed creams, inhaler spacer mask, nasal spray, toothpaste, moisturiser, sunscreen (Merck) ${r(1)}.</li>
<li>Look for lip-border sparing, periocular papules, absence of comedones.</li>
<li>Children: often after a steroid for eczema or inhaled steroid via mask (DermNet) ${r(2)}.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Acne", "Comedones, also forehead/back (see acne-rosacea)"],
["Rosacea", "Older, flushing, central face, no perioral (Merck)"],
["Seborrhoeic dermatitis", "Greasy scale eyebrows, nasolabial (see seb-napkin-dermatitis)"],
["Contact dermatitis", "Itch, matches product"],
["Lip-licking dermatitis", "Includes the lip border " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `<p>Clinical diagnosis; biopsy rarely needed (Merck) ${r(1)}.</p>` },

{ id: "staging", title: "Perioral dermatitis tool", html: `
<p>Enter age and severity and tick features: the tool gives the differential and a treatment plan (Merck; DermNet).</p>
<div class="calc" data-calc="perioderm"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Zero therapy: stop all face creams, wash with water only; non-fluoride toothpaste (Merck).</li>
<li>Potent steroid used for months: switch to hydrocortisone 1% for 1–2 weeks then stop (DermNet) ${r(2)}.</li>
<li>Mild: topical metronidazole 0.75% or erythromycin 2% BD (Merck).</li>
<li>Moderate–severe: ${dr("doxycycline")} 50–100 mg BD for 4 weeks then taper (Merck).</li>
<li>Children &lt; 8 y and pregnancy: topical therapy, oral ${dr("erythromycin")} if needed ${LB.exp()}.</li>
<li>Topical tacrolimus/pimecrolimus as steroid-sparing (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("doxycycline"), "50–100 mg BD × 4 weeks, taper", "Not < 8 y, pregnancy (Merck)"],
[dr("erythromycin"), "250 mg QID (adult)", "Children, pregnancy " + LB.exp()],
["Metronidazole 0.75% gel", "BD", "Not on NEML"],
["Tacrolimus 0.1% ointment", "BD", "NEML; burning initially"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Steroid for eczema; granulomatous variant (DermNet)"],
["Asthma on inhaled steroid", "Continue inhaler; rinse face after mask (DermNet)"],
["Pregnancy", "No tetracyclines"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["22-year-old using a 'fairness' cream for a year, flare when stopped", "Explain rebound; hydrocortisone step-down; doxycycline"],
["4-year-old on nebulised steroid with periocular papules", "Continue nebuliser; wash face; topical therapy"],
["Patient demands steroid because it 'works'", "Explain dependence"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Steroid dependence, skin atrophy, telangiectasia", LB.exp()],
["Granulomatous variant, scarring rare", "DermNet"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review at 4–6 weeks ${LB.exp()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Perioral rash", [F.s("Comedones?"), F.a, F.b([["Yes", F.e("Acne")], ["No", F.d("Spares lip rim, papulopustules?")]]), F.a, F.b([["Yes", F.e("Stop steroids; topical ± doxycycline")], ["No", F.e("Consider seborrhoeic/contact")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Prescribing a steroid cream", "Worsens it", "Ask about creams"],
["Not warning about rebound", "Patient restarts steroid", "Warn"],
["Doxycycline for a 5-year-old", "Teeth staining", "Erythromycin"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic distribution?", "Perioral, sparing vermilion border (Merck).")}
${qa("Intern/MO", "Most important trigger?", "Topical steroids (Merck).")}
${qa("Specialist", "Oral regimen?", "Doxycycline 50–100 mg BD 4 weeks then taper (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Perioral dermatitis (Sept 2026). <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/acne-and-related-disorders/perioral-dermatitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">DermNet NZ. Periorificial dermatitis. <a href="https://dermnetnz.org/topics/periorificial-dermatitis" target="_blank" rel="noopener">dermnetnz.org</a></li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck, DermNet", "<span class='pass'>Read directly</span>", "Triggers, treatment"],
["NEML 2025", "<span class='pass'>Checked</span>", "No topical metronidazole"],
["Durations, child/pregnancy choices, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "perioderm"]], "qc")}` }
]
});
