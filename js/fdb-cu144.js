/* Clinical Disease Guide — Drug monograph database, batch CU-144 (13 Dec 2026): see FDB_M records below — TB and HIV fixed-dose combinations (WHO / Bhutan NTCP / Bhutan HIV 2024).
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-144 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

const WHO_MAL = ["WHO-MAL", "WHO guidelines for malaria — World Health Organization, 10 September 2026", "https://iris.who.int/handle/10665/387504"];
const BT_HIV = ["BT-HIV", "National Guidelines on Treatment and Management of HIV & AIDS 2024 — Ministry of Health, Bhutan", ""];
const BT_TB = ["BT-TB", "Integrated National Guidelines for Management of TB in Bhutan, 8th ed. (March 2024 update) and National Guidelines for Management of Pediatric TB, 2024 update — NTCP, Ministry of Health", ""];
const NOFDA = "No current US FDA label; WHO and Bhutan sources used.";
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("rifampicin-isoniazid", {
  inn: "Rifampicin + isoniazid fixed-dose combination (2-FDC: R150/H75 adult; R75/H50 dispersible child)", atc: "J04AM02", cls: "Anti-TB fixed-dose combination (continuation phase)", risk: "Moderate",
  linked: ["rifampicin", "isoniazid", "rifampicin-isoniazid-pyrazinamide-ethambutol", "rifampicin-isoniazid-pyrazinamide", "pyridoxine"],
  forms: ["Adult 2-FDC: isoniazid 75 mg + rifampicin 150 mg [BT-TB] [WHO-TB].", "Child dispersible 2-FDC: rifampicin 75 mg + isoniazid 50 mg [BT-TB] [WHO-TB].", "Bhutan NEML: H75/R150, H50/R75 (and H60/R60) [BT-NEML].", NOFDA],
  moa: "Rifampicin blocks bacterial RNA polymerase; isoniazid blocks mycolic-acid synthesis [WHO-TB].",
  pk: ["Once daily on an empty stomach (consistently) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Continuation phase (4HR) of drug-susceptible TB after 2HRZE [WHO-TB] [BT-TB]."], paed: ["Continuation phase in children (dispersible FDC) [BT-TB]."] },
  adult: [["DS-TB continuation (4 months)", "Adult 2-FDC once daily by weight: < 35 kg 2 tablets; 35–54 kg 3; ≥ 55 kg 4 [BT-TB]."]],
  paed: { tiers: ["Dispersible R75/H50 once daily: 4–7 kg 1; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4 tablets [BT-TB].", "≥ 25 kg: adult FDC [BT-TB]."], transition: "Adult FDC from 25 kg [BT-TB].", calcNote: "Weight-band tablet counts (Bhutan NTCP)." },
  adj: { hepatic: "Liver disease: monitor LFTs; specialist regimen if severe [UNVERIFIED-KNOWLEDGE].", other: "Give pyridoxine with isoniazid in HIV, malnutrition, pregnancy, diabetes, alcohol use [UNVERIFIED-KNOWLEDGE]. Rifampicin induces many drugs (hormonal contraceptives, dolutegravir, warfarin) [WHO-TB]." },
  tox: { human: "Isoniazid overdose: seizures, metabolic acidosis, coma; rifampicin: red-man syndrome, hepatotoxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Pyridoxine gram-for-gram for isoniazid seizures; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any rifamycin or to isoniazid [FDA].", "Previous isoniazid-associated liver injury, or severe isoniazid reactions (drug fever, chills, arthritis) [FDA].", "Acute liver disease of any cause [FDA].", "With ritonavir-boosted saquinavir, or atazanavir, darunavir, fosamprenavir, saquinavir or tipranavir [FDA].", "With praziquantel or lurasidone [FDA]."],
  ae: { common: ["Orange-red urine/tears, GI upset, peripheral neuropathy (isoniazid) [UNVERIFIED-KNOWLEDGE]."], serious: ["Drug-induced hepatitis [WHO-TB]", "Thrombocytopenia, flu-like syndrome (rifampicin) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Symptoms of hepatitis (stop and check LFTs); weight monthly to adjust tablets [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "On the Bhutan NEML 2025 (H75/R150; H50/R75; H60/R60) [BT-NEML].", strengths: "Isoniazid 75 mg + rifampicin 150 mg; dispersible isoniazid 50 mg + rifampicin 75 mg [BT-NEML].", stg: "Bhutan NTCP guidelines 2024 [BT-TB]." },
  calc: [],
  sources: [BT_TB, TB, NEML_SRC],
  dose: { tagline: "HR 2-FDC (75/150) — continuation phase once daily: < 35 kg 2, 35–54 kg 3, ≥ 55 kg 4 tablets; child dispersible by weight.",
    adult: [{ ind: "DS-TB continuation", text: "< 35 kg 2; 35–54 kg 3; ≥ 55 kg 4 tablets daily." }],
    child: [{ ind: "Dispersible R75/H50", text: "4–7 kg 1; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4 tablets daily." }] }
});

FDB_M("rifampicin-isoniazid-pyrazinamide", {
  inn: "Rifampicin + isoniazid + pyrazinamide dispersible FDC (RHZ 75/50/150, paediatric)", atc: "J04AM05", cls: "Anti-TB fixed-dose combination (paediatric intensive phase)", risk: "Moderate",
  linked: ["rifampicin-isoniazid", "rifampicin-isoniazid-pyrazinamide-ethambutol", "ethambutol", "pyrazinamide"],
  forms: ["Dispersible tablets rifampicin 75 mg + isoniazid 50 mg + pyrazinamide 150 mg [BT-TB] [WHO-TB].", "Bhutan NEML: isoniazid 50 + pyrazinamide 150 + rifampicin 75 mg [BT-NEML].", NOFDA],
  moa: "Three first-line TB drugs; pyrazinamide is active against semi-dormant bacilli in acidic environments [UNVERIFIED-KNOWLEDGE].",
  pk: ["Disperse in a little water; once daily [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Not for adults (use 4-FDC) [BT-TB]."], paed: ["Intensive phase of drug-susceptible TB in children < 25 kg, with ethambutol added where indicated [BT-TB] [WHO-TB]."] },
  adult: [["Adults", "Use adult HRZE 4-FDC [BT-TB]."]],
  paed: { tiers: ["Once daily: 4–7 kg 1 tablet; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4 [BT-TB].", "≥ 25 kg: adult FDC [BT-TB].", "Add ethambutol (dispersible 100 mg) per guideline for extensive disease or high HIV/INH-resistance settings [UNVERIFIED-KNOWLEDGE]."], transition: "Adult FDC from 25 kg [BT-TB].", calcNote: "Weight-band tablet counts (Bhutan NTCP)." },
  adj: { hepatic: "Pyrazinamide is the most hepatotoxic first-line drug — monitor [UNVERIFIED-KNOWLEDGE].", other: "Pyrazinamide raises urate (gout) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Hepatotoxicity; isoniazid seizures in overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Pyridoxine for isoniazid seizures; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any rifamycin or to isoniazid [FDA].", "Previous isoniazid-associated liver injury, or severe isoniazid reactions (drug fever, chills, arthritis) [FDA].", "Acute liver disease of any cause [FDA].", "With ritonavir-boosted saquinavir, or atazanavir, darunavir, fosamprenavir, saquinavir or tipranavir [FDA].", "With praziquantel or lurasidone [FDA].", "Severe liver damage or acute gout (pyrazinamide) [FDA]."],
  ae: { common: ["GI upset, arthralgia, orange urine, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["Drug-induced hepatitis [WHO-TB]"] },
  monitor: ["Weight monthly (adjust tablets); hepatitis symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "On the Bhutan NEML 2025 [BT-NEML].", strengths: "Isoniazid 50 mg + pyrazinamide 150 mg + rifampicin 75 mg dispersible [BT-NEML].", stg: "Bhutan paediatric TB guideline 2024 [BT-TB]." },
  calc: [],
  sources: [BT_TB, TB, NEML_SRC],
  dose: { tagline: "RHZ 75/50/150 dispersible — children once daily: 4–7 kg 1; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4 tablets (intensive phase).",
    adult: [{ ind: "Adults", text: "Use HRZE 4-FDC." }],
    child: [{ ind: "Intensive phase", text: "4–7 kg 1; 8–11 kg 2; 12–15 kg 3; 16–24 kg 4 tablets daily." }] }
});

FDB_M("rifampicin-isoniazid-pyrazinamide-ethambutol", {
  inn: "Rifampicin + isoniazid + pyrazinamide + ethambutol 4-FDC (R150/H75/Z400/E275)", atc: "J04AM06", cls: "Anti-TB fixed-dose combination (intensive phase)", risk: "Moderate",
  linked: ["rifampicin-isoniazid", "rifampicin", "isoniazid", "pyrazinamide", "ethambutol"],
  forms: ["Tablets isoniazid 75 mg + rifampicin 150 mg + pyrazinamide 400 mg + ethambutol 275 mg [BT-TB] [WHO-TB] [BT-NEML].", NOFDA],
  moa: "Four first-line TB drugs together prevent resistance and sterilise lesions [WHO-TB].",
  pk: ["Once daily [WHO-TB]."],
  ind: { adult: ["Intensive phase (2 months) of the 6-month 2HRZE/4HR regimen for drug-susceptible TB, pulmonary and most extrapulmonary [WHO-TB] [BT-TB]."], paed: ["Children ≥ 25 kg [BT-TB]."] },
  adult: [["DS-TB intensive phase (2 months)", "Once daily by weight: < 35 kg 2 tablets; 35–54 kg 3; ≥ 55 kg 4 [BT-TB]. > 70 kg: the clinician may add pyrazinamide 400 mg [BT-TB]."],
    ["Target mg/kg", "H 5 (4–6), R 10 (8–12), Z 25 (20–30), E 15 (15–20) mg/kg [WHO-TB]."]],
  paed: { tiers: ["≥ 25 kg: adult bands [BT-TB].", "< 25 kg: dispersible RHZ + ethambutol [BT-TB]."], transition: "Adult FDC from 25 kg.", calcNote: "Weight-band tablet counts (Bhutan NTCP)." },
  adj: { renal: "CrCl < 30: ethambutol and pyrazinamide three times weekly — use loose drugs, not FDC [UNVERIFIED-KNOWLEDGE].", hepatic: "Liver disease: specialist regimen with fewer hepatotoxic drugs [UNVERIFIED-KNOWLEDGE].", other: "Pyridoxine for at-risk groups [UNVERIFIED-KNOWLEDGE]. Rifampicin interactions (e.g. dolutegravir 50 mg twice daily) [BT-HIV]." },
  tox: { human: "Hepatotoxicity; optic neuritis (ethambutol); isoniazid seizures in overdose [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Pyridoxine for isoniazid seizures; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any rifamycin or to isoniazid [FDA].", "Previous isoniazid-associated liver injury, or severe isoniazid reactions (drug fever, chills, arthritis) [FDA].", "Acute liver disease of any cause [FDA].", "With ritonavir-boosted saquinavir, or atazanavir, darunavir, fosamprenavir, saquinavir or tipranavir [FDA].", "With praziquantel or lurasidone [FDA].", "Severe liver damage or acute gout (pyrazinamide) [FDA].", "Known optic neuritis, or patients who cannot report changes in vision such as young children or unconscious patients (ethambutol), unless judged essential [FDA].", "Severe kidney impairment (CrCl under 30): use separate drugs so doses can be adjusted [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["GI upset, arthralgia, orange urine, rash, peripheral neuropathy [UNVERIFIED-KNOWLEDGE]."], serious: ["Drug-induced hepatitis [WHO-TB]", "Optic neuritis — colour vision loss (ethambutol) [UNVERIFIED-KNOWLEDGE]", "SJS/DRESS [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Weight monthly; visual acuity/colour vision; hepatitis symptoms; sputum at 2 months [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "On the Bhutan NEML 2025 [BT-NEML].", strengths: "Ethambutol 275 mg + isoniazid 75 mg + pyrazinamide 400 mg + rifampicin 150 mg [BT-NEML].", stg: "Bhutan NTCP guidelines 2024 [BT-TB]." },
  calc: [],
  sources: [BT_TB, TB, BT_HIV, NEML_SRC],
  dose: { tagline: "HRZE 4-FDC (75/150/400/275) — intensive 2 months once daily: < 35 kg 2, 35–54 kg 3, ≥ 55 kg 4 tablets.",
    adult: [{ ind: "DS-TB intensive", text: "< 35 kg 2; 35–54 kg 3; ≥ 55 kg 4 tablets daily × 2 months." }],
    child: [{ ind: "≥ 25 kg", text: "Adult bands." }] }
});

FDB_M("dolutegravir-lamivudine-tenofovir-disoproxil", {
  inn: "Tenofovir disoproxil 300 mg + lamivudine 300 mg + dolutegravir 50 mg (TLD)", atc: "J05AR27", cls: "Antiretroviral FDC (integrase inhibitor + 2 NRTIs)", risk: "Moderate",
  linked: ["dolutegravir", "lamivudine", "tenofovir-disoproxil", "lamivudine-tenofovir-disoproxil", "dolutegravir-lamivudine"],
  forms: ["Tablet tenofovir disoproxil fumarate 300 mg + lamivudine 300 mg + dolutegravir 50 mg [BT-HIV].", NOFDA],
  moa: "Dolutegravir blocks HIV integrase strand transfer; tenofovir and lamivudine are NRTIs (both also active against hepatitis B) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [BT-HIV]."],
  ind: { adult: ["Preferred first-line ART for adults and adolescents [BT-HIV]."], paed: ["Adolescents ≥ 30 kg [UNVERIFIED-KNOWLEDGE]; Bhutan: 'available for adults only' [BT-HIV]."] },
  adult: [["HIV first line", "1 tablet once daily [BT-HIV]."],
    ["With rifampicin", "Add dolutegravir 50 mg 12 h after TLD (dolutegravir 50 mg twice daily) during and for 2 weeks after rifampicin [BT-HIV] [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Adolescents ≥ 30 kg: 1 tablet daily [UNVERIFIED-KNOWLEDGE].", "Children: ABC/3TC/DTG paediatric FDC by weight [BT-HIV]."], transition: "Adult tablet from 30 kg.", calcNote: "Fixed tablet; no calculator." },
  adj: { renal: "TDF not if eGFR < 50 mL/min — use separate drugs with adjusted doses [BT-HIV].", other: "Polyvalent cations (antacids, iron, calcium) reduce dolutegravir absorption — take TLD 2 h before or 6 h after [UNVERIFIED-KNOWLEDGE]. Metformin: dolutegravir raises levels [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "No specific antidote [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 50 mL/min (as FDC) [BT-HIV].", "Hypersensitivity to dolutegravir [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Insomnia, headache, weight gain, raised cholesterol (dolutegravir) [BT-HIV]."], serious: ["Renal tubular damage/Fanconi syndrome (TDF) [BT-HIV]", "Hepatitis B flare if stopped in co-infection [BT-HIV]", "Hypersensitivity, IRIS [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Creatinine/eGFR, viral load at 6 and 12 months then yearly, weight [UNVERIFIED-KNOWLEDGE]."],
  local: { neml: "Dolutegravir 50 mg + lamivudine 300 mg + tenofovir 300 mg is on the Bhutan NEML 2025 [BT-NEML].", strengths: "TDF 300 mg + 3TC 300 mg + DTG 50 mg [BT-NEML].", stg: "Bhutan HIV guideline 2024 — preferred first line [BT-HIV]." },
  calc: [],
  sources: [BT_HIV, NEML_SRC],
  dose: { tagline: "TLD — 1 tablet once daily (adults/adolescents ≥ 30 kg); extra dolutegravir 50 mg 12 h later if on rifampicin; not if eGFR < 50.",
    adult: [{ ind: "HIV first line", text: "1 tablet once daily." }],
    child: [{ ind: "≥ 30 kg", text: "1 tablet once daily." }] }
});

FDB_M("lamivudine-nevirapine-zidovudine", {
  inn: "Zidovudine + lamivudine + nevirapine FDC (adult 300/150/200; paediatric dispersible 60/30/50)", atc: "J05AR05", cls: "Antiretroviral FDC (2 NRTIs + NNRTI)", risk: "High",
  linked: ["zidovudine", "lamivudine", "nevirapine", "lamivudine-zidovudine", "dolutegravir-lamivudine-tenofovir-disoproxil"],
  forms: ["Adult tablet zidovudine 300 mg + lamivudine 150 mg + nevirapine 200 mg [UNVERIFIED-KNOWLEDGE].", "Paediatric dispersible tablet 60/30/50 mg [UNVERIFIED-KNOWLEDGE].", NOFDA],
  moa: "Two NRTIs plus a non-nucleoside reverse transcriptase inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily; nevirapine needs a 14-day once-daily lead-in (200 mg daily) before full dose — FDC not used during lead-in [BT-HIV] [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Legacy/alternative ART (dolutegravir regimens preferred) [BT-HIV]."], paed: ["Neonates and infants: AZT + 3TC + NVP is a Bhutan first-line option for children < 4 weeks or < 6 kg [BT-HIV]."] },
  adult: [["HIV (after nevirapine lead-in)", "1 tablet (300/150/200 mg) twice daily [UNVERIFIED-KNOWLEDGE]. Component doses: zidovudine 300 mg bd, lamivudine 150 mg bd, nevirapine 200 mg bd [BT-HIV]."]],
  paed: { tiers: ["Component doses (Bhutan): zidovudine 12 mg/kg bd (> 4 weeks); nevirapine 3–5.9 kg 50 mg bd, 6–9.9 kg 80 mg bd, 10–13.9 kg 100 mg bd, 14–19.9 kg 130 mg bd, 20–24.9 kg 150 mg bd [BT-HIV].", "Dispersible 60/30/50: 3–5.9 kg 1 bd; 6–9.9 kg 1.5 bd; 10–13.9 kg 2 bd; 14–19.9 kg 2.5 bd; 20–24.9 kg 3 bd [UNVERIFIED-KNOWLEDGE]."], transition: "Adult tablet from 25 kg [UNVERIFIED-KNOWLEDGE].", calcNote: "Weight bands; check against component doses." },
  adj: { renal: "CrCl < 50: use separate drugs (zidovudine and lamivudine need adjustment) [UNVERIFIED-KNOWLEDGE].", hepatic: "Moderate–severe hepatic impairment: avoid nevirapine [UNVERIFIED-KNOWLEDGE].", other: "Rifampicin lowers nevirapine levels — avoid [BT-HIV]. Women with CD4 > 250 or men > 400: higher nevirapine hepatotoxicity risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Marrow suppression (zidovudine); hepatitis and rash (nevirapine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe hepatic impairment; previous severe nevirapine rash/hepatitis [UNVERIFIED-KNOWLEDGE].", "Severe anaemia or neutropenia (zidovudine) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Anaemia, neutropenia, headache, GI intolerance (zidovudine) [BT-HIV].", "Rash (nevirapine) [BT-HIV]."], serious: ["Life-threatening hepatotoxicity and skin reactions (SJS) with nevirapine, mostly in first 18 weeks [BT-HIV]", "Lactic acidosis (zidovudine) [BT-HIV]"] },
  monitor: ["Hb, neutrophils, LFTs (especially first 18 weeks), rash [BT-HIV]."],
  local: notBT("Separate zidovudine, lamivudine and nevirapine are on the NEML [BT-NEML]."),
  calc: [],
  sources: [BT_HIV, NEML_SRC],
  dose: { tagline: "AZT/3TC/NVP — adults 1 tablet (300/150/200) twice daily after nevirapine lead-in; children dispersible by weight.",
    adult: [{ ind: "HIV", text: "1 tablet twice daily after 14-day nevirapine lead-in." }],
    child: [{ ind: "Dispersible 60/30/50", text: "1–3 tablets twice daily by weight band." }] }
});

/*NEXT*/
})();
