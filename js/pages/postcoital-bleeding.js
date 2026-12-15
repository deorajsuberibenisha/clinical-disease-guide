/* Postcoital bleeding — NEW (batch N-115, 15 Dec 2026).
   Related: cervical-cancer-adult, sti-adult, pid-adult, aub-adult, contraception-adult, endometrial-cancer, vulvovaginal-candidiasis.
   Sources read: NHS Greater Glasgow & Clyde guideline Postcoital bleeding (causes — cervical ectopy, cervicitis/STI, condyloma, carcinoma, vaginal
   trauma, vaginitis, polyps, IUCD; history, bimanual and speculum, STI screen, smear if due; ~80% of cervical cancers visible on speculum; urgent
   colposcopy if suspicious; abnormal screening → colposcopy; < 40 with normal screen/exam → NAAT, treat; > 40 → urgent within 14 days;
   treat infection, remove polyps, change contraceptive; persistent → routine gynaecology/colposcopy; endometrial assessment > 40 if measures fail).
   Search summaries: RANZCOG via Cancer Council Australia (single episode with normal co-test and cervix — no immediate colposcopy; persistent
   → gynaecologist), Cwm Taf guideline (ectropion ~34%), Owens 2022 TOG via GPnotebook (exclude malignancy before ectropion cautery/cryotherapy).
   Bhutan context from this guide's cervical-cancer-adult page (HPV-DNA screening with VIA/colposcopy triage, thermal ablation) and STG (no PCB
   section). Marked: Bhutan pathway, ages and drug choices (expert/local). No image used. */
registerPage({
id: "postcoital-bleeding",
title: "Postcoital bleeding (bleeding after sex)",
subtitle: "Bleeding after sex is usually from a harmless cervical ectropion, a polyp or an infection — but it is also the classic symptom of cervical cancer. Every woman needs a speculum examination, an up-to-date HPV test and an STI test; women over 40 and those with a suspicious cervix need urgent colposcopy.",
age: "Sexually active women", specs: ["obg"],
keywords: ["postcoital bleeding", "post-coital bleeding", "bleeding after sex", "bleeding after intercourse", "cervical ectropion", "cervical ectopy", "cervical polyp", "contact bleeding cervix", "colposcopy referral"],
related: ["cervical-cancer-adult", "sti-adult", "pid-adult", "aub-adult", "contraception-adult", "endometrial-cancer", "vulvovaginal-candidiasis"],
updated: "15 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Always do a <b>speculum examination</b> — about 80% of cervical cancers are visible (NHS GGC).${r(1)} Suspicious cervix or abnormal screening → <b>colposcopy</b>; age &gt; 40 with persistent bleeding → urgent referral within 2 weeks (NHS GGC).${r(1)} Otherwise test and treat infection, remove polyps, review contraception (NHS GGC). A single episode with a normal cervix and normal screening needs no immediate colposcopy (RANZCOG).${r(2)}</p>
<div class="glance">
<div><h4>Look</h4><p>Speculum.</p></div>
<div><h4>Test</h4><p>HPV, STI.</p></div>
<div><h4>Common</h4><p>Ectropion.</p></div>
<div><h4>Suspicious</h4><p>Colposcopy.</p></div>
<div><h4>&gt; 40</h4><p>Urgent if persistent.</p></div>
<div><h4>Polyp</h4><p>Remove.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG has no postcoital bleeding section ${r(3)}. Bhutan's cervical screening programme uses HPV-DNA testing (including self-sampling) with VIA/colposcopy triage and thermal ablation (see cervical-cancer-adult) ${LB.loc()}. Colposcopy is at JDWNRH and regional referral hospitals ${LB.loc()}. Women may not volunteer this symptom — ask directly at screening and family-planning visits ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (NHS GGC)", html: `
${tbl(["Site", "Causes"], [
["Cervix", "Ectropion (commonest, ~34%), cervicitis/STI, polyp, warts, cancer"],
["Vagina/vulva", "Trauma, vaginitis, atrophy, dermatoses, tumours (rare)"],
["Uterus", "Endometrial polyp, hyperplasia/cancer, endometritis"],
["Iatrogenic", "IUCD, hormonal contraception, after screening/treatment"]])}
` },

{ id: "patho", title: "Why the cervix bleeds", html: `<p>Ectropion exposes fragile columnar epithelium (more with pill, pregnancy, adolescence); infection and neoplasia make the surface friable ${LB.exp()}.</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "NHS GGC", "RANZCOG", "This guide"], [
["Age for urgent referral", "> 40 urgent", "Persistent at any age", "> 40 persistent: urgent; younger: after treatment fails"],
["Single episode", "Assess, treat", "No immediate colposcopy if normal", "Follow RANZCOG if cervix and screen normal"]])}
` },

{ id: "presentation", title: "Assessment (NHS GGC)", html: `
<ul>
<li>Frequency, other bleeding (intermenstrual, postmenopausal), discharge, pain, contraception, last screening, pregnancy ${r(1)}.</li>
<li>Speculum: ectropion, polyp, ulcer, mass, contact bleeding; bimanual examination.</li>
<li>Swabs for chlamydia/gonorrhoea; HPV/screening if due.</li>
</ul>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Condition", "Clue"], [
["Cervical cancer", "Friable mass/ulcer, smell, older, unscreened (see cervical-cancer-adult)"],
["Chlamydia/gonorrhoea", "Mucopurulent cervicitis (see sti-adult)"],
["Endometrial cancer", "Postmenopausal (see endometrial-cancer)"],
["Pregnancy complications", "Positive test"],
["Sexual violence", "Injuries, story " + LB.exp()]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["Pregnancy test", "If possible pregnancy"],
["Chlamydia/gonorrhoea NAAT", "All under 40 / STI risk (NHS GGC)"],
["HPV / cervical screening", "If overdue (NHS GGC)"],
["Colposcopy", "Suspicious, abnormal screen, persistent (NHS GGC)"],
["Pelvic ultrasound / endometrial sampling", "> 40 failing treatment, postmenopausal"]])}
` },

{ id: "staging", title: "Postcoital bleeding tool", html: `
<p>Enter age, cervix findings and screening and tick features: the tool gives referral urgency and treatment (NHS GGC; RANZCOG).</p>
<div class="calc" data-calc="pcbleed"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li>Urgent colposcopy: suspicious cervix, abnormal screen, &gt; 40 persistent (NHS GGC).</li>
<li>Treat infection: ${dr("doxycycline")} 100 mg BD 7 days for chlamydia; ${dr("ceftriaxone")} for gonorrhoea; treat partner (see sti-adult) ${LB.exp()}.</li>
<li>Remove cervical polyp; send histology (NHS GGC).</li>
<li>Change contraceptive if relevant (NHS GGC).</li>
<li>Ectropion: reassure; cautery/cryotherapy only after cancer excluded (Owens 2022 via summary).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("doxycycline"), "Chlamydia 100 mg BD × 7 days", "Not in pregnancy " + LB.exp()],
[dr("azithromycin"), "Chlamydia in pregnancy 1 g single dose", LB.exp()],
[dr("ceftriaxone"), "Gonorrhoea", "See sti-adult"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 25", "PCB alone is not an indication for a smear (NHS GGC); STI test"],
["Pregnancy", "Ectropion common; still examine " + LB.exp()],
["Postmenopausal", "Endometrial assessment; atrophy (NHS GGC)"],
["HIV", "Higher cervical cancer risk — screen " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["44-year-old, repeated PCB, never screened", "Speculum, HPV test, urgent colposcopy"],
["23-year-old on the pill, ectropion, chlamydia positive", "Treat; review"],
["Woman reluctant to be examined", "Explain why; offer female clinician; HPV self-sample"]])}
` },

{ id: "complications", title: "Complications of delay", html: `${tbl(["Missed", "Result"], [
["Cervical cancer", "Late stage"],
["Chlamydia", "PID, infertility"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review after treatment of infection; refer if bleeding continues (NHS GGC).</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postcoital bleeding", [F.s("Speculum: suspicious?"), F.a, F.b([["Yes", F.e("Urgent colposcopy")], ["No", F.d("Screening abnormal/overdue?")]]), F.a, F.b([["Yes", F.e("Screen/colposcopy")], ["No", F.e("STI test, treat, polyp; > 40 persistent → urgent referral")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating without speculum", "Missed cancer", "Always examine"],
["Cauterising ectropion first", "Masks cancer", "Exclude malignancy"],
["Repeated antibiotics without referral", "Delay", "Refer if persistent"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most common cause?", "Cervical ectropion.")}
${qa("Intern/MO", "Which women need urgent referral?", "Suspicious cervix, abnormal screening, > 40 with persistent bleeding (NHS GGC).")}
${qa("Specialist", "Single episode, normal cervix and co-test?", "No immediate colposcopy (RANZCOG).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Greater Glasgow and Clyde. Postcoital bleeding guideline (Right Decisions). <a href="https://rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/gynaecology/gynaecology-guidelines/guidelines-a-z-all-gynaecology-guidelines/postcoital-bleeding-893" target="_blank" rel="noopener">rightdecisions.scot.nhs.uk</a></li>
<li id="ref-2">Cancer Council Australia / RANZCOG. Investigation of abnormal vaginal bleeding (via search summary); Cwm Taf postcoital bleeding guideline; Owens 2022 (via GPnotebook).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no section); national cervical screening programme.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["NHS GGC guideline", "<span class='pass'>Read directly</span>", "Pathway"],
["RANZCOG, Cwm Taf, Owens", "<span class='warn'>Search summaries</span>", "Single episode, ectropion"],
["Bhutan pathway, drug doses", "<span class='warn'>Expert / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pcbleed"]], "qc")}` }
]
});
