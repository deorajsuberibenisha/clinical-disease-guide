/* Septic abortion — NEW (batch N-460, 22 Dec 2026). Related: abortion-care, miscarriage-preg, sepsis-adult, aki-pregnancy, gas-gangrene, puerperal-preg, maternal-collapse, tetanus-adult, uveitis, zollinger-ellison-syndrome. Sources (search summary): MSD and Merck Manuals professional chapters on septic abortion (gynaecological emergency; immediate intravenous broad-spectrum antibiotics, given in advance of uterine evacuation in one version; differing advice on evacuating once stable versus promptly after antibiotics; clindamycin 900 mg 8-hourly with gentamicin 5 mg/kg daily with or without ampicillin 2 g 4-hourly, or ampicillin with gentamicin and metronidazole 500 mg 8-hourly; polymicrobial infection requiring Gram-positive, Gram-negative and anaerobic cover; Clostridium perfringens among typical causes with thrombocytopenia, ecchymoses and intravascular haemolysis; multisystem organ failure including acute respiratory distress syndrome, disseminated intravascular coagulopathy, acute renal failure and septic cardiomyopathy). No World Health Organization guidance or mortality figures were returned. Late presentation after undisclosed unsafe procedures and the habit of testing every woman, the tender open cervix and search for instrumentation injury, the argument for evacuating the source rather than waiting for stability, the clostridial picture and early hysterectomy, tetanus prophylaxis and anti-D, and contraception and referral before discharge recalled, marked. Calculator: sepabcalc. */
registerPage({
id: "septic-abortion",
title: "Septic abortion",
subtitle: "Specialty reference (via search summary): septic abortion is treated as a gynaecological emergency; antibiotics come first, with one text advising to begin intravenous broad-spectrum antibiotic therapy immediately and another that antibiotics should be administered promptly, intravenously, and in advance of uterine evacuation; the timing of evacuation differs between sources, one stating that uterine evacuation should be performed once the patient is stable and another advising broad-spectrum antibiotics followed by prompt uterine evacuation; a typical empiric regimen is clindamycin 900 mg intravenously every 8 hours with gentamicin 5 mg/kg intravenously once daily, with or without ampicillin 2 g intravenously every 4 hours, an alternative being ampicillin, gentamicin and metronidazole 500 mg intravenously every 8 hours; coverage should account for multiple organisms since infections are polymicrobial, and should cover Gram-positive, Gram-negative and anaerobic bacteria, Clostridium perfringens being named among the typical causes; clostridial sepsis has its own signs, since sepsis due to that organism may result in thrombocytopenia, ecchymoses and findings of intravascular haemolysis; severe cases may develop multisystem organ failure including acute respiratory distress syndrome, disseminated intravascular coagulopathy, acute renal failure and septic cardiomyopathy; no World Health Organization guidance or maternal mortality figures were returned. Recalled: the reason this condition remains a leading cause of maternal death where abortion is restricted or unsafe is that women present late, often having had an unsafe procedure they are unwilling to disclose, so the history is incomplete and the diagnosis delayed — which makes a high index of suspicion in any woman of reproductive age with fever, lower abdominal pain and vaginal bleeding the single most useful clinical habit, with a pregnancy test in every such woman regardless of what she says; the clinical sign that separates this from ordinary pelvic infection is the TENDER, BOGGY, OPEN CERVIX with offensive discharge and products visible or palpable, and the examination should deliberately look for signs of instrumentation or perforation, since bowel injury from an unsafe procedure turns this into a surgical emergency; the crucial point about sequencing is that waiting for stability before evacuating is often wrong, because the infected uterine contents are the SOURCE and the patient will not become stable while they remain, so antibiotics and resuscitation should be given alongside urgent evacuation rather than before it in the deteriorating patient; the clostridial picture deserves separate emphasis because it kills fast and is distinctive — a woman who looks disproportionately unwell with haemolysis, a falling platelet count, a bronze discolouration of the skin and gas on imaging needs hysterectomy considered early rather than conservative management, and the classic laboratory clue is a haemoglobin falling with the plasma visibly pink; the management must also include tetanus prophylaxis, which is routinely forgotten, and anti-D where the woman is rhesus negative; and the aftercare that prevents the next one is contraception provided before discharge and, where the law allows, referral for safe abortion services.",
age: "Women of reproductive age", specs: ["obg","id","emerg"],
keywords: ["septic abortion","fever bleeding and pain in early pregnancy","tender open cervix","evacuate the source do not wait","clostridial sepsis with haemolysis","tetanus prophylaxis and anti-D","unsafe abortion","contraception before discharge"],
related: ["abortion-care","miscarriage-preg","sepsis-adult","aki-pregnancy","gas-gangrene","puerperal-preg","maternal-collapse","tetanus-adult","uveitis","zollinger-ellison-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test for pregnancy in every woman of reproductive age with fever, lower abdominal pain and bleeding, whatever she tells you — presentation is late and the procedure often undisclosed. The infected uterine contents are the SOURCE: in a deteriorating woman, resuscitate, give antibiotics AND evacuate, rather than waiting for stability that will not come. Do not forget tetanus prophylaxis and anti-D.${r(1,2)}</p>
<div class="glance">
<div><h4>Test</h4><p>Everyone.</p></div>
<div><h4>Cervix</h4><p>Open, tender.</p></div>
<div><h4>Source</h4><p>Evacuate it.</p></div>
<div><h4>Fear</h4><p>Clostridium.</p></div>
<div><h4>Give</h4><p>Tetanus, anti-D.</p></div>
<div><h4>Before home</h4><p>Contraception.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, do a pregnancy test on every woman of reproductive age with fever, pain and bleeding, and examine for a tender open cervix, offensive discharge and any sign of instrumentation or perforation. Give ${dr("ampicillin")}, ${dr("gentamicin")} and ${dr("metronidazole")} immediately, evacuate the uterus urgently rather than waiting for stability, and give ${dr("td_vaccine")} and anti-D where indicated. Provide contraception before discharge ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Intrauterine infection complicating abortion; a gynaecological emergency ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Polymicrobial ascending infection of retained products, with Gram-positive, Gram-negative and anaerobic organisms including Clostridium perfringens; the retained contents sustain the sepsis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sources differ on whether to evacuate once stable or promptly after antibiotics.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Fever, lower abdominal pain, offensive vaginal discharge and bleeding after abortion, often with late presentation.</li><li>A TENDER, BOGGY, OPEN CERVIX with products visible or palpable; signs of instrumentation or perforation.</li><li>Clostridial sepsis: disproportionate illness, intravascular haemolysis, thrombocytopenia, ecchymoses, bronze skin, gas on imaging.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pelvic inflammatory disease", "No pregnancy, no retained products"],["Ectopic pregnancy", "Adnexal mass, haemodynamic instability, ultrasound"],["Appendicitis", "Migratory pain, typical imaging"],["Urinary sepsis", "Urine findings; no cervical excitation or discharge"],["Bowel injury from instrumentation", "Peritonism, free air — surgical emergency"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pregnancy test in every woman of reproductive age; full blood count, clotting, renal and liver function, lactate, blood and high vaginal cultures.</li><li>Pelvic ultrasound for retained products; imaging for gas or perforation where instrumentation is suspected.</li><li>Look specifically for haemolysis and thrombocytopenia suggesting clostridial sepsis.</li></ul>
` },

{ id: "staging", title: "Septic abortion tool", html: `
<p>Enter vital signs, haemoglobin and platelets and note the findings: the tool grades severity and sets the sequence.</p>
<div class="calc" data-calc="sepabcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Immediate intravenous broad-spectrum antibiotics covering Gram-positive, Gram-negative and anaerobic organisms: ${dr("ampicillin")} with ${dr("gentamicin")} and ${dr("metronidazole")}, or clindamycin with gentamicin.${r(1,2)}</li><li>URGENT uterine evacuation as the source control, alongside resuscitation in the deteriorating woman rather than after it.</li><li>${dr("td_vaccine")} for tetanus prophylaxis and anti-D where rhesus negative — both routinely forgotten.</li><li>Consider early hysterectomy in clostridial sepsis or uterine necrosis; laparotomy for suspected bowel injury.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("oxytocin")} or ${dr("misoprostol")} as adjuncts to evacuation; organ support as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women after unsafe procedures: assume instrumentation injury until excluded.</li><li>Rhesus-negative women: anti-D is required.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Not improving on antibiotics", "The source has not been removed — evacuate"],["Haemolysis with falling platelets", "Clostridial sepsis: consider hysterectomy early"],["Peritonism and free air", "Bowel injury: laparotomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Septic shock, acute respiratory distress syndrome, disseminated intravascular coagulation, acute kidney injury, septic cardiomyopathy, uterine loss, infertility, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Contraception provided before discharge; counselling and, where the law allows, referral for safe abortion services; review of fertility and Asherman risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fever, pain and bleeding in a woman of reproductive age", [F.s("Pregnancy test, full blood count and clotting, cultures, lactate; examine the cervix; ultrasound for retained products"), F.a, F.d("Retained products with sepsis?"), F.b([["Yes", F.e("Antibiotics and resuscitation WITH urgent evacuation; tetanus and anti-D; hysterectomy if clostridial")], ["No", F.e("Consider pelvic inflammatory disease, ectopic pregnancy or another source")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for stability to evacuate", "The source sustains the sepsis", "Evacuate alongside resuscitation"],["Believing a denied pregnancy", "Diagnosis delayed", "Test everyone"],["Forgetting tetanus and anti-D", "Preventable harm", "Build both into the order set"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which test is mandatory in every such woman?", "A pregnancy test.")}
${qa("Intern/MO", "What is the source control?", "Urgent uterine evacuation.")}
${qa("Specialist", "Which picture prompts early hysterectomy?", "Clostridial sepsis with haemolysis and thrombocytopenia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Septic abortion (via search summary). <a href="https://www.msdmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/septic-abortion" target="_blank" rel="noopener">MSD Manual</a></li>
<li id="ref-2">Septic abortion (via search summary). <a href="https://www.merckmanuals.com/professional/gynecology-and-obstetrics/early-pregnancy-disorders/septic-abortion" target="_blank" rel="noopener">Merck Manual</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Emergency status, antibiotics first and regimens, differing advice on evacuation timing, polymicrobial cover, clostridial signs, organ failure complications", "<span class='warn'>Search summary</span>", "MSD/Merck"],["Late undisclosed presentation and testing everyone, the tender open cervix and instrumentation injury, evacuating the source rather than waiting, early hysterectomy in clostridial sepsis, tetanus and anti-D, contraception before discharge", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sepabcalc"]], "qc")}
` }
]
});
