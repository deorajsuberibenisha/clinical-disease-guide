/* Clinical Disease Guide — Drug monograph database, batch CU-57 (11 Dec 2026): difenoxin, edetate disodium, ceftizoxime, polythiazide, liquid paraffin.
   Sources: US FDA labels (DailyMed set IDs). Edetate disodium, ceftizoxime and polythiazide: last US labels of discontinued products (flagged).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-57 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("difenoxin", {
  inn: "Difenoxin (with atropine)", atc: "A07DA04", cls: "Pethidine-related opioid antidiarrhoeal (US schedule IV)", risk: "Standard",
  linked: ["diphenoxylate", "loperamide", "atropine"],
  forms: ["Tablets difenoxin 1 mg + atropine sulfate 0.025 mg (Motofen) [FDA]."],
  moa: "Opioid-receptor agonist slowing intestinal motility; atropine added to discourage misuse [UNVERIFIED-KNOWLEDGE].",
  pk: ["Structurally like pethidine — theoretical hypertensive crisis with MAOIs [FDA]."],
  ind: { adult: ["Adjunct in acute nonspecific diarrhoea and acute exacerbations of chronic functional diarrhoea [FDA]."], paed: ["< 12 y: not established; < 2 y contraindicated [FDA]."] },
  adult: [["Diarrhoea", "2 tablets (2 mg), then 1 tablet after each loose stool or every 3–4 h as needed; max 8 tablets in 24 h; stop if no improvement in 48 h [FDA]."]],
  paed: { tiers: ["Not established < 12 y; contraindicated < 2 y [FDA]."], transition: "Adults.", calcNote: "Fixed tablets." },
  adj: { hepatic: "Contraindicated in jaundice [FDA].", other: "Correct dehydration and electrolytes — withhold if severe [FDA]. Potentiates barbiturates, tranquillisers, opioids, alcohol [FDA]." },
  tox: { human: "Severe respiratory depression and coma, possibly permanent brain damage or death — especially children [FDA].", animal: LD, manage: "Airway and ventilation; naloxone [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Diarrhoea from invasive organisms (toxigenic E. coli, Salmonella, Shigella) or antibiotic-associated pseudomembranous colitis [FDA].", "Children < 2 y [FDA].", "Hypersensitivity to difenoxin or atropine; jaundice [FDA]."],
  ae: { common: ["Nausea (1 in 15), dizziness (1 in 20), drowsiness (1 in 25), vomiting, dry mouth, headache [FDA]."], serious: ["Respiratory depression in overdose [FDA]", "Toxic megacolon in ulcerative colitis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stool frequency; hydration; stop at 48 h if no response [FDA]."],
  local: notBT("Loperamide and ORS per NEML."),
  calc: [
    { drug: "difenoxin", indication_id: "adult", label: "Diarrhoea — 2 mg first, then 1 mg after each loose stool (max 8 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 2, max_daily: 8, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg", whole: true }], rounding: "Whole tablets",
      flags: ["First dose 2 tablets", "Max 8 tablets/24 h", "Stop after 48 h if no improvement"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MOTOFEN (difenoxin and atropine sulfate) tablets — US prescribing information, label 2026-03-23", CU_DM("1fa11c67-5492-469c-9475-6bfa0e5e9ff8")], NEML_SRC],
  dose: { tagline: "Opioid antidiarrhoeal — 2 mg then 1 mg after each loose stool, max 8 mg/day, 48 h only.",
    cautionTitle: "Overdose and children",
    caution: "MOTOFEN ® IS NOT AN INNOCUOUS DRUG AND DOSAGE RECOMMENDATIONS SHOULD BE STRICTLY ADHERED TO. MOTOFEN ® IS NOT RECOMMENDED FOR CHILDREN UNDER 2 YEARS OF AGE. OVERDOSAGE MAY RESULT IN SEVERE RESPIRATORY DEPRESSION AND COMA, POSSIBLY LEADING TO PERMANENT BRAIN DAMAGE OR DEATH. THEREFORE, KEEP THIS MEDICATION OUT OF THE REACH OF CHILDREN. [FDA]",
    adult: [{ ind: "Diarrhoea", text: "2 mg, then 1 mg per loose stool; max 8 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established < 12 y; contraindicated < 2 y." }] }
});

FDB_M("sodium-edetate", {
  inn: "Edetate disodium", atc: "S01XA05", cls: "Calcium-chelating agent", risk: "Standard",
  linked: ["calcium-gluconate", "digoxin"],
  forms: ["Injection 150 mg/mL, 20 mL ampoule (3 g) (Endrate; US product discontinued — last label 2004/2006) [FDA]."],
  moa: "Chelates calcium, lowering serum ionised calcium [FDA].",
  pk: ["IV infusion only after dilution; renally excreted [FDA]."],
  ind: { adult: ["Selected patients: emergency treatment of hypercalcaemia; ventricular arrhythmias from digitalis toxicity [FDA]."], paed: ["Safety and effectiveness not established [FDA]."] },
  adult: [["Hypercalcaemia / digitalis arrhythmia", "50 mg/kg/day (max 3 g/24 h) diluted in 500 mL glucose 5% or sodium chloride 0.9%, infused over ≥ 3 h; suggested 5 consecutive days then 2 off, up to 15 doses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg/day with 3 g cap." },
  adj: { renal: "Contraindicated in anuria; substantially renally excreted — care in renal impairment [FDA].", other: "Caution in heart disease, limited cardiac reserve, hypokalaemia; may lower glucose and insulin needs [FDA]." },
  tox: { human: "Precipitous fall in serum calcium, possibly fatal; nephrotoxicity and haemorrhagic tendency with excessive doses [FDA].", animal: LD, manage: "IV calcium (calcium gluconate) at the bedside before starting; extreme caution in digitalised patients [FDA]." },
  contra: ["Anuria [FDA].", "Not for generalised arteriosclerosis of ageing [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea; circumoral paraesthesia, numbness, headache; transient fall in blood pressure [FDA]."], serious: ["Fatal hypocalcaemia with rapid infusion [FDA]", "Thrombophlebitis, exfoliative dermatitis, anaemia, nephrotoxicity [FDA]", "Fatal mix-ups with edetate calcium disodium (lead chelator) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Serum calcium, potassium, ECG; keep patient in bed briefly afterwards (postural hypotension) [FDA]."],
  local: notBT(),
  calc: [
    { drug: "sodium-edetate", indication_id: "adult", label: "Hypercalcaemia (emergency) — 50 mg/kg/day IV over ≥ 3 h (max 3 g)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 3000, max_daily: 3000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "ampoule", strength: 150, unit: "mg/mL" }], rounding: "Nearest 1 mL; dilute in 500 mL",
      flags: ["Infuse over 3 h or more", "Calcium gluconate at the bedside", "Not edetate calcium disodium — check the name"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ENDRATE (edetate disodium) injection — US prescribing information (Hospira), label 2006 (discontinued)", CU_DM("290c3e9c-c0c6-440a-1a9c-46e3e2b07a77")], NEML_SRC],
  dose: { tagline: "Calcium chelator for emergency hypercalcaemia — 50 mg/kg/day (max 3 g) IV over ≥ 3 h; rapid infusion can kill.",
    boxedTitle: "Warning",
    boxed: "The use of this drug in any particular patient is recommended only when the severity of the clinical condition justifies the aggressive measures associated with this type of therapy. [FDA]",
    cautionTitle: "Rapid infusion — fatal hypocalcaemia",
    caution: "Rapid intravenous infusion or attainment of high serum concentration of edetate disodium may cause a precipitous drop in the serum calcium level and many result in fatality. Toxicity appears to be dependent upon both total dosage and speed of administration. [FDA]",
    adult: [{ ind: "Emergency hypercalcaemia", text: "50 mg/kg/day, max 3 g, over ≥ 3 h.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ceftizoxime", {
  inn: "Ceftizoxime", atc: "J01DD07", cls: "Third-generation cephalosporin (parenteral)", risk: "Standard",
  linked: ["ceftriaxone", "cefotaxime"],
  forms: ["Powder for injection 500 mg, 1 g, 2 g vials and piggyback (Cefizox; US product discontinued — last label 2007) [FDA]."],
  moa: "Beta-lactam inhibiting bacterial cell-wall synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM or IV; 2 g IM doses split between two large muscles [FDA].", "Renally cleared — adjust for CrCl [FDA]."],
  ind: { adult: ["Lower respiratory, urinary tract, intra-abdominal, skin, bone and joint infections, septicaemia, gonorrhoea and PID (add anti-chlamydial cover) due to susceptible organisms [FDA]."], paed: ["From 6 months [FDA]."] },
  adult: [["Uncomplicated UTI", "500 mg q12h IM/IV [FDA]."], ["Other sites", "1 g q8–12h [FDA]."], ["Severe / refractory", "1 g q8h or 2 g q8–12h [FDA]."], ["Life-threatening", "3–4 g q8h IV (up to 2 g q4h used) [FDA]."], ["Uncomplicated gonorrhoea", "1 g IM once [FDA]."]],
  paed: { tiers: ["≥ 6 months: 50 mg/kg q6–8h; up to 200 mg/kg/day, not exceeding the adult serious-infection maximum [FDA].", "< 6 months: not established [FDA]."], transition: "Adult dosing.", calcNote: "mg/kg q6h with 12 g/day cap." },
  adj: { renal: "After 500 mg–1 g load: CrCl 50–79 → 500 mg q8h (life-threatening 0.75–1.5 g q8h); 5–49 → 250–500 mg q12h (0.5–1 g q12h); 0–4/dialysis → 500 mg q48h or 250 mg q24h (0.5–1 g q48h or 0.5 g q24h), dose after dialysis [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Known allergy to ceftizoxime [FDA]."],
  ae: { common: ["Rash, pruritus, fever; transient raised transaminases; eosinophilia; injection-site pain and phlebitis [FDA]."], serious: ["Anaphylaxis; cross-allergy in up to 10% of penicillin-allergic patients [FDA]", "C. difficile colitis [FDA]"] },
  monitor: ["Renal function; allergy history before starting [FDA]."],
  local: notBT("Ceftriaxone or cefotaxime per NEML."),
  calc: [
    { drug: "ceftizoxime", indication_id: "adult", label: "Adult — 1–2 g IV/IM every 8 h (other sites/severe)", route: "IV/IM", population: ADULT,
      basis: "fixed", dose: { value: 1000, value_max: 2000, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 4000, max_daily: 12000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 1000, unit: "mg" }, { form: "vial", strength: 2000, unit: "mg" }], rounding: "Whole vials",
      renal_note: "CrCl < 80: load 0.5–1 g then reduce per the label renal table [FDA].",
      flags: ["UTI: 500 mg q12h", "Life-threatening: 3–4 g q8h IV", "Discontinued US product"], sources: ["FDA"] },
    { drug: "ceftizoxime", indication_id: "child", label: "Children ≥ 6 months — 50 mg/kg every 6 h (max 200 mg/kg/day)", route: "IV/IM", population: pop(6, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 6, divided_doses: 4, caps: { max_single: 4000, max_daily: 12000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1000, unit: "mg" }], rounding: "Nearest 10 mg",
      flags: ["Label range q6–8h", "Not above adult maximum"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CEFIZOX (ceftizoxime for injection) — US prescribing information (Fujisawa), label 2007 (discontinued)", CU_DM("3574df06-fec5-4888-8080-3b817addfb02")], NEML_SRC],
  dose: { tagline: "Third-generation cephalosporin — 1–2 g every 8–12 h; children 50 mg/kg q6–8h (renal adjustment needed).",
    adult: [{ ind: "Most infections", text: "1–2 g q8h.", calc: ["adult"] }, { ind: "Gonorrhoea", text: "1 g IM once." }],
    child: [{ ind: "≥ 6 months", text: "50 mg/kg q6–8h.", calc: ["child"] }] }
});

FDB_M("polythiazide", {
  inn: "Polythiazide", atc: "C03AA05", cls: "Thiazide diuretic", risk: "Standard",
  linked: ["hydrochlorothiazide", "bendroflumethiazide", "chlortalidone"],
  forms: ["Tablets 1 mg, 2 mg, 4 mg (Renese; US product discontinued — last label 1997/2006) [FDA]."],
  moa: "Inhibits sodium–chloride reabsorption in the distal tubule [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral, once daily [FDA]."],
  ind: { adult: ["Adjunct for oedema of heart failure, cirrhosis, corticosteroid/oestrogen therapy and renal disease (nephrotic syndrome, acute glomerulonephritis, chronic renal failure) [FDA].", "Hypertension, alone or with other agents [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Oedema", "1–4 mg daily [FDA]."], ["Hypertension", "2–4 mg daily [FDA]."], ["Titrate", "Lowest dose that maintains response [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Caution in severe renal disease — may precipitate azotaemia; cumulative effects [FDA].", hepatic: "Caution — small electrolyte shifts may precipitate hepatic coma [FDA].", preg: "Routine diuretic use in healthy pregnancy is inappropriate [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Fluids and electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anuria [FDA].", "Hypersensitivity to sulfonamide-derived drugs [FDA]."],
  ae: { common: ["Anorexia, nausea, dizziness, orthostatic hypotension, photosensitivity [FDA]."], serious: ["Hyperglycaemia, hyperuricaemia, electrolyte disturbance [FDA]", "Pancreatitis, cholestatic jaundice [FDA]", "Agranulocytosis, aplastic anaemia, necrotising vasculitis [FDA]", "SLE activation [FDA]"] },
  monitor: ["Electrolytes, glucose, uric acid, renal function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Hydrochlorothiazide per NEML."),
  calc: [
    { drug: "polythiazide", indication_id: "adult", label: "Hypertension 2–4 mg / oedema 1–4 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 4, max_daily: 4, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg" }, { form: "tablet", strength: 2, unit: "mg" }, { form: "tablet", strength: 4, unit: "mg" }], rounding: "Whole tablets",
      flags: ["Hypertension: 2–4 mg", "Contraindicated in anuria", "Discontinued US product"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RENESE (polythiazide) tablets — US prescribing information (Pfizer), label 2005 (discontinued)", CU_DM("abd6ecf0-dc8e-41de-89f2-1e36ed9d6535")], NEML_SRC],
  dose: { tagline: "Thiazide diuretic — 1–4 mg once daily (hypertension 2–4 mg).",
    adult: [{ ind: "Hypertension / oedema", text: "1–4 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("liquid-paraffin", {
  inn: "Liquid paraffin (mineral oil)", atc: "A06AA01", cls: "Lubricant laxative (oral and rectal)", risk: "Standard",
  linked: ["lactulose", "bisacodyl", "senna", "white-soft-paraffin"],
  forms: ["Mineral oil heavy USP, oral liquid (OTC) [FDA-OTC-oral].", "Mineral oil enema, 100% (OTC) [FDA-OTC-enema]."],
  moa: "Coats and softens stool and lubricates the bowel [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral: bowel movement in 6–8 h [FDA-OTC-oral].", "Enema: bowel movement in 2–15 min [FDA-OTC-enema]."],
  ind: { adult: ["Relief of occasional constipation [FDA-OTC-oral] [FDA-OTC-enema]."], paed: ["Oral from 6 y; enema from 2 y [FDA-OTC-oral] [FDA-OTC-enema]."] },
  adult: [["Oral (≥ 12 y)", "1–2 tablespoonfuls (15–30 mL) at bedtime [FDA-OTC-oral]."], ["Enema (≥ 12 y)", "1 bottle rectally once daily [FDA-OTC-enema]."], ["Limit", "Not longer than 1 week unless directed by a doctor [FDA-OTC-oral]."]],
  paed: { tiers: ["Oral 6–12 y: 1–3 teaspoonfuls (5–15 mL) at bedtime; < 6 y: ask a doctor [FDA-OTC-oral].", "Enema 2–< 12 y: ½ bottle once daily; < 2 y: ask a doctor [FDA-OTC-enema]."], transition: "12 y and over: adult dose.", calcNote: "Fixed volumes by age band." },
  adj: { other: "Oral: not for infants, young children, bedridden or aged patients unless directed (aspiration risk) [FDA-OTC-oral] [UNVERIFIED-KNOWLEDGE]. Ask before use with a stool-softener laxative [FDA-OTC-oral]." },
  tox: { human: "Lipoid aspiration pneumonia if inhaled [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre if swallowed accidentally (enema) [FDA-OTC-enema]." },
  contra: ["Abdominal pain, nausea or vomiting [FDA-OTC-oral] [FDA-OTC-enema].", "Kidney failure, rectal bleeding, bowel-habit change > 2 weeks (oral) [FDA-OTC-oral]."],
  ae: { common: ["Anal seepage [UNVERIFIED-KNOWLEDGE]."], serious: ["Laxative dependence with frequent or prolonged use [FDA-OTC-oral]", "Lipoid pneumonia after aspiration [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stop and see a doctor if no bowel movement or rectal bleeding [FDA-OTC-oral] [FDA-OTC-enema]."],
  local: notBT("Lactulose, bisacodyl or senna per NEML."),
  calc: [
    { drug: "liquid-paraffin", indication_id: "oral12", label: "Oral, 12 y and over — 15–30 mL at bedtime", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 15, value_max: 30, unit: "mL", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 30, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Tablespoon (15 mL)", flags: ["Max 1 week", "Not lying flat — aspiration risk"], sources: ["FDA-OTC-oral"] },
    { drug: "liquid-paraffin", indication_id: "oral6", label: "Oral, 6–12 y — 5–15 mL at bedtime", route: "PO", population: pop(72, 143.999, null, null),
      basis: "fixed", dose: { value: 5, value_max: 15, unit: "mL", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Teaspoon (5 mL)", flags: ["Under 6 y: ask a doctor"], sources: ["FDA-OTC-oral"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA-OTC-oral", "Humco Mineral Oil USP Heavy — US OTC drug facts label, 2023-12-15", CU_DM("9f943fdf-5058-4e18-ba96-6be112bf72ca")], ["FDA-OTC-enema", "Enema, Mineral Oil (Dynarex) — US OTC drug facts label, 2024-11-20", CU_DM("9e51c852-9477-5cf5-e053-2a95a90a97db")], NEML_SRC],
  dose: { tagline: "Lubricant laxative — 15–30 mL at bedtime (6–12 y 5–15 mL), or a mineral-oil enema; max 1 week.",
    adult: [{ ind: "Constipation (oral)", text: "15–30 mL at bedtime.", calc: ["oral12"] }, { ind: "Enema", text: "1 bottle once daily." }],
    child: [{ ind: "6–12 y (oral)", text: "5–15 mL at bedtime.", calc: ["oral6"] }, { ind: "2–12 y (enema)", text: "½ bottle once daily." }] }
});

})();
