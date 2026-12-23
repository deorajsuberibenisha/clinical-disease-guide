/* Dyspareunia (painful intercourse): approach — NEW (batch N-242, 22 Dec 2026). Related: female-sexual-dysfunction, vulvodynia, endometriosis-dysmenorrhoea, menopause-adult, vulvovaginal-candidiasis, lichen-sclerosus, pid-adult, genital-herpes, bartholin-cyst, postcoital-bleeding. Sources: mastalgia search did not return dyspareunia guidance — content recalled from ACOG Practice Bulletin 213 (female sexual dysfunction, 2019), NAMS 2020 GSM position statement (vaginal oestrogen), ISSVD vulvodynia terminology, ESHRE endometriosis 2022 and standard gynaecology texts, marked. Calculator: dyspcalc. */
registerPage({
id: "dyspareunia-approach",
title: "Dyspareunia (painful intercourse): approach",
subtitle: "Dyspareunia is common (10–20% of women) and under-reported: ask directly. Superficial (entry) pain causes: Genitourinary syndrome of menopause (vaginal atrophy; also postpartum and breastfeeding, and with GnRH or aromatase inhibitors); Infection: candida, herpes, trichomonas; Vulvodynia (provoked vestibulodynia: cotton-swab test); Vaginismus (involuntary pelvic floor spasm, fear) or genito-pelvic pain/penetration disorder; Lichen sclerosus or lichen planus; Perineal scarring after childbirth; Bartholin cyst; Inadequate lubrication or arousal; Female genital cutting; Deep pain causes: endometriosis (deep dyspareunia, dysmenorrhoea, uterosacral nodules), pelvic inflammatory disease (cervical motion tenderness: test for STIs), adenomyosis, ovarian cysts, pelvic adhesions, fibroids, retroverted uterus, pelvic congestion, interstitial cystitis or IBS, and cervical or pelvic cancer (postcoital bleeding). Assessment: sensitive history (onset, superficial or deep, relationship and psychosexual factors, trauma or abuse, contraception, menopause, breastfeeding, sexual violence), with a chaperoned examination. Tests: STI NAATs (chlamydia, gonorrhoea, trichomonas), HVS, cervical screening status, and pelvic ultrasound for deep pain. Treatment by cause: Vaginal oestrogen (safe long-term; low systemic absorption), moisturisers and lubricants for GSM; Antimicrobials for infection; Pelvic floor physiotherapy, dilators and psychosexual therapy for vaginismus or vulvodynia; topical lidocaine; amitriptyline; Potent topical steroid for lichen sclerosus; Endometriosis: NSAIDs, hormonal suppression, laparoscopy; PID: antibiotics; Screen for intimate partner violence.",
age: "Adult women", specs: ["obg","medicine"],
keywords: ["dyspareunia","painful intercourse","superficial vs deep dyspareunia","genitourinary syndrome of menopause","vaginal atrophy oestrogen","vulvodynia vestibulodynia","vaginismus pelvic floor physiotherapy","endometriosis deep dyspareunia","pelvic inflammatory disease","lichen sclerosus","postpartum dyspareunia","psychosexual therapy"],
related: ["female-sexual-dysfunction","vulvodynia","endometriosis-dysmenorrhoea","menopause-adult","vulvovaginal-candidiasis","lichen-sclerosus","pid-adult","genital-herpes","bartholin-cyst","postcoital-bleeding"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask directly; separate superficial (entry) from deep pain; superficial — atrophy/GSM, infection, vulvodynia, vaginismus, lichen sclerosus, scarring; deep — endometriosis, PID, adenomyosis, cysts; test for STIs, examine sensitively, and treat the cause (vaginal oestrogen, physiotherapy, antimicrobials, endometriosis care).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Directly.</p></div>
<div><h4>Entry</h4><p>Atrophy, vulvodynia.</p></div>
<div><h4>Deep</h4><p>Endometriosis, PID.</p></div>
<div><h4>Menopause</h4><p>Vaginal oestrogen.</p></div>
<div><h4>Spasm</h4><p>Physiotherapy.</p></div>
<div><h4>Safety</h4><p>Screen for IPV.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Women may be reluctant to raise sexual pain — ask privately during gynaecology and postnatal visits; STI testing (GeneXpert CT/NG) is available at regional hospitals; vaginal oestrogen availability varies — check the essential medicines list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable in most women once the cause is found ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mucosal atrophy, inflammation, neuropathic sensitisation, pelvic floor overactivity or pelvic pathology.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vaginal oestrogen after breast cancer.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Location and timing of pain, discharge, bleeding, menstrual pain.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>GSM, infection, vulvodynia, vaginismus, dermatoses, endometriosis, PID, adenomyosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>STI NAAT, HVS, cotton-swab test.</li><li>Pelvic ultrasound for deep pain.</li></ul>
` },

{ id: "staging", title: "Dyspareunia tool", html: `
<p>Tick features: the tool suggests likely cause and management.</p>
<div class="calc" data-calc="dyspcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed therapy.${r(1,2)}</li><li>Physiotherapy and psychosexual support.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vaginal oestrogen; lubricants; ${dr("amitriptyline")}; ${dr("doxycycline")} and ${dr("metronidazole")} (PID); ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum/breastfeeding: atrophy, scar.</li><li>Breast cancer survivors: non-hormonal first, specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Postmenopausal, dryness, entry pain", "Vaginal oestrogen + moisturiser"],["Deep pain, dysmenorrhoea, nodules", "Endometriosis pathway"],["Cannot tolerate speculum, fear", "Vaginismus — physiotherapy, dilators"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relationship strain, avoidance, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review response in 6–12 weeks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dyspareunia", [F.s("History, chaperoned exam"), F.a, F.d("Superficial or deep?"), F.b([["Superficial", F.e("GSM, infection, vulvodynia, vaginismus")], ["Deep", F.e("Endometriosis, PID, pelvic US")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Untreated suffering", "Ask directly"],["Missing STI/PID", "Infertility", "NAAT"],["Labelling as psychological", "Missed organic cause", "Examine"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Deep dyspareunia cause?", "Endometriosis.")}
${qa("Intern/MO", "Postmenopausal entry pain?", "GSM — vaginal oestrogen.")}
${qa("Specialist", "Vestibulodynia test?", "Cotton-swab test.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACOG Practice Bulletin 213. Female sexual dysfunction (recalled, not searched this batch). <a href="https://www.acog.org/clinical/clinical-guidance/practice-bulletin/articles/2019/07/female-sexual-dysfunction" target="_blank" rel="noopener">ACOG</a></li>
<li id="ref-2">NAMS 2020. Genitourinary syndrome of menopause position statement (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32852449/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ESHRE 2022 endometriosis guideline (recalled). <a href="https://www.eshre.eu/Guidelines-and-Legal/Guidelines/Endometriosis-guideline" target="_blank" rel="noopener">ESHRE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, assessment, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dyspcalc"]], "qc")}
` }
]
});
