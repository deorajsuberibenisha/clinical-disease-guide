/* Chronic pelvic pain in women — NEW (batch N-236, 22 Dec 2026). Related: endometriosis-dysmenorrhoea, ibs-adult, pid-adult, interstitial-cystitis, vulvodynia, female-sexual-dysfunction, chronic-pain, prolapse-adult, ovarian-adult, depression-adult. Sources (search summaries): RCOG Green-top Guideline No. 41 The initial management of chronic pelvic pain (2005, 2012; 3rd edition peer-review draft 2026; NHS Wales WISDOM link; RCOG pages): CPP intermittent/constant lower abdominal/pelvic pain ≥ 6 months, not exclusively menstrual or coital, not pregnancy; a symptom not a diagnosis; IBS and interstitial cystitis symptoms often present (primary, component or secondary); pelvic venous congestion controversial; adhesions; aim to identify contributory factors; TVS at initial examination; physiotherapy for musculoskeletal; pain service for nerve entrapment or refractory pain; psychological and social factors; NHS GGC CPP initial management (487); NE London primary care CPP pathway. Prevalence, red flags, hormone trials, neuropathic agents recalled, marked. Calculator: cppcalc. */
registerPage({
id: "chronic-pelvic-pain-female",
title: "Chronic pelvic pain in women",
subtitle: "Chronic pelvic pain (CPP) is intermittent or constant pain in the lower abdomen or pelvis for at least 6 months, not occurring only with menstruation or intercourse and not linked to pregnancy (RCOG GTG41). It affects about 1 in 6 women. It is a symptom with often several contributing factors, not a single diagnosis. Contributors: Gynaecological: endometriosis and adenomyosis, adhesions (after surgery, infection or endometriosis), chronic PID, ovarian remnant or cysts, fibroids, prolapse, pelvic congestion (controversial); GI: IBS (very common), constipation, IBD, hernia; Urological: bladder pain syndrome / interstitial cystitis, recurrent UTI, stones; Musculoskeletal and neural: pelvic floor myalgia, myofascial trigger points, nerve entrapment (ilioinguinal, pudendal), sacroiliac; Psychological and social: depression, anxiety, past sexual abuse or trauma, central sensitisation; Red flags: postcoital or postmenopausal bleeding, weight loss, new pain over 50, pelvic mass, rectal bleeding, haematuria. These need urgent investigation (cancer). Assessment: a pain history including the menstrual cycle, bowel and bladder, sexual, and psychological history, with a 2–3-cycle pain diary. Examination (abdominal, pelvic, pelvic floor). STI swabs, urinalysis, pregnancy test. Transvaginal ultrasound at the initial assessment. Diagnostic laparoscopy if endometriosis is suspected and medical treatment fails. Management: explanation and validation, with a shared plan. Cyclical pain: hormonal suppression trial for 3–6 months (COC, progestogen, LNG-IUS); IBS: diet and antispasmodics; Bladder pain: specialist care; Pelvic floor: physiotherapy; Neuropathic pain: amitriptyline, gabapentin or pregabalin (avoid opioids); Psychological therapy (CBT); Multidisciplinary pain clinic; Surgery for specific pathology (excision of endometriosis, adhesiolysis has inconsistent benefit);",
age: "Women of reproductive age and older", specs: ["obg","pall"],
keywords: ["chronic pelvic pain women","RCOG green-top 41","pelvic pain 6 months","endometriosis pelvic pain","bladder pain syndrome","pelvic floor myalgia","pelvic congestion","adhesions pelvic pain","IBS pelvic pain","neuropathic pelvic pain","diagnostic laparoscopy","multidisciplinary pain"],
related: ["endometriosis-dysmenorrhoea","ibs-adult","pid-adult","interstitial-cystitis","vulvodynia","female-sexual-dysfunction","chronic-pain","prolapse-adult","ovarian-adult","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pelvic pain ≥ 6 months is a symptom with multiple contributors (gynae, bowel, bladder, musculoskeletal, psychological); exclude red flags; pain diary, examination, swabs, TVS; treat each contributor — hormonal trial for cyclical pain, IBS care, pelvic floor physio, neuropathic agents, CBT; laparoscopy if endometriosis suspected.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Definition</h4><p>≥ 6 months.</p></div>
<div><h4>Multifactorial</h4><p>Gynae, GI, bladder.</p></div>
<div><h4>Red flags</h4><p>Bleeding, mass, &gt; 50.</p></div>
<div><h4>Diary</h4><p>2–3 cycles.</p></div>
<div><h4>Cyclical</h4><p>Hormone trial.</p></div>
<div><h4>MDT</h4><p>Pain clinic.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Chronic PID (including genital TB) is an important contributor in Bhutan; screen for STIs and consider TB in women with infertility and pelvic pain; COC and DMPA are widely available for hormonal trials ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common, disabling, often multifactorial problem ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visceral and somatic pain with central sensitisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of pelvic congestion and adhesiolysis.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain pattern, dysmenorrhoea, dyspareunia, bowel/bladder symptoms.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Endometriosis, IBS, bladder pain, PID, musculoskeletal, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>STI swabs, urinalysis, pregnancy test, TVS.</li><li>Laparoscopy selectively; MRI if deep endometriosis suspected.</li></ul>
` },

{ id: "staging", title: "Pelvic pain tool", html: `
<p>Tick features: the tool suggests contributors and next steps.</p>
<div class="calc" data-calc="cppcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Address each contributor.${r(1,2)}</li><li>MDT/pain clinic for refractory pain.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amitriptyline")}; ${dr("gabapentin")}; COC/LNG-IUS (plain text); ${dr("paracetamol")}/NSAIDs.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: endometriosis often missed.</li><li>History of abuse: trauma-informed care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cyclical pain, normal TVS", "3-month COC trial"],["Pain with bloating, bowel change", "IBS management"],["Pain with frequency, normal cultures", "Bladder pain syndrome referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, depression, repeated negative surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review diary and plan every 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pelvic pain ≥ 6 months", [F.s("Red flags?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Urgent investigation")], ["No", F.e("Diary, swabs, TVS — treat contributors")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Searching for one cause", "Frustration", "Multifactorial"],["Repeated laparoscopies", "Harm", "Targeted"],["Opioids long-term", "Dependence", "Neuropathic agents, MDT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition duration?", "≥ 6 months.")}
${qa("Intern/MO", "First imaging?", "Transvaginal ultrasound.")}
${qa("Specialist", "Common coexisting conditions?", "IBS, bladder pain syndrome.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG. Green-top 41 initial management of chronic pelvic pain (via search summary). <a href="https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/the-initial-management-of-chronic-pelvic-pain-green-top-guideline-no-41/" target="_blank" rel="noopener">RCOG</a></li>
<li id="ref-2">NHS GGC. Chronic pelvic pain initial management (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/shared-content/ggc-clinical-guidelines/gynaecology/chronic-pelvic-pain-initial-management-487/" target="_blank" rel="noopener">Right Decisions</a></li>
<li id="ref-3">NE London. Chronic pelvic pain pathway (via search summary). <a href="https://primarycare.northeastlondon.icb.nhs.uk/wp-content/uploads/2024/03/Chronic-Pelvic-Pain.pdf" target="_blank" rel="noopener">NHS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, contributors, TVS, referrals", "<span class='warn'>Search summary</span>", "RCOG/NHS"],["Red flags, hormone trials, drugs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cppcalc"]], "qc")}
` }
]
});
