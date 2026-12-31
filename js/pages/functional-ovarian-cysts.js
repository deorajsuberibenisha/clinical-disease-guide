/* Functional ovarian cysts — NEW (batch N-388, 22 Dec 2026). Related: ovarian-adult, ovarian-torsion, adnexal-mass-ultrasound, ectopic-preg, pcos-adult, pid-adult, tubo-ovarian-abscess, borderline-ovarian-tumours, ovarian-cancer, chronic-pelvic-pain-female. Sources (search summaries): NHS GGC premenopausal ovarian masses pathway (haemorrhagic and corpus luteum rules, acute torsion/rupture); Cardiff & Vale UHB policy (RCOG GTG 62 — ≤ 3 cm normal, 3–5 cm no follow-up, > 5 cm 8 weeks); NHS Ayrshire & Arran G072; Radiopaedia haemorrhagic ovarian cyst (resolve 8 weeks, ED pelvic pain); IJRCOG review. Physiology, pregnancy test, rupture management, surgery indications, COC, referral thresholds, CA-125, postmenopausal pathway recalled, marked. Calculator: focalc. */
registerPage({
id: "functional-ovarian-cysts",
title: "Functional ovarian cysts",
subtitle: "NHS guidelines based on RCOG Green-top 62 (via search summary): premenopausal simple cysts ≤ 3 cm are normal; > 3–5 cm described, no follow-up (one policy; other summaries yearly); > 5 cm — repeat ultrasound (e.g. 8–12 weeks) and yearly if persistent 5–7 cm; haemorrhagic cyst ≤ 5 cm normal, > 5 cm repeat at 8–12 weeks; typically resolve within 8 weeks; corpus luteum cyst — thick wall, peripheral vascularity, crenulated margin, normal finding; acute presentation — consider torsion, rupture, haemorrhage; haemorrhagic/ruptured cyst is the commonest cause of acute pelvic pain in afebrile premenopausal women in ED. Recalled: follicular and corpus luteum cysts from normal ovulation; pain, irregular periods, often incidental; pregnancy test essential (ectopic, corpus luteum of pregnancy); ruptured cyst — pain, free fluid; most managed conservatively with analgesia; surgery if haemodynamic instability/haemoperitoneum or torsion; combined pill does not speed resolution but prevents new cysts; refer > 7 cm simple (MRI/surgery), any solid/complex features (IOTA/O-RADS); CA-125 not needed for simple cysts in premenopausal women; postmenopausal cysts follow different pathway (RMI);",
age: "Premenopausal women", specs: ["obg","emerg"],
keywords: ["functional ovarian cyst","simple ovarian cyst","follicular cyst","corpus luteum cyst","haemorrhagic ovarian cyst","ruptured ovarian cyst","ovarian cyst pain","ovarian cyst ultrasound","cyst on ovary"],
related: ["ovarian-adult","ovarian-torsion","adnexal-mass-ultrasound","ectopic-preg","pcos-adult","pid-adult","tubo-ovarian-abscess","borderline-ovarian-tumours","ovarian-cancer","chronic-pelvic-pain-female"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most ovarian cysts in women of reproductive age are functional — follicles or a corpus luteum that grew or bled — and disappear on their own within 2–3 months: do a pregnancy test, confirm simple features on ultrasound, reassure for small simple cysts, repeat the scan for larger ones (over 5 cm), refer cysts over 7 cm or with solid parts, and treat sudden severe pain as possible rupture, haemorrhage or torsion.${r(1,2)}</p>
<div class="glance">
<div><h4>Types</h4><p>Follicular, luteal.</p></div>
<div><h4>Course</h4><p>Resolve 8–12 wk.</p></div>
<div><h4>First</h4><p>Pregnancy test.</p></div>
<div><h4>&gt; 5 cm</h4><p>Repeat scan.</p></div>
<div><h4>&gt; 7 cm/solid</h4><p>Refer.</p></div>
<div><h4>Acute pain</h4><p>Torsion? rupture?</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ultrasound is available at most district hospitals; small simple cysts need only reassurance, avoiding unnecessary surgery; refer complex cysts or women with acute pain and free fluid to the gynaecologist at a referral hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very common; most incidental (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of follicle to rupture (follicular cyst) or persistence/bleeding of corpus luteum after ovulation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Follow-up for 5–7 cm simple cysts.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often none; dull ache, dyspareunia, irregular cycles.</li><li>Rupture/haemorrhage: sudden pain, sometimes after sex/exercise.</li><li>Torsion: severe intermittent pain, vomiting.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ectopic pregnancy, endometrioma, dermoid, cystadenoma, PID/TOA, appendicitis, torsion.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test.</li><li>Pelvic (transvaginal) ultrasound — size, simple vs complex.</li><li>Hb and FAST if acute pain with free fluid.</li></ul>
` },

{ id: "staging", title: "Cyst tool", html: `
<p>Enter findings: the tool suggests follow-up.</p>
<div class="calc" data-calc="focalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Small simple: reassurance.${r(1,2)}</li><li>Larger: repeat ultrasound 8–12 weeks.</li><li>Ruptured/haemorrhagic, stable: analgesia, observation.</li><li>Unstable or torsion: laparoscopy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")}, ${dr("ibuprofen")}; combined pill to prevent recurrence if desired.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: corpus luteum cyst common, usually resolves by 16 weeks.</li><li>Postmenopausal: different pathway (RMI, CA-125).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3.5 cm simple cyst on scan", "Reassure"],["6 cm simple cyst", "Repeat in 8–12 weeks"],["Sudden pain, free fluid, Hb falling", "Laparoscopy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, haemoperitoneum, torsion.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per size; stop once resolved.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ovarian cyst, premenopausal", [F.s("Pregnancy test, ultrasound"), F.a, F.d("Simple and ≤ 5 cm?"), F.b([["Yes", F.e("Reassure")], ["No", F.e("Repeat scan/refer")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No pregnancy test", "Missed ectopic", "Always test"],["Operating on small simple cyst", "Ovarian damage", "Wait"],["Missing torsion", "Ovary loss", "Severe pain → urgent review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most resolve within?", "8–12 weeks.")}
${qa("Intern/MO", "First test in pain?", "Pregnancy test.")}
${qa("Specialist", "Simple cyst referral size?", "Over 7 cm.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cardiff & Vale — management of simple ovarian cysts (via search summary). <a href="https://cavuhb.nhs.wales/files/policies-procedures-and-guidelines/patient-safety-and-quality/m-patient-safety/uhb-368-management-of-simple-ovarian-and-other-adnexal-cysts/" target="_blank" rel="noopener">NHS Wales</a></li>
<li id="ref-2">NHS GGC — premenopausal ovarian masses (via search summary). <a href="https://rightdecisions.scot.nhs.uk/ggc-primary-care/womens-health/gynaecology-clinical-guidelines/premenopausal-ovarian-masses-514" target="_blank" rel="noopener">Right Decisions</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Size thresholds, haemorrhagic cysts", "<span class='warn'>Search summary</span>", "NHS pathways"],["Rupture management, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "focalc"]], "qc")}
` }
]
});
