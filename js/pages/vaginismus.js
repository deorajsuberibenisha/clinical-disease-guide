/* Vaginismus (genito-pelvic pain/penetration disorder) — NEW (batch N-387, 22 Dec 2026). Related: dyspareunia-approach, female-sexual-dysfunction, vulvodynia, vulvovaginal-candidiasis, anxiety-adult, pudendal-neuralgia, chronic-pelvic-pain-female, infertility-adult, menopause-adult, lichen-sclerosus. Sources (search summaries): MSD/Merck Manual genito-pelvic pain/penetration disorder (DSM-5 merger, diagnosis by symptoms/exam, pelvic floor therapy, desensitisation, dilators, limited evidence); reviews (PMC10309300; Rev Bras Ginecol Obstet scielo review; Springer chapter — CBT focus, botulinum references); Al-Abbadey 2016 systematic review (cited). Primary/secondary forms, associations, consultation approach, sensate focus, lidocaine, underlying conditions, IPV screening recalled, marked. Calculator: vagcalc. */
registerPage({
id: "vaginismus",
title: "Vaginismus (genito-pelvic pain/penetration disorder)",
subtitle: "MSD/Merck Manual and reviews (via search summary): DSM-5 merged vaginismus and dyspareunia into genito-pelvic pain/penetration disorder (GPPPD) because the boundary is tenuous; diagnosis by symptoms and pelvic examination to exclude physical causes; management combines pelvic floor physiotherapy (muscle training, biofeedback to learn relaxation), progressive desensitisation (self-dilators), and psychological therapies (CBT); evidence on optimal treatment limited; botulinum toxin studied in small series. Recalled: involuntary tightening of pelvic floor with fear/anticipation of pain; primary (never able to have penetration, including tampons or speculum) or secondary; associations — anxiety, negative sexual messages, past trauma/abuse, painful first intercourse, vulvodynia, vaginal infections, menopause atrophy; unconsummated marriage presentation; gentle examination with consent and patient control (may defer); sensate focus with partner; topical lidocaine; treat underlying candidiasis, atrophy, lichen sclerosus; high success with multimodal therapy; screen for intimate partner violence;",
age: "Women of any age (often young women)", specs: ["obg","psych"],
keywords: ["vaginismus","painful intercourse","cannot have sex","unconsummated marriage","genito-pelvic pain penetration disorder","vaginal tightness pain","tampon insertion impossible","fear of penetration","dilator therapy"],
related: ["dyspareunia-approach","female-sexual-dysfunction","vulvodynia","vulvovaginal-candidiasis","anxiety-adult","pudendal-neuralgia","chronic-pelvic-pain-female","infertility-adult","menopause-adult","lichen-sclerosus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vaginismus is involuntary tightening of the vaginal and pelvic floor muscles that makes penetration (intercourse, tampons, examination) painful or impossible, often driven by fear of pain; it is common, treatable and nothing to be ashamed of: take a sensitive history, examine only with consent and the patient in control, treat any infection or skin condition, and offer pelvic floor physiotherapy, graded self-dilators and psychological therapy (CBT, couple work) — most women improve.${r(1,2)}</p>
<div class="glance">
<div><h4>What</h4><p>Involuntary tightening.</p></div>
<div><h4>Driver</h4><p>Fear of pain.</p></div>
<div><h4>Exam</h4><p>Consent, control.</p></div>
<div><h4>Treat</h4><p>Physio, dilators.</p></div>
<div><h4>Plus</h4><p>CBT, couple.</p></div>
<div><h4>Outcome</h4><p>Most improve.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women may present with infertility or an unconsummated marriage rather than pain; provide private, non-judgemental consultation, involve the partner if she wishes, refer to gynaecology and physiotherapy at JDWNRH or regional hospitals, and screen for violence ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Reported in roughly 1–7% of women in community studies; higher in clinics (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fear–avoidance cycle: anticipated pain triggers pelvic floor guarding, which causes pain and reinforces fear.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Botulinum toxin role; best sequence of therapies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Inability or pain with penetration; avoidance.</li><li>Primary or secondary (after infection, birth, menopause).</li><li>Anxiety, relationship strain, infertility.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vulvodynia, vaginal infection, lichen sclerosus, atrophy, endometriosis (deep dyspareunia), congenital septum/hymen anomalies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Gentle examination when ready; swabs if infection suspected.</li><li>Screen anxiety, trauma, IPV.</li></ul>
` },

{ id: "staging", title: "Vaginismus tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="vagcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Education; reassurance; treat underlying causes.${r(1,2)}</li><li>Pelvic floor physiotherapy with biofeedback.</li><li>Graded dilators at home; sensate focus.</li><li>CBT/sex therapy; topical lidocaine before dilation.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical lidocaine gel; antifungals if candidiasis; vaginal oestrogen if atrophy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Survivors of sexual abuse: trauma-informed care.</li><li>Infertility: treat vaginismus; insemination alternatives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Married 2 years, never penetration", "Sensitive history, physio, dilators"],["Cannot tolerate speculum", "Defer exam, build trust"],["Pain started after candidiasis", "Treat infection, desensitise"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Relationship distress, infertility, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 4–6 weeks during therapy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Penetration impossible/painful", [F.s("History, consent exam"), F.a, F.d("Physical cause?"), F.b([["Yes", F.e("Treat + physio")], ["No", F.e("Physio, dilators, CBT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forced examination", "Trauma", "Patient control"],["'Just relax'", "Dismissive", "Explain cycle"],["Missing vulvodynia", "Ongoing pain", "Q-tip test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DSM-5 term?", "Genito-pelvic pain/penetration disorder.")}
${qa("Intern/MO", "Core treatment?", "Pelvic floor physiotherapy and dilators.")}
${qa("Specialist", "Psychological therapy?", "CBT/sex therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Genito-pelvic pain/penetration disorder (via search summary). <a href="https://www.msdmanuals.com/professional/gynecology-and-obstetrics/female-sexual-function-and-dysfunction/genito-pelvic-pain-penetration-disorder" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">GPPPD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10309300/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, multimodal care", "<span class='warn'>Search summary</span>", "Manual, reviews"],["Associations, consultation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vagcalc"]], "qc")}
` }
]
});
