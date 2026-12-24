/* Tubo-ovarian abscess (TOA) — NEW (batch N-288, 22 Dec 2026). Related: pid-adult, sti-adult, ovarian-torsion, ectopic-preg, acute-abdomen-adult, sepsis-adult, chronic-pelvic-pain-female, infertility-adult, diverticular-disease, ovarian-cancer. Sources (search summaries): CDC STI Treatment Guidelines 2021 PID inpatient regimen (as cited by WikEM: ceftriaxone 1 g IV q24h or cefoxitin 2 g q6h or cefotetan 2 g q12h + doxycycline 100 mg q12h + metronidazole 500 mg q12h; AMBOSS: switch to oral after 24–48 h improvement); AAFP 2026 PID review (hospitalise for TOA); StatPearls Tubo-ovarian abscess; size–outcome study PMC2874918 (35% of 7–9 cm and 60% ≥ 10 cm required surgery); French guideline (radiological drainage first line for TOA &gt; 3 cm, PMC7869844); WikEM (&gt; 5.2 cm predicts failure). Clindamycin–gentamicin alternative, IUD and postmenopausal points recalled, marked. Calculator: toacalc. */
registerPage({
id: "tubo-ovarian-abscess",
title: "Tubo-ovarian abscess (TOA)",
subtitle: "An inflammatory mass involving the fallopian tube, ovary and sometimes adjacent organs. It is a complication of PID (polymicrobial: anaerobes, gram-negatives, streptococci, with or without gonorrhoea or chlamydia). It can also follow pelvic surgery, IUD use (rare), diverticulitis or appendicitis. Features: lower abdominal pain, fever, vaginal discharge, cervical motion and adnexal tenderness, adnexal mass, raised WCC and CRP. Rupture causes generalised peritonitis and septic shock, which is a surgical emergency. Diagnosis: transvaginal ultrasound (complex multilocular adnexal mass) or CT; pregnancy test; NAAT for gonorrhoea and chlamydia; HIV and syphilis testing; blood cultures if febrile. Management (via search summary; CDC 2021 regimen as cited by WikEM and AMBOSS): Admit all patients (AAFP: TOA is an indication for hospitalisation); IV antibiotics: ceftriaxone 1 g IV every 24 hours, or cefoxitin 2 g IV every 6 hours, or cefotetan 2 g IV every 12 hours; plus doxycycline 100 mg orally or IV every 12 hours; plus metronidazole 500 mg orally or IV every 12 hours. Alternative: clindamycin plus gentamicin. Switch to oral doxycycline plus metronidazole after 24–48 hours of improvement, for a total of at least 14 days; Drainage: image-guided (ultrasound or CT) drainage for larger abscesses. Thresholds vary: some guidelines recommend first-line radiological drainage for TOA over 3 cm; size over 5–7 cm predicts antibiotic failure (about 35% of 7–9 cm and 60% of 10 cm or larger need surgery); Surgery (laparoscopy or laparotomy): for suspected rupture or sepsis, failure to improve within 48–72 hours, or uncertain diagnosis. Postmenopausal TOA: consider malignancy and take tissue; Remove an IUD only if there is no improvement (recalled); treat sex partners; offer HIV testing; Complications: rupture, sepsis, infertility, ectopic pregnancy, chronic pelvic pain, recurrence.",
age: "Women of reproductive age (also postmenopausal)", specs: ["obg","id","surg","emerg"],
keywords: ["tubo-ovarian abscess","TOA PID complication","adnexal mass fever pelvic pain","ruptured tubo-ovarian abscess sepsis","ceftriaxone doxycycline metronidazole inpatient PID","cefoxitin cefotetan regimen","image-guided drainage TOA","abscess size antibiotic failure","laparoscopy laparotomy TOA","postmenopausal TOA malignancy","IUD and PID","CDC STI guidelines PID"],
related: ["pid-adult","sti-adult","ovarian-torsion","ectopic-preg","acute-abdomen-adult","sepsis-adult","chronic-pelvic-pain-female","infertility-adult","diverticular-disease","ovarian-cancer"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pelvic pain, fever and an adnexal mass after PID suggest TOA — admit, start IV ceftriaxone (or cefoxitin) + doxycycline + metronidazole for ≥ 14 days total, drain larger abscesses under imaging (thresholds 3–7 cm vary), and operate for rupture, sepsis or failure at 48–72 h; consider malignancy in postmenopausal women and treat partners.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Mass + fever.</p></div>
<div><h4>Image</h4><p>TVUS/CT.</p></div>
<div><h4>Admit</h4><p>All.</p></div>
<div><h4>Antibiotics</h4><p>CTX + doxy + metro.</p></div>
<div><h4>Drain</h4><p>Larger abscess.</p></div>
<div><h4>Surgery</h4><p>Rupture/failure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ceftriaxone, doxycycline and metronidazole are available across Bhutan's hospitals; women with suspected TOA at BHUs should be referred for ultrasound and admission, and ruptured abscess needs urgent surgical care at a referral hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Serious upper genital tract infection ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ascending polymicrobial infection → pyosalpinx → walled-off abscess.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drainage size threshold; antibiotic choice.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain, fever, discharge, adnexal mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Ectopic, torsion, appendiceal/diverticular abscess, endometrioma, malignancy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>hCG, FBC, CRP, NAAT, cultures, ultrasound/CT.</li></ul>
` },

{ id: "staging", title: "TOA management tool", html: `
<p>Enter abscess size and features: the tool suggests management.</p>
<div class="calc" data-calc="toacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>IV antibiotics, drainage, surgery.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("ceftriaxone")}; ${dr("doxycycline")}; ${dr("metronidazole")}; ${dr("gentamicin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postmenopausal: malignancy risk.</li><li>Pregnancy: rare; avoid doxycycline.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["6 cm TOA, stable", "IV antibiotics + image-guided drainage"],["Septic, peritonitis", "Resuscitate, emergency surgery"],["No improvement at 72 h", "Drain or operate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rupture, infertility, chronic pain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat imaging; partner treatment; STI screen.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adnexal mass with fever", [F.s("Admit, IV antibiotics"), F.a, F.d("Rupture/sepsis?"), F.b([["Yes", F.e("Emergency surgery")], ["No", F.e("Drain if large; reassess 48–72 h")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Outpatient treatment", "Rupture", "Admit"],["No anaerobic cover", "Failure", "Add metronidazole"],["Ignoring postmenopausal TOA", "Missed cancer", "Tissue diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Underlying cause?", "PID (polymicrobial).")}
${qa("Intern/MO", "Inpatient regimen?", "Ceftriaxone + doxycycline + metronidazole.")}
${qa("Specialist", "Indications for surgery?", "Rupture, sepsis, failure at 48–72 h.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC STI Treatment Guidelines 2021 — PID (cited via WikEM, search summary). <a href="https://wikem.org/wiki/Tubo-ovarian_abscess" target="_blank" rel="noopener">WikEM</a></li>
<li id="ref-2">AAFP. Pelvic inflammatory disease (2026) (via search summary). <a href="https://www.aafp.org/afp/2026/1200/pelvic-inflammatory-disease" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">TOA size and outcomes (PMC2874918) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2874918/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Regimen, drainage thresholds", "<span class='warn'>Search summary</span>", "Secondary citations of CDC"],["Alternatives, IUD", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "toacalc"]], "qc")}
` }
]
});
