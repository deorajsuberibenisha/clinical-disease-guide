/* Lichen sclerosus (genital and extragenital; women, men, children). NEW disease (batch N-40, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Lichen sclerosus (Das, Nov 2025: chronic inflammatory dermatosis, possibly
   autoimmune; bimodal — postmenopausal women most, then men, prepubertal children, adolescents; anogenital mainly, generalized in
   6–20%; early skin fragility, bruising, blistering, itch; may be mistaken for sexual abuse in children; later atrophy,
   hypopigmentation, fissures, scarring, loss of labia minora and clitoris, phimosis; diagnosis clinical, biopsy if not resolving or
   thickened/ulcerated — SCC risk; potent topical steroids (clobetasol) first-line, long-term follow-up; calcineurin inhibitors as
   alternatives; systemic retinoids, methotrexate, hydroxychloroquine for recalcitrant; monitor for SCC, sexual and psychological
   support). Kirtschig, Dtsch Arztebl Int 2016 (full text: extragenital 6–20%; mucosa spared; about half of affected women before
   menopause; diagnostic delay about 5 years; prevalence estimated 0.1% children, 3% women > 80 in nursing homes; men — phimosis,
   erectile pain, urethral stenosis; children — redness then depigmentation; avoid prolonged treatment for supposed candidiasis;
   fingertip unit (0.5 g) once daily; 30 g ultrapotent ointment usually enough for 3 months in adults; maintenance twice weekly often
   suppresses permanently; mometasone possibly better for children; calcineurin inhibitors second choice; lifetime genital SCC risk
   about 4–5%, reduced by consistent long-term treatment; follow-up to keep compliance). De Luca et al., Front Med 2023 (full text
   PMC9978401: incidence 0.1–0.3%; clobetasol 0.05% ointment for 3 months — once daily month 1, alternate days month 2, twice weekly
   month 3; continue for ongoing active disease; men clobetasol once daily 1–3 months, circumcision if phimosis not responding;
   long-term follow-up imperative). Bhutan: STG 2024 no section. NEML 2025: clobetasol propionate 0.05% cream and betamethasone
   dipropionate 0.05% (supplied to RRH), hydrocortisone 1% cream, tacrolimus 0.1% ointment. */
registerPage({
id: "lichen-sclerosus",
title: "Lichen Sclerosus",
subtitle: "A long-term inflammatory skin disease that makes genital and anal skin white, thin, itchy and fragile, and can scar the vulva or tighten the foreskin. It affects postmenopausal women most, but also men and children (where it can be mistaken for sexual abuse). Treat with a super-potent steroid ointment (clobetasol) daily, then taper to a long-term maintenance; follow up for life because of a small risk of skin cancer",
age: "All ages — postmenopausal women most; also men, girls and boys", specs: ["derm", "obg", "surg", "paeds"],
keywords: ["lichen sclerosus", "lichen sclerosus et atrophicus", "LS", "vulval lichen sclerosus", "white patches vulva", "vulval itching", "itchy vulva", "balanitis xerotica obliterans", "BXO", "phimosis lichen sclerosus", "genital white skin", "clobetasol vulva", "vulval cancer risk", "anogenital itch child", "perianal white skin"],
related: ["lichen-planus", "phimosis-child", "urethral-stricture", "menopause-adult", "fungal-skin", "vitiligo"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Lichen sclerosus (LS) is a chronic, probably autoimmune inflammatory skin disease, mostly of the anogenital skin. It is <b>not infectious</b> and not sexually transmitted (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>Postmenopausal women most; also men, prepubertal children and adolescents (Merck).</p></div>
<div><h4>Looks like</h4><p>White, thin, crinkly skin; bruising and splits; later scarring, fused labia, tight foreskin.</p></div>
<div><h4>Feels like</h4><p>Itch (often severe), soreness, pain with sex or passing stool.</p></div>
<div><h4>Diagnose</h4><p>Clinical; <b>biopsy</b> if unsure, not improving, thickened or ulcerated.</p></div>
<div><h4>Treat</h4><p><b>Clobetasol 0.05% ointment</b>: daily 1 month, alternate days 1 month, twice weekly 1 month, then maintenance.</p></div>
<div><h4>Long term</h4><p>Lifetime vulval squamous cancer risk about 4–5%, lowered by consistent treatment — follow up for life.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section. NEML 2025 has <b>clobetasol propionate 0.05% cream</b> and betamethasone dipropionate 0.05% (supplied to regional referral hospitals), hydrocortisone 1% cream and tacrolimus 0.1% ointment. Ointments suit genital skin better than creams; if only cream is available, use it rather than nothing. Many women are treated for "thrush" for years — examine the vulva in anyone with chronic vulval itch. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Who gets it and why", html: `
${tbl(["Point", "Detail"], [
["Age peaks", "Bimodal: prepubertal children and postmenopausal women; women of childbearing age largely spared (Merck)"],
["Sex", "More common in women; about half of affected women develop it before menopause (Kirtschig)"],
["Frequency", "Incidence estimated 0.1–0.3% (De Luca); about 0.1% of children; up to 3% of women over 80 in nursing homes (Kirtschig)"],
["Site", "Anogenital mainly; extragenital patches in 6–20%; mouth and vagina usually spared (Merck; Kirtschig)"],
["Cause", "Genetic tendency, autoimmunity (Th1, IFN-γ), hormonal factors, local trauma or irritation; not infection (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Course of untreated lichen sclerosus", [F.s("Autoimmune inflammation of the dermis"), F.a, F.e("Itch, fragility, bruising, splits"), F.a, F.e("White atrophic, crinkled skin; sclerosis"), F.a, F.e("Scarring: loss of labia minora, buried clitoris, narrowed introitus; phimosis, meatal stenosis"), F.a, F.d("Long-standing active disease"), F.a, F.e("Small risk of squamous cell carcinoma")])}
<p>Scarring is irreversible, but early and consistent treatment reduces both scarring and cancer (Kirtschig).${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2025", "Kirtschig 2016 / De Luca 2023", "This guide"], [
["Steroid regimen", "Potent or super-potent steroid (e.g. clobetasol); long-term", "Clobetasol 3-month taper (daily → alternate days → twice weekly), then maintenance", "Use the 3-month taper"],
["Steroid for children", "Not specified", "Mometasone possibly more suitable; clobetasol twice weekly well tolerated (Kirtschig)", "Specialist or experienced clinician; smaller amounts"],
["Biopsy", "If not resolving, thickened or ulcerated", "Usually under local anaesthetic; children are an exception", "Biopsy adults with uncertain diagnosis; not routinely in children"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Features"], [
["Women", "Vulval and perianal itch, soreness, splits; porcelain-white thin skin, purpura; later loss of labia minora, buried clitoris, narrowed introitus, painful sex (Merck; Kirtschig)"],
["Men", "Less itch; tight foreskin (phimosis), painful erections, white glans, meatal and urethral narrowing (Kirtschig)"],
["Girls", "Itch, constipation or painful passing of stool, bruising and bleeding of vulval skin — may be <b>mistaken for sexual abuse</b> (Merck)"],
["Boys", "Phimosis; LS is a common cause of acquired phimosis in boys (De Luca)"],
["Extragenital", "White, flat, sometimes itchy patches on trunk, shoulders, breasts (Merck)"]])}
<p>Warning signs of cancer: a thickened plaque, a lump, an ulcer or a non-healing area (Merck).${r(1)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Vulvovaginal candidiasis", "Discharge, satellite lesions; responds to antifungal — avoid repeated courses without examination (Kirtschig)"],
["Lichen planus", "Erosions, involves the vagina and mouth (LS spares mucosa)"],
["Vitiligo", "White but normal texture, no itch or scarring; may coexist (Kirtschig)"],
["Lichen simplex / eczema", "Thickened, leathery skin from scratching"],
["Atrophic vaginitis (menopause)", "Dryness, thin pink mucosa, no white plaques"],
["Vulval intraepithelial neoplasia or carcinoma", "Thickened, raised, ulcerated area — biopsy"],
["Sexual abuse (children)", "Consider carefully; LS can coexist — examine with experienced clinician"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul>
<li>Diagnosis is usually <b>clinical</b>, especially in advanced cases (Merck).${r(1)}</li>
<li><b>Biopsy</b> any anogenital rash that does not settle with mild treatment, and any thickened or ulcerated area (Merck). Usually done under local anaesthetic; avoided in children unless needed (Kirtschig).</li>
<li>Swab only if infection is suspected — do not keep treating "thrush" without examining.</li>
</ul>
` },

{ id: "staging", title: "Steroid plan tool", html: `
<p>Choose the patient group and phase; the tool gives the clobetasol schedule, amount and referral points (De Luca; Kirtschig).</p>
<div class="calc" data-calc="lsplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Topical steroid (first line)</h4>
<ol>
<li><b>Clobetasol propionate 0.05% ointment</b>, a fingertip unit (about 0.5 g) to the affected skin (Kirtschig; De Luca):${r(2)}${r(3)}
<ul><li>Month 1: once daily</li><li>Month 2: alternate days</li><li>Month 3: twice weekly</li></ul></li>
<li>About <b>30 g</b> usually lasts an adult at least 3 months (Kirtschig).</li>
<li>Then <b>maintenance</b> for ongoing active disease: often twice weekly is enough to keep it quiet (Kirtschig; De Luca). Adjust to the lowest frequency that controls itch and skin changes.</li>
<li>Show the patient exactly where to apply (mirror, diagram); explain that correctly used super-potent steroid is safe on this skin.</li>
</ol>
<h4>Skin care</h4>
<p>Soap substitute and emollient; avoid irritants, tight synthetic clothes, perfumed products; treat constipation in children; lubricant for sex.</p>
<h4>If not responding (specialist)</h4>
<p>Check adherence and the diagnosis (biopsy). Second-line: topical calcineurin inhibitors (tacrolimus, NEML); systemic options for recalcitrant disease — retinoids, methotrexate, hydroxychloroquine (Merck). Men with phimosis not responding after 1–3 months: <b>circumcision</b> (De Luca). Surgery for scarring that blocks urine or sex (De Luca).</p>
<p>Support sexual function and mental wellbeing — fear of cancer and pain with sex are common (Merck; Kirtschig).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Use", "Notes"], [
["Clobetasol propionate 0.05% (NEML cream, RRH)", "3-month taper then maintenance (De Luca; Kirtschig)", "Ointment preferred; local thinning or redness if overused — check at review"],
["Betamethasone dipropionate 0.05% (NEML, RRH)", "Potent alternative if clobetasol unavailable", "Less potent than clobetasol"],
["Mometasone furoate (not NEML)", "Possibly better suited to children (Kirtschig)", "—"],
["Tacrolimus 0.1% ointment (NEML)", "Second line, steroid-sparing (Merck; Kirtschig)", "Burning at first; specialist"],
["Emollient / soap substitute", "Daily skin care", "—"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Girls", "Diagnosis may be confused with abuse (Merck); steroid in smaller amounts (Kirtschig); needs follow-up"],
["Boys", "Phimosis — steroid first, circumcision if no response (De Luca)"],
["Pregnancy", "Topical steroid can continue; plan delivery with obstetrician if introitus is scarred"],
["Postmenopausal women", "Most common group; also check for atrophic vaginitis"],
["Long-standing disease", "Cancer surveillance; biopsy new lumps or ulcers"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["62-year-old with 10 years of 'thrush' and white vulval skin", "Lichen sclerosus — clobetasol taper; biopsy if thickened or unsure"],
["6-year-old girl with vulval bruising and itch; school raises abuse concern", "Examine with an experienced clinician; consider LS; safeguarding assessment as indicated"],
["Man with tight white foreskin and painful erections", "Clobetasol daily 1–3 months; urology for circumcision if no response"],
["New ulcer in long-standing LS", "Urgent biopsy for squamous cell carcinoma"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Scarring: loss of labia minora, buried clitoris, narrowed introitus, painful sex (Merck)</li><li>Phimosis, meatal and urethral stenosis in men (Kirtschig)</li><li>Constipation and painful stool in children</li><li>Squamous cell carcinoma — lifetime genital risk about 4–5% (Kirtschig)</li><li>Steroid side effects if overused</li><li>Anxiety, low mood, sexual dysfunction</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review at the end of the 3-month course to set maintenance and check use. Then <b>long-term follow-up</b> for life (De Luca), which keeps patients using treatment and lets new lumps or ulcers be biopsied early (Kirtschig). Teach self-examination with a mirror.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Long-standing lichen sclerosus of the glans", src: "images/lichen-sclerosus-glans.jpg", mod: "Clinical photograph", ctx: "Man with many years of lichen sclerosus", loc: "Glans penis", find: "Pale, mottled, shiny glans with fine wrinkled texture and small red purpuric spots", interp: "Atrophic, depigmented skin of chronic genital LS; in women the same process causes porcelain-white vulval skin and scarring", by: "Schakal1", page: "https://commons.wikimedia.org/wiki/File:Lichen_sclerosus_of_the_glans.jpg", lic: "CC BY 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chronic anogenital itch or white skin", [F.d("Thickened, lump, ulcer or unsure?"), F.a, F.b([["Yes", F.e("Biopsy")], ["No", F.s("Clinical lichen sclerosus")]]), F.a, F.ok("Clobetasol: daily 1 month → alternate days 1 month → twice weekly 1 month"), F.a, F.d("Controlled?"), F.a, F.b([["Yes", F.ok("Maintenance (often twice weekly); lifelong follow-up")], ["No", F.e("Check adherence; biopsy; specialist: tacrolimus, systemic, surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Repeated antifungals without examining", "Years of delay and scarring", "Look at the vulva"],
["Using only weak steroid", "Does not control disease", "Super-potent steroid is first-line (Merck)"],
["Stopping completely after the first course", "Relapse and scarring", "Maintenance and follow-up"],
["Not biopsying a new lump or ulcer", "Missed carcinoma", "Biopsy"],
["Assuming abuse in a girl without considering LS", "Wrong diagnosis", "Experienced examination"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which mucosa does lichen sclerosus usually spare?", "The vagina and mouth (unlike lichen planus).")}
${qa("Intern/MO", "First-line treatment?", "Clobetasol propionate 0.05% ointment: daily 1 month, alternate days 1 month, twice weekly 1 month, then maintenance.")}
${qa("Intern/MO", "Why is long-term follow-up needed?", "Small lifetime risk (about 4–5%) of genital squamous cell carcinoma; adherence reduces it.")}
${qa("Specialist", "Boy with phimosis from LS not improving after 1–3 months of clobetasol?", "Refer for circumcision.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Das S. Lichen sclerosus. Merck Manual Professional Version. 2025. <a href="https://www.merckmanuals.com/professional/dermatologic-disorders/psoriasis-and-other-papulosquamous-disorders/lichen-sclerosus" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Kirtschig G. Lichen sclerosus — presentation, diagnosis and management. Dtsch Arztebl Int 2016;113(19):337-343. <a href="https://doi.org/10.3238/arztebl.2016.0337" target="_blank" rel="noopener">doi:10.3238/arztebl.2016.0337</a></li>
<li id="ref-3">De Luca DA, Papara C, Vorobyev A, et al. Lichen sclerosus: the 2023 update. Front Med (Lausanne) 2023;10:1106318. <a href="https://doi.org/10.3389/fmed.2023.1106318" target="_blank" rel="noopener">doi:10.3389/fmed.2023.1106318</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2025", "<span class='pass'>Read directly</span>", "Full chapter"],
["Kirtschig 2016", "<span class='pass'>Read directly</span>", "Full text (aerzteblatt.de)"],
["De Luca 2023", "<span class='pass'>Read directly</span>", "Full text PMC9978401 (guideline tables)"],
["Clobetasol 3-month taper", "<span class='pass'>2 sources</span>", "De Luca + Kirtschig (once daily; twice weekly maintenance)"],
["30 g for 3 months", "<span class='unv'>Not read</span>", "Kirtschig only"],
["SCC lifetime risk 4–5%", "<span class='unv'>Not read</span>", "Kirtschig only; Merck states increased risk"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "lsplan"]], "qc")}` }
]
});
