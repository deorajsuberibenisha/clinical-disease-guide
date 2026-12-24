/* Intrauterine contraception (copper IUD and LNG-IUS) — NEW (batch N-361, 22 Dec 2026). Related: contraception-adult, emergency-contraception, postpartum-contraception, permanent-contraception, aub-adult, pid-adult, ectopic-preg, hormonal-contraception-problems, menopause-adult, endometriosis-dysmenorrhoea. Sources (search summaries): FSRH Clinical Guideline Intrauterine contraception (March 2023, amended July 2023; review 2028 — LNG-IUS and ≥ 380 mm² copper devices most effective; ≥ 300 mm² Cu-IUD at ≥ 40 to menopause; longer-duration devices reduce reinsertion risks); FSRH statement May 2024 (52 mg LNG-IUD up to 8 years; inserted ≥ 45 kept to 55); NHS Highland formulary IUCD; NHS Tayside device characteristics; Patient.info IUCD; practice nurse FSRH summary. Perforation/expulsion rates, infection timing, emergency use, lost threads, pregnancy with device, HMB recalled, marked. Calculator: iudcalc. */
registerPage({
id: "intrauterine-contraception",
title: "Intrauterine contraception (copper IUD and LNG-IUS)",
subtitle: "The most effective reversible methods (FSRH 2023; via search summary). Duration: 52 mg LNG-IUS: 8 years for contraception (FSRH 2024); LNG-IUS inserted at 45 or over: can stay to age 55; Copper IUD with at least 300 mm² copper inserted at 40 or over: can stay until menopause; Choose long-duration devices to reduce reinsertion risks. Recalled: Perforation about 1–2 per 1000 (higher postpartum and when breastfeeding); Expulsion about 1 in 20; Infection risk mainly in the first 20 days; screen for STI if at risk; Copper IUD is the most effective emergency contraception (within 5 days); Lost threads: use other contraception, pregnancy test, ultrasound; Pregnancy with a device: exclude ectopic and remove if threads are visible; LNG-IUS treats heavy bleeding;",
age: "Women of reproductive age, including nulliparous and adolescents", specs: ["obg","ph"],
keywords: ["IUD","copper IUD","LNG-IUS","Mirena","intrauterine system","coil","lost threads","IUD perforation","IUD expulsion","emergency IUD","FSRH","heavy menstrual bleeding IUS"],
related: ["contraception-adult","emergency-contraception","postpartum-contraception","permanent-contraception","aub-adult","pid-adult","ectopic-preg","hormonal-contraception-problems","menopause-adult","endometriosis-dysmenorrhoea"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Copper IUDs and levonorgestrel intrauterine systems are over 99% effective, last 5–10 years (52 mg LNG-IUS up to 8 years; copper inserted after 40 can stay until menopause) and suit most women including those who have never been pregnant: the copper IUD is also the best emergency contraception up to 5 days after sex, the LNG-IUS treats heavy periods, and if threads cannot be felt, advise backup contraception, do a pregnancy test and arrange an ultrasound.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Effect</h4><p>&gt;99%.</p></div>
<div><h4>LNG-IUS</h4><p>8 y (52 mg).</p></div>
<div><h4>Cu at 40+</h4><p>To menopause.</p></div>
<div><h4>Emergency</h4><p>Cu ≤ 5 days.</p></div>
<div><h4>Lost threads</h4><p>Ultrasound.</p></div>
<div><h4>Bonus</h4><p>IUS ↓ bleeding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, copper IUDs are widely available free at health centres and are a key postpartum option; train staff in post-placental insertion and follow-up thread checks ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Long-acting reversible contraception (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Copper toxic to sperm and ova; LNG thickens cervical mucus and thins endometrium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Extended durations beyond licence.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Copper: heavier periods initially; LNG: irregular light bleeding then amenorrhoea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain after insertion: perforation, infection, expulsion, ectopic.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>STI screen if at risk; pregnancy test; ultrasound for lost threads.</li></ul>
` },

{ id: "staging", title: "IUD tool", html: `
<p>Enter details: the tool gives duration and problem advice.</p>
<div class="calc" data-calc="iudcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel, insert, check, manage problems.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ibuprofen")} for insertion pain/cramps; ${dr("doxycycline")} for chlamydia if found.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum: within 48 h or from 4 weeks.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Threads missing", "Backup, pregnancy test, ultrasound"],["Pregnant with IUD", "Exclude ectopic; remove if threads visible"],["Pelvic pain + fever", "PID — antibiotics; device can stay"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Perforation, expulsion, infection, ectopic if failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Thread self-check; review at 6 weeks if problems.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("IUD user with problem", [F.s("Threads? pain? bleeding?"), F.a, F.d("Threads absent?"), F.b([["Yes", F.e("Backup, pregnancy test, ultrasound")], ["No", F.e("Assess infection/bleeding")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing for PID routinely", "Unnecessary", "Treat with device in"],["Assuming expulsion", "Missed perforation", "Imaging"],["Not offering Cu-IUD as EC", "Less effective EC", "Offer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Best emergency contraception?", "Copper IUD.")}
${qa("Intern/MO", "Lost threads?", "Backup, pregnancy test, ultrasound.")}
${qa("Specialist", "52 mg LNG-IUS duration?", "8 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FSRH intrauterine contraception 2023 (via search summary). <a href="https://fsrh.org/Common/Uploaded%20files/documents/fsrh-clinical-guideline-intrauterine-contraception-mar23-amended.pdf" target="_blank" rel="noopener">FSRH</a></li>
<li id="ref-2">Patient.info IUCD (via search summary). <a href="https://patient.info/doctor/fertility/intrauterine-contraceptive-device-pro" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">NHS Highland IUCD formulary (via search summary). <a href="https://rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/formularies/highland-formulary/sexual-and-reproductive-health/contraceptives/intra-uterine-contraceptive-devices-iucd-formulary" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Durations", "<span class='warn'>Search summary</span>", "FSRH"],["Complication rates, problems", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iudcalc"]], "qc")}
` }
]
});
