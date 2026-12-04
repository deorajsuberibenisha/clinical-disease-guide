/* Pelvic organ prolapse — women. NEW disease (batch N-9, 4 Dec 2026).
   Sources read directly: NICE NG123 Urinary incontinence and pelvic organ prolapse in women (recommendations 1.6–1.8: assessment,
   lifestyle, vaginal oestrogen, supervised pelvic floor muscle training ≥16 weeks, pessaries incl. 6-monthly removal, surgery choices
   and mesh cautions; 1.4.4–1.4.5 PFMT dose) read in browser; Merck Manual Professional — Overview of pelvic organ prolapse (Kilpatrick,
   Jul 2026: types, risk factors, POP-Q stages); Bhutan NEML 2025 (conjugated oestrogen 0.625 mg tablet only — no vaginal oestrogen
   cream or ring listed). Bhutan STG 2024 has no prolapse section. */
registerPage({
id: "prolapse-adult",
title: "Pelvic Organ Prolapse (Uterine & Vaginal Prolapse)",
subtitle: "A bulge or dragging feeling in the vagina after childbirth or in later life is common, especially after many vaginal births and years of heavy farm work. It is not dangerous in itself. Examine, stage it, rule out a mass, then offer pelvic floor training, a pessary or surgery according to her symptoms and wishes",
age: "Women", specs: ["obg", "surg", "uro"],
keywords: ["pelvic organ prolapse", "uterine prolapse", "procidentia", "cystocele", "rectocele", "enterocele", "vault prolapse", "vaginal prolapse", "POP-Q", "pelvic floor muscle training", "Kegel exercises", "ring pessary", "vaginal pessary", "vaginal hysterectomy", "Manchester repair", "sacrospinous fixation", "mesh", "stress incontinence"],
related: ["menopause-adult", "labour-preg", "constipation-adult", "uti-adult", "obesity-adult", "bph-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">The muscles and ligaments of the pelvic floor hold the uterus, bladder and rectum in place. When they are stretched — mostly by vaginal births, ageing, obesity, constipation and heavy lifting — the vaginal walls or uterus drop down. Many women live with it silently; asking gently is part of every postnatal and older woman's check.</p>
<div class="glance">
<div><h4>Symptoms</h4><p>Something coming down, dragging, a lump at the vulva; urinary or bowel difficulty; worse at day's end.</p></div>
<div><h4>Examine</h4><p>Stage each compartment (POP-Q); exclude a <b>pelvic mass</b> and ulceration; check the pelvic floor squeeze (NICE).</p></div>
<div><h4>Lifestyle</h4><p>Weight loss if BMI over 30; less heavy lifting; treat constipation (NICE).</p></div>
<div><h4>Exercises</h4><p>Supervised pelvic floor training <b>at least 16 weeks</b> for stage 1–2 prolapse (NICE).</p></div>
<div><h4>Pessary</h4><p>For symptomatic prolapse at any stage; <b>remove and check at least every 6 months</b> (NICE).</p></div>
<div><h4>Surgery</h4><p>If other measures fail or are declined: vaginal hysterectomy, sacrospinous fixation, Manchester repair.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no section on prolapse. High parity, home births and heavy agricultural work make uterine prolapse common in older rural women, often presented late with ulcerated procidentia. NEML 2025 lists only <b>conjugated oestrogen 0.625 mg tablets</b> — no vaginal oestrogen cream or ring; ring pessaries are a supply item at gynaecology units. Prolapse surgery is done by gynaecologists at JDWNRH and regional/district hospitals with obstetric surgeons; physiotherapy for pelvic floor training is available at referral hospitals. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Compartment", "Name", "What drops"], [
["Anterior vaginal wall", "Cystocele (urethrocele)", "Bladder (and urethra)"],
["Posterior vaginal wall", "Rectocele; enterocele (higher)", "Rectum; small bowel"],
["Apex", "Uterine prolapse; vault prolapse after hysterectomy", "Uterus or vaginal top"],
["All", "Procidentia (complete prolapse)", "Uterus outside the introitus with both walls"]])}
<p>Usually more than one compartment is involved (Merck).${r(2)}</p>
<h3>Risk factors (Merck)</h3>
<ul><li>Number of vaginal births; long second stage, instrumental delivery, big babies.</li><li>Age and menopause; obesity.</li><li>Raised abdominal pressure: chronic constipation, heavy lifting, chronic cough.</li><li>Previous pelvic surgery; connective tissue disorders.</li></ul>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Pelvic floor failure", [F.s("Childbirth stretches or tears levator muscles and fascia"), F.a, F.s("Ageing and low oestrogen weaken tissues"), F.a, F.s("Repeated straining and lifting push organs down"), F.a, F.e("Vaginal walls/uterus descend → bulge, urinary and bowel symptoms"), F.a, F.e("Exposed cervix or vaginal skin → ulceration, bleeding, infection; kinked urethra → retention, hydronephrosis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NICE NG123 (2019)", "Bhutan reality", "This guide"], [
["Imaging", "Not routinely if prolapse seen on examination", "—", "Ultrasound only for a mass or hydronephrosis concern"],
["Vaginal oestrogen", "Consider with genitourinary menopause signs, and before pessary", "No vaginal oestrogen on NEML", "Use where available; not oral HRT for prolapse"],
["Pelvic floor training", "Supervised ≥16 weeks for stage 1–2", "Physiotherapists mainly at referral hospitals", "Teach exercises at every level; refer for supervision"],
["Pessary care", "Remove at least every 6 months", "Women may live far away", "Teach self-removal where possible; agree visit schedule"],
["Mesh", "Only with registry, written information; limited long-term evidence", "Rarely used", "Native-tissue (suture) repairs preferred"],
["Prophylactic incontinence surgery", "Do not offer to women without incontinence", "—", "Same"]])}
<p>NICE NG123${r(1)}; Merck.${r(2)}</p>
` },

{ id: "presentation", title: "Assessment", html: `
<h3>History (NICE)</h3>
<ul><li>Bulge, dragging, discomfort, difficulty sitting; how it affects work and life.</li><li>Urinary: leakage, urgency, slow stream, needing to push the bulge back to pass urine, infections.</li><li>Bowel: straining, incomplete emptying, digitation; faecal incontinence.</li><li>Sexual function; wish for future children; obstetric history; menopause.</li></ul>
<h3>Examination</h3>
<ul><li>Abdomen and bimanual examination — exclude a <b>pelvic mass</b> (fibroid, ovarian tumour) pushing things down.</li><li>Speculum (Sims) examination at rest and with straining (standing if symptoms are not reproduced).</li><li>Stage each compartment; look for ulceration, atrophy; check pelvic floor contraction.</li></ul>
<h3>POP-Q stages (Merck)</h3>
${tbl(["Stage", "Lowest point"], [["0", "No prolapse"], ["I", "More than 1 cm above the hymen"], ["II", "Within 1 cm above or below the hymen"], ["III", "More than 1 cm below the hymen, but not complete"], ["IV", "Complete eversion"]])}
<h3>The typical patient</h3>
<p>Aum Kinzang, 62, a farmer from Pemagatshel with 7 home births, has felt "something coming out" for 3 years, worse after carrying firewood; now she must push it back to pass urine. Examination shows uterine prolapse to 3 cm beyond the hymen (stage III) with a small ulcer on the cervix; no pelvic mass; residual urine 150 mL. She does not want surgery yet: the ulcer is treated, a ring pessary is fitted after two tries, she is taught pelvic floor exercises and to avoid heavy loads and constipation, and returns in 2 weeks, then every 6 months for pessary removal and checks.</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Pelvic mass (fibroid, ovarian tumour) pushing organs down", "Mass on bimanual examination — investigate first (NICE)"],
["Cervical elongation", "Long cervix but uterus not low"],
["Cervical or vaginal cancer", "Hard, irregular, bleeding lesion — biopsy"],
["Urethral caruncle, Bartholin cyst, vaginal cyst", "Localised lump, not the vaginal wall"],
["Rectal prolapse", "Bowel mucosa from the anus, not the vagina"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Urine dipstick ± culture", "Urinary symptoms"],
["Post-void residual (bladder scan)", "Voiding difficulty"],
["Ultrasound of kidneys", "Large anterior or complete prolapse with retention (hydronephrosis)"],
["Pelvic ultrasound", "Mass suspected"],
["Cervical screening; biopsy of ulcers that do not heal", "Exclude cancer"],
["Urodynamics", "Before surgery when incontinence or voiding problems coexist (NICE)"]])}
` },

{ id: "staging", title: "Prolapse management tool", html: `
<p>Enter the stage and symptoms to get options in line with NICE NG123.</p>
<div class="calc" data-calc="prolapseplan"></div>
` },

{ id: "manage", title: "Management", html: `
<h3>1. Discuss all options (NICE)</h3>
<ul><li>No treatment is reasonable if she is not bothered. Options depend on her wishes, site and stage, fitness, wish for children and previous surgery.</li></ul>
<h3>2. Lifestyle</h3>
<ul><li>Lose weight if BMI over 30; minimise heavy lifting; prevent constipation (fibre, fluid, lactulose); treat chronic cough.</li></ul>
<h3>3. Pelvic floor muscle training</h3>
<ul><li>Supervised programme for at least 16 weeks for stage 1–2 prolapse; at least 8 contractions 3 times a day; continue if it helps (NICE).</li></ul>
<h3>4. Vaginal oestrogen</h3>
<ul><li>Consider for postmenopausal dryness or atrophy, especially before a pessary (NICE) — where available.</li></ul>
<h3>5. Pessary</h3>
<ul><li>Ring (with or without support) first; shelf or Gellhorn for severe prolapse. Several fittings may be needed.</li><li>Explain discharge, bleeding, expulsion, difficulty removing; remove and clean at least every 6 months (more often if she cannot self-manage) (NICE).</li></ul>
<h3>6. Surgery (gynaecologist)</h3>
<ul><li>When symptoms persist or she declines non-surgical care (NICE).</li><li>Uterine prolapse: vaginal hysterectomy ± sacrospinous fixation, sacrospinous hysteropexy, or Manchester repair (uterus preserved) — or sacrohysteropexy with mesh in specialist centres.</li><li>Vault prolapse: sacrospinous fixation or sacrocolpopexy.</li><li>Anterior/posterior repair (colporrhaphy) for cystocele/rectocele.</li><li>Do not add continence surgery for women without incontinence; warn that new incontinence can follow (NICE).</li></ul>
<h3>7. Procidentia with ulcer</h3>
<ul><li>Reduce, rest, daily vaginal packing or pessary, oestrogen if available, treat infection; biopsy non-healing ulcers; then definitive treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose", "Notes"], [
["Vaginal oestrogen (estriol or estradiol cream/tablet) — not on NEML", "Daily for 2 weeks, then twice weekly", "Genitourinary atrophy; before pessary (NICE)"],
["Conjugated oestrogen 0.625 mg (NEML)", "Oral — not a treatment for prolapse", "Systemic HRT risks; do not use for prolapse alone"],
[dr("lactulose"), "15 mL once or twice daily", "Avoid straining"],
["Antibiotic per culture", "—", "UTI or infected ulcer"]])}
<p>Vaginal oestrogen use from NICE NG123;${r(1)} regimen is standard labelling.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "What changes"], [
["<b>Women wanting more children</b>", "Avoid hysterectomy; pelvic floor training or pessary; uterus-preserving surgery only after family complete (NICE regional MDT)"],
["<b>Pregnancy</b>", "Prolapse may worsen; pessary can help; deliver by usual route"],
["<b>After childbirth</b>", "Start pelvic floor exercises early; many improve in the first months"],
["<b>Frail older women</b>", "Pessary or colpocleisis (closure) if not sexually active"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Woman travels 2 days to hospital", "Teach self-removal and cleaning of the pessary; or a longer interval with clear warning signs"],
["Neglected pessary with bleeding and discharge", "Remove (may need anaesthesia), treat infection, examine for fistula or ulcer"],
["Cannot pass urine with complete prolapse", "Reduce the prolapse, catheterise, check kidneys"],
["Ulcer that will not heal", "Biopsy for cancer"]])}
` },

{ id: "complications", title: "Complications", html: `
<ul><li>Ulceration, bleeding, infection of exposed tissue.</li><li>Urinary retention, recurrent UTI, hydronephrosis.</li><li>Pessary: discharge, erosion, fistula if neglected.</li><li>Surgery: recurrence, new incontinence, sexual pain; mesh exposure (NICE).</li></ul>
` },

{ id: "followup", title: "Follow-up", html: `
<ul><li>Pessary review at 2 weeks, then at least 6-monthly (NICE).</li><li>Pelvic floor programme reviewed at 16 weeks.</li><li>After surgery: 6 weeks, then yearly if symptoms.</li></ul>
` },

{ id: "images", title: "Images", html: `
<div class="pair">
${fig({ title: "Uterine prolapse", src: "images/uterine-prolapse.jpg", mod: "Illustration", ctx: "Pelvic organ prolapse", loc: "Pelvis", find: "Uterus descended into the vagina", interp: "Apical prolapse — stage by POP-Q", by: "Mikael Häggström", page: "https://commons.wikimedia.org/wiki/File:Uterine_prolapse.jpg", lic: "CC0" })}
${fig({ title: "Rectocele", src: "images/rectocele-diagram.png", mod: "Diagram", ctx: "Posterior wall prolapse", loc: "Rectovaginal septum", find: "Rectum bulging into the posterior vaginal wall", interp: "Causes incomplete emptying and straining", by: "BruceBlaus", page: "https://commons.wikimedia.org/wiki/File:Rectocele_Diagram.png", lic: "CC BY-SA 4.0" })}
</div>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vaginal bulge", [F.s("History; examine; stage; exclude pelvic mass and cancer"), F.a, F.d("Bothersome?"), F.a, F.b([["No", F.ok("Reassure; lifestyle; exercises")], ["Yes", F.s("Discuss options")]]), F.a, F.e("Stage 1–2: supervised pelvic floor training 16 weeks ± pessary"), F.a, F.e("Any stage: pessary (6-monthly checks)"), F.a, F.d("Not improved or declines?"), F.a, F.e("Surgery: hysterectomy/sacrospinous fixation/Manchester repair")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not examining for a pelvic mass", "Missed tumour", "Bimanual examination always"],
["Fitting a pessary and never reviewing it", "Erosion, fistula", "6-monthly removal"],
["Operating without asking about incontinence and fertility wishes", "Unhappy outcome", "Full history and decision aid"],
["Ignoring constipation and heavy lifting", "Recurrence", "Lifestyle advice"],
["Assuming older women do not want sex", "Wrong operation choice", "Ask"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What are the main risk factors for prolapse?", "Vaginal births (especially many or difficult), age, obesity, chronic straining or heavy lifting (Merck).")}
${qa("Student", "Describe POP-Q stage II.", "Lowest point within 1 cm above or below the hymen (Merck).")}
${qa("Intern/MO", "First-line non-surgical treatment for stage 1–2 prolapse?", "Supervised pelvic floor muscle training for at least 16 weeks (NICE).")}
${qa("Intern/MO", "How often should a pessary be removed and checked?", "At least every 6 months (NICE).")}
${qa("Specialist", "Uterus-preserving surgical options for uterine prolapse?", "Sacrospinous hysteropexy with sutures or Manchester repair (and sacrohysteropexy with mesh in specialist centres) (NICE).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management. NICE guideline NG123 (2019). <a href="https://www.nice.org.uk/guidance/ng123" target="_blank" rel="noopener">nice.org.uk</a></li>
<li id="ref-2">Kilpatrick C. Overview of pelvic organ prolapse. Merck Manual Professional Version. Reviewed July 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/pelvic-organ-prolapse-pop/overview-of-pelvic-organ-prolapse-pop" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NICE NG123", "<span class='pass'>Read directly</span>", "Recommendations 1.6–1.8 and PFMT dose"],
["Merck 2026", "<span class='pass'>Read directly</span>", "Types, risk factors, POP-Q"],
["Bhutan STG", "<span class='unv'>Not read</span>", "No section exists; rural burden statement is clinical experience, not a cited survey"],
["Vaginal oestrogen regimen", "<span class='unv'>Not read</span>", "Standard labelling; not on NEML"],
["Calculator", "<span class='pass'>Tested</span>", "prolapseplan"]], "qc")}` }
]
});
