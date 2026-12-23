/* Permanent contraception: female sterilisation and vasectomy — NEW (batch N-228, 22 Dec 2026). Related: contraception-adult, ectopic-preg, caesarean-section, postnatal-care, ovarian-cancer, hydrocele-varicocele, informed-consent, abortion-care, preconception-care, pcos-adult. Sources (search summaries): NHS Scotland Right Decisions female sterilisation for contraception guideline (cites FSRH; no method superior except bilateral salpingectomy where pregnancy extremely rare; failure may be age related, higher in younger women); Sheffield and NHS Fife FPA leaflets (female failure ~1 in 200 with clips, more effective when tube removed; vasectomy ~1 in 2,000; more regret if under 30, no children or not in relationship; use contraception until vasectomy confirmed); Patient.info sterilisation articles (vasectomy 30× less likely to fail; care counselling under 30 or childless); Plymouth leaflet; Cambridge book chapter. Semen analysis timing, complications, ectopic risk, timing caveats, salpingectomy and ovarian cancer recalled (not confirmed), marked. Calculator: permcalc. */
registerPage({
id: "permanent-contraception",
title: "Permanent contraception: female sterilisation and vasectomy",
subtitle: "Permanent contraception is highly effective and should be regarded as irreversible. Counselling must cover long-acting reversible alternatives (IUD, implant), which are equally or more effective. Regret is more likely in people under 30, those without children, those not in a stable relationship, and decisions made around pregnancy or relationship crises. Consent is the individual's own decision; spousal consent is not legally required in most settings. Female sterilisation: laparoscopic tubal occlusion (clips, rings) or bilateral salpingectomy, or postpartum or at-caesarean minilaparotomy or tubal ligation (Pomeroy). Failure about 1 in 200 lifetime with clips, much lower with salpingectomy (which may also reduce ovarian cancer risk). If pregnancy occurs, it carries a higher ectopic risk. Effective immediately with occlusion, but continue contraception until the next period (pregnancy may already be established). Avoid doing it at the time of a termination or immediately postpartum without prior counselling, because regret is higher; Vasectomy: no-scalpel technique under local anaesthetic. Failure about 1 in 2000 after clearance, so 30× less likely to fail than female sterilisation, and safer and cheaper. Not immediately effective: use contraception until semen analysis shows azoospermia (typically about 12 weeks and ≥ 20 ejaculations after, per local protocol). Complications: haematoma, infection, chronic scrotal pain (1–2%), early or late recanalisation. No proven link with prostate cancer or heart disease; Neither method protects against STIs. Reversal is costly and not always successful; IVF is an alternative. Document thorough counselling, a pregnancy test (for women), and the method's failure rate.",
age: "Adults", specs: ["obg","uro"],
keywords: ["permanent contraception","female sterilisation","tubal ligation","bilateral salpingectomy","vasectomy","no-scalpel vasectomy","sterilisation failure rate","post-vasectomy semen analysis","sterilisation regret","postpartum tubal ligation","minilaparotomy","contraception counselling"],
related: ["contraception-adult","ectopic-preg","caesarean-section","postnatal-care","ovarian-cancer","informed-consent","abortion-care","preconception-care","pcos-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Permanent and highly effective — counsel about LARC alternatives and regret (under 30, childless); vasectomy is safer and ~30× more reliable (1 in 2000) but needs semen clearance; female failure ~1 in 200 with clips, rarer with salpingectomy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Female</h4><p>~1 in 200.</p></div>
<div><h4>Salpingectomy</h4><p>Rarer failure.</p></div>
<div><h4>Vasectomy</h4><p>~1 in 2000.</p></div>
<div><h4>Clearance</h4><p>Semen test.</p></div>
<div><h4>Regret</h4><p>&lt; 30, childless.</p></div>
<div><h4>LARC</h4><p>Equally effective.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Vasectomy and female sterilisation are offered through the national family planning programme, sometimes in camps — ensure unhurried counselling, individual consent and semen analysis follow-up after vasectomy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A popular method for completed families ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interrupts tubal or vas continuity, preventing gamete meeting.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Semen clearance protocols; preferred female technique.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — elective procedure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alternatives: LNG-IUS, copper IUD, implant.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test (women).</li><li>Post-vasectomy semen analysis.</li></ul>
` },

{ id: "staging", title: "Counselling tool", html: `
<p>Tick factors: the tool highlights regret risk and next steps.</p>
<div class="calc" data-calc="permcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Counsel and consent.${r(2)}</li><li>Procedure choice.</li><li>Follow-up contraception until effective.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("lidocaine_iv")} local anaesthesia; ${dr("paracetamol")}; ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum/at CS: counsel antenatally.</li><li>Under 30: extra care, LARC discussion.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pregnant after sterilisation", "Exclude ectopic urgently"],["Unprotected sex 4 weeks after vasectomy", "Emergency contraception; not yet clear"],["Request during termination, distressed", "Defer, offer LARC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Failure, ectopic, surgical complications, chronic scrotal pain, regret.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Semen analysis; review if missed period.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Request for sterilisation", [F.s("Counsel: permanence, LARC, failure"), F.a, F.d("High regret risk?"), F.b([["Yes", F.e("Extra counselling, consider LARC")], ["No", F.e("Proceed with consent")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping contraception right after vasectomy", "Pregnancy", "Await clearance"],["Not mentioning LARC", "Uninformed choice", "Discuss"],["Missing ectopic after failure", "Rupture", "Urgent scan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Vasectomy failure rate?", "About 1 in 2000.")}
${qa("Intern/MO", "When is vasectomy effective?", "After semen analysis shows azoospermia.")}
${qa("Specialist", "Regret risk factors?", "Under 30, childless, unstable relationship.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS Scotland. Female sterilisation for contraception (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/n53jza4l/female-sterilisation-for-contraception-1173-v1.pdf" target="_blank" rel="noopener">NHS Scotland</a></li>
<li id="ref-2">Patient.info. Sterilisation (vasectomy and female sterilisation) (via search summary). <a href="https://patient.info/doctor/sterilisation-vasectomy-and-female-sterilisation" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-3">FPA. Your guide to male and female sterilisation (via search summary). <a href="https://www.nhsfife.org/media/36941/fpa-your-guide-to-male-and-female-sterilisation.pdf" target="_blank" rel="noopener">NHS Fife</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Failure rates, regret factors, salpingectomy", "<span class='warn'>Search summary</span>", "NHS/FPA"],["Semen clearance timing, complications, ectopic", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "permcalc"]], "qc")}
` }
]
});
