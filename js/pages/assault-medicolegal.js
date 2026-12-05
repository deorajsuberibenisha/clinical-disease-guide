/* Physical and sexual assault, intimate partner violence — clinical care and medicolegal documentation. NEW page (batch N-22, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Medical examination of the sexual assault victim' (last updated Oct 2026: definition; anogenital
   injury 20–48%, extragenital 52%; injuries, STIs, HIV, hepatitis, HPV, BV, pregnancy, psychological trauma, acute stress disorder (3 days–1 month), PTSD
   (>1 month); trauma-informed care; goals — treat injuries, prevent/treat pregnancy and STIs, forensic evidence, psychological evaluation and support;
   advise not to wash/change/douche/brush teeth before exam; consent for exam and police notification; same-sex clinician preference, chaperone; legible
   non-technical documentation usable in court; history/exam form items; management: wash/change after exam, treat injuries, gynaecology for vaginal
   lacerations; psychological support, follow-up at 2-week intervals, refer if severe/persistent; STI prophylaxis — ceftriaxone 500 mg IM single dose
   (1 g if ≥150 kg) + doxycycline 100 mg BD 7 days + (females) metronidazole 500 mg BD 7 days; hepatitis B vaccination (0, 1, 6 months) unless immune;
   HBIG not given; HPV vaccination 9–26 y; HIV nPEP best <4 h, not after 72 h; higher risk with anal penetration, bleeding, male–male, multiple
   assailants, high-prevalence area; emergency contraception for all with negative pregnancy test, oral less effective after 72 h, IUD up to 5 days).
   Merck 'Intimate partner violence' (last updated Aug 2026: physical, sexual, emotional abuse; pregnancy/postpartum high risk; terminology).
   Bhutan National Guideline for HIV 2024, ch IX PEP: first dose immediately, no later than 72 h; TDF + 3TC + DTG for 28 days; sexual abuse listed as
   indication; clean wounds with soap and water. NEML 2025: levonorgestrel 1.5 mg, ceftriaxone 250 mg/1 g, doxycycline, metronidazole, azithromycin listed.
   Bhutan STG 2024: assaults appear as a cause of maxillofacial/dental trauma only. Bhutan legal/medicolegal procedures (police, OSCC, consent age) NOT
   read — all marked LB.loc/LB.exp. Ceftriaxone 500 mg dose differs from NEML vial sizes — note given. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "assault-medicolegal",
title: "Physical and Sexual Assault — Clinical and Medicolegal Care",
subtitle: "Treat injuries, then within 72 hours: HIV PEP, emergency contraception and STI prophylaxis; examine with consent and a chaperone, document clearly for court, and keep the survivor safe",
age: "Adolescent, Adult", specs: ["emerg", "obg", "psych", "id"],
keywords: ["sexual assault", "rape", "sexual violence", "physical assault", "domestic violence", "intimate partner violence", "gender-based violence", "GBV", "medicolegal examination", "forensic evidence", "post-exposure prophylaxis", "PEP", "emergency contraception", "levonorgestrel", "STI prophylaxis", "survivor", "trauma-informed care", "injury documentation"],
related: ["hiv-adult", "sti-adult", "contraception-adult", "hepatitis-adult", "ptsd-adult", "depression-adult", "trauma-adult", "headinjury-adult", "child-abuse", "eye-injury", "dental-trauma", "wounds"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Assault survivors need medical care, prevention of HIV, STIs and pregnancy, evidence collection with consent, and psychological support — delivered with privacy, empathy and no judgement ${r(1)}.</p>
<div class="glance">
<div><h4>First</h4><p>Treat life-threatening injuries; ensure immediate safety ${r(1)}.</p></div>
<div><h4>Within 72 h</h4><p>HIV PEP (TDF + 3TC + DTG, 28 days) as early as possible; emergency contraception; STI prophylaxis ${r(1)} ${r(3)}.</p></div>
<div><h4>Evidence</h4><p>Consent; same-sex examiner if preferred; chaperone; clear, legible notes ${r(1)}.</p></div>
<div><h4>Follow-up</h4><p>Every 2 weeks initially; hepatitis B vaccine schedule; HIV tests; mental health ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan HIV guideline 2024: first PEP dose immediately and no later than 72 h; TDF + 3TC + DTG for 28 days; sexual abuse is an indication ${r(3)}. Levonorgestrel 1.5 mg, ceftriaxone, doxycycline and metronidazole are on the NEML 2025 ${r(4)}. Police reporting, medicolegal forms and crisis-centre referral follow national law and hospital procedure — check your facility's protocol ${LB.exp("BHUTAN LEGAL PROCEDURE NOT READ")}.</p>`)}
` },

{ id: "overview", title: "Health effects", html: `
${tbl(["Area", "Effects " + r(1)], [
["Physical", "Extragenital injury (~52%), anogenital injury (20–48%); severe upper vaginal lacerations"],
["Infection", "HIV, hepatitis B, HPV, syphilis, gonorrhoea, chlamydia, trichomoniasis, herpes, bacterial vaginosis"],
["Pregnancy", "Risk if no contraception"],
["Psychological", "Fear, shame, guilt, sleep problems; acute stress disorder (3 days–1 month); PTSD (&gt;1 month); depression, substance use"],
["Long term", "Chronic pain, pelvic pain, IBS, headaches, asthma"]
])}
` },

{ id: "patho", title: "Why timing matters", html: `${F.chart("Time-critical care", [F.s("HIV PEP: best &lt;4 h, no later than 72 h"), F.a, F.s("Oral emergency contraception: less effective after 72 h; IUD up to 5 days"), F.a, F.s("Evidence degrades with washing, time"), F.a, F.e("See the survivor immediately — no waiting queue")])} <p>${r(1)} ${r(3)}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["HIV PEP", "Merck/CDC: offer, weigh risk factors " + r(1) + "; Bhutan: TDF + 3TC + DTG 28 days for sexual abuse exposure " + r(3)],
["Ceftriaxone dose", "Merck/CDC 2021: 500 mg IM single dose " + r(1) + "; NEML vials 250 mg and 1 g " + r(4)],
["Hepatitis B", "Vaccinate unless immune; HBIG not given " + r(1)],
["Mandatory reporting", "Police notified if the patient consents (US) " + r(1) + "; Bhutan rules " + LB.exp("NOT READ")]
])}
` },

{ id: "presentation", title: "History and examination", html: `
<ul>
<li>Trauma-informed approach: private room, explain each step, ask consent separately for examination, evidence and police reporting ${r(1)}.</li>
<li>History: date/time/place, assailants, threats/weapons, type of contact, condom, ejaculation, bleeding, activities since (washing, urinating, changing clothes), last menstrual period, contraception ${r(1)}.</li>
<li>Examination: whole body for extragenital injury; genital/anal examination; foreign material; document with body maps ${r(1)}.</li>
<li>Write legibly in plain language — the record may be used in court ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 22-year-old woman arrives 10 hours after being raped by a stranger; she has bruises on her arms and a negative pregnancy test. → Consent, chaperone, examination and evidence; first PEP dose now; levonorgestrel 1.5 mg; ceftriaxone + doxycycline + metronidazole; hepatitis B vaccine; safety plan; follow-up in 2 weeks ${r(1)} ${r(3)}.</p>
` },

{ id: "ddx", title: "Do not miss", html: `
${tbl(["Issue", "Action"], [
["Head, chest, abdominal injury, strangulation", P("trauma-adult", "Trauma") + ", " + P("headinjury-adult", "Head injury")],
["Child or adolescent under age of consent", P("child-abuse", "Child abuse") + " — child protection"],
["Ongoing danger at home (IPV)", "Safety assessment, shelter/support " + r(2)],
["Suicidal thoughts", P("depression-adult", "Depression") + " — risk assessment"]
])}
` },

{ id: "invest", title: "Tests", html: `
<ul>
<li>Pregnancy test before emergency contraception ${r(1)}.</li>
<li>Baseline HIV, hepatitis B (and syphilis) tests; do not delay PEP for results ${r(3)} ${LB.exp("SYPHILIS")}.</li>
<li>Forensic samples per evidence kit/local protocol ${r(1)} ${LB.exp("LOCAL KIT")}.</li>
<li>Creatinine before tenofovir if available — not required to start ${LB.exp("NOT IN SOURCE")}.</li>
</ul>
` },

{ id: "staging", title: "Post-assault prophylaxis checklist", html: `<div class="calc" data-calc="assaultcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Injuries</h3><ul><li>Treat injuries; gynaecology for vaginal lacerations; wound care and tetanus per ${P("wounds", "Wounds")} ${r(1)}.</li></ul>
<h3>HIV PEP ${r(3)}</h3><ul><li>TDF + 3TC + DTG for 28 days, first dose immediately (≤72 h); higher risk: anal penetration, bleeding, multiple assailants ${r(1)} ${P("hiv-adult", "HIV")}.</li></ul>
<h3>Pregnancy prevention ${r(1)}</h3><ul><li>Emergency contraception for all with a negative pregnancy test: levonorgestrel 1.5 mg orally (best within 72 h); copper IUD up to 5 days ${P("contraception-adult", "Contraception")} ${LB.exp("LNG DOSE FROM NEML ITEM")}.</li></ul>
<h3>STI prophylaxis ${r(1)}</h3>
<ul>
<li>${dr("ceftriaxone")} 500 mg IM once (1 g if ≥150 kg) + ${dr("doxycycline")} 100 mg twice daily for 7 days; women also ${dr("metronidazole")} 500 mg twice daily for 7 days.</li>
<li>Hepatitis B vaccine at 0, 1 and 6 months unless immune; HPV vaccine if 9–26 years and unvaccinated.</li>
</ul>
<h3>Psychological and social ${r(1)} ${r(2)}</h3>
<ul><li>Non-judgemental support; explain likely reactions; crisis services; follow-up every 2 weeks; refer if severe or persistent symptoms ${P("ptsd-adult", "PTSD")}.</li><li>Safety planning for intimate partner violence ${r(2)}.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "NEML 2025 " + r(4)], [
["TDF + 3TC + DTG", "1 tablet daily × 28 days " + r(3), "Per national HIV programme"],
["Levonorgestrel", "1.5 mg once " + LB.exp("DOSE PER NEML STRENGTH"), "Listed"],
[dr("ceftriaxone"), "500 mg IM once " + r(1), "250 mg, 1 g vials"],
[dr("doxycycline"), "100 mg BD × 7 days " + r(1), "Listed"],
[dr("metronidazole"), "500 mg BD × 7 days (women) " + r(1), "400 mg listed"],
["Hepatitis B vaccine", "0, 1, 6 months " + r(1), "EPI/NEML " + LB.exp("CHECK")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Children and adolescents:</b> under the age of consent cannot consent to sex with an adult; child-protection pathway ${r(1)} ${P("child-abuse", "Child abuse")}.</li>
<li><b>Pregnant women:</b> IPV is common in pregnancy and postpartum ${r(2)}; doxycycline avoided in pregnancy — use azithromycin ${LB.exp("NOT IN SOURCE")}.</li>
<li><b>Men and boys:</b> also victims; higher HIV risk with anal assault ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Survivor declines police report", "Respect; still offer full medical care and evidence storage if allowed " + r(1)],
["Presents 5 days later", "No PEP (&gt;72 h); IUD for contraception; STI prophylaxis; HIV testing plan " + r(1)],
["Partner waiting outside insists on coming in", "See the patient alone; screen for IPV " + r(2)]
])}
` },

{ id: "complications", title: "Complications", html: `<p>HIV/STI acquisition, pregnancy, PEP side effects, PTSD, depression, substance use, re-victimisation, chronic pain ${r(1)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Every 2 weeks initially for psychological review; PEP adherence and side effects; HIV testing per national schedule; hepatitis B doses at 1 and 6 months ${r(1)} ${r(3)} ${LB.exp("HIV TEST SCHEDULE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Assault survivor", [F.s("Safety + treat injuries"), F.a, F.s("Consent: exam, evidence, police"), F.a, F.d("≤72 h since assault?"), F.a, F.b([["Yes", F.s("HIV PEP now + oral EC + STI prophylaxis")], ["No", F.s("No PEP; IUD ≤5 days; STI prophylaxis; testing")]]), F.a, F.e("Hep B vaccine, psychological support, follow-up 2-weekly")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Waiting for test results before PEP", "Lost hours", "First dose immediately " + r(3)],
["Judgemental questions", "Retraumatises, survivor disengages", "Trauma-informed care " + r(1)],
["Illegible, technical notes", "Useless in court", "Plain, legible documentation " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Latest time to start HIV PEP?", "72 hours (best within 4 hours).")}
${qa("Intern/MO", "Bhutan PEP regimen?", "TDF + 3TC + DTG for 28 days.")}
${qa("Registrar", "Empiric STI prophylaxis after sexual assault (CDC via Merck)?", "Ceftriaxone 500 mg IM once + doxycycline 100 mg BD 7 days (+ metronidazole 500 mg BD 7 days for women).")}
${qa("Specialist", "Emergency contraception beyond 72 hours?", "Copper IUD up to 5 days.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Medical examination of the sexual assault victim. Last updated Oct 2026. <a href="https://www.merckmanuals.com/professional/special-subjects/intimate-partner-violence-and-sexual-assault/medical-examination-of-the-sexual-assault-victim" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Intimate partner violence. Last updated Aug 2026.</li>
<li id="ref-3">Ministry of Health, Bhutan. National Guideline for HIV 2024, Chapter IX Post-exposure prophylaxis.</li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck sexual assault + IPV", "<span class='pass'>Read</span>", "2026"], ["Bhutan HIV PEP", "<span class='pass'>Read</span>", "TDF+3TC+DTG 28 d"], ["Bhutan medicolegal/police procedure", "<span class='unv'>Not read</span>", "Marked"], ["LNG dose", "<span class='unv'>NEML strength only</span>", "Marked"]], "qc")}` }
]
});
})();
