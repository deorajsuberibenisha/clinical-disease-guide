/* Uterine rupture — NEW (batch N-369, 22 Dec 2026). Related: previous-caesarean-vbac, caesarean-section, labour-preg, intrapartum-emergencies, pph-preg, maternal-collapse, induction-prolonged-pregnancy, placenta-accreta-spectrum, obstetric-fistula, amniotic-fluid-embolism. Sources (search summaries): RCOG GTG 45 (VBAC rupture risk ~0.5%; via secondary sources incl. Worcestershire guideline 2022); HQO Ontario VBAC quality statement 9 (fetal bradycardia most consistent sign); NHS GGC Uterine rupture guideline 565 (pain/bleeding unreliable; pathological CTG with scar = suspect; senior call); AAFP 2002 (no reliable predictors); StatPearls NBK559209. Risk factors, signs, surgery, misoprostol caution recalled, marked. Calculator: urcalc. */
registerPage({
id: "uterine-rupture",
title: "Uterine rupture",
subtitle: "Planned VBAC carries about a 1 in 200 (0.5%) risk of rupture (RCOG, via secondary summaries); fetal bradycardia is the most consistent warning sign; repetitive variable decelerations and rising baseline with reduced variability also warn; pain and bleeding are unreliable; a pathological CTG in a woman with a uterine scar should prompt suspicion and senior obstetric/anaesthetic call; mechanical cervical ripening carries less risk than prostaglandins (Glasgow guideline, HQO VBAC standard; via search summary). Recalled: risk factors — previous caesarean (especially classical), myomectomy, induction/augmentation with oxytocin or prostaglandin, obstructed labour, grand multiparity, trauma; signs — scar pain, loss of contractions, recession of presenting part, vaginal bleeding, haematuria, shock; Treatment — immediate laparotomy, delivery, repair or hysterectomy; Misoprostol contraindicated for induction with a scar at term;",
age: "Pregnant women, especially with a uterine scar", specs: ["obg","emerg"],
keywords: ["uterine rupture","ruptured uterus","scar rupture","VBAC rupture","scar dehiscence","fetal bradycardia labour scar","obstructed labour rupture","loss of station","previous caesarean labour","haemoperitoneum pregnancy"],
related: ["previous-caesarean-vbac","caesarean-section","labour-preg","intrapartum-emergencies","pph-preg","maternal-collapse","induction-prolonged-pregnancy","placenta-accreta-spectrum","obstetric-fistula","amniotic-fluid-embolism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Uterine rupture is a tear through the uterine wall, most often at a previous caesarean scar during labour, and it can kill mother and baby within minutes; the commonest first sign is a sudden fetal heart slowing on the CTG, with scar pain, contractions stopping, the presenting part going back up, bleeding or maternal shock — so any woman with a scar in labour needs continuous fetal monitoring, careful oxytocin use, and immediate laparotomy if rupture is suspected.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Previous caesarean.</p></div>
<div><h4>VBAC</h4><p>~0.5%.</p></div>
<div><h4>First sign</h4><p>Fetal bradycardia.</p></div>
<div><h4>Also</h4><p>Station lost, shock.</p></div>
<div><h4>Do</h4><p>Laparotomy now.</p></div>
<div><h4>Prevent</h4><p>Careful oxytocin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, women with a previous caesarean should give birth in a hospital with theatre and blood available; avoid misoprostol induction with a scar, and refer obstructed labour early from BHUs and district hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>In low-income settings unscarred rupture from obstructed labour is common; in high-income settings most are scar ruptures during VBAC (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Scar weakness or excessive stretching (obstruction, oxytocin) leads to full-thickness tear; dehiscence is incomplete with intact serosa.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of oxytocin and induction method in VBAC.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>CTG: prolonged deceleration or bradycardia (commonest).</li><li>Scar pain/tenderness, cessation of contractions, loss of station, fetal parts palpable.</li><li>Vaginal bleeding, haematuria, shoulder-tip pain, tachycardia, shock.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Placental abruption, AFE, cord prolapse, other causes of fetal distress.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diagnosis is clinical — do not delay for imaging.</li><li>FBC, crossmatch 4 units, coagulation.</li></ul>
` },

{ id: "staging", title: "Rupture risk tool", html: `
<p>Enter findings: the tool gives risk and action.</p>
<div class="calc" data-calc="urcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Call senior obstetrician, anaesthetist, theatre; IV access ×2, crossmatch.${r(1,2,3)}</li><li>Immediate laparotomy: deliver baby, repair uterus if possible, hysterectomy if not.</li><li>Treat haemorrhage (massive transfusion).</li><li>Check bladder and ureters.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("oxytocin")} only with caution in scarred uterus; ${dr("tranexamic_acid")}; avoid ${dr("misoprostol")} for term induction with a scar.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Classical or T-shaped incision: planned caesarean, no labour.</li><li>Grand multipara with obstructed labour: rupture without a scar.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["VBAC, sudden bradycardia at 7 cm", "Suspect rupture — category 1 caesarean"],["Obstructed labour, contractions stopped, shock", "Rupture — resuscitate, laparotomy"],["Scar tenderness only, normal CTG", "Senior review, close monitoring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fetal death or hypoxic injury, haemorrhage, hysterectomy, bladder injury, maternal death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>If uterus repaired: elective caesarean in future pregnancies before labour; contraception advice.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Scar + labour", [F.s("Continuous CTG"), F.a, F.d("Bradycardia, station lost or shock?"), F.b([["Yes", F.e("Laparotomy now")], ["No", F.e("Continue VBAC care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for pain or bleeding", "Late diagnosis", "Watch CTG"],["Misoprostol induction with scar", "High rupture risk", "Use balloon"],["High-dose oxytocin in VBAC", "Rupture", "Careful titration"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biggest risk factor?", "Previous caesarean scar.")}
${qa("Intern/MO", "Most consistent sign?", "Fetal bradycardia.")}
${qa("Specialist", "Rupture risk with planned VBAC?", "About 0.5%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NHS GGC — Uterine rupture guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/maternity/common-obstetric-problems-intrapartum-labour-ward/uterine-rupture-565/" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-2">HQO VBAC quality statement 9 (via search summary). <a href="https://hqontario.ca/Evidence-to-Improve-Care/Quality-Standards/View-All-Quality-Standards/Vaginal-Birth-After-Caesarean-VBAC/Quality-Statement-9-Signs-and-Symptoms-of-Uterine-Rupture" target="_blank" rel="noopener">HQO</a></li>
<li id="ref-3">Uterine rupture, AAFP 2002 (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2002/0901/p823.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, warning signs", "<span class='warn'>Search summary</span>", "RCOG (secondary), HQO, GGC"],["Risk factors, surgery", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "urcalc"]], "qc")}
` }
]
});
