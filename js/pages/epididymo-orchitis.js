/* Epididymo-orchitis (acute scrotal pain from infection) — adolescents and adults, with notes for children. NEW page (batch N-11, 4 Dec 2026).
   Sources read directly: CDC STI Treatment Guidelines 2021 — Epididymitis (MMWR, PMC8344968); Merck Manual Professional — Epididymitis
   (Shenot, full review Dec 2025, updated Apr 2026); EAU Guidelines on Paediatric Urology 2026 §8 Acute scrotum (uroweb.org);
   Bhutan STG 2024 — STI syndromic management (gonorrhoea ceftriaxone 250 mg IM + azithromycin 1 g or doxycycline 100 mg BD 7 days;
   urethral discharge "sometimes with scrotal swelling and pain") and mumps orchitis; Bhutan NEML 2025 (ceftriaxone 250 mg and 1 g, doxycycline
   100 mg, ciprofloxacin 500 mg, cotrimoxazole; levofloxacin restricted to MDR-TB). */
registerPage({
id: "epididymo-orchitis",
title: "Epididymo-orchitis",
subtitle: "A painful swollen scrotum is torsion until proven otherwise. Epididymitis comes on over days with urinary or urethral symptoms; under 35 it is usually chlamydia or gonorrhoea (ceftriaxone plus doxycycline), over 35 usually urinary bacteria (fluoroquinolone). Treat partners and test for HIV and syphilis",
age: "Adolescents & adults", specs: ["uro", "surg", "id", "emerg"],
keywords: ["epididymitis", "epididymo-orchitis", "orchitis", "scrotal pain", "acute scrotum", "testicular pain", "swollen testis", "mumps orchitis", "testicular torsion", "Prehn sign", "chlamydia", "gonorrhoea", "urethritis", "tuberculous epididymitis", "scrotal abscess", "pyocele", "Fournier"],
related: ["sti-adult","hernia-adult","hydrocele-varicocele","tb-adult","immunisation-schedule"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Epididymitis is inflammation of the coiled tube behind the testis; when the testis is also involved it is epididymo-orchitis. Acute means less than 6 weeks (CDC 2021). It must be told apart from <b>testicular torsion</b>, a surgical emergency with a 4–6 hour window (EAU 2026).</p>
<div class="glance">
<div><h4>First thought</h4><p><b>Torsion?</b> Sudden severe pain, vomiting, high-riding or horizontal testis, under 30 → urgent surgical exploration; ultrasound must not delay it (EAU, Merck).</p></div>
<div><h4>Under 35 / sexually active</h4><p>Chlamydia, gonorrhoea → <b>ceftriaxone 500 mg IM once + doxycycline 100 mg twice daily for 10 days</b> (CDC 2021).</p></div>
<div><h4>Over 35 / catheter / prostate</h4><p>Coliforms → <b>levofloxacin 500 mg daily for 10 days</b> (CDC); NEML alternative ciprofloxacin or cotrimoxazole by culture.</p></div>
<div><h4>Support</h4><p>Bed rest, scrotal support, ice, NSAID (CDC, Merck).</p></div>
<div><h4>Partners</h4><p>Last 60 days, tested and treated; no sex until both treated (CDC).</p></div>
<div><h4>Review</h4><p>No better in 72 hours → re-examine: abscess, infarction, tumour, TB (CDC).</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 manages urethral discharge with scrotal swelling syndromically for <b>gonorrhoea plus chlamydia</b> (ceftriaxone 250 mg IM once + azithromycin 1 g, or doxycycline 100 mg twice daily for 7 days when azithromycin is unavailable). For epididymitis this guide follows CDC 2021: ceftriaxone 500 mg and doxycycline for <b>10 days</b>. NEML 2025 has ceftriaxone 250 mg and 1 g vials, doxycycline, ciprofloxacin and cotrimoxazole; levofloxacin is restricted to MDR-TB. Mumps orchitis is listed in the STG mumps section. Tuberculous epididymitis should be remembered in Bhutan. ${LB.bt()} ${LB.loc()}</p>`)}
` },

{ id: "overview", title: "Causes by age", html: `
${tbl(["Group", "Usual cause", "Clue"], [
["Infants under 1 year", "Urinary infection, urinary tract anomaly; often post-infectious", "Ill infant, urine dipstick positive"],
["Boys 12–15 years", "Often non-bacterial/post-viral (EAU peak); torsion is the main alternative", "Urine often normal — exclude torsion"],
["Sexually active under 35", "<i>C. trachomatis</i>, <i>N. gonorrhoeae</i>, <i>M. genitalium</i>", "Urethral discharge or dysuria (may be silent)"],
["Insertive anal sex", "STI organisms + enteric bacteria (CDC)", "—"],
["Over 35, catheter, recent instrumentation, enlarged prostate", "<i>E. coli</i> and other coliforms (Merck)", "Urinary symptoms, positive urine culture"],
["Any age, mumps", "Mumps virus orchitis (usually after puberty)", "Parotid swelling a few days earlier"],
["Chronic (6 weeks or more)", "Tuberculosis is the commonest granulomatous cause (CDC)", "Hard, craggy epididymis, beaded vas, sinus"],
["Amiodarone, heavy lifting", "Chemical/non-infective (Merck: urine reflux with Valsalva)", "Urine clear"]])}
<p>From CDC 2021,${r(1)} Merck${r(2)} and EAU 2026.${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Infection ascends", [F.s("Urethritis (STI) or bladder infection (coliforms)"), F.a, F.s("Organisms travel up the vas deferens"), F.a, F.s("Tail of epididymis inflamed → spreads along epididymis"), F.a, F.e("Testis involved (epididymo-orchitis); reactive hydrocele"), F.a, F.e("Untreated: abscess, pyocele, testicular infarction, infertility, chronic pain")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "CDC 2021", "Merck 2025/26", "Bhutan STG 2024", "This guide"], [
["Ceftriaxone dose", "500 mg IM once (1 g if 150 kg or more)", "Single dose added if STI suspected", "250 mg IM (gonorrhoea)", "500 mg IM (2 × 250 mg vials) for epididymitis"],
["Chlamydia cover", "Doxycycline 10 days", "Doxycycline preferred for STI", "Doxycycline 7 days or azithromycin 1 g", "Doxycycline 100 mg BD 10 days"],
["Enteric cause", "Levofloxacin 500 mg daily 10 days", "Levofloxacin; alternatives doxycycline or TMP-SMX DS", "—", "Levofloxacin if obtainable; else ciprofloxacin 500 mg BD or cotrimoxazole by culture (expert opinion)"],
["Ultrasound", "Only if torsion suspected or diagnosis unclear", "Colour Doppler for under 30s to exclude torsion", "—", "Doppler if available, but never delay exploration for torsion (EAU)"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>One-sided scrotal pain and swelling developing over 1–2 days; may radiate to the groin or lower abdomen (Merck).</li><li>Urethral discharge or dysuria (STI); frequency, urgency (coliform); fever, nausea in bacterial cases.</li><li>Tender, swollen epididymis behind the testis, starting at the tail (lower pole); tender, thick spermatic cord; reactive hydrocele (CDC).</li><li>Normal position of the testis; cremasteric reflex usually present.</li><li>Sepsis: fever, fast pulse, low BP, toxic look (Merck).</li></ul>
<h3>The typical patient</h3>
<p>Karma, 23, has had burning on passing urine for a week and now a painful, swollen left scrotum for 2 days, with fever of 38 °C. The left epididymis is swollen and tender behind a normally lying testis; there is a scanty urethral discharge. Urine dipstick: leucocytes positive. <b>Acute epididymo-orchitis, probably chlamydia/gonorrhoea</b>. He receives ceftriaxone 500 mg IM and doxycycline 100 mg twice daily for 10 days, ibuprofen and scrotal support, an HIV and syphilis test, and partner notification for his girlfriend; he is told to return if not better in 3 days.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue", "Action"], [
["<b>Testicular torsion</b>", "Sudden severe pain, vomiting, under 30 (peaks at puberty), high-riding horizontal testis, absent cremasteric reflex, no urinary symptoms", "Urgent exploration within 4–6 h; Doppler only if it causes no delay (EAU)"],
["Torsion of the appendix testis", "Child; pain at the upper pole; 'blue dot'", "Conservative if sure; explore if in doubt (EAU)"],
["Strangulated inguinal hernia", "Swelling extends into groin, cannot get above it; vomiting", "Surgery"],
["Testicular tumour", "Hard lump in the testis, not tender; swelling not settling after antibiotics", "Ultrasound, AFP, β-hCG, LDH (Merck)"],
["Fournier gangrene", "Spreading redness, crepitus, black skin, very ill", "Emergency debridement (see Necrotising infections)"],
["Mumps orchitis", "Parotitis a few days before, post-pubertal", "Supportive"],
["Tuberculous epididymitis", "Chronic, craggy, sinus, TB history", "TB work-up"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li><b>Urine dipstick and microscopy</b> of first-void urine: leucocyte esterase positive or 10 or more white cells per high-power field supports epididymitis (CDC).</li><li><b>Urethral Gram stain</b> where available: 2 or more white cells per oil field; intracellular Gram-negative diplococci = gonorrhoea (CDC).</li><li>NAAT for chlamydia and gonorrhoea (urine) if available; urine culture for all (CDC).</li><li><b>HIV and syphilis tests</b> for all (CDC).</li><li><b>Colour Doppler ultrasound</b>: to exclude torsion in young patients or if the diagnosis is uncertain; it does not rule out partial torsion and must not delay surgery (CDC, EAU).</li><li>CBC, CRP, blood culture if febrile or septic; glucose.</li><li>Chronic or not settling: ultrasound for abscess or tumour; TB work-up (urine for AFB/GeneXpert, chest X-ray).</li></ul>
` },

{ id: "staging", title: "Scrotal pain: torsion check and treatment planner", html: `
<p>Tick the findings to see whether torsion must be excluded first, and get the antibiotic regimen (CDC 2021, Merck, EAU 2026, NEML 2025).</p>
<div class="calc" data-calc="epiorchcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Exclude torsion first</h3>
<p>Sudden onset, severe pain, vomiting, age under 30, abnormal testis position or lie → call the surgeon now; exploration within hours (EAU strong recommendation).</p>
<h3>2. Presumptive antibiotics at the first visit (CDC 2021)</h3>
${tbl(["Likely cause", "Regimen"], [
["Chlamydia/gonorrhoea (most under 35)", "<b>Ceftriaxone 500 mg IM single dose + doxycycline 100 mg orally twice daily for 10 days</b>"],
["STI + enteric (insertive anal sex)", "Ceftriaxone 500 mg IM once + levofloxacin 500 mg once daily for 10 days"],
["Enteric only (older, catheter, after instrumentation; gonorrhoea excluded)", "Levofloxacin 500 mg once daily for 10 days; by culture. NEML: ciprofloxacin 500 mg twice daily for 10 days or cotrimoxazole 960 mg twice daily"],
["Severe/septic", "Admit; IV ceftriaxone 1–2 g daily (Merck: third-generation cephalosporin or aminoglycoside) + doxycycline if STI possible"]])}
<h3>3. Supportive care</h3>
<ul><li>Bed rest, scrotal elevation/support (tight underwear or jockstrap), ice packs, NSAID (ibuprofen 400 mg 8-hourly) until fever and inflammation settle (CDC, Merck).</li><li>Pain may take a few weeks to settle completely after antibiotics (CDC).</li></ul>
<h3>4. STI care</h3>
<ul><li>No sex until patient and partners are treated and symptoms resolve.</li><li>Notify and treat partners from the 60 days before symptoms (or the last partner) (CDC).</li><li>Condoms; HIV and syphilis tests.</li></ul>
<h3>5. Admit or refer</h3>
<p>Possible torsion, abscess, testicular infarction, Fournier gangrene, sepsis, diabetes with severe disease, or unable to take oral treatment (CDC). Abscess or pyocele needs drainage (Merck).</p>
<h3>6. Children</h3>
<p>Exclude torsion; urine dipstick and culture; antibiotics only if UTI is shown (amoxicillin–clavulanate or cefalexin by weight; see UTI child page); renal ultrasound for infants or recurrent episodes ${LB.exp()}.</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Use"], [
[dr("ceftriaxone"), "500 mg IM once (two 250 mg vials, or 1 g vial — use half); 1 g if 150 kg or more; septic: 1–2 g IV daily", "STI cover (CDC 2021)"],
[dr("doxycycline"), "100 mg orally twice daily for 10 days", "Chlamydia (CDC; STG 7 days for uncomplicated chlamydia)"],
[dr("levofloxacin"), "500 mg once daily for 10 days", "Enteric organisms (CDC) — NEML restricts to MDR-TB"],
[dr("ciprofloxacin"), "500 mg twice daily for 10 days", "NEML alternative for enteric cause, by culture (expert opinion)"],
[dr("cotrimoxazole"), "960 mg (DS) twice daily for 10 days", "Alternative (Merck)"],
[dr("ibuprofen"), "400 mg 8-hourly with food", "Pain, inflammation (CDC, Merck)"]])}
<p>Two sources for regimens: CDC 2021 and Merck; Bhutan STG for the gonorrhoea/chlamydia drugs.${r(1)}${r(2)}${r(4)} NEML 2025.${r(5)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Adolescents</b>", "Torsion peaks at puberty — exclude it before calling it epididymitis (EAU)"],
["<b>HIV</b>", "Same regimen (CDC); think CMV, salmonella, fungi, TB if not responding"],
["<b>Older men with catheters</b>", "Recurrent epididymitis — consider suprapubic catheter or self-catheterisation (Merck)"],
["<b>Penicillin allergy</b>", "Cross-reaction with ceftriaxone is negligible (CDC); severe reactions — specialist advice"],
["<b>Weight 150 kg or more</b>", "Ceftriaxone 1 g (CDC)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["14-year-old with 4 hours of severe scrotal pain and vomiting", "Torsion until proven otherwise — urgent exploration; do not wait for ultrasound"],
["Swelling persists after 10 days of antibiotics", "Ultrasound: abscess, infarction, tumour; TB work-up (CDC)"],
["Hard, painless epididymal nodule with discharging sinus", "Tuberculous epididymitis — TB tests; refer"],
["Partner refuses to attend", "Give the patient treatment to deliver if possible (expedited partner therapy, CDC); counsel"],
["Bilateral painful swelling after parotitis", "Mumps orchitis — supportive; explain fertility risk is usually low"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Abscess, pyocele (pus in a hydrocele), testicular infarction (Merck).</li><li>Chronic epididymitis / scrotal pain.</li><li>Reduced fertility (especially bilateral or chlamydial/gonococcal) (CDC).</li><li>Spread of STI to partners; missed HIV or syphilis.</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Return if no improvement within 72 hours (CDC) or if pain suddenly worsens.</li><li>Review at the end of treatment: residual swelling → ultrasound for alternative diagnoses (CDC).</li><li>Retest for chlamydia/gonorrhoea at about 3 months if positive (reinfection common) ${LB.exp()}.</li></ul>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image available yet; describe findings from the sections above.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute painful scrotum", [F.d("Sudden severe pain, vomiting, abnormal testis lie, age under 30?"), F.a, F.b([["Yes", F.e("Torsion — urgent surgical exploration (4–6 h window)")], ["No", F.s("Tender epididymis, urinary/urethral symptoms → urine tests")]]), F.a, F.d("Age / risk?"), F.a, F.b([["Under 35, sexually active", F.s("Ceftriaxone 500 mg IM + doxycycline 10 d; partners; HIV/syphilis")], ["Older, catheter, instrumentation", F.s("Fluoroquinolone 10 d by culture")]]), F.a, F.d("Better in 72 h?"), F.a, F.b([["No", F.e("Ultrasound: abscess, infarction, tumour, TB")], ["Yes", F.ok("Complete course")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling torsion 'epididymitis' in a teenager", "Testis lost after 6 hours", "Explore if in doubt"],
["Waiting for ultrasound before surgery for torsion", "Delay", "Clinical decision (EAU)"],
["Ciprofloxacin alone in a young man", "Misses gonorrhoea/chlamydia", "Ceftriaxone + doxycycline"],
["Not treating partners", "Reinfection, spread", "Partner notification (CDC)"],
["Ignoring persistent swelling", "Missed tumour or TB", "Ultrasound after treatment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most important differential of acute scrotal pain?", "Testicular torsion — a surgical emergency.")}
${qa("Student", "Commonest causes of epididymitis under 35?", "Chlamydia trachomatis and Neisseria gonorrhoeae.")}
${qa("Intern/MO", "CDC 2021 regimen for STI-related epididymitis?", "Ceftriaxone 500 mg IM once plus doxycycline 100 mg twice daily for 10 days.")}
${qa("Intern/MO", "When do you re-evaluate?", "If no improvement within 72 hours, or swelling persists after treatment.")}
${qa("Specialist", "Commonest cause of chronic granulomatous epididymitis?", "Tuberculosis (CDC 2021).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021 — Epididymitis. MMWR Recomm Rep 2021;70(4):1–187. doi:<a href="https://doi.org/10.15585/mmwr.rr7004a1" target="_blank" rel="noopener">10.15585/mmwr.rr7004a1</a></li>
<li id="ref-2">Shenot PJ. Epididymitis. Merck Manual Professional Version. Full review December 2025, updated April 2026. <a href="https://www.merckmanuals.com/professional/genitourinary-disorders/penile-and-scrotal-disorders/epididymitis" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">European Association of Urology. Guidelines on Paediatric Urology 2026 — Chapter 8 Acute scrotum. <a href="https://uroweb.org/guidelines/paediatric-urology/chapter/acute-scrotum" target="_blank" rel="noopener">uroweb.org</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — Sexually transmitted infections (syndromic management) and Mumps.</li>
<li id="ref-5">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["CDC STI 2021 epididymitis", "<span class='pass'>Read directly</span>", "Diagnosis, regimens, follow-up, partners"],
["Merck 2025/26", "<span class='pass'>Read directly</span>", "Causes by age, torsion, alternatives, sepsis"],
["EAU Paediatric 2026", "<span class='pass'>Read directly</span>", "Age peaks, torsion window, recommendations"],
["Bhutan STG 2024", "<span class='pass'>Read directly</span>", "Gonorrhoea/chlamydia regimens; scrotal swelling in urethral discharge"],
["Regimen (two sources)", "<span class='pass'>Checked</span>", "CDC and Merck agree on ceftriaxone + doxycycline / fluoroquinolone"],
["Ciprofloxacin substitute; child management; retest", "<span class='unv'>Expert opinion</span>", "Marked"],
["Image", "<span class='pass'>Checked</span>", "CC0"],
["Calculator", "<span class='pass'>Tested</span>", "scrotalplan"]], "qc")}` }
]
});
