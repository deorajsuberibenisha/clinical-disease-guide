/* Bhutan guidelines: Management of Multidrug-Resistant Organisms (carbapenem-resistant organisms), 1st edition 2026. Our own summary; pg = printed page, pdf = page in the PDF (printed + 11) */
CDG_BT.add("mdro", [
{ id: "find", pg: "2–8", pdf: 13, t: "Who may carry it, and what to do on admission",
  one: ["Ask every patient: **\"Were you in a hospital abroad for more than 24 hours in the last 12 months?\"** If yes: isolate first, then send cultures."],
  b: [
    ["s", "High risk", ["Hospital treatment abroad in the last year", "Carbapenem-resistant germ found before", "Intensive care, high dependency, cancer or kidney unit", "On a ventilator, or with a catheter or line", "Long hospital stay, or many antibiotics", "Contact with a hospital outbreak"]],
    ["do", "Treated abroad over 24 hours in the last 12 months", ["Put an alert on the file and **isolate at once**", "Send blood, urine and sputum cultures, and pus from any open wound", "Tell the infection control team", "Negative: stop isolation. Positive: continue, and treat only if there is infection"]],
    ["tb", "Carrier or infected?", ["", "Carrier", "Infected"], [["Germ grows", "Yes", "Yes"], ["Fever, pus, shock, high CRP", "No", "Yes"], ["Antibiotic", "**No**", "Yes"], ["Isolation", "Yes", "Yes"]]],
    ["p", "Routine screening", "Bhutan does not screen everyone yet: there are not enough culture plates, staff or isolation rooms. In an outbreak the infection control team decides whom to screen."]],
  flag: ["The guideline says carriers have no illness and can still spread the germ. It does not say in words \"do not treat carriers\". That line is our reading of it."] },

{ id: "isolate", pg: "9–15", pdf: 21, t: "Isolation, cleaning and visitors",
  one: ["**Clean hands** protect more patients than anything else. Add gloves and an apron for every contact, and give the patient their own room and equipment."],
  b: [
    ["s", "Room", ["One or two cases: single rooms. More: keep them together, 3–6 feet apart, with curtains", "Germ in sputum: **keep apart from other carriers**", "Sign on the door, door closed", "Care for the other patients first, then these"]],
    ["s", "Every contact", ["Alcohol rub or soap before and after", "Gloves and apron; mask and eye cover if fluid may splash", "Take them off before you leave, then clean hands again", "Own stethoscope, BP cuff and dressing set. Clean shared machines before the next patient"]],
    ["tb", "Cleaning", ["What", "How"], [["Room and high-touch surfaces", "Detergent, then **0.5% bleach, 3 times a day or more**"], ["Linen", "Soak in 0.5% bleach for 10–15 minutes, rinse, then laundry"], ["After discharge", "10% hydrogen peroxide with 0.01% silver nitrate. Leave the room empty for 1 hour or more"]]],
    ["s", "Moving and visitors", ["Leave the room only for essential tests; phone ahead", "One healthy attendant. Teach them to clean hands and wear a mask"]],
    ["s", "Going home", ["Write the alert on the discharge summary", "Clean hands often; do not share towels or razors", "Wash clothes and sheets warm, and dry them well"]]],
  flag: ["Figure 3 prints **0.1%** bleach in one box for ordinary surfaces. For these patients the text says 0.5% every time. Use 0.5%."] },

{ id: "clear", pg: "17", pdf: 28, t: "The patient comes back: isolate again?",
  one: ["**Yes, for 12 months after the last positive culture**, even if later cultures were negative."],
  b: [
    ["tb", "Last positive culture", ["When", "Do"], [["Under 12 months ago", "Isolate. Negative tests do not change this"], ["Over 12 months ago", "Test for clearance"]]],
    ["do", "Clearance test", ["Two sets of samples, at least 24 hours apart: sputum, blood, urine or wound, as fits", "All negative: stop the extra precautions", "Decide **with** the infection control team and an infection doctor", "Screen again at every later overnight admission"]]] },

{ id: "treat", pg: "18–20", pdf: 29, t: "Which drug for which germ",
  one: ["Ask the laboratory for the **enzyme** (NDM, KPC, OXA-48): it chooses the drug. Speak to an infection specialist before the first dose of any of these."],
  b: [
    ["tb", "Klebsiella and E. coli", ["Enzyme", "First", "Then"], [["NDM", "Ceftazidime-avibactam **together with** aztreonam, over 3 hours", "Cefiderocol"], ["KPC or OXA-48", "Ceftazidime-avibactam", "Cefiderocol"], ["Not known", "Ceftazidime-avibactam", "Cefiderocol; polymyxin B only if nothing else"]]],
    ["tb", "Pseudomonas", ["Enzyme", "First", "Does not work"], [["Not known", "Ceftazidime-avibactam, or ceftolozane-tazobactam", "–"], ["VIM or NDM", "Cefiderocol", "Both of the drugs above"], ["KPC or GES", "Ceftazidime-avibactam", "Ceftolozane-tazobactam (KPC)"]]],
    ["s", "Acinetobacter: always two drugs at first", ["**High-dose ampicillin-sulbactam**, plus one of:", "Minocycline (not under 8 years), better than tigecycline", "Polymyxin B; in urine infection use colistin", "Amikacin, meropenem or tigecycline", "Cefiderocol, as the last resort"]],
    ["red", "Wrong drug for the place", ["**Tigecycline:** not for blood, urine or hospital pneumonia", "**Polymyxin B:** not for urine"]],
    ["s", "Good habits", ["Narrow the drug as soon as the results are back", "Drain pus and remove lines", "Short courses are often enough"]]],
  cmp: [
    ["NDM germs", "Ceftazidime-avibactam with aztreonam first", "IDSA 2026: aztreonam-avibactam in one drug, or cefiderocol, first. The Bhutan pair is the other choice", "Use the pair; the newer drug may not be here", "diff", ["idsa26"]],
    ["Acinetobacter", "High-dose ampicillin-sulbactam plus another", "IDSA 2026: **sulbactam-durlobactam** with a carbapenem first; ampicillin-sulbactam while waiting for it", "Bhutan's plan is right where the new drug is missing", "diff", ["idsa26"]],
    ["Pseudomonas with VIM or NDM", "Cefiderocol", "IDSA 2026: the same", "No difference", "same", ["idsa26"]]] },

{ id: "doses", pg: "20–25", pdf: 31, t: "Doses, kidneys and side effects",
  one: ["Most of these run as **long drips of 3–4 hours**. Check creatinine every day with colistin or polymyxin B."],
  b: [
    ["tb", "Adult dose, normal kidneys", ["Drug", "Dose", "Each over"], [["Ceftazidime-avibactam", "2.5 g every 8 h", "3 hours"], ["Aztreonam, with it", "2 g every 8 h", "3 hours"], ["Meropenem", "2 g every 8 h", "3 hours"], ["Piperacillin-tazobactam", "4.5 g every 8 h", "4 hours"], ["Ampicillin-sulbactam", "9 g every 8 h", "4 hours"], ["Ceftolozane-tazobactam", "3 g every 8 h", "3 hours"], ["Cefiderocol", "**2 g every 8 h** (see the warning)", "3 hours"], ["Minocycline", "200 mg, then 100 mg every 12 h", "1 hour"], ["Tigecycline", "200 mg, then 100 mg every 12 h", "½–1 hour"], ["Polymyxin B", "20,000–25,000 units/kg, then 12,500–15,000 units/kg every 12 h", "First ½–1 hour, then 1–2"], ["Colistin", "9 million units, then 4.5 million units every 12 h", "First ½–1 hour, then 1–2"]]],
    ["tb", "Weak kidneys", ["Drug", "CrCl mL/min", "Dose"], [
      ["Ceftazidime-avibactam", "31–50<br>16–30<br>6–15<br>5 or less", "1.25 g every 8 h<br>0.94 g every 12 h<br>0.94 g once a day<br>0.94 g every 48 h, after dialysis"], ["Meropenem", "25–49<br>10–24<br>Under 10", "1–2 g every 12 h<br>0.5–1 g every 12 h<br>0.5–1 g once a day"], ["Ampicillin-sulbactam", "60–89<br>30–59<br>15–29<br>Under 15", "6 g every 8 h<br>3 g every 6 h<br>3 g every 8 h<br>3 g every 12 h"], ["Cefiderocol", "120 or more<br>60–119<br>30–59<br>15–29<br>Under 15", "2 g every 6 h<br>2 g every 8 h<br>1.5 g every 8 h<br>1 g every 8 h<br>750 mg every 12 h"], ["Aztreonam", "10–29<br>Under 10", "1 g every 6–8 h<br>2 g once a day"], ["Piperacillin-tazobactam", "20 or less", "4.5 g every 12 h"], ["Polymyxin B, tigecycline", "Any", "No change"], ["Colistin", "Under 90", "Reduce: use the table in the PDF, page 31"]]],
    ["p", "Units: the commonest mistake", "Polymyxin B: 1 mg = 10,000 units. Colistin: 1 mg of colistin base = about 2.67 mg of colistimethate = about 30,000 units. Write the dose in **million units**, never as \"mg\" alone."],
    ["tb", "Watch for", ["Drug", "Harm"], [["Polymyxin B, colistin", "Kidney failure, numb face or limbs, weakness, confusion, fits. Lower the dose or slow the drip"], ["Minocycline", "Severe rash with organ damage, dizziness, sun rash, stained teeth"], ["Tigecycline, cefiderocol, aztreonam", "Liver injury"], ["Ampicillin-sulbactam, ceftazidime-avibactam", "Diarrhoea, and C. difficile"]]],
    ["s", "Children", ["This guideline has **no child doses**. It says tigecycline and cefiderocol are not established in children. Ask a specialist"]]],
  cmp: [
    ["Polymyxin B", "20,000–25,000 units/kg, then 12,500–15,000 every 12 hours", "WHO AWaRe 2022: 2.5 mg/kg (25,000 units/kg), then 1.5 mg/kg (15,000) every 12 hours", "No real difference", "same", ["aware22"]],
    ["Cefiderocol", "Every 6 hours in one table, every 8 in another", "WHO AWaRe 2022: 2 g every 8 hours", "Every 8 hours; every 6 hours only if CrCl is 120 or more", "diff", ["aware22"]],
    ["Piperacillin-tazobactam, weak kidneys", "4.5 g every 12 hours", "Bhutan's 2025 sepsis guide: 2.25 g every 8 hours", "The two national guides differ. Write down which one you follow", "diff", ["btsep25"]]],
  flag: ["**Cefiderocol** is 2 g every **6** hours in the dose table, but the kidney table gives that only for CrCl 120 or more, and every 8 hours for 60–119. We show every 8 hours."] }
]);
