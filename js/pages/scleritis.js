/* Scleritis. NEW disease (batch N-85, 9 Dec 2026). Red-eye approach: redeye-adult.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: ibuprofen 400 mg, indomethacin 25 mg, prednisolone, methylprednisolone.
   Merck Manual Professional, Scleritis (Apr 2025, updated Nov 2025: diffuse, nodular, necrotizing; intermediate/posterior less
   common; deep boring ache severe enough to disturb sleep and appetite; violaceous, more than episcleritis; systemic rheumatic disease
   (RA, SLE, PAN, GPA, relapsing polychondritis) in 8–25% of diffuse/nodular and 86% of necrotizing; a few infectious; about half no
   known cause; clinical slit-lamp diagnosis; smears/biopsy for infection; CT/ultrasound for posterior; oral NSAIDs for mild cases
   (rarely sufficient); prednisone 1–2 mg/kg once daily for 7 days then taper 10 mg/week; methylprednisolone 1000 mg IV daily × 3
   days if inflammation returns; cyclophosphamide, methotrexate, mycophenolate or biologics (rituximab, adalimumab) if inadequate
   response or necrotizing with systemic disease; topical steroids limited efficacy; consider infection before immunosuppression;
   scleral graft for threatened perforation; perforation and loss of eye in severe necrotizing; 16% lost acuity in 12-year study).
   AAO EyeWiki, Scleritis (Oct 2026: anterior most common; posterior — serous detachment, choroidal folds; scleromalacia perforans
   painless necrotizing; pain worse at night, wakes patient, radiates to ear/scalp/face/jaw; globe tender; violet-bluish hue;
   phenylephrine 2.5–10% blanches superficial but not deep vessels; systemic disease in up to 50%, RA most common; labs CBC, ESR/CRP,
   ANA, anti-DNA, RF, ANCA, urinalysis, syphilis serology, uric acid, sarcoid screen, BP, renal function; B-scan/MRI for posterior;
   oral NSAIDs first line — indomethacin 50 mg three times daily or ibuprofen 600 mg three times daily; prednisone 1 mg/kg/day;
   IV methylprednisolone 0.5–1 g for severe; methotrexate (RA), cyclophosphamide or mycophenolate (GPA), infliximab refractory;
   complications peripheral keratitis, uveitis, cataract, glaucoma; necrotizing — high visual loss and increased mortality). */
registerPage({
id: "scleritis",
title: "Scleritis",
subtitle: "Inflammation of the white outer wall of the eye. Unlike simple red eye, it causes a deep, boring pain that wakes people at night, a tender eyeball and a dark purple-red colour. Up to half of patients have an underlying rheumatic disease such as rheumatoid arthritis or vasculitis. It needs tablets (anti-inflammatories or steroids) — eye drops alone are not enough — and the necrotising form can perforate the eye.",
age: "Adults, usually middle-aged", specs: ["eye", "rheum"],
keywords: ["scleritis", "necrotising scleritis", "nodular scleritis", "diffuse scleritis", "posterior scleritis", "scleromalacia perforans", "episcleritis vs scleritis", "phenylephrine blanching test", "painful red eye", "rheumatoid eye", "GPA eye"],
related: ["redeye-adult", "ra-adult", "vasculitis-adult", "relapsing-polychondritis", "uveitis", "sle-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A red eye with pain bad enough to wake the patient at night and a globe that is tender to touch is scleritis until proven otherwise (EyeWiki).${r(2)} Necrotising scleritis has an underlying systemic disease in 86% (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Deep, boring; disturbs sleep (Merck; EyeWiki).</p></div>
<div><h4>Look</h4><p>Violet-bluish; deep vessels don't blanch (EyeWiki).</p></div>
<div><h4>Cause</h4><p>RA, GPA, SLE, relapsing polychondritis; half none (Merck).</p></div>
<div><h4>Mild</h4><p>Oral NSAID (EyeWiki).</p></div>
<div><h4>Severe</h4><p>Oral/IV steroid, immunosuppressant (Merck).</p></div>
<div><h4>Danger</h4><p>Necrotising — perforation (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Ibuprofen 400 mg and indomethacin 25 mg capsules are on the NEML, as are prednisolone and methylprednisolone. Any painful red eye with a tender globe or reduced vision should be seen by the ophthalmologist; work-up for rheumatoid arthritis and vasculitis (ESR/CRP, RF, ANA, ANCA, urine) is done with the physician. Exclude infection before starting steroids or immunosuppression (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Type", "Note"], [
["Diffuse anterior", "Commonest (EyeWiki)"],
["Nodular", "Tender nodule"],
["Necrotising", "86% systemic disease; risk of perforation (Merck)"],
["Scleromalacia perforans", "Painless necrotising; thin white sclera (EyeWiki)"],
["Posterior", "Serous detachment, choroidal folds (EyeWiki)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Scleritis", [F.s("Immune or infectious trigger"), F.a, F.e("Inflammation of scleral collagen and vessels"), F.a, F.e("Pain, deep redness, oedema"), F.a, F.b([["Necrotising", F.e("Thinning → perforation")], ["Spread", F.e("Keratitis, uveitis, glaucoma")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "EyeWiki", "This guide"], [
["Prednisone start", "1–2 mg/kg daily × 7 d, taper 10 mg/week", "1 mg/kg/day", "Specialist; 1 mg/kg typical"],
["IV pulse", "1000 mg × 3 days", "0.5–1 g", "Severe/necrotising"],
["Systemic disease", "8–25% (diffuse/nodular), 86% necrotising", "Up to 50%", "Always screen"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Detail"], [
["Pain", "Severe, boring, worse at night; radiates to ear, jaw, scalp (EyeWiki)"],
["Globe", "Tender (EyeWiki)"],
["Colour", "Violaceous/bluish (Merck; EyeWiki)"],
["Vision", "May fall — posterior or complications"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Episcleritis", "Mild discomfort; red vessels blanch with phenylephrine; mobile (EyeWiki)"],
["Conjunctivitis", "Discharge, no deep pain"],
["Uveitis", "Photophobia, cells in anterior chamber"],
["Acute angle-closure glaucoma", "Hazy cornea, fixed mid-dilated pupil, high pressure"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note (EyeWiki)"], [
["CBC, ESR/CRP", "Inflammation"],
["RF, ANA, anti-DNA, ANCA", "RA, SLE, GPA"],
["Urinalysis, creatinine, BP", "Renal vasculitis"],
["Syphilis serology, uric acid, sarcoid screen", "Other causes"],
["B-scan ultrasound / MRI", "Posterior scleritis"],
["Smear/biopsy", "Suspected infection (Merck)"]])}
` },

{ id: "staging", title: "Scleritis assessment helper", html: `
<p>Choose the type and tick the findings; the tool suggests treatment level and work-up (Merck; EyeWiki).</p>
<div class="calc" data-calc="sclerplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Mild–moderate</b>: oral NSAID — ${dr("ibuprofen")} 600 mg three times daily or indomethacin 50 mg three times daily (EyeWiki).${r(2)}</li>
<li><b>Not responding or severe</b>: oral steroid — prednisone 1 mg/kg/day (EyeWiki) or 1–2 mg/kg for 7 days then taper 10 mg/week (Merck).${r(1)} NEML has ${dr("prednisolone")}.</li>
<li><b>Severe/necrotising</b>: IV ${dr("methylprednisolone")} 0.5–1 g daily (EyeWiki; Merck 1000 mg × 3 days) and immunosuppressant (methotrexate, mycophenolate, cyclophosphamide, rituximab, TNF inhibitor) with rheumatology.</li>
<li>Topical steroids alone have limited effect (Merck).</li>
<li>Rule out infection before immunosuppression (Merck).</li>
<li>Scleral graft for threatened perforation (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("ibuprofen"), "600 mg three times daily (EyeWiki)", "NEML 400 mg; 1 source for this dose"],
["Indomethacin", "50 mg three times daily (EyeWiki)", "NEML 25 mg capsule"],
[dr("prednisolone"), "1 mg/kg/day (EyeWiki); 1–2 mg/kg (Merck)", "Taper"],
[dr("methylprednisolone"), "0.5–1 g IV daily (EyeWiki); 1 g × 3 d (Merck)", "Severe"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Rheumatoid arthritis", "Commonest association (EyeWiki)"],
["Older adults on NSAIDs", "Gut and kidney protection"],
["Pregnancy", "Avoid NSAIDs late; specialist"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman with RA, painful red eye waking her at night", "Scleritis — NSAID or steroid; rheumatology"],
["Painless thin bluish sclera in long-standing RA", "Scleromalacia perforans — avoid trauma, specialist"],
["Scleritis with haematuria and sinusitis", "Think GPA — ANCA, urgent"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Perforation, loss of eye", "Severe necrotising (Merck)"],
["Keratitis, uveitis, cataract, glaucoma", "EyeWiki"],
["Reduced acuity", "16% at 12 years (Merck)"],
["Increased mortality", "Necrotising with systemic disease (EyeWiki)"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Close ophthalmology review until quiet; joint care with rheumatology; cataract surgery only after 2–3 months of remission (EyeWiki).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Scleritis", src: "images/scleritis.png", mod: "Clinical photograph", ctx: "Anterior scleritis", loc: "Sclera", find: "Dense, deep red-violet dilated vessels with scleral swelling", interp: "Deep violaceous injection that does not blanch with phenylephrine distinguishes scleritis from episcleritis (EyeWiki)", by: "Kribz", page: "https://commons.wikimedia.org/wiki/File:Scleritis.png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful red eye, tender globe", [F.e("Phenylephrine test, slit lamp"), F.a, F.d("Scleritis?"), F.a, F.e("Screen: RF, ANA, ANCA, urine, syphilis"), F.a, F.b([["Mild", F.ok("Oral NSAID")], ["Severe/necrotising", F.e("Steroid ± immunosuppressant")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating as conjunctivitis", "Delays systemic therapy", "Ask about night pain"],
["Topical steroid only", "Limited efficacy (Merck)", "Systemic therapy"],
["Missing systemic vasculitis", "Life-threatening", "Urine, ANCA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bedside test to separate episcleritis?", "Phenylephrine blanches superficial, not deep vessels (EyeWiki).")}
${qa("Intern/MO", "First-line for mild scleritis?", "Oral NSAID (EyeWiki).")}
${qa("Specialist", "Systemic disease in necrotising scleritis?", "86% (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Scleritis. Apr 2025, updated Nov 2025. <a href="https://www.merckmanuals.com/professional/eye-disorders/conjunctival-and-scleral-disorders/scleritis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">American Academy of Ophthalmology EyeWiki. Scleritis. Oct 2026. <a href="https://eyewiki.org/Scleritis" target="_blank" rel="noopener">eyewiki.org</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck, EyeWiki", "<span class='pass'>Read directly</span>", "2025–26"],
["Steroid doses", "<span class='pass'>2 sources</span>", "Differ — shown"],
["NSAID doses", "<span class='unv'>1 source</span>", "EyeWiki"],
["Calculator", "<span class='pass'>Tested</span>", "sclerplan"]], "qc")}` }
]
});
