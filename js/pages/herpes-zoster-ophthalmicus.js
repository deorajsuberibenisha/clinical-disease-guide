/* Herpes zoster ophthalmicus (HZO) — NEW (batch N-201, 22 Dec 2026). Related: viral-skin, keratitis, uveitis, redeye-adult, trigeminal-neuralgia, hiv-adult, chickenpox-child, varicella-adult, glaucoma, adult-immunisation. Sources (search summaries): StatPearls Herpes zoster ophthalmicus (NBK557779); AAFP 2002 Evaluation and management of HZO (Shaikh &amp; Ta); reviews (PMC11219696 + table; PMC7205171); AAO EyeNet Ophthalmic Pearls January 2020; BMJ 2019 HZO (k5234): aciclovir, valaciclovir, famciclovir most effective in preventing ocular involvement when started within 72 h; aciclovir 800 mg five times daily 7 days, valaciclovir 1 g or famciclovir 500 mg tds; antivirals reduce pain, speed healing, decrease ocular involvement but not Hutchinson sign; Hutchinson = nasociliary V1, higher ocular risk; up to 30% without sign develop HZO; conjunctivitis, keratitis, iritis, uveitis; referral to ophthalmology critical; recombinant vaccine 97% vs live 51% over 3 years; Shingrix 2 doses 2–6 months, immunocompetent &gt; 50; no evidence-based regimen for chronic HZO. Ocular involvement ~50%, HIV testing &lt; 50, topical steroid only by ophthalmologist, IV aciclovir for ARN/immunocompromised, PHN amitriptyline/gabapentin recalled, marked. Calculator: hzocheck. */
registerPage({
id: "herpes-zoster-ophthalmicus",
title: "Herpes zoster ophthalmicus (HZO)",
subtitle: "Herpes zoster ophthalmicus is VZV reactivation in the ophthalmic (V1) division of the trigeminal nerve. It causes painful vesicular rash on the forehead, upper eyelid and scalp that respects the midline, often preceded by pain or tingling. Ocular involvement develops in about half: conjunctivitis, keratitis (pseudodendrites, stromal, neurotrophic), uveitis with raised pressure, scleritis, retinitis (acute retinal necrosis), optic neuritis and cranial nerve palsies. Hutchinson sign (lesions on the nasal tip, nasociliary branch) predicts eye involvement, but up to 30% without it still develop HZO. Start oral antivirals as early as possible, ideally within 72 hours: aciclovir 800 mg five times daily, or valaciclovir 1 g or famciclovir 500 mg three times daily, for 7 days. Refer to ophthalmology the same day or urgently if there is eye involvement, red eye, reduced vision or the Hutchinson sign. Check HIV in young patients. Recombinant zoster vaccine prevents zoster and HZO.",
age: "Adults (older, immunocompromised)", specs: ["eye","derm","id","medicine"],
keywords: ["herpes zoster ophthalmicus","HZO","shingles eye","Hutchinson sign","zoster keratitis","zoster uveitis","aciclovir 800 mg","valaciclovir shingles","ophthalmic shingles","postherpetic neuralgia","recombinant zoster vaccine","acute retinal necrosis"],
related: ["viral-skin","keratitis","uveitis","redeye-adult","trigeminal-neuralgia","hiv-adult","chickenpox-child","glaucoma","adult-immunisation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Antivirals within 72 h reduce ocular involvement;${r(1,2)} Hutchinson sign predicts eye disease but its absence does not exclude it (up to 30%);${r(1)} refer ophthalmology when eye involved.${r(3)}</p>
<div class="glance">
<div><h4>Nerve</h4><p>V1.</p></div>
<div><h4>Sign</h4><p>Hutchinson.</p></div>
<div><h4>Treat</h4><p>Antiviral ≤ 72 h.</p></div>
<div><h4>Refer</h4><p>Red eye, vision.</p></div>
<div><h4>Test</h4><p>HIV if young.</p></div>
<div><h4>Prevent</h4><p>Vaccine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Oral aciclovir is on the essential medicines list; give five-times-daily dosing with clear instructions ${LB.loc()}. Refer all eye involvement to the nearest ophthalmologist (JDWNRH, regional referral hospitals); recombinant zoster vaccine is not routinely available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>10–20% of zoster involves V1 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Latent VZV in trigeminal ganglion reactivates with age/immunosuppression; viral and immune-mediated ocular inflammation; nerve damage causes neurotrophic cornea and PHN.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term suppressive antivirals; vaccine schedules.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prodromal pain, unilateral vesicular rash V1, eyelid swelling, red eye, photophobia, blurred vision; corneal hypoaesthesia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HSV, contact dermatitis, impetigo, cellulitis/orbital cellulitis, angioedema.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; slit-lamp with fluorescein, IOP, fundus (ophthalmology).</li><li>PCR of vesicle if atypical; HIV test if &lt; 50 or risk.</li></ul>
` },

{ id: "staging", title: "HZO check", html: `
<p>Tick features: the tool gives urgency and treatment.</p>
<div class="calc" data-calc="hzocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral antiviral 7 days (aciclovir 800 mg 5×/day; valaciclovir 1 g tds).${r(2)}</li><li>Start even after 72 h if new lesions or eye involvement.</li><li>Ophthalmology: topical steroids for stromal keratitis/uveitis, IOP control, lubricants.</li><li>IV aciclovir: immunocompromised, retinitis, CNS involvement.</li><li>Analgesia; PHN treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aciclovir")}; ${dr("paracetamol")}; ${dr("amitriptyline")}; ${dr("gabapentin")}; ${dr("chloramphenicol_eye")}; valaciclovir, famciclovir (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV: longer treatment, higher complication rate.</li><li>Pregnancy: aciclovir acceptable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rash day 5, red painful eye", "Antiviral + urgent ophthalmology"],["Young man with HZO", "HIV test"],["Topical steroid started without slit lamp", "Ophthalmology review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Keratitis, uveitis, glaucoma, scarring, neurotrophic ulcer, PHN, stroke (VZV vasculopathy).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ophthalmology follow-up for months (late keratitis/uveitis).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("V1 vesicular rash", [F.s("Antiviral now"), F.a, F.d("Eye signs / Hutchinson?"), F.b([["Yes", F.e("Urgent ophthalmology")], ["No", F.e("Safety-net; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No antiviral after 72 h despite new lesions", "Missed benefit", "Treat"],["Topical steroids without ophthalmology", "Worsens HSV/infection", "Refer"],["Missing HIV", "Untreated HIV", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Nerve involved?", "Ophthalmic division of trigeminal (V1).")}
${qa("Intern/MO", "Hutchinson sign?", "Nasal tip lesions — high ocular risk.")}
${qa("Specialist", "Aciclovir oral dose?", "800 mg five times daily for 7 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Herpes zoster ophthalmicus (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK557779/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">BMJ. Herpes zoster ophthalmicus (via search summary). <a href="https://www.bmj.com/content/364/bmj.k5234.full" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">HZO review (PMC11219696) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11219696/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">AAO Ophthalmic Pearls: HZO (2020) (via search summary). <a href="https://aao.org/Assets/331730c5-68fd-4c05-9bc5-5611e7f4279e/637120184808430000/january-2020-ophthalmic-pearls-pdf" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["72 h antivirals, regimens, Hutchinson, referral, vaccine", "<span class='warn'>Search summary</span>", "StatPearls/BMJ/reviews"],["Ocular rate, IV indications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hzocheck"]], "qc")}
` }
]
});
