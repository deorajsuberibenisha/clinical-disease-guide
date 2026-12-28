/* Bhutan guidelines: Expanded Programme on Immunization (EPI) Manual for Health Staff, 6th edition 2022. Our own summary; pages are printed page numbers (PDF page = printed + 10) */
(function () {
const topics = [
{ id: "prog", pg: "3–8", pdf: 13, t: "The vaccination programme in Bhutan",
  one: ["Started on **15 November 1979** with 6 germs, in 2022 it covers **13**. Aim: every child has the first series complete **before the first birthday**."],
  b: [
    ["tb", "What was added when", ["Year", "Vaccine"], [["1979", "DTP, BCG, measles, OPV"], ["1983", "Tetanus (TT)"], ["1996", "Hepatitis B; 2003 together with DTP"], ["2006", "Rubella"], ["2009", "Penta (with Hib)"], ["2010", "HPV for girls; **2020 also boys**"], ["2015", "IPV; second dose 2021"], ["2016", "Mumps"], ["2019", "PCV and flu"], ["2021–22", "COVID-19"]]],
    ["s", "What Bhutan has reached", ["Last case that could be polio: 1986. Certified polio-free 2014", "Newborn tetanus eliminated since 1994", "Measles eliminated: certificate 2017", "Hepatitis B control under 5 years: certificate 2018", "Coverage above 95% for many years"]],
    ["s", "What is still hard", ["Far villages and families who move", "Safe injections and side effects", "Old cold chain equipment"]],
    ["s", "Six rights of a vaccine", ["Right quantity, quality, time, temperature, place and person"]],
    ["do", "The way of a vaccine", ["Maker, by plane to Paro", "National store, Thimphu", "Regional stores: Thimphu (west), Gelephu (centre), Mongar (east), by cooled van", "District hospital, by van or cold box", "Health centre, by cold box", "Outreach clinic, by vaccine carrier, **at least once a month**"]]],
  rel: [["immunisation-schedule", "Immunisation schedule"]] },

{ id: "schedule", pg: "24", pdf: 34, t: "The schedule",
  one: ["Birth, **6, 10 and 14 weeks, 8, 9 and 24 months**, then school. Late child: **go on, never start again**."],
  b: [
    ["tb", "By age", ["Age", "Vaccines"], [["Birth", "**BCG, OPV-0** (up to 14 days), **hepatitis B within 24 hours**"], ["6 weeks", "Penta-1, OPV-1, PCV-1"], ["10 weeks", "Penta-2, OPV-2, PCV-2"], ["14 weeks", "Penta-3, OPV-3, **IPV-1**"], ["8 months", "**IPV-2**"], ["9 months", "MMR-1, PCV-3; OPV if the birth dose was missed"], ["24 months", "MMR-2, DTP"], ["Class PP or 6 years", "Td"], ["Class 6 or 12 years", "**HPV**, girls and boys"], ["Class 7 or 13 years", "Td"]]],
    ["tb", "Dose, shortest gap, place", ["Vaccine", "Dose", "Shortest gap", "How and where"], [
      ["BCG", "**0.05 ml**; from 1 year 0.1 ml", "–", "Into the skin, **right** upper arm"],
      ["Hepatitis B, birth", "0.5 ml", "–", "Muscle, outer side of the mid thigh"],
      ["Penta", "0.5 ml", "4 weeks", "Muscle, outer mid thigh"],
      ["IPV", "0.5 ml", "4 months", "Muscle, outer mid thigh"],
      ["OPV", "**2 drops**", "4 weeks", "Mouth"],
      ["PCV", "0.5 ml", "4 weeks, then 6 months", "Muscle, outer mid thigh"],
      ["MMR", "0.5 ml", "15 months in the schedule", "**Under** the skin, **left** upper arm"],
      ["DTP", "0.5 ml", "–", "Muscle, outer mid thigh"],
      ["Td", "0.5 ml", "6 years", "Muscle, upper arm"],
      ["HPV", "0.5 ml", "6 months", "Muscle, upper arm"],
      ["Hepatitis B, adult", "1 ml at 0, 1, 6 months", "–", "Upper arm"]]],
    ["s", "HPV in this manual (2022)", ["Under 15 years: 2 doses, 0 and 6 months", "15 years and over: 3 doses, 0, 2 and 6 months"]],
    ["s", "“Fully immunised” when starting school", ["1 BCG, 3 OPV, 3 penta, 1 measles vaccine; 3 PCV from 2025", "School and health office check every new pupil each year, report by **20 March**"]]],
  cmp: [
    ["HPV doses", "2 doses under 15 years, 3 from 15", "WHO 2022: **1 or 2 doses** from 9 to 20 years, 2 from 21; with HIV or weak immunity at least 2, better 3", "Bhutan changed too: the national strategy plans **one dose from 2025**, and the IMNCI booklet 2025 gives one dose in class 6. Follow the newer rule", "diff", ["whohpv22", "btnis25"]],
    ["Penta and IPV", "Penta 3 doses, IPV at 14 weeks and 8 months", "WHO: at least 2 IPV with bOPV, 14 weeks and 4 months later", "The strategy plans a **six-in-one** vaccine (with IPV) from 2026. Ask your store before the change", "same", ["whovaxtab", "btnis25"]],
    ["Rotavirus vaccine", "Not in the schedule", "WHO: for **all** countries, from 6 weeks", "Hand washing, ORS and zinc stay important", "diff", ["whovaxtab"]]],
  flag: ["Page 24 asks for 4 months between the two IPV doses; page 26 says 5 months. The IMNCI booklet 2025 allows **8 weeks** in a child who is late."],
  rel: [["immunisation-schedule", "Immunisation schedule"], ["hpv-vaccination", "HPV vaccination"], ["adult-immunisation", "Vaccines for adults"]] },

{ id: "late", pg: "24, 26–27", pdf: 36, t: "Late or never vaccinated",
  one: ["Go on from the missed dose. **All vaccines can be given on one day**, each at its own place with its own syringe."],
  b: [
    ["tb", "Up to what age?", ["Vaccine", "Rule"], [["BCG", "Up to **2 years**. From 1 year 0.1 ml"], ["OPV", "Up to 5 years"], ["Penta", "Up to **4 years**, 4 weeks between"], ["IPV", "First dose missed at 14 weeks: next visit; second after 5 months"]]],
    ["tb", "Child never vaccinated", ["Comes at", "Give"], [["9 months", "BCG, penta, OPV, MMR and vitamin A on the **same day**"], ["1–4 years", "All childhood vaccines; no BCG from 2 years"], ["After 5 years", "2 OPV, 2 IPV, 2 MMR, at least 1 month apart; then 2 Td"]]],
    ["s", "BCG and no scar", ["Paper says vaccinated: **do not** repeat", "No paper, nobody is sure: repeat"]]],
  cmp: [["No BCG scar", "Do not repeat", "WHO: the same", "The scar does not show protection", "same", ["whovaxtab"]],
    ["Penta after 4 years", "Td only after 5 years", "WHO: DTP vaccines with less diphtheria and pertussis from 4 to 7 years", "See <a href=\"#/bt/phc\">the IMNCI table of missed vaccines</a> for the newer rules, also for PCV", "adds", ["whovaxtab"]]],
  rel: [["catch-up-immunisation", "Catch-up vaccines"]] },

{ id: "contra", pg: "26", pdf: 36, t: "Who must not be vaccinated",
  one: ["Very few. A cold, mild fever, diarrhoea or antibiotics are **no** reason to wait."],
  b: [
    ["s", "The manual says", ["BCG: not from 2 years of age", "MMR: **not in pregnancy**", "HIV-positive child or child with signs of HIV: no BCG (IMNCI booklet)"]],
    ["tb", "Added: true reasons, from WHO and other Bhutan guidelines", ["Reason", "What"], [["Anaphylaxis after an earlier dose or to a part of the vaccine", "Never this vaccine again"], ["Very weak immunity, high-dose steroid, cancer treatment", "No **live** vaccines: BCG, OPV, MMR"], ["Pregnancy", "No MMR, no HPV; Td and flu are good"], ["Severe illness with high fever", "Wait until better"], ["Progressive brain illness", "Ask the paediatrician before pertussis vaccine"]]],
    ["tb", "Added: false reasons", ["Often heard", "True"], [["Cold, mild fever, diarrhoea", "Vaccinate"], ["Born early or small", "Vaccinate at the normal age"], ["Breastfeeding", "Vaccinate"], ["Fever after the last dose", "Vaccinate, talk about paracetamol"]]]],
  flag: ["Chapter 4.2 is called “contraindications” but holds only questions and answers, no list. The list above comes from WHO, the national AEFI guideline and the national immunisation policy."],
  rel: [["vaccines-in-pregnancy", "Vaccines in pregnancy"], ["vaccine-hesitancy", "Parents who doubt"]] },

{ id: "td", pg: "25", pdf: 35, t: "Td in pregnancy",
  one: ["Never vaccinated: **two doses, 4 weeks apart, now**. Then 6 months, 1 year, 1 year. Five doses protect for the child-bearing years."],
  b: [
    ["tb", "No earlier doses", ["Dose", "When", "Protects"], [["Td-1", "First visit", "Little"], ["Td-2", "4 weeks later", "3 years"], ["Td-3", "6 months later", "5 years"], ["Td-4", "1 year later", "10 years"], ["Td-5", "1 year later", "All child-bearing years"]]],
    ["tb", "Had doses before", ["Has", "Give"], [["1", "2nd now, 3rd after 4 weeks, 4th after 6 months, then 5th and 6th each after 1 year"], ["2", "3rd now, 4th after 4 weeks, 5th after 6 months, 6th after 1 year"], ["3", "4th now, 5th after 4 weeks, 6th after 1 year"], ["4", "5th now, 6th after 1 year"], ["5", "6th now"]]],
    ["s", "How", ["0.5 ml into the muscle of the **left** upper arm", "Ask **every** woman of 15 to 49 years who comes for any reason"]]],
  cmp: [["Total number", "6 doses", "WHO: 6 doses in life; 5 for a woman who starts as an adult", "Doses in childhood count. Ask for the old MCH handbook", "same", ["whovaxtab"]],
    ["Whooping cough", "Td", "Many countries: **Tdap in each pregnancy** protects the baby in the first weeks", "Not in Bhutan. Vaccinate the baby at 6 weeks, not later", "adds", []]],
  rel: [["tetanus-child", "Tetanus, children and newborns"], ["vaccines-in-pregnancy", "Vaccines in pregnancy"]] },

{ id: "flu", pg: "25", pdf: 35, t: "Flu vaccine",
  one: ["Once a year for people at risk. Children who get it for the **first time: two doses, 4 weeks apart**."],
  b: [
    ["s", "One dose", ["Pregnant women", "Health workers", "Age 65 and over", "Heart, lung, liver or kidney disease, cancer, TB of the lung, diabetes on medicine, HIV", "Others named by the ministry"]],
    ["tb", "Children: 2 doses the first year, later 1", ["Age", "Each dose"], [["6 to under 24 months, all", "0.25 ml"], ["2 to under 3 years, with an illness", "0.3 ml"], ["3–8 years, with an illness", "0.5 ml"]]]],
  cmp: [["Dose from 6 to 35 months", "0.25–0.3 ml", "WHO: by the leaflet; many vaccines now **0.5 ml** from 6 months", "Read the leaflet of this year’s vaccine", "diff", ["whovaxtab"]]],
  flag: ["0.3 ml for 2 to 3 years is in no maker’s leaflet that we know. AD syringes have 0.25 and 0.5 ml. Ask the programme if in doubt."],
  rel: [["influenza", "Flu"]] },

{ id: "diseases", pg: "10–13", pdf: 20, t: "The diseases: signs and spread (1)",
  one: ["Know the picture, because one suspected case must be reported at once."],
  b: [
    ["tb", "Signs and spread", ["Disease", "Think of it when", "Spreads by"], [
      ["**Tuberculosis** (Baykey Ney)", "Contact with TB; weight loss, cough or wheeze that antibiotics do not help", "Droplets; raw milk"],
      ["**Polio** (Tsa Kam Ney)", "**Sudden weak leg or arm**, not from birth or injury", "Stool, water, food; half are under 3 years"],
      ["**Diphtheria** (Kyem Ney)", "Sore throat with **grey patches**, hard to breathe", "Droplets"],
      ["**Pertussis** (Lou Khok Ney)", "Cough 2 weeks or more, in fits, vomits after it, whoop", "Droplets"],
      ["**Tetanus** (Tsa Kum Ney)", "Newborn: sucks well for 2 days, then **cannot suck**, stiff, jerks. Older: jaw locked, spasms", "Dirt in a wound or navel; not from person to person"],
      ["**Hepatitis B** (Chhim Ney B)", "Fever, vomiting, yellow eyes; often no signs", "Birth, blood, sex, needles, razors"],
      ["**Hib**", "Meningitis, pneumonia, sepsis, mostly 6 months to 2 years", "Droplets"],
      ["**Pneumococcus**", "Pneumonia, meningitis, blood infection; ear, sinus", "Droplets"]]],
    ["s", "Good to know", ["Hepatitis B: the younger the child, the more often it stays for life. This is why the **first 24 hours** count", "Newborn tetanus: Td for the mother **and** clean birth, clean blade, clean cord", "Before travel to a country with polio: one OPV one month before"]]],
  rel: [["polio-afp", "Polio and weak limbs"], ["diphtheria", "Diphtheria"], ["pertussis", "Whooping cough"], ["tetanus-child", "Tetanus, children"]] },

{ id: "diseases2", pg: "14–16", pdf: 24, t: "The diseases: signs and spread (2)",
  one: ["Measles = **fever + rash + cough, runny nose or red eyes**. Rubella is mild, but in pregnancy it destroys the baby’s heart, eyes and ears."],
  b: [
    ["tb", "Signs and spread", ["Disease", "Think of it when", "Spreads by"], [
      ["**Measles** (Machhem Ney)", "Fever and rash with cough, runny nose or red eyes", "Air: very easily"],
      ["**Rubella**", "Fine rash from the face, mild fever, **nodes behind the ears**. Needs a blood test", "Droplets; mother to baby"],
      ["**Mumps**", "Headache, fever, then swelling before the ear; mostly 5–9 years, worse in adults", "Droplets"],
      ["**HPV**", "Warts (types 6, 11); cancer of the cervix (types 16, 18)", "Sex; birth"],
      ["**Flu**", "Fever and body pain 3–5 days, cough 2 weeks. Child in danger: stops breathing, blue, cross, does not drink", "Droplets"]]],
    ["s", "HPV: three steps together", ["Vaccine in class 6", "Condoms, faithful partner", "Screening later: the vaccine does not cover every type"]],
    ["red", "MMR", ["**Not in pregnancy.** Ask each woman before the injection"]]],
  flag: ["Page 15 says types 16 and 18 cause more than 99% of cervical cancers. It is about **70%**. All HPV types together cause nearly all. So screening goes on after the vaccine."],
  cmp: [["Pregnancy after MMR", "Not in pregnancy", "WHO: wait **1 month** before getting pregnant. Given by mistake: no reason to end the pregnancy", "Say this clearly to a worried mother", "adds", ["whovaxtab"]]],
  rel: [["measles-child", "Measles"], ["rubella", "Rubella"], ["mumps", "Mumps"], ["influenza", "Flu"]] },

{ id: "vaccines", pg: "18–20", pdf: 28, t: "The vaccines: kind, side effects, protection",
  one: ["Live: **BCG, OPV, MMR**. The rest are killed or parts of the germ. Most children have only a sore place or fever for 1 to 2 days."],
  b: [
    ["tb", "Kinds", ["Kind", "Vaccines"], [["Live, weakened", "BCG, OPV, MMR"], ["Killed", "IPV, flu"], ["Parts of the germ", "Hepatitis B, PCV, HPV"], ["Toxoid", "Td, DTP"], ["mRNA", "Pfizer, Moderna"], ["Carrier virus", "AstraZeneca, CoviShield"]]],
    ["tb", "Side effects and protection", ["Vaccine", "Usual", "Rare", "Protects"], [
      ["BCG", "Red, sore, small ulcer", "Big nodes in the armpit, abscess", "0–90%; best against TB meningitis and miliary TB"],
      ["OPV", "None", "Paralysis from the vaccine", "Over 95% after 3"],
      ["IPV", "Red, sore, mild fever", "Allergy to traces of antibiotics", "Over 95% after 3"],
      ["PCV", "Sore, short fever (under 5%)", "Very rare", "Severe pneumococcal disease"],
      ["DTP, penta", "Pain, red, fever 1–2 days", "Crying for hours, over 40.5 °C, fit, limp and pale child, anaphylaxis; abscess from bad technique", "Hib part 95%, hepatitis B part 95% after 3"],
      ["MMR", "Red, rash, fever", "Fever fit, low platelets, anaphylaxis", "90–95%, for life"],
      ["Td", "Sore, warm; more after many doses", "Nerve pain of the arm, anaphylaxis", "See Td in pregnancy"],
      ["HPV", "Sore, headache, fever, muscle pain", "Fainting, severe allergy", "98–100% against early cancer stages of its types"]]]],
  flag: ["Page 19: OPV is said to protect against all three types. The bOPV in use holds only types **1 and 3**. Type 2 is covered by **IPV**, so never leave IPV out."],
  rel: [["bcg-complications", "BCG problems"]] },

{ id: "pain", pg: "21", pdf: 31, t: "Less pain, and holding the child",
  one: ["Child on the **lap**, held firmly, arms and legs safe. Least painful vaccine first."],
  b: [
    ["do", "Less pain", ["Mother breastfeeds (the manual says: after the vaccine)", "She holds the child firmly before you start", "Stroke or press the skin near the place before and during, **not after**", "Least painful first (IPV)", "Muscle: stretch the skin, **90°**, whole needle in one quick movement, push slowly, out quickly at the same angle", "It bleeds: clean swab, light pressure"]],
    ["tb", "How to hold", ["Vaccine", "Free side", "Baby"], [["BCG", "Right arm", "Left arm around the mother’s back, right arm and legs held by her"], ["MMR", "Left arm", "Right arm around her back, she holds the head and left arm"], ["Penta, IPV, PCV", "Thigh", "One arm around her back, the other arm and legs held"]]]],
  cmp: [["Breastfeeding", "After the injection", "WHO 2015: **before and during** it, if possible; do not draw back the plunger; most painful one **last**", "Drops (OPV) first, then let the baby suck while you inject", "diff", ["whopain15"]]] },

{ id: "cold", pg: "26, 50–51", pdf: 60, t: "Heat and cold: which vaccine suffers?",
  one: ["At the health centre **everything at +2 to +8 °C**. Heat kills BCG, OPV and MMR; **freezing** kills all vaccines with T, plus hepatitis B, PCV, IPV, HPV and flu."],
  b: [
    ["tb", "Two groups", ["Hurt by heat and light, not by frost", "Destroyed by freezing"], [["**OPV, MMR, BCG**", "**Penta, DTP, Td, hepatitis B, IPV, PCV, HPV, flu**"], ["Keep at the **bottom** of the ice-lined fridge", "Keep at the **top**, in the basket"]]],
    ["tb", "From most to least sensitive to heat", ["Rank", "Vaccine"], [["1", "BCG **after** mixing"], ["2", "OPV"], ["3", "IPV"], ["4", "Measles (MMR), before and after mixing"], ["5", "DTP"], ["6", "BCG before mixing"], ["7", "Td, PCV"], ["8", "Penta, hepatitis B"]]],
    ["tb", "Where and how cold", ["Vaccine", "National, regional", "District", "Health centre"], [["OPV", "−15 to −25 °C", "−15 to −25 °C", "+2 to +8 °C"], ["All others", "+2 to +8 °C", "+2 to +8 °C", "+2 to +8 °C"], ["COVID-19 Pfizer", "−60 to −86 °C", "–", "–"], ["COVID-19 Moderna", "−20 °C", "–", "–"]]],
    ["s", "In the ice-lined fridge (ILR)", ["In the baskets, neat rows, each vaccine apart, **2 cm** of space", "30-day recorder among the vaccines", "Diluent (the liquid to mix): room temperature in store, but **24 hours in the fridge** before use", "Hepatitis B freezes at −0.5 °C"]]],
  flag: ["Page 51 prints “15–25 °C” for OPV in stores and hospitals. The **minus sign is missing**: −15 to −25 °C, as in table 7.", "Page 56 seems to put penta, PCV, DTP, IPV and Td into the coldest section. Pages 32, 50 and 53 are clear: these go to the **top**."],
  cmp: [["OPV at district level", "Freezer", "WHO: OPV may also stay at +2 to +8 °C for up to 6 months", "No need to freeze it again. Never put the freezer next to the freeze-sensitive ones", "adds", ["whoiip15"]]] },

{ id: "read", pg: "54–55", pdf: 64, t: "VVM and shake test",
  one: ["VVM: inner square **lighter** than the ring = use. **Same or darker = throw away.** Frozen? Shake test."],
  b: [
    ["tb", "Vaccine vial monitor", ["Inner square", "Do"], [["Lighter than the ring", "Use"], ["A little lighter", "Use, and use it **first**"], ["Same colour", "**Do not use**"], ["Darker", "**Do not use**"]]],
    ["tb", "Days until the VVM is finished", ["Type", "37 °C", "25 °C", "5 °C"], [["VVM 30", "30", "193", "over 4 years"], ["VVM 14", "14", "90", "over 3 years"], ["VVM 7", "7", "45", "over 2 years"], ["VVM 2", "2", "–", "225 days"]]],
    ["do", "Shake test", ["Frozen hard now? No test: **throw away**", "Control: one vial of the same vaccine, maker and batch. Freeze it hard, thaw it, write **FROZEN** on it", "Hold control and test vial in one hand, shake **10–15 seconds**", "Stand still **15 minutes**, look against the light", "Test vial sinks **much slower** than the control: good", "**Same or faster**, or flakes: it was frozen. Record and throw away"]],
    ["s", "Tips", ["Repeat for each batch", "Big label hides the liquid: turn both upside down and look at the neck", "VVM shows **heat**, not frost. A good VVM does not mean it was never frozen"]]],
  cmp: [["For which vaccines?", "All freeze-sensitive ones, also IPV and HPV", "WHO: only for vaccines with an **aluminium salt** (penta, DTP, Td, hepatitis B, some HPV and PCV)", "IPV and flu are clear liquids and show no flakes. Suspected of freezing: throw away without a test", "diff", ["whoiip15"]]],
  flag: ["The box on page 55 says: do the shake test only if the vial is **not** frozen now. It means: a vial that is ice needs no test, a vial that **may have been** frozen does."] },

{ id: "power", pg: "56–59", pdf: 66, t: "Temperature alarm and power cut",
  one: ["Keep the lid **closed**. Move the vaccines to a cold box **before the fridge reaches +8 °C**."],
  b: [
    ["tb", "What the thermometer says", ["Temperature", "Do"], [["+2 to +8 °C", "Nothing"], ["0 °C or less", "**Danger.** Correct at once; shake test for freeze-sensitive vaccines"], ["+8 to +10 °C", "Short power cut: check the fridge works, look again soon"], ["Over +10 °C", "**Danger.** Emergency plan, report"]]],
    ["do", "Power cut", ["Lid closed", "Ask the power company how long", "Watch the temperature", "Longer than 4 hours, or near +8 °C: cold box with **conditioned** ice packs", "Known to be over 24 hours: move at once, if needed to the next health facility", "Recorder or freeze tag into the box", "Write down time and temperatures"]],
    ["s", "Be ready", ["A **written** emergency plan on the wall, with phone numbers", "Cold box, carrier and frozen ice packs always there", "One plug for one machine, sign “**Do not switch off**”", "Generator with automatic start, if there is one"]],
    ["s", "Record", ["**Twice a day, every day**, also Sundays and holidays", "Print the 30-day recorder on day 1 of the month; keep papers **3 years**", "Freeze tag shows ✗: shake test", "An alarm by SMS goes to you, then to the district officer, the regional store, the national store and the programme"]]],
  flag: ["Page 56 moves vaccines after 4 hours without power; page 59 before +8 °C or if the cut lasts over 24 hours. A good ice-lined fridge stays cold for 20 hours at 43 °C. **The thermometer decides**, not the clock."],
  cmp: [["Between 0 and +2 °C", "Not in the table", "WHO: outside the range; freeze alarm goes off at −0.5 °C for 60 minutes", "Correct the setting the same day", "adds", ["whoiip15"]]] },

{ id: "equip", pg: "30–42", pdf: 40, t: "Cold chain equipment",
  one: ["Health centre: **small ice-lined fridge**, a freezer for ice packs, cold box, carriers and two 30-day recorders."],
  b: [
    ["tb", "Big to small", ["Machine", "Temperature", "Where and what"], [
      ["Walk-in cooler", "+2 to +8 °C", "National and 3 regional stores; 30 and 40 m³"], ["Walk-in freezer", "−15 to −25 °C", "National, Mongar, Gelephu; 20 m³"],
      ["Ultra-low freezer", "−60 to −86 °C", "Pfizer vaccine. **Special gloves**: frostbite"],
      ["Ice-lined fridge (ILR)", "+2 to +8 °C", "All health facilities. Needs only **8 hours** of power a day; stays cold 20 hours at 43 °C"],
      ["Deep freezer", "−15 to −25 °C", "Ice packs; OPV from district level up. Warms up fast without power"],
      ["Combo", "Both", "Small places"], ["Solar", "Both", "Far places. Direct drive: no battery. Panels clean, never in shade"], ["Kerosene or gas (Sibir)", "+2 to +8 °C", "Old models, no compressor"],
      ["Cooled van", "+2 to +8 °C", "Between stores. **Cool it first**, then load"]]],
    ["tb", "Without power", ["Box", "How long cold (at 43 °C)", "For"], [["Vaccine carrier", "4–10 hours, 4 conditioned ice packs", "Outreach, 16–20 vials"], ["Freeze-free carrier", "The same", "Ice packs straight from the freezer, **no conditioning**"], ["Cold box", "12–52 hours", "Collecting from the store, power cut, defrosting"]]],
    ["tb", "Watching the temperature", ["Tool", "Shows"], [["30-day recorder (30 DTR)", "Now and the last 60 days, OK or alarm. **Two** in each facility: one only for the fridge, one for outreach and collection"], ["Eye sensor with GPS", "SMS when out of range"], ["Real-time device (RTMD)", "2–4 sensors, power, door, from far away"], ["Freeze alert", "✗ after more than **60 minutes under 0 °C**. Cannot be used again"], ["Alcohol thermometer", "−40 to +50 °C; better than a dial"], ["Round paper chart", "Change every 7 days, sign, keep 3 years"]]],
    ["s", "What stays cold longer", ["Cool room, lid seldom opened, many frozen packs, space between boxes"]],
    ["s", "Voltage stabiliser", ["**One for each machine**, never go around it, earth wire connected", "Normal 150–280 V; low range 110–280 V; very low 90–280 V", "Repair at once, name its state in the monthly report"]]],
  cmp: [["Which packs in a normal carrier", "Conditioned ice packs", "WHO prefers **cool water packs** (+2 to +8 °C) or freeze-free carriers, because freezing is the more common damage", "If you use ice packs, wait until you **hear water**. Never water packs in a freeze-free carrier", "diff", ["whofreeze"]]] },

{ id: "maintain", pg: "43–48", pdf: 53, t: "Care of the fridge",
  one: ["Ice of **5 mm: defrost**. Never scrape with a knife."],
  b: [
    ["tb", "When", ["How often", "Do"], [["**Every day**", "Temperature morning and evening; lid closes well; act if out of range"], ["**Every week**", "Wipe water from the bottom and walls"], ["**Every month**", "Defrost, wash in and out with warm water and mild soap, clean the grill"], ["**6 months, solar**", "Clean the coils"], ["**Every year, solar**", "Check cables and connections"], ["**Often, solar**", "Clean panels, no shade at any time of the day"]]],
    ["do", "Defrost", ["Vaccines into another fridge or a cold box with conditioned packs, **with a thermometer**", "Switch off, lid open, let it melt", "Clean and dry", "Switch on. At **+2 to +8 °C** put all back"]],
    ["s", "Where it stands", ["No sun, no heater, air can move, flat floor", "**50 mm** behind, **100 mm** right side, **200 mm** between two machines", "No food or drink inside", "Signs “Do not unplug”, phone number for an emergency"]],
    ["s", "Technician looks at", ["Green light, temperature, compressor, seal, coils, grill, cables, rust, cooling pipes", "Walk-in room: fans, running times, **inner door lock** (nobody must be trapped), frame heater"]],
    ["s", "Broken", ["Report **at once**; write date, fault and repair in the logbook"]]] },

{ id: "pack", pg: "40–41, 52–54", pdf: 62, t: "Packing the carrier and working on the day",
  one: ["Ice pack ready = **drops outside, water sounds inside**. Four packs along the walls, vaccines in a plastic bag in the middle."],
  b: [
    ["do", "Pack the vaccine carrier", ["On the same morning. Look for cracks, lid tight", "Ice packs out of the freezer until drops appear and you **hear water** when shaking", "Dry them; four along the walls", "Vaccines, **same number** of diluents and the OPV dropper in a plastic bag in the middle, not touching the ice", "30-day recorder or freeze tag beside them", "Foam pad, lid tight"]],
    ["do", "Cold box", ["Conditioned packs on the bottom and sides", "Vaccines in cartons or bags; penta, HPV, DTP, Td and hepatitis B in **thick paper**", "Packs on top, lid closed, recorder inside"]],
    ["s", "At the clinic", ["Carrier in the shade", "Open vials in the **slits of the foam**. No foam: one ice pack outside, only for OPV and mixed BCG and MMR", "**Penta, PCV, Td, DTP, HPV, IPV, hepatitis B never on ice**", "Safe only as long as there is still some ice"]],
    ["red", "Mixed BCG and MMR", ["Write the **time** on the vial. Throw away after **6 hours** or at the end, what comes first", "Only the diluent of the **same maker**, never exchanged, never frozen"]],
    ["s", "Ice packs and box", ["Water up to the mark, close tight, dry before freezing", "Do not sit on the carrier or let it fall; store dry with the lid **open**", "Never carry vaccines in a handbag"]]] },

{ id: "openvial", pg: "79–80", pdf: 89, t: "Opened vials",
  one: ["Liquid vaccines, opened in a **fixed clinic**: up to **28 days**. BCG and MMR: **6 hours**. One child is reason enough to open a vial."],
  b: [
    ["s", "28 days: OPV, penta, DTP, Td, hepatitis B, if all are true", ["Not expired", "VVM still good", "Always at +2 to +8 °C", "Fixed clinic (hospital, health centre)", "Rubber top never under water", "Date of opening on the vial"]],
    ["red", "Throw away", ["Not drawn up cleanly", "Looks different, floating bits, dirty", "**BCG and MMR** at the end of the clinic or after 6 hours", "Every vial opened at **outreach**"]],
    ["s", "Vaccination is more important than wastage", ["Open BCG or MMR also for **one** child"]]],
  cmp: [["Which vaccines, and outreach", "OPV, penta, DTP, Td, hepatitis B; fixed clinics only", "WHO 2014: every WHO-approved multi-dose vaccine whose leaflet allows it, also **IPV and PCV** with preservative; VVM must be on the **label**; no ban on outreach vials", "Bhutan is stricter. PCV and IPV: read the leaflet", "diff", ["whomdvp"]]] },

{ id: "stock", pg: "57–59, 95–96, 109–113", pdf: 67, t: "Stock: how much to order",
  one: ["Order = **maximum stock − what you have**. Health centre: maximum 2 months, minimum 1 month."],
  b: [
    ["do", "Work it out", ["One year’s use ÷ 12 = use in a month", "Maximum = month × months in the table", "Minimum = month × 1", "Write both numbers on the fridge, renew them every year"]],
    ["tb", "Months of stock", ["Place", "Maximum", "Minimum"], [["Regional store", "6", "3 (table 7: 1)"], ["District", "4 (table 7: 3)", "1"], ["Health centre", "**2**", "**1**"], ["Far health centre", "3", "1"]]],
    ["s", "Example from the target", ["100 children × 4 OPV × 1.67 = 668 doses = 67 vials of 10 a year", "67 ÷ 12 = about 6 a month: maximum 12 vials, minimum 6"]],
    ["tb", "Wastage", ["What", "Formula"], [["Wastage rate", "(used − given) ÷ used × 100. 20 used, 2 children: 90%"], ["Wastage factor", "100 ÷ (100 − rate). 30% → 1.43"]]],
    ["tb", "Accepted wastage", ["Vaccine", "Up to"], [["1- and 2-dose vials", "5%"], ["OPV", "10%"], ["Liquid, 10 doses or more", "15%"], ["Measles", "25%"], ["BCG", "50%"]]],
    ["tb", "Factor in Bhutan’s table", ["Vaccine", "Doses in a vial", "Wastage", "Factor"], [["BCG", "20", "90%", "10"], ["MMR", "5", "50%", "2"], ["OPV", "10", "40%", "1.67"], ["Penta", "1", "5%", "1.05"], ["Td", "10", "15%", "1.18"], ["PCV", "4", "5%", "1.05"]]],
    ["tb", "When to fetch", ["Way", "When"], [["National → region", "January, July (week 1)"], ["Region → district", "January, April, July, October (week 2)"], ["District → health centre", "First week of **each month**"], ["District → far health centre", "Every 2 months; helicopter in need"]]],
    ["do", "Receive and give out", ["Check kind, number, expiry, VVM, freeze tag, temperature; write it down", "Fridge at once, in their boxes", "**First to expire goes out first**, in front", "Long expiry to far places, short expiry only nearby", "Form in **3 copies**; the third goes back with the vaccines", "Under the minimum: order at once", "Count by hand every month"]]],
  flag: ["Tables 7 (page 50) and page 58 do not agree on the months for regions and districts. For health centres both say 2 and 1.", "Page 95 accepts 50% wastage for BCG and 10% for OPV; the table on page 96 plans with 90% and 40%. With small clinics the planning numbers are the real ones."] },

{ id: "dry", pg: "61–63", pdf: 71, t: "Dry store: syringes and boxes",
  one: ["Clean, dry, airy, no sun, **nothing on the floor**. First to expire, first out."],
  b: [
    ["s", "Syringes", ["On racks, **15 cm (6 inches)** from the wall, stacks at most 1.2 m (4 feet)", "Not near acid, no hooks, no wet", "Brands and batches in separate rows; open box first until empty", "Look every week for damp, fungus, insects, change of colour", "Thermometer in the room; stock book with dates and batch"]],
    ["s", "Machines", ["**10 cm** from walls and from each other, 10 cm above the floor on wood", "Direct wire to the stabiliser, earth wire, no loose cables"]],
    ["s", "Carriers and cold boxes", ["Wash, dry, keep the lid **open**", "Small crack: tape until you get a new one"]],
    ["s", "Old broken machines", ["Have them written off; they only fill the store", "Keep order: sort, set, shine, standardise, sustain"]]] },

{ id: "inject", pg: "66–68, 81–83", pdf: 91, t: "Giving the injection",
  one: ["**BCG 15° into the skin, MMR 45° under the skin, all others 90° into the muscle.** Never the buttock. No rubbing after."],
  b: [
    ["do", "BCG: into the skin, right upper arm", ["Stretch the skin with your left hand", "Bevel up, **15°**, only the tip of the needle", "0.05 ml under 1 year, 0.1 ml from 1 year", "Right: a pale flat **lump like orange skin**", "Goes in easily and no lump: too deep. The whole dose is in: **do not repeat**, watch for an abscess"]],
    ["tb", "BCG afterwards: normal", ["After", "Looks like"], [["2–3 weeks", "Small lump, grows to 4–8 mm by week 5"], ["Then", "Shallow ulcer"], ["6–12 weeks", "Heals, small round scar"]]],
    ["do", "Muscle: penta, hepatitis B, Td, IPV, PCV, DTP, HPV", ["Shake the liquid", "Outer side of the mid thigh; older children and adults upper arm", "Stretch the skin, **90°**, like a pen, deep but not to the bone", "Push, out, press with a dry swab"]],
    ["do", "MMR: under the skin, left upper arm", ["Pinch the skin, **45°**, not far in"]],
    ["do", "OPV", ["VVM good", "**2 drops** into the mouth, dropper does not touch", "Spits out: give again"]],
    ["s", "AD syringe (works only once)", ["0.05, 0.1, 0.25 and 0.5 ml", "**No air into the vial**: the syringe locks", "Pull slowly until it stops; tap air to the tip, push to the mark", "Needle touched anything: throw away, take a new one"]],
    ["do", "Mix BCG or MMR", ["Right diluent, same maker, cooled 24 hours, not frozen", "Tap the powder down; own syringe for each vial", "Put the liquid in, take the needle **out**, turn gently", "Write the time. Mix only when the first child is there"]],
    ["red", "Never", ["Close the needle again, leave a needle in the vial, touch the needle", "Buttock of a small child: nerve damage, and fat makes the vaccine weak"]]],
  flag: ["Page 68 says to push the plunger to “0.1 or 0.5 ml” when air is let out. For a baby’s BCG the mark is **0.05 ml**."] },

{ id: "session", pg: "74–80", pdf: 84, t: "A vaccination session, step by step",
  one: ["Welcome, check, explain, inject, write, **wait 30 minutes**, name the next date."],
  b: [
    ["do", "20 steps in short", ["Welcome", "Age, handbook: what is due?", "Say which vaccine and how", "Ask for reasons against it", "Expiry and label. **No label: do not use**", "VVM. Perhaps frozen: shake test or throw away", "Wash hands, mix, write the time", "Stay clean", "Shake T vaccines a little", "Right diluent", "Right vaccine, place, way, child", "Push steadily, out at the same angle, no rubbing", "Syringe into the safety box, needle **not** closed", "Explain fever and pain, and what to do", "**30 minutes of waiting**", "Write in handbook, tally sheet, register", "Next date", "Boxes away safely", "Good closed vials back to the fridge after the VVM check", "Mixed vials away"]],
    ["s", "On the table", ["Carrier, syringes, safety box, clean water and wool, handbook, register, tally sheet, **AEFI kit**", "Seat for mother and child, seat for you, soap and basin"]],
    ["s", "Also needed", ["Paracetamol, vitamin A, albendazole, scale and length board, blood pressure machine", "Outreach: carrier with foam, ice packs, 30-day recorder or freeze alert, MCH bag"]],
    ["s", "Place", ["Clean, no sun, rain or dust, room to wait"]]] },

{ id: "outreach", pg: "74–76, 83–84", pdf: 84, t: "Planning and outreach clinics",
  one: ["List villages, count children, draw a map, fix dates **a year ahead** and keep them, also on holidays."],
  b: [
    ["do", "Micro plan", ["All villages and settlements", "People in each", "Children, pregnant women, old people due", "Map with roads, distance, landmarks", "Session plan and work plan"]],
    ["tb", "How many?", ["Group", "Estimate"], [["Babies", "Birth register or house survey; or people × birth rate"], ["12–23 months", "Same as babies"], ["Under 5", "15% of all"], ["Pregnant", "Babies × 1.1"], ["Example, 5500 people", "66 babies, 825 under 5, 73 pregnant"]]],
    ["s", "Doses for each baby", ["BCG 1, OPV 4, penta 3, IPV 2, PCV 3, MMR 1; second year MMR 1, DTP 1"]],
    ["s", "Outreach gives also", ["Growth and development, pregnancy and after-birth care, family planning", "Health talk, first aid, referral, records of water and toilets", "Know the people of **65 and over**"]],
    ["s", "Afterwards", ["Opened vials back for waste, **closed cold vials marked and used first**", "Safety boxes back to the health centre"]]],
  flag: ["Page 74 names a birth rate of 17.9 in 1000 but counts the example with 1.2 in 100 (12 in 1000). With 17.9 it would be 98 babies, not 66. Use the newest rate of your district, or better your own birth register."] },

{ id: "waste", pg: "68–71", pdf: 78, t: "Safe injections and waste",
  one: ["Syringe **straight into the safety box**, needle open. Box full at **three quarters**: tape it shut."],
  b: [
    ["s", "Safety box", ["Holds about 100 syringes; never open, empty or use again", "None left: bucket or hard plastic with lid. **Cardboard is not safe**", "To the health centre: autoclave or bury", "Keep away from children and animals"]],
    ["do", "Used vials, caps, droppers", ["Red bag", "With autoclave: weekly, **121 °C, 15 minutes**", "Without: open the vials, **0.5% chlorine, 30 minutes**, pour off", "Then normal waste or covered deep pit with a sign"]],
    ["do", "Old liquid vaccine", ["Gloves, empty the vials into a bucket", "Same amount or more of **0.5% chlorine, 30 minutes**", "Much water, drain"]],
    ["s", "0.5% chlorine, fresh each day", ["16.7 g of 30% powder in 1 litre water", "or **5 tablets of 1000 mg** in 1 litre (1 tablet = 0.1%, for cleaning only)"]],
    ["s", "Safe for all", ["Clean hands before each session, cover your own cuts", "Not into infected skin; dirty skin: clean water and let dry", "Child moves suddenly: have it held", "Unsafe needles carry **hepatitis B, C and HIV**"]],
    ["red", "Needle in your finger", ["Added: wash with soap and water, report at once, HIV medicine within hours. See <a href=\"#/bt/hiv\">the HIV chapter</a>"]]] },

{ id: "aefi", pg: "85–90", pdf: 95, t: "Side effects after a vaccine (AEFI)",
  one: ["Any health problem **after** a vaccine, whether caused by it or not. Serious ones: report **now**, investigation within **72 hours**."],
  b: [
    ["tb", "Five kinds", ["Kind", "Example"], [["The vaccine itself", "Fever, sore arm, fit with fever"], ["Bad quality", "Fault of the maker"], ["**Our mistake**", "Abscess, wrong liquid, frozen vaccine"], ["Fear", "Fainting"], ["By chance", "A cold that was coming anyway"]]],
    ["s", "Mild", ["Pain at the place, fever, headache, tired, muscle pain, nausea, chills, cough"]],
    ["s", "**Serious**", ["Death, danger to life, hospital, disability, birth defect"]],
    ["do", "Report", ["Mild: with the monthly report to the district", "Serious: at once to the hospital doctor, who treats and tells the district", "District committee starts at once; report to the programme within 72 hours", "National committee decides on the cause"]],
    ["tb", "How often is it serious?", ["Vaccine", "Problem", "When", "In 1 million doses"], [["BCG", "Nodes with pus", "2–6 months", "100–1000"], ["Hepatitis B", "Anaphylaxis", "0–1 hour", "1–2"], ["MMR", "Fever fit", "**5–12 days**", "330"], ["MMR", "Low platelets", "to 60 days", "30"], ["OPV", "Paralysis", "4–30 days", "up to 0.4"], ["Td", "Nerve pain of the arm", "2–28 days", "5–10"], ["Td, DTP", "Anaphylaxis", "0–1 hour", "1–6"], ["DTP", "Crying over 3 hours", "0–2 days", "1000–60 000"], ["DTP", "Fit", "0–3 days", "600"], ["DTP", "Limp, pale child", "0–1 day", "30–990"], ["Flu", "Fever, body pain", "6–12 hours", "120 000 at 1–5 years"]]],
    ["s", "Death after a vaccine (annex I)", ["Own form: health before, vaccines and medicines, the hours after, sleeping place and position, birth, family, hospital notes", "Do not blame anybody before the investigation is finished"]]],
  rel: [["febsz-child", "Febrile convulsion"]] },

{ id: "anaph", pg: "87–89", pdf: 97, t: "Anaphylaxis",
  one: ["**Adrenaline into the outer thigh, at once.** 1 mg/ml, **0.01 ml for each kg, most 0.5 ml**. Again after 5 minutes."],
  b: [
    ["tb", "Fainting or anaphylaxis?", ["", "Faint", "Anaphylaxis"], [["Start", "Before, during or up to 5 minutes after", "Mostly **after 5 minutes**, nearly all within 1 hour"], ["Skin", "Pale, cold, wet", "**Red, itching, swollen** face and eyes"], ["Breathing", "Normal or deep", "**Noisy**, wheeze, cough"], ["Pulse", "**Slow**", "**Fast**, low pressure"], ["Lying down", "**Wakes up**", "Does not help"]]],
    ["s", "Fear (stress reaction)", ["Fast deep breathing, tingling lips, cramped hands, dizzy. Talk calmly, breathe slowly"]],
    ["tb", "Adrenaline 1:1000 (1 mg/ml), muscle", ["Age", "Bhutan manual", "By weight, 0.01 ml/kg"], [["Under 12 months", "0.05 ml", "5 kg **0.05**, 10 kg **0.1**"], ["1 to under 6 years", "0.1 ml", "10 kg 0.1, 15 kg **0.15**, 20 kg **0.2**"], ["6 to under 12 years", "0.2 ml", "20 kg 0.2, 30 kg **0.3**"], ["12 years and over", "0.3–0.5 ml", "40 kg 0.4, 50 kg and more 0.5"]]],
    ["do", "What to do", ["Call for help, never leave the patient", "Airway, breathing, pulse, pressure", "**Adrenaline**, outer thigh, also through clothes", "Oxygen", "No better after **5 minutes**: again, up to 2 more times", "Drip: Ringer’s lactate or saline", "Phone doctor and ambulance; take to hospital", "Only then other medicines"]],
    ["s", "Second-line medicines in the manual, “if needed”", ["Hydrocortisone 5 mg/kg", "Promethazine 25 mg, ranitidine 150 mg: see the red box"]],
    ["red", "Careful with the medicine list", ["Promethazine 25 mg is an **adult** dose. **Never under 2 years**: it can stop the breathing", "Ranitidine 150 mg is a **tablet** dose (injection 50 mg), and it is withdrawn in many countries", "None of these saves life. Do not lose time with them"]],
    ["s", "AEFI kit, always in the room", ["Adrenaline 1:1000, 1 ml syringes with needle, 2, 5 and 10 ml syringes", "Drip, cannula, Ringer’s or saline, tape, spirit swab", "Hydrocortisone, promethazine, stethoscope, blood pressure machine", "Good to have: cetirizine, oximeter"]]],
  cmp: [["Dose of adrenaline", "One dose for each age group", "WHO, Australia, Canada: **0.01 mg/kg**, most 0.5 mg. 0.15 ml at 15 kg, 0.2 ml at 20 kg, 0.3 ml at 30 kg", "The Bhutan table gives a heavy child of 4–5 or 10–11 years **only half to two thirds**. Know the weight: use the weight. The manual itself says not to change the dose for very fat or thin children", "diff", ["whoana", "aushb"]],
    ["Position", "Recovery position “if required”", "**Flat with legs up**; hard to breathe: sit; do not let the patient stand up", "Standing up has caused sudden death", "diff", ["wao20"]]],
  flag: ["The kit list says hydrocortisone **acetate**. That form is for joints and must not go into a vein. You need hydrocortisone **sodium succinate**.", "The doses in the manual for 1–6 and 6–12 years are lower than 0.01 mg/kg for the heavier children of the group."],
  rel: [["anaphylaxis-child", "Anaphylaxis, children"], ["anaphylaxis-adult", "Anaphylaxis, adults"]] },

{ id: "records", pg: "92–95, 108–111", pdf: 102, t: "Records and numbers",
  one: ["Handbook, tally sheet, register, monthly report. **Coverage** shows how many you reach, **dropout** how many you lose."],
  b: [
    ["tb", "Which paper for what", ["Paper", "For"], [["MCH handbook", "One for each child (twins two). Date of birth, not age. Lost: write a new one with the old dates"], ["Mother and child register", "Plan before, write during, find missing children after"], ["Tally sheet", "One mark for each dose; new sheet each session"], ["Bhutan Vaccine System (BVS)", "Web page; COVID-19, HPV, flu, side effects, stock"], ["Vaccinator’s logistics diary", "Vials taken, used, brought back, wasted, VVM"], ["Books at the store", "Vaccine stock, syringe stock, orders, equipment list, repairs, temperatures"]]],
    ["tb", "Two formulas", ["What", "Formula"], [["**Coverage**", "Doses given ÷ target × 100"], ["**Dropout**", "(penta-1 − penta-3) ÷ penta-1 × 100"]]],
    ["do", "Wall chart", ["Target of the year ÷ 12 = target each month. Example: 156 ÷ 12 = 13", "Months along the bottom, children up the side", "Each month add the new children to the sum: one line for penta-1, one for penta-3", "Line under the target: coverage low. Gap between the lines: dropout", "Example September: 91 and 77 → dropout **15%**"]],
    ["s", "Report", ["Health centre → district → HMIS, every month", "Count only children of your own area; tell the other centres about theirs", "Supervisor comes at least once a year with a checklist and gives written advice"]]] },

{ id: "coverage", pg: "97–102", pdf: 107, t: "Reaching every child",
  one: ["Three groups are missed: **dropouts, missed chances, never reached**. Dropouts are the easiest to win back."],
  b: [
    ["tb", "Who and what to do", ["Group", "Why", "Do"], [
      ["**Dropout**: came once, not again", "Forgot, not told, fear of fever, moved, far, unkind staff", "List them. Visit before the next session. Give date and reason. Fixed dates"],
      ["**Missed chance**: was here, not asked", "Came for a cold or with a sister", "Ask for the handbook at **every** visit of child or woman. Vaccinate today"],
      ["**Never reached**", "Far, moving families, social reasons", "List, visit, mobile clinic, at least **4 sessions a year**, help of village health worker and leaders"]]],
    ["s", "Talk with parents", ["Greet, praise them for coming", "Simple words, one vaccine at a time", "Which vaccine, what may happen, what to do, **when to come back**, bring the handbook", "Let them ask. Do not know the answer: say so and ask your supervisor"]],
    ["s", "Who can help", ["Village health worker, village head, monks, teachers and pupils, groups", "Notices at market, bus stop, temple"]],
    ["s", "Child from another area", ["**Vaccinate**, and give the next date"]]],
  rel: [["vaccine-hesitancy", "Parents who doubt"]] },

{ id: "surv", pg: "104–105", pdf: 114, t: "Report these diseases",
  one: ["Polio-like weakness, diphtheria, pertussis, newborn tetanus, measles or rubella: **report the suspicion at once in NEWARS**. Do not wait for the laboratory."],
  b: [
    ["do", "Suspected case", ["Report in NEWARS now", "Health centre: fill the case form, phone the laboratory, send the patient to the nearest hospital for the sample", "Hospital: form and sample", "While you wait: look for more cases nearby, give advice, call the rapid response team if needed", "Positive: team goes out at once; first report, then final report to RCDC and the programme"]],
    ["s", "One is an outbreak", ["**One** proven case of measles or rubella, or acute flaccid paralysis: investigation within **72 hours**"]],
    ["s", "Kinds of reporting", ["Each case: flaccid paralysis, measles, rubella", "Monthly numbers, also **zero**: diphtheria, pertussis, tetanus", "Chosen hospitals: rubella damage of newborns, encephalitis"]]],
  cmp: [["Weak limb", "Report acute flaccid paralysis", "WHO: every child **under 15** with sudden weakness; **2 stool samples, 24 hours apart, within 14 days**", "Send the stool cold, also when you think of Guillain–Barré", "adds", ["whopolio"]]],
  rel: [["polio-afp", "Polio and weak limbs"], ["diphtheria", "Diphtheria"], ["pertussis", "Whooping cough"], ["measles-child", "Measles"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/epi.pdf", 10);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "epi", title: "Vaccination: Bhutan EPI manual 2022", pdf: PDF, topics,
subtitle: "Schedule, late children, Td in pregnancy, cold chain, injections, waste, side effects and records, compared with WHO",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["immunisation-schedule", "catch-up-immunisation", "adult-immunisation", "vaccines-in-pregnancy", "hpv-vaccination", "vaccine-hesitancy", "anaphylaxis-child"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For everybody who gives, keeps or carries vaccines. The manual is from 2022; newer rules (<b>one dose of HPV</b>, shorter gaps for late children) are in <a href="#/bt/phc">the IMNCI booklet 2025</a> and are marked here. Lines that start with “Added” are not in the manual.</p>
<div class="glance">
<div><h4>Birth</h4><p>BCG, OPV-0, hepatitis B <b>within 24 hours</b>.</p></div>
<div><h4>6, 10, 14 weeks</h4><p>Penta, OPV; PCV at 6 and 10; IPV at 14.</p></div>
<div><h4>8, 9, 24 months</h4><p>IPV-2; MMR-1 + PCV-3; MMR-2 + DTP.</p></div>
<div><h4>School</h4><p>Td in PP and class 7, HPV in class 6.</p></div>
<div><h4>Late?</h4><p>Go on. Never start again.</p></div>
<div><h4>Fridge</h4><p><b>+2 to +8 °C</b>, twice a day, every day.</p></div>
<div><h4>Top of the fridge</h4><p>All T vaccines, hepatitis B, IPV, PCV, HPV, flu.</p></div>
<div><h4>Mixed BCG, MMR</h4><p>6 hours.</p></div>
<div><h4>VVM</h4><p>Square as dark as the ring: throw away.</p></div>
<div><h4>Anaphylaxis</h4><p>Adrenaline 0.01 ml/kg, outer thigh.</p></div>
</div>
${chart("A child comes: which vaccines today?", [s("Ask for the MCH handbook. Age?"), a, d("Anaphylaxis after an earlier dose, or very ill now?"), a, b([["Yes", e("Do not give this vaccine. Doctor")], ["No", s("Compare the handbook with the schedule")]]), a, d("Dose missed?"), a, b([["No", s("Give what is due today")], ["Yes", s("Give the missed dose now and go on. All due vaccines on one day, other places")]]), a, d("Never vaccinated: age?"), a, b([["Under 2 years", s("All, also BCG (0.1 ml from 1 year)")], ["2–4 years", s("All, no BCG")], ["5 years and older", s("2 OPV, 2 IPV, 2 MMR, then 2 Td")]]), a, s("Wait 30 minutes. Write it down"), a, ok("Next date, bring the handbook")])}` },
top("prog"),
top("schedule", "", drugs(["hepb_vaccine", "hepatitis B vaccine"])),
top("late"),
top("contra"),
top("td", chart("Pregnant woman and Td", [s("How many doses in her life? Look for the old handbook"), a, d("Doses?"), a, b([["None or not known", s("Td now, again in 4 weeks; then 6 months, 1 year, 1 year")], ["1 or 2", s("Td now, again in 4 weeks; then go on by the table")], ["3 or 4", s("Td now, go on by the table")], ["5", s("One Td now")], ["6", ok("Complete")]]), a, s("Clean birth, clean blade, clean cord")])),
top("flu"),
top("diseases"),
top("diseases2"),
top("vaccines"),
top("pain"),
top("cold"),
top("read", chart("Can I use this vial?", [d("Label readable, not expired?"), a, b([["No", e("Throw away")], ["Yes", d("VVM: square lighter than the ring?"), b([["No", e("Throw away")], ["Yes", d("Frozen now, or perhaps frozen before?"), b([["Frozen now", e("Penta, Td, DTP, hepatitis B, IPV, PCV, HPV, flu: throw away")], ["Perhaps", d("Shake test: sinks slower than the frozen control?"), b([["Yes", ok("Use")], ["No, or flakes", e("Throw away")]])], ["No", ok("Use")]])]])]]), a, d("Vial already open?"), a, b([["BCG, MMR", s("Up to 6 hours or end of clinic")], ["OPV, penta, DTP, Td, hepatitis B", s("Up to 28 days, fixed clinic, kept cold")]])])),
top("power", chart("Alarm or power cut", [e("Alarm, SMS or no power"), a, s("Lid closed. Read the thermometer"), a, d("Temperature?"), a, b([["+2 to +8 °C", s("Ask how long. Look again each hour")], ["Rising to +8 °C, or cut longer than 4 hours", s("Cold box with conditioned packs and recorder")], ["Over +10 °C", e("Emergency plan, report, check VVM")], ["0 °C or less", e("Correct now, shake test")]]), a, d("Repaired soon?"), a, b([["Yes", s("Back when the fridge is at +2 to +8 °C")], ["No, or over 24 hours", s("Take the vaccines to the next health facility")]]), a, ok("Write down times, temperatures, what you did")])),
top("equip"),
top("maintain"),
top("pack"),
top("session", chart("The session in one line", [s("Welcome, handbook, age"), a, d("Reason against it?"), a, b([["Yes", s("Doctor, new date")], ["No", s("Expiry, label, VVM, diluent")]]), a, s("Clean hands. Mix when the first child is there, write the time"), a, s("Right vaccine, place and angle"), a, s("Syringe into the box, needle open"), a, s("Explain, write, next date"), a, d("Ill within 30 minutes?"), a, b([["Pale, slow pulse, better when flat", s("Faint: lie down, legs up")], ["Red, itching, wheeze, fast pulse", e("Anaphylaxis: adrenaline now")], ["Well", ok("Home")]])])),
top("inject"),
top("openvial"),
top("outreach"),
top("stock", chart("How much do I order?", [s("Doses used in the last year, or children × doses × wastage factor"), a, s("÷ 12 = use in a month"), a, s("× 2 = maximum (far places × 3); × 1 = minimum"), a, d("Stock under the minimum?"), a, b([["Yes", e("Order today")], ["No", s("Order in the first week of the month")]]), a, ok("Order = maximum − stock you have")])),
top("dry"),
top("waste"),
top("aefi", chart("Something happened after a vaccine", [d("Danger to life, hospital, disability or death?"), a, b([["Yes", e("Treat first. Phone the doctor. Form today; investigation within 72 hours"), s("Keep vial, diluent and syringe; stop this batch at your place until you are told")], ["No", d("What?"), b([["Fever, sore place", s("Paracetamol if needed, breastfeed, cool cloth")], ["Abscess", s("Refer; think of a mistake")], ["Nodes after BCG", s("Small: wait. Soft or with pus: refer")]]), s("Monthly report")]]), a, ok("Tell the parents what was found. Next vaccines go on")])),
top("anaph", chart("Anaphylaxis after a vaccine", [e("Minutes after the injection: rash or swelling, with wheeze, stridor or weak fast pulse"), a, s("Call for help. Flat, legs up; hard to breathe: sit"), a, e("Adrenaline 1 mg/ml, 0.01 ml/kg (most 0.5 ml), outer thigh"), a, s("Oxygen. Drip with Ringer’s or saline"), a, d("Better after 5 minutes?"), a, b([["No", e("Again. Third time after 5 more minutes; phone the hospital")], ["Yes", s("Watch closely")]]), a, s("All to hospital: it can come back hours later"), a, ok("Report as serious. Write in the handbook: never this vaccine again")]), drugs(["adrenaline_im", "adrenaline"], ["hydrocortisone_iv", "hydrocortisone"], ["promethazine", "promethazine"], ["cetirizine", "cetirizine"])),
top("records"),
top("coverage"),
top("surv"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The manual follows WHO closely. What matters most: <b>HPV</b> is now one dose, <b>rotavirus</b> vaccine is missing, <b>adrenaline</b> by weight is safer than by age group, water packs are safer than ice packs, and WHO allows more kinds of opened vials.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which vaccines are live?", "BCG, OPV and MMR.")}
${qa("Student", "What does a VVM show?", "Heat over time. Square lighter than the ring: use. Same or darker: throw away. It does not show freezing.")}
${qa("Student", "Why hepatitis B within 24 hours?", "Most infections pass from mother to baby at birth, and a baby who is infected keeps the virus for life in about 9 of 10 cases. The early dose stops most of it.")}
${qa("Student", "Why IPV if the child has OPV?", "The OPV used now holds only types 1 and 3. IPV also covers type 2.")}
${qa("Student", "Which vaccines go to the top of an ice-lined fridge?", "Penta, DTP, Td, hepatitis B, IPV, PCV, HPV and flu: freezing destroys them, and the bottom is the coldest place.")}
${qa("Student", "What angle for BCG, MMR and penta?", "15°, 45° and 90°.")}
${qa("Student", "What is a conditioned ice pack?", "One that has begun to melt: drops outside, water moves inside when you shake it.")}
${qa("Intern", "The child has a cold and 37.8 °C. Vaccinate?", "Yes. Only a severe illness is a reason to wait.")}
${qa("Intern", "Penta-1 was 8 months ago. Start again?", "No. Give penta-2 now and penta-3 after 4 weeks.")}
${qa("Intern", "No BCG scar, handbook says given. Again?", "No.")}
${qa("Intern", "Only one child came for BCG, the vial has 20 doses. Open it?", "Yes. The child is more important than the wasted doses.")}
${qa("Intern", "BCG was mixed at 9:00. It is 15:30. Use it?", "No. Over 6 hours.")}
${qa("Intern", "The BCG went too deep, no lump. Repeat?", "No, if the whole dose is in. Watch for an abscess and nodes.")}
${qa("Intern", "The child spits out the OPV. What now?", "Give 2 drops again.")}
${qa("Doctor", "MMR 9 days ago, now a fit with fever. Is it the vaccine?", "Probably: fever fits come 5 to 12 days after MMR, about 330 in a million doses. Look for another cause of fever, report it. Later doses are allowed.")}
${qa("Doctor", "The baby cried for 4 hours after penta. Next dose?", "Yes. It is frightening but harmless. Give paracetamol when fever or pain starts.")}
${qa("Doctor", "Adrenaline for a child of 5 years, 20 kg?", "0.2 ml (0.2 mg) of 1 mg/ml into the thigh. The age table of the manual gives 0.1 ml, half of this.")}
${qa("Doctor", "Mother with hepatitis B. Is the vaccine enough?", "Vaccine within 24 hours, best also hepatitis B immunoglobulin where you can get it, then penta on time. Blood test of the child at 9 to 12 months or 1 to 2 months after the last dose.")}
${qa("Doctor", "A woman had MMR and is 3 weeks pregnant.", "Tell her that no damage from the vaccine has been found. No reason to end the pregnancy. Write it down and follow the pregnancy.")}
${qa("Doctor", "HIV-positive girl of 13 years. One HPV dose?", "No. With HIV at least 2, better 3 doses.")}
${qa("Case", "Boy of 3 years, never vaccinated, family has just moved here.", O(["Penta-1, OPV-1, IPV-1, PCV, MMR-1 today, at different places", "No BCG: over 2 years", "Vitamin A 200 000 IU and albendazole if due", "Again in 4 weeks: penta-2, OPV-2, MMR-2; IPV-2 after 8 weeks", "New handbook, next date, ask about brothers and sisters"]))}
${qa("Case", "Monday morning: the fridge shows −3 °C, the freeze alert ✗.", O(["Do not use anything yet, put a sign on the fridge", "Penta, Td, DTP, hepatitis B: frozen hard: throw away. Liquid: shake test for each batch", "IPV, flu: throw away, the shake test does not work", "OPV, MMR, BCG are not hurt", "Move the good ones to a cold box, correct the setting, report, order again", "Look at the recorder: since when? Children vaccinated in this time: ask the programme"]))}
${qa("Case", "Girl of 12 years falls down 1 minute after HPV: pale, sweating, pulse 48, awake after 1 minute lying flat.", O(["Faint, not anaphylaxis: slow pulse, no rash, better when flat", "Leave her flat, legs up, 15 to 30 minutes", "No adrenaline", "Let the others sit or lie for the injection"]))}
${qa("Case", "Boy of 9 months, 8 kg, 10 minutes after MMR: red rash, wheeze, weak fast pulse.", O(["Anaphylaxis", "Adrenaline 0.08 ml (0.08 mg) into the outer thigh", "Oxygen, drip 10 to 20 ml/kg saline", "No better in 5 minutes: again", "Hospital, report as serious, no MMR again before a specialist has seen him"]))}
${qa("Case", "Target 120 babies. In June 48 had penta-1 and 36 penta-3. What do you see?", O(["Should be 60 by the end of June: coverage 48 ÷ 60 = 80% of what is expected", "Dropout (48 − 36) ÷ 48 = 25%: too high (aim under 10%)", "12 children to visit, others never came", "Check dates, waiting time and what parents are told"]))}` },
refs("epi", ["whovaxtab", "whohpv22", "btnis25", "whoiip15", "whomdvp", "whofreeze", "whopain15", "whoana", "aushb", "wao20", "whopolio"])
]});
})();
