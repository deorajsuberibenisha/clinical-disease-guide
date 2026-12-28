/* Bhutan guidelines: National guideline for the management of drug resistant tuberculosis, October 2017 update. Our own summary; pages are printed page numbers (PDF page = printed + 16) */
(function () {
const NOW = "<a href=\"#/bt/tb\">TB guideline 2024</a>";
const topics = [
{ id: "old", pg: "xi–xiii, 30–33", pdf: 13, t: "What still counts, and what has changed since 2017",
  one: ["**Do not start a regimen from this booklet.** Bhutan replaced its regimens in the " + NOW + ". Side effects, follow-up, kidney doses, stock and ethics are still useful."],
  b: [
    ["tb", "Old and new", ["Point", "2017 (this booklet)", "Today (TB guideline 2024)"], [
      ["First choice", "Short regimen 9–11 months with **kanamycin injections**", "<a href=\"#/bt/tb/bpalm\">BPaLM</a>, **6 months, tablets only**"],
      ["Second choice", "20 months, 8 of them with injections", "<a href=\"#/bt/tb/nine\">9 months</a>, tablets only; then <a href=\"#/bt/tb/long\">18–20 months</a>"],
      ["Kanamycin, capreomycin", "Main medicine", "**Never again**: deafness, and worse results"],
      ["Bedaquiline, linezolid", "Reserve", "Centre of the treatment"],
      ["XDR-TB", "MDR + fluoroquinolone + an **injection** resistant", "MDR or RR + fluoroquinolone + **bedaquiline or linezolid** resistant"],
      ["Pre-XDR", "No name", "MDR or RR + fluoroquinolone resistant"],
      ["Contacts", "Only watch", "<a href=\"#/bt/tb/tpt\">Preventive treatment</a> is possible"]]],
    ["s", "Added: patient still on an old regimen, or old papers", ["Know the names below, so that you can read the card", "Ask the national TB committee about a change; never stop alone"]]],
  cmp: [["Regimen", "Injections for 4 to 8 months", "WHO since 2018–2022: tablets only, 6 to 9 months for most", "Use the 2024 guideline", "diff", ["tbrx25", "whotb"]]],
  rel: [["drug-resistant-tb", "Drug-resistant TB"]] },

{ id: "burden", pg: "2–10", pdf: 18, t: "How big is the problem, why does it arise?",
  one: ["Bhutan 2014: resistant in **5% of new** and **35% of treated** patients. So many new ones mean that resistant TB passes **from person to person**."],
  b: [
    ["tb", "Numbers", ["Where", "What"], [["World 2015", "580,000 new cases of MDR or RR, 250,000 deaths; 52% treated with success"], ["Bhutan, all TB", "155 new per 100,000 a year; 16 deaths per 100,000. Age 15–24 has 35% of all"], ["Bhutan, MDR", "About 15–20 a year until 2012, over 60 in 2013 and 2014. Success about 85–100% in 2010–2013"]]],
    ["tb", "Two ways", ["Way", "How"], [["**Primary**", "Infected with a resistant germ: crowds, closed rooms, late diagnosis"], ["**Acquired**", "Wrong or broken treatment lets the strong germs grow"]]],
    ["tb", "Who makes it?", ["We", "The medicine", "The patient’s life"], [["No or wrong guideline, no training", "Poor quality, bad storage", "Not informed, no money for transport or food"], ["No follow-up, side effects not treated", "Out of stock", "Side effects, HIV, diabetes, alcohol, drugs, mental illness"], ["Weak support", "Wrong dose or mix", "Hunger, bad absorption"]]],
    ["red", "Golden rule", ["**Never add one single new medicine to a failing regimen.** The germ becomes resistant to this one too"]],
    ["s", "Five ways to prevent it", ["Find and treat **normal** TB well", "Find and treat resistant TB early", "Infection control, also in schools, monasteries, prisons, barracks, at home", "Strong health system, good medicines", "Money, job, food, housing"]]] },

{ id: "who", pg: "11–13", pdf: 27, t: "Whom to test for resistance",
  one: ["**Everybody with TB gets an Xpert test.** First of all the groups below, without a microscope test before."],
  b: [
    ["s", "High risk", ["Treated before: relapse, failure, came back after a break", "Contact of resistant TB with symptoms, or with an abnormal X-ray (also without symptoms)", "Sputum still positive at month 2 or 3; failure at month 5 or later", "HIV, diabetes, chronic kidney disease, drug use, weak immunity"]],
    ["s", "Also", ["Prisoners, children, old people", "Miners, workers of hydropower, cement, quarries, migrants", "Hostels, monasteries, nunneries, barracks"]],
    ["s", "Child: 3 or more of these = think of TB", ["Symptoms for a long time", "Typical signs", "X-ray", "Skin test positive", "Sample: sputum, stomach juice, washing from the lung; HIV test"]],
    ["s", "Time", ["Refer within **7 days**, contacts examined within **15 days**"]]],
  cmp: [["First test", "Xpert MTB/RIF; microscope for some", "WHO: a molecular test for **all**, newer ones (Xpert Ultra; Xpert XDR for isoniazid and fluoroquinolones)", "Microscope only to follow the treatment", "adds", ["whotb"]]],
  rel: [["tb-adult", "TB, adults"], ["tb-child", "TB, children"]] },

{ id: "read", pg: "13–17", pdf: 29, t: "Reading the Xpert result",
  one: ["**Rifampicin resistant + high risk: treat.** Low risk: **one more test** on fresh sputum first."],
  b: [
    ["tb", "Result", ["Xpert says", "Do"], [
      ["No TB", "TB unlikely. Strong suspicion: culture, X-ray, repeat, doctor decides"],
      ["TB, rifampicin works", "Normal TB treatment; sample for the other medicines"],
      ["TB, resistant, **high risk**", "Treat as MDR-TB now; probe test (LPA), culture"],
      ["TB, resistant, **low risk**", "Second Xpert or LPA, new sample. Again resistant: treat. Not resistant: normal treatment"],
      ["TB, resistance not clear; error", "Repeat"],
      ["Tests disagree", "Reference laboratory reads the genes; the doctor decides meanwhile"]]],
    ["s", "Why a second test in low risk?", ["When resistance is rare, an alarm is more often false: mixed-up tube, writing mistake"]],
    ["red", "Xpert is not for follow-up", ["It also finds **dead** germs, even after cure. Follow with microscope and culture"]],
    ["s", "Outside the lung", ["Xpert first: spinal fluid, lymph node, tissue. Bad for pleural fluid"]]] },

{ id: "names", pg: "vii, 18–19", pdf: 34, t: "Names: resistance, history, groups of medicines",
  one: ["MDR = isoniazid **and** rifampicin. RR = rifampicin, whatever else. Both are treated alike."],
  b: [
    ["tb", "Resistance", ["Name", "Means"], [["Mono", "One first-line medicine"], ["Poly", "More than one, but not H and R together"], ["RR", "Rifampicin, with or without others"], ["MDR", "H + R at least"], ["XDR, **old**", "MDR + fluoroquinolone + injection. **Changed in 2021, see above**"]]],
    ["tb", "History", ["Group", "Means"], [["New", "Never treated, or under 1 month"], ["Relapse", "Was cured or finished, TB again"], ["After loss", "Broke off the last treatment"], ["After failure", "Of the first, or of the second treatment with first-line medicines"], ["Other", "Outcome not known"]]],
    ["tb", "Old groups (WHO 2016)", ["Group", "Medicines"], [["A", "Levofloxacin, moxifloxacin, gatifloxacin"], ["B", "Amikacin, capreomycin, kanamycin (streptomycin)"], ["C", "Ethionamide, prothionamide, cycloserine, terizidone, linezolid, clofazimine"], ["D1", "Pyrazinamide, ethambutol, high-dose isoniazid"], ["D2", "Bedaquiline, delamanid"], ["D3", "PAS, imipenem, meropenem, co-amoxiclav, thioacetazone"]]]],
  cmp: [["Groups", "A to D (2016)", "WHO since 2018: **A** levofloxacin or moxifloxacin, bedaquiline, linezolid; **B** clofazimine, cycloserine; **C** the rest. Kanamycin and capreomycin are out", "Use the new groups", "diff", ["whotb"]]] },

{ id: "lab", pg: "20–27", pdf: 36, t: "Laboratory: where, how fast, how good",
  one: ["Xpert within a day, probe test 1–2 days, liquid culture about 10 days, solid culture up to 8 weeks."],
  b: [
    ["tb", "Where (2017)", ["Place", "What"], [["District, BHU I", "Microscope; sends sputum"], ["Referral hospitals, Phuentsholing, Samdrup Jongkhar", "Xpert"], ["RCDC", "Culture, resistance to first line, probe test for second line"], ["Bangkok", "Resistance to second line, control of RCDC"]]],
    ["tb", "How long", ["Test", "Time"], [["Microscope", "24–48 hours"], ["Xpert", "2–24 hours"], ["Probe test (LPA)", "1–2 days"], ["Liquid culture", "Smear positive 8–10 days, negative 2–6 weeks"], ["Solid culture", "2–8 weeks, negative 4–8 weeks"], ["Resistance from culture", "Liquid 2 weeks, solid 4–6 weeks **more**"]]],
    ["s", "Sending", ["Three layers, cool, at the laboratory **within 5 days**; ambulance or post"]],
    ["s", "Quality", ["Training with an exam; machine checked before use and after repair; each method tested", "Control strain H37Rv in every batch; if it fails, the whole batch is repeated", "Probe strip: 5 control zones. One blank for every 11 samples", "Outside control: panels, second reading, visits; Nepal (SAARC) and Bangkok for RCDC", "Targets: over 90% of panels and controls right, under 1% of samples refused, no stock-out, 90% in time"]],
    ["s", "Safety", ["Closed rooms, safety cabinet, safe centrifuge, air in one direction", "Written steps, waste, accident plan, health checks of staff"]],
    ["s", "Second-line probe test first for", ["Everybody on a short regimen; earlier use of these medicines; contact with XDR; infected abroad"]]] },

{ id: "start", pg: "28–29", pdf: 44, t: "Before the first dose",
  one: ["Start **at once**, target under 7 days. Look for what makes the medicines dangerous."],
  b: [
    ["s", "Tests", ["Culture and resistance", "Potassium, creatinine, sugar, ALT, blood count", "HIV (CD4, viral load), hepatitis B, C", "**Pregnancy test**", "TSH, FT4", "**ECG**, chest X-ray", "Hearing test (if an injection is given)", "Added: **vision and colour test, feet** (linezolid, ethambutol)"]],
    ["s", "Ask about", ["Allergy", "HIV, liver, kidney, diabetes, high blood pressure", "Seizures, mental illness, alcohol, drugs", "Pregnancy, breastfeeding, hunger", "Family, money, who helps"]],
    ["s", "Where", ["Referral hospital, chest specialist or trained physician; admission at the start"]]],
  rel: [["drug-resistant-tb", "Drug-resistant TB"]] },

{ id: "regimen", pg: "30–33, 104", pdf: 46, t: "The 2017 regimens (to read old cards only)",
  one: ["**History, not advice.** Today: " + NOW + "."],
  b: [
    ["tb", "Regimens", ["Name", "First phase", "Second phase"], [
      ["Short, 9–11 months", "4–6 months: Km, Mfx, Pto, Cfz, Z, high-dose H, E", "5 months: Mfx, Cfz, Z, E"],
      ["Long, 20 months", "8 months: Z, Km, Lfx, Eto, Cs", "12 months: Z, Lfx, Eto, Cs"],
      ["XDR, 24 months", "12 months: Z, Cm, Mfx, Cfz, Lzd, PAS, Amx/Clv", "12 months: Z, Mfx, Cfz, Lzd, Amx/Clv"]]],
    ["s", "Who could not have the short one", ["Resistance (other than isoniazid) or more than 1 month of its second-line medicines", "Intolerance or interactions", "Pregnancy", "TB outside the lung"]],
    ["s", "Injection", ["6 days a week, tablets every day", "Toxic after a long time: 3 times a week, by the specialist"]],
    ["tb", "Without rifampicin resistance (2017)", ["Resistant to", "Regimen", "Months"], [["H", "R, Z, E + fluoroquinolone", "6–9"], ["H, E", "R, Z + fluoroquinolone", "9–12"], ["H, E, Z", "R, fluoroquinolone, ethionamide, injection 2–3 months", "18"], ["R alone or with others", "As MDR", "20"]]],
    ["s", "Letters", ["H isoniazid, R rifampicin, Z pyrazinamide, E ethambutol, S streptomycin, Km kanamycin, Am amikacin, Cm capreomycin, Lfx levofloxacin, Mfx moxifloxacin, Eto/Pto ethionamide/prothionamide, Cs cycloserine, Cfz clofazimine, Lzd linezolid, Bdq bedaquiline, Dlm delamanid, PAS"]]],
  cmp: [["Only isoniazid resistant", "6–9 months R, Z, E + fluoroquinolone", "WHO: 6 months R, Z, E + **levofloxacin**, no injection", "The same in Bhutan’s 2024 guideline", "same", ["whotb"]]] },

{ id: "dose", pg: "104–107", pdf: 120, t: "Doses by weight (2017)",
  one: ["Compare with the 2024 table before you use a number. **Medicines for the short regimen had other, higher doses.**"],
  b: [
    ["tb", "Long regimen, adults, mg a day", ["Medicine", "30–35 kg", "36–45", "46–55", "56–70", ">70"], [
      ["Isoniazid", "150", "200", "300", "300", "300"], ["Rifampicin", "300", "450", "450", "600", "600"], ["Pyrazinamide", "800", "1000", "1200", "1600", "2000"], ["Ethambutol", "600", "800", "1000", "1200", "1200"], ["Rifabutin", "300", "300", "300", "300", "300"], ["Levofloxacin", "750", "750", "1000", "1000", "1000"], ["Moxifloxacin", "400", "400", "400", "400", "400"], ["Ethionamide, prothionamide (in 2 doses)", "500", "500", "750", "750", "1000"], ["Cycloserine (in 2 doses)", "500", "500", "500", "750", "750"], ["PAS (in 2 doses)", "8 g", "8 g", "8 g", "8 g", "8–12 g"], ["Linezolid", "600", "600", "600", "600", "600"]]],
    ["s", "The same for every weight", ["Bedaquiline 400 mg daily for 2 weeks, then 200 mg **3 times a week**", "Clofazimine 200–300 mg for 2 months, then 100 mg", "Co-amoxiclav 80 mg/kg in 2 doses (2,600 mg of the 7:1, 3,000 mg of the 8:1 tablet)"]],
    ["tb", "Short regimen, adults, mg a day", ["Medicine", "<30 kg", "30–50", ">50"], [["Moxifloxacin or gatifloxacin", "400", "600", "800"], ["Clofazimine", "50", "100", "100"], ["Ethambutol", "800", "800", "1200"], ["Pyrazinamide", "1000", "1500", "2000"], ["Isoniazid", "300", "400", "600"], ["Prothionamide", "250", "500", "750"], ["Kanamycin", "15 mg/kg, most 1 g", "", "Over 59 years 10 mg/kg, most 750 mg"]]],
    ["tb", "Injections, adults, mg a day (no longer used)", ["Medicine", "30–33 kg", "34–40", "41–45", "46–50", "51–70", ">70"], [["Streptomycin", "500", "600", "700", "800", "900", "1000"], ["Kanamycin, amikacin", "500", "625", "750", "875", "1000", "1000"], ["Capreomycin", "500", "600", "750", "800", "1000", "1000"]]],
    ["tb", "Children, per kg a day", ["Medicine", "Dose", "Most"], [["Isoniazid", "7–15 mg/kg", "300 mg"], ["Rifampicin", "10–20", "600 mg"], ["Pyrazinamide", "30–40", "2000 mg"], ["Ethambutol", "15–25", "1200 mg"], ["Levofloxacin", "Up to 5 years 15–20 in 2 doses; older 10–15 once", ""], ["Moxifloxacin", "7.5–10", ""], ["Cycloserine", "10–20; open the capsule in 10 ml water", ""], ["Ethionamide, prothionamide", "15–20", ""], ["PAS", "200–300", ""], ["Amikacin, kanamycin, capreomycin", "15–30", "1000 mg"], ["Streptomycin", "20–40", "1000 mg"]]]],
  flag: ["Moxifloxacin up to 800 mg was only for the old short regimen, and lengthens the QT time. In BPaLM it is **400 mg**.",
    "Ethionamide: the text says 500–750 mg a day, the table gives 1000 mg over 70 kg."],
  cmp: [["Levofloxacin in children", "10–20 mg/kg", "WHO 2022: **15–20 mg/kg once a day** at every age", "Use the newer weight table", "diff", ["tbmod5"]]] },

{ id: "care", pg: "34–38", pdf: 50, t: "Daily care: somebody who helps, not only watches",
  one: ["Every dose with a person who **helps, listens and sees side effects early**. After 4 months, or two negative cultures, home if possible."],
  b: [
    ["s", "Go home when", ["Better: weight, appetite, less cough", "Two negative cultures, or 4 months", "Somebody near home can give the medicine and follow", "The patient wants it; otherwise stay", "Staff there trained **before** the transfer"]],
    ["s", "Why home?", ["Good treatment makes the patient quickly **not infectious**", "Less infection in the hospital, less loss of work and family"]],
    ["s", "Talk before the test", ["Why this test, possible resistance, mask, coming back"]],
    ["s", "Talk at the start", ["What it is, how long, few medicines left if it fails", "Side effects: **tell us, do not stop**", "HIV test, contacts, infection control, who helps"]],
    ["s", "Rights in Bhutan", ["The **job is protected** by the Labour Act; lighter work on advice", "All tests and medicines free", "Food check at the start, high-protein diet in hospital"]],
    ["s", "When cure is not possible", ["Breathless: oxygen, **morphine**", "Pain: paracetamol, codeine. Cough: codeine. Wheeze: inhaler with spacer", "Small meals often, nausea, mouth care, bedsores, moving the joints", "Sadness, fear, faith, family", "At home with infection control, visits go on; N95 for carers"]]],
  rel: [["palliative-care", "Palliative care"]] },

{ id: "follow", pg: "39–41, 45–48", pdf: 55, t: "Following the treatment, and the outcome",
  one: ["**Culture every month** until negative. Smear alone sees failure too late."],
  b: [
    ["tb", "Plan (2017)", ["What", "First 8 months", "Later"], [
      ["Doctor", "Daily, then weekly, then every 2–4 weeks", "Monthly"], ["Weight", "Every 2 weeks for 3 months", "Monthly; child’s height too"], ["Smear", "Monthly", "Monthly"], ["Culture", "Monthly", "Every 3 months"], ["Resistance test", "Start; still or again positive after month 4", "The same"], ["X-ray", "Start, month 6", "Every 6 months"], ["ALT", "Monthly to month 6", "Every 3 months"], ["Creatinine, potassium", "Monthly", "Monthly with injection, otherwise every 3 months"], ["TSH", "Start, month 3, 6", "Every 3 months"], ["ECG", "Start; XDR monthly", "MDR every 6 months"], ["Hearing", "Monthly with injection", ""]]],
    ["s", "Words", ["**Conversion**: two negative cultures, 30 days apart; the date is that of the first", "**Reversion**: two positive again, 30 days apart"]],
    ["tb", "Outcome (2017)", ["Name", "Means"], [["Cured", "Finished, no failure, 3 negative cultures 30 days apart after the first phase"], ["Completed", "Finished, but these cultures are missing"], ["Failed", "Stopped, or 2 medicines changed: not converted, reverted, more resistance, side effects"], ["Died", "Any cause"], ["Lost", "Stopped for **2 months** in a row"], ["Success", "Cured + completed"]]],
    ["do", "A dose is missed", ["Contact **within 2 days**: phone, then a visit", "Ask why, solve it: side effect, money, travel, sadness, alcohol", "Village health worker, leader, family", "Added: count and add the missed doses"]],
    ["s", "Stop for good? Only the committee decides", ["Positive for the last 8–10 months, both lungs destroyed, no operation, fewer than 2 good medicines left, no tolerance, getting worse", "Then palliative care, never “nothing more”"]]],
  flag: ["Page 48 quotes the Penal Code, section 410: refusing treatment of a dangerous disease can be punished. The booklet’s own rule on page 34 comes first: **explain, help, persuade**. Threats make people hide."],
  cmp: [["ECG", "MDR: at the start and every 6 months", "With bedaquiline, moxifloxacin, clofazimine: at the start, **week 2, then monthly**", "All modern regimens need it", "diff", ["whotb"]],
    ["Outcome words", "Cured needs 3 cultures", "WHO 2021: cured = finished + bacteriological response; plus “sustained success” 6 months later (12 for BPaLM)", "See the 2024 guideline", "diff", ["whotb"]]] },

{ id: "adsm", pg: "43–45", pdf: 59, t: "Reporting side effects (aDSM)",
  one: ["Look for harm actively, treat it, report it. **Refer serious ones within 7 days; danger to life: now.**"],
  b: [
    ["tb", "Words", ["Word", "Means"], [["Adverse event", "Anything bad during treatment, cause open"], ["Adverse reaction", "Caused by the medicine at a normal dose"], ["**Serious**", "Death, danger to life, hospital, disability, malformation, or needed action to prevent these"], ["Severe", "Strong, but not always dangerous"], ["Of special interest", "On the list to report always"]]],
    ["s", "Way of the report", ["Clinician or helper → pharmacist → Drug Regulatory Authority", "TB in-charge: also JDWNRH pharmacy and the national programme"]],
    ["s", "Remember", ["Patients tell most of it themselves, if asked at every visit", "Treat the person, not the number"]]] },

{ id: "gut", pg: "42, 108–110, 119–120, 122", pdf: 124, t: "Side effects: stomach, liver, skin",
  one: ["Vomiting is common. But **vomiting + yellow eyes, belly pain or tiredness: ALT the same day.**"],
  b: [
    ["do", "Nausea, vomiting (Eto, Pto, PAS, Bdq, H, E, Z, Cfz)", ["Dangerous? Dry, blood, hepatitis, potassium", "Step 1: ethionamide at night, or divided; small snack before; PAS 2 hours after the others", "Step 2: metoclopramide 10 mg 30 minutes before; or ondansetron 8 mg before and 8 hours later", "Step 3: one weight step lower. Stopping is rarely needed"]],
    ["s", "Burning, belly pain", ["Omeprazole 20 mg once a day", "**No antacids** near levofloxacin or moxifloxacin", "Strong pain: stop the suspect 1–7 days; think of pancreas, liver, **lactic acid (linezolid)**"]],
    ["s", "Diarrhoea (PAS, Eto)", ["Drink, ORS; loperamide 4 mg, then 2 mg after each stool, most 10 mg a day", "**Fever or blood: another cause**, no loperamide; potassium"]],
    ["tb", "Liver", ["ALT, times normal", "Do"], [["Under 3, no symptoms", "Go on, follow"], ["**3 or more with symptoms, or over 5**", "Stop the liver-toxic ones (Z, H, R, Eto, PAS; added: Bdq, Pa)"], ["Over 8, or worse", "Stop all TB medicines, hospital"]]],
    ["do", "Start again", ["ALT weekly, and every 3 days while restarting", "Look for hepatitis viruses, alcohol, herbs, co-trimoxazole", "One by one, **least toxic first**; leave out the most likely one"]],
    ["do", "Rash", ["Anaphylaxis: adrenaline, stop all", "Fever, mouth sores, blisters, swelling: **stop all, hospital**", "Mild: antihistamine, hydrocortisone cream; prednisolone 10–20 mg for some weeks", "After it is gone: one by one, the most likely last or never", "Dry skin from clofazimine: cream, no strong sun"]]],
  flag: ["Page 110 stops at ALT over 5 times, page 120 stops everything already from 3 times. Common rule: **3 times with symptoms, 5 times without**.",
    "Ondansetron, up to 24 mg in the booklet, lengthens the QT time like bedaquiline and moxifloxacin. ECG first; metoclopramide is safer here."],
  rel: [["att-hepatotoxicity", "Liver injury from medicines"]] },

{ id: "nerve", pg: "112–115, 118–119", pdf: 128, t: "Side effects: nerves, eyes, mind",
  one: ["Ask each month: **feet burning? colours pale? sad? strange thoughts?** Linezolid and cycloserine are the usual cause."],
  b: [
    ["tb", "Burning feet: how bad? (worst number 0–10)", ["Number", "Grade", "Do"], [["1–3", "Mild", "Stop Cs and Lzd until better, then again, Lzd at a lower dose"], ["4–6", "Moderate", "Stop both. Cs may come back, **Lzd not**"], ["7–10", "Severe", "The same, strong pain treatment"]]],
    ["s", "Help", ["Pyridoxine; paracetamol; amitriptyline from 25 mg at night; gabapentin 300 mg 3 times", "Good shoes, look at the feet each day, diabetes, alcohol, B12"]],
    ["red", "Eyes: linezolid, ethambutol", ["Test sight and colours monthly", "**Any suspicion of optic neuritis: stop linezolid today, never again.** Eye doctor"]],
    ["do", "Seizure", ["Stop Cs, H, fluoroquinolone", "Treat; valproate, phenytoin or carbamazepine", "Potassium, sodium, calcium, magnesium, sugar; think of meningitis", "Start again one by one. Cs only if it must be, one step lower"]],
    ["do", "Psychosis", ["Stop the suspect 1–4 weeks: Cs first, then high-dose H", "Haloperidol or risperidone, ECG", "Danger for self or others: ward with psychiatry", "Pyridoxine up to 200 mg"]],
    ["do", "Depression", ["Ask about suicide", "Money, family, alcohol; talk", "Fluoxetine or amitriptyline, **one of them, not with linezolid**", "Cs or Eto down to 500 mg", "TSH: is it the thyroid?"]],
    ["s", "Prevention with pyridoxine", ["**25 mg for each 250 mg of cycloserine**; child 1–2 mg/kg a day"]]],
  flag: ["**Dangerous misprint on page 112:** tricyclics and SSRI “should be given together”. It must read **should NOT** be given together. And neither with linezolid (serotonin syndrome).",
    "Page 114 suggests an SSRI for nerve pain. Not while on linezolid. Tricyclics lengthen the QT time: careful with bedaquiline. **Gabapentin** fits best.",
    "Added: carbamazepine and phenytoin make **bedaquiline** weak. Levetiracetam or valproate is better."],
  rel: [["neuropathy-adult", "Peripheral neuropathy"]] },

{ id: "heart", pg: "115–118, 120–122", pdf: 131, t: "Side effects: blood, heart rhythm, kidney, ears, thyroid",
  one: ["**QTcF over 500 ms: stop the causing medicines, hospital.** Blood count and ECG save lives on linezolid and bedaquiline."],
  b: [
    ["tb", "Blood (linezolid)", ["", "Mild", "Moderate", "Severe", "Danger to life"], [["Haemoglobin g/dL", "9.5–10.5", "8.0–9.4", "6.5–7.9", "<6.5"], ["Platelets", "75–99,000", "50–74,000", "20–49,000", "<20,000"], ["Neutrophils", "1000–1500", "750–999", "500–749", "<500"], ["Do", "Watch", "Think of 300 mg", "**Stop Lzd**, later lower dose", "**Stop**, blood"]]],
    ["tb", "QTcF", ["ms", "Do"], [["450–480", "ECG weekly"], ["481–500", "ECG weekly, potassium, other medicines"], ["**Over 500 twice**", "Stop the cause, hospital, electrolytes"], ["Over 60 longer than before, or bad rhythm", "The same, monitor"]]],
    ["s", "QT is made longer by", ["Mfx, Bdq, Cfz, Dlm, Lfx", "Erythromycin, clarithromycin, fluconazole, haloperidol, chlorpromazine, risperidone, ondansetron, domperidone, methadone", "Low potassium, low thyroid", "QTcF = QT ÷ cube root of RR (seconds)"]],
    ["tb", "Potassium", ["mmol/L", "Do"], [["3.0–3.4", "Tablets, magnesium"], ["2.5–2.9", "More tablets, magnesium"], ["Under 2.5", "Into the vein with monitor, stop the injection medicine"]]],
    ["s", "Potassium low?", ["Always magnesium and calcium too", "Tablets of these **2 hours away** from fluoroquinolones"]],
    ["s", "Kidney", ["Up to 10%, from injections. Stop; other causes: ibuprofen, dry, diabetes, stones", "Creatinine every 1–2 weeks"]],
    ["s", "Ears (injections)", ["30% lose hearing, **for ever**. High tones first. Ringing or dizzy: test, stop"]],
    ["s", "Thyroid (Eto, PAS)", ["TSH high = thyroid **low**. Levothyroxine 75–100 µg; old 50; heart disease 25. TSH after 1–2 months. It recovers after the treatment"]],
    ["s", "Joints and tendons", ["Pyrazinamide, fluoroquinolone: ibuprofen or paracetamol, lower dose", "**Heel tendon hurts: stop the fluoroquinolone, rest**"]],
    ["s", "Harmless, tell before", ["Hair loss, breast swelling: go away. Red-brown skin and urine: clofazimine (added)"]]],
  flag: ["Pages 110 and 122 give ibuprofen or indomethacin freely. Both can harm the kidney, above all together with injections. Paracetamol first."],
  rel: [["potassium-adult", "Low potassium"]] },

{ id: "special", pg: "49–55", pdf: 65, t: "HIV, pregnancy, child, liver, kidney, diabetes, seizures, alcohol",
  one: ["Each needs another choice of medicines. Ask the national committee **before** you change a regimen."],
  b: [
    ["tb", "Who", ["Situation", "2017 advice"], [
      ["**HIV**", "TB medicine first, HIV treatment **within 2 weeks**, any CD4; co-trimoxazole; watch for IRIS"],
      ["**Child**", "By weight, correct when it grows. To give ¾ of a tablet: half + quarter. Under 5 kg: middle of the dose range"],
      ["**Pregnant**", "Start soon; very stable: may wait for the 4th month. **No injections, no ethionamide**"],
      ["**Breastfeeding**", "Formula if possible; if not, breastfeed with a mask, fresh air. Smear positive: family cares for the baby"],
      ["**Liver**", "Chronic disease: **no pyrazinamide**, ALT often"],
      ["**Diabetes**", "Sugar is harder to control with ethionamide; nerves and kidney suffer sooner; creatinine weekly at first"],
      ["**Seizures**", "Control first; no cycloserine if active"],
      ["**Alcohol, drugs**", "Treat the addiction too; do not refuse TB treatment. Cycloserine: more seizures"]]],
    ["tb", "Clearance under 30, or dialysis (dose **after** dialysis)", ["Medicine", "Dose"], [
      ["No change", "Isoniazid, rifampicin, rifapentine, moxifloxacin, ethionamide, linezolid, clofazimine"],
      ["Pyrazinamide", "25–35 mg/kg **3 times a week**"], ["Ethambutol", "15–25 mg/kg 3 times a week"], ["**Levofloxacin**", "750–1000 mg **3 times a week**"], ["Cycloserine", "250 mg a day, or 500 mg 3 times a week"], ["Injections", "12–15 mg/kg 2–3 times a week"], ["PAS", "4 g twice a day at most"], ["Bedaquiline", "Mild, moderate: no change. Severe: careful"], ["Co-amoxiclav", "10–30: 1000 mg twice; under 10: once"], ["Meropenem", "20–40: 750 mg every 12 h; under 20: 500 mg every 12 h"], ["Imipenem", "20–40: 500 mg every 8 h; under 20: every 12 h"]]]],
  cmp: [["Pregnancy", "Old medicines without injection", "WHO 2025: 6 months with bedaquiline, delamanid, linezolid, levofloxacin, clofazimine also in pregnancy; **no pretomanid**", "Specialist decides with the 2024 guideline", "diff", ["tbrx25"]],
    ["Breastfeeding", "Rather formula", "WHO: **breastfeed**, mother treated, mask, baby examined and protected", "Mother’s milk is worth more than the small amount of medicine; not with bedaquiline or pretomanid without advice", "diff", ["tbmod5", "whotb"]]],
  rel: [["tb-pregnancy", "TB in pregnancy"], ["hiv-tb-coinfection", "HIV and TB"], ["tb-diabetes", "TB and diabetes"]] },

{ id: "contacts", pg: "56–57", pdf: 72, t: "Contacts",
  one: ["Examine all: symptoms, X-ray, Xpert. Then look again **every 6 months for 2 years**."],
  b: [
    ["s", "Who", ["Same home, or many hours a day in the same room", "First: **under 5 years, HIV**"]],
    ["do", "Do", ["Doctor, X-ray, sputum", "TB found: treat, as the contact’s resistance suggests", "No TB: explain the signs, come back at once with cough, fever, weight loss", "Every 6 months for 2 years, also without symptoms"]],
    ["s", "At home", ["Cough into the elbow, spit in a closed box, own room, windows open, much time outdoors", "No crowds and buses until not infectious"]]],
  cmp: [["Preventive medicine", "Not advised in 2017: no proof", "WHO 2024: **levofloxacin daily for 6 months** for contacts of MDR or RR-TB", "TB must be excluded first. See the 2024 guideline, ask the programme", "diff", ["tbtpt24"]]],
  rel: [["latent-tb-infection", "Latent TB"]] },

{ id: "ipc", pg: "58–59", pdf: 74, t: "Infection control",
  one: ["**Find, separate, treat** comes before fans and masks."],
  b: [
    ["tb", "Three steps", ["Step", "What"], [["**1 Organise**", "Ask for cough at the door, mask, own waiting place, quick service, own ward; HIV-positive staff not in the TB ward (added)"], ["**2 Air**", "Windows on two sides; in winter also fans in one direction; UV light"], ["**3 Protect**", "**N95 for staff, simple mask for the patient**, not the other way round"]]],
    ["s", "Also", ["Staff checked for TB each year", "Posters, talks, radio"]]] },

{ id: "stock", pg: "60–95", pdf: 76, t: "Ordering the medicines",
  one: ["Need + reserve − what is there = order. **Think 6 months ahead**; abroad takes that long."],
  b: [
    ["tb", "Keep in stock", ["Level", "Need", "Reserve"], [["Country", "1 year", "20%"], ["Region", "3 months", "1 month"], ["Hospital, BHU", "1 month", "1 week; far away or winter 2 weeks"]]],
    ["do", "Calculate", ["Tablets a day for each patient, add them up", "Month: tablets × **30**, injections × **26**", "Quarter: × 3", "Add new patients, add 1 month reserve", "Subtract the stock (look at the **expiry date**)"]],
    ["s", "Example (added)", ["5 patients take together 14 tablets of 250 mg a day: 14 × 30 = 420 a month, × 3 = 1,260", "Reserve 420: 1,680. In stock 500: order **1,180**"]],
    ["s", "Pages 64–95", ["Printouts of the programme QuanTB of November 2017: stock, use, dates and amounts for 2018. Only of historical value; the pages are in the original PDF"]],
    ["s", "Transfer", ["Give 1 month of medicine with the patient; the district orders the next"]]],
  flag: ["Page 65: cycloserine for 60 patients is printed as 2,545 dollars. 1,188 packs of 21.57 dollars are about **25,600**. The total would then be about 78,000, not 54,989."] },

{ id: "prog", pg: "96–102", pdf: 112, t: "Visits, targets, ethics, community",
  one: ["Every facility with a patient gets a visit each month."],
  b: [
    ["s", "Visits", ["Country to region: twice a year. Region to district: every 3 months. District to facility: monthly"]],
    ["tb", "Targets (2016–2017)", ["What", "Target"], [["Rifampicin tested", "100%"], ["RR/MDR tested for second line", "80%"], ["Suspicion to result", "Xpert under 5 days; culture 8–12 weeks"], ["On treatment", "100%, under 7 days"], ["Culture negative at month 6", "80%"], ["Success", "Over 75%"]]],
    ["s", "Forms", ["01 treatment card, 02 register, 03 request, 04 laboratory register; six-monthly and yearly reports (pages 124–139)"]],
    ["s", "Ethics", ["Justice: more for those who have less", "Solidarity, common good", "**The patient chooses among the options**", "Give back to those who take a risk (staff)", "Do what works; decide close to the people; openly"]],
    ["s", "Community", ["Cured patients, village health workers, task force: comfort, helper for the medicine, back into life and work"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/drtb.pdf", 16);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "drtb", title: "Drug-resistant TB: Bhutan guideline 2017 (older)", pdf: PDF, topics,
subtitle: "Older booklet. Testing, side effects, follow-up, kidney doses, contacts, ordering. For the regimen use the TB guideline 2024",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["drug-resistant-tb", "tb-adult", "tb-child", "hiv-tb-coinfection", "tb-pregnancy", "latent-tb-infection"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Older guideline (October 2017). Its regimens with injections are replaced.</b> For treatment open the <a href="#/bt/tb">TB guideline 2024</a>, for children <a href="#/bt/tbped">TB in children</a>. This page keeps the whole content of the booklet and says what has changed. Lines with “Added” are not in the booklet.</p>
<div class="glance">
<div><h4>Regimen today</h4><p><a href="#/bt/tb/bpalm">BPaLM, 6 months</a>, tablets only.</p></div>
<div><h4>Test</h4><p>Xpert for everybody with TB.</p></div>
<div><h4>Resistant, low risk</h4><p>Second test first.</p></div>
<div><h4>Never</h4><p>Add one single medicine to a failing regimen.</p></div>
<div><h4>Follow</h4><p>Culture monthly, ECG, blood count, eyes, feet.</p></div>
<div><h4>QTcF over 500</h4><p>Stop the cause, hospital.</p></div>
<div><h4>Colours pale</h4><p>Stop linezolid today.</p></div>
<div><h4>Contacts</h4><p>Every 6 months for 2 years.</p></div>
</div>
${chart("From suspicion to treatment", [s("Suspected TB"), a, s("Xpert (microscope only if Xpert is not there)"), a, b([["No TB", d("Still a strong suspicion?"), b([["Yes", s("X-ray, culture, repeat; doctor decides")], ["No", ok("Look for another cause")]])], ["TB, rifampicin works", ok("Normal TB treatment. Other resistance tests on the way")], ["TB, rifampicin resistant", d("High risk? Treated before, contact, failure, HIV"), b([["Yes", e("Treat as MDR-TB: 2024 guideline")], ["No", s("Second test, fresh sample"), a, b([["Resistant", e("Treat as MDR-TB")], ["Not resistant", ok("Normal treatment, culture")]])]])], ["Error", s("Repeat")]]), a, s("Resistant: test for fluoroquinolones, HIV, pregnancy, ECG, ALT, blood count"), a, ok("Start within 7 days, examine the contacts within 15")])}` },
top("old"),
top("burden"),
top("who"),
top("read"),
top("names"),
top("lab"),
top("start"),
top("regimen"),
top("dose", "", drugs(["bedaquiline", "bedaquiline"], ["pretomanid", "pretomanid"], ["linezolid", "linezolid"], ["moxifloxacin", "moxifloxacin"], ["levofloxacin", "levofloxacin"], ["clofazimine", "clofazimine"], ["cycloserine", "cycloserine"], ["delamanid", "delamanid"], ["pyrazinamide", "pyrazinamide"], ["ethambutol", "ethambutol"], ["pyridoxine", "pyridoxine"])),
top("care"),
top("follow", chart("Culture is positive again, or still", [d("Month 4 or later?"), a, b([["No", s("Doses taken? Dose right? Repeat next month")], ["Yes", s("Doses, absorption, diabetes, HIV; new resistance test"), a, d("Two positive, 30 days apart?"), b([["No", s("Perhaps mixed-up: repeat")], ["Yes", e("Failure likely: national committee, whole new regimen. Never add one medicine")]])]])])),
top("adsm"),
top("gut", chart("Vomiting on TB medicine", [d("Yellow eyes, belly pain, dark urine, very tired?"), a, b([["Yes", s("ALT, bilirubin today"), a, d("ALT"), b([["3 times with symptoms, or 5 times", e("Stop the liver-toxic medicines")], ["Lower", s("Other cause: pregnancy, lactic acid, ulcer")]])], ["No", s("Snack, divide the dose, ethionamide at night"), a, s("Metoclopramide 30 minutes before"), a, s("Still? One weight step lower")]]), a, ok("Never let the patient stop alone")]), calc("dilicalc", "Calculator: liver injury")),
top("nerve", chart("Eyes and feet on linezolid", [s("Monthly: sight, colours, feet, blood count"), a, b([["Colours pale, sight worse", e("Stop linezolid for ever. Ethambutol too. Eye doctor")], ["Feet burn", d("0–10?"), b([["1–3", s("Pause, later lower dose")], ["4 or more", e("Stop linezolid")]])], ["Haemoglobin under 8", e("Stop, treat, later lower dose")], ["All well", ok("Go on")]]), a, s("Stopping one medicine can change the whole regimen: call the specialist")])),
top("heart", chart("QTcF on bedaquiline or moxifloxacin", [s("ECG at the start, week 2, monthly"), a, d("QTcF?"), a, b([["Under 450", ok("Go on")], ["450–500", s("Potassium, magnesium, calcium, thyroid; stop other QT medicines; ECG weekly")], ["Over 500, repeat now", e("Stop bedaquiline, moxifloxacin, clofazimine; hospital, monitor")], ["Fainting", e("Hospital at once, at any value")]])]), calc("qtrisk", "Calculator: QT risk")),
top("special", "", calc("egfrcalc", "Calculator: kidney function")),
top("contacts"),
top("ipc"),
top("stock"),
top("prog"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>This booklet follows WHO of 2016. Since then nearly everything about the treatment has changed: no injections, 6 months for most, new names for XDR, preventive medicine for contacts. Bhutan’s own <a href="#/bt/tb">2024 guideline</a> already has most of it.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is MDR-TB?", "Resistant to at least isoniazid and rifampicin.")}
${qa("Student", "Primary and acquired resistance?", "Primary: infected with a resistant germ. Acquired: it became resistant during poor treatment.")}
${qa("Student", "Why never add one single medicine?", "The germ already escapes the others. It meets only one good medicine and becomes resistant to it as well.")}
${qa("Student", "Why no kanamycin any more?", "One in three loses hearing for ever, injections hurt, and tablets cure better.")}
${qa("Student", "What did XDR mean in 2017, and what now?", "Then: MDR with resistance to a fluoroquinolone and an injection. Now: MDR or RR with resistance to a fluoroquinolone and to bedaquiline or linezolid.")}
${qa("Student", "Why is Xpert not used to follow treatment?", "It also finds dead germs. Culture shows living ones.")}
${qa("Intern", "Xpert: rifampicin resistant. New patient, no contact, no HIV.", "Low risk: second test with a fresh sample. Treat meanwhile only if very ill, with the specialist.")}
${qa("Intern", "What do you check each month on linezolid?", "Blood count, sight and colours, feet, blood pressure and other medicines (SSRI).")}
${qa("Intern", "He takes levofloxacin and an antacid.", "The antacid binds it. Take omeprazole, or keep iron, calcium, zinc and antacid at least 2 hours away.")}
${qa("Intern", "TSH 32 on ethionamide.", "Thyroid too low. Levothyroxine, go on with TB treatment. It mostly recovers later.")}
${qa("Intern", "Who wears which mask?", "Patient: surgical. Staff: N95.")}
${qa("Doctor", "On linezolid, depressed. Fluoxetine?", "Danger of serotonin syndrome. Talk, look at cycloserine and thyroid, change the regimen with the specialist. The misprint on page 112 must not be followed.")}
${qa("Doctor", "QTcF 510 ms, no symptoms, on BPaLM.", "Repeat at once. Again over 500: stop bedaquiline and moxifloxacin, hospital, potassium over 4, magnesium. Without bedaquiline the whole BPaLM stops: call the committee.")}
${qa("Doctor", "Clearance 22, needs levofloxacin.", "750–1000 mg three times a week, after dialysis if there is one. Or moxifloxacin 400 mg without change, with ECG.")}
${qa("Doctor", "Child of 3 years, father has MDR-TB, child is well.", "Doctor, X-ray, sample if anything is abnormal. No TB: ask about levofloxacin for 6 months (WHO 2024), look every 6 months for 2 years.")}
${qa("Doctor", "Card of 2016: 8 Z-Km-Lfx-Eto-Cs. TB again in 2026.", "Treated before with a fluoroquinolone: test for it before the new regimen. Ask about hearing and thyroid. BPaLM is possible, as he never had bedaquiline or linezolid.")}
${qa("Case", "Woman, 24 years, on treatment for normal TB, sputum still positive at month 3. Xpert: rifampicin resistant.", O(["High risk: treat as resistant, no second test needed", "Sample: fluoroquinolone test, culture", "Pregnancy test, HIV, ECG, blood count, ALT, eyes, feet", "BPaLM by the 2024 guideline if all fits, contraception", "Contacts within 15 days"]))}
${qa("Case", "Man, 40 years, month 3 of treatment with cycloserine. Wife: he hears voices and does not sleep.", O(["Safe place; does he want to harm himself or others?", "Stop cycloserine", "Sugar, sodium, infection, alcohol, meningitis", "Haloperidol low dose, ECG first (QT)", "Pyridoxine 200 mg", "Specialist: another medicine instead, not simply leave out"]))}
${qa("Case", "Woman, 35 years, month 4 on linezolid: red looks grey, reading is hard.", O(["Optic neuritis until proven otherwise", "Stop linezolid today, do not give it again", "Is she on ethambutol? Stop too", "Eye doctor this week", "After 4 weeks of linezolid the rest of BPaLM may go on: committee"]))}
${qa("Case", "Man, 50 years, vomits for 5 days, eyes yellow, ALT 9 times normal.", O(["Stop all TB medicines", "Hospital, INR, sugar, is he confused?", "Hepatitis A, B, C, E, alcohol, herbs", "ALT weekly; below 2 times normal: one by one, least toxic first", "Not back: pyrazinamide"]))}` },
refs("drtb", ["whotb", "tbrx25", "tbtpt24", "tbmod5"])
]});
})();
