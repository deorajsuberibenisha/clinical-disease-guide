/* Adolescent pregnancy — NEW (batch N-278, 22 Dec 2026). Related: adolescent-health, antenatal-care, anaemia-preg, preeclampsia-preg, postpartum-contraception, contraception-adult, child-abuse, intimate-partner-violence, abortion-care, depression-adult. Sources: no search run for this topic this batch — content recalled from WHO fact sheet Adolescent pregnancy (2024), WHO guidelines on preventing early pregnancy and poor reproductive outcomes among adolescents (2011) and WHO recommendations on adolescent sexual and reproductive health (2023), ACOG Committee Opinion 735 (LARC for adolescents), UNFPA State of World Population reports, marked. Calculator: adolpregcalc. */
registerPage({
id: "adolescent-pregnancy",
title: "Adolescent pregnancy",
subtitle: "Pregnancy in girls aged 10–19 years. Globally about 21 million pregnancies a year in girls aged 15–19 in low- and middle-income countries. Complications of pregnancy and childbirth are a leading cause of death in this age group. Drivers: child marriage, poverty, low education, lack of comprehensive sexuality education and contraceptive access, sexual abuse or coercion, gender norms, substance use. Risks: Maternal: anaemia, pre-eclampsia and eclampsia, puerperal infection, obstructed labour (immature pelvis) and fistula, unsafe abortion, late booking, depression, intimate partner violence; Fetal and neonatal: low birthweight, preterm birth, neonatal death, stillbirth; competition for nutrients if the mother is still growing; Social: school dropout, poverty cycle, stigma; Care (WHO 2011/2023 guidance, recalled): Adolescent-friendly, confidential, non-judgemental services; assess consent and capacity; safeguarding, since sexual abuse or exploitation must be considered for younger adolescents (legal age of consent; mandatory reporting where required); Early booking and full antenatal care: nutrition (iron–folic acid, calcium, protein–energy), anaemia screening, HIV, syphilis and hepatitis B testing, STI screening, BP monitoring, tetanus vaccination; Psychosocial: screen for depression, substance use, intimate partner violence; involve a trusted adult or family if the girl wishes; social work and school support (continued education); Birth planning: facility birth with skilled attendant; recognise and manage prolonged or obstructed labour early; Postpartum: contraception counselling, with long-acting reversible contraception (implants, IUDs) recommended as first-line to prevent rapid repeat pregnancy; breastfeeding support; immunisation and child health; Options counselling where lawful, including safe abortion care; Prevention: comprehensive sexuality education, contraceptive access for adolescents, ending child marriage, keeping girls in school, addressing sexual violence.",
age: "Adolescents (10–19 years)", specs: ["obg","paeds","ph"],
keywords: ["adolescent pregnancy","teenage pregnancy","pregnancy in girls 15-19","child marriage pregnancy","obstructed labour adolescent obstetric fistula","adolescent friendly health services","rapid repeat pregnancy LARC","teenage pregnancy anaemia pre-eclampsia","safeguarding sexual abuse pregnancy","comprehensive sexuality education","low birthweight teenage mothers","confidentiality consent adolescents"],
related: ["adolescent-health","antenatal-care","anaemia-preg","preeclampsia-preg","postpartum-contraception","contraception-adult","child-abuse","intimate-partner-violence","abortion-care","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pregnancy in girls aged 10–19 carries higher risks of anaemia, pre-eclampsia, obstructed labour, infection, preterm birth and low birthweight; provide confidential adolescent-friendly care with early booking, nutrition and anaemia treatment, infection screening, psychosocial and safeguarding assessment (consider abuse), facility birth, and LARC postpartum to prevent rapid repeat pregnancy; keep her in school.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>10–19.</p></div>
<div><h4>Risks</h4><p>Anaemia, PET, LBW.</p></div>
<div><h4>Safeguard</h4><p>Consider abuse.</p></div>
<div><h4>Care</h4><p>Friendly, confidential.</p></div>
<div><h4>Birth</h4><p>Facility.</p></div>
<div><h4>After</h4><p>LARC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Adolescent births in Bhutan are concentrated in rural areas and among out-of-school girls; youth-friendly health services, school health programmes and NCWC child protection services support care — remember the legal age of consent and report suspected abuse ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Global public health priority ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Biological immaturity, nutritional competition, social determinants.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Independent biological vs social risk effects.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Late booking, concealment, anaemia, BP problems.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>N/A.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Hb, HIV/syphilis/HBV, STI screen, BP/urine, scans.</li></ul>
` },

{ id: "staging", title: "Adolescent pregnancy checklist", html: `
<p>Tick factors: the tool lists risks and care actions.</p>
<div class="calc" data-calc="adolpregcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Friendly ANC, safeguarding, birth planning, LARC.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Iron–folic acid; calcium; ${dr("aspirin")} if pre-eclampsia risk; contraception (implant/IUD).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Under 15: highest risks; mandatory safeguarding.</li><li>Married adolescents: IPV screening, autonomy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["14-year-old at 26 weeks, first visit", "Safeguarding, full ANC, social support"],["16-year-old wants to continue school", "School liaison, childcare planning"],["Postpartum 17-year-old", "Offer implant before discharge"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Maternal and neonatal morbidity, mortality, fistula, school dropout.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Postnatal, contraception, mental health, education.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pregnant adolescent", [F.s("Confidential assessment + safeguarding"), F.a, F.d("Concerns of abuse?"), F.b([["Yes", F.e("Child protection referral + ANC")], ["No", F.e("Adolescent-friendly ANC, LARC plan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Judgemental attitude", "Disengagement", "Friendly services"],["Missing abuse", "Ongoing harm", "Safeguarding"],["No postpartum contraception", "Rapid repeat", "LARC"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Age range?", "10–19 years.")}
${qa("Intern/MO", "First-line postpartum contraception?", "LARC (implant/IUD).")}
${qa("Specialist", "Obstetric complication from immature pelvis?", "Obstructed labour/fistula.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO. Adolescent pregnancy fact sheet (recalled, not searched). <a href="https://www.who.int/news-room/fact-sheets/detail/adolescent-pregnancy" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO. Recommendations on adolescent sexual and reproductive health and rights (2018/2023) (recalled). <a href="https://www.who.int/publications/i/item/9789241514606" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">ACOG Committee Opinion 735: Adolescents and LARC (2018) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/29683909/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risks, care, prevention", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "adolpregcalc"]], "qc")}
` }
]
});
