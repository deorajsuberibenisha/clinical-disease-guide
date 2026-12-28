/* Bhutan guidelines: National Caesarean Section Guideline. Our own summary; pages are the printed page numbers (PDF page = printed + 7) */
(function () {
const topics = [
{ id: "urgency", pg: "2–3", pdf: 9, t: "How fast? Four categories",
  one: ["Say the **category** aloud when you decide. Category 1: baby out within **30 minutes**. Category 2: **60 minutes**. Category 3: **4 to 6 hours**. Category 4: planned, not before **39 weeks**."],
  b: [
    ["tb", "Categories", ["Category", "Meaning", "Decision to birth"], [
      ["1", "Life of mother or baby in danger now: ruptured uterus, large abruption, cord prolapse, baby short of oxygen, slow fetal heart that does not recover", "Within 30 minutes"],
      ["2", "Mother or baby in trouble, but not dying now", "Within 60 minutes"],
      ["3", "Both well, but birth is needed soon", "Within 4 to 6 hours"],
      ["4", "Planned for a time that suits woman and team", "Planned"]]],
    ["red", "Remember", ["Planned operation before 39 weeks: more breathing trouble in the baby. Not as a routine", "Speed can also harm. Look at mother **and** baby before you rush"]]],
  cmp: [
    ["Category 2", "Within 60 minutes", "NICE (England): as soon as possible, most within **75 minutes**", "Aim for the Bhutan 60 minutes. Write the times", "diff", ["nice192"]],
    ["Category 1", "Within 30 minutes", "NICE: as soon as possible, most within 30 minutes", "Practise it with the whole team", "same", ["nice192"]]],
  rel: [["caesarean-section", "Caesarean section"], ["intrapartum-emergencies", "Emergencies in labour"]] },

{ id: "why-mother", pg: "3–4, 13", pdf: 10, t: "Reasons in the mother",
  one: ["Most women with **one** earlier low cross cut can try a normal birth. Most women with heart disease should **also** give birth normally."],
  b: [
    ["s", "Womb, pelvis and birth canal", ["Pelvis too narrow or deformed; head too big for the pelvis", "Placenta praevia or accreta", "Abruption, if birth is not close and mother or baby is in trouble", "Instrumental birth failed now, or was difficult before", "Earlier classical (upright) cut in the uterus; fibroid removed through the full wall", "Earlier repair of pelvis, anus or rectum", "Invasive cancer of the cervix; a mass that blocks the way"]],
    ["s", "Infection", ["**HIV:** more than 50 copies/mL at 36 weeks, or load not known. Bhutan’s HIV guideline 2024 plans it at **38 completed weeks**. If labour has begun or the waters have broken, a normal birth is allowed", "**Genital herpes:** active sores, or the warning tingling before them"]],
    ["s", "After one earlier caesarean", ["A trial of labour is possible for most with one low cross cut", "Woman in active labour, over 5 cm: offer it after talking with her"]],
    ["s", "Heart disease (Annexure I): only these", ["Very weak left ventricle (ejection fraction under 30%) and birth is needed fast with an unready cervix", "Severe heart failure, unstable in spite of treatment: urgent", "Severe aortic stenosis; severe mitral stenosis with symptoms (NYHA III or IV) in spite of full treatment", "Aortic dissection or aneurysm (Marfan, bicuspid valve)", "Severe pulmonary hypertension", "Heart attack close to labour, or unstable", "**On warfarin:** the baby can bleed in the brain at a normal birth"]],
    ["s", "Dying mother", ["Caesarean during resuscitation (perimortem)"]]],
  cmp: [
    ["Two earlier caesareans", "Speaks only of one", "ACOG 2017: a trial of labour is reasonable for **some** women with two low cross cuts", "In Bhutan: repeat caesarean, or a specialist decides", "adds", ["acogvbac"]],
    ["Risk that the scar opens in labour", "1 in 98 (consent form)", "ACOG 2017: about **0.5 to 0.9%** after one low cross cut", "About 1 in 100 to 1 in 200. Use words she understands", "same", ["acogvbac"]],
    ["HIV", "Over 50 copies/mL", "United States: planned caesarean over **1000** copies. Britain: consider from 50, advise from **400**", "Bhutan is the most careful. Follow it", "diff", ["nihhiv"]]],
  flag: ["Page 4 sends you to “Annexure II” for heart disease. It is Annexure I (page 13)."],
  rel: [["previous-caesarean-vbac", "Birth after caesarean"], ["placenta-accreta-spectrum", "Placenta accreta"]] },

{ id: "why-baby", pg: "4–5", pdf: 11, t: "Reasons in the baby",
  one: ["Bad heart trace with birth not near, wrong position, very big baby, some twins, cord prolapse."],
  b: [
    ["tb", "Reasons", ["Reason", "Detail"], [
      ["Heart trace", "Category III CTG and birth is not near"],
      ["Cord blood flow", "Abnormal Doppler study"],
      ["Position", "Lying across. Breech, unless she is already in active labour"],
      ["Very big baby", "Estimated over **4500 g**; over **4000 g** if the mother has diabetes"],
      ["Twins or more", "Twins in active labour in a good position may be born normally"],
      ["Cord prolapse", "Category 1"],
      ["Malformation", "If it makes a normal birth unsafe"]]]],
  cmp: [["Big baby: the limit", "4500 g; 4000 g with diabetes", "ACOG: may be considered from **5000 g**; **4500 g** with diabetes. Weight by scan is often wrong", "Use the Bhutan limits, and tell the woman that the weight is a guess", "diff", ["acogmac"]]],
  flag: ["“Abnormal Doppler” is not defined. Lost or reversed end-diastolic flow is the serious sign; ask a specialist."],
  rel: [["breech-malpresentation", "Breech and other positions"]] },

{ id: "before", pg: "5–6, 16–17", pdf: 12, t: "Before the operation",
  one: ["Consent, blood ready, empty stomach, **cefazolin within the hour before the cut**, clean skin and vagina, catheter, tilt to the left, checklist."],
  b: [
    ["do", "The day before (planned)", ["Admit.", "Blood count, group and cross-match; **2 units** of red cells ready.", "Anaesthetist’s check done and advice followed.", "Bath or shower.", "Explain the operation and early newborn care (EENC). Written consent."]],
    ["do", "The same day", ["Name band. Gown, no jewellery.", "Tell the newborn team if the baby is early or in danger.", "No solid food for **6 hours**, clear fluid until **2 hours** before.", "Ranitidine 150 mg (now replaced by famotidine) and 2 antacid tablets, 2 hours before.", "1000 mL crystalloid by drip, unless she must not have it.", "**Antibiotic within 1 hour before the cut.**", "In labour or waters broken: clean the vagina with 10% povidone-iodine.", "Catheter before the spinal.", "Skin: chlorhexidine in alcohol, wait at least **2 minutes** until dry.", "Lie her on the left, or tilt up to **15 degrees**.", "Checklist and time out."]],
    ["dose", "Antibiotic, once", [
      ["Cefazolin into the vein", [["Usual", "2 g"], ["BMI over 35", "3 g"]]],
      ["Azithromycin by mouth, added", [["Waters broken", "1 g"]]]]],
    ["s", "Already on a broad antibiotic such as ampicillin", ["Go on with the same one"]],
    ["tb", "WHO checklist (Annexure III)", ["Moment", "Say aloud"], [
      ["Before anaesthesia", "Who, where, what, consent. Machine, medicines and oximeter checked. Allergy? Difficult airway? Over 500 mL blood loss expected: two lines"],
      ["Before the cut", "Names and roles. Patient, operation, place. Antibiotic in the last 60 minutes? Critical steps, time, blood loss. Sterile? Pictures?"],
      ["Before she leaves", "Operation done. Counts right. Samples labelled. Equipment problems. Worries for recovery"]]]],
  cmp: [
    ["Antibiotic", "Cefazolin 2 g (3 g if BMI over 35) before the cut", "WHO 2021: **one dose** of a first-generation cephalosporin or a penicillin, 30 to 60 minutes before. No third-generation. No co-amoxiclav before the cord is clamped if the baby is preterm", "Not ceftriaxone. One dose is enough unless the operation is long or bloody", "same", ["whocsabx"]],
    ["Vagina", "If in labour or waters broken", "WHO 2021: **every** caesarean, with watery povidone-iodine or chlorhexidine, never alcohol", "Do it for all. 30 seconds to 1 minute is enough", "adds", ["whocsvag"]],
    ["Skin", "4% chlorhexidine in alcohol, 2 minutes", "WHO 2021: chlorhexidine in alcohol; trials mostly used **2%** in 70% alcohol", "Read the bottle. Let it dry: alcohol **burns** with diathermy. Most 4% products are soap, not for this", "adds", ["whocsskin"]],
    ["Drip fluid", "1000 mL before theatre", "ERAS 2025: balanced fluid, and **prevent** low pressure after the spinal", "Do not delay a category 1 for the litre. Less in pre-eclampsia and heart disease", "adds", ["eras25"]]],
  flag: ["**Ranitidine is no longer on Bhutan’s medicines list** (2025) because of an impurity, NDMA. **Famotidine** 20 mg tablets replace it.",
    "No choice is given for penicillin or cephalosporin allergy. Ask the specialist: clindamycin with gentamicin is the usual one."],
  rel: [["spinal-anaesthesia", "Spinal anaesthesia"]] },

{ id: "during", pg: "6–8", pdf: 13, t: "During the operation",
  one: ["Keep her **warm**. Joel-Cohen opening, fingers more than knife, low cross cut, wait for the placenta, close the uterus inside the abdomen."],
  b: [
    ["s", "Warmth", ["Theatre 24 to 28 °C, warm fluids and blood, warming device; aim for 37 °C"]],
    ["do", "Step by step", ["**Skin:** straight Joel-Cohen cut, long enough.", "**Layers:** small cut in the middle, then open with the fingers.", "**Bladder flap:** not needed as a routine; may be if the head is deep or after an earlier caesarean.", "**Uterus:** cross cut in the low part, at or up to 1 cm below the bladder fold, about 10 cm. Widen with the fingers: less blood.", "Long labour and deep head: do **not** cut too low, or you enter cervix or vagina.", "Need more room: J or upside-down T. Upright cut for dense bladder scars or a diseased lower part.", "**Baby:** hand, or forceps or vacuum if hard. Late cord clamping, early newborn care.", "**Placenta:** wait until it comes by itself.", "**Uterus closed** in the abdomen, not lifted out: whole wall, one running slowly absorbed stitch.", "Check for bleeding.", "**Peritoneum:** leave open, both layers.", "**Fascia:** running slowly absorbed stitch, 1 cm from the edge, 1 cm apart, not tight.", "**Fat:** stitch if deeper than 2 cm.", "**Skin:** stitch under the skin. Dry dressing for 24 hours."]],
    ["red", "Leave out", ["New gloves after the placenta", "Wiping out the uterus", "Opening the cervix from above", "Washing out the abdomen or the wound", "Stitching the rectus muscles together"]]],
  cmp: [
    ["Medicine to contract the uterus", "**Not written**", "WHO: every woman, at every birth: oxytocin **10 IU** IM or IV, or heat-stable carbetocin 100 micrograms", "Never leave it out. Give it slowly after the baby is born: a fast push drops the pressure", "adds", ["whopph25"]],
    ["Lifting the uterus out", "Avoid", "Trials: little difference in bleeding; more nausea when lifted out, bowel wakes later", "Close it inside. Lift only if you cannot see", "same", ["exter22"]]],
  flag: ["The guideline does not name oxytocin or tranexamic acid in the operation steps. Use the national PPH guideline."],
  rel: [["pph-preg", "Bleeding after birth"], ["placenta-accreta-spectrum", "Placenta accreta"]] },

{ id: "after", pg: "8–9, 11", pdf: 15, t: "After the operation",
  one: ["Watch closely for 8 hours. **Drink and eat from 3 hours, catheter out at 6 hours, then walk.** Paracetamol and ibuprofen."],
  b: [
    ["tb", "Pulse, pressure, breathing, bleeding, firm uterus", ["Time", "How often"], [["Recovery room", "One person stays with her until she is stable; after general anaesthesia, until she can hold her airway and talk"], ["First 2 hours", "Every 15 minutes"], ["Next 6 hours", "Every hour"], ["After that", "Ward routine"]]],
    ["tb", "Recovery by the clock", ["When", "What"], [["3 hours", "Normal food and drink, if well"], ["6 hours", "Catheter out, then up and walking"], ["As early as possible", "Stop the drip"], ["24 hours", "Change the dressing, look at the wound, keep it clean and dry"], ["No fever, pain controlled, walking", "Home"], ["5 to 7 days", "Remove single stitches"]]],
    ["s", "Pain", ["Not eating yet: paracetamol IV. Not enough: tramadol or morphine, lowest dose, short", "Eating: paracetamol **and** ibuprofen by mouth, unless she must not have it"]]],
  cmp: [
    ["Pain", "Paracetamol, then with ibuprofen", "ERAS 2025: both, **by the clock**, not on request", "Write fixed times on the chart. No ibuprofen with bleeding, bad kidneys or stomach ulcer", "adds", ["eras25"]],
    ["Food, catheter, walking", "3 hours, 6 hours, 6 hours", "ERAS 2025: all early", "Do not wait for gas or bowel sounds", "same", ["eras25"]],
    ["Tramadol and breastfeeding", "Tramadol is a choice", "The United States drug agency warns against tramadol while breastfeeding", "If used: shortest time, and watch the baby for sleepiness", "diff", ["fdatram"]]],
  rel: [["puerperal-preg", "Fever after birth"]] },

{ id: "clots", pg: "9–11, 18", pdf: 16, t: "Prevent a clot (VTE)",
  one: ["Score **every** woman after birth. Caesarean **in labour**: enoxaparin for at least **10 days**. Earlier clot: at least **6 weeks**."],
  b: [
    ["tb", "Which risk?", ["Risk", "Who", "Do"], [
      ["**High**", "Any earlier clot; needed LMWH in pregnancy; high-risk thrombophilia; low-risk thrombophilia with a family history", "LMWH at least **6 weeks**"],
      ["**Middle**", "Caesarean **in labour**; BMI 40 or more; back in hospital or in it 3 days or longer; operation after birth; cancer, heart failure, active lupus, inflamed bowel or joints, nephrotic syndrome, diabetes type 1 with kidney disease, sickle cell, injecting drugs", "LMWH at least **10 days**"],
      ["**Two or more small factors**", "See the list", "LMWH at least **10 days**; longer if they stay, or if more than 3"],
      ["**Low**", "Fewer than two small factors", "Walk early, drink enough"]]],
    ["s", "Small factors: count them", ["Over 35 years; BMI 30 or more; 3 or more births; smoker", "**Planned caesarean**; twins or more; pre-eclampsia; preterm birth; stillbirth", "Labour over 24 hours; mid-cavity turning or instrumental birth; bleeding over 1 litre or blood given", "Family clot; low-risk thrombophilia; big varicose veins; infection now; cannot move, long journey"]],
    ["tb", "Enoxaparin each day, by weight", ["Weight", "Dose under the skin"], [["Under 50 kg", "20 mg"], ["50 to 90 kg", "**40 mg**"], ["91 to 130 kg", "60 mg"], ["131 to 170 kg", "80 mg"], ["Over 170 kg", "0.6 mg/kg"]]],
    ["s", "When", ["Start **6 to 12 hours** after the operation", "On LMWH before birth: skip the morning dose, operate first on the list", "Kidneys weak: lower dose. No anti-Xa test needed", "Platelets and kidneys normal at the start: no more checks"]],
    ["s", "Also", ["Walk, drink. Compression pump until she walks", "Earlier clot: LMWH **or warfarin**, however she gave birth"]]],
  cmp: [
    ["Dose by weight", "Steps at 50, 90, 130 and 170 kg", "British college, new statement: steps moved, for example **100 to 129 kg: 60 mg**, 130 to 169 kg: 80 mg", "The same up to 90 kg. Ask for the newest table above that", "diff", ["rcog37a"]],
    ["Bleeding now", "Not written", "General rule: no LMWH while she bleeds or may be operated on again", "Use the pump and walking, look again every day", "adds", ["rcog37a"]]],
  rel: [["vte-pregnancy", "Clots in pregnancy"]] },

{ id: "fewer", pg: "1–2, 11–12", pdf: 8, t: "Fewer operations without need: Robson groups",
  one: ["Bhutan does **29%**. Put every woman who comes to give birth into one of **10 groups**, count every **6 months**, and see where the operations come from."],
  b: [
    ["tb", "The ten groups", ["Group", "Who (one baby, head down, 37 weeks or more, unless written)"], [
      ["1", "First birth, labour began by itself"],
      ["2", "First birth. **2a** labour induced, **2b** caesarean before labour"],
      ["3", "Not first, no earlier caesarean, labour began by itself"],
      ["4", "Not first, no earlier caesarean. **4a** induced, **4b** caesarean before labour"],
      ["5", "Earlier caesarean. **5.1** one, **5.2** two or more"],
      ["6", "First birth, **breech**"], ["7", "Not first, **breech**, with or without earlier caesarean"], ["8", "**Twins or more**"], ["9", "Lying **across** or oblique"], ["10", "**Under 37 weeks**, head down"]]],
    ["s", "Why so many?", ["Women ask, for ease or for fear of pain", "Older mothers with illness", "Doctors fear the law; hospital habits"]],
    ["s", "What helps", ["Plan the birth with the woman from the first antenatal visit", "Birth classes led by midwives, talks with couples, support for fear of birth", "Audit and report every 6 months to the national RMNH programme"]],
    ["s", "Bhutan in numbers", ["Mothers who died: 225 per 100,000 births in 2005, 53 in 2023", "Newborns who died: 21 per 1000 in 2012, 6.9 in 2023"]]],
  cmp: [
    ["The right rate", "WHO limit of 10 to 15%", "WHO 2015: above **10%** no more lives are saved, but aim to help **every woman in need**, not to reach a number", "Do not refuse a needed operation because of a rate", "diff", ["whocs15"]],
    ["What lowers the rate", "Teaching, guideline, audit", "WHO 2018: the same, plus a required **second opinion** where a senior is there", "Ask a second doctor before every caesarean that is not urgent", "adds", ["whocs18"]]],
  flag: ["Groups 3 and 4 in the original do not say “no earlier caesarean”. Women with one belong in group 5."],
  rel: [["labour-preg", "Labour"], ["previous-caesarean-vbac", "Birth after caesarean"]] },

{ id: "consent", pg: "14–16", pdf: 21, t: "Consent: what she must know",
  one: ["Written, before the operation, in her own language. Speak about **the next pregnancy** too, and about the small chance of losing the uterus."],
  b: [
    ["s", "What will happen", ["A cut across the lower belly, sometimes up and down", "Spinal, epidural or general anaesthesia. Catheter", "Sterilisation at the same time, only if she asks for it"]],
    ["s", "Good", ["The time can be chosen when mother or baby is in danger", "Less damage to the pelvic floor"]],
    ["tb", "Risks in the form", ["Risk", "How often"], [["Wound infection", "7 in 100"], ["Injury to bladder or ureter", "1 in 1000"], ["Uterus removed because of bleeding", "1 in 670"], ["Scar opens in a later labour", "1 in 98"], ["Placenta grows into the scar later", "1 in 1000, more with each operation"], ["Clot in leg or lung", "Rare, more with obesity"], ["Also", "Bleeding, second operation, slow bowel, caesarean again next time"]]],
    ["s", "She signs that", ["She understood and agrees", "She agrees to more procedures if needed", "Blood: **yes or no**", "Doctor and husband or guardian sign as well"]]],
  cmp: [["Placenta accreta in later pregnancies", "3%, 11%, 40% for the first, second and third repeat", "The study behind these numbers: they are for women who **also have placenta praevia**. Accreta was found in only 0.24% of all first caesareans", "Scan the placenta after every earlier caesarean. Low and in front: refer", "diff", ["silver06"]]],
  flag: ["The form gives the accreta figures without saying “with placenta praevia”. Do not frighten women with 40%."],
  rel: [["placenta-accreta-spectrum", "Placenta accreta"]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/cs.pdf", 7);
CDG_BT.chapter({ g: "cs", title: "Caesarean section: Bhutan guideline", pdf: PDF, topics,
subtitle: "When, how fast, and how: from the decision to going home, compared with WHO, NICE, ACOG and ERAS, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["caesarean-section", "previous-caesarean-vbac", "vte-pregnancy", "pph-preg"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A caesarean saves lives when it is needed and harms when it is not. <b>Name the reason, name the category, give cefazolin before the cut, and prevent bleeding and clots.</b></p>
<div class="glance">
<div><h4>Category 1</h4><p>30 minutes: life in danger.</p></div>
<div><h4>Category 2</h4><p>60 minutes.</p></div>
<div><h4>Planned</h4><p>From 39 weeks.</p></div>
<div><h4>Before the cut</h4><p>${dr("cefazolin", "Cefazolin")} 2 g; 3 g if BMI over 35.</p></div>
<div><h4>Baby out</h4><p>${dr("oxytocin", "Oxytocin")}, then wait for the placenta.</p></div>
<div><h4>3 and 6 hours</h4><p>Eat at 3. Catheter out and walk at 6.</p></div>
<div><h4>Clots</h4><p>${dr("enoxaparin", "Enoxaparin")} 40 mg for 10 days if in labour or 2 factors.</p></div>
</div>
${chart("Is a caesarean needed, and how fast?", [s("What is the reason? Mother, baby, or wish"), a, d("Is a life in danger now?"), a, b([["Danger now", e("Category 1: call everyone. Birth within 30 minutes")], ["Not now", d("Mother or baby in trouble?"), b([["In trouble", e("Category 2: within 60 minutes")], ["Both well", d("Needed soon?"), s("Soon: category 3, 4 to 6 hours. Not soon: category 4, from 39 weeks")]])]]), a, d("No medical reason?"), a, s("Listen to her fear. Pain relief, birth class, second opinion"), a, s("Consent, blood, antibiotic, checklist")])}
<p>From ${P(2, 3)}; the step on a woman’s own wish follows ${P(2)} and WHO.</p>` },
{ top: "urgency" },
{ top: "why-mother", pre: chart("One earlier caesarean: which birth?", [d("Low cross cut, one only?"), a, b([["Upright cut, or full-wall fibroid operation", e("Planned caesarean. Do not allow labour")], ["One low cross cut", d("Another reason for caesarean?"), b([["Praevia, lying across, or other", s("Planned caesarean")], ["None", ok("Offer a trial of labour in a hospital with theatre and blood")]])]]), a, s("In labour: watch the fetal heart all the time"), a, e("Slow fetal heart, pain between contractions, bleeding, head goes up: scar rupture. Category 1")]) },
{ top: "why-baby" }, { top: "before" }, { top: "during" }, { top: "after" },
{ top: "clots", pre: chart("Clot prevention after birth", [d("Earlier clot, LMWH in pregnancy, or high-risk thrombophilia?"), a, b([["Any of these", e("Enoxaparin at least 6 weeks")], ["None", d("Caesarean in labour, BMI 40+, or serious illness?"), b([["Any of these", s("Enoxaparin at least 10 days")], ["None", d("Two or more small factors?"), s("Two or more: 10 days. Fewer: walk and drink")]])]]), a, d("Bleeding now?"), a, b([["Bleeding", s("Wait. Compression pump. Look again")], ["Not bleeding", ok("Start 6 to 12 hours after the operation")]])]) },
{ id: "calc", title: "Calculator: caesarean plan", html: `<div class="calc" data-calc="csectcalc"></div>${box("amber", "International values", "<p>This tool uses 75 minutes for category 2 and 3 g cefazolin from 120 kg. The Bhutan guideline says <b>60 minutes</b> and 3 g from <b>BMI over 35</b>.</p>")}` },
{ top: "fewer", pre: chart("Find the Robson group", [d("More than one baby?"), a, b([["Twins or more", s("Group 8")], ["One baby", d("Position?"), b([["Across", s("Group 9")], ["Breech", s("First birth: 6. Not first: 7")], ["Head down", d("Under 37 weeks?"), s("Yes: group 10")]])]]), a, d("Head down, 37 weeks or more: earlier caesarean?"), a, b([["Earlier caesarean", s("Group 5")], ["None, first birth", s("Labour by itself: 1. Induced or before labour: 2")], ["None, not first birth", s("Labour by itself: 3. Induced or before labour: 4")]])]) },
{ top: "consent" },
{ id: "patient", title: "What to tell the mother", html: L(["Get up and walk early. It prevents clots.", "Take the pain tablets at fixed times.", "Breastfeed as soon as you can; lying on the side is easiest.", "Keep the wound clean and dry. No herbs, no butter.", "Lift nothing heavier than your baby for 6 weeks.", "Come at once: fever, bad-smelling discharge, wound red or open, heavy bleeding, swollen painful leg, breathless, chest pain, bad headache.", "Wait at least 18 months before the next pregnancy, and choose a method now.", "Next pregnancy: book early, tell them about the scar, and give birth in a hospital with a theatre."]) },
{ id: "compare", title: "Bhutan compared with the world", html: `<p>WHO documents of 2015, 2018 and 2021 were read in the original. NICE, ACOG, ERAS and the British college were checked through summaries.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Cord prolapse: category and time?", "Category 1, 30 minutes.")}
${qa("Student", "Why not plan it at 37 weeks?", "More breathing trouble in the baby. From 39 weeks.")}
${qa("Student", "Which antibiotic, and when?", "Cefazolin 2 g within the hour before the cut.")}
${qa("Student", "BMI 38. Dose?", "3 g.")}
${qa("Student", "First baby, twins. Robson group?", "Group 8.")}
${qa("Student", "Second baby, one earlier caesarean, head down, 39 weeks?", "Group 5.1.")}
${qa("Intern", "Waters broke 10 hours ago. What do you add?", "Azithromycin 1 g by mouth, and clean the vagina.")}
${qa("Intern", "When may she eat?", "3 hours after, if well.")}
${qa("Intern", "When does the catheter come out?", "After 6 hours.")}
${qa("Intern", "What medicine does the guideline forget?", "The uterotonic. Give oxytocin after the baby is born.")}
${qa("Intern", "Why tilt her to the left?", "The uterus presses on the big vein, and the pressure falls.")}
${qa("Intern", "Weight 95 kg. Enoxaparin dose?", "60 mg a day by the Bhutan table.")}
${qa("Doctor", "Planned caesarean, age 37, BMI 31. LMWH?", "Yes: three small factors (planned caesarean, over 35, BMI 30 or more). At least 10 days.")}
${qa("Doctor", "HIV load 400 copies at 36 weeks. Birth?", "Planned caesarean at 38 completed weeks (over 50 copies). If she comes in labour, normal birth is allowed.")}
${qa("Doctor", "Mild mitral regurgitation, NYHA I. Caesarean?", "No. Normal birth is safer for most hearts.")}
${qa("Doctor", "On warfarin, in labour at 36 weeks. Birth?", "Caesarean: the baby may bleed in the brain. Specialist and blood bank first.")}
${qa("Doctor", "Three earlier caesareans, placenta low and in front. Worry?", "Accreta. Risk with praevia is very high. Refer before labour, plan blood and a senior team.")}
${qa("Doctor", "Baby of 4100 g by scan, mother has diabetes. Plan?", "The Bhutan limit of 4000 g is passed: offer caesarean, and explain that the scan can be wrong.")}
${qa("Case", "Woman of 26, first baby, 40 weeks, 7 cm. Fetal heart 70 for 8 minutes. BMI 24. Plan?", O(["Call for help. Left side, stop oxytocin, check for cord and bleeding, treat low pressure.", "No recovery: category 1, birth within 30 minutes.", "Cefazolin 2 g, azithromycin 1 g if the waters have broken, vagina and skin cleaned.", "Newborn team ready. Oxytocin after birth.", "In labour: enoxaparin 40 mg from 6 to 12 hours, 10 days.", "Robson group 1."]))}
${qa("Case", "Woman of 31, 38 weeks, well, first baby, asks for a caesarean from fear of pain. Plan?", O(["Listen. What does she fear?", "Explain both ways of birth, and pain relief.", "Offer birth class and support with her husband.", "Ask a second doctor.", "If she still wants it: a respectful decision by the specialist, not before 39 weeks."]))}
${qa("Case", "Day 5 after caesarean in labour: breathless, pulse 124, left leg swollen. She stopped enoxaparin. Plan?", O(["Think of a lung clot now. Oxygen, line, ECG.", "Treatment dose of LMWH while you arrange the test, unless she bleeds.", "Refer. Then treat for months, not 10 days."]))}` },
refs("cs", ["whocs15", "whocs18", "whocsabx", "whocsvag", "whocsskin", "whopph25", "nice192", "eras25", "rcog37a", "acogvbac", "acogmac", "nihhiv", "silver06", "exter22", "fdatram"])
]});
})();
