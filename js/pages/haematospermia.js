/* Haematospermia (blood in semen) — NEW (batch N-115, 15 Dec 2026).
   Related: prostate-cancer-adult, bph-adult, sti-adult, epididymo-orchitis, tb-adult, haematuria-adult, schistosomiasis.
   Sources read: Merck Manual Professional, Hematospermia (often frightening, usually benign; most idiopathic, resolve in days–months; after
   prostate biopsy takes weeks; causes — prostatitis, STI, BPH, prostate cancer, TB, schistosomiasis, haemangioma, bleeding disorders,
   anticoagulants, trauma/instrumentation; history incl. TB/HIV, STI risk, bleeding symptoms, family history of prostate cancer; DRE;
   red flags — > 1 month without biopsy, palpable lesion, schistosomiasis travel, systemic symptoms, haematuria, obstructive symptoms,
   particularly men > 40; tests urinalysis, culture, STI; PSA, TRUS, sometimes MRI/cystoscopy; prostatitis antibiotic 4–6 weeks;
   reassurance for most). Bhutan STG 2024: no section (checked). Marked: Bhutan TB/urology context, antibiotic choice (expert/local). No image used. */
registerPage({
id: "haematospermia",
title: "Haematospermia (blood in semen)",
subtitle: "Seeing blood in semen frightens men, but in most it is harmless and settles by itself. A short history, genital and prostate examination and urine tests are enough — unless it lasts more than a month, the man is over 40, or there are urinary symptoms, a lump or weight loss.",
age: "Adult men", specs: ["uro"],
keywords: ["haematospermia", "hematospermia", "blood in semen", "bloody ejaculate", "haemospermia", "red semen", "prostatitis blood", "after prostate biopsy"],
related: ["prostate-cancer-adult", "bph-adult", "sti-adult", "tb-adult", "haematuria-adult", "schistosomiasis"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Most haematospermia is <b>idiopathic and benign</b>, resolving within days to months (Merck).${r(1)} Examine genitals and prostate; urinalysis, culture, STI tests (Merck). <b>Red flags</b> — &gt; 1 month (no recent biopsy), haematuria, obstructive symptoms, palpable lesion, systemic symptoms, especially men &gt; 40 → PSA and transrectal ultrasound (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Usually</h4><p>Benign.</p></div>
<div><h4>Examine</h4><p>DRE.</p></div>
<div><h4>Test</h4><p>Urine, STI.</p></div>
<div><h4>&gt; 40</h4><p>PSA.</p></div>
<div><h4>&gt; 1 month</h4><p>Investigate.</p></div>
<div><h4>Reassure</h4><p>Not cancer.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section ${r(2)}. Genitourinary TB should be considered in Bhutan — ask about TB history and contacts ${LB.loc()}. PSA and transrectal ultrasound are available at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (Merck)", html: `
${tbl(["Group", "Causes"], [
["Idiopathic", "Most cases"],
["Iatrogenic", "Prostate biopsy, instrumentation"],
["Infection", "Prostatitis, STI, epididymitis, TB, schistosomiasis"],
["Structural", "BPH, cysts, calculi, haemangioma"],
["Cancer", "Prostate (rare in young men)"],
["Systemic", "Bleeding disorders, anticoagulants, severe hypertension"]])}
` },

{ id: "patho", title: "Source", html: `<p>Semen comes from epididymis, seminal vesicles, prostate and bulbourethral glands; bleeding can arise anywhere along the tract (Merck) ${r(1)}.</p>` },

{ id: "conflicts", title: "Where practice differs", html: `
${tbl(["Point", "Option A", "Option B", "This guide"], [
["Young man, single episode", "Investigate", "Reassure after basic tests", "Reassure (Merck)"]])}
` },

{ id: "presentation", title: "History and examination (Merck)", html: `
<ul>
<li>Duration, episodes, recent biopsy/trauma, urinary symptoms, STI risk, TB/HIV, bleeding tendency, anticoagulants, family history of prostate cancer ${r(1)}.</li>
<li>Exam: BP, testes, epididymis (thickening in TB), DRE for prostate.</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Haematuria", "Blood in urine too (see haematuria-adult)"],
["Partner's bleeding", "Blood from partner " + LB.exp()],
["Prostatitis", "Perineal pain, tender prostate"],
["Prostate cancer", "Older, hard nodule (see prostate-cancer-adult)"]])}
` },

{ id: "invest", title: "Investigations (Merck)", html: `
${tbl(["Test", "When"], [
["Urinalysis, urine culture, STI tests", "All"],
["PSA, transrectal ultrasound", "Red flags, > 40"],
["MRI, cystoscopy", "Occasionally"],
["Urine AFB/GeneXpert", "TB suspicion " + LB.exp()]])}
` },

{ id: "staging", title: "Haematospermia tool", html: `
<p>Enter age and duration and tick features: the tool decides reassurance or investigation (Merck).</p>
<div class="calc" data-calc="haemospm"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>No red flags: reassure — not a sign of cancer, no effect on sexual function (Merck) ${r(1)}.</li>
<li>Prostatitis: ${dr("cotrimoxazole")} or ${dr("ciprofloxacin")} for 4–6 weeks (Merck).</li>
<li>STI: treat per sti-adult.</li>
<li>Red flags: urology referral.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("cotrimoxazole"), "960 mg BD 4–6 weeks", "Prostatitis (Merck); dose " + LB.exp()],
[dr("ciprofloxacin"), "500 mg BD 4 weeks", "Alternative " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Men > 40", "PSA, DRE (Merck)"],
["After prostate biopsy", "Expected, weeks (Merck)"],
["HIV", "Infection, TB more likely " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["28-year-old, one episode, normal exam", "Urine tests, reassure"],
["58-year-old, 2 months, nocturia", "PSA, DRE, TRUS"],
["Thickened epididymis, night sweats", "GU TB work-up"]])}
` },

{ id: "complications", title: "Complications", html: `<p>Anxiety, sexual avoidance ${LB.exp()}; rarely a missed cancer or TB.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Return if it persists beyond 1 month (Merck).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Blood in semen", [F.s("Examine + urine/STI tests"), F.a, F.d("Red flags or > 40?"), F.a, F.b([["Yes", F.e("PSA, TRUS, urology")], ["No", F.e("Reassure")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No DRE", "Missed nodule", "Examine"],
["Long antibiotics for everyone", "Resistance", "Only for prostatitis"],
["Ignoring TB", "Missed GU TB", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common cause?", "Idiopathic (Merck).")}
${qa("Intern/MO", "Red flags?", "> 1 month, haematuria, LUTS, lesion, systemic symptoms (Merck).")}
${qa("Specialist", "Tests for red flags?", "PSA, transrectal ultrasound, sometimes MRI/cystoscopy (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Hematospermia. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/symptoms-of-genitourinary-disorders/hematospermia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck hematospermia", "<span class='pass'>Read directly</span>", "Causes, red flags"],
["Doses, Bhutan context", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "haemospm"]], "qc")}` }
]
});
