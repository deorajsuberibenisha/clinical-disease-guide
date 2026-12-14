/* Postnatal care of the mother (routine checks and danger signs, first 6 weeks) — NEW (batch N-106, 14 Dec 2026).
   Related: pph-preg, puerperal-preg, preeclampsia-preg, ppd-preg, breastfeeding, mastitis-preg, contraception-adult, anaemia-preg, vte-adult,
   perineal-tears, neolocal-child.
   Sources read: Bhutan STG 2024 — anaemia in pregnancy (Hb < 11; severe < 7), PPH, puerperal sepsis, postnatal depression ('postnatal
   period up to one year'), antenatal and postnatal follow-up mentions; no single postnatal care section. Merck Manual Professional,
   Postpartum care (uterus not palpable by 2 weeks, prepregnancy size by 4–6 weeks; lochia; perineal care, sitz baths; breast
   engorgement; bladder over-distension → catheterise; constipation; paracetamol/ibuprofen safe in breastfeeding; vaccinations; ovulation
   from 4–6 weeks if not breastfeeding; interpregnancy interval ≥ 6, preferably 18 months; progestin-only methods/IUD preferred while
   breastfeeding; IUD immediately or after 4–6 weeks; combined methods delayed). Marked: WHO contact schedule, BP thresholds, iron
   duration, Bhutan MCH handbook schedule (expert/local). No image used. */
registerPage({
id: "postnatal-care",
title: "Postnatal care of the mother",
subtitle: "The weeks after birth are when most maternal deaths happen — from bleeding, infection, high blood pressure and clots — and when depression, anaemia and incontinence start. A structured postnatal check at each contact catches danger signs early and covers contraception, breastfeeding and recovery.",
age: "Women in the first 6 weeks after birth (to 1 year)", specs: ["obg", "ph", "medicine"],
keywords: ["postnatal care", "postpartum care", "puerperium", "postnatal check", "postnatal visit", "danger signs after delivery", "lochia", "postpartum contraception", "postpartum anaemia", "postpartum hypertension", "six-week check", "PNC"],
related: ["pph-preg", "puerperal-preg", "preeclampsia-preg", "ppd-preg", "breastfeeding", "mastitis-preg", "contraception-adult", "anaemia-preg", "vte-adult", "perineal-tears", "neolocal-child"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">At every postnatal contact check the <b>danger signs</b>: heavy bleeding, fever/foul lochia, severe headache or fits, calf pain or breathlessness, and thoughts of harm (Bhutan STG; Merck).${r(1)}${r(2)} Then BP, Hb, uterus, perineum, bladder and bowels, breasts and feeding, mood, and contraception (space births ≥ 18 months) (Merck).${r(2)}</p>
<div class="glance">
<div><h4>Bleeding</h4><p>PPH.</p></div>
<div><h4>Fever</h4><p>Sepsis.</p></div>
<div><h4>Headache</h4><p>Pre-eclampsia.</p></div>
<div><h4>Calf/chest</h4><p>VTE.</p></div>
<div><h4>Mood</h4><p>Depression.</p></div>
<div><h4>Plan</h4><p>Contraception.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 covers PPH, puerperal sepsis, anaemia and postnatal depression but has no single postnatal care section ${r(1)}. The MCH programme schedules postnatal contacts (within 24 h, day 3, week 1–2 and 6 weeks) and records them in the MCH handbook; health workers make home visits ${LB.loc()}. Traditional confinement practices (staying indoors, special foods, ara with eggs) — respect them while advising against alcohol and encouraging iron-rich foods ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Normal recovery (Merck)", html: `
${tbl(["Item", "Normal"], [
["Uterus", "Not palpable abdominally by 2 weeks; normal size by 4–6 weeks"],
["Lochia", "Red then brown then white over ~4–6 weeks " + LB.exp()],
["Ovulation", "From 4–6 weeks if not breastfeeding"],
["Mood", "Baby blues days 3–10, resolves by 2 weeks " + LB.exp()],
["Perineum", "Healing by 2–3 weeks"]])}
` },

{ id: "patho", title: "When things go wrong", html: `
${F.chart("Postnatal killers (expert)", [F.b([["First 24 h", F.e("PPH, eclampsia")], ["Days 2–10", F.e("Sepsis, pre-eclampsia, VTE")], ["Weeks–months", F.e("Depression, suicide, anaemia")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "WHO/Bhutan", "This guide"], [
["Number of contacts", "Individualised", "At least 4 in 6 weeks", "Follow MCH schedule " + LB.loc()],
["Combined pill while breastfeeding", "Delay until milk established", "After 6 months", "Progestin-only/IUD first " + LB.exp()]])}
` },

{ id: "presentation", title: "The postnatal check", html: `
<ul>
<li>Ask: bleeding, pain, fever, headache, breathlessness, urine/bowels, feeding, sleep, mood, support, violence.</li>
<li>Examine: temperature, pulse, BP, pallor, breasts, uterus height and tenderness, lochia, perineum/caesarean wound, calves.</li>
<li>Baby: feeding, cord, jaundice, weight, vaccines (see neolocal-child).</li>
</ul>
` },

{ id: "ddx", title: "Danger signs and their causes", html: `
${tbl(["Sign", "Think of", "Page"], [
["Heavy bleeding", "Atony, retained tissue, tear", "pph-preg"],
["Fever, foul lochia", "Endometritis, sepsis", "puerperal-preg"],
["Headache, BP ≥ 160/110", "Pre-eclampsia", "preeclampsia-preg"],
["Calf/chest pain", "DVT/PE", "vte-adult"],
["Hot breast", "Mastitis", "mastitis-preg"],
["Low mood", "Depression/psychosis", "ppd-preg"]])}
` },

{ id: "invest", title: "Investigations", html: `<ul><li>Hb at 24–48 h if bleeding or anaemic in pregnancy ${LB.exp()}; urine protein if BP raised; others by findings.</li></ul>` },

{ id: "staging", title: "Postnatal check tool", html: `
<p>Enter days since birth, Hb and BP and tick symptoms: the tool flags danger signs and lists routine care (Bhutan STG; Merck).</p>
<div class="calc" data-calc="pnccheck"></div>
` },

{ id: "manage", title: "Routine care", html: `
<ul>
<li>Pain: ${dr("paracetamol")}, ${dr("ibuprofen")} — safe in breastfeeding (Merck) ${r(2)}.</li>
<li>Anaemia: ${dr("ferrous")} with ${dr("folic_acid")} ${LB.exp("duration")}.</li>
<li>Bladder: catheterise if over-distended (Merck); bowels: fluids, fibre, ${dr("lactulose")}.</li>
<li>Breasts: frequent feeding; hand expression for engorgement (Merck).</li>
<li>Contraception: ${dr("dmpa")}, implant, progestin-only pill or IUD while breastfeeding; IUD immediately after placenta or after 4–6 weeks (Merck).</li>
<li>Vaccines: catch up hepatitis B, Td, HPV where due (Merck).</li>
<li>Pelvic floor exercises; gradual return to activity.</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose", "Note"], [
[dr("ferrous"), "1 tablet daily (twice if anaemic)", "With " + dr("folic_acid")],
[dr("paracetamol"), "1 g four times daily", "Breastfeeding safe"],
[dr("ibuprofen"), "400 mg three times daily", "Breastfeeding safe"],
[dr("dmpa"), "150 mg IM every 3 months", "From 6 weeks if breastfeeding " + LB.exp()],
[dr("lactulose"), "15 mL twice daily", "Constipation"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["After caesarean", "Wound, VTE prophylaxis if risk, no heavy lifting 6 weeks " + LB.exp()],
["Pre-eclampsia in pregnancy", "BP checks days 3–5; long-term CVD risk"],
["Gestational diabetes", "Glucose test at 6–12 weeks " + LB.exp()],
["Adolescent mothers", "Extra support; contraception"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Day 4 home visit: fever 38.6 °C, tender uterus", "Puerperal sepsis — antibiotics, refer"],
["Day 6: headache, BP 165/110", "Postpartum pre-eclampsia — MgSO₄, antihypertensive, refer"],
["6 weeks: crying, not sleeping", "Screen for depression"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Secondary PPH, sepsis, VTE", "Merck"],
["Depression", "Bhutan STG"],
["Incontinence, prolapse", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Within 24 h, day 3, weeks 1–2, 6 weeks (WHO/MCH) ${LB.loc()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postnatal contact", [F.s("Danger signs?"), F.a, F.b([["Yes", F.e("Treat/refer now")], ["No", F.e("Routine check: BP, Hb, uterus, perineum, breasts, mood")]]), F.a, F.e("Contraception, vaccines, next visit")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Checking only the baby", "Maternal deaths missed", "Check mother every contact"],
["No BP check after discharge", "Late eclampsia", "BP at each visit"],
["No contraception plan", "Short birth interval", "Discuss before discharge"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does the uterus return to normal size?", "4–6 weeks (Merck).")}
${qa("Intern/MO", "Recommended birth spacing?", "At least 6 months, preferably 18 months (Merck).")}
${qa("Specialist", "Contraception for a breastfeeding woman at 6 weeks?", "Progestin-only methods or IUD (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 — anaemia in pregnancy, PPH, puerperal sepsis, postnatal depression; National Essential Medicines List 2025.</li>
<li id="ref-2">Merck Manual Professional Version. Postpartum care. <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/postpartum-care-and-associated-disorders/postpartum-care" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Read</span>", "Related sections"],
["Merck postpartum care", "<span class='pass'>Read directly</span>", "Recovery, contraception, aftercare"],
["Contact schedule, BP thresholds, iron duration, local practices", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "pnccheck"]], "qc")}` }
]
});
