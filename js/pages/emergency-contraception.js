/* Emergency contraception — NEW (batch N-260, 22 Dec 2026). Related: contraception-adult, abortion-care, ectopic-preg, assault-medicolegal, child-abuse, preconception-care, sti-adult, permanent-contraception, hiv-pep-prep, adolescent-health. Sources (search summaries): FSRH Guideline Emergency Contraception (March 2017, amended December 2020 and July 2023; newer April 2026 amendment noted) and NHS Scotland/PHS/Sandyford adaptations: Cu-IUD unaffected by weight/BMI; oral EC may be less effective above BMI 26 or 70 kg, especially LNG; Cu-IUD first, then UPA, then double-dose LNG; UPA possibly reduced above BMI 30/85 kg; avoid hormonal contraception for 5 days after UPA. Time windows, ovulation rule, breastfeeding advice and follow-up recalled, marked. Calculator: eccalc. */
registerPage({
id: "emergency-contraception",
title: "Emergency contraception",
subtitle: "Prevents pregnancy after unprotected sex (UPSI) or contraceptive failure (missed pills, condom split). It does not cause abortion. Methods (FSRH guidance; check the current FSRH version): Copper IUD (Cu-IUD): the most effective (pregnancy rate under 0.1%). Insert up to 120 hours (5 days) after the first UPSI in the cycle, or up to 5 days after the earliest expected ovulation. Provides ongoing contraception. Not affected by weight or BMI, or by drug interactions; Ulipristal acetate (UPA-EC) 30 mg orally up to 120 hours. More effective than levonorgestrel, especially near ovulation. Avoid starting hormonal contraception for 5 days after (it reduces UPA efficacy); use condoms. Enzyme-inducing drugs reduce efficacy (use Cu-IUD). Possibly reduced efficacy at very high weight; Levonorgestrel (LNG-EC) 1.5 mg up to 72 hours (some use it off-label to 96 hours; less effective after 72 hours). Double dose (3 mg) if BMI over 26 or weight over 70 kg, or with enzyme inducers. Hormonal contraception can be started immediately; Oral EC works by delaying ovulation, so it is ineffective after ovulation. Offer Cu-IUD to all eligible women; it is first choice if weight is over 70 kg or BMI over 26, if UPSI was more than 72–96 hours ago, or near or after ovulation. Also: Repeat UPSI in the same cycle: EC can be repeated; use the same oral method in a cycle; Pregnancy test at 3 weeks after UPSI; STI testing, HIV PEP assessment (high-risk exposure within 72 hours); Safeguarding: under 13 always; consider coercion and exploitation in under-18s. Sexual assault: forensic referral; Bridging and quick-start ongoing contraception (LARC preferred); Breastfeeding: LNG is fine. With UPA, express and discard milk for 1 week. Side effects: nausea, headache, period change. If vomiting within 3 hours, repeat the dose.",
age: "Women of reproductive age, including adolescents", specs: ["obg","ph"],
keywords: ["emergency contraception","morning after pill","copper IUD emergency","ulipristal acetate 30 mg","levonorgestrel 1.5 mg","double dose levonorgestrel BMI 26","120 hours UPSI","unprotected sexual intercourse","ovulation emergency contraception","quick start contraception after EC","FSRH emergency contraception","enzyme inducers emergency contraception"],
related: ["contraception-adult","abortion-care","ectopic-preg","assault-medicolegal","child-abuse","preconception-care","sti-adult","permanent-contraception","hiv-pep-prep","adolescent-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">After unprotected sex: offer the copper IUD to everyone eligible (most effective, up to 5 days, unaffected by weight); otherwise ulipristal 30 mg (≤ 120 h) or levonorgestrel 1.5 mg (≤ 72 h; 3 mg if BMI &gt; 26/weight &gt; 70 kg or enzyme inducers); wait 5 days after UPA before hormonal contraception; pregnancy test at 3 weeks, STI/PEP assessment and safeguarding.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Best</h4><p>Cu-IUD.</p></div>
<div><h4>UPA</h4><p>≤ 120 h.</p></div>
<div><h4>LNG</h4><p>≤ 72 h.</p></div>
<div><h4>BMI &gt; 26</h4><p>IUD/UPA/LNG 3 mg.</p></div>
<div><h4>After UPA</h4><p>Wait 5 days.</p></div>
<div><h4>Test</h4><p>3 weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Levonorgestrel EC is available free at health facilities in Bhutan; copper IUDs are inserted at district hospitals and many BHUs — offer it when presentation is late; abortion is legally restricted in Bhutan, so timely EC is important ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Time-sensitive, safe and underused ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Oral EC delays ovulation; Cu-IUD is toxic to sperm and prevents implantation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LNG window (72 vs 96 h); weight thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>History: timing of UPSI, cycle day, contraception, drugs, weight.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Existing pregnancy — test if in doubt.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test if UPSI earlier in cycle; STI tests.</li></ul>
` },

{ id: "staging", title: "Emergency contraception tool", html: `
<p>Enter hours since UPSI, weight and BMI: the tool ranks options.</p>
<div class="calc" data-calc="eccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cu-IUD → UPA → LNG; ongoing contraception.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>levonorgestrel; ulipristal acetate; copper IUD.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: confidential, safeguarding.</li><li>Enzyme inducers (rifampicin, carbamazepine, efavirenz): Cu-IUD or LNG 3 mg.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["UPSI 100 h ago, 80 kg", "Cu-IUD; if declined UPA"],["On carbamazepine, UPSI 24 h", "Cu-IUD or LNG 3 mg (not UPA)"],["Took UPA, wants pill", "Start pill after 5 days, condoms meanwhile"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Failure → pregnancy (exclude ectopic); IUD insertion risks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pregnancy test at 3 weeks; contraception review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("UPSI", [F.s("Hours, cycle, weight, drugs"), F.a, F.d("Cu-IUD acceptable and within window?"), F.b([["Yes", F.e("Insert Cu-IUD")], ["No", F.e("UPA ≤ 120 h or LNG ≤ 72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not offering IUD", "Higher failure", "Offer to all"],["Pill started right after UPA", "UPA fails", "Wait 5 days"],["Standard LNG at 85 kg", "Reduced efficacy", "IUD/UPA/3 mg"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most effective EC?", "Copper IUD.")}
${qa("Intern/MO", "UPA window?", "120 hours.")}
${qa("Specialist", "LNG at BMI &gt; 26?", "3 mg (double dose).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FSRH Guideline Emergency Contraception (amended 2023) (via search summary). <a href="https://cosrh.org/Common/Uploaded%20files/documents/fsrh-guideline-emergency-contraception03dec2020-amendedjuly2023-11jul.pdf" target="_blank" rel="noopener">FSRH/CoSRH</a></li>
<li id="ref-2">NHS Highland emergency contraception guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/adult-therapeutic-guidelines/sexual-health/contraception-guidelines/emergency-contraception-guidelines/" target="_blank" rel="noopener">Right Decisions</a></li>
<li id="ref-3">WHO. Emergency contraception fact sheet (recalled). <a href="https://www.who.int/news-room/fact-sheets/detail/emergency-contraception" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Weight/BMI, method order, UPA interactions", "<span class='warn'>Search summary</span>", "FSRH adaptations"],["Windows, breastfeeding, follow-up", "<span class='warn'>Recalled</span>", "Check current FSRH"],["Calculator", "<span class='pass'>Tested</span>", "eccalc"]], "qc")}
` }
]
});
