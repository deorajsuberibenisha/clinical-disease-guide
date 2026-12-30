/* Bhutan guidelines: National Essential Medicines Formulary, 9th edition, 2022, 214 pages. The medicines themselves are in js/formulary.js (Drug library); here the general advice, the appendices and a check of a patient's medicines. Printed page + 7 = PDF page. Our own summary. */
(function () {
/* Appendix 1: medicine | goes badly with | severity (H severe or major, M moderate) | what happens | what to do. A class name stands for all its members, see CLS. */
const INT = `ACE inhibitors, ARBs|Diuretics|M|Pressure falls too much|Watch the pressure; not when the patient is dry
ACE inhibitors, ARBs|Potassium-sparing diuretics, potassium chloride|H|High potassium|Measure potassium; avoid with weak kidneys
ACE inhibitors|ARBs|H|High potassium|Avoid with weak kidneys, measure potassium
ACE inhibitors, ARBs|NSAIDs|M|Pressure goes up again, water stays|Avoid; paracetamol
Amiodarone|Digoxin|H|Digoxin poisoning|Avoid, or halve digoxin and measure
Atorvastatin|Verapamil, clarithromycin, itraconazole, fluconazole, cyclosporine|H|Muscle breakdown|Another antibiotic or antifungal, or rosuvastatin
Beta-blockers|Verapamil, diltiazem|H|Very slow pulse, heart block|Avoid; ECG, pulse, pressure
Beta-blockers|Insulin, glipizide|H|Low sugar without tremor or palpitations: the patient does not feel it|Measure sugar more often
Beta-blockers|Bronchodilators|M|Airways close|Avoid in asthma; heart-selective one in COPD
Carbamazepine|Rifampicin|M|Too little carbamazepine|Avoid, measure the level
Carbamazepine|Haloperidol, risperidone, fluoxetine|M|Too much carbamazepine|Avoid
Carbamazepine|Clarithromycin, fluconazole, isoniazid, metronidazole|H|Carbamazepine poisoning|Avoid; azithromycin does not do it
Carbamazepine, phenytoin|Oral contraceptives|H|Pregnancy in spite of the pill|Another method, or another epilepsy medicine
Carbamazepine, phenytoin|Corticosteroids|M|Steroid too weak|Watch the effect
Carbamazepine, phenytoin|Amiodarone, atorvastatin, digoxin, metoprolol, nifedipine, nimodipine, verapamil|M|The other medicine gets weaker|Watch the effect
Carbamazepine, phenytoin|Doxycycline, itraconazole, metronidazole, albendazole|M|The other medicine gets weaker|Watch the effect
Carbamazepine, phenytoin|Benzodiazepines, lamotrigine, valproic acid|H|Seizures come back|Measure the levels
Carbamazepine, lamotrigine, phenytoin, valproic acid|Sertraline|M|Too much epilepsy medicine|Avoid
Clarithromycin, azithromycin|Atorvastatin|H|Muscle breakdown|Rosuvastatin
Clarithromycin, azithromycin|Warfarin|H|INR up, bleeding|INR more often
Clarithromycin, azithromycin|Apixaban|H|Bleeding|Watch closely
Clarithromycin, erythromycin|Phenytoin|H|Phenytoin poisoning|Azithromycin
Macrolides, quinolones, azoles|QT medicines|H|Torsades, sudden death|Avoid; ECG
Clonidine|Benzodiazepines, haloperidol, chlorpromazine, chlorphenamine, promethazine, amitriptyline|H|Very sleepy|Avoid; no driving, falls
Clopidogrel|Proton pump inhibitors|M|Clopidogrel weaker|Is the acid tablet needed? Famotidine
Digoxin|Clarithromycin, cyclosporine, itraconazole|H|Digoxin poisoning|Avoid, or halve digoxin and measure
Diuretics|Digoxin|H|Low potassium makes digoxin poisonous|Measure potassium
Diuretics|NSAIDs|M|Pressure goes up, water stays|Paracetamol
Diuretics|Corticosteroids|M|Low potassium, water stays|Measure potassium
Furosemide|Aminoglycosides|M|Deafness|Avoid; ask about hearing
Vildagliptin|Ciprofloxacin, clarithromycin, chloroquine, hydroxychloroquine, diltiazem, ritonavir|M|Low sugar|Lower dose, measure sugar
Vildagliptin|Rifampicin|M|High sugar|Measure sugar
Isoniazid|Phenytoin, carbamazepine|H|Poisoning with the epilepsy medicine|Lower dose, measure
Itraconazole, fluconazole|Warfarin|H|INR up, bleeding|INR; less warfarin: fluconazole −20%, itraconazole −25%
Itraconazole, fluconazole|Apixaban|H|Bleeding|Not advised
Lamotrigine|Oral contraceptives|H|Seizures, and the pill may fail|Another method
Lamotrigine|Rifampicin|M|**Lamotrigine too weak** (the book prints the opposite)|More lamotrigine; ask the specialist
Linezolid|Rifampicin|M|Linezolid too weak|Another antibiotic
Meropenem|Valproic acid|H|Seizures come back|**Never together**
Metformin|Iohexol|H|Kidney damage|Book: stop 48 hours before and after contrast
Methotrexate|Leflunomide|H|Bone marrow, liver|Blood count, liver
Methotrexate|Co-trimoxazole|H|**Bone marrow stops**|Do not combine; blood count
Methotrexate|Live vaccines|H|Infection|No live vaccine
Methotrexate|Doxycycline, NSAIDs, penicillins, thiazides, levetiracetam, phenytoin|H|Methotrexate poisoning: sores, blood, kidney|Blood count, kidney; avoid with high doses
Phenytoin|Warfarin|M|INR up or down|Avoid; levetiracetam
Phenytoin|Rifampicin|M|Too little phenytoin|Measure
Phenytoin|Fluconazole, fluoxetine, isoniazid|H|Phenytoin poisoning|Avoid, measure
Phenytoin|Allopurinol, amiodarone, diltiazem, omeprazole|M|Phenytoin poisoning|Avoid, measure
Pyrazinamide|Zidovudine|H|Pyrazinamide too weak|Tenofovir instead of zidovudine
Pyrazinamide|Cyclosporine|H|Cyclosporine too weak|Measure
Quinolones|Calcium, iron, antacids|M|Antibiotic is not taken up|2 to 4 hours apart
Quinolones|Amiodarone|H|Dangerous rhythm|Avoid
Rifampicin|Calcium channel blockers|M|Pressure goes up|Another pressure medicine
Rifampicin|Beta-blockers|H|Beta-blocker too weak|Atenolol
Rifampicin|Glipizide|M|High sugar|Measure sugar, insulin
Rifampicin|Valproic acid, benzodiazepines|H|Seizures come back|Measure
Rifampicin|Digoxin|H|Digoxin too weak|Measure
Rifampicin|Oral contraceptives|M|Pregnancy in spite of the pill|Injection or coil, and condom
Rifampicin|Corticosteroids|H|Steroid too weak|Higher dose (specialist)
Rifampicin|Cyclosporine|H|Transplant may be lost|Specialist, levels
Rifampicin|Itraconazole, fluconazole, macrolides|H|Antifungal or antibiotic too weak|Another one, or a higher dose
Sildenafil|Nitrates|H|**Pressure falls to nothing**|**Never together**
Sildenafil|Amiodarone, itraconazole|M|Too much sildenafil|Avoid
Glipizide|Fluconazole, famotidine, co-trimoxazole, clarithromycin, verapamil|M|Low sugar|Less glipizide, measure sugar
Glipizide|Phenytoin, carbamazepine|M|High sugar|Measure sugar
Pioglitazone|NSAIDs, calcium channel blockers|H|Water stays, heart failure|Avoid
Co-trimoxazole|Warfarin|H|INR up, bleeding|Another antibiotic; warfarin −25%, INR
Co-trimoxazole|Amiodarone|H|Dangerous rhythm|Avoid
Valproic acid|Amitriptyline|M|Too much amitriptyline|Avoid
Valproic acid|Lamotrigine|M|Lamotrigine poisoning, rash|Half the lamotrigine, very slow steps
Valproic acid|Carbamazepine|M|Carbamazepine poisoning|Measure
Verapamil, diltiazem|Digoxin|H|Digoxin poisoning|Avoid, or halve digoxin
Warfarin|Metronidazole|H|INR up, bleeding|Warfarin −30%, INR
Warfarin|Amiodarone|H|INR up, bleeding|Warfarin −25%, INR
Warfarin|NSAIDs|H|Bleeding|Paracetamol
Warfarin|Clopidogrel|H|Bleeding|Only with a clear reason
Warfarin|Ciprofloxacin, levofloxacin|H|INR up, bleeding|Warfarin −15%, INR
Warfarin|Clarithromycin|H|INR up, bleeding|Warfarin −15%, INR
Warfarin|Levothyroxine, leflunomide, methotrexate, methyl salicylate|H|INR up, bleeding|INR when starting and stopping
Warfarin|Ranitidine, lansoprazole, lactulose|M|INR up|INR when starting and stopping
Warfarin|Rosuvastatin|H|INR up, bleeding|Warfarin −20%, or atorvastatin
Warfarin|Tramadol|M|INR up|Warfarin −20%, INR
Warfarin|Fenofibrate|H|INR up, bleeding|Warfarin −15%, INR
Warfarin|Isoniazid|M|INR up|Warfarin −15%, INR
Warfarin|Azathioprine|H|INR down, clots|Two to three times the warfarin may be needed
Warfarin|Carbamazepine|M|INR down, clots|Warfarin +50%, INR
Warfarin|Propylthiouracil, carbimazole|M|INR down, clots|INR
Warfarin|Rifampicin|M|INR down, clots|Warfarin +25 to 50%; less again when rifampicin stops
Warfarin|Sulfasalazine|M|INR down, clots|INR`.split("\n").map(l => { const [a, b, v, x, d] = l.split("|"); return { a, b, v, x, d }; });

/* class names used above, with the medicines supplied in Bhutan and other common ones */
const CLS = {
  "ACE inhibitors": "enalapril, lisinopril, ramipril, captopril", "ARBs": "losartan, telmisartan, valsartan",
  "Diuretics": "furosemide, hydrochlorothiazide, spironolactone, mannitol, torsemide, chlorthalidone, indapamide", "Thiazides": "hydrochlorothiazide, chlorthalidone, indapamide",
  "Potassium-sparing diuretics": "spironolactone, amiloride, triamterene, eplerenone",
  "NSAIDs": "ibuprofen, diclofenac, piroxicam, mefenamic acid, indomethacin, ketorolac, naproxen, aspirin",
  "Beta-blockers": "atenolol, metoprolol, propranolol, carvedilol, bisoprolol, labetalol, timolol", "Bronchodilators": "salbutamol, ipratropium, salmeterol, formoterol, aminophylline, theophylline, levosalbutamol",
  "Oral contraceptives": "contraceptives oral, ethinylestradiol, levonorgestrel, combined oral contraceptive",
  "Corticosteroids": "prednisolone, dexamethasone, hydrocortisone, methylprednisolone, triamcinolone, betamethasone",
  "Benzodiazepines": "diazepam, lorazepam, midazolam, clonazepam, clobazam, nitrazepam", "Macrolides": "azithromycin, clarithromycin, erythromycin",
  "Quinolones": "ciprofloxacin, levofloxacin, moxifloxacin, ofloxacin, norfloxacin", "Azoles": "fluconazole, itraconazole, voriconazole, ketoconazole",
  "QT medicines": "haloperidol, chlorpromazine, amiodarone, azithromycin, clarithromycin, erythromycin, ciprofloxacin, levofloxacin, moxifloxacin, fluconazole, ondansetron, chloroquine, hydroxychloroquine, quinine, artemether, methadone, citalopram, escitalopram, bedaquiline, clofazimine",
  "Proton pump inhibitors": "omeprazole, pantoprazole, esomeprazole, lansoprazole, rabeprazole", "Aminoglycosides": "gentamicin, amikacin, streptomycin, tobramycin",
  "Penicillins": "amoxicillin, ampicillin, benzylpenicillin, phenoxymethylpenicillin, cloxacillin, piperacillin, co-amoxiclav",
  "Calcium channel blockers": "amlodipine, nifedipine, nimodipine, verapamil, diltiazem", "Nitrates": "glyceryl trinitrate, isosorbide, nitroglycerin",
  "Live vaccines": "BCG, measles, MMR, rotavirus, oral polio, yellow fever, varicella", "Calcium": "calcium carbonate, calcium", "Iron": "ferrous, iron", "Antacids": "aluminium hydroxide, magnesium hydroxide, antacid"
};
/* appendix 8 (kidney) and 9 (liver): name | advice */
const KID = `Acetazolamide|Avoid from mild disease on: acid blood
Aspirin|Severe: avoid
Acyclovir|Mild: less by vein. Moderate to severe: less
Allopurinol|100 to 200 mg a day; severe: 100 mg a day or every other day
Aluminium hydroxide|Severe: aluminium stays in the body
Amikacin|Mild: less, by level
Amoxicillin|Severe: less, more rashes
Ampicillin|Severe: less, more rashes
Artemether|Severe: ECG and potassium
Atenolol|Moderate: start small. Severe: may harm the kidney further
Baclofen|Mild to moderate: less. Severe: avoid
Benzathine benzylpenicillin|Severe: high dose gives fits
Benzylpenicillin|Severe: most 6 g a day; high dose gives fits
Chloramphenicol|Severe: only if nothing else
Chloroquine|Less in rheumatic disease and for malaria prevention
Chlorpromazine|Severe: start small
Ciprofloxacin|Moderate: half the dose
Cloxacillin|Severe: less
Codeine|Moderate to severe: less or avoid
Colchicine|Moderate: less. Severe: avoid
Diazepam|Severe: start small
Digoxin|Mild: less; low potassium makes it worse
Doxycycline|Mild: with care, no large dose
Enalapril|Start with 2.5 mg once a day, watch
Ethambutol|Mild: less; clearance under 30: level, eyes
Ergotamine|Moderate: avoid, narrows the kidney vessels
Fluphenazine|Severe: begin small, sleepier
Furosemide|Moderate: often a high dose is needed; fast injection makes deaf
Gentamicin|Mild: less, by level
Glipizide|Mild to moderate: low sugar
Haloperidol|Severe: start small
Heparin|Severe: more bleeding
Hydralazine|Clearance under 30: less
Hydrochlorothiazide|Moderate: avoid, does not work
Ibuprofen|Mild: smallest dose, watch creatinine; can stop the kidney
Iohexol|Moderate to severe: harms the kidney; give fluid
Isoniazid|Severe: most 200 mg a day
Lamivudine|Mild: less
Levetiracetam|Clearance 50–80: most 2 g; 30–50: 1.5 g; under 30: 1 g a day
Lopinavir|With ritonavir. Severe: no oral solution (propylene glycol)
Magnesium sulfate|Moderate: avoid or less
Mannitol|Avoid, unless a test dose brings urine
Metformin|The book says avoid from **mild** disease; see the comparison below
Methotrexate|Mild: less. Moderate: avoid
Methyldopa|Moderate: start small
Metoclopramide|Severe: avoid or small dose
Morphine|Moderate to severe: less or avoid
Neostigmine|Moderate: perhaps less
Nitrofurantoin|Mild: avoid: does not reach the urine, nerve damage
Phenobarbital|Severe: no large dose
Potassium chloride|Moderate: avoid as routine
Povidone-iodine|Severe: not regularly on sore or broken mucosa (mouth, vagina); care on large open wounds
Proguanil|Mild: 100 mg once a day. Moderate: 50 mg every 2nd day. Severe: 50 mg once a week
Propranolol|Severe: start small
Quinine|Less in the later drip doses
Ranitidine|Severe: half
Valproic acid|Mild to moderate: less
Spironolactone|Mild: high potassium
Streptomycin|Mild: less, by level
Co-trimoxazole|Clearance 15–30: half. Under 15: avoid
Tranexamic acid|Mild: less
Vancomycin|Mild: less, by level
Vecuronium|Severe: less, lasts longer
Warfarin|Severe: avoid
Zidovudine|Severe: 300 to 400 mg a day by mouth`;
const LIV = `Aspirin|Avoid: bleeding
Allopurinol|Less
Aluminium hydroxide|Constipation can bring coma
Amitriptyline|Sleepier; severe: avoid
Artemether|Severe: ECG, potassium
Bupivacaine|Severe: avoid or less
Carbamazepine|Severe: broken down slowly
Ceftriaxone|Less when liver **and** kidney are both severely ill
Chloramphenicol|Avoid if possible
Chlorphenamine|Severe: avoid
Chlorpromazine|Can bring coma; harms the liver
Ciclosporin|The dose may need a change
Ciprofloxacin|Can harm the liver
Cloxacillin|Jaundice can come weeks later
Codeine|Avoid or less: coma
Contraceptives oral|Avoid in active disease
Diazepam|Can bring coma
Doxycycline|Avoid or with care
Efavirenz|Severe: avoid
Enalapril|Watch closely
Ergotamine|Severe: avoid
Erythromycin|Can harm the liver
Fluphenazine|Can bring coma; harms the liver
Furosemide|Low potassium can bring coma: add spironolactone
Glipizide|Avoid
Griseofulvin|Severe: avoid
Haloperidol|Can bring coma
Halothane|Never again after fever or jaundice from it
Heparin|Severe: less
Hydralazine|Less
Hydrochlorothiazide|Severe: avoid
Ibuprofen|Severe: avoid: bleeding, water
Isoniazid|Liver tests, often in the first 2 months
Levonorgestrel|Avoid in active disease
Lignocaine|Severe: avoid or less
Lopinavir|With ritonavir: no oral solution; capsules with care. Severe: avoid
Magnesium sulfate|Avoid in coma when the kidney may fail
Medroxyprogesterone|Avoid in active disease
Metformin|Stop when oxygen may be short
Methotrexate|Avoid, unless for cancer
Methyldopa|Avoid in active disease
Metoclopramide|Less
Metronidazole|Severe: one third of the daily dose, once a day
Morphine|Avoid or less: coma
Nifedipine|Less
Nitrofurantoin|Jaundice, long hepatitis
Paracetamol|No large dose
Phenobarbital|Can bring coma
Phenytoin|Less
Prednisolone|More side effects
Promethazine|Severe: avoid
Propranolol|Less by mouth
Pyrazinamide|Avoid
Ranitidine|Less; confusion
Rifampicin|Avoid, or most 8 mg/kg a day`;
const lines = s => s.split("\n").map(l => l.split("|"));
const K = lines(KID), V = lines(LIV);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bold = s => s.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

const topics = [
{ id: "steps", pg: "1–2", pdf: 8, t: "Prescribe in eight steps",
  one: ["A medicine only when it is needed. **Name the problem and the aim before the drug.**"],
  b: [
    ["do", "Steps", ["What is the problem?", "What do I want to reach, and by when?", "What helps **without** a medicine?", "Which group, and which one of it: does it work, is it safe, does it suit, what does the whole course cost?", "Does it suit **this** person: age, kidney, liver, pregnancy, allergy, other medicines?", "Write it clearly", "Explain: why, how, how long, warning signs", "Look again: stop, go on, or change"]],
    ["s", "Why the same dose does not fit all", ["Weight and age, kidney and liver", "Food, alcohol, other medicines", "Genes: slow and fast breakdown", "Little protein in the blood: more free medicine"]],
    ["s", "Will it be taken?", ["Few medicines, few times a day", "Ask about the bad effects feared, and what the last ones did", "Let the patient say it back; bring all boxes to each visit, count tablets", "Bring in the family"]]] },
{ id: "write", pg: "6–7", pdf: 13, t: "Writing the prescription",
  one: ["Clear for a person who has never seen the patient."],
  b: [
    ["s", "Always", ["Date; full name, address, age, sex; weight for a child", "**Generic name**, strength, form, route, dose, how often, how many days", "Your name, signature, **registration number**, stamp"]],
    ["red", "Dangerous writing", ["“µg”, “mcg”: write **microgram**", "“U” or “IU”: write **units**", "“.5 mg”: write **0.5 mg**. “5.0 mg”: write 5 mg"]],
    ["s", "Controlled medicines", ["Amount in figures **and** in words, all details, no gaps"]],
    ["tb", "Percent", ["", "Means"], [["1% solution", "1 g in 100 mL = **10 mg in 1 mL**"], ["1% ointment", "1 g in 100 g"], ["1 mg", "1,000 micrograms"]]]] },
{ id: "special", pg: "4–5", pdf: 11, t: "Who gets side effects first",
  one: ["Very young, very old, weak kidney or liver, and **everybody with many medicines**."],
  b: [
    ["tb", "Look twice", ["Who", "Medicine"], [["Old", "Sleeping tablets, diuretics, NSAIDs, pressure and mind medicines, digoxin"], ["Newborn", "Morphine, chloramphenicol (grey baby)"], ["Child", "Valproate, medicines for the rhythm, **aspirin** (Reye)"]]],
    ["s", "Two kinds of side effects", ["A: too much of the known effect, e.g. low sugar on insulin: less helps", "B: surprise, e.g. anaphylaxis to penicillin: **stop, never again**"]],
    ["do", "Report it", ["Every serious or strange reaction, also when not sure", "Form of the Drug Regulatory Authority", "Write the allergy on the card and the notes"]]] },
{ id: "drip", pg: "5–6", pdf: 12, t: "Putting a medicine into a drip",
  one: ["Only when a slow, steady level is needed. **One medicine in one bag. Turn it over several times.**"],
  b: [
    ["red", "Never", ["Into blood, amino acids, fat, mannitol or bicarbonate", "**Potassium without mixing**: it sinks and runs in all at once. The heart stops", "A bag that is cloudy, coloured or has crystals", "Longer than 24 hours"]],
    ["s", "How", ["Label: patient, medicine, amount, time, name", "Nitroprusside: away from light", "Heparin: pump, 24 to 48 mL salt water", "Penicillins, cephalosporins, gentamicin: short drips, not all day"]]],
  flag: ["The check for each pair of medicine and fluid depends on the maker: read the leaflet in the box."] },
{ id: "opioid", pg: "184", pdf: 191, t: "Changing from one strong painkiller to another",
  one: ["Compared with **10 mg of morphine into the muscle or under the skin**. Start lower than the table says."],
  b: [
    ["tb", "Same strength", ["Medicine", "Muscle", "Mouth", "Lasts"], [["Morphine", "10 mg", "**30 mg**", "2–3 h; slow tablets 12–24"], ["Codeine", "130 mg", "200 mg (never more than 60 mg at once)", "3–4 h"], ["Tramadol", "40–50 mg", "100 mg", "3–6 h"], ["Pethidine", "75–100 mg", "—", "2–3 h"]]],
    ["s", "Remember", ["The body is not used to the new one: begin lower, extra doses for sudden pain", "**All need less with weak kidneys**", "Pethidine: not in kidney failure (fits); better not at all"]]] },
{ id: "preg", pg: "191–200", pdf: 198, t: "Pregnancy letters A to X",
  one: ["The formulary gives a letter to each medicine. You see it in the check above and on each medicine page."],
  b: [["tb", "Letters", ["", "Means"], [["A", "Studies in women show no harm"], ["B", "No harm in animals, no good studies in women"], ["C", "Harm in animals or unknown: only when needed"], ["D", "**Harm is known**; sometimes still needed"], ["X", "**Never**"]]],
    ["s", "Use them with care", ["The letter does not tell the week, the dose or the risk of **not** treating", "Look into the disease chapter too"]]] },
{ id: "mix", pg: "185–191", pdf: 192, t: "Made in the pharmacy: ointments and syrups",
  one: ["Clean hands, exact scale, **boiled and filtered water** for anything swallowed. Label with name, strength, dose, expiry, “shake”."],
  b: [
    ["tb", "For the skin", ["", "Take", "Keeps"], [["Magnesium sulfate paste (boil)", "75 g + white soft paraffin 25 g", "6 months"], ["Salicylic acid 40% (wart)", "40 g + paraffin 60 g", "6 months"], ["Salicylic acid 2% (scales)", "2 g + paraffin 98 g", "6 months"], ["Sulfur 10% (scabies)", "10 g + paraffin 90 g", "6 months"], ["Whitfield (ringworm)", "Benzoic acid 12 g + salicylic acid 6 g + paraffin 182 g", "6 months"], ["Zinc oxide 15%", "15 g + paraffin 85 g", "6 months"], ["Calamine lotion", "Calamine 80 g + zinc oxide 80 g + water to 1 litre", "14 days"], ["Chlorine 0.1%", "3.3 g of 30% powder in 1 litre", "Fresh"], ["Calamine ointment", "Calamine 4 g + zinc oxide 3 g + paraffin 93 g", "6 months"], ["Coal tar + salicylic acid", "Coal tar **solution** 6 mL (7 g) + salicylic acid 2 g + paraffin 91 g", "6 months"], ["Boric acid 1% + zinc", "Boric acid 2.4 g + zinc oxide 34 g + paraffin 206 g. **Not for babies**, nappy rash or large raw skin", "6 months"], ["Gentamicin 0.3% ointment", "300 mg (7.5 mL) + paraffin 100 g", "14 days"], ["Tincture of iodine", "Iodine 20 g + potassium iodide 24 g + spirit 500 mL + water to 1 litre", "6 months"], ["Potassium permanganate 1:1000", "1 g + water to 1 litre. **Strong:** thin it 1 + 9 with water before a wet dressing, see below", "10 days"], ["Podophyllin 15% (genital warts)", "15 g + compound benzoin tincture to 100 mL. **Staff only**, see the warning below", "6 months"]]],
    ["tb", "For mouth and ear", ["", "Take", "Keeps"], [["Boroglycerine 10% (mouth)", "Boric acid 10 g + glycerine 100 mL. **Not for babies**: boric acid can poison", "6 months"], ["Nystatin paste (thrush)", "4 tablets + glycerine 10 mL, rinse with 10 mL more; 1 mL 4 times a day", "6 months"], ["Permanganate mouthwash", "The 1:1000 solution, thinned 1 in 4. Do not swallow", "10 days"], ["Sodium bicarbonate 5% (ear wax)", "5 g + glycerine 30 mL + water to 100 mL; 3 nights", "1 month"], ["Salicylic acid 2% (ear)", "0.2 g + spirit 5 mL + water to 10 mL", "10 days"]]],
    ["tb", "To swallow (vehicle: methyl hydroxybenzoate 0.2%)", ["Syrup", "Take", "Gives"], [["Furosemide", "20 tablets of 40 mg to 80 mL", "**10 mg/mL**"], ["Digoxin", "5 tablets of 0.25 mg to 25 mL", "**0.05 mg/mL**"], ["Isoniazid", "4 tablets of 300 mg to 40 mL", "30 mg/mL"], ["Metoclopramide", "10 tablets of 10 mg to 100 mL", "1 mg/mL"], ["Phenobarbital", "5 tablets of 30 mg to 30 mL", "5 mg/mL"], ["Pyridoxine", "1 tablet of 25 mg to 100 mL", "0.25 mg/mL"], ["Potassium chloride", "20 tablets of 600 mg to 100 mL", "8 mEq in 5 mL"]]],
    ["s", "Keep", ["Syrups 14 days"]]],
  flag: ["Erythromycin syrup: 18 tablets of 250 mg to 90 mL gives **50 mg/mL, so 125 mg is in 2.5 mL**, as printed. Do not take a 5 mL spoon by habit.",
    "**Podophyllin can poison through the skin.** The book only says: wart only, Vaseline around it, not in the eyes. Added by us: put on by staff, at most 0.5 mL and 10 cm², not on open or bleeding skin, **wash off after 1–4 hours**, never in pregnancy.",
    "**Boric acid** can poison a baby through sore skin or the mouth. This warning is ours; the book has none.",
    "**Potassium permanganate 1:1000 is strong:** it can burn and stains. For soaks most skin clinics use **1:10,000** (light pink): 1 part of this solution + 9 parts water.",
    "Methyl salicylate ointment is printed with paraffin “100 **mg**”. It must be 100 **g**."] },
{ id: "old", pg: "169–183", pdf: 176, t: "What is out of date or misprinted",
  one: ["The book is from 2022. **Use the newer Bhutan guideline where there is one.**"],
  b: [
    ["tb", "Use instead", ["In the book", "Now"], [["Malaria tables (appendix 2)", "<a href=\"#/bt/malaria\">Malaria guideline 2024</a>"], ["Vaccines (appendix 3)", "<a href=\"#/bt/epi\">Vaccination manual</a>"], ["Snakebite (appendix 4, from WHO 2005)", "<a href=\"#/bt/snake\">Snakebite guideline 2024</a>"], ["Which medicine is supplied where", "<a href=\"#/bt/neml\">Essential medicines list 2025</a>"], ["Making a poisoned person vomit", "<a href=\"#/bt/stg1/poison\">Poisoning in the STG 2024</a>"]]]],
  flag: ["In the interaction table the word “Severe” replaced “High” everywhere by mistake: “Severe-dose aspirin” means **high-dose** aspirin.",
    "Rifampicin with lamotrigine is printed as **poisoning, halve the dose**. It is the opposite: rifampicin nearly doubles how fast lamotrigine leaves the body (5.1 against 2.6 litres an hour in a study), so it gets too **weak**.",
    "“NSAIMs” in the book are the NSAIDs."],
  cmp: [["Rifampicin with lamotrigine", "Too much lamotrigine: halve it", "Study: half-life falls from 24 to 14 hours: **too little**", "Do not halve", "diff", ["riflam00"]],
    ["Making a poisoned person vomit", "“First and foremost”", "Not done any more; charcoal within 1 to 2 hours in chosen patients", "Airway first", "diff", ["msdgen"]],
    ["Metformin with weak kidneys", "Avoid from mild disease on", "Allowed down to an eGFR of 30; less below 45", "Do not take it away from everybody with slightly raised creatinine", "diff", ["kdigo24"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/nemf.pdf", 7);
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });

/* ---------- check a patient's medicines ---------- */
const nn = x => x.toLowerCase().replace(/lidocaine/g, "lignocaine").replace(/acetylsalicylic acid/g, "aspirin").replace(/aciclovir/g, "acyclovir").replace(/ciclosporin\b/g, "cyclosporine").replace(/cyclosporin\b/g, "cyclosporine").replace(/sulphate/g, "sulfate").replace(/valproate( sodium)?|sodium valproate/g, "valproic acid").replace(/frusemide/g, "furosemide").replace(/rifampin/g, "rifampicin").replace(/acetaminophen/g, "paracetamol").replace(/adrenaline.*|epinephrine/g, "adrenaline").replace(/sulph?[af]methoxazole.*trimethoprim.*|cotrimoxazole/g, "co-trimoxazole").replace(/phenobarbitone/g, "phenobarbital").replace(/\s+/g, " ").trim();
const mem = {}; Object.entries(CLS).forEach(([c, l]) => mem[c.toLowerCase()] = nn(l).split(", "));
const parts = x => nn(x).split(", ");
const word = (n, k) => (" " + n + " ").replace(/[+,()/]/g, " ").includes(" " + k + " ") || n === k;
const isIn = (n, tok) => (mem[tok] || [tok]).some(k => word(n, k)) || n === tok;
const hits = (n, side) => parts(side).some(t => isIn(n, t));
const plain = "Warfarin, Digoxin, Paracetamol, Vildagliptin, Pioglitazone, Sildenafil, Leflunomide, Clarithromycin, Lamotrigine, Fenofibrate, Lactulose, Sertraline, Fluoxetine, Apixaban, Famotidine, Clonidine, Linezolid, Meropenem, Risperidone";
const names = () => { const F = window.FORMULARY || [], o = {};
  F.forEach(r => { const n = nn(r.n); o[n] = r; });
  Object.values(CLS).concat(plain).forEach(l => nn(l).split(", ").forEach(n => { if (!Object.keys(o).some(k => k === n)) o[n] = o[n] || null; }));
  K.concat(V).forEach(([n]) => { if (!(nn(n) in o)) o[nn(n)] = null; });
  return o; };
let ALL = null, set = [];
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
const all = () => { if (!ALL || (!ALL.f && window.FORMULARY)) ALL = { f: !!window.FORMULARY, o: names() }; return ALL.o; };
const fld = (r, h) => { const x = r && (r.f || []).find(f => f[0] === h); return x ? x[1] : ""; };
const pairRow = (x, n1, n2) => `<li class="nx-${x.v}"><b>${esc(n1)} + ${esc(n2)}</b><em>${x.v === "H" ? "Serious" : "Moderate"}</em><p>${bold(esc(x.x))}</p><p><b>Do:</b> ${bold(esc(x.d))}</p></li>`;
const draw = box => {
  const o = all(), out = box.querySelector(".out"), chips = box.querySelector(".nx-chips");
  chips.innerHTML = set.map(n => `<button type="button" data-nxdel="${esc(n)}" aria-label="Remove ${esc(n)}">${esc(cap(n))} <span aria-hidden="true">×</span></button>`).join("");
  if (!set.length) { out.innerHTML = "Add the first medicine. With two or more you also see what does not go together."; return; }
  const H = [];
  for (let i = 0; i < set.length; i++) for (let j = i + 1; j < set.length; j++) INT.forEach(x => { if ((hits(set[i], x.a) && hits(set[j], x.b)) || (hits(set[j], x.a) && hits(set[i], x.b))) H.push([x, cap(set[i]), cap(set[j])]); });
  H.sort((p, q) => (p[0].v > q[0].v) - (p[0].v < q[0].v));
  const one = set.length === 1 ? INT.filter(x => hits(set[0], x.a) || hits(set[0], x.b)) : [];
  out.innerHTML = (set.length > 1 ? H.length ? `<h4>${H.length === 1 ? "1 warning" : H.length + " warnings"}</h4><ul class="nx-l">${H.map(x => pairRow(...x)).join("")}</ul>` : `<p><b>No pair of these stands in the formulary’s table.</b> The table is short: this does not prove that they are safe together.</p>`
    : one.length ? `<h4>Does not go well with</h4><ul class="nx-l">${one.map(x => pairRow(x, cap(set[0]), hits(set[0], x.a) ? x.b : x.a)).join("")}</ul>` : "<p>Not in the formulary’s table of interactions.</p>")
    + `<h4>Each medicine</h4>` + set.map(n => { const r = o[n], k = K.find(x => word(n, nn(x[0]))), v = V.find(x => word(n, nn(x[0]))), kr = fld(r, "Renal impairment"), vr = fld(r, "Hepatic impairment"), pr = fld(r, "Pregnancy category"), br = fld(r, "Breast-feeding");
      const li = [["Kidney", k ? k[1] : kr], ["Liver", v ? v[1] : vr], ["Pregnancy", pr], ["Breastfeeding", br]].filter(x => x[1]);
      return `<div class="nx-one"><b>${esc(cap(n))}</b>${li.length ? `<dl>${li.map(x => `<div><dt>${x[0]}</dt><dd>${bold(esc(x[1]))}</dd></div>`).join("")}</dl>` : `<p>${r ? "No note on kidney, liver or pregnancy in the formulary." : "This medicine has no page of its own in the formulary."}</p>`}${r ? `<a href="#/drug/${encodeURIComponent(r.k)}">Doses and side effects</a>` : ""}</div>`; }).join("");
};
const addDrug = box => { const i = box.querySelector("input"), q = nn(i.value), msg = box.querySelector(".nx-msg"); if (!q) return; const k = Object.keys(all());
  const f = k.includes(q) ? q : (l => l.length === 1 ? l[0] : l.length ? l : null)(k.filter(n => n.startsWith(q)).length ? k.filter(n => n.startsWith(q)) : k.filter(n => n.includes(q)));
  if (!f) { msg.textContent = "Not found. Write the generic name."; return; }
  if (Array.isArray(f)) { msg.innerHTML = "Which one? " + f.slice(0, 8).map(n => `<button type="button" data-nxadd="${esc(n)}">${esc(cap(n))}</button>`).join(" "); return; }
  msg.textContent = ""; i.value = ""; if (!set.includes(f)) set.push(f); draw(box); };
document.addEventListener("click", ev => { const t = ev.target.closest && ev.target.closest("[data-nxgo],[data-nxdel],[data-nxadd],[data-nxclear]"), box = t && t.closest("[data-nemf]"); if (!box) return;
  if (t.dataset.nxdel) { set = set.filter(n => n !== t.dataset.nxdel); draw(box); } else if (t.dataset.nxadd) { if (!set.includes(t.dataset.nxadd)) set.push(t.dataset.nxadd); box.querySelector("input").value = ""; box.querySelector(".nx-msg").textContent = ""; draw(box); }
  else if ("nxclear" in t.dataset) { set = []; draw(box); } else addDrug(box); });
document.addEventListener("keydown", ev => { const box = ev.key === "Enter" && ev.target.closest && ev.target.closest("[data-nemf]"); if (box && ev.target.tagName === "INPUT") { ev.preventDefault(); addDrug(box); } });
/* child dose by body surface, the formula of page 2 */
const BSA = [["Newborn, 3.5 kg", 0.23], ["1 month, 4.2 kg", 0.26], ["3 months, 5.6 kg", 0.32], ["6 months, 7.7 kg", 0.4], ["1 year, 10 kg", 0.47], ["3 years, 15 kg", 0.62], ["5 years, 18 kg", 0.73], ["7 years, 23 kg", 0.88], ["12 years, 39 kg", 1.25]];
["input", "change"].forEach(t => document.addEventListener(t, ev => { const box = ev.target.closest && ev.target.closest("[data-nembsa]"); if (!box) return; const m = parseFloat(box.querySelector("input").value), f = +box.querySelector("select").value;
  box.querySelector(".out").innerHTML = m > 0 ? `About <b>${+(m * f / 1.8).toPrecision(3)}</b> in the unit of the adult dose (${Math.round(f / 1.8 * 100)}% of it).` : "Enter the adult dose."; }));

const tb2 = (h, r) => `<div class="tw" style="overflow-x:auto"><table class="t"><thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.map(x => `<tr>${x.map((c, i) => i ? `<td>${bold(c)}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
CDG_BT.chapter({ g: "nemf", title: "Medicines formulary 2022", subtitle: "Check a patient’s medicines, prescribe safely, kidney, liver, pregnancy, and what is out of date", pdf: PDF, topics,
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: [], keywords: "formulary NEMF drug interactions renal hepatic kidney liver pregnancy breastfeeding prescription compounding " + INT.map(x => x.a + " " + x.b).join(" ").toLowerCase(),
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The book of doses for the medicines supplied in Bhutan: 355 medicines. <b>Each one has its own page</b> in the <a href="#/drugs">Drug library</a>. Here is the rest of the book, and a tool made from it.</p>
<div class="glance"><div><h4>One medicine</h4><p><a href="#/drugs">Open the Drug library</a></p></div><div><h4>Several medicines</h4><p><a href="#/bt/nemf/check">Check them together</a></p></div><div><h4>Is it supplied here?</h4><p><a href="#/bt/neml">Essential medicines list 2025</a></p></div><div><h4>Old parts</h4><p><a href="#/bt/nemf/old">Do not use these</a></p></div></div>
${chart("Before you sign", [s("Right problem, right medicine"), a, d("Allergy? Pregnant? Kidney? Liver? Other medicines?"), a, b([["Yes", e("Check below, change the dose or the medicine")], ["No", ok("Write it clearly")]]), a, s("Explain, plan the next look")])}` },
{ id: "check", title: "Check a patient’s medicines", html: `<div class="calc nx" data-nemf="1"><div class="row"><label>Medicine<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. warfarin"></label></div><div class="nx-btn"><button type="button" class="btn primary" data-nxgo>Add</button><button type="button" class="btn" data-nxclear>Clear</button></div><div class="nx-msg" aria-live="polite"></div><div class="nx-chips"></div><div class="out" aria-live="polite">Add the first medicine. With two or more you also see what does not go together.</div></div><p>From the formulary: interactions, ${P(169, 175)}; pregnancy, ${P(191, 200)}; kidney, ${P(200, 202)}; liver, ${P(202, 204)}. Nothing you enter leaves this device.</p>${box("amber", "What it cannot do", "<p>The table of the book has only the important pairs. <b>No warning does not mean safe.</b> Dose, age and disease are for you to judge.</p>")}` },
top("steps"), top("write"), top("special"),
{ id: "child", title: "Child’s dose from the adult dose", html: `<p>Only when no dose in mg/kg is given anywhere: dose = adult dose × body surface ÷ 1.8. ${P(2, 3)}.</p><div class="calc" data-nembsa="1"><div class="row"><label>Adult dose<input type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 500"></label><label>Child<select>${BSA.map(x => `<option value="${x[1]}"${x[1] === 0.62 ? " selected" : ""}>${x[0]}</option>`).join("")}</select></label></div><div class="out">Enter the adult dose.</div></div><p>Some medicines are not for children at all: ask a paediatrician before you use this way. A fat child: use the weight that fits the height.</p>` },
top("drip"),
{ id: "pairs", title: "All interactions of the book", html: `<p>${P(169, 175)}. Our short form. Serious first.</p>${["H", "M"].map(k => `<details><summary><b>${k === "H" ? "Serious" : "Moderate"}</b> (${INT.filter(x => x.v === k).length})</summary>${tb2(["Medicine", "With", "What happens", "Do"], INT.filter(x => x.v === k).map(x => [x.a, x.b, x.x, x.d]))}</details>`).join("")}` },
{ id: "kidney", title: "Weak kidneys: avoid or give less", html: `<p>${P(200, 202)}.</p><details><summary><b>${K.length} medicines</b></summary>${tb2(["Medicine", "Kidney"], K)}</details>` },
{ id: "liver", title: "Liver disease: avoid or give less", html: `<p>${P(202, 204)}.</p><details><summary><b>${V.length} medicines</b></summary>${tb2(["Medicine", "Liver"], V)}</details>` },
top("preg"), top("opioid"), top("mix"), top("old"),
{ id: "compare", title: "Compared with international sources", html: `<p>Points where the book does not hold any more.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why must potassium in a bag be mixed so well?", "It is heavier and sinks to the outlet. The first millilitres then hold most of it and can stop the heart.")}
${qa("Student", "What is an enzyme inducer?", "A medicine that makes the liver work faster, so others get too weak: rifampicin, carbamazepine, phenytoin, phenobarbital, griseofulvin.")}
${qa("Student", "Pregnancy letter C: allowed or not?", "Neither. Harm in animals or not known: use it when the gain is greater than the possible harm.")}
${qa("Intern", "Woman on the pill starts TB treatment.", "Rifampicin makes the pill fail. Injection or coil, and condoms, until after the treatment.")}
${qa("Intern", "Warfarin and a tooth abscess: metronidazole?", "INR rises. Open the abscess first. If metronidazole is needed: about 30% less warfarin and INR in a few days.")}
${qa("Intern", "How much is in 5 mL of 2% lignocaine?", "2% is 20 mg in 1 mL: 100 mg.")}
${qa("Doctor", "Patient on valproate, septic, only meropenem works.", "Meropenem makes valproate disappear within days. Another epilepsy medicine, such as levetiracetam, during the treatment; tell the neurologist.")}
${qa("Doctor", "Chest pain, wants nitrate. What do you ask a man first?", "Sildenafil or a similar tablet in the last days? With nitrate the pressure falls dangerously.")}
${qa("Case", "Woman of 71 on digoxin, furosemide, enalapril. Given clarithromycin for pneumonia, after 5 days sick, sees yellow, pulse 42.", O(["Digoxin poisoning: clarithromycin raises it, furosemide lowers potassium", "Stop digoxin and clarithromycin, ECG, potassium, creatinine, level", "Monitor; antidote and pacing by the specialist", "Next time doxycycline or amoxicillin"]))}` },
refs("nemf", ["riflam00", "msdgen", "kdigo24"])
]});
})();
