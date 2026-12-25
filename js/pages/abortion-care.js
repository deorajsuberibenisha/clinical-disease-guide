/* Abortion care and post-abortion care — NEW (batch N-218, 22 Dec 2026). Related: miscarriage-preg, ectopic-preg, sepsis-adult, pph-preg, contraception-adult, rhiso-preg, gestational-trophoblastic, assault-medicolegal, tetanus-adult, recurrent-miscarriage. Sources (search summaries): WHO Abortion care guideline 2022 (executive summary WHO 9789240045163; NCBI Bookshelf NBK578936 law and policy and NBK578942; AIDS Data Hub summary; Guideline Central; WHO prequalification Laser slides; SOGC CAPS copy; BIGG record; Ibis fact sheet; USP course): consolidated guideline replaces 2012 safe abortion, 2015 task-sharing and 2018 medical management guidance; medical abortion mifepristone followed by misoprostol — 200 mg mifepristone then 800 µg misoprostol 1–2 days later, minimum 24 h (secondary summary); cervical priming before surgical abortion &lt; 12 weeks — mifepristone 200 mg 24–48 h before, or misoprostol 400 µg sublingual 1–2 h (vaginal/buccal 2–3 h) before; sublingual more effective. Incomplete abortion misoprostol doses, PAC, sepsis, anti-D, contraception, Bhutan legal context recalled, marked. Calculator: paccalc. */
registerPage({
id: "abortion-care",
title: "Abortion care and post-abortion care",
subtitle: "Unsafe abortion remains a leading preventable cause of maternal death worldwide. WHO's consolidated Abortion care guideline (2022) replaces the 2012, 2015 and 2018 guidance and covers law and policy, medical and surgical methods, task-sharing, pain management and post-abortion care. Clinicians must know their national law: Bhutan permits abortion only in limited circumstances (e.g. to save the woman's life, or after rape or incest), so check current legislation. Post-abortion care (PAC) must always be provided without judgement, whatever the circumstances. Medical abortion (where lawful): mifepristone 200 mg orally, then misoprostol 800 µg buccal, sublingual or vaginal 1–2 days later (minimum 24 h). Under 12 weeks, misoprostol alone (800 µg repeated) is an alternative. Surgical: vacuum aspiration (manual or electric) under 14 weeks, with cervical priming (mifepristone 200 mg 24–48 h before, or misoprostol 400 µg sublingual 1–2 h before). Post-abortion care for incomplete abortion (uterine size < 13 weeks): misoprostol 600 µg oral or 400 µg sublingual, or vacuum aspiration (preferred over sharp curettage). Emergencies: haemorrhage (uterotonics, evacuation, resuscitation); sepsis after unsafe abortion (fever, foul discharge, peritonism: broad-spectrum antibiotics, evacuation, look for uterine perforation or bowel injury); retained products; tetanus prophylaxis. Always: confirm gestation and exclude ectopic pregnancy; give anti-D if Rh-negative (≥ 12 weeks); offer analgesia (NSAIDs, paracervical block for aspiration); offer contraception, including immediate IUD or implant; screen for STI and violence; and provide counselling and follow-up.",
age: "Women of reproductive age", specs: ["obg"],
keywords: ["post-abortion care","abortion care","incomplete abortion","medical abortion","mifepristone misoprostol","manual vacuum aspiration","septic abortion","unsafe abortion","WHO abortion care guideline 2022","cervical priming","post-abortion contraception","retained products"],
related: ["miscarriage-preg","ectopic-preg","sepsis-adult","pph-preg","contraception-adult","rhiso-preg","gestational-trophoblastic","assault-medicolegal","tetanus-adult","recurrent-miscarriage"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">WHO 2022 consolidated abortion care guideline: mifepristone 200 mg → misoprostol 800 µg after 1–2 days; cervical priming before vacuum aspiration;${r(1,2)} post-abortion care (incomplete abortion, haemorrhage, sepsis) is always provided regardless of legal context.</p>
<div class="glance">
<div><h4>Law</h4><p>Know national law.</p></div>
<div><h4>PAC</h4><p>Always provide.</p></div>
<div><h4>Incomplete</h4><p>Misoprostol or MVA.</p></div>
<div><h4>Septic</h4><p>Antibiotics + evacuate.</p></div>
<div><h4>Rh−</h4><p>Anti-D from 12 weeks.</p></div>
<div><h4>After</h4><p>Contraception.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Abortion is legally restricted in Bhutan; women may present after unsafe procedures elsewhere — provide confidential, non-judgemental post-abortion care, misoprostol or MVA for incomplete abortion, and contraception ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Unsafe abortion causes preventable maternal deaths ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mifepristone blocks progesterone; misoprostol (PGE1) causes contraction and cervical ripening.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Legal frameworks vary by country.${r(2)} Anti-D for RhD-negative women having an abortion: WHO 2022${r(3)} and NICE (May 2025)${r(4)} advise none up to 11+6 weeks; give it from 12 weeks. The older British guideline (BSH 2014) gives 250 IU before 12 weeks too.${r(3)} NICE (June 2026) also gives none up to 11+6 weeks for miscarriage and ectopic pregnancy.${r(5)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bleeding, cramps, open os, fever and foul discharge (sepsis), shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Miscarriage, ectopic pregnancy, molar pregnancy, cervical/vaginal injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test, ultrasound, Hb, blood group.</li><li>Cultures and lactate if septic.</li></ul>
` },

{ id: "staging", title: "PAC tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="paccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Incomplete: misoprostol or vacuum aspiration.</li><li>Haemorrhage: resuscitate, uterotonics, evacuate.</li><li>Sepsis: antibiotics, evacuate, look for perforation.</li><li>Contraception, counselling${r(1)}; anti-D from 12 weeks if RhD-negative.${r(3,4)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("misoprostol")}; ${dr("oxytocin")}; ${dr("anti_d")}; ${dr("ibuprofen")}; ${dr("ceftriaxone")}; ${dr("metronidazole")}; ${dr("doxycycline")}; mifepristone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: confidentiality, safeguarding.</li><li>After rape: emergency contraception, PEP, forensic care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, foul discharge, BP 85/50", "Sepsis bundle, evacuation, surgical review"],["Heavy bleeding, open os, 9 weeks", "Misoprostol/MVA, resuscitate"],["Bowel loops in cervix", "Perforation — laparotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, sepsis, perforation, infertility, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 1–2 weeks; contraception continuation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bleeding after abortion", [F.s("ABC, ultrasound, Hb"), F.a, F.d("Septic or unstable?"), F.b([["Yes", F.e("Resuscitate, antibiotics, evacuate")], ["No", F.e("Misoprostol or MVA")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Judgemental care", "Delays presentation", "Confidential PAC"],["Sharp curettage", "More complications", "Vacuum aspiration"],["No contraception", "Repeat pregnancy", "Offer immediately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mifepristone action?", "Progesterone receptor antagonist.")}
${qa("Intern/MO", "Incomplete abortion options?", "Misoprostol or vacuum aspiration.")}
${qa("Specialist", "Septic abortion steps?", "Resuscitate, broad-spectrum antibiotics, evacuate, exclude perforation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Abortion care guideline: executive summary (2022) (via search summary). <a href="https://www.who.int/publications-detail-redirect/9789240045163" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO Abortion care guideline — law and policy (NBK578936) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK578936" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Gemzell-Danielsson K, Cameron S, Bombas T, et al. Rhesus testing and anti-D prophylaxis in RhD-negative women undergoing first-trimester abortion: systematic review and opinion. Int J Gynaecol Obstet 2026;172:759–771. <a href="https://doi.org/10.1002/ijgo.70404" target="_blank" rel="noopener">doi:10.1002/ijgo.70404</a></li>
<li id="ref-4">NICE NG140. Abortion care: anti-D prophylaxis (updated May 2025). <a href="https://www.nice.org.uk/guidance/ng140/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-5">NICE NG126. Anti-D immunoglobulin prophylaxis (updated June 2026). <a href="https://www.nice.org.uk/guidance/ng126/chapter/Anti-D-immunoglobulin-prophylaxis" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Consolidation, medical regimen, cervical priming", "<span class='warn'>Search summary</span>", "WHO 2022"],["Incomplete abortion doses, sepsis care, Bhutan law", "<span class='warn'>Recalled</span>", "Marked — verify national law"],["Anti-D threshold", "<span class='pass'>Read</span>", "2026 review; NICE NG140 and NG126"],["Calculator", "<span class='pass'>Tested</span>", "paccalc"]], "qc")}
` }
]
});
