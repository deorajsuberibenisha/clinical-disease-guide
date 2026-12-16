/* Blepharitis — NEW (batch N-118, 16 Dec 2026).
   Related: dry-eye, eyelid-disorders, acne-rosacea, seb-napkin-dermatitis, redeye-adult.
   Sources read: Merck Manual Professional, Blepharitis (Jan 2026: acute ulcerative — staphylococcal or HSV/VZV; acute non-ulcerative — allergic/
   atopic, contact; chronic — meibomian gland dysfunction (commonest), seborrhoeic, staphylococcal colonisation, Demodex; rosacea, recurrent
   hordeola/chalazia; secondary dry eye; unilateral with lash loss — exclude eyelid carcinoma; treatment — warm compresses and lid hygiene for all;
   acute ulcerative: antibiotic ointment (bacitracin/polymyxin, erythromycin) or systemic antivirals (aciclovir; famciclovir/valaciclovir for
   VZV); non-ulcerative: avoid trigger, topical steroid (fluorometholone) if > 24 h; chronic: lid scrubs twice daily with dilute baby shampoo
   (2–3 drops in ½ cup warm water), antibiotic ointment if unresponsive after weeks; Demodex: tea tree oil or hypochlorous acid, lotilaner; oral
   tetracycline or azithromycin for refractory). Bhutan NEML 2025: chloramphenicol 0.4% eye drops, bacitracin eye ointment, aciclovir 3% eye
   ointment (DH with ophthalmologist). Marked: doxycycline/azithromycin doses (expert), local practice. */
registerPage({
id: "blepharitis",
title: "Blepharitis",
subtitle: "Inflamed, crusty, itchy eyelid margins. Most cases are chronic and come from blocked meibomian glands, seborrhoea or Demodex mites; they flare and settle for years. Daily warm compresses and lid cleaning are the treatment; antibiotics are add-ons, and a one-sided case with lash loss needs a biopsy.",
age: "All ages", specs: ["eye", "derm", "medicine"],
keywords: ["blepharitis", "eyelid inflammation", "crusty eyelids", "meibomian gland dysfunction", "MGD", "posterior blepharitis", "anterior blepharitis", "seborrhoeic blepharitis", "demodex", "lid hygiene", "lid scrubs", "warm compress", "granulated eyelids"],
related: ["dry-eye", "eyelid-disorders", "acne-rosacea", "seb-napkin-dermatitis", "redeye-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Blepharitis is inflammation of the eyelid margins: itching, burning, redness, crusting (Merck).${r(1)} The most common cause of chronic blepharitis is <b>meibomian gland dysfunction</b>; others are seborrhoeic, staphylococcal and Demodex (Merck).${r(1)} <b>Warm compresses and lid hygiene</b> are the mainstay for every type; add antibiotic ointment if unresponsive, antivirals for herpetic ulcerative disease, and an oral tetracycline or azithromycin for refractory cases (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Feels</h4><p>Itchy, gritty lids.</p></div>
<div><h4>Looks</h4><p>Red rims, crusts.</p></div>
<div><h4>Commonest</h4><p>Meibomian glands.</p></div>
<div><h4>Daily</h4><p>Warm compress + scrub.</p></div>
<div><h4>Add</h4><p>Antibiotic ointment.</p></div>
<div><h4>Red flag</h4><p>One-sided, lash loss.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 has ${dr("chloramphenicol_eye")} 0.4% drops, bacitracin eye ointment and aciclovir 3% eye ointment (district hospitals with an ophthalmologist) ${r(2)}. Smoke from wood stoves (bukhari), dust and dry winter air worsen lid and dry-eye symptoms ${LB.loc()}. Lid hygiene with boiled-and-cooled water and baby shampoo costs almost nothing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "Cause", "Clue"], [
["Acute ulcerative", "Staphylococcus; HSV, VZV", "Crusts (bacterial); clear discharge, vesicles (viral) (Merck)"],
["Acute non-ulcerative", "Allergy, atopy, contact (new drops)", "Intense itch, swelling (Merck)"],
["Chronic — meibomian gland dysfunction", "Thick waxy meibum", "Capped gland orifices, frothy tears; rosacea (Merck)"],
["Chronic — seborrhoeic", "Seborrhoeic dermatitis", "Greasy scales, scalp/face dandruff (Merck)"],
["Chronic — Demodex", "Lash mites", "Cylindrical collarettes at lash base (Merck; collarette sign expert)"]])}
` },

{ id: "patho", title: "Pathophysiology", html: `<p>Meibomian glands make the lipid layer that slows tear evaporation; abnormal, inspissated meibum blocks the orifices → evaporative dry eye, inflammation and bacterial overgrowth (Merck).${r(1)} Many patients have coexisting rosacea and recurrent styes or chalazia (Merck).${r(1)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Oral antibiotics", "Doxycycline low dose for weeks", "Azithromycin short course", "Either for refractory MGD/rosacea (Merck); doses expert"],
["Topical steroids", "Short course for flares", "Avoid — IOP, infection", "Only short, specialist-guided " + LB.exp()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Itching, burning, grittiness, red swollen lid margins, crusts and scales on lashes, worse on waking (Merck).</li>
<li>Watery or dry eyes, light sensitivity, recurrent styes/chalazia (Merck).</li>
<li>Chronic: lash loss, misdirected lashes, thickened lid margins ${LB.exp()}.</li>
</ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Distinguish"], [
["Conjunctivitis", "Conjunctiva red, discharge; lid margins normal"],
["Eyelid carcinoma (sebaceous, BCC)", "Unilateral, lash loss, persistent — biopsy (Merck)"],
["Contact dermatitis", "Eyelid skin eczema after new product (Merck)"],
["Pubic lice on lashes", "Lice and nits on lashes"],
["Dry eye", "Often coexists"]])}
` },

{ id: "invest", title: "Investigations", html: `${tbl(["Test", "When"], [
["None", "Diagnosis by history and lid examination (Merck)"],
["Lash epilation microscopy", "Suspected Demodex " + LB.exp()],
["Swab", "Severe ulcerative or unresponsive " + LB.exp()],
["Biopsy", "Unilateral, lash loss, chronic (Merck)"]])}` },

{ id: "staging", title: "Blepharitis plan", html: `
<p>Pick the presentation and tick the features to get a stepwise plan (Merck).</p>
<div class="calc" data-calc="blephplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Warm compresses</b> 5–10 min once or twice daily (melts meibum), then gentle lid massage (Merck; duration expert).</li>
<li><b>Lid scrubs</b> twice daily: cotton bud dipped in 2–3 drops of baby shampoo in ½ cup of warm water (Merck).</li>
<li>Unresponsive after weeks: antibiotic ointment (bacitracin/polymyxin, erythromycin) to lid margins at night (Merck).</li>
<li>Demodex: tea-tree oil lid wipes or hypochlorous acid; lotilaner where available (Merck).</li>
<li>Refractory MGD/rosacea: oral ${dr("doxycycline")} or ${dr("azithromycin")} (Merck).</li>
<li>Artificial tears for associated dry eye ${LB.exp()}; treat scalp seborrhoea and rosacea (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
["Bacitracin / erythromycin eye ointment", "To lid margin at night, 2–4 weeks", "Merck; NEML bacitracin"],
[dr("chloramphenicol_eye") + " 0.4%", "QDS for acute bacterial", LB.exp()],
[dr("aciclovir"), "Oral for HSV ulcerative", "Merck; dose per herpes guidance"],
[dr("doxycycline"), "50–100 mg daily 6–12 weeks", "Refractory; not < 8 y or pregnancy " + LB.exp()],
[dr("azithromycin"), "500 mg day 1 then 250 mg × 4, or weekly pulses", LB.exp()],
["Fluorometholone 0.1%", "Short course if non-ulcerative swelling > 24 h", "Merck; specialist"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Blepharokeratoconjunctivitis can scar the cornea — refer if photophobia " + LB.exp() + "; erythromycin instead of doxycycline"],
["Pregnancy", "No tetracyclines " + LB.exp()],
["Contact lens users", "Pause lenses during flares " + LB.exp()],
["Before cataract surgery", "Treat first (infection risk) " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Older adult, one lid, lashes falling out", "Biopsy — sebaceous carcinoma (Merck)"],
["Recurrent chalazia", "Treat underlying MGD/rosacea"],
["Child with red eye and photophobia", "Corneal involvement — ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Styes, chalazia", "Merck"],
["Dry eye, keratitis, corneal ulcer", LB.exp()],
["Lash loss/misdirection (trichiasis)", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Explain that it is chronic and controllable, not curable; lid hygiene continues long-term (Merck).${r(1)} Review at 4–6 weeks; refer if vision drops, pain or photophobia, or unilateral ${LB.exp()}.</p>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Red crusty lid margins", [F.s("Warm compress + lid scrubs"), F.a, F.d("Better in 4 weeks?"), F.a, F.b([["Yes", F.e("Continue hygiene")], ["No", F.e("Antibiotic ointment → oral doxy/azithro")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Antibiotic drops only", "Glands stay blocked", "Warm compress + scrubs (Merck)"],
["Long steroid drops", "Glaucoma, infection", "Short, specialist " + LB.exp()],
["Missing unilateral tumour", "Sebaceous carcinoma", "Biopsy (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of chronic blepharitis?", "Meibomian gland dysfunction (Merck).")}
${qa("Intern/MO", "Lid scrub recipe?", "2–3 drops baby shampoo in ½ cup warm water, twice daily (Merck).")}
${qa("Specialist", "Unilateral blepharitis with madarosis?", "Biopsy — eyelid carcinoma (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Blepharitis (Jan 2026). <a href="https://www.merckmanuals.com/professional/eye-disorders/eyelid-and-lacrimal-disorders/blepharitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. National Essential Medicines List 2025 — chloramphenicol 0.4% eye drops, bacitracin eye ointment, aciclovir 3% eye ointment.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck blepharitis", "<span class='pass'>Read directly</span>", "Types, treatment"],
["Bhutan NEML 2025", "<span class='pass'>Read directly</span>", "Eye preparations"],
["Calculator", "<span class='pass'>Tested</span>", "blephplan"]], "qc")}` }
]
});
