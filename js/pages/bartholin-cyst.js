/* Bartholin gland cyst and abscess. NEW disease (batch N-39, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Bartholin gland cyst and abscess (Kilpatrick, Oct 2025/Feb 2026: glands at about
   4 and 8 o'clock posterolateral to the introitus; duct obstruction → mucus cyst; ~3% of women, usually in their 20s; abscess — severe
   pain, tender, red, sometimes fever, cellulitis; MRSA increasingly common, rarely gonorrhoea; diagnosis by examination; culture
   abscess contents, test discharge for STIs; biopsy if solid or fixed mass or no response, some experts biopsy ≥ 40 or postmenopausal;
   asymptomatic cysts need no treatment; sitz baths for mild symptoms; simple drainage recurs — Word catheter 4–6 weeks or
   marsupialization; abscess → incision and drainage, usually Word catheter; antibiotics only if cellulitis, systemic signs, recurrent
   abscess or MRSA risk — TMP-SMX ± amoxicillin-clavulanate, or TMP-SMX + metronidazole; admit for IV antibiotics if poorly controlled
   diabetes or immunocompromise; recurrence about 7–9% after Word catheter or marsupialization; excision for recurrence or suspected
   carcinoma). Karabük et al., J Turk Ger Gynecol Assoc 2022 (full text PMC9161003: ~2% of women; Word catheter 5.5 cm 15 Fr with 3 cm
   balloon, day case, left 4–6 weeks; literature recurrence 2–25% marsupialization, 3–17% Word catheter; their cohort 8.3% vs 18.8%,
   higher satisfaction with marsupialization). Bhutan: STG 2024 no section. NEML 2025: cotrimoxazole, amoxicillin + clavulanic acid,
   metronidazole 400 mg, ibuprofen, paracetamol. */
registerPage({
id: "bartholin-cyst",
title: "Bartholin Gland Cyst and Abscess",
subtitle: "A swelling in the lower part of one labium, beside the vaginal opening, from a blocked Bartholin duct. Painless cysts need no treatment. A hot, very tender swelling is an abscess and needs incision and drainage with a Word catheter or marsupialization — simple lancing tends to recur. Antibiotics only for cellulitis, fever, recurrence or MRSA risk. A solid or fixed lump, especially at 40 or older, needs biopsy",
age: "Women, mostly of reproductive age", specs: ["obg", "surg", "emerg"],
keywords: ["Bartholin cyst", "Bartholin abscess", "Bartholin gland", "vulval swelling", "vulvar cyst", "labial lump", "labial abscess", "Word catheter", "marsupialization", "marsupialisation", "greater vestibular gland", "painful lump vagina", "sitz bath"],
related: ["sti-adult", "pid-adult", "ssti-adult", "perianal-abscess", "fungal-skin"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The two Bartholin glands sit deep at about the <b>4 and 8 o'clock</b> positions of the vaginal opening and make lubricating mucus. A blocked duct fills the gland with mucus (a cyst); infection turns it into an abscess (Merck).${r(1)}</p>
<div class="glance">
<div><h4>How common</h4><p>About 2–3% of women, mostly in their 20s (Merck; Karabük).</p></div>
<div><h4>Cyst</h4><p>Painless, one-sided lump at the lower vaginal opening; may cause discomfort when sitting, walking or with sex.</p></div>
<div><h4>Abscess</h4><p>Severe pain, red, hot, tender swelling; sometimes fever.</p></div>
<div><h4>Treat</h4><p>No-symptom cyst: leave. Abscess: <b>incision and drainage + Word catheter</b> or marsupialization.</p></div>
<div><h4>Antibiotics</h4><p>Only if cellulitis, fever, recurrent abscess or MRSA risk.</p></div>
<div><h4>Biopsy</h4><p>Solid, fixed or non-healing mass; consider at age ≥ 40 or after menopause.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no Bartholin section. Drainage and marsupialization can be done at district hospitals with a gynaecologist or trained medical officer; a Word catheter may not be stocked, so marsupialization is often the practical choice. NEML 2025 has <b>cotrimoxazole</b>, <b>amoxicillin–clavulanic acid</b> and <b>metronidazole</b> for the antibiotic regimens Merck lists. Test for gonorrhoea and chlamydia where available. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Anatomy and causes", html: `
${tbl(["Point", "Detail (Merck)"], [
["Gland", "Small, normally not palpable, deep in the posterolateral introitus"],
["Duct", "Opens into the vestibule; blockage → mucus collects → cyst"],
["Abscess", "Infection of a cyst or the gland; mixed bacteria; MRSA increasingly common; rarely gonorrhoea"],
["Age", "Most in the 20s; less likely with ageing"],
["Cancer", "Bartholin gland carcinoma is rare; risk factors unknown"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("From blocked duct to abscess", [F.s("Duct opening blocked"), F.a, F.e("Mucus builds up → cyst (often painless)"), F.a, F.e("Infection → abscess: pain, redness, pus"), F.a, F.d("Drained with a lasting opening?"), F.a, F.b([["Yes", F.ok("Word catheter or marsupialization — lower recurrence")], ["No (simple lancing)", F.e("Opening seals → cyst refills")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Karabük 2022", "This guide"], [
["Word catheter vs marsupialization", "Either; recurrence about 7–9%", "Recurrence 8.3% marsupialization vs 18.8% Word catheter; better satisfaction with marsupialization", "Either; marsupialization when no catheter is available or after recurrence"],
["Routine antibiotics after drainage", "Not needed unless risk factors", "—", "Not routine"],
["Biopsy by age", "Some experts at ≥ 40 or postmenopausal", "—", "Biopsy any solid/fixed mass; consider at ≥ 40"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Type", "Features (Merck)"], [
["Cyst", "Usually painless, one-sided, palpable near the vaginal opening; labial swelling and asymmetry; large cysts cause pressure, pain with sex, sitting or walking"],
["Abscess", "Severe vulval pain, tender red swelling, sometimes fever; surrounding cellulitis; vaginal discharge may be present"],
["Suspicious for cancer", "Solid or fixed mass, no response to treatment, older or postmenopausal woman"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Skin abscess or infected hair follicle", "Higher on the labium majus, in hair-bearing skin"],
["Sebaceous or epidermal cyst", "Superficial, in the skin of the labia"],
["Inguinal hernia or hydrocele of the canal of Nuck", "Upper labium, reducible or cough impulse"],
["Lipoma, leiomyoma", "Firm, slow-growing, solid"],
["Vulval or Bartholin gland cancer", "Hard, fixed, ulcerated, older woman — biopsy"],
["Genital herpes, syphilis", "Ulcers rather than a swelling"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is by <b>examination</b> (Merck).${r(1)}</li>
<li><b>Culture pus</b> from an abscess (Merck).</li>
<li>Test discharge for <b>sexually transmitted infections</b> (gonorrhoea, chlamydia) when present.</li>
<li><b>Biopsy</b> if the mass is solid or fixed, does not respond to treatment, or (some experts) in women ≥ 40 or postmenopausal (Merck).</li>
<li>Blood glucose in a recurrent or severe abscess (diabetes changes management).</li>
</ul>
` },

{ id: "staging", title: "Bartholin plan tool", html: `
<p>Choose the findings; the tool suggests a plan based on Merck.</p>
<div class="calc" data-calc="bartplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Cyst</h4>
<ul>
<li><b>No symptoms</b>: no treatment. Long-standing unchanged cysts do not need biopsy or removal (Merck).${r(1)}</li>
<li><b>Mild symptoms</b>: warm sitz baths may let it settle.</li>
<li><b>Persistent symptoms</b>: a procedure that leaves a lasting opening, because simple drainage often recurs.</li>
</ul>
<h4>Abscess</h4>
<ol>
<li>Analgesia (paracetamol, ibuprofen).</li>
<li><b>Incision and drainage</b> on the inner (vestibular) side, usually with a <b>Word catheter</b>: a 15 Fr balloon catheter inflated in the cavity and left <b>4–6 weeks</b> so a permanent opening forms (Merck; Karabük).${r(2)}</li>
<li>Or <b>marsupialization</b>: the cyst wall edges are stitched to the skin to keep it open.</li>
<li><b>Antibiotics</b> only if cellulitis around the gland, fever or other systemic signs, recurrent abscess, or MRSA risk (Merck).</li>
<li><b>Admit for IV antibiotics</b> if diabetes is poorly controlled or the woman is immunocompromised (Merck).</li>
</ol>
<h4>Recurrence</h4>
<p>About 7–9% recur after a Word catheter or marsupialization (Merck); published ranges are wider (Karabük). Recurrent cysts or abscesses, or suspected carcinoma, may need <b>excision of the gland</b> (Merck).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use (Merck)", "Notes"], [
[dr("cotrimoxazole") + " (NEML)", "Covers MRSA; with or without amoxicillin–clavulanate, or with metronidazole", "Avoid in sulfonamide allergy"],
[dr("coamoxiclav") + " (NEML)", "With cotrimoxazole when antibiotics are needed", "Gut upset"],
[dr("metronidazole") + " (NEML)", "With cotrimoxazole (anaerobic cover)", "No alcohol"],
[dr("paracetamol") + ", " + dr("ibuprofen"), "Pain", "Before and after drainage"]])}
<p>Doses: see each drug card. Treat a confirmed sexually transmitted infection and the partner according to the STI page.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Age ≥ 40 or postmenopausal", "New cysts are less expected; some experts biopsy (Merck)"],
["Pregnancy", "Drainage can be done; choose pregnancy-safe antibiotics and analgesics"],
["Diabetes, immunocompromise", "Admit for IV antibiotics if poorly controlled (Merck)"],
["Girls before puberty", "Bartholin cysts are rare; examine for other causes"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Third abscess on the same side in a year", "Marsupialization or gland excision; check glucose; antibiotics (recurrent)"],
["55-year-old with a hard, fixed labial lump", "Biopsy for carcinoma before any drainage"],
["Abscess with spreading redness and fever in a woman with HbA1c 11%", "Drain and admit for IV antibiotics"],
["No Word catheter in stock", "Marsupialization rather than simple lancing"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Recurrence of cyst or abscess</li><li>Cellulitis and spreading infection</li><li>Bleeding or haematoma after excision</li><li>Pain with sex</li><li>Missed Bartholin gland carcinoma (rare)</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>After a Word catheter, review to remove it at 4–6 weeks (Merck; Karabük). Advise return if the swelling recurs. Review biopsy and culture results; treat any STI and the partner.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Bartholin cyst", src: "images/bartholin-cyst.svg", mod: "Diagram", ctx: "Vulva viewed from below", loc: "Lower (posterior) part of one side of the vaginal opening", find: "Round swelling distorting the lower labium on one side; a probe points to it", interp: "Typical site of a Bartholin cyst at the 4 or 8 o'clock position; the inner vestibular side is the usual drainage site", by: "Hariadhi", page: "https://commons.wikimedia.org/wiki/File:Bartholin_cyst_svg_hariadhi.svg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swelling at the lower vaginal opening", [F.d("Solid, fixed, or age ≥ 40/postmenopausal?"), F.a, F.b([["Yes", F.e("Biopsy (rule out carcinoma)")], ["No", F.d("Painful, red, hot?")]]), F.a, F.b([["No (cyst)", F.ok("No symptoms: leave · mild: sitz baths · persistent: Word catheter or marsupialization")], ["Yes (abscess)", F.e("Incision and drainage + Word catheter or marsupialization; culture")]]), F.a, F.d("Cellulitis, fever, recurrence or MRSA risk?"), F.a, F.b([["Yes", F.e("Oral antibiotics; IV if poorly controlled diabetes or immunocompromised")], ["No", F.ok("No antibiotics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Simple stab incision only", "Opening closes; cyst returns", "Word catheter or marsupialization"],
["Antibiotics alone for an abscess", "Pus needs drainage", "Drain"],
["Draining a hard mass in an older woman", "Missed carcinoma", "Biopsy"],
["Routine antibiotics after every drainage", "Unnecessary", "Only with risk factors (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where are the Bartholin glands?", "Posterolateral to the vaginal opening, at about 4 and 8 o'clock.")}
${qa("Intern/MO", "Why is simple incision not enough?", "The opening seals and the cyst recurs; a lasting opening is needed (Word catheter or marsupialization).")}
${qa("Intern/MO", "How long is a Word catheter left in?", "4–6 weeks.")}
${qa("Specialist", "When is antibiotic therapy indicated after drainage?", "Cellulitis, systemic signs, recurrent abscess or MRSA risk; IV if poorly controlled diabetes or immunocompromise.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kilpatrick C. Bartholin gland cyst and Bartholin gland abscess. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/benign-gynecologic-lesions/bartholin-gland-cysts" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Karabük E, Aygün EG, et al. Marsupialization versus Word catheter in the treatment of Bartholin cyst or abscess: retrospective cohort study. J Turk Ger Gynecol Assoc 2022;23(2):71-74. <a href="https://doi.org/10.4274/jtgga.galenos.2022.2022-1-6" target="_blank" rel="noopener">doi:10.4274/jtgga.galenos.2022.2022-1-6</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Full chapter"],
["Karabük 2022", "<span class='pass'>Read directly</span>", "Full text PMC9161003"],
["Word catheter 4–6 weeks", "<span class='pass'>2 sources</span>", "Merck + Karabük"],
["Recurrence figures", "<span class='pass'>2 sources</span>", "Merck 7–9%; Karabük 8.3%/18.8% and literature ranges"],
["Antibiotic doses", "<span class='unv'>Not read</span>", "Regimens from Merck; doses on drug cards"],
["Bhutan Word catheter availability", "<span class='unv'>Not read</span>", "Local stock not confirmed"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "bartplan"]], "qc")}` }
]
});
