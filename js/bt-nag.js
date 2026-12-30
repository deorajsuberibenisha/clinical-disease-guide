/* Bhutan guidelines: National Antibiotic Guideline, 3rd edition 2018. Our own summary; pg = printed page, pdf = page in the PDF (printed + 2) */
(function () {
const topics = [
{ id: "rules", pg: "3–10", pdf: 6, t: "Before you write an antibiotic",
  one: ["Ask first: **is this really a bacterial infection?** Then give the narrowest drug that works, in the full dose, for the shortest time that cures."],
  b: [
    ["do", "Six steps", ["Decide if it is bacterial. Most sore throats, coughs and watery diarrhoea are not", "Ask about allergy, pregnancy, kidneys and other drugs", "**Send the culture before the first dose** in any serious infection", "Choose from the tables here", "Review at 48–72 hours: stop, narrow, or change to tablets", "Write the stop date"]],
    ["tb", "Three groups of antibiotic", ["Group", "Meaning", "Examples"], [
      ["**Access**", "First choice for common infections", "Amoxicillin, ampicillin, cloxacillin, cefazolin, gentamicin, doxycycline, co-trimoxazole"],
      ["**Watch**", "Resistance builds quickly. Use for the listed illnesses only", "Ceftriaxone, ciprofloxacin, vancomycin, piperacillin-tazobactam, meropenem"],
      ["**Reserve**", "Last resort", "Polymyxin B, colistin"]]],
    ["tb", "\"Allergic to penicillin\": what happened?", ["The story", "What to do"], [
      ["Within 1 hour: hives, swelling, wheeze or collapse", "**No penicillin and no other beta-lactam**, says this guideline"],
      ["Later rash, not severe", "Caution only, not a complete ban"],
      ["Rash with amoxicillin in a viral illness", "Predicts little. Ask in detail and write it down"]]],
    ["s", "Safety points worth knowing", ["**Gentamicin, amikacin:** once a day is as good and kinder to kidneys, but not proven in pregnancy or burns. Hearing loss can be permanent", "**Vancomycin:** drip over at least 1 hour, or the skin flushes and BP falls", "**Doxycycline:** not under 8 years or after 18 weeks of pregnancy. Drink a full glass of water and stay upright for 30 minutes", "**Ciprofloxacin:** weak against streptococci, so a poor choice for the lungs. Tendon damage, more with steroids and age", "**Metronidazole:** no alcohol. Tablets work as well as the drip if the patient can swallow", "**Chloramphenicol:** never in newborns. Rarely stops the bone marrow for good", "**Nitrofurantoin:** not in newborns; care with weak kidneys and G6PD deficiency"]]],
  cmp: [
    ["Penicillin allergy and cephalosporins", "3–6% react to both; avoid all beta-lactams after an immediate reaction", "WHO AWaRe 2022: under 2% react to both, and most patients can take a cephalosporin", "After anaphylaxis still avoid one with a similar side chain, such as cefalexin after amoxicillin. Ask a senior", "diff", ["aware22"]],
    ["The three groups", "Uses the 2017 list, where ceftriaxone, ciprofloxacin and azithromycin also count as Access for some illnesses", "WHO AWaRe 2022 keeps all three in **Watch**", "Think twice before each of them", "diff", ["aware22"]]] },

{ id: "a-brain", pg: "16–18", pdf: 18, t: "Adults: meningitis and brain infection", h: "What the guideline says",
  one: ["Suspected meningitis: **antibiotic now, with dexamethasone just before it.** Use **ceftriaxone 2 g every 12 hours**. The 1 g printed in this 2018 guideline is half the dose used everywhere else, including Bhutan's own newer guides."],
  b: [
    ["dose", "Meningitis, cause not known", [
      ["Benzylpenicillin + gentamicin", [["Benzylpenicillin", "4 MU IV every 4 h"], ["Gentamicin", "3 mg/kg IV once a day (see the print error below)"]], "First choice in 2018"],
      ["or ceftriaxone + vancomycin", [["Ceftriaxone", "**2 g IV every 12 h** (2018 prints 1 g)"], ["Vancomycin", "15 mg/kg IV every 6–8 h (45–60 mg/kg in 24 hours)"], ["Over 50 years", "add ampicillin 2 g IV every 4 h for Listeria"]], "Cefotaxime 2 g every 6 h is the other choice"],
      ["Dexamethasone", [["Adult", "10 mg IV every 6 h for 4 days"]], "Start 20 minutes before the first antibiotic"]]],
    ["tb", "When the germ is known", ["Germ", "Drug", "Days"], [
      ["Pneumococcus", "Benzylpenicillin 4 MU every 4 h, or ceftriaxone", "10–14"], ["Meningococcus", "The same", "7"], ["Haemophilus", "Ampicillin 2 g every 4 h, or ceftriaxone", "7"], ["Listeria", "Ampicillin 2 g every 4 h", "21 or more"], ["Gram-negative rods", "Cefotaxime 2 g every 6 h, or ceftriaxone", "21"], ["Pseudomonas", "Ciprofloxacin 400 mg every 8 h, or ceftazidime 2 g every 8 h", "21"], ["Staphylococcus", "Cloxacillin 2 g every 4 h. MRSA: vancomycin 15 mg/kg every 12 h", "7–10"]]],
    ["s", "Protect close contacts of meningococcus", ["Rifampicin 600 mg by mouth every 12 h for 2 days, **or** ciprofloxacin 500 mg once, **or** ceftriaxone 250 mg IM once", "Also give it to the patient if they were treated only with penicillin"]],
    ["tb", "Other brain infections", ["Illness", "Drug", "How long"], [
      ["Encephalitis", "Aciclovir 10 mg/kg IV every 8 h, each over 1 hour", "14–21 days"],
      ["Brain abscess", "Benzylpenicillin 4 MU every 4 h + metronidazole 1 g, then 500 mg every 8 h. Or ceftriaxone + metronidazole", "4–8 weeks, and call a surgeon"],
      ["After brain surgery or head injury", "Vancomycin 15 mg/kg every 12 h + ceftazidime 2 g every 8 h, or meropenem 2 g every 8 h", "By response"],
      ["Cryptococcus", "Liposomal amphotericin B 3–4 mg/kg once a day, then long-term fluconazole", "6–8 weeks"],
      ["Pork tapeworm cysts", "Albendazole 400 mg every 12 h, with prednisolone 1 mg/kg from the day before, for 10 days", "15–30 days"]]]],
  cmp: [
    ["Ceftriaxone in meningitis", "**1 g** every 12 hours", "**2 g** every 12 hours: WHO AWaRe 2022, and also Bhutan's STG 2024 and sepsis guide 2025", "Always 2 g every 12 hours", "diff", ["aware22", "btstg24", "btsep25"]],
    ["Dexamethasone", "10 mg every 6 hours for 4 days", "WHO: 0.15 mg/kg every 6 hours", "The same for a 65 kg adult", "same", ["aware22"]],
    ["First choice", "Benzylpenicillin with gentamicin", "WHO: ceftriaxone or cefotaxime first", "Start ceftriaxone if you have it", "diff", ["aware22"]]],
  flag: ["Gentamicin is printed as **\"3 mg\"** a day. It must be 3 mg **per kg**, as in the heart table.", "Vancomycin is printed as 45–60 mg/kg \"every 24 hours\". That is the total for the day, to be divided."] },

{ id: "a-heart", pg: "13–16", pdf: 15, t: "Adults: endocarditis and rheumatic fever", h: "What the guideline says",
  one: ["**Three blood cultures, 10 mL each, before any antibiotic.** Then treat for weeks, not days, with a heart specialist."],
  b: [
    ["dose", "Native valve, cultures awaited", [
      ["Ampicillin", [["Adult", "2 g IV every 4 h (or benzylpenicillin 3 MU every 4 h)"]], ""],
      ["+ cloxacillin", [["Adult", "2 g IV every 4 h"]], ""],
      ["+ gentamicin", [["Adult", "3 mg/kg IV once a day, **stop after 14 days**"]], "Whole course 4–6 weeks"]]],
    ["tb", "When the germ is known", ["Germ", "Drug", "Weeks"], [
      ["Streptococcus", "Benzylpenicillin 4 MU every 4 h + gentamicin 3 mg/kg once a day for 2 weeks. Or ceftriaxone 1 g every 12 h + gentamicin", "2–4"],
      ["Streptococcus, penicillin resistant", "Ceftriaxone 1 g every 12 h, or vancomycin 15 mg/kg every 12 h; each + gentamicin", "4–6"],
      ["Enterococcus", "Ampicillin 2 g every 4 h + gentamicin 3 mg/kg once a day for 2 weeks", "4–6"],
      ["Enterococcus, penicillin resistant", "Vancomycin 15 mg/kg every 12 h + gentamicin 3 mg/kg once a day. **Both harm the kidney:** creatinine and drug levels", "6"],
      ["Enterococcus, high gentamicin resistance", "Ampicillin 2 g every 4 h + ceftriaxone 1 g every 12 h", "6"],
      ["Staphylococcus, left side", "Cloxacillin 2 g every 4 h, or cefazolin 2 g every 8 h. MRSA: vancomycin 15 mg/kg every 12 h", "6"],
      ["Staphylococcus, right side", "Cloxacillin 2 g every 4 h. MRSA: vancomycin", "2; MRSA 6"],
      ["HACEK group", "Ceftriaxone 1 g every 12 h", "4"],
      ["New valve, under 1 year", "Vancomycin 15 mg/kg every 12 h + gentamicin 3 mg/kg once a day for 2 weeks + rifampicin 300 mg every 8 h, started after 3 days", "6–8"]]],
    ["tb", "Cultures stay negative", ["Think of", "Drug", "How long"], [
      ["Brucella", "Doxycycline 200 mg once a day + co-trimoxazole 960 mg every 12 h + rifampicin 300–600 mg once a day", "3–6 months or more"],
      ["Q fever, Whipple", "Doxycycline + hydroxychloroquine 200–600 mg once a day", "18 months or more"],
      ["Bartonella", "Doxycycline 100 mg every 12 h + gentamicin 3 mg/kg once a day for 2 weeks", "4 weeks"]]],
    ["dose", "Rheumatic fever", [
      ["Treat the attack", [["Benzathine penicillin", "1.2 MU deep IM once"], ["or penicillin V", "500 mg by mouth every 6 h for 10 days"]], "Allergic: erythromycin"],
      ["Prevent the next attack", [["Over 27 kg", "benzathine penicillin 1.2 MU IM **every 3 weeks**"], ["Under 27 kg", "0.6 MU IM"], ["or tablets", "penicillin V 250 mg every 12 h, or erythromycin 250 mg every 12 h"]], ""]]],
    ["tb", "How long to prevent", ["Heart", "Continue for"], [["No carditis", "5 years or until 21, whichever is longer"], ["Carditis, valves now normal", "10 years or until 21, whichever is longer"], ["Damaged valve", "10 years or until 40; often for life"]]]],
  cmp: [
    ["Staphylococcus, own valve", "Cloxacillin 2 g every 4 hours, or cefazolin 2 g every 8 hours, for 6 weeks", "MSD Manual: oxacillin 2 g every 4 hours, or cefazolin 2 g every 8 hours, for 6 weeks", "No real difference", "same", ["msdie"]]],
  flag: ["**Amoxicillin by mouth 25–50 mg/kg every 4 hours** is printed as a choice for streptococcal endocarditis. This would be 150–300 mg/kg a day. We left it out: use the IV drugs.", "Under 27 kg, benzathine penicillin is every **4** weeks in the adult table and every **3** weeks in the child table.", "Gentamicin for Bartonella is printed \"3 mg\", without /kg."] },

{ id: "a-chest", pg: "32–37", pdf: 34, t: "Adults: pneumonia and chest infection", h: "What the guideline says",
  one: ["At home and otherwise well: **doxycycline**. In the ward: **ampicillin plus doxycycline**. In intensive care: **ceftriaxone plus a macrolide**. Never ciprofloxacin alone for the lungs."],
  b: [
    ["tb", "Pneumonia from home", ["Patient", "First choice", "Other choice", "Days"], [
      ["Out-patient, healthy", "Doxycycline 100 mg every 12 h", "–", "5"],
      ["Out-patient, other illness", "Amoxicillin 1 g every 8 h + doxycycline 100 mg every 12 h", "–", "7"],
      ["Ward", "Ampicillin 1 g IV every 8 h + doxycycline 200 mg, then 100 mg a day", "Ceftriaxone 1 g every 12 h + doxycycline", "7"],
      ["Intensive care", "Ceftriaxone 1 g IV every 12 h + erythromycin 500 mg every 6 h", "Piperacillin-tazobactam 4.5 g every 6 h", "–"]]],
    ["tb", "Pneumonia that began in hospital", ["Patient", "First choice", "Other choice"], [
      ["Low risk", "Ceftriaxone 1 g every 12 h + gentamicin 5 mg/kg once a day", "Piperacillin-tazobactam 4.5 g every 6 h"],
      ["MRSA likely", "Ceftazidime 2 g every 8 h + vancomycin 15 mg/kg every 12 h", "Piperacillin-tazobactam + vancomycin"],
      ["Very ill, or IV antibiotics in the last 90 days, or on a ventilator", "Piperacillin-tazobactam 4.5 g every 6 h + gentamicin 5 mg/kg once a day", "Meropenem 1 g every 8 h + amikacin 15 mg/kg once a day"]]],
    ["s", "How long in hospital pneumonia", ["7 days; on a ventilator 7–14 days", "Add vancomycin if MRSA is suspected or grown"]],
    ["tb", "Pus and other chest infection", ["Illness", "First choice", "Other choice", "How long"], [
      ["Lung abscess", "Ampicillin 1 g every 6 h + metronidazole 500 mg every 8 h", "Ceftriaxone 1 g every 12 h + metronidazole", "4–6 weeks. Think of a drain if 6–8 cm or more"],
      ["Fluid beside pneumonia", "Ampicillin 1 g every 6 h + metronidazole 500 mg every 8 h", "Ceftriaxone 1 g every 12 h + metronidazole", "7 days"],
      ["Empyema (pus) from home", "The same, **and drain it**", "Ceftriaxone 1 g every 12 h + metronidazole 500 mg IV or 400 mg by mouth every 8 h", "2–4 weeks"],
      ["Bronchiectasis flare, home", "Amoxicillin 1 g every 8 h + doxycycline 100 mg every 12 h", "–", "14 days; send sputum"],
      ["Bronchiectasis flare, ward", "Ampicillin 1 g every 6 h + doxycycline", "Ceftriaxone 1 g every 12 h + doxycycline", "14 days"]]],
    ["tb", "Fluid or pus that began in hospital", ["Patient", "First choice", "Other choice"], [
      ["Low risk", "Ceftriaxone 1 g every 12 h + gentamicin 5 mg/kg once a day", "Piperacillin-tazobactam 4.5 g every 6 h"],
      ["MRSA likely", "Ceftazidime 2 g every 8 h + vancomycin 15 mg/kg every 12 h", "Piperacillin-tazobactam + vancomycin"],
      ["High risk of death, or IV antibiotics in the last 90 days", "Piperacillin-tazobactam 4.5 g every 6 h + gentamicin 5 mg/kg once a day", "Meropenem 1 g every 8 h + amikacin 15 mg/kg once a day"]]],
    ["s", "With this table", ["**Fluid, not pus:** add metronidazole 500 mg every 8 h to the first choice in the first two rows", "Third row: add vancomycin 15 mg/kg every 12 h if MRSA is suspected or grown", "Printed length: 7 days. **Pus needs a drain and usually longer**: see the warning below"]],
    ["s", "COPD flare", ["Antibiotic only with signs of infection: sputum more **purulent**, more sputum, more breathless", "Doxycycline 200 mg, then 100 mg a day, for 5 days", "Heart, liver or kidney disease, diabetes, or recent antibiotics: ampicillin 1 g IV every 8 h + doxycycline, 7 days"]],
    ["s", "Acute bronchitis", ["Mostly viral. No antibiotic for a healthy adult"]]],
  cmp: [
    ["Length for simple pneumonia", "5–7 days", "WHO AWaRe 2022: 5 days", "Stop at 5 days if fever has gone and the patient is stable", "diff", ["aware22"]],
    ["Mild pneumonia", "Doxycycline first", "WHO: amoxicillin 1 g every 8 hours first; doxycycline is the second choice", "Doxycycline also covers scrub typhus, which matters in Bhutan", "diff", ["aware22"]],
    ["Severe pneumonia", "Ceftriaxone 1 g every 12 hours + erythromycin", "WHO: ceftriaxone 2 g once a day + clarithromycin 500 mg every 12 hours", "The same amount of ceftriaxone a day", "same", ["aware22"]],
    ["Piperacillin-tazobactam", "4.5 g every 6 hours", "Bhutan's 2025 sepsis guide: 4.5 g every 8 hours, each over 4 hours", "Follow the newer guide if you can run a long drip", "diff", ["btsep25"]]],
  flag: ["**Empyema that began in hospital is printed with 7 days** (page 36), but empyema from home with 2–4 weeks. Pus needs the longer time. Let the drain, the fever and the X-ray decide, with a specialist.", "Ciprofloxacin alone is printed as the other choice for pneumonia with other illness, but the same guideline says it is poor for the lungs (page 9).", "Ciprofloxacin for bronchiectasis is printed **500 mg IV**. The IV dose is 400 mg."] },

{ id: "a-ent", pg: "27–29, 37–38", pdf: 29, t: "Adults: throat, ear, teeth and eye", h: "What the guideline says",
  one: ["**Most sore throats and sinus infections need no antibiotic.** For the mouth, scaling, drainage or taking out the tooth cures; the antibiotic only helps."],
  b: [
    ["tb", "Throat, ear and sinus", ["Illness", "First choice", "Other choice", "Days"], [
      ["Sore throat, bacteria likely", "Amoxicillin 500 mg every 8 h, or penicillin V 500 mg every 12 h", "Erythromycin 500 mg every 6 h", "10"],
      ["Sinusitis", "Amoxicillin 500 mg every 8 h", "Co-amoxiclav 625 mg every 8 h", "5"],
      ["Middle ear, acute", "Amoxicillin 500 mg every 8 h", "Erythromycin 500 mg every 6 h", "5"],
      ["Ear canal", "Amoxicillin 500 mg every 8 h, or penicillin V 500 mg every 6 h", "Erythromycin 500 mg every 6 h", "5"],
      ["Diphtheria", "Benzylpenicillin 1 MU IV every 6 h, then penicillin V 250 mg every 6 h. **Antitoxin too**", "–", "14"]]],
    ["s", "Sinusitis: antibiotic only if", ["Over 7 days with pus from the nose and pain over the sinus or upper teeth", "Severe from the start: over 39 °C for more than 3 days", "Better, then worse again"]],
    ["red", "Epiglottitis: drooling, muffled voice, sitting forward", ["**Do not look in the throat.** Call for help to protect the airway", "Ampicillin 1 g IV every 6 h **or** chloramphenicol 500 mg IV every 6 h; other choice cefotaxime 1 g IV every 8 h, for 5–7 days"]],
    ["tb", "Teeth and mouth, all 5 days", ["Illness", "First choice", "Other choice"], [
      ["Spreading dental infection", "Amoxicillin 500 mg every 8 h, + metronidazole 400 mg every 8 h if worse than mild", "Erythromycin 500 mg every 6 h instead of amoxicillin"],
      ["Wisdom tooth gum, gum disease", "Amoxicillin 500 mg every 8 h + metronidazole 400 mg every 8 h", "Doxycycline 100 mg every 12 h"],
      ["Tooth abscess", "**Drain it**; amoxicillin 500 mg every 8 h", "Cloxacillin 500 mg every 6 h"],
      ["Painful ulcers of the gums", "Metronidazole 400 mg every 8 h + chlorhexidine 0.2% mouthwash", "Doxycycline"],
      ["Face cellulitis", "Amoxicillin 500 mg every 8 h, or cloxacillin 500 mg every 6 h", "Cefalexin 500 mg every 8 h"]]],
    ["tb", "Eye", ["Illness", "First choice", "How long"], [
      ["Conjunctivitis", "Chloramphenicol drops every 2 h if severe, then every 6 h", "5–7 days"],
      ["Corneal ulcer, mild", "Ciprofloxacin drops every 2 h, then less often", "48 hours after healing"],
      ["Corneal ulcer, severe", "Moxifloxacin 0.5% drops: every 15 minutes for 6 hours, then every 30 minutes; day 3 hourly; days 4–14 every 4 h. **Refer to the eye doctor**", "Most 21 days"],
      ["Corneal ulcer, fungus suspected or proven", "**Add** fluconazole 0.3% drops every 1–8 h by severity. **Refer to the eye doctor**", "By the eye doctor"],
      ["Herpes of the eye", "Aciclovir ointment 5 times a day", "14 days, or 3 days after healing"]]],
    ["dose", "Before dental work in a high-risk heart", [
      ["Amoxicillin", [["Adult", "2 g by mouth once, 30–60 minutes before"]], "Other choice: cefalexin 2 g"]]]],
  cmp: [
    ["Length for sore throat", "10 days", "WHO AWaRe 2022: 10 days where rheumatic fever is common, 5 days where it is rare", "Keep 10 days in Bhutan: rheumatic heart disease is still seen", "same", ["aware22"]]],
  flag: ["For endocarditis prevention the guideline gives amoxicillin **2 g once** before dental work (page 29), but **3 g before and 3 g after** for throat procedures (page 66). The 2 g single dose is the current one."] },

{ id: "a-belly", pg: "19–21, 24–25", pdf: 21, t: "Adults: belly infection and diarrhoea", h: "What the guideline says",
  one: ["Belly infection: **ampicillin, gentamicin and metronidazole**, and call the surgeon early. Diarrhoea: **fluids first**; most patients need no antibiotic."],
  b: [
    ["dose", "The three drugs for the belly", [
      ["Ampicillin", [["Adult", "1 g IV every 6 h"]], ""], ["+ gentamicin", [["Adult", "5 mg/kg IV once a day"]], ""], ["+ metronidazole", [["Adult", "7.5 mg/kg IV every 8 h (usually 500 mg)"]], ""]]],
    ["tb", "By illness", ["Illness", "First choice", "Other choice", "Days"], [
      ["Appendicitis", "All three", "Cefazolin 1 g every 8 h + metronidazole. Burst: by culture", "One dose before surgery; 5–7 days if no operation or if burst"],
      ["Gall bladder infection", "Ampicillin + gentamicin", "Ceftriaxone 1 g every 12 h. Severe: ciprofloxacin 400 mg IV every 12 h + metronidazole", "5–7"],
      ["Bile duct infection", "Ampicillin + gentamicin. Long blockage: add metronidazole", "Ceftriaxone 1 g every 12 h + metronidazole", "5–7, **and drain it**"],
      ["Perforated duodenal ulcer", "All three", "Ceftriaxone 1 g every 12 h + metronidazole", "Until eating; then treat Helicobacter"],
      ["Blocked bowel", "All three", "By culture", "5–7"],
      ["Bowel injury, blunt", "Ampicillin", "Cefazolin 1 g every 8 h", "5–7"],
      ["Bowel injury, penetrating", "Ampicillin + metronidazole", "Ceftriaxone 1 g every 12 h + metronidazole", "5–7"],
      ["Diverticulitis, severe", "All three (metronidazole 400 mg by mouth every 12 h)", "Ciprofloxacin 400 mg IV every 12 h + metronidazole", "5–7"],
      ["Infected pancreas", "Piperacillin-tazobactam 4.5 g every 6 h", "Imipenem 1 g every 8 h", "–"],
      ["Liver abscess, bacterial", "Ciprofloxacin 400 mg IV every 12 h + metronidazole", "Ceftriaxone 1 g every 12 h + metronidazole", "4–6 weeks"],
      ["Liver abscess, amoebic", "Metronidazole 7.5 mg/kg every 8 h for 10 days, then diloxanide 500 mg every 8 h", "–", "10 + 10"],
      ["Infected ascites", "Ceftriaxone 1 g IV every 12 h", "Ampicillin 500 mg every 8 h + gentamicin", "7–10"],
      ["Typhoid", "Ampicillin 1 g IV every 6 h", "Ceftriaxone 1 g IV every 12 h", "10–14; send blood culture"]]],
    ["tb", "Diarrhoea: only when needed", ["Cause", "First choice", "Other choice", "Days"], [
      ["Cholera", "Doxycycline 300 mg once", "Ciprofloxacin 1 g once", "1"],
      ["Cholera, pregnant", "Erythromycin 12.5 mg/kg every 6 h", "–", "3"],
      ["Blood in stool", "Norfloxacin 400 mg every 12 h", "Ciprofloxacin 500 mg every 12 h", "3"],
      ["Traveller’s diarrhoea, mild", "Norfloxacin 400 mg once", "–", "1 dose"],
      ["Traveller’s diarrhoea, severe or with blood", "Norfloxacin 400 mg every 12 h", "Ciprofloxacin 500 mg every 12 h", "3"],
      ["Grown: Yersinia or E. coli", "Co-trimoxazole 960 mg every 12 h", "Norfloxacin 400 mg or ciprofloxacin 500 mg every 12 h", "5"],
      ["Grown: Campylobacter", "Norfloxacin 400 mg every 12 h", "Erythromycin 500 mg every 6 h", "5"],
      ["Grown: Salmonella or Shigella", "Amoxicillin 500 mg every 8 h, or co-trimoxazole 960 mg every 12 h", "Ceftriaxone 2 g IV every 12 h", "5–7; 14 if the blood culture is positive"],
      ["Giardia", "Metronidazole 400 mg every 8 h, or 2 g a day for 3 days", "–", "5"],
      ["Amoebic dysentery", "Metronidazole 800 mg every 8 h", "–", "7–10"],
      ["Clostridioides difficile", "Metronidazole 400 mg every 8 h", "Vancomycin 125 mg **by mouth** every 6 h", "10–14"]]],
    ["dose", "Helicobacter pylori, 14 days", [
      ["All three together", [["Omeprazole", "20 mg every 12 h"], ["Amoxicillin", "1 g every 12 h"], ["Clarithromycin", "500 mg every 12 h (or metronidazole 400 mg every 12 h)"]], ""]]],
    ["s", "Bleeding varices with cirrhosis", ["Norfloxacin 400 mg every 12 h, or ceftriaxone 1 g IV, for 5 days"]]],
  cmp: [
    ["Typhoid", "Ampicillin first, 10–14 days", "WHO AWaRe 2022: ciprofloxacin only where resistance is low; otherwise **azithromycin** 1 g, then 500 mg a day (7 days), or **ceftriaxone 2 g** a day if severe (10 days)", "In Thimphu in 2016 only half of 8 typhoid germs responded to ciprofloxacin; 88% to ceftriaxone or ampicillin. Follow the culture", "diff", ["aware22"]],
    ["Cholera", "Doxycycline 300 mg once", "WHO: azithromycin 1 g once is listed first; doxycycline 300 mg once is also accepted", "Either. Azithromycin suits pregnancy", "diff", ["aware22"]],
    ["Ceftriaxone in the belly", "1 g every 12 hours", "WHO: 2 g once a day", "The same amount, one drip less", "same", ["aware22"]],
    ["Length after a cured source", "5–7 days", "WHO: 5 days in most cases", "Stop at 5 days if well", "diff", ["aware22"]]],
  flag: ["Ciprofloxacin for severe gall bladder infection is printed **500 mg IV**. The IV dose is 400 mg.", "Diverticulitis prints gentamicin 7.5 mg/kg; every other belly infection prints 5 mg/kg.", "Imipenem is printed \"8QH\". It must mean every 8 hours."] },

{ id: "a-urine", pg: "21–23, 38–39", pdf: 40, t: "Adults: urine and sexual infections", h: "What the guideline says",
  one: ["Simple bladder infection: **nitrofurantoin**. Fever or loin pain means the kidney: nitrofurantoin does not work there. For sexual infections, **treat the partner too**."],
  b: [
    ["tb", "Urine", ["Illness", "First choice", "Other choice", "Days"], [
      ["Bladder, woman", "Nitrofurantoin 100 mg every 6 h", "Co-trimoxazole 960 mg every 12 h for 3 days, or cefalexin 500 mg every 12 h", "7"],
      ["Bladder, man", "Co-trimoxazole 960 mg every 12 h", "Ciprofloxacin 500 mg every 12 h", "7; 14 if the prostate is involved"],
      ["Kidney, simple", "Ciprofloxacin 500 mg every 12 h", "–", "10"],
      ["Kidney, complicated", "Ceftriaxone 1 g IV once a day", "Piperacillin-tazobactam 4.5 g every 6 h", "7–10"],
      ["Prostate, mild", "Co-trimoxazole 960 mg every 12 h", "–", "14"],
      ["Prostate, severe", "Ampicillin 2 g IV every 6 h + gentamicin 5 mg/kg once a day", "Ceftriaxone 1 g IV every 12 h", "14"],
      ["Prostate, chronic", "Co-trimoxazole 960 mg every 12 h, or norfloxacin 400 mg every 12 h", "Ciprofloxacin 500 mg every 12 h, or doxycycline 100 mg every 12 h", "4 weeks"]]],
    ["tb", "Sexual and genital infection", ["Illness", "First choice", "Other choice", "Days"], [
      ["Gonorrhoea", "Ceftriaxone 250 mg IM once. **Add azithromycin 1 g** (STG 2024)", "–", "1"],
      ["Chlamydia", "Doxycycline 200 mg, then 100 mg every 12 h", "Erythromycin 500 mg every 6 h", "7"],
      ["Pelvic infection", "Ceftriaxone 250 mg IM once + metronidazole 400 mg every 12 h + doxycycline 100 mg every 12 h", "Pregnant: ceftriaxone + erythromycin 500 mg every 6 h, 7 days", "14"],
      ["Testis and epididymis", "Ceftriaxone 250 mg IM once + doxycycline 100 mg every 12 h", "Ciprofloxacin 500 mg every 12 h + doxycycline", "7"],
      ["Trichomonas", "Metronidazole 2 g once, or 400 mg every 12 h", "–", "1, or 5–7"],
      ["Bacterial vaginosis", "Metronidazole 400 mg every 12 h", "2 g once, not in pregnancy", "7"],
      ["Thrush", "Clotrimazole pessary 100 mg nightly", "Fluconazole 150 mg once, not in pregnancy", "7"],
      ["Chancroid", "Erythromycin 500 mg every 6 h", "Ceftriaxone 250 mg IM once", "7"],
      ["Donovanosis", "Doxycycline 100 mg every 12 h", "Co-trimoxazole 960 mg every 12 h", "21 or more"]]],
    ["tb", "Syphilis", ["Stage", "First choice", "Penicillin allergy"], [
      ["Under 2 years", "Benzathine penicillin 2.4 MU IM once, half in each side", "Doxycycline 100 mg every 12 h, 14 days"],
      ["Over 2 years or not known", "2.4 MU IM weekly for 3 weeks", "Doxycycline 100 mg every 12 h, 30 days"],
      ["Brain", "Benzylpenicillin 4 MU IV every 6 h, 14 days", "Doxycycline 100 mg every 8 h, 30 days"]]],
    ["p", "Syphilis of the brain: steroid", "The guideline adds **prednisolone 20 mg every 12 h**, from 2 days before the antibiotic until 48 hours after its start. It lowers the risk of a fever reaction when the germs die."],
    ["red", "Syphilis in pregnancy", ["In penicillin allergy the guideline offers erythromycin 500 mg every 6 h. But its newborn pages count erythromycin or azithromycin as **not enough treatment for the baby**", "So ask a specialist about her penicillin allergy, and **examine and treat the newborn**"]]],
  cmp: [
    ["Nitrofurantoin", "100 mg every 6 hours for 7 days", "WHO AWaRe 2022: **50 mg every 6 hours**, or 100 mg slow-release every 12 hours, for 5 days", "Half the dose works and upsets the stomach less", "diff", ["aware22"]],
    ["Kidney infection", "Ciprofloxacin 10 days", "WHO: 7 days", "7 days if the patient recovers quickly", "diff", ["aware22"]],
    ["Gonorrhoea", "Ceftriaxone 250 mg alone; ciprofloxacin as the other choice", "WHO AWaRe and Bhutan's STG 2024: ceftriaxone 250 mg **plus azithromycin 1 g**. Neither lists ciprofloxacin", "Do not use ciprofloxacin. In Thimphu in 2016 ceftriaxone worked against 99%", "diff", ["aware22", "btstg24"]],
    ["Syphilis", "Benzathine penicillin 2.4 MU", "WHO: the same", "No difference", "same", ["aware22"]]] },
{ id: "a-obs", pg: "26, 65–66", pdf: 28, t: "Pregnancy, birth and after birth", h: "What the guideline says", 
  one: ["Fever after birth or abortion is an emergency: **three IV drugs, and empty the uterus early** if tissue is left inside."],
  b: [
    ["dose", "Sepsis after birth, infected waters, infection after pelvic surgery", [
      ["Ampicillin", [["Adult", "1 g IV every 6 h"]], ""], ["+ metronidazole", [["Adult", "500 mg IV every 8 h"]], ""], ["+ gentamicin", [["Adult", "5 mg/kg IV. Printed as one dose"]], "IV for 48 hours, then tablets for 5–7 days"]]],
    ["tb", "Other infections", ["Illness", "First choice", "Other choice", "Days"], [
      ["Urine infection in pregnancy", "Nitrofurantoin 50–100 mg every 6 h, or amoxicillin 500 mg every 8 h", "Cefalexin 500 mg every 8 h", "5; repeat the culture twice after"],
      ["After abortion, mild", "Amoxicillin 500 mg every 8 h + metronidazole 500 mg every 8 h", "Doxycycline 100 mg every 12 h", "5–7"],
      ["After abortion, septic", "Ampicillin 1 g IV every 6 h + metronidazole 500 mg IV every 8 h", "Ceftriaxone 1 g IV every 12 h + metronidazole", "5–7, and operate early"]]],
    ["tb", "To prevent infection", ["Situation", "Give"], [
      ["Caesarean", "Cefazolin **2 g IV before the cut** (over 120 kg: 3 g)"],
      ["No cefazolin", "Metronidazole 500 mg IV + gentamicin 5 mg/kg IV"],
      ["Third or fourth degree tear", "Amoxicillin 500 mg every 8 h + metronidazole 400 mg every 12 h, 5 days"],
      ["Normal birth, small tear, episiotomy, vacuum or forceps", "None, says this guideline"],
      ["Evacuation of the uterus", "Doxycycline 100 mg 1 hour before and 200 mg 2 hours after"],
      ["Evacuation while breastfeeding", "Azithromycin 1 g 1 hour before, + metronidazole 500 mg every 12 h for 5 days"]]],
    ["red", "Drugs to avoid", ["Doxycycline after 18 weeks of pregnancy", "Fluconazole by mouth", "Metronidazole 2 g as one dose", "Ciprofloxacin, unless nothing else will do"]]],
  cmp: [
    ["Sepsis after birth: gentamicin", "5 mg/kg, printed as one dose", "Bhutan's STG 2024: 80 mg every 8 hours with ampicillin and metronidazole", "Continue gentamicin while she is septic, and check creatinine", "diff", ["btstg24"]],
    ["Drug for caesarean", "Cefazolin 2 g once", "WHO AWaRe 2022 also uses cefazolin 2 g once for surgery", "One dose, before the cut", "same", ["aware22"]]],
  flag: ["Page 8 says once-daily gentamicin is not proven in pregnancy, but it is used here after birth and for caesarean."] },

{ id: "a-skin", pg: "10–13, 29–32", pdf: 31, t: "Adults: skin, bone, joint and bites", h: "What the guideline says",
  one: ["Skin, bone and joint: think **staphylococcus, so cloxacillin**. Pain far worse than the skin looks means flesh-eating infection: **surgeon now**."],
  b: [
    ["tb", "Skin", ["Illness", "First choice", "Other choice", "Days"], [
      ["Impetigo", "Penicillin V 500 mg every 6 h. Blisters: cloxacillin 500 mg every 6 h", "Erythromycin 500 mg every 6 h", "7"],
      ["Boil", "**Open it.** Cloxacillin 500 mg every 6 h if spreading", "Cefalexin 500 mg every 8 h", "5"],
      ["Erysipelas", "Penicillin V 500 mg every 6 h", "Erythromycin 500 mg every 6 h", "7–10"],
      ["Cellulitis", "Cloxacillin 500 mg every 6 h", "Cefalexin 500 mg every 6 h", "7"],
      ["Skin infection needing IV drugs", "Cloxacillin 2 g IV every 6 h", "By culture", "5–7"],
      ["Gas gangrene", "Ceftriaxone 2 g IV every 12 h. **Surgeon now**", "–", "5–7"],
      ["Diabetic foot", "**By culture**", "–", "–"],
      ["Acne, moderate or severe", "Doxycycline 100 mg a day", "Erythromycin 500 mg every 12 h", "3 months or more"]]],
    ["dose", "Flesh-eating infection: operate, and give all three", [
      ["Benzylpenicillin", [["Adult", "2.4 MU IV every 6 h"]], ""], ["+ metronidazole", [["Adult", "7.5 mg/kg IV every 8 h"]], ""], ["+ gentamicin", [["Adult", "5 mg/kg IV once a day"]], ""],
      ["Other choice", [["Meropenem", "1 g IV every 8 h"], ["+ clindamycin", "600–900 mg IV every 8 h"], ["+ vancomycin", "15 mg/kg IV every 6–8 h"]], "The stronger cover"]]],
    ["tb", "Bites", ["Bite", "Give", "Also"], [
      ["Dog, cat, other animal", "Penicillin V 500 mg every 6 h + metronidazole 500 mg every 8 h, 5–7 days", "**Wash 15 minutes. Rabies and tetanus**"],
      ["Human", "The same", "Hepatitis B, C and HIV risk"],
      ["Snake", "Only if infection is likely: amoxicillin 500 mg every 8 h", "Antivenom if there are signs"]]],
    ["tb", "Bone and joint", ["Illness", "First choice", "Other choice", "How long"], [
      ["Bone infection, joint infection", "Cloxacillin 2 g IV every 6 h", "Cefazolin 2 g IV every 8 h", "4–6 weeks, IV then by mouth"],
      ["Immediate penicillin allergy, or MRSA", "Vancomycin 1 g IV every 12 h", "MRSA: co-trimoxazole 960 mg every 12 h + rifampicin 600 mg once a day", "4–6 weeks"],
      ["Gonococcal arthritis", "Ceftriaxone 1 g IV every 12 h", "–", "7 days or more"],
      ["Chronic, or with metal", "**No blind treatment.** Culture first", "–", "6 weeks to 6 months"]]],
    ["tb", "Open fracture: first dose at once", ["Wound", "Give"], [
      ["Small or medium (types I, II)", "Cefazolin 1 g IV every 6 h"],
      ["Large (type III)", "Cefazolin + gentamicin 5 mg/kg IV **once a day**"],
      ["Soil or farm dirt", "Add metronidazole 7.5 mg/kg IV every 8 h"],
      ["How long", "5 days; longer if infected"],
      ["No cefazolin, before transfer", "Benzylpenicillin 3–4 MU, or ampicillin 1 g + gentamicin 5 mg/kg, one dose"]]],
    ["s", "Burns", ["No antibiotic to prevent infection. If infected: cloxacillin 2 g IV every 6 h"]],
    ["s", "Scabies", ["This 2018 guideline still lists gamma benzene hexachloride, and sulphur in pregnancy", "**Use permethrin 5%**, as in STG 2024: all over, overnight, again after 1 week. Treat the whole house on the same night"]]],
  cmp: [
    ["Flesh-eating infection", "Penicillin, metronidazole and gentamicin first", "WHO AWaRe 2022: piperacillin-tazobactam **plus clindamycin**, with vancomycin if MRSA is likely", "Use the wide cover with clindamycin, which stops toxin", "diff", ["aware22"]],
    ["Bone infection", "Cloxacillin 2 g every 6 hours", "WHO: the same", "No difference", "same", ["aware22"]],
    ["Scabies", "Gamma benzene hexachloride", "Bhutan's STG 2024: permethrin 5%, safe in pregnancy and in babies over 2 months", "Do not use the old lotion", "diff", ["btstg24"]],
    ["Bites", "Penicillin V + metronidazole", "WHO: co-amoxiclav 625 mg every 8 hours; to prevent infection only in high-risk bites, for 3 days", "Co-amoxiclav is one drug and covers the usual germs", "diff", ["aware22"]]],
  flag: ["**Dangerous: gentamicin for open fractures is printed 5 mg/kg every 8 hours** (page 13). That is 15 mg/kg a day, three times the usual dose, and can destroy kidneys and hearing. Everywhere else the guideline gives 5 mg/kg **once** a day."] },

{ id: "a-blood", pg: "61–63", pdf: 63, t: "Adults: blood infection and low white cells", h: "What the guideline says",
  one: ["For sepsis use Bhutan's **newer 2025 sepsis guide** first. This page still helps for patients with low neutrophils, no spleen, or burns."],
  b: [
    ["tb", "From home", ["Patient", "First choice", "Other choice"], [
      ["Normal white cells", "Ampicillin 1 g IV every 6 h + gentamicin 5 mg/kg once a day", "Ceftriaxone 2 g IV once a day"],
      ["Low neutrophils", "Ciprofloxacin **400 mg** IV every 12 h + gentamicin 5 mg/kg once a day", "Meropenem 1 g IV"],
      ["No spleen", "Benzylpenicillin 2 MU IV every 4 h", "Ceftriaxone 2 g IV every 12 h"],
      ["Septic shock", "Ceftriaxone 2 g IV every 12 h + gentamicin 5 mg/kg once a day", "Piperacillin-tazobactam 4.5 g every 6 h"]]],
    ["tb", "In hospital", ["Patient", "First choice", "Other choice"], [
      ["Normal white cells", "Ceftazidime 2 g IV every 8 h + gentamicin 5 mg/kg once a day", "Piperacillin-tazobactam 4.5 g every 6 h + gentamicin"],
      ["Low neutrophils", "Piperacillin-tazobactam 4.5 g every 6 h, or ceftazidime 2 g every 8 h + gentamicin", "Meropenem 1 g IV"],
      ["Burns", "Ampicillin or cloxacillin 1 g every 6 h + gentamicin 5 mg/kg once a day", "Ceftriaxone 2 g once a day + gentamicin"]]],
    ["s", "How long", ["Usually 7–10 days", "Low neutrophils: until no fever for 5 days **and** neutrophils over 500", "Not better after 3–4 days: look for pus, an old line, or a resistant germ"]]],
  cmp: [
    ["Fever with low neutrophils", "Ciprofloxacin + gentamicin from home", "WHO AWaRe 2022: **piperacillin-tazobactam** if high risk, with amikacin or vancomycin when needed. Tablets (co-amoxiclav + ciprofloxacin) only if low risk", "Give piperacillin-tazobactam within the hour", "diff", ["aware22"]],
    ["Sepsis, cause not known", "Ampicillin + gentamicin", "Bhutan's 2025 guide: ceftriaxone 2 g, piperacillin-tazobactam or meropenem", "Follow the 2025 guide", "diff", ["btsep25"]]],
  flag: ["Ciprofloxacin is printed **500 mg IV**. The IV dose is 400 mg.", "Meropenem is printed 1 g every **6** hours. The kidney table and the other pages give every **8** hours."] },

{ id: "c-chest", pg: "48–51", pdf: 50, t: "Children: chest, throat and ear", h: "What the guideline says",
  one: ["Child treated at home: **amoxicillin**. Child in the ward: **ampicillin**. In intensive care: **ceftriaxone**."],
  b: [
    ["tb", "Pneumonia", ["Age and place", "First choice", "Other choice", "Days"], [
      ["1–3 months, no fever", "Amoxicillin 25–40 mg/kg every 12 h", "Co-amoxiclav 80–90 mg/kg **a day** in 3 doses", "–"],
      ["1–3 months, fever", "Ampicillin 25 mg/kg IV every 6 h + gentamicin 7.5 mg/kg once a day", "Ceftriaxone 80 mg/kg IV once a day", "7"],
      ["4 months–5 years, home", "Amoxicillin 25–40 mg/kg every 12 h", "Co-amoxiclav 80–90 mg/kg **a day** in 3 doses", "7"],
      ["4 months–5 years, ward", "Ampicillin 25 mg/kg IV every 6 h", "Ceftriaxone 80 mg/kg IV once a day", "7"],
      ["Under 5, intensive care", "Ceftriaxone 80 mg/kg IV once a day", "By culture", "7"],
      ["5–15 years, home", "Amoxicillin 15 mg/kg every 8 h", "Erythromycin 12.5 mg/kg every 6 h", "7"],
      ["5–15 years, ward", "Ampicillin 25 mg/kg IV every 6 h + erythromycin 12.5 mg/kg every 6 h", "Ceftriaxone 80 mg/kg IV once a day", "7"]]],
    ["tb", "Other chest infection", ["Illness", "First choice", "Other choice", "How long"], [
      ["Whooping cough", "Erythromycin 12.5 mg/kg every 6 h", "–", "14 days"],
      ["Pus in the chest", "Ampicillin 25 mg/kg IV every 6 h + metronidazole 10 mg/kg IV every 8 h", "Ceftriaxone 80 mg/kg once a day + metronidazole", "2–4 weeks"],
      ["Lung abscess", "The same", "The same", "4–6 weeks, IV for 2–3"]]],
    ["tb", "Throat, ear and sinus", ["Illness", "First choice", "Other choice", "Days"], [
      ["Sore throat, bacteria likely", "Amoxicillin 15 mg/kg every 8 h. Or penicillin V: under 27 kg 250 mg, over 27 kg 500 mg, every 12 h", "Erythromycin 12.5 mg/kg every 6 h", "10"],
      ["Middle ear", "Amoxicillin 15 mg/kg every 8 h", "Erythromycin 12.5 mg/kg every 6 h", "5"],
      ["Sinusitis (rare under 7 years)", "Amoxicillin 15 mg/kg every 8 h", "Co-amoxiclav 80–90 mg/kg a day", "7–10"],
      ["Diphtheria", "Benzylpenicillin 0.025–0.04 MU/kg every 6 h, **with antitoxin**", "Erythromycin 12.5 mg/kg every 6 h", "14"]]],
    ["red", "Epiglottitis: drooling, noisy breathing, sitting forward", ["**Do not examine the throat.** Call for airway help", "Ceftriaxone 100 mg/kg IV once a day, or ampicillin 25 mg/kg every 6 h + chloramphenicol 25 mg/kg every 6 h"]]],
  cmp: [
    ["Severe pneumonia: ampicillin", "25 mg/kg every 6 hours, alone", "WHO AWaRe 2022: ampicillin **50 mg/kg** a dose **with gentamicin** 7.5 mg/kg once a day", "Use the WHO dose in a very sick child", "diff", ["aware22"]],
    ["Pneumonia at home: length", "7 days", "WHO: **3 days** (5 days where HIV is common) if there is no chest indrawing", "Check the child again on day 3", "diff", ["aware22"]],
    ["Middle ear: amoxicillin", "15 mg/kg every 8 hours, 45 mg/kg a day", "WHO: **80–90 mg/kg a day**, 5 days", "The higher dose reaches resistant pneumococcus", "diff", ["aware22"]]] },

{ id: "c-brain", pg: "39–45", pdf: 41, t: "Children: brain, heart, bone and joint", h: "What the guideline says",
  one: ["Child with meningitis: **ceftriaxone 50 mg/kg every 12 hours** is the choice that fits both Bhutan and WHO. Start at once; do the lumbar puncture when it is safe."],
  b: [
    ["dose", "Meningitis, 2 months to 12 years, 10–14 days", [
      ["Ceftriaxone", [["Child", "50 mg/kg IV every 12 h (100 mg/kg a day)"]], "Listed as the other choice"],
      ["or ampicillin + chloramphenicol", [["Ampicillin", "50 mg/kg IV every 6 h"], ["Chloramphenicol", "25 mg/kg IV every 6 h"]], "Listed as first choice"]]],
    ["tb", "Meningitis: when the germ is known", ["Germ", "Drug", "Days"], [
      ["Pneumococcus", "Ampicillin 50 mg/kg every 6 h, or benzylpenicillin 0.1 MU/kg every 6 h", "10–14"], ["Meningococcus", "The same", "5–7"], ["Haemophilus", "Ceftriaxone 50 mg/kg every 12 h, or chloramphenicol 25 mg/kg every 6 h", "7–10"], ["Gram-negative rods", "Ampicillin 50 mg/kg every 6 h + gentamicin 7.5 mg/kg once a day", "21"], ["Pseudomonas", "Ciprofloxacin 10 mg/kg IV every 8 h, or ceftazidime 50 mg/kg every 8 h", "21"], ["Staphylococcus", "Cloxacillin 50 mg/kg every 6 h. MRSA: vancomycin 15 mg/kg every 6 h", "7–10"]]],
    ["s", "Close contacts of meningococcus", ["Rifampicin 10 mg/kg by mouth every 12 h for 2 days, or ciprofloxacin 20 mg/kg once"]],
    ["tb", "Other brain infections", ["Illness", "Drug", "How long"], [
      ["Encephalitis", "Aciclovir 20 mg/kg IV every 8 h, each over 1 hour, with good fluids", "14–21 days"],
      ["Brain abscess", "Ceftriaxone 50 mg/kg every 12 h + metronidazole 7.5 mg/kg every 6 h", "4–8 weeks, and call a surgeon"],
      ["Pork tapeworm cysts", "Albendazole 7.5 mg/kg every 12 h, with prednisolone 1–2 mg/kg a day for 2 weeks", "8–28 days"]]],
    ["tb", "Endocarditis: three cultures first", ["Situation", "Drug", "Weeks"], [
      ["Germ not known", "Ampicillin 50 mg/kg every 6 h + cloxacillin 50 mg/kg every 6 h + gentamicin 3 mg/kg once a day for 14 days", "4–6"],
      ["Streptococcus", "Ampicillin 50 mg/kg every 6 h, or ceftriaxone 100 mg/kg once a day; + gentamicin for 2 weeks", "4"],
      ["Staphylococcus", "Cloxacillin 50 mg/kg every 6 h. MRSA: vancomycin 15 mg/kg every 8 h", "6 left side, 2 right"],
      ["Enterococcus", "Ampicillin 50 mg/kg every 6 h (most 200 mg/kg a day) + gentamicin 1 mg/kg every 8 h. Other choice: benzylpenicillin 0.05 MU/kg every 6 h + gentamicin 3 mg/kg once a day", "4–6"],
      ["Enterococcus, penicillin resistant", "Vancomycin 15 mg/kg every 8 h + gentamicin 1 mg/kg every 8 h. **Watch the kidney.** Poor answer: valve surgery", "4–6"],
      ["Artificial valve", "Cloxacillin or vancomycin, + gentamicin + rifampicin. **Ask the specialist for the doses**", "6–8"]]],
    ["dose", "Rheumatic fever", [
      ["Treat the attack", [["Penicillin V, under 27 kg", "250 mg by mouth 2–3 times a day, 10 days"], ["Over 27 kg", "500 mg 2–3 times a day, 10 days"]], "The IM dose is printed as 1.2 MU for every child"],
      ["Prevent the next: benzathine penicillin", [["Under 27 kg", "0.6 MU IM every 3 weeks"], ["Over 27 kg", "1.2 MU IM every 3 weeks"]], "Damaged valve: for life"]]],
    ["dose", "Bone or joint infection", [
      ["Cloxacillin", [["Child", "50 mg/kg IV every 6 h"]], "Change to syrup or tablets after 72 hours if no fever or pain for 24 hours and CRP is down by two thirds"],
      ["Mild penicillin allergy: cefazolin", [["Child", "25 mg/kg IV every 8 h"]], ""],
      ["Severe allergy, or MRSA: vancomycin", [["Child", "15 mg/kg IV every 6 h, over 1 hour"]], ""]]],
    ["s", "Bone and joint: how long", ["3–4 weeks by mouth if better quickly; 4–6 weeks if slow, or in the pelvis or spine", "**Hip: call the surgeon today**"]]],
  cmp: [
    ["Child meningitis: first drug", "Ampicillin + chloramphenicol", "WHO AWaRe 2022: ceftriaxone 100 mg/kg a day, or cefotaxime 50 mg/kg every 8 hours", "Use ceftriaxone", "diff", ["aware22"]],
    ["Child meningitis: dexamethasone", "Says there is no proven benefit", "WHO and the MSD Manual: 0.15 mg/kg every 6 hours, with the first antibiotic dose", "Ask the paediatrician before the first dose", "diff", ["aware22", "msdmening"]]],
  flag: ["**Rifampicin 20 mg/kg every 8 hours** (artificial valve) is 60 mg/kg a day. It looks like a daily total. We give no dose.", "**Cefazolin 100 mg/kg every 8 hours** (endocarditis) is 300 mg/kg a day; the bone table gives 25 mg/kg every 8 hours. It looks like a daily total.", "**Brain abscess:** benzylpenicillin 0.5 MU/kg every 6 hours, but with a limit of 0.2 MU/kg a day. The two cannot both be right.", "Vancomycin limit is printed \"60 **g**/kg/day\". It must be mg.", "Erythromycin **2.5 mg/kg** every 8 hours (rheumatic fever): other pages give 12.5 mg/kg every 6 hours.", "Ceftriaxone 25 mg/kg every 12 hours for known pneumococcus or meningococcus is half of the starting dose. Keep 50 mg/kg every 12 hours."] },

{ id: "c-belly", pg: "45–48, 51", pdf: 47, t: "Children: gut, urine and skin", h: "What the guideline says",
  one: ["Diarrhoea in a child needs **ORS and zinc**, rarely an antibiotic. Three printed child doses here look like **daily totals**: read the warnings before you calculate."],
  b: [
    ["tb", "Gut", ["Illness", "First choice", "Other choice", "Days"], [
      ["Cholera", "Erythromycin 12.5 mg/kg every 6 h", "Ciprofloxacin 20 mg/kg once", "3"],
      ["Blood in stool", "Co-trimoxazole 4–5 mg/kg (trimethoprim) every 12 h", "Ceftriaxone 50–75 mg/kg IV once a day", "5"],
      ["Giardia, amoeba", "Metronidazole 10 mg/kg every 8 h", "–", "7"],
      ["Typhoid", "Ampicillin 100 mg/kg **a day** in 4 doses", "Ceftriaxone 75–100 mg/kg IV once a day", "10–14"],
      ["Infected ascites", "Ceftriaxone 100 mg/kg a day", "Cefotaxime 100 mg/kg a day in 3 doses", "7–10"]]],
    ["tb", "Urine", ["Child", "First choice", "Other choice", "Days"], [
      ["Over 3 months, not very ill", "Nitrofurantoin **1 mg/kg** every 6 h (WHO dose), or co-trimoxazole **4 mg/kg** trimethoprim every 12 h (WHO dose)", "Cefalexin 25–100 mg/kg a day in 4 doses", "3–5"],
      ["Under 3 months, or very ill", "Gentamicin 7.5 mg/kg IV once a day", "Ceftriaxone 50–75 mg/kg IV once a day", "5–7"],
      ["Kidney infection", "Ampicillin 25 mg/kg IV every 6 h + gentamicin 7.5 mg/kg once a day", "Ceftriaxone 50–75 mg/kg IV once a day", "7–14, and ultrasound"]]],
    ["tb", "Skin", ["Illness", "First choice", "Other choice", "Days"], [
      ["Impetigo; boil (open it)", "Cloxacillin 12.5 mg/kg every 6 h", "Co-trimoxazole 4 mg/kg every 12 h", "5–7"],
      ["Cellulitis", "Cloxacillin 12.5 mg/kg every 6 h", "Cefalexin **25 mg/kg every 12 h** (WHO dose)", "7"],
      ["Severe, or of the face and mouth", "Cloxacillin 50 mg/kg IV every 6 h + metronidazole 10 mg/kg IV every 8 h", "–", "7"],
      ["Around the eye, with a skin wound", "Cloxacillin 150 mg/kg **a day** IV in 4 doses", "–", "7"],
      ["Around the eye, no wound", "Ceftriaxone 50 mg/kg IV once a day. **Rule out meningitis**", "–", "7"],
      ["Scabies", "**Permethrin 5%** over 2 months of age (STG 2024)", "Sulphur ointment", "–"]]],
    ["tb", "Syphilis from the mother, after the newborn period", ["Child", "Drug", "Days"], [
      ["Under 2 years", "Benzylpenicillin 0.05 MU/kg IV every 12 h for the first 7 days of life, then every 8 h", "10"], ["Over 2 years", "Benzylpenicillin 0.05 MU/kg IV every 4–6 h", "10–14"], ["Well baby, mother positive", "Benzathine penicillin 0.05 MU/kg IM once", "1"]]]],
  cmp: [
    ["Nitrofurantoin", "5–7 mg/kg every 6 hours", "WHO AWaRe 2022: **1 mg/kg** every 6 hours", "The printed dose is 5–7 times too much if given every 6 hours. Use 1 mg/kg", "diff", ["aware22"]],
    ["Co-trimoxazole for urine", "8–12 mg/kg every 12 hours", "WHO: **4 mg/kg** trimethoprim every 12 hours", "Use 4 mg/kg", "diff", ["aware22"]],
    ["Cefalexin", "50 mg/kg every 6 hours", "WHO: 25 mg/kg every 12 hours", "Use the WHO dose", "diff", ["aware22"]],
    ["Blood in stool", "Co-trimoxazole", "WHO: ciprofloxacin 15 mg/kg every 12 hours for 3 days, or azithromycin", "In Thimphu in 2016, of 11 Shigella sonnei, ciprofloxacin worked against 40% and co-trimoxazole 73%. Send a culture", "diff", ["aware22"]],
    ["Typhoid", "Ampicillin", "WHO: azithromycin 20 mg/kg a day, or ceftriaxone 80 mg/kg a day if severe", "Ceftriaxone or azithromycin until the culture is back", "diff", ["aware22"]]],
  flag: ["**Nitrofurantoin 5–7 mg/kg every 6 hours** (page 51) looks like the total for one day.", "**Co-trimoxazole 8–12 mg/kg every 12 hours** (urine, page 51) and 8–10 mg/kg every 12 hours (typhoid, page 46) are about double the usual dose. They also look like daily totals.", "**Cefalexin 50 mg/kg every 6 hours** (page 46) is 200 mg/kg a day. The urine table allows 25–100 mg/kg a day.", "**Erythromycin 50 mg/kg every 6 hours** (nail infection, page 47): elsewhere 12.5 mg/kg every 6 hours."] },

{ id: "newborn", pg: "51–60, 68–72", pdf: 70, t: "Newborns: which drug, and the dose", h: "What the guideline says",
  one: ["Sick newborn: **ampicillin 50 mg/kg per dose plus gentamicin.** The dose table on pages 68–70 is headed \"mg/kg/**day**\", but the numbers are for **each dose**. Read as a daily total, the baby gets a half to a quarter of what is needed."],
  b: [
    ["dose", "Sepsis, first drugs", [
      ["Ampicillin", [["First 7 days", "**50 mg/kg per dose** every 12 h"], ["8–28 days", "50 mg/kg per dose every 8 h"], ["Meningitis possible", "**100 mg/kg per dose**"]], "WHO agrees with 50 mg/kg per dose"],
      ["+ gentamicin, 37 weeks or more", [["Any day", "4 mg/kg once a day"]], "WHO: 5 mg/kg once a day"],
      ["Meningitis: change gentamicin to cefotaxime", [["First 7 days", "50 mg/kg per dose every 12 h"], ["8–28 days", "50 mg/kg per dose every 8 h"]], "Take blood culture and spinal fluid"]]],
    ["tb", "Gentamicin and amikacin in small babies", ["Pregnancy weeks", "Gentamicin", "Amikacin"], [
      ["Under 32, day 0–14", "5 mg/kg every 48 h", "15 mg/kg every 48 h"], ["Under 32, after day 14", "5 mg/kg every 36 h", "15 mg/kg once a day"], ["32–36, day 0–7", "4 mg/kg every 36 h", "15 mg/kg once a day"], ["32–36, after day 7", "4 mg/kg once a day", "15 mg/kg once a day"], ["37 or more, day 0–7", "4 mg/kg once a day", "15 mg/kg once a day"], ["37 or more, after day 7", "4 mg/kg once a day", "17.5 mg/kg once a day"]]],
    ["tb", "Other doses: mg/kg for EACH dose, baby over 2 kg", ["Drug", "Day 0–7", "Day 8–28"], [
      ["Cloxacillin", "25 every 8 h", "25 every 6 h"], ["Cefazolin", "25 every 12 h", "25 every 8 h"], ["Ceftazidime", "50 every 12 h", "50 every 8 h"], ["Ceftriaxone", "50 once a day", "50 once a day"], ["Meropenem, sepsis", "20 every 8 h", "30 every 8 h"], ["Meropenem, meningitis", "40 every 8 h", "40 every 8 h"], ["Ciprofloxacin", "10 every 12 h", "10 every 12 h"], ["Benzylpenicillin, group B strep sepsis", "0.05 MU every 12 h", "0.05 MU every 8 h"], ["Benzylpenicillin, group B strep meningitis", "0.1 MU every 8 h", "0.1 MU every 6 h"], ["Piperacillin-tazobactam", "80 every 6 h", "80 every 6 h"]]],
    ["tb", "By illness", ["Illness", "Drug", "How long"], [
      ["Sepsis, no other site", "Ampicillin + gentamicin", "10 days"], ["Meningitis, group B strep and other Gram-positive", "Ampicillin or benzylpenicillin + gentamicin", "14–21 days"], ["Meningitis, Gram-negative", "Cefotaxime", "21 days, or 14 after clean fluid"], ["Infected cord", "Cloxacillin; other choice gentamicin. Ill baby: treat as sepsis", "10 days or more"], ["Bone or joint", "Cloxacillin + gentamicin or cefotaxime", "2–3 weeks joint, 3 weeks bone"], ["Dying bowel (NEC)", "Ampicillin + gentamicin. Other choice: cefotaxime + gentamicin, with or without metronidazole. **Surgeon**", "10 days or more"], ["Pneumonia, first 72 hours", "Ampicillin + gentamicin", "7 days"], ["Chlamydia", "Erythromycin by mouth 10 mg/kg per dose: every 12 h in week 1, then every 8 h", "Eye 10–14 days, lung 14"], ["Tetanus", "Metronidazole + human tetanus immunoglobulin 3000–6000 units IM", "10–14 days"]]],
    ["tb", "When the germ is known", ["Germ", "Drug", "Other choice, or note"], [
      ["Staphylococcus aureus (MSSA)", "Cloxacillin", "Cefazolin, but **not for the brain**"],
      ["MRSA", "Vancomycin", "Bone, joint: add rifampicin if cultures stay positive. Lung: up to 21 days or more, drain pus"],
      ["Staphylococcus epidermidis", "Cloxacillin or cefazolin", "Vancomycin. Add rifampicin if cultures stay positive"],
      ["Group B streptococcus", "Benzylpenicillin + gentamicin", "Ampicillin + gentamicin. 10 days; meningitis 14 or more"],
      ["Group A streptococcus", "Benzylpenicillin", "Ampicillin"],
      ["Enterococcus", "Ampicillin + gentamicin", "Penicillin resistant: vancomycin + gentamicin"],
      ["Listeria", "Ampicillin + gentamicin", "14 days; brain 2–4 weeks"],
      ["E. coli in the blood", "Gentamicin", "**Brain: cefotaxime**"],
      ["Pseudomonas", "Ciprofloxacin + gentamicin", "Ceftazidime + amikacin. Piperacillin-tazobactam is not for the brain"],
      ["Gonococcus in blood or joint", "Cefotaxime", "Joint 7 days; blood 10–14 days"],
      ["Salmonella", "Ampicillin", "Cefotaxime. 7–10 days"],
      ["Whooping cough", "Erythromycin", "14 days"]]],
    ["tb", "Skin, eye, ear and breast", ["Illness", "Drug", "How long"], [
      ["Staphylococcus eye, mild", "Drops or ointment", "7 days"],
      ["Staphylococcus eye, moderate or severe", "Cloxacillin or cefazolin. MRSA: vancomycin", "7 days"],
      ["Other Gram-negative eye, mild", "Neomycin + polymyxin + bacitracin ointment. Worse: drug into the vein", "By how the eye looks"],
      ["Impetigo", "Cloxacillin. MRSA: vancomycin. Group B streptococcus: benzylpenicillin", "Cloxacillin 5 days; group B streptococcus 7–14 days; MRSA: not printed, by healing"],
      ["Breast abscess", "Cloxacillin. MRSA: vancomycin + cefotaxime. Gram-negative: gentamicin", "Ask the surgeon about drainage"],
      ["Middle ear", "Cloxacillin + gentamicin, or cloxacillin + cefotaxime", "–"],
      ["Milk or fluid breathed in", "Ampicillin + gentamicin, or cefotaxime", "7 days"]]],
    ["tb", "Vancomycin: mg/kg for EACH dose, by creatinine (mg/dL)", ["Born at 28 weeks or before", "Born after 28 weeks", "Dose"], [
      ["Under 0.5", "Under 0.7", "15 mg/kg every 12 h"], ["0.5–0.7", "0.7–0.9", "20 mg/kg once a day"], ["0.8–1", "1–1.2", "15 mg/kg once a day"], ["1.1–1.4", "1.3–1.6", "10 mg/kg once a day"], ["Over 1.4", "Over 1.6", "15 mg/kg every 48 h"]]],
    ["dose", "Gonococcal eye: pus in the first days of life", [["Ceftriaxone", [["Once", "25–50 mg/kg IV or IM, most 125 mg"]], "Jaundiced baby: cefotaxime instead. Wash the eyes with saline"]]],
    ["tb", "Mother has syphilis", ["Baby", "Drug", "Days"], [
      ["Signs, or titre 4 times the mother's", "Benzylpenicillin 0.05 MU/kg IV every 12 h (day 1–7), then every 8 h", "10"], ["Looks normal, mother poorly treated", "The same if tests are abnormal or incomplete. All tests normal: one IM dose is allowed", "10, or 1"], ["Looks normal, mother well treated", "Benzathine penicillin 0.05 MU/kg IM once", "1"]]],
    ["red", "Avoid in a newborn", ["**Ceftriaxone if jaundiced:** it pushes bilirubin off albumin. Use cefotaxime", "**Chloramphenicol:** grey baby syndrome. The dose table still lists it", "**Nitrofurantoin**"]]],
  cmp: [
    ["Ampicillin", "Table headed \"mg/kg/day\"", "WHO AWaRe 2022: **50 mg/kg per dose**, every 12 hours in week 1, then every 8 hours", "Give 50 mg/kg each time", "diff", ["aware22"]],
    ["Gentamicin, term baby", "4 mg/kg once a day", "WHO: 5 mg/kg once a day", "Small difference. Follow your newborn unit", "diff", ["aware22"]],
    ["Length for sepsis", "10 days", "WHO: 7 days; 14 days in meningitis", "Ask the paediatrician on day 7", "diff", ["aware22"]]],
  flag: ["**The heading \"mg/kg/day\" on pages 68–70 looks wrong.** The meningitis row in the same table says \"100 mg/kg/**dose**\", and WHO's doses match only if each number is one dose.", "Ampicillin for babies over 2 kg in week 1 is printed every 8 hours; WHO gives every 12 hours. We show WHO's.", "Benzylpenicillin is printed \"0.0.5 MU\" in one box. The boxes around it say 0.05."] },

{ id: "surgery", pg: "63–67", pdf: 65, t: "Before surgery: one dose is enough", h: "What the guideline says",
  one: ["**Cefazolin 2 g IV, within 60 minutes before the cut, best 15–30 minutes. Once.** Bowel, head and neck: add metronidazole 500 mg."],
  b: [
    ["tb", "What to give", ["Operation", "Drug"], [
      ["Gall bladder, stomach, brain, bone, vessels, womb, prostate", "Cefazolin 2 g"], ["Appendix, bowel, head and neck, vaginal hysterectomy", "Cefazolin 2 g + metronidazole 500 mg"], ["Caesarean", "Cefazolin 2 g; over 120 kg 3 g"], ["Leg amputation", "Cefazolin 2 g, then 2 more doses every 8 h. No blood flow: add metronidazole 500 mg, and again after 12 hours"], ["Vessel surgery", "Cefazolin 2 g, then 2 more doses every 8 h"], ["Implant in the urinary tract, radical prostatectomy", "Cefazolin 2 g + gentamicin 2 mg/kg"], ["Prostate biopsy through the rectum", "Ciprofloxacin 500 mg by mouth, 1–2 hours before"], ["Urology, urine clean and tract not opened", "None"], ["ERCP", "Cefazolin 2 g"], ["HSG or dye test", "Doxycycline 100 mg by mouth every 12 h for 5 days"], ["LEEP of the cervix", "None, unless there are signs of pelvic infection"]]],
    ["s", "Give a second dose if", ["The start is delayed by 60 minutes", "The operation goes on for more than **3 hours**", "Blood loss is 1500 mL or more"]],
    ["s", "Do not", ["Continue after 24 hours. Drains and catheters are no reason to go on", "Shave with a razor. Use clippers on the day"]],
    ["s", "MRSA known or likely", ["Add vancomycin 1 g IV over at least 1 hour, finished when anaesthesia starts"]],
    ["s", "Also protects the wound", ["Wash with antiseptic soap on the day", "Treat other infections first", "Keep glucose, temperature and oxygen normal"]]],
  cmp: [
    ["Timing", "Within 60 minutes", "WHO: within 120 minutes, depending on the drug", "Give cefazolin when anaesthesia starts", "same", ["aware22"]],
    ["Drug", "Cefazolin 2 g, with metronidazole for bowel", "WHO AWaRe 2022: the same", "No difference", "same", ["aware22"]],
    ["After surgery", "One dose for most; up to 24 hours for vessels and amputation", "WHO: do not continue after the operation", "Do not write \"for 5 days\"", "diff", ["aware22"]]],
  flag: ["**Cataract surgery** is printed as cefazolin \"1–2.5 mg, IV into anterior chamber\". It goes into the eye, not a vein, so \"IV\" is a mistake. Leave this dose to the eye surgeon.", "Children: this guideline has no doses for surgery. WHO gives cefazolin 50 mg/kg once."] },

{ id: "kidney", pg: "71–74", pdf: 73, t: "Antibiotic doses in kidney disease", h: "What the guideline says",
  one: ["Give the **first dose in full**. After that, change the gap or the dose by creatinine clearance (CrCl)."],
  b: [
    ["tb", "Penicillins and cephalosporins", ["Drug", "CrCl mL/min", "Change"], [
      ["Amoxicillin", "10–50<br>Under 10", "Same dose every 12 h<br>Same dose once a day"], ["Ampicillin", "10–50<br>Under 10", "Same dose every 6–12 h<br>Same dose every 12 h"], ["Benzylpenicillin", "10–50<br>Under 10", "Dose down 25%<br>Dose down 50–80%"], ["Piperacillin-tazobactam", "20–40<br>Under 20", "Dose down 30%, every 6 h<br>Dose down 30%, every 8 h"], ["Cefazolin", "35–54<br>Under 35", "Same dose every 8 h<br>Half the dose"], ["Cefotaxime", "Under 20", "Half the dose"], ["Ceftazidime", "30–50<br>10–30<br>Under 10", "Same dose every 12 h<br>Same dose once a day<br>Same dose every 24–48 h"], ["Cefalexin", "10–40<br>Under 10", "Same dose every 8–12 h<br>Same dose every 12–24 h"]]],
    ["tb", "Other drugs", ["Drug", "CrCl mL/min", "Change"], [
      ["Meropenem", "26–50<br>10–25<br>Under 10", "Same dose every 12 h<br>Half the dose every 12 h<br>Half the dose once a day"], ["Ciprofloxacin", "30–50 (tablets)<br>Under 30", "Half the dose every 12 h<br>Half the dose once a day"], ["Co-trimoxazole", "15–30<br>Under 15", "Half the dose<br>**Do not use**"], ["Vancomycin", "70–89<br>46–69<br>30–45<br>15–29<br>Under 15", "Same dose every 8 h<br>Same dose every 12 h<br>Same dose every 18 h<br>Same dose once a day<br>One dose, then by blood level"], ["Aciclovir", "25–50<br>10–25<br>Under 10", "Same dose every 12 h<br>Same dose once a day<br>Half the dose once a day"], ["Metronidazole", "Under 10", "Half the dose"], ["Erythromycin", "Under 10", "Dose down 25–50%"], ["Rifampicin", "Under 50", "Half the dose, says this table"]]],
    ["s", "Gentamicin and amikacin", ["Over 50: no change. Under 50: usual first dose, then by blood level", "Use the clearer table in the sepsis guide, topic \"How to run the antibiotic, and kidney doses\""]]],
  cmp: [
    ["Sepsis, first 24 hours", "First dose in full for some drugs", "Bhutan's 2025 sepsis guide: **full dose for 24 hours** in sepsis, whatever the kidneys", "In sepsis follow the newer guide", "diff", ["btsep25"]]],
  flag: ["Cefalexin is printed \"10–40\" and then \"**<40**\". The second must be under 10."] },

{ id: "resistance", pg: "80–81", pdf: 82, t: "Which antibiotics still work in Bhutan?", h: "Laboratory results",
  one: ["In Thimphu in 2016, ceftriaxone worked against only **64%** of urine E. coli and **42%** of blood E. coli. Gentamicin worked against 93% and 83%. These results are old: **ask your own laboratory**."],
  b: [
    ["tb", "Urine, Thimphu 2016: % that respond", ["Drug", "E. coli", "Klebsiella"], [
      ["Nitrofurantoin", "**95**", "56"], ["Gentamicin", "**93**", "80"], ["Ceftriaxone", "64", "48"], ["Norfloxacin", "62", "80"], ["Cefazolin", "62", "44"], ["Co-trimoxazole", "49", "51"], ["Ampicillin", "31", "–"]]],
    ["tb", "Skin and wounds, Thimphu 2016: % that respond", ["Germ", "Works well", "Works poorly"], [
      ["Staphylococcus aureus", "Doxycycline 97, co-trimoxazole 80, cloxacillin 78", "Penicillin 1"], ["Streptococcus pyogenes", "Penicillin 100", "Erythromycin 77"], ["Pseudomonas", "Gentamicin 78, ceftazidime 76, ciprofloxacin 75", "–"], ["E. coli", "Gentamicin 85", "Ciprofloxacin 50, ceftriaxone 42, ampicillin 14"]]],
    ["tb", "Blood, Thimphu 2016: % that respond", ["Germ", "Works well", "Works poorly"], [
      ["E. coli", "Imipenem 93, amikacin 92, gentamicin 83", "Ciprofloxacin 54, ceftriaxone 42, ampicillin 10"], ["Klebsiella", "Imipenem 90, gentamicin 83, amikacin 75", "Ciprofloxacin 54, ceftriaxone 23"], ["Staphylococcus aureus", "Doxycycline 100, co-trimoxazole 96, cloxacillin 92", "Penicillin 21"], ["Acinetobacter", "None well: ciprofloxacin 54, amikacin 50", "Gentamicin 39, ceftazidime 17, imipenem 6"]]],
    ["tb", "Urine, eastern Bhutan, published 2026", ["Finding", "Result"], [["E. coli that respond to gentamicin", "81%"], ["E. coli that respond to imipenem", "84%"], ["Resistant to many drugs", "39%"]]],
    ["s", "What this means at the bedside", ["Bladder infection: nitrofurantoin is still best", "A sick patient with kidney infection: ceftriaxone alone may fail; think of gentamicin or amikacin", "Never treat staphylococcus with penicillin or amoxicillin: penicillin worked against 1%"]]],
  cmp: [
    ["Change over 10 years", "Gentamicin 93% (Thimphu, 2016)", "81% in the eastern hospital (2026). Different places, so this is a hint, not proof", "Send a culture before treating", "adds", ["bturine26"]]] }
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/nag.pdf", 2);
CDG_BT.chapter({
g: "nag", title: "Antibiotics: Bhutan national guideline 2018", pdf: PDF, topics,
subtitle: "The whole 3rd edition for adults, children and newborns, checked against WHO and Bhutan’s newer guides, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["amr-stewardship", "sepsis-adult", "pneumonia-adult", "pneumonia-child", "meningitis-adult", "infective-endocarditis", "ssti-necrotising", "mdr-gram-negative-infections", "mrsa-infection", "sepsis-newborn"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">This is Bhutan’s main antibiotic book. It is from 2018, so some doses are out of date and a few are printed wrongly. <b>Each section shows the Bhutan choice, what newer guides say, and the mistakes to avoid.</b></p>
<div class="glance">
<div><h4>Before the drug</h4><p>Is it bacterial? Allergy? Culture first if it is serious.</p></div>
<div><h4>Sore throat, cough, cold</h4><p>Mostly viral. <b>No antibiotic.</b></p></div>
<div><h4>Pneumonia at home</h4><p>${dr("doxycycline", "Doxycycline")} 100 mg every 12 h, 5 days.</p></div>
<div><h4>Meningitis</h4><p>${dr("ceftriaxone", "Ceftriaxone")} <b>2 g every 12 h</b> + dexamethasone.</p></div>
<div><h4>Belly</h4><p>Ampicillin + gentamicin + metronidazole. Surgeon.</p></div>
<div><h4>Bladder</h4><p>${dr("nitrofurantoin", "Nitrofurantoin")}. Not for the kidney.</p></div>
<div><h4>Skin</h4><p>${dr("cloxacillin", "Cloxacillin")} 500 mg every 6 h.</p></div>
<div><h4>Surgery</h4><p>${dr("cefazolin", "Cefazolin")} 2 g once, before the cut.</p></div>
<div><h4>48–72 hours</h4><p>Stop, narrow or change to tablets.</p></div>
</div>
${box("red", "Printed doses that can harm: do not copy them", tbl(["Original", "Printed", "Use"], [
["Open fracture, page 13", "Gentamicin 5 mg/kg every <b>8</b> h", "5 mg/kg <b>once a day</b>"],
["Adult meningitis, page 17", "Ceftriaxone <b>1 g</b> every 12 h", "<b>2 g</b> every 12 h"],
["Child urine, page 51", "Nitrofurantoin 5–7 mg/kg every 6 h", "<b>1 mg/kg</b> every 6 h (WHO)"],
["Child urine, page 51", "Co-trimoxazole 8–12 mg/kg every 12 h", "<b>4 mg/kg</b> trimethoprim every 12 h (WHO)"],
["Child cellulitis, page 46", "Cefalexin 50 mg/kg every 6 h", "25 mg/kg every 12 h (WHO)"],
["Newborn table, pages 68–70", "Headed mg/kg/<b>day</b>", "Read each number as one <b>dose</b>"]]))}` },
{ top: "rules", pre: chart("Does this patient need an antibiotic?", [d("Are bacteria likely?"), a, b([["Unlikely", ok("No antibiotic. Say why, and when to come back")], ["Likely", d("Very ill?"), b([["Very ill", e("Culture, then IV antibiotic within the hour")], ["Not very ill", s("Narrowest tablet, shortest course")]])]]), a, s("48–72 hours: how is the patient? What did the culture grow?"), a, b([["Not an infection", ok("Stop")], ["Germ known", ok("Change to the narrowest drug")], ["No germ, better", s("Tablets. Keep the stop date")], ["No better", e("Look for pus, another cause, a resistant germ")]])]), post: chart("“I am allergic to penicillin”", [d("What happened, and how soon?"), a, b([["Within 1 hour: hives, swelling, wheeze, collapse", e("No penicillin. Senior before any cephalosporin")], ["Late mild rash", s("Relative only. A cephalosporin is usually possible")], ["Severe peeling or organ damage", e("Never again")], ["Only sick stomach", ok("Not an allergy. Remove the label")]])]) + `<p>The last two answers are our addition. The guideline speaks of immediate and late reactions only.</p>
<h3>By mouth or by drip?</h3><p>${P(3)}. Tablets are the first choice. Use a drip if the patient cannot swallow or keeps vomiting, is very ill, or has an infection that needs high levels: endocarditis, meningitis, bone, joint, deep abscess. Newborns get injections.</p>
<h3>Two antibiotics together only for</h3>${L(["Mixed infection, such as pelvic infection", "Stronger killing, such as enterococcal endocarditis", "Preventing resistance, as in tuberculosis", "A critically ill patient"])}
<h3>Signs that it is working</h3><p>Fever gone, eating again, white count and CRP falling.</p>` },
{ id: "drugs", title: "Know the drugs", html: `
<p>${P(6, 11)}</p>
${tbl(["Drug", "Good for", "Does not cover, or beware"], [
[dr("benzylpenicillin", "Benzylpenicillin") + ", penicillin V", "Streptococcus, syphilis, meningococcus", "Most staphylococcus"],
[dr("cloxacillin", "Cloxacillin"), "Staphylococcus", "MRSA, Gram-negative"],
[dr("amoxicillin", "Amoxicillin") + ", " + dr("ampicillin", "ampicillin"), "Streptococcus, enterococcus, Listeria, some Gram-negative", "Germs that make beta-lactamase, Pseudomonas"],
[dr("piptazo", "Piperacillin-tazobactam"), "Gram-negative, Pseudomonas, anaerobes", "MRSA. No need to add metronidazole"],
[dr("cefazolin", "Cefazolin") + ", cefalexin", "Staphylococcus, streptococcus, some E. coli", "Enterococcus, Listeria, Haemophilus, anaerobes"],
[dr("ceftriaxone", "Ceftriaxone") + ", " + dr("cefotaxime", "cefotaxime"), "Most Gram-negative from home; enters the brain", "MRSA, enterococcus, Listeria, ESBL, Pseudomonas"],
["Ceftazidime", "Pseudomonas", "Weak on staphylococcus"],
[dr("gentamicin", "Gentamicin"), "Gram-negative, still works well in Bhutan", "Anaerobes. Kidney and ear"],
["Amikacin", "Gram-negative resistant to gentamicin", "The same harm. Keep it back"],
[dr("vancomycin", "Vancomycin"), "MRSA, resistant enterococcus. By mouth for C. difficile", "Gram-negative. Slow drip"],
[dr("azithromycin", "Azithromycin") + ", erythromycin", "Chest germs, chlamydia, whooping cough", "Gut Gram-negative rods. Poor in the brain"],
[dr("doxycycline", "Doxycycline"), "Scrub typhus, chlamydia, chest, cholera", "Not under 8 years, not after 18 weeks of pregnancy"],
[dr("ciprofloxacin", "Ciprofloxacin"), "Gram-negative, Pseudomonas; tablets work like IV", "Streptococcus, anaerobes. Tendons"],
[dr("metronidazole", "Metronidazole"), "Anaerobes, amoeba, giardia, trichomonas", "Everything that needs air"],
["Co-trimoxazole", "Pneumocystis, Nocardia, some MRSA", "Rash is common"],
["Chloramphenicol", "Wide, enters the brain", "Bone marrow; never in newborns"],
[dr("meropenem", "Meropenem"), "Widest, with ESBL and Pseudomonas", "MRSA. Culture first"],
["Polymyxin B", "Resistant Gram-negative, last resort", "Kidney and nerves"]])}
<h3>Fungus, virus, parasite</h3>${tbl(["Drug", "Use"], [["Clotrimazole, nystatin", "Thrush, skin fungus. Nystatin is not absorbed"], ["Fluconazole", "Candida, cryptococcus; enters the brain"], ["Amphotericin B", "Severe fungus, leishmaniasis. Kidney harm; less with the liposomal form"], ["Aciclovir", "Herpes; weaker on chickenpox and shingles"], ["Albendazole", "Worms, tapeworm cysts, hydatid. Not in pregnancy or under 6 months"], ["Niclosamide", "Tapeworm"], ["Metronidazole", "Amoeba, giardia, trichomonas"]])}` },
{ top: "a-brain", pre: chart("Suspected meningitis, adult", [e("Fever with stiff neck, confusion or severe headache"), a, d("Can the lumbar puncture be done at once and safely?"), a, b([["Safe", s("Blood culture, lumbar puncture")], ["Not safe or slow", s("Blood culture only. CT first")]]), a, e("Dexamethasone 10 mg, then ceftriaxone 2 g IV"), a, d("Over 50, pregnant or weak immunity?"), a, s("If so, add ampicillin 2 g every 4 h"), a, s("Result: choose the drug and the days from the table"), a, ok("Meningococcus: protect close contacts")]), post: `<p>For Haemophilus, the guideline also gives rifampicin to close contacts and to children under 2 years: 20 mg/kg a day for 4 days (${P(44)}).</p>` },
{ top: "a-heart", post: `<h3>Rare causes</h3>${tbl(["Germ", "Drug", "How long"], [["Legionella", "Levofloxacin 500 mg every 12 h + rifampicin 300–1200 mg a day", "6 weeks or more"], ["Mycoplasma", "Levofloxacin 500 mg every 12 h", "6 months"], ["Whipple", "Doxycycline 200 mg every 12 h, as printed, + hydroxychloroquine 200–600 mg a day", "18 months or more"], ["Q fever", "Doxycycline 200 mg a day + hydroxychloroquine 200–600 mg a day", "Over 18 months"]])}` },
{ top: "a-chest", pre: chart("Pneumonia, adult", [d("Did it begin in hospital?"), a, b([["At home", d("How ill?"), b([["Can go home", s("Doxycycline. Other illness: amoxicillin + doxycycline")], ["Needs a bed", s("Ampicillin + doxycycline")], ["Intensive care", e("Ceftriaxone + macrolide")]])], ["In hospital", d("Very ill, ventilator, or IV antibiotic in 90 days?"), b([["Low risk", s("Ceftriaxone + gentamicin")], ["High risk", e("Piperacillin-tazobactam + gentamicin")]]), s("MRSA likely: add vancomycin")]]), a, d("Day 3: better?"), a, b([["Better", s("Change to tablets"), ok("Stop at 5 to 7 days")], ["No better", e("X-ray. Look for pus, tuberculosis, scrub typhus")]])]), post: `<p>COPD flare, first choice in full: amoxicillin 500 mg every 8 h + doxycycline. No antibiotic in the last 3 months and otherwise well: amoxicillin + erythromycin 500 mg every 6 h, or doxycycline alone; 5 days (${P(33)}).</p>` },
{ top: "a-ent", pre: chart("Sore throat", [d("Cough, runny nose, hoarse voice?"), a, b([["Yes, these", ok("Virus. Pain relief, fluids. No antibiotic")], ["No: fever, pus, tender neck glands", s("Amoxicillin or penicillin V, 10 days")]]), a, d("Drooling, noisy breathing, cannot open the mouth, grey skin in the throat?"), a, e("If so: hospital now")]), post: `<h3>Also in the guideline</h3>${L(["Long sinusitis, over 12 weeks: amoxicillin or co-amoxiclav for 3–10 weeks", "Long ear discharge: by culture", "Jaw bone infection: amoxicillin 500 mg every 6 h, or ampicillin 1 g IV every 6 h, each with cloxacillin 1 g IV every 6 h; 7–10 days"])}` },
{ top: "a-belly", pre: chart("Diarrhoea, adult", [s("Fluid first: ORS, or a drip in shock"), a, d("Blood, high fever, or rice-water stool?"), a, b([["None", ok("No antibiotic")], ["Blood or high fever", s("Stool culture. Antibiotic by the table")], ["Rice-water, very dry", e("Cholera: fast fluid + doxycycline 300 mg once. Report")]]), a, d("Antibiotics in the last weeks?"), a, s("If so, think of C. difficile. Stop the old antibiotic")]), post: `<h3>To prevent infected ascites</h3><p>${P(20, 21)}. After one attack: norfloxacin 400 mg every 12 h, or co-trimoxazole 960 mg once a day, for life.</p>` },
{ top: "a-urine", pre: chart("Burning urine", [d("Fever, loin pain, vomiting?"), a, b([["Yes: kidney", e("Urine culture. Ciprofloxacin or ceftriaxone. Not nitrofurantoin"), s("No better in 48–72 hours: ultrasound")], ["No: bladder", d("Who?"), b([["Woman", s("Nitrofurantoin")], ["Pregnant", s("Culture. Nitrofurantoin or amoxicillin. Culture again")], ["Man", s("Culture. 7 days; prostate 14")]])]]), a, d("Discharge or sore?"), a, s("Treat as a sexual infection. Treat the partner")]) },
{ top: "a-obs" },
{ top: "a-skin", pre: chart("Red, painful skin", [d("Pain far worse than it looks, blisters, dead skin, gas, shock?"), a, b([["Any of these", e("Flesh-eating infection: surgeon and IV antibiotics now")], ["None", d("Pus?"), b([["Pus", s("Open it. Antibiotic only if it spreads")], ["No pus", s("Cloxacillin 500 mg every 6 h, 7 days. Raise the limb")]])]]), a, s("Mark the edge. Check again in 48 hours")]), post: `<h3>Also in the guideline</h3>${tbl(["Illness", "First choice", "Other choice", "Days"], [["Infected nail fold", "Cloxacillin 500 mg every 6 h", "Erythromycin 500 mg every 6 h", "7"], ["Infected eczema", "Cloxacillin 500 mg every 6 h, or cefalexin 500 mg every 8 h", "–", "5–7"], ["Erythrasma", "Erythromycin 500 mg every 6 h", "–", "5"], ["Cellulitis of the face, or after a difficult operation", "Cloxacillin 500 mg every 6 h + metronidazole 500 mg every 8 h", "Cefalexin 500 mg every 6 h + metronidazole", "7"], ["Deep skin infection", "Ampicillin 25 mg/kg IV every 6 h + metronidazole 7.5 mg/kg IV every 8 h + gentamicin 7.5 mg/kg IV once a day", "By culture", "5–7"]])}` },
{ top: "a-blood", post: `<h3>What this guideline calls sepsis</h3><p>${P(61)}. A new organ problem from infection: SOFA score up by 2 or more. About 1 in 10 die. Septic shock: a vasopressor is needed for a mean pressure of 65 and lactate is above 2 after enough fluid. More than 4 in 10 die.</p><p><a href="#/bt/sepsis">Open the 2025 sepsis guide</a>.</p>` },
{ top: "c-chest", pre: chart("Child with cough", [d("Fast breathing or chest indrawing?"), a, b([["Neither", ok("Cough or cold. No antibiotic")], ["Present", d("Cannot drink, drowsy, blue, SpO₂ under 90%?"), b([["Danger signs", e("Oxygen. Ampicillin + gentamicin, or ceftriaxone")], ["No danger signs", s("Amoxicillin at home. See again on day 3")]])]])]) },
{ top: "c-brain", post: `<h3>Children: more endocarditis doses</h3><p>${P(41, 43)}. Vancomycin 15 mg/kg every 6 h, with gentamicin 3 mg/kg once a day for 2 weeks, if penicillin and ceftriaxone cannot be used. Take at least 3 blood cultures, 30 minutes apart. Check hearing and kidneys on gentamicin or vancomycin.</p>` },
{ top: "c-belly" },
{ top: "newborn", pre: chart("Sick newborn", [e("Not feeding, floppy, fits, fast breathing, too hot or too cold"), a, s("Glucose. Blood culture. Lumbar puncture if stable"), a, e("Ampicillin + gentamicin within the hour"), a, d("Meningitis possible?"), a, s("If so: ampicillin 100 mg/kg per dose; cefotaxime in place of gentamicin"), a, b([["Culture clean, well", ok("Ask the paediatrician when to stop")], ["Sepsis", s("7 to 10 days")], ["Meningitis", s("14 to 21 days")]])]), post: `<h3>Babies of 2 kg or less: mg/kg for EACH dose</h3><p>${P(68, 70)}</p>${tbl(["Drug", "Day 0–7", "Day 8–28"], [["Ampicillin, not meningitis", "50 every 12 h", "75 every 12 h"], ["Cloxacillin", "25 every 12 h", "25 every 8 h"], ["Cefazolin", "25 every 12 h", "25 every 8 h"], ["Cefotaxime, ceftazidime", "50 every 12 h", "50 every 8 h"], ["Meropenem, sepsis", "20 every 12 h", "20 every 8 h"], ["Meropenem, meningitis", "40 every 8 h", "40 every 8 h"], ["Ciprofloxacin", "10 every 12 h", "10 every 12 h"], ["Erythromycin", "10 every 12 h", "10 every 8 h"], ["Clindamycin", "5 every 8 h", "5 every 8 h"], ["Metronidazole, after a loading dose", "7.5 every 12 h", "Printed as “see foot note”, but the note is missing"], ["Piperacillin-tazobactam", "100 every 8 h", "80 every 6 h"]])}
<h3>Any weight</h3><p>Azithromycin 10, rifampicin 10 and amphotericin B 1 mg/kg, each once a day.</p>
<h3>Vancomycin: by weeks of pregnancy and creatinine</h3>${tbl(["Creatinine mg/dL, 28 weeks or less", "Creatinine, over 28 weeks", "Each dose"], [["Under 0.5", "Under 0.7", "15 mg/kg every 12 h"], ["0.5–0.7", "0.7–0.9", "20 mg/kg once a day"], ["0.8–1", "1–1.2", "15 mg/kg once a day"], ["1.1–1.4", "1.3–1.6", "10 mg/kg once a day"], ["Over 1.4", "Over 1.6", "15 mg/kg every 48 h"]])}
<h3>Example</h3><p>Baby of 3 kg, day 2, born at term. Ampicillin 50 mg/kg × 3 = <b>150 mg every 12 hours</b>. Gentamicin 4 mg/kg × 3 = <b>12 mg once a day</b>.</p>
<h3>More illnesses</h3>${tbl(["Illness", "Drug"], [["Breast abscess", "Cloxacillin; MRSA vancomycin + cefotaxime; Gram-negative gentamicin"], ["Impetigo", "Cloxacillin 5 days"], ["Urine infection", "Ampicillin + gentamicin: bladder 7 days, kidney 10–14. Comes back: look for a cause"], ["Middle ear", "Cloxacillin + gentamicin"], ["Salmonella in the gut", "Ampicillin 7–10 days. Look for meningitis and joint infection"]])}` },
{ top: "surgery", pre: chart("One dose before the operation", [d("Clean operation without an implant?"), a, b([["Yes, clean", ok("Often none. Check the table")], ["Bowel, bile, birth, implant, bone", s("Cefazolin 2 g IV, 15 to 30 minutes before the cut"), s("Bowel, head and neck: add metronidazole")]]), a, d("Over 3 hours, or 1500 mL lost?"), a, s("If so, a second dose"), a, ok("No more after the operation")]), post: `<h3>Heart valve at risk</h3><p>${P(66, 67)}. The old rule in this book for throat, gut and urinary operations is ampicillin 1 g IV, then 500 mg 6 hours later; with a prosthetic valve, also gentamicin 120 mg once. Penicillin allergy: vancomycin 1 g + gentamicin 120 mg. Ask the heart doctor: newer practice limits this to dental work in high-risk hearts.</p>` },
{ top: "kidney" },
{ id: "harm", title: "Side effects and drug clashes", html: `
<p>${P(75, 79)}</p>
${tbl(["Drug", "Harm", "Clashes and care"], [
["Gentamicin, amikacin", "Kidney, more after 7–10 days. Hearing or balance in 2–4%, permanent in half of those with hearing loss", "Furosemide: ears. Ciclosporin: kidney"],
["Penicillins", "Rash, diarrhoea; anaphylaxis is rare", "Very high doses: salt load, fits"],
["Cephalosporins", "Diarrhoea, rash. Fits in kidney failure", "Raise the effect of warfarin"],
["Meropenem, imipenem", "Liver tests, fits (imipenem more)", "<b>Valproate stops working</b>: do not combine"],
["Vancomycin", "Flushing if fast, vein pain", "With gentamicin: kidney and ear"],
["Erythromycin", "Nausea, cramps", "Warfarin, theophylline, ciclosporin and epilepsy drugs rise. Rhythm risk with amiodarone"],
["Metronidazole", "Metal taste; nerve pain in long use", "Alcohol. Warfarin and phenytoin rise"],
["Ciprofloxacin", "Tendon, nausea", "Theophylline and NSAIDs: fits. Warfarin rises. Care in epilepsy, myasthenia, G6PD deficiency"],
["Co-trimoxazole", "Rash, high potassium, low blood count", "Warfarin, diabetes tablets and epilepsy drugs rise. Amiodarone: rhythm"],
["Doxycycline", "Gullet ulcer, sun rash, stained teeth", "Water, stay upright. Not with acne retinoids by mouth"],
["Chloramphenicol", "Bone marrow", "Warfarin, phenytoin and diabetes tablets rise"],
["Rifampicin", "Orange urine, liver", "<b>The contraceptive pill fails.</b> Many drugs fall"],
["Nitrofurantoin", "Nausea, dizziness", "Not in newborns; care in G6PD deficiency and weak kidneys"],
["Aciclovir", "Kidney, confusion", "Slow drip with fluid"],
["Griseofulvin", "Headache", "Not in pregnancy. The pill fails. Men: no fathering for 6 months"]])}` },
{ top: "resistance" },
{ id: "patient", title: "What to tell the patient", html: L(["This medicine kills bacteria. It does nothing for a cold or flu.", "Take each dose on time, until the day the doctor wrote.", "Do not share it, keep the rest or buy it again by yourself.", "Rash, swelling, wheeze or yellow eyes: stop and come at once.", "Not better in 2 to 3 days, or worse: come back.", "Metronidazole: no alcohol. Doxycycline: full glass of water, do not lie down for 30 minutes.", "Rifampicin: urine turns orange, and the contraceptive pill may fail."]) },
{ id: "compare", title: "Bhutan 2018 compared with newer guidelines", html: `<p>Compared with WHO AWaRe 2022 and with Bhutan’s own newer books: the sepsis guide 2025 and the standard treatment guideline 2024. Where Bhutan’s newer book differs, follow the newer one.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Rules</h3>
${qa("Student", "Name the three WHO groups.", "Access, Watch, Reserve. Use Access first.")}
${qa("Student", "When do you review a first-guess antibiotic?", "At 48–72 hours.")}
${qa("Student", "Which two drugs work as well by mouth as by drip?", "Ciprofloxacin and metronidazole.")}
${qa("Student", "Why may gentamicin be given once a day?", "It works as well and harms the kidney less.")}
${qa("Student", "Does cefazolin kill enterococcus?", "No. No cephalosporin in common use here does.")}
${qa("Intern", "Hives and wheeze 10 minutes after ampicillin, 3 years ago. Give amoxicillin?", "No. It is an immediate allergy.")}
${qa("Intern", "Vancomycin runs in 15 minutes; the face turns red and BP falls. What is it?", "An infusion reaction, not a true allergy. Stop, treat, then run it over at least 1 hour.")}
${qa("Student", "Doxycycline is not for whom?", "Children under 8, and women after 18 weeks of pregnancy.")}
<h3>Adults</h3>
${qa("Intern", "Ceftriaxone dose in meningitis?", "2 g every 12 hours. The 1 g in this book is too low.")}
${qa("Intern", "When does dexamethasone go in?", "Just before the first antibiotic. The book says 20 minutes before.")}
${qa("Doctor", "Why add ampicillin over 50 years?", "Listeria. Ceftriaxone does not kill it.")}
${qa("Intern", "How many blood cultures before treating endocarditis?", "Three or more.")}
${qa("Doctor", "Staphylococcal endocarditis on the left side: drug and time?", "Cloxacillin 2 g every 4 hours for 6 weeks.")}
${qa("Student", "Healthy adult with pneumonia at home?", "Doxycycline 100 mg every 12 hours, 5 days.")}
${qa("Doctor", "Why not ciprofloxacin for pneumonia?", "It is weak against pneumococcus.")}
${qa("Intern", "Woman with burning urine, no fever?", "Nitrofurantoin. WHO: 50 mg every 6 hours, or 100 mg slow-release every 12 hours, for 5 days.")}
${qa("Intern", "She has fever and loin pain. Same drug?", "No. Nitrofurantoin does not reach the kidney. Culture, then ciprofloxacin or ceftriaxone.")}
${qa("Doctor", "Gonorrhoea: ciprofloxacin or ceftriaxone?", "Ceftriaxone 250 mg IM with azithromycin 1 g. Ciprofloxacin worked against only 15% in Thimphu in 2016.")}
${qa("Doctor", "Early syphilis?", "Benzathine penicillin 2.4 MU IM once.")}
${qa("Intern", "Septic abortion?", "Ampicillin + metronidazole IV, and early surgery. Think of adding gentamicin in sepsis.")}
${qa("Intern", "A boil of 2 cm in a well person?", "Open it. An antibiotic is needed only if it spreads.")}
${qa("Doctor", "Open fracture type III, 60 kg. Gentamicin?", "5 mg/kg = 300 mg <b>once a day</b>. Never every 8 hours.")}
${qa("Doctor", "Diabetic foot with a bone in the wound. First step?", "Tissue culture, surgeon, then a drug by culture. If very ill, treat as sepsis at once.")}
${qa("Doctor", "Fever and neutrophils 200. What do you give?", "Culture, then piperacillin-tazobactam within the hour.")}
<h3>Children and newborns</h3>
${qa("Intern", "Child of 12 kg, simple pneumonia. Amoxicillin?", "25–40 mg/kg every 12 h = 300–480 mg every 12 hours. See again on day 3.")}
${qa("Doctor", "Child of 15 kg with bladder infection. Nitrofurantoin?", "1 mg/kg = 15 mg every 6 hours. The printed dose would give 75–105 mg each time.")}
${qa("Doctor", "Child with meningitis, 10 kg. Ceftriaxone?", "50 mg/kg = 500 mg every 12 hours.")}
${qa("Intern", "Child drools and sits forward. Look in the throat?", "No. Call for airway help.")}
${qa("Doctor", "Jaundiced newborn with sepsis. Which cephalosporin do you avoid?", "Ceftriaxone. Use cefotaxime.")}
${qa("Doctor", "Preterm of 30 weeks, day 3. Gentamicin?", "5 mg/kg every 48 hours.")}
<h3>Surgery and kidneys</h3>
${qa("Student", "When do you give cefazolin before an operation?", "Within 60 minutes before the cut, best 15–30.")}
${qa("Intern", "The surgeon asks for 5 days of antibiotic after a clean hernia mesh. Your answer?", "One dose before the cut is enough. More days do not help and raise resistance.")}
${qa("Doctor", "Co-trimoxazole with CrCl 12?", "Do not use.")}
${qa("Doctor", "Patient on valproate needs a wide antibiotic. Which one do you avoid?", "Meropenem. The valproate level falls and fits return.")}
<h3>Cases</h3>
${qa("Case", "Farmer of 35, fever for 6 days, headache, dry cough, black scab in the armpit. What do you give?", O(["Scrub typhus until proved otherwise.", "Doxycycline 100 mg every 12 hours. If vomiting or pregnant: azithromycin.", "Amoxicillin and ceftriaxone do not work.", "Fast breathing, low pressure or confusion: treat as sepsis and refer."]))}
${qa("Case", "Woman of 70: shaking chills, yellow eyes, pain under the right ribs. What do you do?", O(["Bile duct infection.", "Blood cultures. Ampicillin + gentamicin, or ceftriaxone, with metronidazole if long blocked.", "Check creatinine before the second gentamicin dose.", "Ultrasound and drainage: antibiotics alone fail."]))}
${qa("Case", "Urine culture grows E. coli in a well man of 80 with a catheter. No fever. Treat?", "No. This is a carrier state. Remove the catheter if you can.")}` },
refs("nag", ["aware22", "btstg24", "btsep25", "msdie", "msdmening", "bturine26"])
]});
})();
