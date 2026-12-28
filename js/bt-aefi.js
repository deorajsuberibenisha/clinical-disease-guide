/* Bhutan guidelines: National Guideline on Surveillance of Adverse Events Following Immunization, 3rd edition 2025. Our own summary; pages are printed page numbers (PDF page = printed + 11) */
(function () {
const topics = [
{ id: "what", pg: "1–5", pdf: 12, t: "What is an AEFI?",
  one: ["Any health problem **after** a vaccine. It need **not** be caused by the vaccine. Report first, decide the cause later."],
  b: [
    ["tb", "Five kinds", ["Kind", "Meaning", "Example"], [
      ["**Vaccine product**", "From the vaccine itself, although all was done well", "Fever fit 8 days after MMR"],
      ["**Quality defect**", "Fault from the factory, also of the syringe", "Bad batch"],
      ["**Immunization error**", "Our handling, prescribing or injecting; **can be prevented**", "Abscess, wrong diluent"],
      ["**Anxiety**", "Fear of the injection", "Fainting, fast breathing"],
      ["**Coincidence**", "Would have come without the vaccine", "Pneumonia next day"]]],
    ["s", "Why look for them?", ["Find our own mistakes and stop them", "Find a bad batch early", "Find new, unknown reactions (**signals**)", "Keep the trust of parents: the diseases are much worse than the vaccines"]],
    ["s", "In Bhutan", ["System since 2003, first guideline 2015, this is the third edition (2025)", "Seven steps in a circle: find, report, investigate, analyse, judge the cause, correct, tell people"]]],
  rel: [["vaccine-hesitancy", "Parents who doubt"]] },

{ id: "minor", pg: "6–8", pdf: 17, t: "Mild reactions: how often?",
  one: ["Common, start in 1 to 2 days, go by themselves. Fever after **MMR** comes later, about day 5 to 12."],
  b: [
    ["tb", "In 100 vaccinated people (rows put right, see box below)", ["Vaccine", "Sore, red, swollen", "Fever over 38 °C", "Cross, unwell"], [
      ["BCG", "90–95", "–", "–"], ["Hepatitis B", "Adults up to 30, children up to 5", "1–6", "–"], ["Hib", "5–15", "2–10", "–"], ["MMR", "Up to 10", "5–15", "Rash up to 5"],
      ["OPV", "None", "Under 1", "Under 1"], ["Tetanus, Td", "Up to 10", "Up to 10", "Up to 25"], ["Whole-cell pertussis (DTP, penta)", "Up to 50", "Up to 50", "Up to 60"], ["PCV", "About 30", "About 20", "About 20"]]],
    ["tb", "Words for “how often”", ["Word", "Share"], [["Very common", "10% or more"], ["Common", "1 to under 10%"], ["Uncommon", "0.1 to under 1%"], ["Rare", "0.01 to under 0.1%"], ["Very rare", "Under 0.01%"]]],
    ["s", "What to tell the parents", ["Vaccine works: the body answers", "Added: breastfeed and give drinks, light clothes, cool cloth on the sore place", "Added: paracetamol **15 mg/kg**, up to 4 times a day, if the child has fever and suffers; not before the vaccine as a routine", "Come back: cannot drink, fit, very sleepy, fast breathing, fever over 2 days, swelling that grows"]]],
  flag: ["Table 2.3 on page 7: the first column has **slipped down by one row**. It prints soreness for the oral drops (10%) and none for tetanus. Above it stands in the right place, as in the WHO table it was copied from. The IPV figure is therefore left out."],
  cmp: [["Paracetamol before the vaccine", "Not mentioned", "WHO: **not** as a routine before or at the injection, it may weaken the answer to some vaccines", "Only when fever or pain comes", "adds", ["whopain15"]]] },

{ id: "serious", pg: "7–9, 13", pdf: 18, t: "Serious reactions: how often and when?",
  one: ["**Serious** = death, danger to life, hospital, disability. Rare. The **time after the vaccine** helps most to judge."],
  b: [
    ["tb", "In 1 million doses (rows put right)", ["Vaccine", "Reaction", "Comes after", "In 1 million"], [
      ["**BCG**", "Node with pus", "2–6 months", "100–1000"], ["BCG", "Bone infection", "Up to years", "–"], ["BCG", "BCG disease of the whole body", "1–12 months", "–"],
      ["**Hepatitis B**", "Anaphylaxis", "0–1 hour", "1–2"],
      ["**MMR**", "Fever fit", "**5–12 days**", "330"], ["MMR", "Low platelets", "Up to 60 days", "30"], ["MMR", "Anaphylaxis", "0–1 hour", "1"],
      ["**OPV**", "Paralysis from the vaccine", "4–30 days", "Up to 0.4"],
      ["**Tetanus**", "Nerve pain and weakness of the arm", "2–28 days", "5–10"], ["Tetanus", "Anaphylaxis", "0–1 hour", "1–6"], ["Tetanus", "Abscess without germs", "1–6 weeks", "6–10"],
      ["**DTP**", "Crying over 3 hours", "0–2 days", "1000–60 000"], ["DTP", "Fit", "0–3 days", "600"], ["DTP", "Limp, pale child (HHE)", "0–1 day", "30–990"], ["DTP", "Anaphylaxis", "0–1 hour", "1–6"],
      ["**HPV**", "Anaphylaxis", "0–1 hour", "1.7"], ["HPV", "Muscle and joint pain", "–", "1–28 in **100**"],
      ["**Flu**", "Anaphylaxis", "0–1 hour", "0.7"], ["Flu", "Guillain–Barré", "2–7 weeks", "1–2"], ["Flu", "Red eyes, cough, swollen face", "2–24 hours", "76"]]],
    ["s", "Good to know", ["Second MMR: about 90% are immune already and have no reaction", "Fever fits: seldom under 4 months and after 6 years", "Hib: no serious reaction known", "**More cases than expected** = bad batch or our mistake"]],
    ["s", "Treat as serious too", ["Several cases together", "Unexplained serious illness **within 30 days**", "Anything that worries parents or the village very much"]]],
  flag: ["Table 2.4 on pages 8 and 9 prints fever fits (330) beside **hepatitis B** and arm nerve pain beside **OPV**. They belong to **MMR** and **tetanus**.", "The table does not say “per million” in its heading. The numbers are per million doses."],
  cmp: [["Rates", "As above", "WHO sheets: the same. HPV anaphylaxis 1.7 per million; any vaccine about 1–10 per million", "Measles kills 1 to 3 of 1000 sick children. MMR gives a fever fit in 1 of 3000, without lasting harm", "same", ["whorates"]]],
  rel: [["febsz-child", "Fever fits"], ["itp", "Low platelets"], ["gbs-adult", "Guillain–Barré"]] },

{ id: "prevent", pg: "9–12", pdf: 20, t: "Reasons against a vaccine, and our mistakes",
  one: ["Few true reasons. The most common mistake is an **abscess** from a dirty needle or vial."],
  b: [
    ["red", "Do not give", ["Anaphylaxis to this vaccine or a part of it", "**Live** vaccine with very weak immunity", "Some vaccines in pregnancy (MMR)", "Progressive brain illness: ask the paediatrician"]],
    ["tb", "Mistake and what follows", ["Mistake", "May cause"], [
      ["Too warm, frozen, badly carried", "Vaccine does not protect; frozen aluminium clumps: strong local reaction"], ["Expired, VVM finished", "No protection"],
      ["Reason against it ignored", "Anaphylaxis; BCG disease of the whole body"], ["Wrong place, depth or needle", "Nerve, muscle, bone damage; abscess without germs"],
      ["**Wrong diluent** or a medicine instead of it", "No protection, or the effect of that medicine, even death"], ["Dirty technique, old mixed vial", "Abscess, sepsis, **toxic shock**"]]],
    ["s", "How to prevent", ["Cold chain at every level", "Only the diluent of the same maker", "Mixed vaccine: at most **6 hours**, never keep for another session", "**No medicines in the vaccine fridge**", "Train and watch the staff", "Ask before each injection: earlier reaction, allergy, illness, pregnancy", "At least 28 days between two doses"]]],
  flag: ["Page 11 allows 6 hours for a mixed vaccine, page 83 warns after 4 hours. The WHO and the Bhutan EPI manual say **6 hours**, or the end of the session, what comes first."] },

{ id: "anxiety", pg: "12–13, 84", pdf: 23, t: "Fear and fainting",
  one: ["Faint: **pale, slow pulse, better when lying**. Anaphylaxis: **red, itching, wheeze, fast pulse**."],
  b: [
    ["s", "What you see", ["Fainting, sometimes with **short jerks** that look like a fit", "Fast breathing, tingling hands and mouth", "Vomiting, dizziness; seldom weak limbs or shaking without illness", "Mostly **teenagers in a group**, for example HPV at school"]],
    ["s", "How to avoid it", ["Short wait, cool room, a seat", "Prepare the vaccine where they cannot see it", "One at a time, behind a screen", "One child fell: take it out of sight, stay calm, talk with the others"]],
    ["do", "Child has fainted", ["Lie flat, legs up", "Look for rash, wheeze, swelling; count the pulse", "Slow pulse and awake within minutes: no medicine, rest, a drink", "**In doubt, or not better when flat: treat as anaphylaxis**"]]],
  cmp: [["Name", "Anxiety reaction, ITSR", "WHO 2019: “stress-related response”, also before and after the injection, not only fear", "Do not tell the child it is pretending", "same", ["whocaus19"]]],
  rel: [["syncope-child", "Fainting, children"], ["anaphylaxis-child", "Anaphylaxis, children"]] },

{ id: "cases", pg: "17–20", pdf: 28, t: "Case definitions (1): place, nodes, skin, general",
  one: ["Use the same words as everybody: the committee can only judge a case with a **valid diagnosis**."],
  b: [
    ["tb", "Definitions", ["Name", "Means"], [
      ["**Abscess at the place**", "Soft or running lump with fluid. With germs: pus, red, warm, fever, stain or culture. Without germs: none of these"],
      ["**Lump (nodule)**", "Firm, clear border, not red, not warm. No investigation"],
      ["**Node after BCG**", "**1.5 cm** or more, or a running hole over a node; armpit of the same side, 2–6 months later"],
      ["**Severe local reaction**", "Red or swollen **and** one of: past the next joint; more than 3 days; hospital"],
      ["**Allergic reaction**", "Hives, wheeze or swelling of face or body"],
      ["**Anaphylactic shock**", "Low pressure, weak pulse, cold hands, drowsy; with or without wheeze or a swollen throat; soon after the vaccine"],
      ["**Toxic shock**", "Sudden fever, vomiting, watery stool **within hours**. Can kill in 1–2 days"],
      ["**Sepsis**", "Within 7 days after an injection"],
      ["**High fever**", "Over **39 °C**"], ["**Fever with rash**", "7–60 days after MMR"],
      ["**Joint pain**", "Short: up to 10 days. Long: over 10 days"],
      ["**Bone infection**", "By BCG, 8–16 months later, or other germs"]]]],
  rel: [["bcg-complications", "BCG problems"]] },

{ id: "cases2", pg: "18–19", pdf: 29, t: "Case definitions (2): nerves and brain",
  one: ["Weak limb after OPV: **stool samples as for polio**. Fit, very sleepy or changed child: exclude meningitis and low sugar first."],
  b: [
    ["tb", "Definitions", ["Name", "Means", "Report if within"], [
      ["**Paralysis from OPV**", "Sudden limp weakness, still there after 60 days, or death", "4–30 days; contact person 4–75 days"],
      ["**Guillain–Barré**", "Weakness climbs up on both sides, no fever at the start, loss of feeling; spinal fluid: much protein, few cells", "30 days"],
      ["**Encephalopathy**", "Two of three: fits; very drowsy 1 day or more; clearly changed behaviour 1 day or more", "72 hours"],
      ["**Encephalitis**", "The same with signs of inflammation: cells or virus in the spinal fluid", "1–4 weeks"],
      ["**Meningitis**", "Fever, stiff neck; spinal fluid decides", "–"],
      ["**Fit**", "Minutes to over 15 minutes, no weakness of one side; with or without fever", "See the next table"],
      ["**Crying without end**", "3 hours or more, high-pitched", "48 hours"],
      ["**Limp, pale child (HHE)**", "Suddenly pale or blue, does not answer, floppy; passes by itself", "48 hours"]]]],
  flag: ["Page 18 calls paralysis after OPV “vaccine-**derived**”. It means vaccine-**associated** paralysis (VAPP). Vaccine-derived virus is another thing: the vaccine virus has changed and spreads, which is a public health emergency."],
  cmp: [["Next doses after HHE, long crying or high fever", "“Severe reaction to penta: do not give again”, not explained", "ACIP since 2018: HHE, long crying and high fever are **no** reason to stop. Real stop: **encephalopathy within 7 days** without other cause", "Do not take the protection away without a reason. Ask the paediatrician", "diff", ["acipcontra"]]],
  rel: [["polio-afp", "Polio and weak limbs"], ["viral-encephalitis", "Encephalitis"], ["gbs-adult", "Guillain–Barré"]] },

{ id: "report", pg: "27–32", pdf: 38, t: "What, when and how to report",
  one: ["**Serious: at once, by phone, and at the latest within 24 hours.** Treat first, then write. A suspicion is enough."],
  b: [
    ["s", "You must report", ["Every serious AEFI", "Anything after a **new** vaccine", "A possible mistake", "Unexplained serious illness within 30 days", "Whatever worries parents or the village, also if it is mild", "**Sudden unexplained death within 30 days**"]],
    ["tb", "Time limits (use them for reporting, not as proof)", ["Event", "After"], [
      ["Anaphylaxis", "Up to 48 hours"], ["Toxic shock", "Up to 72 hours"], ["Sepsis, severe local reaction", "Up to 7 days"], ["Abscess", "Mostly 14 days"],
      ["Brain illness after DTP", "0–2 days"], ["Brain illness after MMR", "6–12 days"], ["Fit after DTP", "0–2 days"], ["Fit after MMR", "6–12 days"],
      ["Crying, limp child after penta", "0–48 hours, limp mostly after 3–4 hours"], ["Low platelets after MMR", "Mostly 12–25 days, 1–83"], ["Weak limb after OPV", "4–30 days, contact 4–75"],
      ["Arm nerve pain after tetanus", "2–28 days"], ["Node, bone or whole-body BCG", "1–12 months"], ["Death, hospital, disability", "Mostly 30 days, no fixed limit"]]],
    ["do", "How", ["Treat the patient", "Tell the parents: we will find out, and you will hear the result", "Many cases or worry: **phone**", "Form of annex I: patient, vaccine, batch, expiry, VVM, diluent, time, event, treatment, outcome", "Send it on; keep a copy", "Nothing happened: **zero report** each month"]],
    ["s", "Who may report", ["Every health worker who sees the case", "Parents and patients themselves", "Late is better than never. **Nobody is punished** for reporting; the reporter gets an answer"]],
    ["s", "Mass campaign", ["Many vaccines in a few days: more events in number, not in rate", "New vaccine: watch more closely"]]],
  flag: ["The time for a fit after MMR is 5–12 days on page 8 and 6–12 days on page 31. For DTP it is 0–3 days and 0–2 days. Report in both cases."] },

{ id: "who", pg: "15–16, 20–26, 29–30", pdf: 26, t: "Who does what",
  one: ["Health centre → hospital chief → vaccine programme → national committee. The **answer comes back the same way**."],
  b: [
    ["tb", "Tasks", ["Who", "Does"], [
      ["**Vaccinator**", "Asks for earlier reactions; explains; **watches 30 minutes**; treats, refers; form; monthly zero report; full emergency kit; tells the village the result"],
      ["**Doctor in charge**", "Checks the diagnosis, treats, sends samples, trains staff, keeps medicines and kits ready"],
      ["**Superintendent, chief doctor**", "District committee, leads the investigation, report to the programme **within 48 hours**, monthly report in the first week"],
      ["**District health officer**", "Forms in all centres, collects monthly reports, watches trends, supports the investigation"],
      ["**Vaccine programme (VPDP)**", "National data, case number, calls the committee, gives answers every 3 months, crisis plan"],
      ["**Food and drug authority (BFDA)**", "Keeps the reports, sends them to the world database (VigiFlow), tests vaccines, stops a batch"],
      ["**National committee**", "Doctor, paediatrician, microbiologist, pathologist, pharmacist, public health. **Judges the cause**, meets each quarter, advises the vaccine advisory group (NITAG)"]]],
    ["tb", "The way of the form", ["", "Serious", "Mild"], [["From", "Health centre or ward, **directly** to the chief doctor", "Health centre to the district officer; ward to the community health unit"], ["Then", "Programme, national committee", "Programme, with the monthly report"], ["In Thimphu (JDWNRH)", "The same", "Wards and city centres to the community health department, then the programme"]]],
    ["s", "Case number", ["PHC (AEFI) – district in 3 letters – year – number: PHC (AEFI)-PAR-25-01 is the first case of Paro in 2025"]],
    ["s", "Two ways to look for cases", ["**Passive**: wait for reports. Cheap, everywhere, finds new things", "**Active**: studies that search. Better numbers, costs more"]]] },

{ id: "invest", pg: "33–39", pdf: 44, t: "Investigation",
  one: ["Start **at once**, finish within **72 hours**. First question: was it **our mistake**?"],
  b: [
    ["s", "Which cases", ["Every serious AEFI, every cluster, every possible mistake", "Abscess with germs, sepsis, BCG node, severe local reaction, anaphylaxis, toxic shock", "Great worry of parents or village"]],
    ["s", "Team", ["Clinician, health officer or superintendent, mother-and-child nurse, pharmacist, laboratory", "**Death: a paediatrician or physician** from the nearest referral hospital"]],
    ["do", "Steps", ["Read the form, call the health centre, plan the visit", "Patient: history, earlier illness, medicines, family, same thing before", "Confirm: which vaccine, batch, when, where, by whom", "Look at the fridge, recorder, VVM, open vials, **what else is in the fridge**", "**Watch a session**: mixing, drawing up, injecting", "Others from the same session or batch: ill?", "Same age, **not vaccinated**: ill too?", "Samples if there is a clear question", "Form of annex II, report to the programme"]],
    ["do", "After a death", ["Go at once; form of annex III", "Mother’s own words: health and feeding before, medicines, the hours after", "Sleep: place, position, who slept there", "Birth, growth, family, hospital notes", "Pathologist or forensic doctor if possible", "**Family says no: respect it**, write it down, sign"]],
    ["s", "Questions that lead to a mistake", ["Wrong vaccine, dose, diluent, place", "Syringe or mixing needle used twice", "Expired, frozen, VVM finished, mixed vial too old", "Reason against it ignored; dose earlier than 28 days"]],
    ["red", "Do not stop vaccinating", ["While you investigate, vaccination usually **goes on**. Put only the suspected batch aside, cold and marked"]]],
  flag: ["The guideline names three times: report to the ministry within **24 hours** (page 2), investigation report within **48 hours** (page 22), investigation complete within **72 hours** (page 38). Read together: phone in 24, first report in 48, complete in 72.", "Page 38 names annex II for a death. The right form is **annex III**, as on page 16."] },

{ id: "cluster", pg: "13, 39–40", pdf: 50, t: "Several cases together (cluster)",
  one: ["**Two or more** alike cases, linked by time, place, vaccinator or batch. **One** clinic only: think of a mistake."],
  b: [
    ["tb", "What does the pattern say?", ["Pattern", "Probably"], [["All from one clinic or one vaccinator, same batch fine elsewhere", "**Our mistake**"], ["Same batch, many clinics, unvaccinated people well", "**Bad batch**, or damage in transport"], ["Known reaction, more often than expected", "Mistake or bad batch"], ["Known reaction, as often as expected", "Vaccine reaction"], ["Unvaccinated people ill too", "**Coincidence**"]]],
    ["do", "Steps", ["Say exactly what counts as a case", "Find **all** cases, vaccinated or not", "When, where, which vaccine and batch", "What else do they share: food, water, school, illness?"]]] },

{ id: "lab", pg: "41–45", pdf: 52, t: "Samples and laboratory",
  one: ["Not a routine: **first the question, then the test**. But keep vials and syringes cold and safe from the first hour."],
  b: [
    ["tb", "From the vaccine", ["You suspect", "Send", "Test"], [["Transport, storage", "Vial", "Look: clear, floating bits, colour"], ["Mixing mistake", "Vial and diluent", "Chemistry: was it a medicine?"], ["Dirty injection", "Needle, syringe, vial, diluent", "Germs"], ["Vaccine itself", "Vial", "Aluminium, preservative, poisons"]]],
    ["tb", "From the patient", ["You suspect", "Take"], [["Sepsis", "Blood **8–10 ml in each of 2** culture bottles (Added: small children 1–4 ml in all)"], ["Meningitis, encephalitis", "Spinal fluid: cells, sugar, protein, culture, PCR for herpes and enterovirus"], ["Vaccine virus or other virus", "Serum 5–10 ml for IgM, IgG; spinal fluid"], ["Blisters", "Fluid in virus medium"], ["Weak limb after OPV", "**Stool as for polio**"]]],
    ["tb", "Vials to collect (all, divided into 4 sets)", ["Vaccine", "Vials", "Diluent"], [["DTP, penta, 1 dose", "120", "–"], ["BCG, 10 or 20 doses", "160", "160"], ["OPV, 20 doses", "40", "–"], ["MMR 1 / 5 / 10 doses", "80 / 60 / 40", "80 / 60 / 40"], ["Hepatitis B 1 / 5 / 10 doses", "120 / 60 / 40", "120 / 60 / 40"]]],
    ["do", "How", ["District team or drug inspector decides", "From the clinic **and** the last store", "Four equal sealed sets: 1 to the national laboratory (RCDC), 1 stays, 2 with the drug inspector", "Keep cold, official seal, form of annex IV", "Result goes to the programme and BFDA"]]],
  flag: ["Page 44 asks for diluent with hepatitis B vaccine. This vaccine is a liquid and has none.", "8–10 ml of blood in each bottle is for **adults**. It is far too much for a baby."] },

{ id: "numbers", pg: "46–49", pdf: 57, t: "Counting and rates",
  one: ["Rate = events ÷ **doses given** × 1000 (or 100, or 100 000). Compare with the expected rate."],
  b: [
    ["do", "Three steps", ["List every case in one line: person, place, time, vaccine, batch, event", "Count by place, person, time and vaccine", "Rate, for dose 1, 2 and 3 separately"]],
    ["s", "Example of the guideline", ["5000 children, 90% got MMR = 4500 doses; 20 fever fits", "20 ÷ 4500 × 100 = **0.44%**, or **4.44 in 1000**", "Expected: 330 in 1 million = 0.33 in 1000. So here **13 times too many**: investigate"]],
    ["s", "No reports at all?", ["Either nothing happened, or nobody reported. Ask"]],
    ["tb", "Who looks at what", ["Where", "Looks for"], [["Health centre, hospital", "Reports in time? Clusters? One clinic with many abscesses?"], ["Programme", "All of that, plus **signals**: new or more frequent reactions"]]]] },

{ id: "cause", pg: "49–57, 79–86", pdf: 60, t: "Was it the vaccine? The four steps",
  one: ["The committee, not the vaccinator, decides. **One vaccine and one diagnosis at a time.**"],
  b: [
    ["do", "The four steps (WHO)", ["**Eligible?** Investigation complete, vaccine came **before** the event, valid diagnosis, question written: “Has vaccine A caused B?”", "**Checklist**: yes, no, unknown, not applicable, with the reason", "**Algorithm**, see the chart", "**Class** A, B, C or unclassifiable"]],
    ["tb", "The checklist in plain words", ["Part", "Questions"], [
      ["I. Other cause?", "Does history, examination or a test **prove** another cause?"],
      ["II. Link known?", "Is it in the literature? Does it make sense in the body? Did a test prove it (BCG germ in the node)? Bad quality? Mistake in prescribing, cleanliness, look of the vial, mixing, cold chain, injection? Stress?"],
      ["II. Time", "Did it come in the time of higher risk?"],
      ["III. Against it?", "Do good studies show that there is **no** link?"],
      ["IV. Other", "Same after an earlier dose? Same without vaccine? How common anyway? Other illness, medicine, contact with poison or allergen?"]]],
    ["tb", "The answer", ["Class", "Means", "Then"], [
      ["**A** Consistent", "A1 vaccine, A2 quality, A3 mistake, A4 stress", "A1: tell the authority and maker. A2: trace the batch, say clearly if it may be used. A3: train. A4: calm place"],
      ["**B** Indeterminate", "B1: time fits, proof is missing (perhaps new). B2: signs for and against", "Keep in the database; ask for more facts"],
      ["**C** Inconsistent", "Coincidence: another cause", "Explain to family and village"],
      ["**Unclassifiable**", "Facts are missing", "Write down **which** ones and get them"]]],
    ["s", "What makes a link likely", ["Strong, seen again in other places, typical for this vaccine", "**Vaccine first, event after**: the only point that must be true", "Makes sense in the body; proof in the laboratory; came again with the next dose"]],
    ["s", "Who sits there", ["Paediatrician, epidemiologist, clinical pharmacist, pathologist, all trained", "**Independent**: the vaccine programme does not vote"]],
    ["s", "Two examples of the book", ["Fit 1 day after penta, but **calcium low** and no more fits with calcium: coincidence", "Meningoencephalitis after a meningococcal vaccine, **herpes found** in the spinal fluid: coincidence"]]],
  cmp: [["Method", "WHO method in 4 steps", "WHO 2019, second edition: the same, “anxiety” became “stress-related response”", "WHO has a computer tool for the same steps", "same", ["whocaus19"]]] },

{ id: "care", pg: "60–61", pdf: 71, t: "Treating the patient",
  one: ["Treatment **never waits** for the investigation."],
  b: [
    ["s", "The guideline says", ["Mild fever or pain: explain and comfort", "All others: treat or refer early, then report"]],
    ["tb", "Added: what to do", ["Problem", "Do"], [
      ["**Anaphylaxis**", "Adrenaline 1 mg/ml, **0.01 ml/kg** (most 0.5 ml) into the outer thigh; again after 5 minutes. See <a href=\"#/bt/epi/anaph\">the EPI chapter</a>"],
      ["**Fit**", "On the side, airway; over 5 minutes: diazepam rectal 0.5 mg/kg or midazolam; sugar, temperature; look for meningitis"],
      ["**Limp, pale child**", "Lay down, airway, oxygen; think of anaphylaxis, low sugar, sepsis; watch until well"],
      ["**Crying for hours**", "Look for another cause (ear, belly, broken bone), paracetamol, comfort. Ends by itself"],
      ["**Abscess**", "Pus: open and drain, antibiotic if red and hot or fever. No germs: drain only if big or painful"],
      ["**BCG node, no pus**", "**Leave it**: goes in months. No antibiotics, no TB medicine"],
      ["**BCG node, soft with pus**", "Needle out through healthy skin; surgeon if it fails or runs. **HIV or weak immunity: specialist now**"],
      ["**Toxic shock, sepsis**", "Fluid, antibiotic within 1 hour, refer. Phone: **others got the same vial**"],
      ["**Low platelets**", "No injections into the muscle, no ibuprofen, refer if bleeding; mostly gets well"],
      ["**Swelling of the whole arm**", "Cool, paracetamol; next doses are allowed"]]]],
  cmp: [["BCG node", "Report, no treatment given", "Reviews: wait; **needle aspiration** with pus; medicine by mouth has no clear benefit", "Do not cut a small node open", "adds", ["bcglad"]]],
  rel: [["bcg-complications", "BCG problems"], ["febsz-child", "Fever fits"], ["itp", "Low platelets"]] },

{ id: "follow", pg: "58–61", pdf: 69, t: "Correct what was wrong",
  one: ["Each class has its own answer, and somebody **looks again later** if it worked."],
  b: [
    ["tb", "Cause and action", ["Cause", "Action"], [["Vaccine, more often than expected", "Ask maker and WHO; take back the batch, study it, or buy another"], ["Our mistake", "Change supply or routine, train, supervise more; **check again later**"], ["Coincidence", "Show the facts; if nobody believes it, ask outside experts"], ["Stress", "Calm place, short wait"]]],
    ["s", "Learn from each case", ["Every AEFI is a chance to teach the staff, whatever the result", "Teachers, volunteers, leaders and journalists need to know too"]],
    ["s", "How good is the system?", ["Reports and investigations in time? Forms complete? Zero reports from all? All serious cases judged?", "Written answer to all health workers **twice a year**"]]] },

{ id: "media", pg: "62–64", pdf: 73, t: "Talking with family, village and media",
  one: ["Quick, true, short. **Say what you know, what you do not know, and when you will know more.**"],
  b: [
    ["s", "Family", ["First treat, then sit down with them", "Listen, say you are sorry it happened, blame nobody", "Say that you investigate, and **come back with the result**", "Keep names and papers secret"]],
    ["do", "Media", ["One trained speaker", "First news early, final news after the judgement", "Only proven facts, no guessing", "**One main message**, said twice"]],
    ["s", "Rumour", ["How big is it, what harm can it do?", "Small mistake: friendly phone call with the right numbers", "Few people know: correct it only there", "Many know: press meeting **soon**, and the ministry’s page"]],
    ["s", "Written press note", ["At most one page, **400–500 words**, short sentences, no medical words", "Who, what, where, when, why, and will it happen again?", "What was done; the cause only when it is **sure**; name of the speaker"]],
    ["s", "Two good sentences", ["Vaccines save more lives for less money than any other care", "Every child has a right to vaccines"]]],
  rel: [["vaccine-hesitancy", "Parents who doubt"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/aefi.pdf", 11);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "aefi", title: "Side effects after vaccines: Bhutan AEFI guideline 2025", pdf: PDF, topics,
subtitle: "What to expect, how to treat, report, investigate and judge an adverse event following immunization, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["immunisation-schedule", "anaphylaxis-child", "febsz-child", "bcg-complications", "vaccine-hesitancy", "syncope-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For everybody who vaccinates or sees a patient after a vaccine. The schedule and the injection itself are in <a href="#/bt/epi">the EPI manual</a>. The guideline is about reporting and says little on treatment; lines with “Added” fill this gap.</p>
<div class="glance">
<div><h4>AEFI</h4><p>Anything after a vaccine, caused by it or not.</p></div>
<div><h4>Serious</h4><p>Death, danger to life, hospital, disability.</p></div>
<div><h4>Watch</h4><p><b>30 minutes</b> after each vaccine.</p></div>
<div><h4>Report</h4><p>Phone within <b>24 hours</b>; complete in <b>72 hours</b>.</p></div>
<div><h4>Fever fit</h4><p>DTP: day 0–3. MMR: day <b>5–12</b>.</p></div>
<div><h4>Cluster</h4><p>2 or more alike: one clinic = mistake, one batch = batch.</p></div>
<div><h4>Keep</h4><p>Vial, diluent, syringe: cold and marked.</p></div>
<div><h4>Vaccination</h4><p>Goes on.</p></div>
</div>
${chart("Somebody is ill after a vaccine", [s("Treat first. Airway, breathing, pulse, skin"), a, d("Within 1 hour, with rash or swelling and wheeze or weak pulse?"), a, b([["Yes", e("Anaphylaxis: adrenaline into the thigh now")], ["No", d("Danger, hospital, disability, death, cluster or great worry?")]]), a, b([["Yes: serious", e("Phone the chief doctor today, form of annex I. Keep the vials cold"), s("Investigation, complete in 72 hours")], ["No: mild", s("Explain, comfort, when to come back"), s("Form, with the monthly report")]]), a, s("Programme and national committee judge the cause"), a, ok("Result back to staff, family and village")])}` },
top("what"),
top("minor", "", drugs(["paracetamol", "paracetamol"])),
top("serious", chart("Which reaction fits the time?", [d("How long after the vaccine?"), a, b([["Minutes to 1 hour", s("Anaphylaxis, faint")], ["Hours to 2 days", s("Fever, crying, limp child, fit after DTP; toxic shock, sepsis")], ["5–12 days", s("Fever, rash or fit after MMR")], ["4–30 days", s("Weak limb after OPV; arm nerve pain after tetanus; abscess")], ["2–7 weeks", s("Guillain–Barré, low platelets")], ["Months", s("BCG: node, bone")]]), a, ok("Outside the time: look harder for another cause, but still report")])),
top("prevent"),
top("anxiety", chart("Collapsed after the injection", [s("Lie flat, legs up. Pulse, skin, breathing"), a, d("Pulse and skin?"), a, b([["Slow pulse, pale, wet", s("Faint. Awake in minutes, rest, drink")], ["Fast weak pulse, red, itching, swollen, wheeze", e("Anaphylaxis: adrenaline")], ["Fast breathing, tingling, normal pressure", s("Stress: calm, slow breathing")]]), a, d("Not better in a few minutes, or in doubt?"), a, b([["Yes", e("Adrenaline, call for help")], ["No", ok("Next vaccines sitting or lying")]])])),
top("cases"),
top("cases2"),
top("report"),
top("who", chart("The way of a serious report", [s("Health centre or ward: treat, form of annex I"), a, s("Superintendent or chief doctor, with the district health officer: check, investigate (annex II; death: annex III)"), a, s("Vaccine programme (VPDP): number, database"), a, b([["Cause", s("National AEFI committee, then NITAG")], ["Medicine safety", s("BFDA, VigiFlow, world database")]]), a, ok("Answer back down to the health centre and the family")])),
top("invest"),
top("cluster", chart("Cluster: find the cause", [e("2 or more alike cases"), a, d("All from one clinic, and the same batch is fine elsewhere?"), a, b([["Yes", e("Our mistake")], ["No", d("All had the same vaccine or batch?"), b([["Yes", d("Unvaccinated people ill too?"), b([["Yes", s("Coincidence")], ["No", e("Factory, batch, transport or storage")]])], ["No", d("Known reaction of this vaccine?"), b([["Yes", d("As often as expected?"), b([["Yes", s("Vaccine reaction")], ["No", e("Mistake or quality")]])], ["No", d("Unvaccinated people ill too?"), b([["Yes", s("Coincidence")], ["No", s("Mistake, coincidence or unknown")]])]])]])]])])),
top("lab"),
top("numbers"),
top("cause", chart("Judging the cause (WHO algorithm)", [d("I. Strong proof of another cause?"), a, b([["Yes", s("C: not the vaccine")], ["No", d("II. Known link with vaccine, quality, mistake or stress, and right time?"), b([["Yes", e("A: consistent")], ["No", d("III. Strong proof against a link?"), b([["Yes", s("C: not the vaccine")], ["No", d("IV. Other points: can it be classified?"), b([["For the vaccine", e("A: consistent")], ["Unclear", s("B: indeterminate")], ["Against", s("C: not the vaccine")], ["Facts missing", s("Unclassifiable: get them")]])]])]])]])])),
top("care", "", drugs(["adrenaline_im", "adrenaline"], ["diazepam", "diazepam"], ["midazolam", "midazolam"], ["paracetamol", "paracetamol"], ["ceftriaxone", "ceftriaxone"])),
top("follow"),
top("media"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The guideline is built on the WHO global manual and uses the WHO method for the cause. Differences are small: it says little on treatment, and it does not say clearly which children may have the next dose.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Does AEFI mean that the vaccine did it?", "No. It only means after the vaccine. The cause is judged later.")}
${qa("Student", "Name the five kinds.", "Vaccine product, quality defect, immunization error, anxiety (stress), coincidence.")}
${qa("Student", "When is an AEFI serious?", "Death, danger to life, hospital, disability. Clusters and great public worry are handled in the same way.")}
${qa("Student", "Why does MMR fever come only after a week?", "It is a live vaccine: the weak virus first has to grow. DTP is not alive; its fever comes within 1 to 2 days.")}
${qa("Student", "What is a signal?", "News about a possible link between a vaccine and an event that was not known, or not well known, before.")}
${qa("Student", "What is the one point that must be true for a causal link?", "The vaccine came before the event.")}
${qa("Intern", "I am not sure it is from the vaccine. Report?", "Yes. A suspicion is enough.")}
${qa("Intern", "No AEFI this month. Send anything?", "Yes, the zero report. Otherwise nobody knows if nothing happened or nobody looked.")}
${qa("Intern", "Mother is angry about the swelling. What first?", "Look at the child, treat, listen. Say what it is, when it goes, when to come back. Then the form.")}
${qa("Intern", "Shall I throw away the vial after a serious case?", "No. Keep vial, diluent and syringe, marked and cold.")}
${qa("Intern", "Shall we stop vaccinating today?", "Only this vial and batch are put aside. The rest goes on unless you are told otherwise.")}
${qa("Doctor", "Node of 1 cm in the right armpit 3 months after BCG, child well.", "Under 1.5 cm it does not even meet the definition. Leave it, look again in a month. No TB medicine.")}
${qa("Doctor", "Node of 3 cm, soft, skin red.", "Pus. Aspirate with a needle through healthy skin, test for HIV, report. Surgeon if it comes back or runs.")}
${qa("Doctor", "Limp, pale child 4 hours after penta, well after 20 minutes. Next dose?", "Exclude anaphylaxis, low sugar and sepsis, watch, report. Next dose is allowed today by most guidelines; talk with the paediatrician and the parents.")}
${qa("Doctor", "Encephalopathy 2 days after penta, no other cause found.", "No more pertussis vaccine. Go on with DT or Td and the other vaccines as the paediatrician decides.")}
${qa("Doctor", "Purple spots 3 weeks after MMR, platelets 12.", "Low platelets, possible after MMR (about 30 in a million). Exclude other causes, treat as ITP, report. Measure immunity before the second MMR.")}
${qa("Doctor", "Family refuses an autopsy.", "Respect it. Write it down and sign; use history, hospital notes and the vaccine samples.")}
${qa("Case", "Three children of one village have an abscess of the thigh 5 days after penta. In other villages the same batch gave no trouble.", O(["Cluster from one session, batch fine elsewhere: our mistake", "Treat: drain, culture, antibiotic if hot or fever", "Phone the chief doctor today", "Look at hand washing, needle, place, storage of syringes; watch a session", "Visit all the others of that day", "Train, then check again after some weeks"]))}
${qa("Case", "Two babies: vomiting, watery stool, 40 °C and shock 5 hours after MMR at an outreach clinic.", O(["Toxic shock: vial kept too long or dirty", "Fluid, antibiotic now, refer", "Find every child who got this vial, today", "Keep the vial. When was it mixed? Which diluent? Was it used in two places?", "Phone, investigation at once"]))}
${qa("Case", "Baby of 10 weeks found dead in the morning, penta the day before.", O(["Comfort the family, accuse nobody", "Phone at once; team with a paediatrician; form of annex III", "Ask: illness before, sleeping on the belly, soft bed, several people in the bed, smoke, milk", "Others from the same session well?", "Autopsy if the family agrees", "Sudden infant death is most common at 2 to 4 months, just when vaccines are given; large studies show no link", "Bring the result to the family yourself"]))}
${qa("Case", "HPV at school: one girl faints, within 10 minutes eight more feel dizzy and tremble.", O(["Look at each one: pulse, skin, breathing. No rash, no wheeze: stress reaction", "Quiet room, lie down, drink, slow breathing", "Separate them from the group, send onlookers away", "Speak with teachers and parents the same day", "Report as a cluster", "Next time: small groups, seats, a screen"]))}
${qa("Case", "4500 MMR doses, 20 fever fits. The mothers ask if the vaccine is bad.", O(["20 ÷ 4500 = 4.4 in 1000. Expected about 0.33 in 1000", "Is each case really a fit, on day 5 to 12? Other fever illness around?", "Same batch? Same clinic?", "Until known: tell the truth, fever fits leave no damage, measles is far more dangerous"]))}` },
refs("aefi", ["whocaus19", "whorates", "acipcontra", "bcglad", "whopain15"])
]});
})();
