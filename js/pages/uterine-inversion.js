/* Acute uterine inversion — NEW (batch N-369, 22 Dec 2026). Related: pph-preg, retained-placenta, labour-preg, intrapartum-emergencies, maternal-collapse, transfusion-adult, caesarean-section, amniotic-fluid-embolism, uterine-rupture, postpartum-anaemia. Sources (search summaries): O&G Magazine (RANZCOG) "Calling a code: uterine inversion" (Johnson 43–88%; stop uterotonics; leave placenta; tocolysis; O'Sullivan; surgery Huntington/Haultain); Emergency Medicine Cases uterine inversion; NYSORA anaesthetic management (nitroglycerin, volatile); PMC3932120 case. Incidence, causes, signs, post-reduction care recalled, marked. Calculator: uicalc. */
registerPage({
id: "uterine-inversion",
title: "Acute uterine inversion",
subtitle: "Johnson manoeuvre (manual replacement) is first line, success 43–88% and better the earlier it is tried; stop uterotonics until the uterus is replaced; leave an attached placenta in place until reduction; tocolysis (low-dose IV nitroglycerin or volatile anaesthetic; magnesium) helps but causes hypotension; hydrostatic (O'Sullivan) reduction with warm saline if manual fails, but not delaying surgery in an unstable woman; Huntington or Haultain surgery if conservative reduction fails (O&G Magazine, Emergency Medicine Cases; via search summary). Recalled: rare (1 in 2,000–20,000 births); cause — cord traction on a fundal placenta before separation, fundal pressure; signs — haemorrhage, shock out of proportion to blood loss (vagal), no fundus palpable, mass at introitus; after reduction give oxytocin and keep hand in place; antibiotics;",
age: "Women in the third stage of labour", specs: ["obg","emerg"],
keywords: ["uterine inversion","inverted uterus","Johnson manoeuvre","O'Sullivan hydrostatic","third stage emergency","cord traction complication","shock after delivery no fundus","Huntington procedure","Haultain"],
related: ["pph-preg","retained-placenta","labour-preg","intrapartum-emergencies","maternal-collapse","transfusion-adult","caesarean-section","amniotic-fluid-embolism","uterine-rupture","postpartum-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">If a woman bleeds heavily or goes into shock right after birth and you cannot feel the uterus in the abdomen — or see a red mass at the vaginal opening — think uterine inversion: call for help, stop oxytocin, resuscitate, and push the uterus back immediately through the vagina (Johnson manoeuvre) with the placenta still attached; give a uterine relaxant if it will not go back, try hydrostatic reduction, and go to theatre if that fails; once replaced, give oxytocin and hold the uterus in place.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>No fundus + shock.</p></div>
<div><h4>Stop</h4><p>Uterotonics.</p></div>
<div><h4>First</h4><p>Johnson manoeuvre.</p></div>
<div><h4>Placenta</h4><p>Leave attached.</p></div>
<div><h4>Next</h4><p>Relaxant, hydrostatic.</p></div>
<div><h4>After</h4><p>Oxytocin, hold.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, teach active management of the third stage with controlled cord traction only with counter-pressure above the pubis and only after the uterus contracts; at BHUs, attempt immediate manual replacement and refer with IV fluids running ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (about 1 in 2,000–20,000 births); mortality falls with immediate replacement (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fundus turns inside out, often with a fundal placenta; traction on pelvic structures causes vagal shock.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of tocolytic (nitroglycerin, terbutaline, magnesium, volatile agent).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Sudden PPH; shock (may exceed visible loss).</li><li>Fundus not palpable or dimpled; mass in vagina or outside introitus.</li><li>Severe lower abdominal pain.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fibroid polyp prolapse, uterine atony, vaginal haematoma, AFE.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; ultrasound if uncertain (incomplete inversion).</li><li>FBC, crossmatch, coagulation.</li></ul>
` },

{ id: "staging", title: "Inversion tool", html: `
<p>Enter findings: the tool gives the stepwise plan.</p>
<div class="calc" data-calc="uicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Call for help; two large IV lines; fluids and blood; stop oxytocin.${r(1,2)}</li><li>Immediate manual replacement: push the part that came out last first, towards the umbilicus.</li><li>If cervical ring tight: GTN (e.g. 50–200 micrograms IV or sublingual spray) or general anaesthesia with volatile agent.</li><li>Hydrostatic: warm saline into the vagina with the introitus sealed.</li><li>Failed: laparotomy (Huntington, Haultain).</li><li>After: oxytocin infusion, bimanual compression, remove placenta, antibiotics.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("gtn")} for relaxation; ${dr("oxytocin")} after reduction; ${dr("tranexamic_acid")}; antibiotics such as ${dr("cefazolin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Home/BHU births: replace immediately before ring tightens.</li><li>Recurrence possible in future births: deliver in hospital.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Red mass at introitus after cord traction", "Johnson manoeuvre now"],["Tight ring, cannot replace", "GTN or GA, then retry; hydrostatic"],["Replaced but bleeding", "Oxytocin, bimanual compression, PPH protocol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, shock, infection, recurrence, hysterectomy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Debrief; hospital birth next time; check Hb.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("PPH + no fundus", [F.s("Help, stop oxytocin, IV fluids"), F.a, F.d("Manual replacement works?"), F.b([["Yes", F.e("Oxytocin, hold, remove placenta")], ["No", F.e("Relaxant → hydrostatic → surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Removing placenta first", "More bleeding", "Replace first"],["Continuing oxytocin", "Ring tightens", "Stop until replaced"],["Delay while resuscitating", "Harder replacement", "Replace immediately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main cause?", "Cord traction before placental separation.")}
${qa("Intern/MO", "First manoeuvre?", "Johnson manual replacement.")}
${qa("Specialist", "Hydrostatic method name?", "O'Sullivan.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Uterine inversion, O&amp;G Magazine (via search summary). <a href="https://www.ogmagazine.org.au/19/2-19/uterine-inversion/" target="_blank" rel="noopener">O&amp;G Magazine</a></li>
<li id="ref-2">Uterine inversion, Emergency Medicine Cases (via search summary). <a href="https://emergencymedicinecases.com/uterine-inversion/" target="_blank" rel="noopener">EM Cases</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Reduction steps, tocolysis", "<span class='warn'>Search summary</span>", "O&amp;G Magazine, EM Cases"],["GTN dose, incidence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "uicalc"]], "qc")}
` }
]
});
