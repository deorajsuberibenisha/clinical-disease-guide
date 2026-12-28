/* Bhutan guidelines: Management of Multidrug-Resistant Organisms (carbapenem-resistant organisms), 1st edition 2026. Our own summary; pg = printed page, pdf = page in the PDF (printed + 11) */
(function () {
const topics = [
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
];
const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/mdro.pdf", 11);
const COL = [["90 or more", 360], ["80 to under 90", 340], ["70 to under 80", 300], ["60 to under 70", 275], ["50 to under 60", 245], ["40 to under 50", 220], ["30 to under 40", 195], ["20 to under 30", 175], ["10 to under 20", 160], ["5 to under 10", 145], ["Under 5", 130]];
CDG_BT.chapter({
g: "mdro", title: "Resistant bacteria (MDRO, CRO): Bhutan national guideline 2026", pdf: PDF, topics,
subtitle: "The whole Ministry of Health guideline on carbapenem-resistant bacteria, compared with WHO and IDSA, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["mdr-gram-negative-infections", "amr-stewardship", "mrsa-infection", "sepsis-adult", "central-venous-catheter", "urinary-catheter-care"],
cmp: [
  ["Screening swabs", "No routine screening now; cultures only", "WHO 2017: screen patients at risk for carriage: known carriers, contacts, recent hospital stay in a risk area, ICU and similar units. Stool or a rectal swab, at least once, soon after admission", "Until swabs are available, isolate by history and send clinical cultures. A normal urine and blood culture does not exclude a gut carrier", "diff", ["whocre17"]],
  ["Contacts of a case", "Screened only in an outbreak, on advice", "WHO 2017: contacts in the same room or ward are a group to screen", "Write a list of room neighbours, so that they can be found later", "diff", ["whocre17"]],
  ["Isolation", "Single room with toilet; more than two cases: together", "WHO 2017: the same, strongly recommended", "Follow it", "same", ["whocre17"]],
  ["Special staff for these patients", "Not possible now: care for other patients first", "WHO 2017: separate staff are supported by evidence, but may not be feasible", "Keep the same order in every round: clean patients first", "adds", ["whocre17"]],
  ["Bleach strength", "0.5%, at least 3 times a day", "WHO 2017: the best agent is not known; three studies used 1000 ppm, which is 0.1%", "Use 0.5% as Bhutan says. It is stronger: rinse metal, wear gloves, open a window", "diff", ["whocre17"]],
  ["Checking the work", "Regular audit and feedback by the infection control team", "WHO 2017: strongly recommended for every part, including hand hygiene", "Ask for your ward’s hand hygiene score", "same", ["whocre17"]],
  ["Strain matters?", "Would separate enzyme producers from others, if tests were available", "WHO 2017: act on all carbapenem-resistant strains, whatever the mechanism", "Do not wait for the enzyme test to isolate", "same", ["whocre17"]]
],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Carbapenem-resistant organisms (CRO) are bacteria that even meropenem may not kill. <b>Find them by history, isolate at once, clean your hands, and treat only true infection.</b></p>
<div class="glance">
<div><h4>Ask everyone</h4><p>In a hospital abroad for more than 24 hours in the last 12 months?</p></div>
<div><h4>Yes</h4><p><b>Isolate first</b>, then send blood, urine, sputum and wound cultures.</p></div>
<div><h4>Carrier</h4><p>Germ grows, patient is well. <b>Isolate, no antibiotic.</b></p></div>
<div><h4>Infected</h4><p>Germ and illness. Ask for the enzyme, call an infection doctor, remove the source.</p></div>
<div><h4>Every contact</h4><p>Hands, gloves, apron. Mask and eye cover for splashes.</p></div>
<div><h4>Room</h4><p><b>0.5% bleach at least 3 times a day.</b> Own equipment.</p></div>
<div><h4>Comes back</h4><p>Isolate for <b>12 months</b> after the last positive culture.</p></div>
<div><h4>Doses</h4><p>Long drips of 3 to 4 hours. Check the kidneys.</p></div>
</div>
${box("red", "Three traps", L(["<b>Units:</b> colistin and polymyxin B are written in mg or in units. A mix-up can give a wrong dose by many times.", "<b>Tigecycline</b> does not treat blood or urine infection. <b>Polymyxin B</b> does not treat urine infection.", "<b>Cefiderocol</b> is printed every 6 hours in one table and every 8 hours in another. Use 8 hours, unless the kidneys work unusually fast (CrCl 120 or more)."]))}` },
{ id: "what", title: "What these germs are", html: `
<p>${P(1, 3)}. Multidrug-resistant means resistant to at least three different antibiotics. The bacteria often live quietly in the gut. They cause illness when they enter a wound, the lungs, the urine or the blood, often along a tube or catheter.</p>
${tbl(["Short name", "Germ"], [["CRE", "Carbapenem-resistant Enterobacterales, such as Klebsiella and E. coli"], ["CRPA", "Carbapenem-resistant Pseudomonas"], ["CRAB", "Carbapenem-resistant Acinetobacter"], ["CPE", "CRE that makes an enzyme (carbapenemase) that destroys carbapenems: NDM, KPC, OXA-48, VIM, IMP"], ["Others", "MRSA, VRE, ESBL producers, Candida auris, C. difficile"]])}
<h3>How they spread</h3>${L(["<b>Hands</b>, equipment and surfaces: most important", "Drops from coughing or sneezing, over a short distance", "Sometimes air, during procedures that make a spray"])}
<p>No fixed incubation period. A patient can pass the germ on for as long as it is found.</p>
<h3>Why it matters</h3><p>The guideline quotes 7.7 million deaths a year from bacterial infection in the world, 1.27 million of them caused by resistance. In South Asia it gives 76.8 deaths per 100,000 people linked to resistance. There is no figure for Bhutan yet, but the national laboratory finds these germs often in medical, surgical, ICU and high-dependency patients.</p>` },
{ top: "find", pre: chart("On admission", [d("Hospital abroad over 24 hours in the last 12 months, or transfer from abroad?"), a, b([["Yes", e("Isolate now, before results"), s("Blood, urine, sputum, wound cultures"), d("CRO found?"), b([["Found", e("Go on with isolation")], ["Not found", ok("Stop isolation")]])], ["No", d("CRO found before?"), b([["Yes, under 12 months", e("Isolate")], ["Yes, over 12 months", s("Isolate and test for clearance")], ["Never", ok("Standard care. Watch the risk groups")]])]])]) },
{ id: "lab", title: "The laboratory", html: `
<p>${P(5, 6)}</p>
${chart("From sample to answer", [s("Sample, incubate 18 to 24 hours"), a, d("Growth?"), a, b([["No", ok("No growth reported")], ["Yes", s("Name the germ. Test antibiotics, 18 to 24 hours more"), d("Carbapenem resistant?"), b([["Not CRO", ok("Normal report")], ["CRO", e("Rapid enzyme test. Phone the doctor and the infection control team")]])]])])}
${tbl(["Looking for", "Send"], [["CPE carriage", "Rectal or perianal swab, stool, fluid from tubes or drains, urine if there is a catheter, open wounds"], ["Pseudomonas or Acinetobacter carriage", "Rectal or perianal swab, wounds, stoma sites, sputum or tracheal fluid"]])}
<p>The first list is tested first. If all are resistant, higher drugs including meropenem are tested. The rapid kits look for OXA-48, KPC, NDM, VIM and IMP, and for the Acinetobacter enzymes OXA-40/58.</p>` },
{ top: "isolate", pre: chart("Every time you enter the room", [s("Clean hands"), a, s("Gloves and apron. Splash risk: mask and eye cover"), a, s("Care. Use the equipment that stays in the room"), a, s("Take off gloves and apron inside; infectious waste"), a, e("Clean hands again"), a, s("Shared machine? Disinfect it and let it dry")]), post: `<h3>ICU and high dependency</h3><p>${P(11, 12)}. There are no isolation rooms there, so treat <b>each bed as its own room</b>: change gloves and apron and clean hands between beds. Sign on each bed. In an outbreak, keep all cases on one side. The unit is deep-cleaned on the advice of the infection control team.</p><h3>Cleaning a surface</h3>${chart("Which bleach?", [d("Resistant germ, high-touch surface or high-risk area?"), a, b([["No", s("Detergent, then 0.1% bleach")], ["Yes", e("Detergent, then 0.5% bleach")]])])}<h3>After the patient leaves (terminal cleaning)</h3>${chart("Terminal cleaning", [s("Tell the infection control unit"), a, s("Assess the risk. Is fogging needed?"), a, b([["Yes", s("Clean first. Prepare the room and the disinfectant"), s("Fog. Air the room"), ok("Clearance")], ["No", s("Tell the hospital managers and the ward. Clean with 0.5% bleach")]]), a, ok("Empty for at least 1 hour, then the next patient")])}<h3>Hands: the five moments</h3><p>${P(28)}</p>${O(["Before you touch the patient", "Before a clean or sterile task", "After risk of contact with body fluid", "After you touch the patient", "After you touch things around the patient"])}` },
{ id: "roles", title: "Who does what", html: `
<p>${P(6, 10)} and ${P(25)}</p>
${tbl(["Person", "Job"], [
["Doctor", "Isolate by history, send cultures, tell the infection control team, tell the patient, tell the ward or hospital that receives or sent the patient, narrow the antibiotic"],
["Nurse", "Flag old records, isolate, hands and gloves, tell the infection control team and the next nurse"],
["Emergency staff", "Check the old record on arrival. Do not wait for the ward to isolate"],
["Laboratory", "Correct, fast result. Phone it"],
["Infection control and antibiotic team", "Rules, teaching, list of cases, outbreaks, audits, advice on drugs"],
["Managers", "Supplies, rooms, training"],
["Cleaners and support staff", "High-touch surfaces, waste, protective clothing, record of cleaning, report damage or lack of supplies"]])}
<p>All staff should do the online course on resistant germs, infection control and antibiotic use.</p>` },
{ top: "clear", pre: chart("Readmission of a known carrier", [d("Last positive culture under 12 months ago?"), a, b([["Yes", e("Isolate, even if later tests were negative")], ["No", s("Two sets of samples, at least 24 hours apart"), d("All negative?"), b([["All negative", ok("Stop extra precautions, with the infection team")], ["Any positive", e("Isolate. A new 12 months starts")]])]]), a, s("Keep the alert in the record. Screen at each overnight admission")]) },
{ top: "treat", pre: chart("Culture grows a CRO: treat or not?", [d("Is the patient ill from this germ?"), a, b([["No", ok("Carrier: isolate, no antibiotic")], ["Yes", s("Remove the source: pus, line, catheter"), s("Ask for the enzyme. Call an infection doctor")]]), a, d("Which germ?"), a, b([["Klebsiella or E. coli", s("NDM: ceftazidime-avibactam + aztreonam"), s("KPC or OXA-48: ceftazidime-avibactam")], ["Pseudomonas", s("VIM or NDM: cefiderocol"), s("KPC or GES: ceftazidime-avibactam"), s("None of these: that, or ceftolozane-tazobactam")], ["Acinetobacter", e("High-dose ampicillin-sulbactam + a second drug")]]), a, ok("Review with results. Narrow. Set a stop date")]) },
{ top: "doses", post: `<h3>More from the dose tables</h3>${tbl(["Drug", "CrCl mL/min", "Dose"], [["Ceftolozane-tazobactam", "30–50<br>15–29<br>Under 15 or dialysis", "750 mg or 1.5 g every 8 h<br>375 or 750 mg every 8 h<br>150 or 450 mg every 8 h, after a loading dose"], ["Sulbactam, high dose", "Normal kidneys", "3 g every 8 h, over 4 hours"], ["Tigecycline, severe liver disease (Child-Pugh C)", "Any", "100 mg once, then 25 mg every 12 h"], ["Ceftazidime-avibactam", "Over 50", "2.5 g every 8 h"]])}
<h3>Colistin by kidney function</h3><p>${P(22)}. The guideline gives mg of <b>colistin base for the whole day</b>, given in two halves. The unit columns are our calculation: 1 mg = 30,000 units.</p>
${tbl(["CrCl mL/min", "Base a day", "Million units a day", "Each 12 hours"], COL.map(([c, m]) => [c, m + " mg", (m * 0.03).toFixed(1), (m * 0.015).toFixed(1) + " million"]))}
${box("amber", "Two answers for normal kidneys", "The dose table gives 4.5 million units every 12 hours, 9 million a day. The kidney table gives 360 mg a day, which is 10.8 million. Ask the infection doctor or pharmacist which one to use, and write it in million units.")}
<h3>Polymyxin B: worked example, 60 kg</h3><p>First dose 20,000 to 25,000 units/kg = <b>1.2 to 1.5 million units</b>. Then 12,500 to 15,000 units/kg = <b>0.75 to 0.9 million units every 12 hours</b>. No change for weak kidneys.</p>
<h3>Bad reaction</h3><p>${P(23, 25)}. Stop the drug, tell the prescriber, treat, and report it to the pharmacy. Nerve and kidney harm from colistin usually gets better if it is mild: lower the dose or slow the drip.</p>` },
{ id: "stewardship", title: "Using antibiotics well", html: `
<p>${P(17, 18)}</p>${L(["Use the narrowest drug that works. Follow the guideline.", "Look at every antibiotic again when cultures return and as the patient changes.", "Length depends on the site, the response and the test. Short is often enough.", "Teach staff and patients. Do not share or keep left-over antibiotics."])}
<p>See the chapter on <a href="#/d/amr-stewardship">antibiotic stewardship</a>.</p><div class="calc" data-calc="mdrgncalc"></div>` },
{ id: "home", title: "What to tell the patient and family", html: `
<p>${P(16)}</p>${L(["You carry a germ that many antibiotics cannot kill. You can feel well and still pass it on.", "Clean your hands often, above all after touching the place where the germ lives, and after the toilet.", "Visitors and carers clean their hands too.", "Do not share towels or razors. Avoid public toilets where you can.", "Wash clothes and sheets at the warmest temperature on the label, and dry them well. Carry them home in a plastic bag.", "Clean the home with normal cleaners.", "<b>Tell every hospital and clinic</b> that you carry this germ. It is written on your discharge paper."])}` },
{ id: "compare", title: "Bhutan compared with WHO and IDSA", html: `<p>WHO 2017 is the main comparison for preventing spread, and IDSA 2026 for drugs. The IDSA points come from a published review of that guidance, not from the full text.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Basics</h3>
${qa("Student", "What does CRO mean?", "Carbapenem-resistant organism: bacteria resistant to drugs such as meropenem.")}
${qa("Student", "What is the difference between a carrier and an infected patient?", "Both have the germ. Only the infected patient is ill from it.")}
${qa("Student", "Can a carrier who feels well infect others?", "Yes, mainly by hands, equipment and surfaces.")}
${qa("Student", "What single measure prevents most spread?", "Hand hygiene.")}
${qa("Student", "Name the five moments of hand hygiene.", "Before touching the patient; before a clean task; after body fluid risk; after touching the patient; after touching the surroundings.")}
${qa("Student", "Which question finds imported cases?", "Were you in a hospital abroad for more than 24 hours in the last 12 months?")}
<h3>Isolation</h3>
${qa("Intern", "Do you wait for the culture before you isolate a patient from a hospital abroad?", "No. Isolate first; stop if the cultures are negative.")}
${qa("Intern", "Which cultures do you send?", "Blood, urine, sputum, and pus from any open wound.")}
${qa("Intern", "Two patients carry a CRO in the gut, one in the sputum. May all three share a room?", "No. Keep the patient with the germ in sputum apart from the others.")}
${qa("Intern", "What do you wear for a blood pressure check?", "Gloves and apron. Clean hands before and after.")}
${qa("Student", "Which bleach strength, and how often?", "0.5%, at least 3 times a day.")}
${qa("Intern", "What about the patient’s sheets?", "Soak in 0.5% bleach for 10 to 15 minutes, rinse, then laundry.")}
${qa("Intern", "How long must a room stay empty after terminal cleaning?", "At least 1 hour.")}
${qa("Doctor", "A carrier returns after 7 months with three negative cultures. Isolate?", "Yes. Under 12 months, negative cultures do not count.")}
${qa("Doctor", "And after 14 months?", "Two sets of samples at least 24 hours apart. If all are negative, stop the precautions together with the infection team, and screen again at each overnight stay.")}
<h3>Treatment</h3>
${qa("Doctor", "Urine of a well patient with a catheter grows a CRO. Antibiotic?", "No. Isolate, and remove or change the catheter if you can.")}
${qa("Doctor", "Why ask for the enzyme?", "It chooses the drug. For example, ceftazidime-avibactam alone fails against NDM.")}
${qa("Doctor", "Klebsiella with NDM in the blood. Which drugs?", "Ceftazidime-avibactam 2.5 g with aztreonam 2 g, every 8 hours, both together over 3 hours. Alternative: cefiderocol.")}
${qa("Doctor", "Which drugs fail against Pseudomonas with NDM or VIM?", "Ceftazidime-avibactam and ceftolozane-tazobactam. Use cefiderocol.")}
${qa("Doctor", "How do you treat CRAB?", "High-dose ampicillin-sulbactam with a second drug, at least until the patient is better.")}
${qa("Doctor", "How much sulbactam is in ampicillin-sulbactam 9 g every 8 hours?", "One third: 3 g a dose, 9 g a day.")}
${qa("Doctor", "Why not tigecycline for bloodstream infection?", "The guideline forbids it. Its blood level is too low.")}
${qa("Doctor", "Which polymyxin for a urine infection?", "Colistin. Polymyxin B does not work there.")}
${qa("Doctor", "Which antibiotic is not for children under 8 years, and why?", "Minocycline. It stains teeth.")}
${qa("Doctor", "CrCl is 25. Ceftazidime-avibactam dose?", "0.94 g every 12 hours.")}
${qa("Doctor", "A patient on colistin has numb lips and creatinine is rising. What do you do?", "This is nerve and kidney harm. Call the infection doctor, check the dose in units, lower it or slow the drip, or change the drug.")}
<h3>Cases</h3>
${qa("Case", "A man of 58 returns from a kidney transplant abroad with fever. What do you do in the emergency room?", O(["Side room, gloves, apron, sign, alert on the record.", "Sepsis steps at once. Isolation must not delay them.", "Cultures: blood, urine, sputum, wound.", "Tell the infection team. Ask them which first antibiotic covers a CRO.", "Tell the ward before he moves."]))}
${qa("Case", "ICU: three patients in one week grow CRAB in tracheal fluid. What do you do?", O(["Call the infection control team: possible outbreak.", "Put cases on one side of the unit, each with own equipment.", "Hands, gloves and apron between beds. More cleaning.", "Screen contacts as the team advises.", "Treat only those who are ill. Terminal cleaning when the team orders it."]))}
${qa("Case", "The nurse reads the order “colistin 300 mg twice a day”. What is wrong?", "The order does not say colistin base or colistimethate. Stop and ask. It must be written in million units.")}` },
refs("mdro", ["whocre17", "idsa26", "aware22", "btsep25"])
]});
})();
