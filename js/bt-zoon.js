/* Bhutan guidelines: National Guidelines for the Management of Priority Zoonotic Diseases, 2025. Our own summary; pages are printed page numbers (PDF page = printed + 11) */
(function () {
const topics = [
{ id: "intro", pg: "1–2", pdf: 12, t: "Animals and people in Bhutan",
  one: ["6 of 10 infections come from animals. **Ask everyone with fever: animals? raw milk? dead cattle? fields? travel?**"],
  b: [
    ["tb", "In Bhutan", ["Illness", "What is known"], [
      ["Anthrax", "2010 in Zhemgang: 43 animals dead, 9 people ill, 1 died. 34 outbreaks in animals 1998–2012"],
      ["Brucellosis", "People since 2018; 38 of 282 samples in 2023–24"],
      ["Scrub typhus", "Since 2008; outbreaks 2009 and 2014: 470 people. South, June to November; 62 in 100,000"],
      ["Leptospirosis", "76, 97, 57 and 63 people in 2018, 2019, 2023, 2024. In cattle 36.9%, dogs 47.6%, people 1.6% with antibodies"],
      ["Bird flu", "19 outbreaks in poultry since 2010, **no person yet**"],
      ["Bovine TB", "2.6% of cattle in the east; no proven person"],
      ["Hydatid", "4.4 in 100,000 a year, more in the west and centre, women, farmers. In 2017 over 90% of the patients in Thimphu were operated with an open belly"],
      ["Ebola", "None. Danger: UN missions, travel to Africa"]]],
    ["s", "Ten chosen by the ministry", ["Rabies, bird flu, leptospirosis, brucellosis, E. coli with Shiga toxin, dengue, scrub typhus, bovine TB, anthrax, salmonella", "Own pages: <a href=\"#/bt/rabies\">Rabies</a>, <a href=\"#/bt/dengue\">Dengue</a>"]]] },

{ id: "flu", pg: "4–11", pdf: 15, t: "Bird flu: think of it, test",
  one: ["Fever over 38 °C, cough, breathless **and birds within 10 days**: isolate, swab, **oseltamivir now**. About half of the known patients died."],
  b: [
    ["s", "How it is caught", ["Sick or dead birds, droppings, plucking, cutting, markets, fighting cocks; children playing with ducks that look healthy", "Raw meat, blood, unboiled milk", "From people: rarely, within 1–2 m"]],
    ["s", "Times", ["Ill after 2–8 days, mostly 4", "Infectious from 1 day before until 7 days after the fever; children up to 21 days"]],
    ["s", "Signs", ["Fever, cough, breathless, diarrhoea; red eyes; sometimes vomiting, belly or chest pain, bleeding nose and gums, confusion", "Pneumonia comes earlier and faster than in usual flu", "Later: lung failure, sepsis, kidney, heart muscle, brain"]],
    ["tb", "Case", ["Case", "Needs"], [["Suspected", "Signs + contact within 10 days, test still open"], ["Probable", "Signs + contact, test unclear"], ["Confirmed", "Laboratory"]]],
    ["do", "Test", ["Within 4 days: swab from nose **and** throat into virus medium; severe: sputum, fluid from the lung; red eye: swab", "2–8 °C, triple packing; if later: −20 or −80 °C. Call before", "**The quick test cannot tell bird flu from usual flu and misses many.** Negative does not exclude", "RT-PCR; influenza A that is not typed → RCDC for H5, H7", "Blood count, CRP, kidney, liver, X-ray, sputum with GeneXpert"]],
    ["s", "Like", ["Usual flu, COVID-19, RSV, colds, pneumonia by bacteria or fungi"]],
    ["s", "Report at once", ["NEWARS, already when suspected. RCDC in Thimphu types the virus; PCR also in Mongar, Phuentsholing, Dewathang, Gelephu"]]] },

{ id: "flutx", pg: "12–14", pdf: 23, t: "Bird flu: treatment",
  one: ["**Oseltamivir 75 mg twice a day for 5 days, also after 48 hours, without waiting for the test.** Severe: up to 10 days."],
  b: [
    ["dose", "Oseltamivir, twice a day, 5 days", [
      ["Adults, from 13 years, over 40 kg", [["", "75 mg"]]],
      ["Children 1–12 years", [["10–15 kg", "30 mg"], ["Over 15–23 kg", "45 mg"], ["Over 23–40 kg", "60 mg"]]],
      ["Under 1 year", [["", "3 mg/kg"]]]]],
    ["s", "Kidneys weak", ["Less"]],
    ["s", "Ward", ["Oxygen, fluids, pain; send in time"]],
    ["s", "High risk in every flu", ["Under 5 (above all under 2) and over 65; pregnant until 2 weeks after birth; homes", "Asthma, lungs, heart, kidney, liver, blood, diabetes, brain and nerve illness, weak defence, aspirin under 19 years, BMI from 40"]],
    ["s", "Children with usual flu", ["Treat: in hospital, severe or getting worse, high risk", "Consider: within 48 hours; brother or sister under 6 months or at high risk at home"]]],
  flag: ["Page 12 writes “anti**retro**viral” treatment: those are HIV medicines. **Antiviral** (oseltamivir) is meant.",
    "The head of the children’s table on page 13 says “after exposure”; it is the table for treatment."],
  cmp: [["Severe or bird flu", "Oseltamivir, 5–10 days", "WHO 2024: oseltamivir for severe and for bird flu", "Same", "same", ["whoflu24"]]] },

{ id: "flupep", pg: "14–20", pdf: 25, t: "Bird flu: contacts, protection",
  one: ["Contact in the last **2 days** with H5N1, H5N6, H7N9: preventive medicine at once, and watch."],
  b: [
    ["tb", "Preventive medicine", ["Medicine", "After bird flu contact", "After usual flu*"], [
      ["**Oseltamivir**", "The dose above, **twice** a day, 10–14 days", "The dose above, **once** a day, 10 days"],
      ["Baloxavir, once", "Under 20 kg 2 mg/kg; 20–79 kg 40 mg; from 80 kg 80 mg. Not in pregnancy", "Same"],
      ["Laninamivir, inhaled", "Adults and 10–18 years 20 mg a day for 2 days; under 10 years once 20 mg", "Same"],
      ["Zanamivir, inhaled, from 5 years", "10 mg once a day, 10 days", "Same"]]],
    ["s", "* Usual flu", ["Only at extremely high risk: over 85 years, or younger with several risks", "Does not replace the vaccine"]],
    ["s", "Hospital", ["Room with air suction, else single room, door shut, mask on the patient", "N95, gown, gloves, eyes; few people, list of all who go in", "Staff ill after contact: report, stay at home"]],
    ["s", "Laboratory", ["Mild bird viruses level 2; **dangerous ones level 3**, shower, change clothes; cabinet, waste to the autoclave"]],
    ["s", "People", ["Do not touch dead birds: report. Wash hands. Cook meat and eggs through", "Outbreak in birds: health and animal staff together look for ill people"]],
    ["s", "Watch over flu in Bhutan", ["Mild cases since 2008 in 7 hospitals, weekly; severe since 2012 in 11 hospitals, daily"]]],
  flag: ["Page 14 and 15: baloxavir, laninamivir “within 2 days of **symptom onset**”. For prevention it must be: 2 days after the **contact**."],
  cmp: [["Oseltamivir after bird contact", "Twice a day, 10–14 days", "CDC: twice a day, 5 days; 10 if the contact goes on. WHO 2024: one of four medicines", "Bhutan longer; the twice daily dose is the same", "diff", ["cdcflupep", "whoflu24"]]],
  rel: [["avian-influenza", "Bird flu"], ["influenza", "Flu"]] },

{ id: "lep", pg: "23–31", pdf: 34, t: "Leptospirosis: recognise",
  one: ["Rain, flood, rice field, rats. **Sudden fever, calf pain, red eyes without pus.** 1 in 10 becomes severe: yellow, kidney, bleeding lung."],
  b: [
    ["s", "How", ["Urine of rats (carriers for life), cattle, dogs, pigs in water and mud, through small wounds, eyes, mouth. The germ lives there for weeks to months", "Farmers, butchers, vets, sewage, soldiers, swimmers; south of Bhutan", "Ill after 5–14 days (2–30)"]],
    ["tb", "Two phases", ["", "First", "Second (immune)"], [
      ["Signs", "Fever with shivering, calves and back, headache, vomiting in half, dry cough in a quarter; big liver, spleen, glands, rash", "Better for a while, then fever again"],
      ["Typical", "**Red eyes**", "**Meningitis** in half: 1–2 days, seldom 3 weeks; inflamed eye"],
      ["Tests", "Neutrophils up, platelets down, CK up, protein in urine", "CSF: cells up, sugar normal"]]],
    ["s", "Weil: yellow + kidney + bleeding", ["5–10% of the ill; 5–15 of 100 die", "**Bilirubin very high, liver enzymes nearly normal**; kidney failure with **low potassium**, low sodium; the kidney mostly heals"]],
    ["red", "Lung bleeding: 50–70 of 100 die", ["Day 4–6. **Breath over 30 is the first sign**; blood in the sputum, patches like snow in the X-ray, haemoglobin falls", "In danger: antibiotic late, platelets low, creatinine or bilirubin over 2 mg/dL, smoker", "Worst: shock, creatinine over 3 mg/dL (265 µmol/L), potassium over 4"]],
    ["s", "Also", ["Heart: low pressure, fast or blocked rhythm. Muscle breakdown, gall bladder, pancreas", "Like: scrub and murine typhus, typhoid, hantavirus, hepatitis A, TTP and HUS, dengue (added)"]]] },

{ id: "leptx", pg: "31–42", pdf: 42, t: "Leptospirosis: test, treat, prevent",
  one: ["**Treat on suspicion.** Week 1: PCR from blood. Later: antibodies. Mild: doxycycline 7 days. Severe: penicillin or ceftriaxone."],
  b: [
    ["tb", "Tests", ["Test", "When", "Note"], [
      ["PCR (RCDC)", "Blood in the first week, urine later", "Negative: again after 1 week with antibodies"],
      ["Quick test (hospitals)", "**After 7 days**: finds over 90%", "Before: only 63–72%. Repeat"],
      ["IgM ELISA", "From day 6", "Stays 2–3 months"],
      ["MAT, standard", "Pair of samples", "**1:400, or 4 times higher**; for surveys 1:80"],
      ["Culture", "Blood before day 10; urine within 2 hours", "6–8 weeks"]]],
    ["tb", "Case", ["Case", "Needs"], [["Suspected", "Signs + contact"], ["Probable", "+ IgM once"], ["Confirmed", "PCR, tissue, or 4 times higher"]]],
    ["dose", "Mild", [
      ["Doxycycline", [["Adult", "100 mg twice a day, 7 days"], ["Child", "2 mg/kg a day in 2 doses, 7 days; under 8 years allowed if shorter than 21 days"]]],
      ["Azithromycin", [["Adult, **pregnant**", "500 mg once a day, 3 days"], ["Child", "10 mg/kg, then 5 mg/kg, together 3 days"]]]]],
    ["dose", "Severe: 7 days into the vein", [
      ["Benzylpenicillin", [["Adult, pregnant", "1.5 million units every 6 hours"], ["Child", "See the warning"]]],
      ["Ceftriaxone", [["Adult, pregnant", "2 g once a day"], ["Child", "100 mg/kg once a day (added: at most 2 g)"]]],
      ["Doxycycline", [["Adult", "100 mg twice a day"], ["Child", "4 mg/kg a day in 2 doses"]]]]],
    ["s", "Severe also", ["Dialysis early, ventilation, blood; send", "Methylprednisolone or plasma exchange in lung bleeding: not proven, expert only"]],
    ["s", "Prevent", ["High danger for a short time (soldiers, helpers in floods): **doxycycline 200 mg once a week**, from 1–2 days before to the end. Adults only, not pregnant", "Boots, gloves, cover wounds, no bathing in flood water, boil water, rats and rubbish away, vaccinate dogs. No vaccine for people here"]]],
  flag: ["**Page 39, dangerous: penicillin for children “250,000 units/kg every 6 hours”.** That is 1 million units/kg a day, about 5 times the usual dose. MSF: **50,000 units/kg every 6 hours**, at most 2 million units each. 250,000 was surely meant for the whole **day**."],
  cmp: [
    ["Severe, child, penicillin", "250,000 units/kg every 6 hours", "MSF: 50,000 units/kg every 6 hours", "Do not follow the book; ask the pharmacist", "diff", ["msflepto"]],
    ["Severe, adult", "Penicillin; ceftriaxone, doxycycline", "The same three", "Same", "same", ["msflepto", "msdlepto"]]],
  rel: [["leptospirosis", "Leptospirosis"]] },

{ id: "bru", pg: "45–53", pdf: 56, t: "Brucellosis: recognise",
  one: ["Raw milk or help at a **calving or abortion**; fever that comes and goes, **sweat with a mouldy smell**, back pain, low mood."],
  b: [
    ["s", "How", ["Raw milk, butter, **soft cheese (up to 6 months)**; placenta and blood on small wounds; breathing in, slaughterhouse, laboratory; vaccine needle", "Seldom from person to person: birth, breast milk, sex, blood", "Freezing, smoking, drying do not kill it", "Ill after 2–4 weeks (5 days to months)"]],
    ["tb", "Germ", ["", "From", "How bad"], [["B. melitensis", "Goat, sheep", "Worst, most frequent"], ["B. abortus", "Cattle", "Milder"], ["B. suis", "Pig", "Long, abscesses"], ["B. canis", "Dog", "Seldom, mild"]]],
    ["s", "Animals", ["**Late abortion**, placenta stays, little milk, swollen testes or joints"]],
    ["s", "Signs", ["Fever, sweat, joints, back, headache, no appetite, thin, sad; slow pulse, big liver and spleen", "Under 2 months acute, 2–12 months subacute, over 12 months chronic"]],
    ["tb", "Where it settles (danger after 30 days)", ["Place", "Signs"], [
      ["**Bones, up to 80%**", "Sacroiliac joint, spine (older people, abscess: MRI); children: knee, hip, will not walk"],
      ["Testis, second most", "Swelling, epididymis; women: abscess, **early miscarriage**"],
      ["Brain, 5%", "Meningitis, fits; over 3 months: eyes, nerves, stroke. CSF: lymphocytes, protein"],
      ["**Heart valve, 1–2%**", "Causes 80% of deaths; aortic valve"],
      ["Liver, skin, lung, blood", "Hepatitis; rash; cough; few cells"]]],
    ["s", "Ill again", ["**Relapse 5–15%**, mostly in 6 months: too short, one medicine. IgG up: the same course again", "Hidden place: surgery", "Tired, but no fever and IgG falls: no more antibiotic"]],
    ["s", "Like", ["**TB**, kala-azar, typhoid, malaria, endocarditis, HIV, cancer, rheumatism"]]] },

{ id: "brulab", pg: "53–62", pdf: 64, t: "Brucellosis: tests",
  one: ["**Tell the laboratory: the germ infects staff.** Culture 2–3 sets before antibiotics; serum to RCDC; again after 2–3 weeks."],
  b: [
    ["tb", "Tests", ["Test", "Sample", "Meaning"], [
      ["Culture, gold standard", "10 mL a bottle (child 3); marrow is better", "10–90%; long incubation"],
      ["SAT", "Serum 4 mL", "**From 1:160** with signs; 4 times higher after 2 weeks proves"],
      ["Rose Bengal", "Serum", "Quick search"],
      ["ELISA IgM, IgG", "Serum", "Stays positive for long, also when healed"],
      ["PCR", "2 mL EDTA", "Acute only; can stay positive for months"]]],
    ["tb", "Case", ["Case", "Needs"], [["Suspected", "Signs + contact"], ["Probable", "+ Rose Bengal or SAT 1:160"], ["Confirmed", "Culture, PCR or 4 times higher"]]],
    ["s", "False", ["Positive: Yersinia, cholera, tularaemia, lupus", "Negative: very early, or **too many antibodies**: the laboratory must dilute"]],
    ["s", "Where", ["PHC and district: send to RCDC. Samples at level 2, cultures at level 3"]]],
  flag: ["Page 53 counts ELISA as proof; page 54 only culture, PCR or a rise. A single ELISA does not prove, because it stays positive for long.",
    "Cattle: page 45 finds 2% (21 of 1,099), page 71 about 0.2%."] },

{ id: "brutx", pg: "63–69", pdf: 74, t: "Brucellosis: treatment",
  one: ["**Always two medicines, 6 weeks.** Spine, brain, heart: three, 12 weeks and more."],
  b: [
    ["dose", "Without complication (also joints, sacroiliac)", [
      ["Adults", [["Best", "Doxycycline 100 mg twice a day 6 weeks + **gentamicin 5 mg/kg once a day 7–10 days**"], ["Or", "Doxycycline + rifampicin 600–900 mg once a day, both 6 weeks"]]],
      ["Pregnant", [["Under 36 weeks", "Rifampicin + cotrimoxazole 960 mg twice a day + folic acid, 6 weeks"], ["From 36 weeks", "Rifampicin alone until birth, then as adults"]]],
      ["Under 8 years", [["", "Cotrimoxazole: trimethoprim 10 mg/kg a day (most 480) in 2 doses, 4–6 weeks + rifampicin"]]],
      ["From 8 years", [["", "Doxycycline 2–4 mg/kg a day (most 200) in 2 doses + rifampicin 15–20 mg/kg a day (most 600–900), 6 weeks"]]]]],
    ["tb", "With complication", ["", "Adults, from 8 years", "Under 8 years", "Pregnant"], [
      ["**Spine**, 12 weeks", "Doxycycline + rifampicin; gentamicin 7–14 days", "Cotrimoxazole + rifampicin; gentamicin 7–14 days", "Ceftriaxone 2 g 4–6 weeks; rifampicin + cotrimoxazole"],
      ["**Bone**, 4–6 months", "Doxycycline + cotrimoxazole + rifampicin; gentamicin 2 weeks", "Ciprofloxacin instead of doxycycline", "Expert (added)"],
      ["**Brain**, 12 weeks", "**Ceftriaxone** 2 g 4–6 weeks (child 50 mg/kg every 12 hours) + doxycycline + rifampicin", "Ceftriaxone + rifampicin + cotrimoxazole", "The same, without doxycycline"],
      ["**Heart valve**, 12 weeks", "Doxycycline + rifampicin; gentamicin 4 weeks", "Cotrimoxazole + rifampicin; gentamicin 4 weeks", "Ceftriaxone 4–6 weeks + rifampicin + cotrimoxazole"],
      ["Lung", "Rifampicin + ciprofloxacin (figure, page 64)", "", ""]]],
    ["s", "In these, children", ["Rifampicin 15–20 mg/kg a day, most 900; trimethoprim 10 mg/kg a day, most 320; gentamicin 5 mg/kg a day; doxycycline 2–4 mg/kg a day, most 200", "**No cotrimoxazole from 36 weeks of pregnancy** (jaundice of the newborn’s brain)"]],
    ["s", "Surgery, steroid", ["Abscess on the spine, damaged valve, aneurysm: operate early", "Steroid: children with brain, eye, nerve or blood trouble"]],
    ["s", "Control", ["Better in 3–7 days", "Culture was positive: again after 7 days; still positive: ward, search", "Antibodies at 6, 12, 18, 24 weeks; IgG high but well: every 3 months for a year", "Relapse: IgG rises; brain, heart, CT or MRI"]]],
  flag: ["**Page 67, dangerous: heart valve, child under 8: gentamicin “15 to 20 mg/kg (maximum 900 mg) orally for 12 weeks”.** This is the rifampicin line copied. Right, as for older children: **5 mg/kg a day into vein or muscle, 4 weeks**, with kidney, hearing and blood level.",
    "A child of exactly 8 years fits no group (“under 8”, “over 8”): treat as older.",
    "For small children rifampicin is only “to be considered”. One medicine alone relapses often: give two.",
    "**Rule out TB before rifampicin**: it would be hidden and become resistant. Rifampicin weakens the pill, warfarin, HIV medicines and also doxycycline."],
  cmp: [["Best for adults", "Doxycycline + gentamicin, or + rifampicin", "WHO: doxycycline 6 weeks + streptomycin or gentamicin, or rifampicin", "With the injection fewer relapses", "same", ["whobru06"]]],
  rel: [["brucellosis", "Brucellosis"]] },

{ id: "brupep", pg: "69–71", pdf: 80, t: "Brucellosis: after contact, prevention",
  one: ["High risk: **doxycycline + rifampicin for 21 days**, control for 24 weeks. Boil all milk."],
  b: [
    ["tb", "Contact", ["", "What", "Do"], [
      ["High", "Culture on the open bench, splash in eye, mouth, wound; dust; birth or samples of sick cattle without protection", "Doxycycline 100 mg twice + rifampicin 600 mg once a day, 21 days"],
      ["Cattle vaccine RB51", "Needle", "Doxycycline + cotrimoxazole 960 mg twice, 21 days (**rifampicin does not work**)"],
      ["Low", "Over 1.5 m away, no spill", "Only if pregnant or weak defence"]]],
    ["s", "Control", ["Fever daily, signs weekly, for 24 weeks; blood at 0, 6, 12, 18, 24 weeks", "Ill: full treatment"]],
    ["s", "Prevent", ["Boil milk, cook meat; gloves and glasses at birth and slaughter; bury or burn placenta and dead calves; no raw meat for dogs", "Animals: mark, test, take out the infected; Bhutan does not vaccinate cattle", "The germ was also made into a weapon: many ill at once without cattle, think of it"]]] },

{ id: "scr", pg: "74–79", pdf: 85, t: "Scrub typhus: recognise, test",
  one: ["Fever **5 days and more** in June to November, field or grass. **Look for the black scab: armpit, groin, under the breast.** Without scab still possible."],
  b: [
    ["s", "How", ["Bite of a tiny mite larva. Cardamom harvest, sitting on grass, goats, toilet outside, not changing clothes. Not from person to person", "Ill after 6–10 days (to 21)"]],
    ["s", "Signs", ["Fever, headache, muscles, vomiting; glands, big liver and spleen; rash from the belly outwards that does not itch; slow pulse", "**Scab: painless, black, pink edge**; 10–86%, in our region less"]],
    ["red", "Severe", ["Lung, kidney, liver, brain, heart muscle, low pressure, bleeding. More after late treatment and over 65"]],
    ["tb", "Case", ["Case", "Needs"], [["Suspected", "Fever 5 days without cause; **with scab at once**"], ["Probable", "Quick test positive or ELISA over 0.5"], ["Confirmed", "PCR (blood or scab), 4 times higher, high IgM"]]],
    ["tb", "Test", ["", "When", "Where"], [["Quick test, 2 mL", "First 7–10 days; **negative early excludes nothing**", "Hospitals, 15 minutes"], ["IgM ELISA", "The same", "Regional, RCDC"], ["PCR: 2 mL EDTA, scab", "First 4–7 days", "RCDC"]]],
    ["s", "Like", ["Leptospirosis, dengue, typhoid, malaria, murine typhus, Japanese encephalitis, chikungunya"]]],
  flag: ["Page 78: freeze at “20 °C or lower”. The minus is missing: **−20 °C**."] },

{ id: "scrtx", pg: "79–83", pdf: 90, t: "Scrub typhus: treat, prevent",
  one: ["**Doxycycline on suspicion, children too.** Pregnant: azithromycin. Severe: **both together** into the vein."],
  b: [
    ["dose", "Mild and middle", [
      ["Doxycycline", [["Adult", "100 mg twice a day, 7–10 days"], ["Child over 45 kg", "100 mg twice, 5–7 days"], ["Child under 45 kg", "2.2 mg/kg twice, 5–7 days"]]],
      ["Azithromycin", [["Adult, **pregnant**", "500 mg once a day, 7 days"], ["Child", "10 mg/kg once (most 500), 5–7 days"]]]]],
    ["dose", "Severe, into the vein", [
      ["Doxycycline", [["Adult", "200 mg twice on day 1, then 100–200 mg twice, 7–10 days"], ["Child", "2.2 mg/kg twice (over 45 kg 100 mg), 7–10 days"]]],
      ["**+** azithromycin", [["Adult", "500 mg once a day, 7 days"], ["Child", "10 mg/kg, 7–10 days"]]],
      ["Pregnant", [["", "Azithromycin alone"]]]]],
    ["s", "How long", ["At least 7 days **and** 3 days without fever, 7–14 in all", "No better after 48 hours: other cause? (added)"]],
    ["s", "Second choice", ["Rifampicin 600 mg for 7 days (**TB excluded first**), chloramphenicol 250–500 mg every 6 hours (child 50–100 mg/kg a day): blood count"]],
    ["s", "Prevent", ["Long trousers into the socks, repellent on legs and socks, mat on the grass, **shower and change clothes after work**", "Cut grass and bush round the house, wood and hay away, food 0.5 m high, holes closed, traps, cats", "Tell farmers in May and June", "Very high danger, adults, not pregnant: doxycycline 200 mg once a week"]]],
  flag: ["**Fluoroquinolones** stand as second choice. The scrub typhus germ is by nature resistant: do not rely on ciprofloxacin.",
    "Page 83: spray **lindane, chlordane**. Both are banned worldwide (Stockholm Convention). Do not use them.",
    "No DEET under 12 months here; CDC allows it from 2 months.",
    "Children 5–7 days here, but the note asks at least 7 days: give 7."],
  cmp: [["Severe", "Doxycycline + azithromycin", "Large trial in India 2023: both together better than one alone; doxycycline 200 mg twice on day 1, then **100 mg** twice, 7 days", "Up to date; 100 mg is enough after day 1", "same", ["intrest"]],
    ["Azithromycin, mild", "7 days", "Often a single dose or 3 days", "Bhutan longer", "diff", ["msdscrub"]]],
  rel: [["scrub-adult", "Scrub typhus"], ["scrub-child", "Scrub typhus, children"]] },

{ id: "btb", pg: "86–93", pdf: 97, t: "TB from cattle",
  one: ["Raw milk; often **glands or belly**. Looks like any TB. **Pyrazinamide never works**: 9 months instead of 6."],
  b: [
    ["s", "How", ["Raw milk, raw meat, breath of sick cattle, wounds at slaughter. Farmers, vets, butchers", "Months to years later; many never fall ill"]],
    ["s", "Signs", ["Cough, fever, night sweat, thin; glands, bowel. Later blood, holes, scars in the lung"]],
    ["tb", "Tests", ["Test", "Can it tell cattle TB?"], [["Sputum under the microscope", "No"], ["GeneXpert (rifampicin resistance)", "No"], ["Skin test", "No"], ["**Culture, then line probe** (RCDC)", "Yes"]]],
    ["s", "Samples", ["Sputum 5–10 mL on 3 mornings; stomach juice after 8 hours without food, with 100 mg sodium carbonate; fluids, tissue **without formalin**; level 3"]],
    ["dose", "Treatment", [["Sensitive", [["2 months", "Isoniazid + rifampicin + **ethambutol**"], ["7 months", "Isoniazid + rifampicin"], ["Meningitis", "At least 12 months in all"]]]]],
    ["s", "Resistant", ["By the test, with the expert. Everything else about TB: <a href=\"#/bt/tb\">Bhutan TB guideline</a>"]],
    ["s", "Prevent", ["Boil milk, look at the meat, test cattle, masks and gloves; examine the farm family"]]],
  flag: ["Page 91 begins with the skin test and waits 72 hours. **With cough and signs: sputum and GeneXpert on the first day.** A negative skin test does not exclude TB.",
    "Page 87 says that, unlike usual TB, not everyone infected falls ill. That is so in **both**.",
    "Think of it when a TB culture shows resistance to pyrazinamide **only** (added)."],
  rel: [] },

{ id: "ant", pg: "96–105", pdf: 107, t: "Anthrax: four faces",
  one: ["Touched, cut or ate cattle that **died suddenly**. **Black scab, painless, wide swelling** = anthrax. Skin 95%, heals with tablets; other forms kill."],
  b: [
    ["tb", "Forms", ["", "Ill after", "Signs", "Death without → with treatment"], [
      ["**Skin**", "2–6 days (hours to 21)", "Itching spot → blister → black scab without pain; much swelling, glands; face, neck, arms", "To 20% → nearly none"],
      ["**Lung**", "1–7 days (to 2 months)", "4–5 days like flu, then suddenly no air, shock. **X-ray: wide middle**, fluid", "Nearly all → 45%"],
      ["**Bowel**", "1–7 days", "Fever, vomiting, belly, bloody diarrhoea, water in the belly", "Over half → 40%"],
      ["**Throat**", "The same", "Grey membrane, neck swells: airway!", ""],
      ["Injection", "1–4 days", "Drugs; deep infection, no scab", ""],
      ["**Brain**", "With every form", "Headache, fits, **blood in the CSF**", "Nearly all"]]],
    ["s", "Good to know", ["The scab goes on changing for days to weeks although the germ is dead: no longer treatment, **do not cut**", "No gas, no pus: otherwise think of gas gangrene, streptococci", "Spores live for years in soil, wool, hides; dry season", "Person to person: extremely rare"]],
    ["s", "Like", ["Throat: diphtheria, tonsil abscess. Bowel: dysentery, acute belly. Lung: pneumonia, tularaemia, Q fever. Skin: scrub typhus scab (added)"]],
    ["red", "All forms", ["Shock, lungs, kidney, bleeding, rhythm, meningitis"]]],
  flag: ["Page 96: “fatality 20-20%” for the skin form; page 99 says up to 20%.",
    "Lung form without treatment: 45–80% die on page 96, nearly all on page 101. The second is the usual figure."] },

{ id: "antlab", pg: "105–109", pdf: 116, t: "Anthrax: tests",
  one: ["**Swab before the antibiotic, but do not wait for the result.** N95, gown, gloves, glasses. Only RCDC grows it."],
  b: [
    ["tb", "Sample (2 swabs)", ["Stage", "How"], [["Blister", "Dry swab into the fluid of a closed one; send at room temperature"], ["**Scab**", "Moist swab 2–3 seconds **under the edge**, leave the scab"], ["Ulcer", "Moist swab from the ground"], ["Lung", "Blood culture 10 mL, sputum, fluid"], ["Bowel", "Blood, stool, vomit, belly fluid"], ["Brain", "CSF"]]],
    ["s", "Then", ["2–8 °C up to a week, else −20 °C; category A, triple packing", "Microscope: large Gram-positive rods like boxcars; culture is the standard; PCR", "Culture suspected: stop, to RCDC (level 3)"]]] },

{ id: "anttx", pg: "109–113", pdf: 120, t: "Anthrax: treatment",
  one: ["Only the skin, no sign of illness of the whole body: **doxycycline or ciprofloxacin by mouth 7–10 days**. Illness of the whole body, meningitis, other forms: **three medicines into the vein**, 2 weeks and more, and antitoxin."],
  b: [
    ["tb", "Skin only", ["Medicine", "Adult", "Child from 1 month"], [
      ["Doxycycline", "100 mg every 12 hours", "Under 45 kg: 2.2 mg/kg every 12 hours"],
      ["Ciprofloxacin", "500 mg every 12 hours", "15 mg/kg every 12 hours (most 500): first choice"],
      ["Levofloxacin", "750 mg once a day", "Under 50 kg: 8 mg/kg every 12 hours (most 250); from 50 kg as adults"],
      ["Only if tested sensitive: amoxicillin", "1 g every 8 hours", "25 mg/kg every 8 hours (most 1 g)"],
      ["Penicillin V", "500 mg every 6 hours", "12.5–18.7 mg/kg every 6 hours (most 500)"]]],
    ["tb", "**Severe: all three**", ["Medicine", "Adult", "Child from 1 month"], [
      ["Meropenem", "2 g every 8 hours", "40 mg/kg every 8 hours (most 2 g)"],
      ["Ciprofloxacin", "400 mg every 8 hours", "10 mg/kg every 8 hours (most 400)"],
      ["Doxycycline", "200 mg, then 100 mg every 12 hours", "2.2 mg/kg every 12 hours; from 45 kg as adults"]]],
    ["tb", "+ antitoxin once, if there is any", ["", "Adult", "Child"], [
      ["Raxibacumab", "40 mg/kg", "To 10 kg 80; to 40 kg 60; above 40 mg/kg"],
      ["Obiltoxaximab", "16 mg/kg", "To 15 kg 32; to 40 kg 24; above 16 mg/kg"],
      ["Immunoglobulin", "420 units (severe 840)", "Vials of 60: under 10 kg 1, 10–17 kg 2, 18–24 kg 3, 25–34 kg 4, 35–49 kg 5, 50–59 kg 6, from 60 kg 7"]]],
    ["s", "Penicillin", ["Up to 1 in 10 strains resist: only when the laboratory says sensitive"]],
    ["s", "Antitoxin", ["Can cause allergic shock: medicine before it. In the skin form only if antibiotics are impossible"]],
    ["s", "Afterwards", ["Breathed in spores: antibiotic to **60 days** after the contact", "After severe anthrax healthy people need no more; weak defence: 60 days from the start of the illness", "**Swelling of the neck: tube early** (added)"]]],
  flag: ["Amoxicillin for children: most 1 g a dose in the treatment table (page 110), most 500 mg in the table after contact (page 116). Ask the pharmacist."],
  cmp: [["Medicines and doses", "Tables taken over from CDC", "CDC 2023", "Same", "same", ["cdcanth"]]] },

{ id: "antpep", pg: "114–118", pdf: 125, t: "Anthrax: contacts, village",
  one: ["Ate or touched: **7 days antibiotic**. Breathed in: **60 days**. **Never open or eat an animal that died suddenly.**"],
  b: [
    ["dose", "After contact, by mouth", [
      ["Adult, also pregnant", [["", "Doxycycline 100 mg or ciprofloxacin 500 mg every 12 hours; or levofloxacin 500 mg once a day"]]],
      ["Child", [["", "Ciprofloxacin 15 mg/kg, or doxycycline 2.2 mg/kg every 12 hours"]]],
      ["Sensitive strain", [["", "Amoxicillin 1 g every 8 hours (child 25 mg/kg)"]]]]],
    ["tb", "How long", ["", "Days"], [["Skin or food, 18–65 years", "**7**"], ["Breathed in", "**60**"], ["Breathed in, vaccinated, healthy", "42 after the 1st or 14 after the last dose, the later"], ["Over 65 or weak defence", "60 (see the warning)"]]],
    ["s", "Vaccine", ["0, 2, 4 weeks (new one: 0 and 2) after breathing in, 18–65 years. **Not in Bhutan**"]],
    ["do", "Outbreak", ["Report to health and livestock the same day", "**Do not cut the animal open**: air makes spores", "Burn, or bury deep; clean the place, fence", "Vaccinate the herd: deaths stop after 8–14 days", "List all who touched or ate; medicine, look at the skin", "Shoes, gloves; no hides, wool, meat from there"]]],
  flag: ["Page 117: “cook meat thoroughly to kill anthrax spores”. **Cooking does not make it safe**; spores survive usual cooking. Do not eat it, do not sell it.",
    "Table 12 gives people over 65 or with weak defence 60 days also after skin or food contact. The 60 days are meant for spores in the lung; ask the infection specialist."],
  rel: [["anthrax", "Anthrax"]] },

{ id: "ste", pg: "122–129", pdf: 133, t: "E. coli with Shiga toxin and HUS",
  one: ["**Bloody diarrhoea, little fever, small child: no antibiotic, no loperamide.** Blood count and kidney for 2 weeks: pale, little urine = HUS."],
  b: [
    ["s", "How", ["Raw milk, raw minced meat, raw vegetables, water near cattle, farms, nappies", "Ill after 3–4 days (1–10); under 5 and over 65 years. In Bhutan 5–6% of the diarrhoea germs of children"]],
    ["s", "Signs", ["Belly cramps, bloody stool, vomiting, with or without fever", "Bowel: bleeding, hole, blockage"]],
    ["red", "HUS: day 3–10 after the start", ["**Platelets low + broken red cells + kidney failure**; more than 1 in 10 small children", "Without diarrhoea: atypical HUS, inborn; half need dialysis, 1 in 4 dies: send"]],
    ["do", "Do", ["Stool in the first week, 1 g; **write “EHEC?” on it** (added); culture and PCR at RCDC", "Blood count, creatinine, salts, film", "Water: see the table", "HUS: careful fluid by urine, dialysis, red cells; **platelets only when bleeding**"]],
    ["tb", "Water loss", ["", "Signs", "Do"], [
      ["None", "Well, urine normal", "Breast milk, drinks, no fizzy drink; at risk ORS 5 mL/kg extra"],
      ["Some", "Restless, sunken eyes, dry, fast pulse and breath, skin fold", "**ORS 50 mL/kg in 4 hours** + usual need; vomits: ondansetron, stomach tube"],
      ["Shock", "Sleepy, pale, cold, refill slow, weak pulse", "Salt water 20 mL/kg into vein or bone, again; after 40 mL/kg intensive care"]]],
    ["s", "Like", ["Salmonella, campylobacter, shigella, yersinia; viruses; amoebae, giardia"]],
    ["s", "Prevent", ["Wash hands, boil milk and water, cook minced meat through, separate boards; no bathing with diarrhoea"]]],
  flag: ["“IV fluids” stands under HUS without limit. **When no urine comes, much fluid drowns the lungs**: weigh, measure, give what is lost.",
    "No ibuprofen or other NSAID (kidney; added). Shigella also bleeds and **does** need an antibiotic: high fever, very sick child, see <a href=\"#/bt/imnci\">IMNCI</a>."],
  rel: [["ttp-hus", "TTP and HUS"]] },

{ id: "sal", pg: "132–139", pdf: 143, t: "Salmonella: recognise",
  one: ["Eggs, chicken, party food: 12–36 hours later diarrhoea, fever, cramps. Gone in 2–7 days. **Blood culture when sick, baby, old, HIV.**"],
  b: [
    ["tb", "Three forms", ["", "Signs"], [["Bowel, most", "6–48 hours after food; diarrhoea, blood in children; 38–39 °C"], ["Typhoid", "After 7–14 days; high steady fever, slow pulse, constipation, big spleen; bowel bleeding, hole"], ["Blood and organs", "Sepsis, bone, joint, heart valve, **aorta**, brain, abscess; stool can be negative"]]],
    ["s", "At risk", ["Under 5, over 65, thin, HIV, chronic illness, **acid blockers**, antibiotics; food handlers, farmers"]],
    ["s", "Again or for long", ["Relapse: weak defence, treated too short", "Carrier: over 1 year in the stool, under 1%, **gallstones**"]],
    ["tb", "Tests", ["", "How much"], [["Stool", "1–2 g, 1–3 times, 1–3 days"], ["Blood", "5–10 mL, 2–3 sets before antibiotics; finds 40–80%"], ["Food of an outbreak", "Sterile, cold"]]],
    ["s", "Fever goes on in spite of treatment", ["Search: echo, ultrasound, aorta, bones"]]] },

{ id: "saltx", pg: "139–144", pdf: 150, t: "Salmonella: treatment",
  one: ["**Healthy and only diarrhoea: drinks, no antibiotic.** Antibiotic when severe (over 9 stools, high fever, ward) or at risk."],
  b: [
    ["dose", "Bowel, severe or at risk: 5–7 days (weak defence 14 and more)", [
      ["Adults", [["Ciprofloxacin", "500 mg twice, or 400 mg IV twice"], ["Ceftriaxone", "1–2 g once a day"], ["Azithromycin", "1 g, then 500 mg once a day"], ["Amoxicillin", "1 g three times; ampicillin 1 g IV every 4–6 hours"]]],
      ["Children", [["Azithromycin", "10 mg/kg (most 500), then 5 mg/kg (most 250) 4 days"], ["Ceftriaxone", "50 mg/kg once a day (most 1 g)"]]]]],
    ["tb", "In the blood or organs", ["", "Adults", "Children"], [
      ["Ceftriaxone", "1–2 g once a day", "50–75 mg/kg a day (most 2 g)"],
      ["Ciprofloxacin", "400 mg IV or 500–750 mg by mouth, twice", "10 mg/kg IV every 8–12 hours (most 400); by mouth 10–20 mg/kg every 12 hours"],
      ["Else, if sensitive (blood only)", "Cotrimoxazole 960 mg twice; ampicillin 2 g every 4–6 hours; amoxicillin 500 mg three times", "Ampicillin 50 mg/kg every 6 hours (most 8 g a day); amoxicillin 40–50 mg/kg a day in 3 doses"]]],
    ["tb", "How long", ["", "Healthy", "Weak defence"], [["Blood only", "10–14 days", "4–6 weeks"], ["Bone, valve, vessel, brain", "4–6 weeks", "6–8 weeks"], ["Relapse", "4–6 weeks, expert", ""]]],
    ["s", "Then", ["Weak defence, artificial valve, vessel or joint: 10–14 days more"]],
    ["s", "Carriers", ["Usually nothing. Cooks in an outbreak, staff with weak patients: ciprofloxacin 500 mg twice 4 weeks; resistant: amoxicillin 75–100 mg/kg a day 6 weeks, or cotrimoxazole 3 months", "3 stools in one week, from 1 week after the end"]],
    ["s", "Kitchen", ["Soap is better than hand rub. Raw meat apart; eggs and chicken through; fridge up to 4 °C, freezer −18 °C; thaw in the fridge"]]],
  flag: ["**Meningitis** has the same ceftriaxone dose as the others, 1–2 g once. For the brain it is too little: 2 g **every 12 hours**, children 100 mg/kg a day.",
    "Cotrimoxazole “480 mg twice” (pages 139, 143) is half of the usual adult dose, 960 mg, as page 141 has it.",
    "Many salmonellas in South Asia resist ciprofloxacin: look at the result.",
    "Baby under 3 months with salmonella: blood culture and antibiotic, although not listed (added)."],
  rel: [["nontyphoidal-salmonella", "Salmonella"]] },

{ id: "ce", pg: "147–153", pdf: 158, t: "Hydatid cyst: recognise, stage",
  one: ["Dogs that eat raw offal. Liver 70–80%, lung next. **Ultrasound decides.** **Never puncture blindly**: allergic shock, new cysts."],
  b: [
    ["s", "How", ["Eggs from dog dirt on hands, vegetables, water. Not from person to person, **not from meat**", "Months to decades without signs; women, 30–59 years, farmers"]],
    ["tb", "Place", ["", "Signs"], [["Liver", "Pressure on the upper right, lump, vomiting, yellow"], ["Lung", "Cough, blood, salty water coughed up, child does not grow"], ["Burst", "Fever, pus, yellow, **allergic shock**"], ["Others", "Spleen, kidney, brain, bone, heart"]]],
    ["tb", "Stage in the ultrasound", ["", "Picture", "Alive?"], [["CE1", "Round, clear, **double wall**, “sand”", "Yes"], ["CE2", "Many rooms, honeycomb", "Yes"], ["CE3a", "Skin floats: water lily", "Changing"], ["CE3b", "Daughters in solid", "Yes, stubborn"], ["CE4", "Solid, no daughters", "No"], ["CE5", "Hard chalk wall", "No"], ["CL", "Cyst without sign", "?"]]],
    ["s", "Blood test", ["Only when the picture is unclear: finds 90% in the liver, **40% in the lung**", "Proof: hooks in the fluid, PCR. CT, MRI only for brain, bone, heart, complications", "Blood count with eosinophils, liver. Serum 1 mL to JDWNRH or RCDC"]],
    ["s", "Like", ["Simple cyst, abscess, tumour, TB, alveolar form"]]],
  flag: ["Lung: 10–20% on page 149, 15–30% on page 150."] },

{ id: "cetx", pg: "154–158", pdf: 165, t: "Hydatid cyst: treatment",
  one: ["Small: **albendazole**. Large and clear: puncture (PAIR) + albendazole. Many rooms and large: operate. Dead (CE4, CE5): **watch**. Lung: **operate, no albendazole before**."],
  b: [
    ["tb", "Liver, without complication", ["Stage, size", "Do", "Where"], [
      ["CE1, CE3a under 5 cm", "Albendazole", "Every hospital"],
      ["CE1, CE3a 5–10 cm", "PAIR (no way to the bile) or operation, + albendazole", "With operating theatre"],
      ["CE1, CE3a over 10 cm", "The same; **PAIR rather than** operation or catheter", "With operating theatre"],
      ["CE2, CE3b to 5 cm", "Albendazole", "Every hospital"],
      ["CE2, CE3b over 5 cm", "**Operation** + albendazole", "With operating theatre"],
      ["CE4, CE5", "Ultrasound", "Every hospital"],
      ["**Lung**", "Operation; albendazole after it only if spilled", "National hospital"],
      ["Complication", "Liver surgeon", "National hospital"]]],
    ["dose", "Albendazole", [["10–15 mg/kg a day, most 400 mg twice", [["", "**With a fatty meal, without a break**"], ["Alone", "At least 3–6 months; many or large cysts 6–12"], ["PAIR", "1 week before to 1 month after"], ["Operation", "1 week before to 1 month after; **spilled: 3 months**"]]]]],
    ["s", "Careful", ["Not: pregnancy (worst in the first 3 months), severe liver illness, lung cyst before the operation", "Liver every month (over 4 times: stop, later again), blood count every 2–4 weeks"]],
    ["s", "Praziquantel 25–40 mg/kg a day in 3 doses, 7–14 days", ["Only added when fluid spilled; never alone"]],
    ["s", "Control", ["Ultrasound after 3–6 months, then every year until 5 years after it is dead", "CE4, CE5: every 6 months, 10 years"]],
    ["s", "Alveolar form (not yet in Bhutan)", ["Grows like cancer: cut out, albendazole at least 2 years, often for life"]],
    ["s", "Prevent", ["**No raw offal for dogs**: boil, bury, burn. Worm the dogs, wash hands and vegetables, boil water, slaughterhouse; vaccine for sheep"]]],
  flag: ["Page 156 also names a drain (modified catheter) for CE2 and CE3b; the table on page 155 only medicine or operation. Decide with the surgeon.",
    "The table names lung cysts “under 5 cm”; for larger ones it is silent: also the chest surgeon.",
    "At PAIR and operation have **adrenaline** drawn up (added). The alcohol or salt solution must never reach the bile duct.",
    "Women: pregnancy test before, no pregnancy during and a month after albendazole (added)."],
  cmp: [["By stage and size", "Taken from WHO 2025", "WHO 2025: the same plan for liver cysts; also looks at albendazole alone for small lung cysts", "Same for the liver", "same", ["whoce25"]]],
  rel: [["hydatid", "Hydatid cyst"]] },

{ id: "ebo", pg: "163–170", pdf: 174, t: "Ebola: recognise",
  one: ["Fever **and Africa in the last 21 days**: **do not touch, 1 m, isolate, call.** Test for malaria too."],
  b: [
    ["s", "How", ["Blood, vomit, stool, sweat of the sick or **dead**; bats, monkeys, bush meat; semen of survivors for months", "Infectious only from the first sign. After 2–21 days, mostly 5–9"]],
    ["tb", "Course", ["Day", "Signs"], [["1–3", "Fever, weak, muscles; white cells and platelets low"], ["3–10", "**Vomiting, watery diarrhoea**, belly, hiccup, red eyes, rash; potassium low, creatinine high"], ["7–12", "Shock, no urine, fast breath; or better"], ["From 10", "Bowel bleeding, lung, fits, second infection"], ["To 12 months", "Joints, eyes, hearing, memory"]]],
    ["s", "Good to know", ["**Bleeding is often missing**: fever 87%, tired 76%, vomiting 68%, diarrhoea 66%", "Half die (25–90%). Pregnant: miscarriage; most babies die"]],
    ["tb", "Case", ["Case", "Needs"], [["Suspected", "Signs + contact, or sudden death without cause"], ["Probable", "Signs + sure link to a case"], ["Confirmed", "RT-PCR (or antibodies)"]]],
    ["s", "Test", ["4 mL EDTA in full protection; dead: mouth swab. Best day 3–10. **Negative before day 3: again after 48–72 hours**", "Category A, triple packing, 2–8 °C, RCDC"]],
    ["s", "Like", ["**Malaria**, typhoid, meningococci, leptospirosis, dengue, Lassa, Marburg, yellow fever, snakebite"]]],
  flag: ["Page 168: freeze at “20 °C or lower”: **−20 °C**.",
    "Antibodies come late and stay: one positive test does not prove fresh Ebola. PCR decides."] },

{ id: "ebotx", pg: "170–181", pdf: 181, t: "Ebola: care, protection",
  one: ["**Fluid and salts save most lives**, up to 10 L a day. Zaire type: antibodies. Everything at the bed: with a second person who watches."],
  b: [
    ["s", "Care", ["ORS, vein; potassium, magnesium, sugar; urine, pressure, weight", "Antibiotic if bacteria are likely, look again after 48 hours; malaria medicine (added)", "Food, oxygen, dialysis; comfort, family by phone", "**Only for Zaire**: Inmazeb or Ebanga, once"]],
    ["do", "Isolation", ["At the door: questions, no-touch thermometer, 1 m, screen", "Single room with own toilet (added); book: suction of air, 2.5 Pascal", "Outside: list of all contacts, 21 days", "Ring within 24 hours: clean health posts, homes, markets; soap, teach"]],
    ["s", "Clothes", ["Medical mask + shield or goggles (N95 when air is stirred), **2 pairs of gloves** (outer 28 cm), gown to the calf or coverall, apron, rubber boots", "Put on and take off in separate places, **under watch**"]],
    ["s", "Chlorine", ["0.5% for things, 0.05% for hands only if no rub or soap"]],
    ["s", "Vaccine", ["Ervebo, only Zaire: staff at risk"]]],
  cmp: [["Antibodies", "Both named", "WHO 2022: strongly for both in Zaire Ebola, also pregnant and newborn", "Must be ordered from abroad: plan before", "same", ["whoebola"]]],
  rel: [["ebola-vhf", "Ebola and other bleeding fevers"]] },

{ id: "burial", pg: "173–175", pdf: 184, t: "Ebola: safe and dignified burial",
  one: ["The dead are the most infectious. **No washing, no opening the bag**, but prayer, first soil and farewell are possible."],
  b: [
    ["do", "Steps", ["Team of at least 3 in full protection, a speaker, a sprayer, a lama or priest if wished", "**Speak with the family first**, without protection on, at a distance; agreement", "Two bags, first clear, then dark; spray each with 0.5%; name on it", "Clean the room; burn linen with permission", "Red Cross: own car, nobody of the family in the cabin; they may walk behind", "Ropes; prayers, first soil, sign on the grave; gifts sealed", "Hands of all, clothes off, car clean"]],
    ["s", "Bhutan", ["District health officer leads; stock ready; talk with the monasteries **before** there is a case"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/zoon.pdf", 11);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "zoon", title: "Diseases from animals: Bhutan 2025", pdf: PDF, topics,
subtitle: "Bird flu, leptospirosis, brucellosis, scrub typhus, TB from cattle, anthrax, E. coli and HUS, salmonella, hydatid cyst, Ebola",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["scrub-adult", "leptospirosis", "brucellosis", "anthrax", "hydatid", "avian-influenza", "ebola-vhf"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ten illnesses, one page. Doses are those of the guideline; “added” is not in it. <b>Two doses for children in the book are dangerous misprints</b>: penicillin in leptospirosis and gentamicin in brucellosis of the heart. Look at the warnings there. Own pages: <a href="#/bt/rabies">Rabies</a>, <a href="#/bt/dengue">Dengue</a>.</p>
<div class="glance">
<div><h4>Black scab, fever</h4><p>Scrub typhus: doxycycline.</p></div>
<div><h4>Black scab, big swelling, cattle</h4><p>Anthrax: swab, doxycycline.</p></div>
<div><h4>Calf pain, red eyes</h4><p>Leptospirosis: doxycycline.</p></div>
<div><h4>Weeks of sweat, back pain</h4><p>Brucellosis: two medicines, 6 weeks.</p></div>
<div><h4>Dead birds, pneumonia</h4><p>Oseltamivir, isolate.</p></div>
<div><h4>Bloody stool, child</h4><p>HUS? No loperamide.</p></div>
<div><h4>Liver cyst, dogs</h4><p>Ultrasound, no needle.</p></div>
<div><h4>Fever after Africa</h4><p>Malaria, Ebola: do not touch.</p></div>
</div>
${chart("Fever and animals", [d("Africa in 21 days, or birds in 10 days?"), b([["Yes", e("Isolate first, call RCDC, then examine")], ["No", d("Black scab?"), b([["Yes, flat, armpit or groin", s("Scrub typhus: doxycycline")], ["Yes, thick swelling, touched cattle", e("Anthrax: swab, antibiotic, report")], ["No", d("How long the fever?"), b([["Under 2 weeks", s("Malaria, dengue, scrub, leptospirosis, typhoid: test; ill: treat scrub and leptospirosis with doxycycline")], ["Over 2 weeks", s("Brucellosis, TB, endocarditis, HIV, kala-azar: cultures first")]])]])]])])}` },
top("intro"),
top("flu", chart("The way of the swab", [s("Nose and throat, RT-PCR"), a, b([["Influenza B", ok("Usual flu")], ["Influenza A", s("Type: H1, H3?"), b([["H1 or H3", ok("Usual flu")], ["Not H1, H3", s("H5 or H7? RCDC"), b([["Yes", e("Bird flu: report")], ["No", s("Unknown type: WHO laboratory")]])]])]])])),
top("flutx", "", base(["oseltamivir", "oseltamivir"])),
top("flupep", "", base(["oseltamivir", "oseltamivir"], ["zanamivir", "zanamivir"])),
top("lep"),
top("leptx", chart("Leptospirosis suspected", [s("Take blood, start the antibiotic"), a, d("Yellow, little urine, blood, breathless, low pressure?"), b([["No", ok("Doxycycline or azithromycin, back after 2 days")], ["Yes", e("Penicillin or ceftriaxone, send; breath over 30: intensive care")]]), a, d("Day of illness?"), b([["Up to 7", s("PCR; negative: again after 1 week")], ["Over 7", s("Quick test, ELISA, MAT")]])]), drugs(["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"], ["benzylpenicillin", "benzylpenicillin"], ["ceftriaxone", "ceftriaxone"])),
top("bru"),
top("brulab", chart("Reading the brucella tests", [b([["Culture +", e("Confirmed")], ["Only PCR +, or PCR and antibodies +", s("Signs and contact: confirmed")], ["Only antibodies +", s("All again after 14 days"), a, d("4 times higher or PCR +?"), b([["Yes", e("Confirmed")], ["No", s("Old contact?")]])], ["All −", ok("Unlikely; signs go on: again")]])])),
top("brutx", chart("Which plan?", [d("Back, brain, heart, long bone?"), b([["No", s("6 weeks: doxycycline + gentamicin 7–10 days")], ["Spine", s("12 weeks: doxycycline + rifampicin, gentamicin 7–14 days")], ["Brain", e("12 weeks: ceftriaxone 4–6 weeks + doxycycline + rifampicin")], ["Heart valve", e("12 weeks: doxycycline + rifampicin, gentamicin 4 weeks; surgeon")], ["Bone", s("4–6 months: doxycycline + cotrimoxazole + rifampicin, gentamicin 2 weeks")]]), a, s("Pregnant or under 8: no doxycycline, see the tables")]), drugs(["doxycycline", "doxycycline"], ["rifampicin", "rifampicin"], ["gentamicin", "gentamicin"], ["cotrimoxazole", "cotrimoxazole"], ["ceftriaxone", "ceftriaxone"], ["ciprofloxacin", "ciprofloxacin"], ["folic_acid", "folic acid"])),
top("brupep"),
top("scr"),
top("scrtx", chart("Fever for 5 days, or fever and scab", [s("Quick test, blood, liver, kidney; **begin**".replace(/\*\*(.+?)\*\*/, "<b>$1</b>")), a, d("Pregnant?"), b([["Yes", s("Azithromycin 7 days")], ["No", d("Breathless, confused, shock, kidney?"), b([["No", ok("Doxycycline 7 days")], ["Yes", e("Doxycycline + azithromycin IV, send")]])]])]), drugs(["doxycycline", "doxycycline"], ["azithromycin", "azithromycin"], ["rifampicin", "rifampicin"]) + base(["chloramphenicol", "chloramphenicol"])),
top("btb", "", drugs(["isoniazid", "isoniazid"], ["rifampicin", "rifampicin"], ["ethambutol", "ethambutol"], ["pyridoxine", "pyridoxine"])),
top("ant"),
top("antlab"),
top("anttx", chart("Skin anthrax", [s("Swab under the scab, then antibiotic"), a, d("Fever, shock, headache, confused, neck swelling shut?"), b([["No", ok("Doxycycline or ciprofloxacin 7–10 days")], ["Yes", e("Ward, 3 medicines IV, antitoxin if any; headache: CSF")]]), a, s("Report; who else touched or ate?")]), drugs(["doxycycline", "doxycycline"], ["ciprofloxacin", "ciprofloxacin"], ["levofloxacin", "levofloxacin"], ["amoxicillin", "amoxicillin"]) + base(["meropenem", "meropenem"], ["phenoxymethylpenicillin", "penicillin V"], ["raxibacumab", "raxibacumab"])),
top("antpep"),
top("ste", chart("Child with blood in the stool", [d("Very sick, high fever?"), b([["Yes", s("Shigella likely: antibiotic by IMNCI")], ["No, cramps, little fever", s("Stool for EHEC, no antibiotic, no loperamide"), a, s("Blood count, creatinine; again on day 3, 5, 7, 10"), a, d("Platelets fall or little urine?"), b([["Yes", e("HUS: hospital with dialysis")], ["No", ok("Drinks, home, come back if pale or no urine")]])]])]), drugs(["ors", "ORS"], ["zinc", "zinc"], ["ondansetron", "ondansetron"])),
top("sal"),
top("saltx", chart("Antibiotic for salmonella?", [d("Over 9 stools, high fever, ward, baby, old, weak defence, artificial valve?"), b([["No", ok("Only drinks")], ["Yes", s("Blood culture, antibiotic"), a, d("Blood positive?"), b([["No", s("5–7 days")], ["Yes", e("10–14 days; fever goes on: search bone, aorta, valve")]])]])]), drugs(["ciprofloxacin", "ciprofloxacin"], ["ceftriaxone", "ceftriaxone"], ["azithromycin", "azithromycin"], ["cotrimoxazole", "cotrimoxazole"], ["amoxicillin", "amoxicillin"], ["ampicillin", "ampicillin"])),
top("ce"),
top("cetx", chart("Liver cyst", [d("Stage?"), b([["CE4, CE5", ok("Watch")], ["CE1, CE3a", d("Under 5 cm?"), b([["Yes", s("Albendazole")], ["No", s("PAIR + albendazole; way to the bile: operation")]])], ["CE2, CE3b", d("Up to 5 cm?"), b([["Yes", s("Albendazole")], ["No", e("Operation + albendazole")]])], ["Burst, pus, yellow", e("Liver surgeon")]])]), drugs(["albendazole", "albendazole"], ["adrenaline_im", "adrenaline"]) + base(["praziquantel", "praziquantel"])),
top("ebo", chart("Fever, was in Africa", [d("Ebola country or contact in 21 days?"), b([["No", s("Malaria test, usual way")], ["Yes", e("Own room, door shut, 1 m, call district and RCDC"), a, s("Protected: malaria test and EDTA blood"), a, d("PCR"), b([["Positive", e("Treatment unit, contacts 21 days")], ["Negative, under 3 days ill", s("Again after 48–72 hours")], ["Negative, 3 days and more", ok("Other cause")]])]])])),
top("ebotx", "", drugs(["ors", "ORS"], ["ceftriaxone", "ceftriaxone"], ["artesunate", "artesunate"], ["paracetamol", "paracetamol"])),
top("burial"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The guideline is new and mostly follows WHO and CDC. Differences are few, but two of them are misprints that can harm.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Scrub typhus and anthrax both make a black scab. How do I tell?", "Scrub typhus: small, flat, hidden place, no swelling round it, fever and headache. Anthrax: open place, thick swelling, touched a dead animal, often little fever.")}
${qa("Student", "Yellow, but liver enzymes almost normal. What?", "Leptospirosis. In viral hepatitis the enzymes are in the thousands.")}
${qa("Student", "Why two medicines in brucellosis?", "The germ sits inside cells. One medicine alone: many relapses.")}
${qa("Student", "Why no pyrazinamide in cattle TB?", "The germ is resistant to it from birth. So 9 months are needed.")}
${qa("Student", "Why no antibiotic for the bloody E. coli?", "The dying germs may set toxin free: more HUS. Proof is not perfect, but the benefit is none.")}
${qa("Student", "Can I get hydatid cysts from meat?", "No. Meat infects the dog; the eggs in dog dirt infect people.")}
${qa("Student", "Suspected, probable, confirmed: what is the difference?", "Suspected: signs and contact fit. Probable: a quick or single antibody test is added. Confirmed: the germ itself (culture, PCR) or antibodies 4 times higher in the second sample.")}
${qa("Intern", "Fever 3 days, dengue test negative, scab in the groin. Wait for day 5?", "No. With a scab treat at once.")}
${qa("Intern", "Leptospirosis quick test on day 3 negative.", "Says little. Go on treating, PCR now, test again after a week.")}
${qa("Intern", "Boy, 6 years, 20 kg, severe leptospirosis. Penicillin?", "By MSF 50,000 units/kg = 1 million units every 6 hours, or ceftriaxone up to 100 mg/kg = 2 g once. The book’s number would give 5 million units each time.")}
${qa("Intern", "SAT 1:80 and typical brucellosis.", "Not enough, not excluded: culture, ask for higher dilutions, again after 2 weeks.")}
${qa("Intern", "Cook with salmonella in the stool after diarrhoea, now well.", "No antibiotic. Off the kitchen until well, hygiene; test only as the health officer asks.")}
${qa("Doctor", "Pregnant, 38 weeks, brucellosis.", "Rifampicin alone until birth, no cotrimoxazole; then doxycycline plan (breastfeeding: discuss), tell the delivery team: the placenta is infectious.")}
${qa("Doctor", "Scrub typhus and shock.", "Doxycycline 200 mg IV every 12 hours on day 1 and azithromycin 500 mg IV, little fluid, noradrenaline early: the vessels leak.")}
${qa("Doctor", "HUS, platelets 28, no bleeding, needs a dialysis catheter.", "Do not give platelets as a routine; most experienced hand, ultrasound; ready in case of bleeding.")}
${qa("Doctor", "Cyst of 7 cm, CE3b, wish for a needle.", "Not suitable for PAIR: daughters stay. Operation with albendazole 1 week before.")}
${qa("Doctor", "Salmonella in the blood of a man of 67, back pain, fever again.", "Infected aorta until excluded: CT angiography today.")}
${qa("Case", "Ten people of one village shared the meat of a cow that fell dead. One has a black sore on the arm.", O(["Swab under the scab, doxycycline 100 mg twice, 7–10 days", "Phone: health officer and livestock officer today", "The other nine: skin, throat, belly; doxycycline or ciprofloxacin 7 days, children ciprofloxacin", "Rest of the meat and hide: burn, do not sell", "Vaccinate the herd", "Fever, belly pain, swollen neck: come at once"]))}
${qa("Case", "Farmer, 44, Samtse, August: fever 6 days, yellow, little urine, breath 34, blood in the sputum.", O(["Lung bleeding by leptospirosis; scrub typhus, malaria, dengue also possible", "Oxygen, malaria test, blood culture, PCR, group and save", "Ceftriaxone 2 g and doxycycline 100 mg: covers scrub typhus too", "Little fluid, dialysis early", "Intensive care now; ventilate gently"]))}
${qa("Case", "Woman, 39, sells milk; fever and sweat for 2 months, back pain, now weak legs.", O(["Brucellosis of the spine with pressure on the cord; TB is the other one", "MRI today, surgeon", "Cultures, SAT, sputum GeneXpert **before** rifampicin".replace(/\*\*(.+?)\*\*/, "<b>$1</b>"), "Doxycycline + rifampicin 12 weeks, gentamicin 7–14 days by kidney function", "Tell the laboratory; test family and cows; boil the milk"]))}
${qa("Case", "Soldier, 9 days back from Congo, 39 °C, vomits in the waiting room.", O(["Nobody touches; mask and bag for him, own room by the shortest way", "Others out, area shut, list of names", "Call district and RCDC", "Two protected people: malaria test, blood, ORS or vein", "Malaria treatment if positive, Ebola stays open", "PCR negative on day 1: again after 48–72 hours"]))}
${qa("Case", "Poultry worker, 27, 200 hens dead last week, fever, cough, saturation 90%, quick flu test negative.", O(["Suspected bird flu: isolate, N95", "Oseltamivir 75 mg twice now; antibiotic for pneumonia too", "Swabs and sputum for H5, NEWARS", "Family and other workers: oseltamivir twice a day, watch for fever", "Livestock office"]))}` },
refs("zoon", ["whoflu24", "cdcflupep", "msflepto", "msdlepto", "whobru06", "intrest", "msdscrub", "cdcanth", "whoce25", "whoebola"])
]});
})();
