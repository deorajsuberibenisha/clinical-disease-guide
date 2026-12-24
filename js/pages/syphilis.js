/* Syphilis (acquired, in pregnancy, congenital and neurosyphilis). NEW disease (batch N-91, 9 Dec 2026). Related: sti-adult (syndromic
   genital ulcer care), hiv-adult, antenatal-care.
   Sources read: Bhutan STG 2024, chapter 9 STI table (primary, secondary, early latent < 1 year: benzathine penicillin 2.4 million units
   IM single dose, test dose, divided into each buttock; penicillin-sensitive: doxycycline 100 mg BD 14 days or erythromycin 500 mg QID
   14 days; late latent > 1 year or unknown: benzathine 2.4 MU IM weekly × 3, or procaine penicillin 1.2 MU daily 20 days, or doxycycline
   100 mg BD 30 days; follow-up RPR and TPHA after 6 months to see a fall in titre; genital ulcer syndromic flowchart WHO 2021; HIV and
   syphilis testing in ANC). Bhutan HIV guideline 2024 (syphilis rapid tests 6-monthly on PrEP; RPR/TPHA). NEML 2025 (benzathine
   benzylpenicillin 2.4 MU vial — E, all levels; doxycycline 100 mg caps; ceftriaxone 1 g/250 mg; erythromycin). Merck Manual
   Professional, Syphilis (Aug 2025: chancre after 3–4 weeks (1–13), heals 3–12 weeks; secondary 6–12 weeks after chancre with palm/
   sole rash, fever, lymphadenopathy, meningitis, uveitis/retinitis, otitis; latent early < 1 year / late; one-third of untreated develop
   tertiary disease — gumma 3–10 years, cardiovascular 10–25 years (aortitis, aortic regurgitation), neurosyphilis types asymptomatic,
   meningovascular 5–10 years, general paresis 15–20 years, tabes dorsalis; RPR/VDRL + treponemal test (TPHA, FTA-ABS, EIA), false-
   positive RPR in TB, endocarditis, SLE, antiphospholipid, pregnancy, vaccines; treatment as above; neurosyphilis aqueous penicillin
   4 MU IV q4h 10–14 days; JHR within 6–12 h; RPR at 6 and 12 months — 4-fold fall; 15–25% serofast; treat partners within 90 days
   presumptively; doxy-PEP). Merck, Congenital syphilis (pregnancy single dose for early stage; erythromycin inadequate, tetracycline
   contraindicated; ultrasound in second half; early congenital features — rash palms/soles, snuffles, hepatosplenomegaly,
   pseudoparalysis; late — Hutchinson teeth, saddle nose, sabre shins, interstitial keratitis, deafness). CDC STI Treatment
   Guidelines 2021, Congenital syphilis (aqueous penicillin G 50,000 units/kg IV q12h first 7 days then q8h, total 10 days; procaine
   50,000 units/kg IM daily 10 days; benzathine 50,000 units/kg IM single dose for scenarios with normal evaluation).
   Doses therefore from two sources (STG + Merck; CDC + Merck for newborn). Images: CDC PHIL (public domain). */
registerPage({
id: "syphilis",
title: "Syphilis",
subtitle: "A sexually transmitted (and mother-to-baby) infection with Treponema pallidum that moves through stages: a painless ulcer, then a rash on the palms and soles, then years of silent latency, and finally damage to the brain, eyes, aorta and bones. One injection of benzathine penicillin cures early disease; three weekly injections cure late latent disease. Screening every pregnant woman prevents congenital syphilis.",
age: "Adolescents, adults, pregnancy and newborns", specs: ["id", "derm", "obg", "neo"],
keywords: ["syphilis", "Treponema pallidum", "chancre", "secondary syphilis", "latent syphilis", "tertiary syphilis", "neurosyphilis", "ocular syphilis", "congenital syphilis", "syphilis in pregnancy", "RPR", "VDRL", "TPHA", "benzathine penicillin", "Jarisch-Herxheimer", "gumma", "tabes dorsalis", "general paresis", "genital ulcer", "EMTCT"],
related: ["sti-adult","hiv-adult","antenatal-care","uveitis","aortic-aneurysm-dissection","dementia-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Painless genital, anal or oral ulcer, or a non-itchy rash on the palms and soles = think syphilis; confirm with RPR plus a treponemal test (Merck).${r(2)} Early syphilis (< 1 year): ${dr("benzathine_pen", "benzathine penicillin")} 2.4 million units IM once; late latent or unknown: once weekly × 3 (Bhutan STG; Merck).${r(1, 2)} Neurosyphilis and eye or ear syphilis need IV penicillin (Merck).</p>
<div class="glance">
<div><h4>Stage 1</h4><p>Painless chancre 3–4 weeks after sex (Merck).</p></div>
<div><h4>Stage 2</h4><p>Palm/sole rash, fever, nodes, 6–12 weeks later.</p></div>
<div><h4>Test</h4><p>RPR (titre) + TPHA/EIA (confirm).</p></div>
<div><h4>Treat</h4><p>Benzathine penicillin 2.4 MU IM.</p></div>
<div><h4>Pregnancy</h4><p>Penicillin only — desensitise if allergic.</p></div>
<div><h4>Follow</h4><p>RPR at 6 and 12 months: 4-fold fall.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 (chapter 9) gives the stage-based regimens below; benzathine benzylpenicillin 2.4 MU is on the NEML (E, all levels) ${r(1, 3)}. Antenatal HIV and syphilis testing is part of the elimination of mother-to-child transmission programme; Bhutan HIV guideline advises 6-monthly syphilis rapid tests for people on PrEP ${r(4)}. STG asks for a test dose and splitting the injection into each buttock. Treat partners; test for HIV and hepatitis B.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Feature", "Detail"], [
["Cause", "Treponema pallidum, a spirochaete that cannot be cultured (Merck)"],
["Spread", "Sexual contact (genital, anal, oral); mother to baby across the placenta; rarely blood"],
["Burden", "About 70 million cases worldwide; congenital syphilis rising (Merck)"],
["Infectious stages", "Primary, secondary and early latent (relapses possible in the first year)"],
["Natural history", "About one-third of untreated people develop tertiary disease years to decades later (Merck)"],
["Link with HIV", "Ulcers raise HIV transmission; always test for HIV (Merck; Bhutan STG)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Untreated syphilis", [F.s("Treponemes enter mucosa/skin; reach nodes in hours"), F.a, F.e("Primary: chancre (3–4 weeks)"), F.a, F.e("Secondary: bloodstream spread — rash, nodes, meningitis, uveitis"), F.a, F.e("Latent: no signs, serology positive"), F.a, F.e("Tertiary: gumma, aortitis, neurosyphilis (years–decades)")])}
<p>The nervous system can be invaded at any stage — so eye, ear or neurological symptoms at any stage mean neurosyphilis treatment (Merck) ${r(2)}.</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source A", "Source B", "This guide"], [
["Late latent, penicillin allergy", "Doxycycline 100 mg BD 30 days (Bhutan STG)", "28 days (Merck)", "28–30 days; prefer penicillin"],
["Late latent alternative", "Procaine penicillin 1.2 MU daily × 20 days (Bhutan STG)", "Not listed (Merck)", "Use if benzathine unavailable"],
["Early syphilis, allergy", "Erythromycin 500 mg QID × 14 days allowed (Bhutan STG)", "Doxycycline first; azithromycin resistance common (Merck)", "Doxycycline; never erythromycin/azithromycin in pregnancy"],
["Follow-up", "RPR + TPHA at 6 months (Bhutan STG)", "RPR at 6 and 12 months, then yearly (Merck)", "RPR at 6 and 12 months; TPHA stays positive"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Stage", "When", "Features (Merck)"], [
["Primary", "3–4 weeks (1–13)", "Single painless, firm-based ulcer (chancre) on penis, vulva, cervix, anus, mouth; rubbery non-tender nodes; heals in 3–12 weeks; often unnoticed"],
["Secondary", "6–12 weeks after chancre", "Symmetric non-itchy scaly rash incl. palms and soles; mucous patches, condylomata lata, patchy hair loss; fever, malaise, generalised nodes; headache (meningitis), uveitis/retinitis, hearing loss, hepatitis"],
["Early latent", "< 1 year", "No signs; serology positive; relapse possible"],
["Late latent", "≥ 1 year", "No signs; not sexually infectious"],
["Gumma (benign tertiary)", "3–10 years", "Destructive skin, bone, organ masses; boring night-time bone pain"],
["Cardiovascular", "10–25 years", "Ascending aortic aneurysm, aortic regurgitation, coronary ostial narrowing"],
["Neurosyphilis", "Any stage; late forms 5–20 years", "Meningitis, stroke in a young person (meningovascular), dementia with personality change (general paresis), tabes dorsalis (lightning pains, ataxia, lost reflexes, Argyll Robertson pupils)"],
["Congenital", "Birth–2 years; late > 2 years", "Rash on palms/soles, snuffles, hepatosplenomegaly, anaemia, pseudoparalysis; later Hutchinson teeth, saddle nose, sabre shins, keratitis, deafness (Merck)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Genital herpes", "Multiple painful vesicles/ulcers"],
["Chancroid", "Painful ragged ulcer, suppurative buboes (STG: ceftriaxone/azithromycin)"],
["Lymphogranuloma venereum, donovanosis", "Buboes; beefy red painless ulcer"],
["Pityriasis rosea, drug rash, psoriasis", "Herald patch; palms/soles usually spared"],
["Primary HIV seroconversion", "Fever, rash, sore throat — test for both"],
["False-positive RPR", "TB, endocarditis, SLE, antiphospholipid syndrome, pregnancy, recent vaccines — treponemal test negative (Merck)"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use", "Note"], [
["RPR / VDRL (non-treponemal)", "Screening and monitoring", "Titre (e.g. 1:16) tracks activity; falls after cure (Merck)"],
["TPHA / TP-EIA / rapid treponemal test", "Confirms", "Usually stays positive for life — not for monitoring (Merck)"],
["Dual HIV/syphilis rapid test", "ANC and outreach", "Bhutan EMTCT programme " + LB.loc() + ""],
["Dark-field microscopy / PCR of ulcer", "Early chancre before serology turns positive", "Referral labs only"],
["HIV, hepatitis B tests", "All patients", "Bhutan STG"],
["CSF (cells, protein, VDRL)", "Neurological, eye or ear signs; treatment failure", "Merck"],
["Eye and hearing exam", "Any visual or hearing symptoms", "Ocular/otic syphilis"],
["Newborn: RPR (compare with mother's), CBC, LFT, CSF, long-bone X-ray", "Congenital evaluation", "CDC 2021; Merck"]])}
<p>Interpretation: RPR + and treponemal + = syphilis (current or past — history and titre decide). RPR + and treponemal − = false positive. RPR − and treponemal + = past treated or very early/late infection — treat if no treatment record (Merck) ${r(2)}.</p>
` },

{ id: "staging", title: "Stage-based treatment tool", html: `
<p>Choose the patient group, stage and allergy status; for newborns, enter weight for the penicillin dose (Bhutan STG; Merck; CDC 2021).</p>
<div class="calc" data-calc="syphplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Primary, secondary, early latent:</b> ${dr("benzathine_pen", "benzathine penicillin")} 2.4 million units IM single dose, 1.2 MU each buttock (Bhutan STG; Merck).${r(1, 2)}</li>
<li><b>Late latent, unknown duration, tertiary (not neuro):</b> 2.4 MU IM weekly × 3 (Bhutan STG; Merck).</li>
<li><b>Neurosyphilis, ocular, otic:</b> aqueous ${dr("benzylpenicillin")} 4 million units IV every 4 h for 10–14 days (Merck); ceftriaxone 2 g daily × 14 days if allergic (Merck).${r(2)}</li>
<li><b>Penicillin allergy (non-pregnant):</b> ${dr("doxycycline")} 100 mg BD × 14 days (early) or 28–30 days (late) (Merck; Bhutan STG). Avoid azithromycin — resistance (Merck).</li>
<li><b>Pregnancy:</b> penicillin by stage; if allergic, admit and desensitise; erythromycin does not treat the fetus (Merck).${r(5)}</li>
<li><b>Jarisch–Herxheimer reaction</b> (fever, rigors, headache 6–12 h after the first dose, especially secondary syphilis): paracetamol and reassurance; it is not allergy (Merck).</li>
<li><b>Partners:</b> sexual contacts within 90 days of early syphilis — treat presumptively even if tests negative (Merck).</li>
<li>Counsel: no sex until lesions heal and partners treated; condoms; HIV test (Bhutan STG).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Dose", "Notes"], [
[dr("benzathine_pen", "Benzathine benzylpenicillin"), "2.4 MU IM once (early) or weekly × 3 (late)", "NEML E; do not use benzathine–procaine mixtures (Merck)"],
[dr("benzylpenicillin", "Benzylpenicillin (aqueous)"), "4 MU IV every 4 h × 10–14 days (neuro); newborn 50,000 units/kg per dose", "Merck; CDC 2021"],
["Procaine benzylpenicillin", "1.2 MU IM daily × 20 days (late latent, STG); newborn 50,000 units/kg daily × 10 days (CDC)", "Check local supply"],
[dr("doxycycline"), "100 mg BD 14 days (early); 28–30 days (late)", "Not in pregnancy or young children"],
[dr("erythromycin"), "500 mg QID × 14 days (STG alternative)", "Inadequate in pregnancy (Merck)"],
[dr("ceftriaxone"), "1 g daily 10–14 days (early); 2 g daily 14 days (neuro)", "Optimal regimen uncertain (Merck)"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Pregnancy", "Treat by stage with penicillin; desensitise if allergic; ultrasound if diagnosed after 20 weeks; JHR may cause preterm contractions (Merck)"],
["Newborn of infected mother", "Evaluate and treat per maternal treatment adequacy — see tool (CDC 2021) " + r(6) + ""],
["HIV", "Same regimens; closer serological follow-up; neurosyphilis more likely (Merck)"],
["Children with acquired syphilis", "Consider sexual abuse " + LB.exp() + ""],
["People on PrEP", "6-monthly syphilis tests (Bhutan HIV guideline)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["ANC test reactive at 32 weeks, no previous record", "Treat as late latent (3 weekly doses) unless early; ultrasound; plan newborn evaluation"],
["Pregnant woman with penicillin anaphylaxis", "Refer for desensitisation and penicillin (Merck)"],
["Young man with stroke and reactive RPR", "Meningovascular syphilis possible — CSF, IV penicillin (Merck)"],
["Sudden blurred vision with rash", "Ocular syphilis — IV penicillin as neurosyphilis; eye referral"],
["RPR titre not falling 4-fold after 12 months", "Retest HIV; CSF; retreat with weekly × 3 (Merck)"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Stillbirth, preterm birth, congenital syphilis", "Merck"],
["Neurosyphilis — stroke, dementia, tabes, deafness, blindness", "Merck"],
["Aortic aneurysm and regurgitation", "Merck"],
["Gummatous destruction of bone/palate", "Merck"],
["Higher HIV acquisition and transmission", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>RPR at 6 and 12 months (and yearly until negative); a <b>4-fold fall</b> = response (Merck; Bhutan STG 6 months).</li>
<li>15–25% stay serofast with a low titre — follow clinically; check HIV (Merck).</li>
<li>A sustained 4-fold rise = reinfection or failure — retreat (Merck).</li>
<li>Neurosyphilis: CSF every 6 months until normal (Merck).</li>
<li>Infants: RPR every 3 months until negative (Merck).</li>
</ul>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Secondary syphilis on the palms", src: "images/syphilis-palms.jpg", mod: "Clinical photograph", ctx: "Secondary syphilis", loc: "Palms of both hands", find: "Multiple round, reddish-brown, slightly scaly macules and papules across both palms", interp: "A palm/sole rash in a sexually active person is secondary syphilis until RPR and a treponemal test show otherwise (Merck)", by: "CDC / Robert Sumpter (PHIL 6809)", page: "https://commons.wikimedia.org/wiki/File:Secondary_Syphilis_on_palms_CDC_6809_lores.rsh.jpg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Reactive syphilis test or typical lesion", [F.e("RPR titre + treponemal test; HIV test"), F.a, F.d("Eye, ear or neurological signs?"), F.a, F.b([["Yes", F.e("CSF; IV penicillin 10–14 days")], ["No", F.d("Infection < 1 year?")]]), F.a, F.b([["Yes", F.e("Benzathine 2.4 MU once")], ["No / unknown", F.e("Benzathine 2.4 MU weekly × 3")]]), F.a, F.e("Treat partners; RPR at 6 and 12 months")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Using TPHA to judge cure", "Stays positive for life", "Follow RPR titre"],
["Erythromycin in pregnancy", "Does not cure the fetus (Merck)", "Desensitise and give penicillin"],
["Calling JHR an allergy", "Patient denied future penicillin", "Explain JHR before injecting"],
["Single dose for unknown-duration latent", "Undertreatment", "Three weekly doses"],
["Not treating partners", "Reinfection", "Presumptive partner treatment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical primary lesion?", "Single painless indurated ulcer with rubbery nodes (Merck).")}
${qa("Student", "Which test monitors response?", "RPR/VDRL titre — 4-fold fall (Merck).")}
${qa("Intern/MO", "Treatment of early latent syphilis?", "Benzathine penicillin 2.4 MU IM once (Bhutan STG; Merck).")}
${qa("Intern/MO", "Fever and rigors 8 hours after injection?", "Jarisch–Herxheimer reaction — supportive (Merck).")}
${qa("Specialist", "Newborn of untreated mother with abnormal exam: dose?", "Aqueous penicillin 50,000 units/kg IV q12h (first week) then q8h, total 10 days (CDC 2021).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024, chapter 9 (STI: syphilis). Thimphu; 2024.</li>
<li id="ref-2">Merck Manual Professional Version. Syphilis. Updated Aug 2025. <a href="https://www.merckmanuals.com/professional/infectious-diseases/sexually-transmitted-infections-stis/syphilis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
<li id="ref-4">Ministry of Health, Bhutan. National guideline for HIV care and treatment 2024 (PrEP monitoring).</li>
<li id="ref-5">Merck Manual Professional Version. Congenital syphilis. 2026. <a href="https://www.merckmanuals.com/professional/pediatrics/infections-in-neonates/congenital-syphilis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-6">Workowski KA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1. <a href="https://www.cdc.gov/std/treatment-guidelines/congenital-syphilis.htm" target="_blank" rel="noopener">cdc.gov</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML / HIV guideline", "<span class='pass'>Read</span>", "STG ch 9 regimens; NEML benzathine E"],
["Merck (syphilis, congenital), CDC 2021", "<span class='pass'>Read directly</span>", "2021–2026"],
["Doses", "<span class='pass'>Two sources</span>", "STG + Merck; CDC + Merck (newborn)"],
["Child acquired syphilis — abuse", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "syphplan"]], "qc")}` }
]
});
