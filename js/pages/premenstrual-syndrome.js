/* Premenstrual syndrome (PMS) and premenstrual dysphoric disorder (PMDD). NEW disease (batch N-39, 5 Dec 2026).
   Sources read directly: Merck Manual Professional — Premenstrual syndrome (Pinkerton, Jun 2026: luteal-phase disorder; symptoms in
   the 5 days before menses, ending within hours of onset; PMS 13–18% and PMDD 2–6% of US women of reproductive age; diagnosis clinical,
   daily prospective recording for 2 cycles; DSM-5-TR PMDD criteria ≥ 5 symptoms with ≥ 1 core mood symptom, most cycles in past 12
   months, interference with function; exam and labs not helpful; treatment — sleep, exercise, diet, CBT; calcium 600 mg twice daily;
   vitamin B6 no more than 100 mg/day; chasteberry; NSAIDs for pain; SSRIs drug of choice, continuous or 14-day luteal, rapid effect;
   drospirenone–ethinyl estradiol COC with 4-day hormone-free interval; VTE risk; GnRH agonist with add-back and oophorectomy for
   refractory PMDD; spironolactone for fluid retention). Carlini et al., Int J Womens Health 2022 (scoping review, full text PMC9790166:
   SSRI dose table — fluoxetine 10–20 mg, sertraline 50–100 mg, escitalopram 10–20 mg, paroxetine 10–20 mg; calcium 500–1200 mg/day;
   pyridoxine 50–100 mg/day; EE 20 µg/drospirenone 3 mg 24/4). Tiranini & Nappi, Fac Rev 2022 (full text PMC9066446: SSRIs first-line;
   effect within days to 4 weeks in PMDD; luteal regimen starting ~14 days before expected menses; semi-intermittent dosing).
   Bhutan: STG 2024 has no PMS section. NEML 2025: fluoxetine 20 mg, ibuprofen 400 mg, mefenamic acid 500 mg, ethinylestradiol
   0.03 mg + levonorgestrel COC, calcium carbonate, pyridoxine (multivitamin), spironolactone 25 mg, medroxyprogesterone. */
registerPage({
id: "premenstrual-syndrome",
title: "Premenstrual Syndrome (PMS) and PMDD",
subtitle: "Mood and body symptoms that come back every cycle in the days before a period and stop soon after bleeding starts. Diagnose by a daily symptom diary over 2 cycles, not by blood tests. Start with sleep, exercise, diet and calcium; SSRIs work quickly and can be taken only in the second half of the cycle. Severe disabling mood symptoms are PMDD — ask about suicidal thoughts",
age: "Women of reproductive age (adolescents to perimenopause)", specs: ["obg", "psych", "medicine"],
keywords: ["premenstrual syndrome", "PMS", "premenstrual tension", "PMT", "premenstrual dysphoric disorder", "PMDD", "luteal phase mood", "mood swings before period", "breast pain before period", "bloating before period", "irritability before menses", "SSRI luteal phase", "fluoxetine PMS", "drospirenone PMDD", "calcium PMS", "vitamin B6 PMS", "chasteberry", "menstrual diary"],
related: ["endometriosis-dysmenorrhoea", "depression-adult", "anxiety-adult", "contraception-adult", "menopause-adult", "headache-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">PMS is a set of physical and emotional symptoms in the <b>luteal phase</b>: they typically start in the 5 days before menses and end within a few hours of the period starting (Merck).${r(1)} <b>PMDD</b> is the severe form, with mood symptoms that disrupt work, study or relationships.</p>
<div class="glance">
<div><h4>How common</h4><p>PMS about 13–18%, PMDD about 2–6% of US women of reproductive age (Merck).</p></div>
<div><h4>Key feature</h4><p>Timing: symptoms in the week before bleeding, <b>symptom-free week after</b>.</p></div>
<div><h4>Diagnose</h4><p>Daily symptom diary for <b>2 cycles</b>. Exam and blood tests do not help.</p></div>
<div><h4>First steps</h4><p>Sleep, exercise, smaller meals, less sugar and caffeine; calcium; CBT.</p></div>
<div><h4>Medicine</h4><p><b>SSRI</b> (fluoxetine on NEML), daily or only in the 14-day luteal phase; or a drospirenone COC.</p></div>
<div><h4>Red flag</h4><p>Hopelessness or suicidal thoughts — PMDD or depression: assess risk today.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no PMS section. NEML 2025 has <b>fluoxetine 20 mg</b>, ibuprofen and mefenamic acid for cramps, a levonorgestrel–ethinylestradiol COC, calcium carbonate and spironolactone. Drospirenone COCs, sertraline and escitalopram are not on the NEML. Many women never mention PMS, so ask about the cycle when someone reports monthly irritability, low mood or headaches. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Definition and causes", html: `
${tbl(["Term", "Meaning"], [
["PMS", "Recurrent luteal-phase physical and emotional symptoms that resolve with menses (Merck)"],
["PMDD", "Severe form meeting DSM-5-TR criteria; marked mood symptoms that interfere with daily function (Merck)"],
["Premenstrual exacerbation", "A pre-existing illness (depression, migraine, epilepsy, asthma, acne) that worsens before menses (Merck)"]])}
<p>The cause is unclear. Women with PMS appear to have an abnormal brain response to normal hormone changes, involving serotonin, GABA and the progesterone metabolite allopregnanolone; genetic factors contribute (Merck; Tiranini & Nappi).${r(1)}${r(3)}</p>
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Luteal-phase sensitivity", [F.s("Ovulation"), F.a, F.e("Progesterone and estradiol rise then fall (luteal phase)"), F.a, F.e("Sensitive brain: altered serotonin and GABA response to allopregnanolone"), F.a, F.e("Irritability, low mood, anxiety, bloating, breast pain"), F.a, F.ok("Menses: hormones fall, symptoms resolve within days")])}
<p>No ovulation means no PMS: this is why suppressing ovulation (COC, GnRH agonist) or removing the ovaries can work in severe cases (Merck; Carlini).${r(1)}${r(2)}</p>
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck 2026", "Carlini 2022 / Tiranini 2022", "This guide"], [
["SSRI schedule", "Continuous, luteal 14 days, or dose increase in luteal phase", "Continuous and luteal dosing both effective; luteal may be better tolerated", "Luteal-phase dosing first if cycles are regular"],
["Calcium", "600 mg twice daily", "500–1200 mg/day in trials", "500–600 mg twice daily"],
["Vitamin B6", "No more than 100 mg/day", "50–100 mg/day; no added benefit at higher doses; neuropathy risk", "Up to 100 mg/day only"],
["Diagnosis of PMS", "Symptoms alone; diary if PMDD suspected", "Prospective daily rating over 2 cycles", "Diary for everyone needing medicine"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Group", "Symptoms (Merck)"], [
["Mood and behaviour", "Irritability, anger, anxiety, tension, mood swings, low mood, crying, poor concentration, fatigue, insomnia or oversleeping, food cravings"],
["Body", "Bloating, transient weight gain, swollen hands and feet, breast fullness and pain, headache, backache, pelvic heaviness"],
["Other", "Acne, nausea, constipation, palpitations, dizziness"],
["Worsened illnesses", "Migraine, seizures, depression and anxiety, asthma and allergy, lupus and arthritis flares, skin disease"]])}
<p><b>PMDD</b> adds marked depressed mood, hopelessness, irritability or anxiety, loss of interest, and sometimes suicidal thoughts. It is disabling and often underdiagnosed (Merck).${r(1)}</p>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Major depression, anxiety disorder", "Symptoms continue in the week after menses (diary shows no symptom-free week)"],
["Bipolar disorder", "Episodes of elevated mood, not cycle-bound"],
["Perimenopause", "Age over 40, irregular cycles, hot flushes"],
["Thyroid disease", "Weight change, heat or cold intolerance, goitre"],
["Dysmenorrhoea or endometriosis", "Pain mainly during menses, dyspareunia"],
["Anaemia from heavy periods", "Fatigue that persists; pale; check haemoglobin"],
["Hormonal contraceptive side effects", "Mood change started with a new method"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>The diagnosis is clinical. Physical examination and laboratory tests do not confirm PMS (Merck).${r(1)}</p>
<ul>
<li><b>Daily symptom diary</b> for at least 2 cycles: rate each symptom daily and mark bleeding days. PMDD needs this prospective record (Merck; Carlini).${r(2)}</li>
<li><b>Depression screen</b> (e.g. PHQ-9) if mood symptoms are prominent; refer to mental health if positive (Merck).</li>
<li>Haemoglobin or thyroid tests only if the history suggests anaemia or thyroid disease.</li>
</ul>
` },

{ id: "staging", title: "PMDD criteria check", html: `
<p>Tick the symptoms that occur in most cycles in the week before menses and improve within a few days of bleeding. Based on DSM-5-TR criteria as summarised by Merck.</p>
<div class="calc" data-calc="pmscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Step 1 — everyone (Merck)</h4>
<ol>
<li><b>Explain</b> that PMS is common, real and treatable; start a symptom diary.${r(1)}</li>
<li><b>Sleep and exercise</b>: regular aerobic exercise eases bloating, irritability, anxiety and insomnia; yoga helps some.</li>
<li><b>Diet</b>: smaller frequent meals, complex carbohydrates, more protein, less sugar, salt and caffeine.</li>
<li><b>Calcium</b> 500–600 mg twice daily (Merck 600 mg twice daily; Carlini 500–1200 mg/day).${r(2)}</li>
<li><b>Vitamin B6</b> optional, no more than 100 mg/day (higher doses risk neuropathy).</li>
<li><b>Cognitive behavioural therapy</b>, relaxation and stress reduction, especially if mood is the main problem.</li>
<li><b>NSAID</b> (ibuprofen, mefenamic acid) for headache, breast pain and cramps.</li>
</ol>
<h4>Step 2 — moderate to severe or PMDD</h4>
<ol>
<li><b>SSRI</b> — the medicine of choice for mood symptoms; no SSRI is clearly better than another (Merck). Give daily, or only in the luteal phase (from about 14 days before the expected period until bleeding starts) (Merck; Tiranini & Nappi). The effect is rapid — within a few days to 4 weeks, faster than in depression (Merck; Tiranini & Nappi).${r(3)}</li>
<li><b>Combined oral contraceptive</b> if contraception is also wanted: drospirenone 3 mg + ethinyl estradiol 20 µg with a 4-day hormone-free interval has the best evidence (Merck; Carlini). Explain the venous thrombosis risk.</li>
</ol>
<h4>Step 3 — refractory (specialist)</h4>
<p>GnRH agonist with low-dose estrogen–progestogen add-back; rarely bilateral oophorectomy followed by hormone therapy until about age 51 (Merck).</p>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine", "Dose and use", "Notes"], [
[dr("fluoxetine") + " (NEML 20 mg)", "10–20 mg daily, continuous or luteal phase only (Carlini dose table)", "Ask about suicidal thoughts; may cause nausea, sleep change, sexual dysfunction"],
["Sertraline, escitalopram, paroxetine (not NEML)", "Sertraline 50–100 mg; escitalopram 10–20 mg; paroxetine 10–20 mg daily (Carlini)", "Same schedules as fluoxetine"],
[dr("calcium_carbonate"), "500–600 mg elemental calcium twice daily (Merck; Carlini)", "Calcium-rich foods also help (Merck)"],
[dr("pyridoxine"), "50–100 mg daily; do not exceed 100 mg (Merck; Carlini)", "Neuropathy at high doses"],
[dr("ibuprofen") + ", mefenamic acid", "Usual analgesic dose during symptoms", "Pain, breast tenderness, cramps"],
[dr("coc"), "Drospirenone–EE 24/4 best studied (Merck; Carlini)", "NEML COC is levonorgestrel-based (less evidence); VTE risk"],
[dr("spironolactone"), "Just before expected symptoms, for fluid retention (Merck)", "Does not help mood"],
[dr("venlafaxine"), "Luteal 75–112.5 mg daily (Carlini)", "Alternative to SSRIs"]])}
<p>GnRH agonists (leuprolide, goserelin) are specialist medicines. Benzodiazepines are not recommended because of dependence (Merck).${r(1)}</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Common; diary and lifestyle first; dysmenorrhoea often coexists (Merck)"],
["Perimenopause", "Symptoms may worsen and continue after menses; consider perimenopause (Merck)"],
["Trying to conceive or pregnant", "No PMS in pregnancy; review any SSRI before conception"],
["Existing depression or anxiety", "Treat the underlying disorder; premenstrual worsening is common"],
["Epilepsy, migraine", "Premenstrual worsening; adjust the specific treatment"],
["VTE risk, smokers over 35, migraine with aura", "Avoid estrogen-containing COCs"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Woman says she 'wants to die' every month before her period", "Treat as suicidal risk now; safety plan; SSRI; refer to mental health; diary later"],
["Diary shows low mood all month", "This is not PMS — treat as depression"],
["17-year-old misses school 3 days each cycle with pain and mood swings", "Treat dysmenorrhoea (NSAID) and PMS together; COC is an option"],
["SSRI side effects with daily dosing", "Switch to luteal-phase-only dosing (Tiranini & Nappi)"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Relationship, work and school problems</li><li>Depression and suicidal thoughts in PMDD (Merck)</li><li>Worsening of migraine, epilepsy and other illnesses before menses</li><li>Medicine harms: VTE with COCs, neuropathy with high-dose B6, bone loss with prolonged GnRH agonist</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review with the diary after the next cycles. If an SSRI or COC helps, continue it and review regularly. If no improvement, check the diagnosis (is there a symptom-free week?), try another step, or refer to gynaecology or psychiatry.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Hormone changes across the menstrual cycle", src: "images/cycle-hormones.svg", mod: "Diagram", ctx: "Reference ranges through a 28-day cycle", loc: "Blood levels", find: "Estradiol, progesterone, LH and FSH; progesterone rises after ovulation (luteal phase) and falls before menses", interp: "PMS symptoms track the luteal phase and stop when hormones fall at menses", by: "Mikael Häggström", page: "https://commons.wikimedia.org/wiki/File:Hormones_estradiol,_progesterone,_LH_and_FSH_during_menstrual_cycle.svg", lic: "Public domain" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cyclical mood and body symptoms", [F.d("Suicidal thoughts?"), F.a, F.b([["Yes", F.e("Assess risk today; mental health referral")], ["No", F.s("Daily diary for 2 cycles")]]), F.a, F.d("Symptom-free week after menses?"), F.a, F.b([["No", F.e("Depression, anxiety or other illness — treat that")], ["Yes", F.s("PMS or PMDD")]]), F.a, F.ok("Lifestyle, calcium, CBT → SSRI (luteal or daily) or COC → specialist")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Diagnosing PMS without a diary", "Depression is missed", "Look for the symptom-free week"],
["Ordering hormone levels", "Not diagnostic (Merck)", "Clinical diagnosis"],
["Expecting a slow SSRI response as in depression", "Premenstrual symptoms respond within days to weeks", "Review at the next cycle"],
["High-dose vitamin B6", "Neuropathy", "Max 100 mg/day"],
["Not asking about suicidal thoughts", "PMDD can be dangerous", "Ask every time"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When do PMS symptoms occur?", "In the luteal phase — typically the 5 days before menses — ending within hours to days of bleeding.")}
${qa("Intern/MO", "How is PMDD confirmed?", "Prospective daily ratings for ≥ 2 cycles showing ≥ 5 symptoms (≥ 1 core mood symptom) before menses, minimal after, with impaired function.")}
${qa("Intern/MO", "First-line drug for severe premenstrual mood symptoms?", "An SSRI, continuous or luteal-phase only.")}
${qa("Specialist", "Which COC has the best evidence for PMDD?", "Drospirenone 3 mg + ethinyl estradiol 20 µg with a 24/4 regimen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pinkerton JV. Premenstrual syndrome (PMS). Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/menstrual-abnormalities/premenstrual-syndrome-pms" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Carlini SV, Lanza di Scalea T, McNally ST, Lester J, Deligiannidis KM. Management of premenstrual dysphoric disorder: a scoping review. Int J Womens Health 2022;14:1783-1801. <a href="https://doi.org/10.2147/IJWH.S297062" target="_blank" rel="noopener">doi:10.2147/IJWH.S297062</a></li>
<li id="ref-3">Tiranini L, Nappi RE. Recent advances in understanding/management of premenstrual dysphoric disorder/premenstrual syndrome. Fac Rev 2022;11:11. <a href="https://doi.org/10.12703/r/11-11" target="_blank" rel="noopener">doi:10.12703/r/11-11</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Merck 2026", "<span class='pass'>Read directly</span>", "Full chapter"],
["Carlini 2022", "<span class='pass'>Read directly</span>", "Full text PMC9790166 (dose tables)"],
["Tiranini & Nappi 2022", "<span class='pass'>Read directly</span>", "Full text PMC9066446"],
["Calcium and B6 doses", "<span class='pass'>2 sources</span>", "Merck + Carlini"],
["SSRI luteal schedule", "<span class='pass'>2 sources</span>", "Merck + Tiranini & Nappi"],
["SSRI and venlafaxine mg doses", "<span class='unv'>Not read</span>", "Carlini only; check drug card"],
["Spironolactone timing", "<span class='unv'>Not read</span>", "Merck only"],
["Bhutan STG", "<span class='pass'>Checked</span>", "No section; NEML 2025 checked"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "pmscheck"]], "qc")}` }
]
});
