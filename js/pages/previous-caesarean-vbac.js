/* Birth after previous caesarean (VBAC and repeat caesarean) — NEW (batch N-202, 22 Dec 2026). Related: labour-preg, induction-prolonged-pregnancy, placenta-accreta-spectrum, aph-preg, intrapartum-emergencies, pph-preg, breech-malpresentation, multiple-pregnancy, obesity-pregnancy, puerperal-preg. Sources (search summaries): RCOG Green-top Guideline No. 45 Birth after previous caesarean birth (2015; Padua copy; NHS Wales Wisdom link; Scribd copies): planned VBAC ~1 in 200 (0.5%) uterine rupture; contraindicated with previous rupture or classical scar, and other contraindications to vaginal birth (placenta praevia); induction/augmentation 2–3-fold rupture and ~1.5-fold caesarean risk vs spontaneous; success 72–76% (2007) / 72–75% (NHS GGC VBAC guideline 415, spontaneous labour no prior vaginal birth); 85–90% with prior vaginal birth. HSE Ireland: vaginal prostaglandins only by senior obstetrician decision. Royal Devon VBAC guideline; Southern Trust 2024; PMC5177557. ERCS at 39 weeks, two previous CS, interval, rupture signs (CTG most common), continuous monitoring, accreta risk rising with each CS, counselling recalled, marked. Calculator: vbaccalc. */
registerPage({
id: "previous-caesarean-vbac",
title: "Birth after previous caesarean (VBAC and repeat caesarean)",
subtitle: "Women with one previous lower-segment caesarean can choose planned vaginal birth after caesarean (VBAC) or an elective repeat caesarean (ERCS) at 39 weeks. RCOG Green-top 45 puts planned VBAC success at about 72–75%, and 85–90% with a previous vaginal birth. The main risk is uterine rupture, about 1 in 200 (0.5%), raised 2–3-fold by induction or augmentation, highest with prostaglandins. Contraindications are previous uterine rupture, a classical or high vertical scar, and the usual contraindications to vaginal birth (placenta praevia). Two or more previous caesareans, short inter-delivery interval (< 12–18 months), suspected macrosomia, obesity, age ≥ 40 and post-dates make success less likely and risk higher. Labour in a unit with continuous CTG, immediate caesarean and blood. Watch for rupture signs: abnormal CTG (most common), scar pain, vaginal bleeding, haematuria, loss of station, maternal collapse. Each repeat caesarean increases placenta accreta and praevia risk, so assess placental site in every scarred uterus.",
age: "Pregnant women with prior caesarean", specs: ["obg"],
keywords: ["vaginal birth after caesarean","VBAC","trial of labour after caesarean","TOLAC","uterine rupture","elective repeat caesarean","previous caesarean scar","scar dehiscence","induction after caesarean","classical caesarean scar","VBAC success rate","placenta accreta after caesarean"],
related: ["labour-preg","induction-prolonged-pregnancy","placenta-accreta-spectrum","aph-preg","intrapartum-emergencies","pph-preg","breech-malpresentation","multiple-pregnancy","obesity-pregnancy","puerperal-preg"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Uterine rupture ~0.5% with planned VBAC;${r(1)} induction/augmentation raises rupture 2–3-fold;${r(1)} success ~72–75%, higher (85–90%) with previous vaginal birth.${r(1,2)}</p>
<div class="glance">
<div><h4>Success</h4><p>~75%.</p></div>
<div><h4>Rupture</h4><p>~0.5%.</p></div>
<div><h4>No VBAC</h4><p>Classical scar.</p></div>
<div><h4>Labour</h4><p>CTG, theatre.</p></div>
<div><h4>Induction</h4><p>↑ rupture.</p></div>
<div><h4>Placenta</h4><p>Accreta?</p></div>
</div>
${box("bt", "Bhutan note", `<p>VBAC should be planned only in hospitals with 24-hour caesarean capability and blood; women in remote areas should move near a referral hospital (maternity waiting homes) before term ${LB.loc()}. Record the type of previous incision on the mother's card ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rising caesarean rates make scarred-uterus care common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Scar weakness; rupture risk rises with uterine distension, contractions, induction agents and short intervals.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prostaglandin use; VBAC after two caesareans.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Rupture: CTG abnormalities, scar pain, bleeding, haematuria, cessation of contractions, loss of presenting part, shock.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Abruption, normal labour pain, other causes of fetal distress.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Review previous operative notes (incision type, indication, complications).</li><li>Placental localisation scan; FBC, group and save.</li></ul>
` },

{ id: "staging", title: "VBAC tool", html: `
<p>Tick factors: the tool estimates suitability and risks.</p>
<div class="calc" data-calc="vbaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antenatal counselling (success, rupture, ERCS risks) and documented plan by 36 weeks.</li><li>VBAC: spontaneous labour preferred; continuous CTG; IV access, Hb; senior review if slow progress.${r(1)}</li><li>Induction: mechanical (balloon/ARM) preferred; prostaglandins only after senior decision.${r(3)}</li><li>ERCS at 39 weeks (steroids not routinely needed).</li><li>Suspected rupture: immediate laparotomy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("oxytocin")} (cautious); ${dr("misoprostol")} (avoid for induction with scar); ${dr("tranexamic_acid")}; ${dr("cefazolin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Two previous caesareans: VBAC possible after counselling in experienced units.</li><li>Previous preterm classical CS: ERCS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["VBAC labour, sudden fetal bradycardia, scar pain", "Rupture — category 1 CS"],["41 weeks, unfavourable cervix, wants VBAC", "Balloon IOL vs ERCS"],["Unknown scar type, rural birth", "Treat as unknown; deliver in hospital"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Uterine rupture, hysterectomy, fetal hypoxia/death; ERCS: surgical complications, accreta in future.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief; family planning; interval ≥ 18 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("One previous caesarean", [F.s("Notes, placenta site, counselling"), F.a, F.d("VBAC suitable?"), F.b([["Yes, chosen", F.e("Hospital labour, CTG")], ["No/declined", F.e("ERCS at 39 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Misoprostol IOL", "Rupture", "Avoid"],["Missing classical scar", "Rupture", "Check notes"],["Ignoring CTG change", "Delayed rupture diagnosis", "Continuous CTG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Uterine rupture risk with VBAC?", "~0.5% (1 in 200).")}
${qa("Intern/MO", "Earliest sign of rupture?", "Abnormal CTG.")}
${qa("Specialist", "Absolute contraindication?", "Previous rupture or classical scar.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCOG Green-top 45. Birth after previous caesarean (via search summary). <a href="https://wisdom.nhs.wales/a-z-guidelines/a-z-guideline-general-links/rcog-links/birth-after-previous-caesarean-birth-green-top-guideline-no-45-rcog/" target="_blank" rel="noopener">NHS Wales</a></li>
<li id="ref-2">NHS GGC. VBAC guideline (via search summary). <a href="https://www.rightdecisions.scot.nhs.uk/ggc-clinical-guidelines/maternity/antenatal-general/vaginal-birth-after-caesarean-birth-vbac-415/" target="_blank" rel="noopener">NHS GGC</a></li>
<li id="ref-3">HSE Ireland. Delivery after previous caesarean section (via search summary). <a href="https://www.hse.ie/eng/services/publications/clinical-strategy-and-programmes/delivery-after-previous-caesarean-section.pdf" target="_blank" rel="noopener">HSE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Rupture 0.5%, contraindications, IOL risk, success rates", "<span class='warn'>Search summary</span>", "RCOG/GGC/HSE"],["ERCS timing, accreta, interval", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vbaccalc"]], "qc")}
` }
]
});
