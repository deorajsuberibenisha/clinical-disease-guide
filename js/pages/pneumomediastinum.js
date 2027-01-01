/* Pneumomediastinum — adults, children and newborns */
registerPage({
id: "pneumomediastinum",
title: "Pneumomediastinum",
subtitle: "Air around the heart and windpipe: usually harmless, but rule out a torn gullet or airway",
age: "All ages", specs: ["emerg", "medicine", "resp", "surg", "paeds", "picu", "nicu"],
keywords: ["pneumomediastinum", "mediastinal emphysema", "Hamman sign", "Hamman crunch", "Hamman syndrome", "air in the mediastinum", "subcutaneous emphysema", "surgical emphysema", "Macklin effect", "sail sign", "vaping chest pain", "tension pneumomediastinum", "Boerhaave", "crackling neck"],
related: ["oesophageal-perforation","tracheobronchial-injury","pneumothorax-adult","pneumothorax-child","tension-pneumothorax","severe-asthma","asthma-child","vaping-related-harm","altitude-adult","mechanical-ventilation","mediastinitis","decompression-illness"],
updated: "1 Jan 2027", review: "Jan 2028", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Free air lies in the middle of the chest. In a young, well person after coughing, asthma, vaping or hard straining, it almost always clears by itself. After vomiting, a procedure or an injury, think first of a hole in the gullet or airway.</p>
<div class="glance">
<div><h4>Typical patient</h4><p>A slim young man with sudden chest pain that goes to the neck or back, and crackling skin above the collar bone.${r(1, 2)}</p></div>
<div><h4>First test</h4><p>Chest X-ray. It shows the air in about 7 to 9 of 10. A normal film does not rule it out.${r(1)}</p></div>
<div><h4>Danger signs</h4><p>Vomiting before the pain, trouble swallowing, fever, shock, fluid in the chest, recent scope or injury.${r(1, 4, 5)}</p></div>
<div><h4>The useful CT sign</h4><p>No fluid around the gullet or lungs: a tear was not found in any such patient in one study of 82.${r(4)} That study left out people with a recent scope, operation or injury.</p></div>
<div><h4>When to stop testing</h4><p>Well, no vomiting, normal signs, no fluid. No routine swallow study or scope.${r(1, 3)}</p></div>
<div><h4>Treatment</h4><p>Pain relief, rest, oxygen if low, treat the asthma or cough. No routine antibiotic.${r(1)}</p></div>
<div><h4>Tension form</h4><p>Rare. Falling pressure and a squeezed heart, most often on a ventilator. Needs air released.${r(9, 10)}</p></div>
<div><h4>Outlook</h4><p>No deaths among 600 spontaneous cases in one review.${r(7)} It rarely returns.${r(1)}</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Standard Treatment Guidelines 2024 have no section on this.${r(22)} X-ray is enough for many patients. CT with swallowed contrast, scopes and chest surgery need a referral hospital. Many people here live, work and travel high up. Air swells as pressure falls, so think before a high pass or flight. A case with altitude lung swelling got better with quick descent and oxygen.${r(13)} Local practice may differ.</p>`)}
` },

{ id: "overview", title: "What it is, who gets it, and why it matters", html: `
<p><b>Spontaneous</b> means no injury, procedure or hole in an organ. It may still have a trigger, such as asthma. <b>Secondary</b> means a clear cause that may need its own treatment. Papers use these words differently, so numbers vary.</p>
<ul><li>One estimate is 1 in 25,000 people aged 5–34 years. Men have it more than three times as often as women.${r(1)}</li>
<li>Around childbirth it is given as about 1 in 100,000 births.${r(12)}</li>
<li>In newborns, all types together: 4–25 per 10,000 live births, more in preterm babies.${r(11)}</li>
<li>In Lhasa and Beijing, 63 patients had a median age of 19 years; 68% had no clear trigger.${r(3)}</li>
<li>No Bhutan rate was found.</li></ul>
${tbl(["Group", "Examples"], [
["Hard breathing or straining", "Asthma, cough, pneumonia, croup, exercise, shouting, crying, labour, seizures"],
["Inhaled drugs", "Vaping, cannabis, cocaine, opioid smoking with breath-holding"],
["Vomiting", "Alcohol, pregnancy sickness, diabetic ketoacidosis, eating disorder: also think of a tear"],
["Altitude and diving", "Lung swelling from altitude, fast ascent from a dive"],
["Hole in the gullet", "Vomiting, scope, swallowed bone or battery, corrosive, cancer"],
["Hole in the airway or face", "Crash, stab, difficult tube, tooth drilling with air, face fracture"],
["Ventilator", "Stiff lungs, high pressure, severe COVID-19"],
["Infection with gas", "See <a href=\"#/d/mediastinitis\">mediastinitis</a>"]])}
` },

{ id: "patho", title: "Pathophysiology and natural history", html: `
${F.chart("How air reaches the middle of the chest", [
F.s("Sudden high pressure in the air sacs: cough, strain, asthma, ventilator"), F.a,
F.s("Small air sacs burst"), F.a,
F.s("Air tracks along the lung vessels to the middle (Macklin effect)"), F.a,
F.b([["Spreads up", F.ok("Neck and skin crackles: pressure is released")], ["Breaks into the pleura", F.d("Pneumothorax")], ["Cannot escape", F.e("Tension: veins and heart squeezed")]])])}
<p>A second path is a hole in the gullet or a large airway. Then air comes with saliva, food or germs, and infection can follow in hours.</p>
<h3>How long it lasts</h3>
<ul><li>In 40 patients aged 14–80, 92.5% felt better within 48 hours.${r(2)}</li>
<li>In children with follow-up films, 83% had cleared, at about 17 days on average.${r(6)} Traces of air can be seen for longer, up to 6 months in some reports.${r(1)}</li>
<li>It comes back in about 1%; one small study found 17%.${r(1)}</li></ul>
` },

{ id: "conflicts", title: "Where guidelines disagree", html: `
<p>There is no trial and no agreed guideline. Advice comes from case series.${r(1)}</p>
${tbl(["Question", "Different views", "What this page does, and why"], [
["CT for everyone?", "Some advise it, because up to 30% of films are normal" + r(1) + ". Child studies advise against routine CT" + r(6), "Adult: CT if the film is normal but suspicion is high, if the story is unclear, or if any danger sign is present. Well child: film only"],
["Swallow study for everyone?", "Old habit: yes. In 32 patients it found no tear and changed nothing" + r(3) + ". In 19 vaping teenagers, none had a tear" + r(8), "Only with vomiting, trouble swallowing, scope, injury, fever or fluid on CT"],
["Admit?", "Older reports: 2–5 days" + r(1) + ". A Spanish child series says stay may not be needed" + r(16), "Watch for some hours. Home if well, eating, oxygen normal and the way back is short"],
["High-dose oxygen to clear air faster", "Used by many; the theory is washing out nitrogen" + r(1) + ". No trial", "Oxygen for low levels or comfort. Not 100% for every well patient. After diving, give 100%" + r(14)],
["Preventive antibiotic and no food", "Some old advice. Newer reviews found no benefit in low-risk patients" + r(1), "None if low risk. If a tear is likely: nothing by mouth and antibiotic at once"],
["Is age over 40 a danger sign?", "Yes in the 2024 review" + r(1), "Yes. Use a lower limit for CT"]])}
` },

{ id: "presentation", title: "Clinical presentation", html: `
${tbl(["Feature", "How often", "Note"], [
["Chest pain behind the breastbone", "60–100%" + r(1), "Worse on deep breath or lying; goes to neck or back"],
["Breathlessness", "Up to 75% in reviews" + r(1) + "; 25% in a recent series" + r(2), "Strong breathlessness means look for asthma, pneumothorax or pneumonia"],
["Neck pain, sore throat, hoarse or nasal voice", "About 36% neck pain" + r(1), "Young people may come with a sore throat only"],
["Crackling skin", "Up to 70%" + r(1) + "; 16% in the Lhasa and Beijing study" + r(3), "Press gently above the collar bones"],
["Trouble or pain on swallowing", "Less common", "A danger sign, but also seen without a tear"],
["Hamman sign", "No reliable figure read", "A crunch with each heart beat, best heard lying on the left side. Helpful if heard; absence means nothing"]])}
<h3>Ask</h3>
<ul><li>What came first: cough or vomiting? Pain right after forceful vomiting is a torn gullet until shown otherwise.</li>
<li>Asthma, vape, cannabis, inhaled drugs, breath-holding, balloon blowing, trumpet, weight lifting?</li>
<li>Recent scope, tooth work, tube, neck or chest injury, swallowed bone, coin or battery?</li>
<li>Height and speed of ascent. Any dive? Labour?</li></ul>
${box("red", "Call for help now if", `<p>low blood pressure, oxygen under 92% on air, loud breathing, blue colour, drowsiness, full neck veins, one quiet side, fever with severe pain, or fast-growing skin swelling.</p>`)}
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Points towards it", "Quick check"], [
["Torn gullet", "Vomiting or scope, severe pain, fever, left chest fluid", "CT with swallowed contrast. See <a href=\"#/d/oesophageal-perforation\">torn gullet</a>"],
["Torn airway", "Crash or tube, large air leak from a chest drain, lung does not expand", "CT, then bronchoscopy. See <a href=\"#/d/tracheobronchial-injury\">airway tear</a>"],
["Pneumothorax", "One side quiet; lung edge on film", "See <a href=\"#/d/pneumothorax-adult\">adult</a> or <a href=\"#/d/pneumothorax-child\">child</a>"],
["Air in the heart sac", "Air band around the heart only, stops at the great vessels", "Heart ultrasound, CT"],
["Pericarditis", "Better sitting forward, rub", "ECG. See <a href=\"#/d/pericarditis-adult\">pericarditis</a>"],
["Heart attack, aortic tear, lung clot", "Older, risk factors, tearing pain, leg swelling", "ECG, CT. See <a href=\"#/d/acs-adult\">heart attack</a>, <a href=\"#/d/aortic-aneurysm-dissection\">aortic tear</a>"],
["Gas infection of neck or chest", "Toothache, sore throat, fever, very ill", "See <a href=\"#/d/deep-neck-infection\">deep neck infection</a>"],
["False line on the film", "Dark line beside the heart from eye contrast", "No air in the neck; side film"],
["Muscle strain or throat infection", "Common wrong label", "Feel the neck for crackles"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When", "What to look for"], [
["Chest X-ray, front; add side and neck views if unclear", "Everyone", "Positive in 73–90%" + r(1) + ". Thin bright line along the left heart edge, air streaks in the neck, unbroken diaphragm line under the heart, air around a vessel, raised thymus in a baby"],
["CT chest", "Film normal but strong suspicion; any danger sign; injury; ventilated and worse", "Air along the lung vessels (Macklin effect) favours burst air sacs. It was seen in 38 of 40 and in all 50 scans in two series" + r(2, 3)],
["CT with swallowed water-soluble contrast, or swallow X-ray", "Vomiting, scope, bone, trouble swallowing, fever, or fluid on CT", "Water-soluble first, then thin barium if negative and still suspected" + r(1)],
["Bronchoscopy", "Injury, big air leak, air grows despite drains", "Tear of the windpipe or main airway"],
["Ultrasound", "At the bedside", "Air can hide the heart from the front while it is seen from below the ribs" + r(1) + ". Look also for a pneumothorax"],
["ECG, blood count, CRP", "Adults; anyone unwell", "Small changes are common and not specific" + r(1)],
["Oxygen level, gas", "Breathless", "Treat the lung disease"]])}
<h3>How likely is a torn gullet?</h3>
${tbl(["Study", "Tear found", "What separated them"], [
["336 adults with this air on CT, Australia" + r(5), "22 (6.5%)", "Trouble swallowing, vomiting, fluid in the middle, chest fluid, broken gullet wall"],
["82 adults sent because a tear was feared, USA" + r(4), "14 (17%)", "All 14 had fluid in the chest or middle. None without fluid had a tear"],
["179 children and young people up to 21, USA" + r(6), "No link found", "Avoid CT and swallow studies unless there is a gullet worry"]])}
<p>These are looking-back studies. In another series, 2 of 22 tears had no fluid in the middle of the chest; one followed a scope or operation.${r(23)} A scan in the first hour can miss early fluid. If the story is strong, test even when the CT looks clean.</p>
${box("amber", "When no more tests are needed", `<p>Clear cough, asthma, sport, shouting or vaping story; no vomiting; can swallow; no fever; normal pulse, pressure and oxygen; no injury; film shows only this air with no fluid and no pneumothorax. Explain, watch, and let the patient go home.</p>`)}
` },

{ id: "staging", title: "Severity and when to refer", html: `
${tbl(["Level", "Findings", "Action"], [
["Low risk", "Box above is fully true", "Observe, pain relief, home with advice"],
["Needs a stay", "Strong pain, oxygen needed, asthma attack, small pneumothorax, spreading air, far from care", "Admit, watch, repeat film if worse"],
["Possible tear", "Vomiting, trouble swallowing, over 40 years with belly pain, fever, high white count, fluid, scope, injury", "Nothing by mouth, antibiotic, CT with contrast, surgeon"],
["Critical", "Shock, loud breathing, full neck veins, ventilated with rising pressure", "Resuscitate, exclude tension pneumothorax, release air"]])}
<div class="calc" data-calc="pneumomedcalc"></div>
<p>Low upper pressure in the tool: under 70 mmHg at 1–12 months, under 70 + 2 × age at 1–10 years, under 90 from 10 years.${r(26)} The 60 mmHg limit for newborns and the 92% and 94% oxygen steps are practical limits. Normal oxygen is lower high up; compare with healthy people there.</p>
${tbl(["Place", "Can do"], [
["Primary health centre", "Find crackles and danger signs, oxygen, treat asthma, pain relief. Refer for X-ray. First antibiotic dose if a tear is likely"],
["District hospital", "X-ray, observe low-risk patients, drain a pneumothorax, phone about CT"],
["Referral hospital (JDWNRH)", "CT with contrast, scopes, surgery, intensive care"]])}
<p>Possible tear or critical: send the same day with oxygen, two IV lines and a trained escort. See <a href="#/d/safe-transfer">safe transfer</a>.</p>
` },

{ id: "manage", title: "Management", html: `
${tbl(["Time", "Step"], [
["First 10 minutes", "Airway, breathing, pulse, pressure, oxygen level. Feel the neck. Listen to both sides. Decompress a <a href=\"#/d/tension-pneumothorax\">tension pneumothorax</a> without a film"],
["First hour", "Film. Cough story or vomiting story? If a tear is likely: nothing by mouth, antibiotic, call surgeon"],
["Hours 1–6", "Pain relief, oxygen to 94–98% (88–92% if at risk of carbon dioxide build-up). Treat the cause"],
["Before home", "Eating, walking, oxygen normal on air, neck swelling not growing"],
["24–48 hours", "If admitted: check daily. New film only if worse"]])}
<h3>A. Cough, asthma, exercise, vaping</h3>
<ul><li>Treat asthma fully; do not hold back inhalers or steroids. See <a href="#/d/severe-asthma">severe asthma</a> and <a href="#/d/asthma-child">asthma in children</a>.</li>
<li>Avoid mask pressure support if you can. It may push in more air. If a failing asthma patient needs it, use the lowest pressure with close watch (practical advice).</li>
<li>Stop vaping and inhaled drugs. Among 41 teenagers, 68% were admitted, for a median of 2 days; 3 needed intensive care.${r(8)} See <a href="#/d/vaping-related-harm">vaping harm</a>.</li>
<li>No breath tests, blowing, trumpet, or straining until pain has gone. Give a stool softener if needed.</li></ul>
<h3>B. Vomiting, scope, bone or injury</h3>
<ol><li>Nothing by mouth. IV fluids. First antibiotic dose within the hour.</li>
<li>CT with swallowed contrast. Do not wait a day to see.</li>
<li>Tear found or chest fluid: follow <a href="#/d/oesophageal-perforation">torn gullet</a> and <a href="#/d/mediastinitis">mediastinitis</a>.</li>
<li>No tear and well: start sips, then food, and stop the antibiotic.${r(1)}</li></ol>
<h3>C. Large skin swelling</h3>
<p>It looks frightening, but is mostly harmless. Look for a pneumothorax and treat it. If the eyelids close, the voice changes or breathing is hard, call surgery and anaesthesia. Small cuts through the skin of the front of the chest can let air out. This is a rescue step known from single cases, such as a man with the tension form after smoking opioids.${r(15)}</p>
<h3>D. Tension pneumomediastinum</h3>
<ol><li>Suspect it when pressure falls, neck veins fill and the ventilator pressure climbs, with much air on film and no tension pneumothorax.</li>
<li>Call for thoracic surgery. Lower ventilator pressure and breath size. Give fluid and a vasopressor as a bridge.</li>
<li>Release the air. Options: a small cut above the breastbone with a finger opened down behind it, a drain below the breastbone, or a soft drain beside the breastbone under CT.</li>
<li>In 19 children with the CT method, all drained well, with no major harm. Twelve tubes were 10 French and six were 6–8 French. They stayed about a week.${r(9)}</li>
<li>In nine ventilated adults, a neck opening raised average systolic pressure from 91 to 105 mmHg, but all nine later died of severe illness. It buys time; it does not treat the lungs.${r(10)}</li></ol>
<h3>E. On a ventilator</h3>
<p>Think of it with a sudden rise of airway pressure above 30 cmH2O, fighting the ventilator, or smaller breaths.${r(17)} Check the tube. Look for a pneumothorax on both sides. Use small breaths and the lowest safe pressure; see <a href="#/d/mechanical-ventilation">ventilation</a>. A chest drain is for a pneumothorax, not for this air alone. No nitrous oxide: it can enlarge trapped air.</p>
` },

{ id: "drugs", title: "Medicines and doses", html: `
<p>No medicine closes the leak. Doses are for comfort, and for the first hour if a tear is likely.</p>
${tbl(["Medicine", "Adult", "Child", "Highest and how to give"], [
["Oxygen", "To 94–98%; 88–92% if at risk of high carbon dioxide", "To 94–98%. Newborn: unit target", "After a dive: 100% by tight mask with bag" + r(14)],
[dr("paracetamol"), "1 g by mouth every 6 hours" + r(18, 19), "1 month and over: 15 mg/kg every 6 hours" + r(19) + ". 20 kg: 300 mg", "Adult 4 g a day, 3 g with liver risk. Child 60 mg/kg a day, never above 1 g a dose or 4 g a day" + r(18, 19)],
[dr("ibuprofen"), "400 mg three times a day with food" + r(18, 19), "Over 3 months: 5–10 mg/kg three times a day" + r(19) + ". 20 kg: 100–200 mg", "Adult 1,200 mg a day here. Child 400 mg a dose, 30 mg/kg a day. Not if a tear is possible, or if NSAIDs set off asthma"],
[dr("morphine") + " for severe pain", "5 mg slow IV every 4 hours if needed" + r(18) + "; less if old or frail", "6 months–11 years: 0.1 mg/kg IV, up to 5 mg; 12–17 years 5 mg" + r(18), "Read the ampoule strength (10 mg/mL in the 2025 list" + r(22) + "). Dilute to 1 mg/mL. Give over at least 5 minutes. MSF gives 0.1 mg/kg as two halves 10 minutes apart" + r(19) + ". Not again within 4 hours without senior advice. Ceiling here 30 mg a day IV in adults and 0.6 mg/kg a day in children. Not in tiring asthma. Keep naloxone and a bag-mask ready"],
["Lidocaine plain, for a cut or drain", "Up to 3 mg/kg" + r(18), "Up to 3 mg/kg" + r(18), "Never above 200 mg at any age. Pull back before each injection. 70 kg: 200 mg is 10 mL of 2%. 10 kg: 30 mg is 1.5 mL of 2%"]])}
<h3>If a gullet or airway tear is likely: first dose</h3>
${tbl(["Medicine", "Adult", "Child", "How to give"], [
[dr("ceftriaxone"), "2 g IV once a day" + r(20), "50–100 mg/kg once a day, not above 4 g a day; not above the adult dose from 50 kg" + r(19), "In 100 mL saline (child under 20 kg: 5 mL/kg) over 30 minutes" + r(19) + ". Never mixed or run with calcium or Ringer's in the same line. District hospitals and health centres are supplied 250 mg vials, so 2 g is 8 vials" + r(22) + ". Newborn: use cefotaxime instead"],
["with " + dr("metronidazole"), "500 mg IV every 8 hours; 1.5 g a day" + r(18, 19), "2 months and over: 7.5 mg/kg every 8 hours, up to 500 mg a dose" + r(18) + ". 20 kg: 150 mg", "5 mg/mL bag, over 30 minutes" + r(19)],
["or " + dr("piptazo") + " alone", "4.5 g every 8 hours" + r(20), "Over 9 months and up to 40 kg: 112.5 mg/kg every 8 hours" + r(21, 27) + ". 2–9 months: 90 mg/kg every 8 hours" + r(21) + ". 20 kg: 2.25 g", "Over 30 minutes" + r(21) + "; not above 4.5 g a dose, 13.5 g a day at this timing. Not found in the 2025 medicines list; ask the referral hospital"]])}
<ul><li>Ask about penicillin and cephalosporin allergy first.</li>
<li>Full courses are on the <a href="#/d/mediastinitis">mediastinitis</a> and <a href="#/d/oesophageal-perforation">torn gullet</a> pages.</li>
<li>Cough medicine: a short course can be tried in adults. No proof was found that it prevents more leak.</li></ul>
` },

{ id: "populations", title: "Children, newborns, pregnancy and other groups", html: `
<h3>Children</h3>
<ul><li>In 63 Canadian children the median age was 15. Chest pain came in 72%, breathlessness in 45%, crackling skin in 22%. Those with no illness behind it had no complication or return. Of those with a cause, about 17% had a complication.${r(25)}</li>
<li>Under 6 years, look hard for a cause: asthma, lung infection, choking on an object.${r(1)}</li>
<li>A sudden start in a toddler: ask about a nut or toy. One-sided wheeze needs bronchoscopy.</li>
<li>Well child with clear film and no gullet worry: no CT, no swallow study.${r(1, 6)}</li></ul>
<h3>Newborns</h3>
<ul><li>Causes: preterm lungs, meconium, pneumonia, ventilation or hard birth. Some healthy term babies have it too.${r(11)}</li>
<li>Film: air lifts the thymus like a sail or angel wings. It can be taken for a mass or cyst.${r(11)}</li>
<li>Most need only watching, warmth, feeding support and oxygen if low. In two reported babies the film was nearly clear by days 4 and 11.${r(11)}</li>
<li>Avoid pressure support if possible. Worse breathing or low pressure: look for a pneumothorax with cold light or film, and call the newborn unit. Draining this air is rarely needed.</li></ul>
${tbl(["Group", "What changes"], [
["Labour and after birth", "Mostly in the pushing stage of a first birth. Crackling neck, chest pain, voice change. X-ray with shield is safe. Oxygen if low, pain relief, avoid long hard pushing: call obstetrics about assisted birth. It usually settles in 3–14 days" + r(12)],
["Pregnancy sickness", "Vomiting makes a tear possible. Do the CT if danger signs are present; the mother's life comes first"],
["Altitude", "Breathless, cough, low oxygen after going up: treat altitude lung swelling with oxygen and descent. See <a href=\"#/d/altitude-adult\">altitude illness</a>"],
["Severe thinness or eating disorder", "Weak tissue and vomiting. Check salts before feeding up"],
["Lung scarring, COVID-19, ventilated", "Air leak marks severe lung disease. Watch in intensive care"],
["Crash victims", "Mostly from burst air sacs, but airway and gullet tears hide here. In one series, 2 of 214 injured patients with this air had a torn gullet, both with fluid on CT" + r(23)]])}
` },

{ id: "scenarios", title: "Flying, diving, hard situations and a worked case", html: `
<h3>Flying, high passes and diving</h3>
<ul><li><b>Flying.</b> No rule for this condition was found. The BTS rule for pneumothorax is 7 days after a film shows full clearing.${r(24)} Using the same wait here is cautious and practical.</li>
<li><b>High road passes.</b> No study found. Avoid while in pain or needing oxygen. If transfer must cross a pass, carry oxygen, and drain any pneumothorax that could worsen.</li>
<li><b>After a dive.</b> Any weakness, confusion or vision change means gas may have reached the brain. Give 100% oxygen and call a diving unit. See <a href="#/d/decompression-illness">decompression illness</a>.</li>
<li><b>Diving again.</b> Not until a diving doctor has assessed the lungs.${r(14)} People with past spontaneous pneumothorax should not dive.${r(14)}</li>
<li><b>Sport.</b> Light activity when pain has gone; hard sport and wind instruments after about 2 weeks if well. This is practical advice.</li></ul>
${tbl(["Situation", "What to do"], [
["Film normal, neck crackles", "Believe your fingers. Neck and side films, or CT"],
["CT air, no fluid, one vomit after the pain began", "Low risk. Watch, sips, no swallow study unless worse"],
["CT air and left chest fluid after vomiting", "Treat as a torn gullet now"],
["Large air leak from the drain after a crash", "Airway tear. Keep the drain open and call thoracic surgery"],
["Air found by chance in a well person", "Ask, examine, reassure"]])}
<h3>Worked case: sore throat and a strange voice</h3>
<p>A 17-year-old boy has had throat pain and a nasal voice since last night. He was coughing at a party. He says he has a cold.</p>
<ol><li><b>Examine.</b> Pulse 84, pressure 118/70, oxygen 97%, no fever. The throat is normal. The skin above both collar bones crackles. Breath sounds are equal.</li>
<li><b>Ask again, alone.</b> He used a friend's vape and held deep breaths. No vomiting. He can swallow.</li>
<li><b>Film.</b> Air streaks in the neck and a thin line along the left heart edge. No pneumothorax, no fluid.</li>
<li><b>Decide.</b> Low risk. No CT, no swallow study, no antibiotic.</li>
<li><b>Treat.</b> Paracetamol 1 g, watch for 6 hours, eats lunch. Home with an adult. No vaping, no hard sport for 2 weeks, no flight until the air has cleared for a week.</li>
<li><b>If instead</b> he had vomited hard before the pain and had fluid at the left base: nothing by mouth, ceftriaxone with metronidazole, CT with contrast and a surgeon.</li></ol>
` },

{ id: "complications", title: "Complications", html: `
${tbl(["Problem", "How it shows", "Action"], [
["Pneumothorax", "Worse breathlessness, one side quiet", "Film; drain by rules for age"],
["Tension form", "Shock, full veins, high airway pressure", "Release air"],
["Mediastinitis from a missed tear", "Fever, severe pain, fast pulse", "CT, antibiotic, surgery"],
["Airway squeeze", "Loud breathing, voice change", "Sit up, oxygen, senior airway help"],
["Air in the spinal canal", "Mostly no symptoms", "Watch nerves; no treatment if normal"],
["Too many tests", "Radiation, days without food, cost", "Use the low-risk box"]])}
` },

{ id: "followup", title: "Follow-up, prevention and patient advice", html: `
<ul><li>Low risk: phone or visit at 2–3 days, then at 1–2 weeks. Repeat film only if symptoms stay, before flying, or if a pneumothorax was seen.</li>
<li>Check asthma control and inhaler skill. Offer help to stop smoking and vaping.</li>
<li>Second episode: CT when well, and look for asthma, lung disease and drug use.</li></ul>
<h3>Tell the patient</h3>
<ul><li>A little air has leaked into the middle of your chest. Your body will absorb it.</li>
<li>Rest for a few days. Take simple pain relief. You may eat.</li>
<li>Do not smoke, vape, blow balloons or hold your breath hard.</li>
<li><b>Come back at once if:</b> breathing gets harder, you have fever, pain grows, you vomit, swallowing hurts, your voice changes, or the swelling spreads.</li></ul>
` },

{ id: "images", title: "Images", html: `<p>No freely licensed picture found.</p>` },

{ id: "flows", title: "Clinical flowcharts", html: `
${F.chart("Air in the middle of the chest", [
F.s("Chest or neck pain, crackles, or air on a film"), F.a,
F.d("Shock, blue, or fast worsening?"), F.a,
F.b([["Yes", F.e("Oxygen; exclude tension pneumothorax; release air; surgeon")], ["No", F.d("Vomiting, trouble swallowing, fever, scope, injury, fluid, or over 40 with belly pain?")]]), F.a,
F.b([["Yes", F.e("Nothing by mouth, antibiotic, CT with swallowed contrast")], ["No", F.s("Treat asthma or cough, pain relief, watch")]]), F.a,
F.d("Tear or fluid found?"), F.a,
F.b([["Yes", F.e("Torn gullet or airway plan, same-day referral")], ["No", F.ok("Food, home when well, no routine repeat scan")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
<ul><li><b>Feel the neck in every young person with chest or throat pain.</b></li>
<li>Ask which came first, the pain or the vomiting.</li>
<li>Fluid matters more than the amount of air.</li>
<li>In a ventilated patient, a pneumothorax is the first thing to exclude.</li></ul>
${tbl(["Mistake", "Why it harms", "Better"], [
["Calling pain after vomiting a strain", "A missed tear kills", "CT with contrast the same day"],
["Swallow study for every teenager", "Radiation, hunger, delay", "Only with a danger sign"],
["Antibiotics for a well patient", "No benefit shown", "Keep for a likely tear"],
["Holding back asthma treatment", "The cause goes on", "Full treatment"],
["Chest drain for this air alone", "Does not reach it; harm", "Drain only a pneumothorax"],
["Trusting a normal film", "Up to 30% are normal", "CT if suspicion stays"],
["Sending a ventilated patient over a pass with an undrained pneumothorax", "Tension on the road", "Drain first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the Hamman sign?", "A crunching sound with each heart beat, caused by air around the heart.")}
${qa("Student", "What is the Macklin effect?", "Burst air sacs leak air that tracks along lung vessels to the middle of the chest.")}
${qa("Student", "Name three common triggers.", "Asthma, hard cough and inhaled drugs or vaping.")}
${qa("Intern/MO", "A well 18-year-old has this air after an asthma attack. Swallow study?", "No. Treat the asthma, give pain relief and watch.")}
${qa("Intern/MO", "Which CT finding should make you look for a torn gullet?", "Fluid in the middle of the chest or the pleural space.")}
${qa("Intern/MO", "First medicines if a tear is likely in a 20 kg child?", "Nothing by mouth, ceftriaxone 1–2 g once a day over 30 minutes, and metronidazole 150 mg every 8 hours over 30 minutes.")}
${qa("Intern/MO", "What does the raised thymus in a newborn film mean?", "Free air under the thymus: the sail sign.")}
${qa("Specialist", "What did the 82-patient study of suspected tears show?", "All 14 with a tear had chest or middle fluid. None without fluid had one.")}
${qa("Specialist", "How can tension pneumomediastinum be released?", "An opening above the breastbone, a drain below it, or a CT-guided soft drain beside it.")}
${qa("Specialist", "When may this patient dive again?", "Only after a diving doctor has assessed the lungs; not at all after spontaneous pneumothorax.")}
` },

{ id: "refs", title: "References", html: `<ol>
<li id="ref-1">Susai CJ, Banks KC, Alcasid NJ, Velotta JB. A clinical review of spontaneous pneumomediastinum. Mediastinum 2024. <a href="https://doi.org/10.21037/med-23-25" target="_blank" rel="noopener">doi</a></li>
<li id="ref-2">Tang H, Wang J, Qi Z, et al. Clinical characteristics of 40 patients with spontaneous pneumomediastinum. J Cardiothorac Surg 2026;21:116. <a href="https://doi.org/10.1186/s13019-026-03885-5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-3">He W, Zhou B, Pang C, et al. Routine fluoroscopic esophagography does not change management of spontaneous pneumomediastinum. J Thorac Dis 2026;18:292. <a href="https://doi.org/10.21037/jtd-2026-1-0336" target="_blank" rel="noopener">doi</a></li>
<li id="ref-4">Keogan AG, Rybachok A, Patel S, et al. Computed tomography in spontaneous pneumomediastinum evaluated for suspected esophageal perforation. World J Surg 2025;49:3362–7. <a href="https://doi.org/10.1002/wjs.70158" target="_blank" rel="noopener">doi</a></li>
<li id="ref-5">Hsieh JM, Cheng DT, Scott J, et al. Predictive criteria for oesophageal perforation in patients with pneumomediastinum. Emerg Med J 2026;43:355–9. <a href="https://doi.org/10.1136/emermed-2025-214966" target="_blank" rel="noopener">doi</a></li>
<li id="ref-6">Roby K, Barkach C, Studzinski D, et al. Spontaneous pneumomediastinum is not associated with esophageal perforation in a pediatric population. Clin Pediatr 2023;62:1568–74. <a href="https://doi.org/10.1177/00099228231166997" target="_blank" rel="noopener">doi</a></li>
<li id="ref-7">Dajer-Fadel WL, Argüero-Sánchez R, Ibarra-Pérez C, et al. Systematic review of spontaneous pneumomediastinum: 22 years' data. Asian Cardiovasc Thorac Ann 2014;22:997–1002. <a href="https://doi.org/10.1177/0218492313504091" target="_blank" rel="noopener">doi</a></li>
<li id="ref-8">Vincent SA, Tutman J, Milla S, Acker SN. Vaping-related pneumomediastinum in adolescents. J Pediatr Surg 2026;62:163600. <a href="https://doi.org/10.1016/j.jpedsurg.2026.163600" target="_blank" rel="noopener">doi</a></li>
<li id="ref-9">Hong JJ, Hong SM, Chen XH, et al. CT-guided parasternal drainage for children with tension pneumomediastinum: a case series. BMC Pediatr 2023;23:587. <a href="https://doi.org/10.1186/s12887-023-04417-z" target="_blank" rel="noopener">doi</a></li>
<li id="ref-10">Ivanov IA, Mitev DB, Filipov RA. Surgical management of tension pneumomediastinum in mechanically ventilated COVID-19 patients. Folia Med 2023;65:215–20. <a href="https://doi.org/10.3897/folmed.65.e76658" target="_blank" rel="noopener">doi</a></li>
<li id="ref-11">Zamlout A, Jamahiri B, Jabbour E. Spinnaker-sail sign in full-term neonates: case study and scoping review. BMC Pediatr 2025;25:293. <a href="https://doi.org/10.1186/s12887-025-05641-5" target="_blank" rel="noopener">doi</a></li>
<li id="ref-12">Olafsen-Bårnes K, Kaland MM, Kajo K, et al. Hamman's syndrome after vaginal delivery: case and review. Healthcare 2024;12:1332. <a href="https://doi.org/10.3390/healthcare12131332" target="_blank" rel="noopener">doi</a></li>
<li id="ref-13">Li W, Wang Y, Xu L, Yuan F. High-altitude pulmonary edema combined with spontaneous pneumomediastinum: a case report. Curr Med Imaging 2024;20. <a href="https://doi.org/10.2174/0115734056234694230922101747" target="_blank" rel="noopener">doi</a></li>
<li id="ref-14">Merck Manual Professional. Pulmonary barotrauma. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/injury-during-diving-or-work-in-compressed-air/pulmonary-barotrauma" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-15">Nene RV, Hryniewicki AT, Roderick E, et al. Tension pneumomediastinum from opioid inhalation. Am J Emerg Med 2022;53:281.e5–8. <a href="https://doi.org/10.1016/j.ajem.2021.09.008" target="_blank" rel="noopener">doi</a></li>
<li id="ref-16">Moore Olalla AC, Álvarez Marchán YP, Jiménez Gómez J, et al. Primary pneumomediastinum in pediatric patients. Cir Pediatr 2025;38:123–9. <a href="https://doi.org/10.54847/cp.2025.04.09" target="_blank" rel="noopener">doi</a></li>
<li id="ref-17">Teo YX, Geetha HS, Mishra AK, Lal A. Pneumomediastinum and pneumothorax in ARDS: a narrative review. Mediastinum 2024. <a href="https://doi.org/10.21037/med-23-39" target="_blank" rel="noopener">doi</a></li>
<li id="ref-18">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (paracetamol, ibuprofen, morphine, metronidazole, lignocaine).</li>
<li id="ref-19">Médecins Sans Frontières. Essential drugs (paracetamol, ibuprofen, ceftriaxone, metronidazole). <a href="https://medicalguidelines.msf.org/sites/default/files/pdf/guideline-339-en.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-20">Ministry of Health, Bhutan. Quick Guide to Sepsis Management, 1st ed. 2025.</li>
<li id="ref-21">Piperacillin and tazobactam for injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c5cddf50-e486-4ffb-9bc6-ed67ad6bc154" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-22">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 and National Essential Medicines List 2025 (searched).</li>
<li id="ref-23">Fuhrmann C, Weissenborn M, Salman S. Mediastinal fluid as a predictor for esophageal perforation as the cause of pneumomediastinum. Emerg Radiol 2021;28:233–8. <a href="https://doi.org/10.1007/s10140-020-01841-x" target="_blank" rel="noopener">doi</a></li>
<li id="ref-24">Coker RK, Armstrong A, Church AC, et al. BTS clinical statement on air travel for passengers with respiratory disease. Thorax 2022;77:329–50. <a href="https://doi.org/10.1136/thoraxjnl-2021-218110" target="_blank" rel="noopener">doi</a></li>
<li id="ref-25">Patel V, Carey N, Briatico D, VanHouwelingen L. Management of pediatric patients with spontaneous pneumomediastinum. J Pediatr Surg 2024;59:930–4. <a href="https://doi.org/10.1016/j.jpedsurg.2024.01.043" target="_blank" rel="noopener">doi</a></li>
<li id="ref-26">Ministry of Health, Bhutan. Clinical Orientation Manual, Emergency Medical Services Division, 2018: chapter 8B, paediatric emergencies.</li>
<li id="ref-27">Piperacillin/tazobactam 4 g/0.5 g, United Kingdom product sheet (child 2–12 years). <a href="https://www.medicines.org.uk/emc/product/4726/smpc" target="_blank" rel="noopener">emc</a></li>
</ol>` },

{ id: "qc", title: "Quality check", html: `
${tbl(["Point", "Status"], [
["Read in full or in the relevant part", "<span class='pass'>1–3, 9, 11, 12, 14, 17–22, 24, 26, 27</span>"],
["Read as abstract only", "<span class='flag'>4–8, 10, 13, 15, 16, 23, 25</span>"],
["Strength of evidence", "<span class='flag'>Low</span>. Case series looking back in time; no trial of oxygen, rest, admission or drainage"],
["Doses", "<span class='pass'>Checked in two sources</span>, except piperacillin–tazobactam under 2 years (one label). The daily morphine ceiling is this page's own limit"],
["Practical advice without a source", "<span class='flag'>Return to sport, flying after this condition, high passes, mask pressure in asthma, observation time, follow-up dates</span>"],
["Not found", "<span class='flag'>Bhutan rate, how often the Hamman sign is heard, a flying rule for this condition, a guideline for the tension form</span>"]], "qc")}
` }
]});
