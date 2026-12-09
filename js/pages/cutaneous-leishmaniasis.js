/* Cutaneous leishmaniasis (incl. mucosal leishmaniasis and PKDL). NEW disease (batch N-55, 9 Dec 2026). Visceral disease: kala-azar page.
   Sources read: Bhutan STG 2024 §8.3.2 Kala azar/leishmaniasis (sandfly; bed nets, spraying; refer to national guideline);
   NEML 2025: amphotericin B liposomal; no antimony, miltefosine or paromomycin cream listed. WHO Leishmaniasis fact sheet (Jan 2023:
   CL 600,000–1 million new cases a year, ~200,000 reported; ~95% of CL in the Americas, Mediterranean, Middle East, central Asia;
   SE Asia mainly VL but also endemic for CL; female phlebotomine sandflies; > 90% of mucocutaneous cases in Bolivia, Brazil, Ethiopia,
   Peru; PKDL in 5–10% of kala-azar patients in the Indian subcontinent, 6 months to ≥ 1 year after cure; serology of limited value in
   CL; vector control, nets). Merck Manual Professional, Leishmaniasis (Sept 2025, updated Oct 2026: L. major, aethiopica, tropica in
   Old World; L. donovani causes CL in Sri Lanka; lesion weeks–months after bite; papule/nodule enlarges, ulcerates, raised red
   border; painless; heals over months leaving depressed scar; mucosal disease from Viannia species months–years later; PKDL India/
   Nepal/Bangladesh 2–7 years after therapy; diagnosis — Giemsa smears, biopsy, culture, PCR from punch biopsy/aspirate/touch prep;
   small self-healing lesions not from mucosal species can be observed; systemic treatment for mucosal species, multiple/large/
   disfiguring lesions or impaired immunity; topical paromomycin 15% + methylbenzethonium 12%; heat and cryotherapy for small
   lesions; liposomal amphotericin in pregnancy; DEET, permethrin nets). CDC Clinical care of leishmaniasis (Mar 2024: not all CL
   needs treatment; reasons to treat — face, ears, near joints, large/persistent, mucosal risk; cryotherapy, thermotherapy, topical
   paromomycin, intralesional antimony — no standard regimen; pentavalent antimony 20 mg Sb/kg/day IV/IM × 20 days for CL;
   miltefosine ≥ 12 years and ≥ 30 kg: 30–44 kg 50 mg BID, ≥ 45 kg 50 mg TID × 28 days, contraindicated in pregnancy, contraception
   5 months after; liposomal amphotericin 3 mg/kg/day × 6–10+ doses (not FDA approved for CL); fluconazole 200 mg daily × 6 weeks
   for L. major (mixed results); ketoconazole 600 mg × 28 days; itraconazole 200 mg BID × 28 days). */
registerPage({
id: "cutaneous-leishmaniasis",
title: "Cutaneous Leishmaniasis (incl. PKDL)",
subtitle: "A sandfly-borne parasite infection of the skin: a painless lump at the bite slowly turns into an ulcer with a raised red rim, heals over months and leaves a depressed scar. Small lesions often heal on their own; lesions on the face, large or many lesions, and species that spread to the nose and mouth need treatment. In the Indian subcontinent the related rash after kala-azar — PKDL — keeps the parasite circulating.",
age: "All ages; travellers and residents of endemic areas", specs: ["derm", "medicine"],
keywords: ["cutaneous leishmaniasis", "oriental sore", "Delhi boil", "Baghdad boil", "leishmania major", "leishmania tropica", "sandfly bite ulcer", "mucocutaneous leishmaniasis", "espundia", "PKDL", "post kala-azar dermal leishmaniasis", "miltefosine", "sodium stibogluconate", "cryotherapy leishmaniasis"],
related: ["kala-azar", "mycetoma-sporotrichosis", "skin-cancer", "rash-approach", "cutaneous-larva-migrans"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A painless skin ulcer with a raised red rim that will not heal for weeks, in someone from or returning from an endemic area, is cutaneous leishmaniasis until a smear or biopsy says otherwise (Merck).${r(3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>600,000–1 million new cases a year (WHO).</p></div>
<div><h4>Spread</h4><p>Female phlebotomine sandflies (WHO).</p></div>
<div><h4>Lesion</h4><p>Papule → painless ulcer with raised border → scar (Merck).</p></div>
<div><h4>Diagnose</h4><p>Smear, biopsy or PCR (Merck).</p></div>
<div><h4>Treat?</h4><p>Not all need it — face, large, many or mucosal-risk do (CDC).</p></div>
<div><h4>PKDL</h4><p>5–10% after kala-azar in South Asia (WHO).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG §8.3.2 covers leishmaniasis under kala-azar and refers to the national leishmaniasis guideline; bed nets and spraying are recommended. Liposomal amphotericin B is on the NEML; antimony, miltefosine and paromomycin cream are not. Any kala-azar survivor with a new spotty or nodular rash on the face or body should be checked for PKDL (WHO). Refer suspected cases for smear/biopsy and treatment under the national programme.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Species", "L. major, L. tropica, L. aethiopica (Old World); L. donovani causes CL in Sri Lanka (Merck)"],
["Where", "~95% in the Americas, Mediterranean, Middle East, central Asia; SE Asia also endemic (WHO)"],
["Vector", "Phlebotomus sandflies (Merck; WHO)"],
["Mucosal", "Viannia species, mainly South America (Merck)"],
["PKDL", "After kala-azar: India, Nepal, Bangladesh (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Cutaneous leishmaniasis", [F.s("Sandfly bite"), F.a, F.e("Papule weeks–months later"), F.a, F.e("Painless ulcer, raised border"), F.a, F.b([["Most", F.ok("Heals over months; scar")], ["Some species", F.e("Nose/mouth disease years later")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "CDC", "This guide"], [
["Observe small lesions", "Yes if self-healing, non-mucosal species", "Not all need treatment", "Observe small, non-facial lesions"],
["PKDL timing", "2–7 years after therapy (India)", "—", "WHO: 6 months to ≥ 1 year"],
["Antimony duration", "—", "20 days (10 may suffice)", "20 days"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Form", "Features"], [
["Localised CL", "Papule or nodule → central ulcer with raised red border; painless; nodes may swell (Merck)"],
["Healing", "Months, sometimes years; depressed, burn-like scar (Merck)"],
["Diffuse CL", "Rare, many nodules, treatment-resistant (Merck)"],
["Mucosal", "Nasal blockage, bleeding, discharge months–years later (Merck)"],
["PKDL", "Macular, papular or nodular rash on face, arms, trunk (WHO)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Skin TB / atypical mycobacteria", "Biopsy, culture"],
["Sporotrichosis", "Nodules along lymphatics"],
["Basal/squamous cell carcinoma", "Older, sun-exposed; biopsy"],
["Pyoderma, ecthyma", "Painful, pus"],
["Leprosy (vs PKDL)", "Sensory loss in patches"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (Merck)"], [
["Giemsa-stained smear / touch preparation", "Amastigotes in stained material from the lesion"],
["Punch biopsy histology", "Amastigotes"],
["PCR", "Biopsy, aspirate or touch prep; identifies species"],
["Culture", "Special media"],
["Serology", "Limited value in CL (WHO)"]])}
` },

{ id: "staging", title: "Treat or observe? Lesion helper", html: `
<p>Tick the lesion features and enter age and weight; the tool says whether local or systemic treatment is suggested (Merck; CDC) and gives the CDC miltefosine or antimony dose.</p>
<div class="calc" data-calc="clplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Small, uncomplicated, healing lesions</b> not from mucosal-risk species: can be observed (Merck).${r(3)}</li>
<li><b>Local</b>: cryotherapy, heat therapy, topical paromomycin, intralesional antimony — no standard regimen (CDC).${r(4)}</li>
<li><b>Systemic</b> for mucosal-risk species, many/large/disfiguring lesions, face/ears/joints, or weak immunity (Merck; CDC): pentavalent antimony 20 mg Sb/kg/day × 20 days; or miltefosine × 28 days (≥ 12 y, ≥ 30 kg); or liposomal amphotericin 3 mg/kg/day × 6–10 doses (CDC).</li>
<li>Pregnancy: liposomal amphotericin B (Merck); miltefosine contraindicated (CDC).</li>
<li><b>PKDL</b>: treat under the national kala-azar programme (STG; WHO).</li>
<li>Prevention: nets, repellents, spraying (STG; Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose (CDC)", "Notes"], [
["Pentavalent antimony (SSG / meglumine)", "20 mg Sb/kg/day IV/IM × 20 days", "Cardiotoxicity (Merck); not on NEML"],
["Miltefosine", "30–44 kg: 50 mg twice daily; ≥ 45 kg: 50 mg three times daily × 28 days", "≥ 12 y; not in pregnancy; contraception 5 months"],
["Liposomal amphotericin B", "3 mg/kg/day IV × 6–10+ doses", "NEML; pregnancy option"],
["Fluconazole", "200 mg daily × 6 weeks (L. major; mixed results)", "NEML"],
["Paromomycin 15% ointment", "Topical (Merck)", "Not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Liposomal amphotericin (Merck)"],
["Children &lt; 12 / &lt; 30 kg", "Miltefosine not labelled (CDC)"],
["HIV/immunosuppressed", "Systemic treatment (Merck)"],
["Kala-azar survivors", "Watch for PKDL"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Painless ulcer on cheek after Middle East work", "Biopsy/PCR; systemic or expert local therapy (face — CDC)"],
["Single small healing lesion on forearm", "Observe (Merck)"],
["Nodular face rash 2 years after kala-azar", "PKDL — smear/biopsy; programme treatment"],
["Woman of child-bearing age needing miltefosine", "Pregnancy test; contraception 5 months after (CDC)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Disfiguring scar", "Face (Merck)"],
["Mucosal destruction", "Nose, palate (Merck)"],
["Secondary infection", "Ulcer"],
["PKDL reservoir", "Keeps transmission going (WHO)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Review until healed; watch for relapse and, with mucosal-risk species, nose and mouth symptoms for years (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Cutaneous leishmaniasis ulcer", src: "images/cl-hand-ulcer.jpg", mod: "Clinical photograph", ctx: "Adult from Central America", loc: "Back of hand", find: "A crusted ulcer with a raised, reddish rim on the back of the hand", interp: "Typical painless leishmanial ulcer with raised border — take a smear, biopsy or PCR sample (Merck)", by: "CDC / Dr D. S. Martin (PHIL 352)", page: "https://commons.wikimedia.org/wiki/File:Skin_ulcer_due_to_leishmaniasis,_hand_of_Central_American_adult_3MG0037_lores.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic painless skin ulcer", [F.e("Smear/biopsy/PCR"), F.a, F.d("Leishmania?"), F.a, F.d("Face, large, many, mucosal species, immunosuppressed?"), F.a, F.b([["Yes", F.e("Systemic: antimony, miltefosine or L-AmB")], ["No", F.ok("Observe or local therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antibiotics for the ulcer", "Wrong diagnosis", "Smear/biopsy"],
["Treating every small lesion with toxic drugs", "Many heal alone (Merck)", "Observe when criteria allow"],
["Ignoring rash after kala-azar", "PKDL reservoir", "Examine survivors"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vector of leishmaniasis?", "Female phlebotomine sandflies (WHO).")}
${qa("Intern/MO", "Do all CL lesions need treatment?", "No (CDC); small self-healing non-mucosal lesions can be observed (Merck).")}
${qa("Specialist", "Miltefosine dose ≥ 45 kg?", "50 mg three times daily for 28 days (CDC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, §8.3.2 Kala azar/leishmaniasis. National Essential Medicines List 2025.</li>
<li id="ref-2">World Health Organization. Leishmaniasis — fact sheet. Jan 2023. <a href="https://www.who.int/news-room/fact-sheets/detail/leishmaniasis" target="_blank" rel="noopener">who.int</a></li>
<li id="ref-3">Merck Manual Professional. Leishmaniasis. Sept 2025, updated Oct 2026. <a href="https://www.merckmanuals.com/professional/infectious-diseases/extraintestinal-protozoa/leishmaniasis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Centers for Disease Control and Prevention. Clinical care of leishmaniasis. Mar 2024. <a href="https://www.cdc.gov/leishmaniasis/hcp/clinical-care/index.html" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read directly</span>", "§8.3.2"],
["WHO", "<span class='pass'>Read directly</span>", "2023"],
["Merck", "<span class='pass'>Read directly</span>", "2025/2026"],
["Systemic doses", "<span class='unv'>1 source</span>", "CDC (Merck gives none)"],
["Calculator", "<span class='pass'>Tested</span>", "clplan"]], "qc")}` }
]
});
