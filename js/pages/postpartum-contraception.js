/* Postpartum contraception — NEW (batch N-278, 22 Dec 2026). Related: contraception-adult, emergency-contraception, permanent-contraception, breastfeeding, postnatal-care, adolescent-pregnancy, vte-pregnancy, preconception-care, abortion-care, caesarean-section. Sources (search summaries): WHO Medical eligibility criteria for contraceptive use, 5th edition (2015; WHO/RHR/15.07): expanded early postpartum options for breastfeeding women to include POPs and implants; LNG-IUD category for breastfeeding &lt; 48 h postpartum lowered from 3 to 2; CHC category 4 &lt; 21 days postpartum (VTE); MEC chapters on CHC in breastfeeding women and LAM; survey of country practice for POPs/implants between 48 h and 6 weeks. UKMEC categories, LAM criteria, IUD windows, sterilisation timing, ovulation return and birth spacing recalled, marked. Calculator: ppcontracalc. */
registerPage({
id: "postpartum-contraception",
title: "Postpartum contraception",
subtitle: "Contraception after childbirth, aiming at a birth-to-pregnancy interval of at least 24 months (WHO) to reduce maternal, perinatal and infant risks. Ovulation can return as early as about 21–28 days after birth in women who are not breastfeeding, so contraception is needed from day 21 unless fully breastfeeding (LAM). Discuss during pregnancy and before discharge. Options and timing (WHO MEC 2015 and UKMEC, search summaries plus recall): Lactational amenorrhoea method (LAM): over 98% effective if all three apply: fully or nearly fully breastfeeding (day and night), amenorrhoeic, and under 6 months postpartum; Intrauterine devices (copper IUD or LNG-IUS): insert within 48 hours of birth (including at caesarean), or from 4 weeks; avoid between 48 hours and 4 weeks. The 2015 WHO revision lowered the LNG-IUS category for breastfeeding women under 48 hours postpartum from 3 to 2. Higher expulsion rate immediately postpartum. Avoid if puerperal sepsis; Progestogen-only methods (implant, progestogen-only pill, injectable DMPA): safe while breastfeeding; the 2015 WHO revision expanded options so POPs and implants can be used in breastfeeding women early postpartum (UKMEC 1 at any time). Implant insertion before hospital discharge is highly effective; Combined hormonal contraception (pill, patch, ring): do not use in the first 21 days (UKMEC 4 / WHO category 4: VTE risk); 21–42 days, category 3 if other VTE risk factors. In breastfeeding women, WHO advises avoiding before 6 weeks (and, in WHO, preferably until 6 months), as it may reduce milk supply. UKMEC 2 from 6 weeks; Female sterilisation: at caesarean or within 7 days, or after 6 weeks (counsel about regret, especially in young women). Vasectomy is a safer and simpler permanent option; Barrier methods any time; emergency contraception from day 21 if needed (levonorgestrel or copper IUD; ulipristal reduces breastfeeding for a week); Post-abortion and post-miscarriage: all methods can start immediately, including IUD insertion after first-trimester procedures.",
age: "Postpartum women", specs: ["obg","ph"],
keywords: ["postpartum contraception","contraception after childbirth","lactational amenorrhoea method LAM criteria","postpartum IUD insertion 48 hours","implant before discharge","progestogen only pill breastfeeding","combined pill postpartum 21 days VTE","WHO medical eligibility criteria 2015 postpartum","UKMEC postpartum","birth spacing 24 months","postpartum sterilisation","DMPA breastfeeding"],
related: ["contraception-adult","emergency-contraception","permanent-contraception","breastfeeding","postnatal-care","adolescent-pregnancy","vte-pregnancy","preconception-care","abortion-care","caesarean-section"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Discuss contraception antenatally and before discharge; ovulation can return from day 21 — LAM works only if exclusive breastfeeding + amenorrhoea + &lt; 6 months; IUD/IUS within 48 h of birth or from 4 weeks; implants and progestogen-only pills are safe at any time including breastfeeding; avoid combined methods in the first 21 days (VTE) and while breastfeeding before 6 weeks; aim for ≥ 24 months birth spacing.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Need</h4><p>From day 21.</p></div>
<div><h4>LAM</h4><p>3 criteria.</p></div>
<div><h4>IUD</h4><p>&lt; 48 h or ≥ 4 wk.</p></div>
<div><h4>POP/implant</h4><p>Any time.</p></div>
<div><h4>CHC</h4><p>Not &lt; 21 d.</p></div>
<div><h4>Spacing</h4><p>≥ 24 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, Depo-Provera (DMPA), implants, IUDs and pills are available free through the MCH programme — offer postpartum IUD at delivery or implant before discharge, and promote birth spacing of at least 2 years ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevents short-interval and unintended pregnancies ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Prolactin suppresses ovulation with frequent breastfeeding; postpartum hypercoagulability (oestrogen risk).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CHC timing in breastfeeding (WHO 6 months vs UKMEC 6 weeks).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>N/A.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>N/A.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>None routinely; exclude pregnancy if starting after day 21 with unprotected sex.</li></ul>
` },

{ id: "staging", title: "Postpartum contraception tool", html: `
<p>Enter days since birth and features: the tool lists suitable methods.</p>
<div class="calc" data-calc="ppcontracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel early; offer LARC; respect choice.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dmpa")}; implant; POP; copper IUD / LNG-IUS; combined pill (when eligible).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: LARC first-line.</li><li>VTE history/thrombophilia: progestogen-only or IUD.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 2 after vaginal birth, wants IUD", "Insert now (< 48 h)"],["Breastfeeding, wants pill at 3 weeks", "Progestogen-only pill"],["Day 10, not breastfeeding, wants COC", "Wait until day 21 (no VTE risks) — bridge with POP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>IUD expulsion/perforation; unintended pregnancy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postnatal check (6 weeks); method satisfaction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Postpartum woman", [F.s("Breastfeeding? days since birth?"), F.a, F.d("< 48 h?"), F.b([["Yes", F.e("IUD/IUS, implant, POP")], ["No", F.e("Implant/POP/DMPA; IUD from 4 wk; CHC from 21 d (6 wk if BF)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on breastfeeding without LAM criteria", "Pregnancy", "Check all 3 criteria"],["CHC in first 3 weeks", "VTE", "Progestogen-only"],["Leaving contraception to 6-week check", "Early pregnancy", "Discuss before discharge"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "LAM criteria?", "Full breastfeeding, amenorrhoea, < 6 months.")}
${qa("Intern/MO", "IUD insertion windows?", "Within 48 h or from 4 weeks.")}
${qa("Specialist", "CHC category < 21 days?", "Category 4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Medical eligibility criteria for contraceptive use, 5th ed (2015) (via search summary). <a href="https://www.afro.who.int/sites/default/files/2017-06/9789241549158_eng.pdf" target="_blank" rel="noopener">WHO PDF</a></li>
<li id="ref-2">WHO MEC 2015 postpartum changes — summary (PMC) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5042704" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">FSRH. UK Medical Eligibility Criteria and postnatal contraception guidance (recalled). <a href="https://www.fsrh.org/standards-and-guidance/" target="_blank" rel="noopener">FSRH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["2015 WHO MEC postpartum changes", "<span class='warn'>Search summary</span>", "WHO"],["LAM, UKMEC, IUD timing, sterilisation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ppcontracalc"]], "qc")}
` }
]
});
