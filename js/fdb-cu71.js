/* Clinical Disease Guide — Drug monograph database, batch CU-71 (11 Dec 2026, short batch): delamanid, tegafur, SARS-CoV-2 vector vaccine (ChAdOx1).
   Sources: EU SmPCs (EMA product information) and WHO TB operational handbook Module 4 (2025) — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-71 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("delamanid", {
  inn: "Delamanid", atc: "J04AK06", cls: "Nitroimidazo-oxazole antituberculosis drug", risk: "Standard",
  linked: ["bedaquiline", "linezolid", "clofazimine", "pretomanid"],
  forms: ["Film-coated tablets 50 mg; dispersible tablets 25 mg (preferred in children) [WHO-TB]."],
  moa: "Prodrug activated by mycobacterial nitroreductase; inhibits methoxy- and keto-mycolic acid synthesis [WHO-TB].",
  pk: ["Half-life 30–38 h; metabolised mainly by albumin, partly CYP3A4; < 5% in urine [WHO-TB].", "Food raises absorption ~2.7-fold [WHO-TB]."],
  ind: { adult: ["MDR/RR-TB: longer regimens (age ≥ 3 y, and < 3 y conditionally) and the 6-month BDLLfxC/BDLC regimens [WHO-TB]."], paed: ["No age restriction; dispersible tablets; WHO Annex 4 weight bands [WHO-TB]."] },
  adult: [["MDR/RR-TB", "Adults 200 mg daily (upper daily dose 200 mg) [WHO-TB]."], ["BDLLfxC / BDLC (6 months)", "100 mg twice daily for the first 8 weeks, then 200 mg once daily [WHO-TB]."], ["Kidney/liver", "No change for mild–moderate renal or mild hepatic impairment; not recommended in severe renal or moderate–severe hepatic impairment [WHO-TB]."]],
  paed: { tiers: ["WHO Annex 4 weight bands with 25 mg dispersible tablets [WHO-TB].", "50 mg tablets crushed in water are bioequivalent if dispersible tablets are unavailable [WHO-TB]."], transition: "Adult dose in adults.", calcNote: "Adult fixed dose; children by WHO bands." },
  adj: { renal: "Not recommended in severe renal impairment [WHO-TB].", hepatic: "Not recommended in moderate–severe hepatic impairment [WHO-TB].", preg: "Limited data; good neonatal outcomes in a small series — should not be denied when needed [WHO-TB]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to delamanid [WHO-TB].", "Cardiac risk factors incl. QTc prolongation unless benefit outweighs risk [WHO-TB]."],
  ae: { common: ["Nausea, vomiting, dizziness, insomnia, anxiety, upper abdominal pain [WHO-TB].", "Sleep disturbance and vivid nightmares, especially in children [WHO-TB]."], serious: ["QTc prolongation (5–15 ms average, peak at 8 weeks) [WHO-TB]", "Hallucinations [WHO-TB]"] },
  monitor: ["ECG before starting and monthly; more often if albumin < 3.4 g/dL or cardiac risk [WHO-TB].", "Electrolytes [WHO-TB]."],
  local: notBT("MDR-TB drugs supplied through the national TB programme."),
  calc: [
    { drug: "delamanid", indication_id: "adult", label: "MDR/RR-TB, adults — 100 mg twice daily (200 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, divided_doses: 2, caps: { max_single: 200, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole 50 mg tablets",
      flags: ["With food", "6-month regimens: 100 mg BD × 8 weeks, then 200 mg once daily", "Children: WHO Annex 4 bands"], sources: ["WHO-TB"] }
  ],
  sources: [TB, NEML_SRC],
  dose: { tagline: "Nitroimidazole for MDR/RR-TB — adults 200 mg/day (100 mg BD for 8 weeks then 200 mg daily in BDLLfxC); monthly ECG.",
    adult: [{ ind: "MDR/RR-TB", text: "100 mg twice daily (200 mg/day); 6-month regimens switch to 200 mg once daily after 8 weeks.", calc: ["adult"] }],
    child: [{ ind: "MDR/RR-TB", text: "WHO weight-band table (handbook Annex 4), dispersible 25 mg tablets." }] }
});

FDB_M("tegafur", {
  inn: "Tegafur (as tegafur/gimeracil/oteracil)", atc: "L01BC03", cls: "Oral fluoropyrimidine prodrug of 5-FU (with DPD inhibitor gimeracil and oteracil)", risk: "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["fluorouracil", "capecitabine", "cisplatin", "oxaliplatin"],
  forms: ["Hard capsules (Teysuno) 15 mg and 20 mg tegafur with gimeracil and oteracil [EMA]."],
  moa: "Tegafur converts to 5-fluorouracil; gimeracil blocks DPD, oteracil reduces GI 5-FU activation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with water ≥ 1 h before or after a meal [EMA]."],
  ind: { adult: ["Advanced gastric cancer with cisplatin [EMA].", "Metastatic colorectal cancer (alone or with oxaliplatin/irinotecan ± bevacizumab) when another fluoropyrimidine cannot continue because of hand-foot syndrome or cardiotoxicity [EMA]."], paed: ["Must not be given under 18 years [EMA]."] },
  adult: [["Gastric cancer (with cisplatin 75 mg/m² every 4 weeks)", "25 mg/m² (as tegafur) twice daily for 21 days, then 7 days off; 4-week cycles; reductions 20 then 15 mg/m² [EMA]."], ["Metastatic colorectal cancer", "30 mg/m² twice daily days 1–14 then 1 week off (monotherapy); elderly/vulnerable with oxaliplatin: 20 mg/m² twice daily for 14 days, 7 off [EMA]."], ["Kidney", "CrCl 30–50: 20 mg/m² twice daily (standard); start one level lower when CrCl 30–49 at cycle start; < 30: not recommended; dialysis: contraindicated [EMA]."], ["Recalculate BSA", "If weight changes by 10% [EMA]."]],
  paed: { tiers: ["Not for under 18 years [EMA]."], transition: "Adults.", calcNote: "BSA-based oncology protocol — no calculator; use the text." },
  adj: { renal: "See CrCl rules above; contraindicated in end-stage renal disease on dialysis [EMA].", hepatic: "No adjustment [EMA].", preg: "Contraindicated in pregnancy and breastfeeding [EMA]." },
  tox: { human: "Marrow suppression, diarrhoea, dehydration [EMA] [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Complete DPD deficiency; past severe unexpected fluoropyrimidine reactions [EMA].", "Pregnancy and breastfeeding [EMA].", "Severe marrow suppression; ESRD on dialysis [EMA].", "Other fluoropyrimidines; brivudine now or within 4 weeks (fatal interaction) [EMA]."],
  ae: { common: ["Diarrhoea and dehydration (dose-limiting) [EMA]."], serious: ["Neutropenia, thrombocytopenia [EMA]", "Renal failure, toxic nephropathy [EMA]", "Severe toxicity with partial DPD deficiency [EMA]", "Ocular disorders [EMA]"] },
  monitor: ["CrCl at the start of every cycle [EMA].", "Blood counts, liver, renal function, electrolytes [EMA]."],
  local: notBT(),
  calc: [],
  sources: [EMA("Teysuno 15 mg/4.35 mg/11.8 mg and 20 mg/5.8 mg/15.8 mg hard capsules", "teysuno", "updated 30 Oct 2025"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral 5-FU prodrug (S-1) — gastric cancer 25 mg/m² BD × 21 days with cisplatin; mCRC 30 mg/m² BD × 14 days; never with brivudine.",
    adult: [{ ind: "Advanced gastric cancer (with cisplatin)", text: "25 mg/m² BD days 1–21, every 28 days." }, { ind: "Metastatic colorectal cancer", text: "30 mg/m² BD days 1–14, every 21 days." }],
    child: [{ ind: "—", text: "Not for under 18 years." }] }
});

FDB_M("sars-cov-2-covid-19-vaccine-vector-non-replicating", {
  inn: "SARS-CoV-2 (COVID-19) vaccine, vector non-replicating (ChAdOx1-S, Vaxzevria)", atc: "J07BN02", cls: "Adenovirus-vector COVID-19 vaccine", risk: "Standard",
  linked: ["sars-cov-2-covid-19-vaccine-mrna-spike-protein"],
  forms: ["Suspension for IM injection, multidose vial (10 × 0.5 mL); 2 mg ethanol per dose [EMA].", "EU marketing authorisation withdrawn 27 Mar 2024 [EMA]."],
  moa: "Non-replicating chimpanzee adenovirus vector encoding the SARS-CoV-2 spike protein [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM, preferably deltoid [EMA]."],
  ind: { adult: ["Active immunisation against COVID-19 in people ≥ 18 years, per official recommendations [EMA]."], paed: ["Not established under 18 years [EMA]."] },
  adult: [["Primary course", "Two 0.5 mL IM doses, the second 4–12 weeks (28–84 days) after the first [EMA]."], ["Booster", "0.5 mL ≥ 3 months after a Vaxzevria or mRNA primary course [EMA]."], ["Elderly", "No adjustment [EMA]."]],
  paed: { tiers: ["Not established [EMA]."], transition: "Adults.", calcNote: "Fixed 0.5 mL." },
  adj: { other: "Observe ≥ 15 min after vaccination [EMA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Hypersensitivity to the vaccine or excipients [EMA].", "Thrombosis with thrombocytopenia syndrome (TTS) after a previous dose [EMA].", "Previous capillary leak syndrome [EMA]."],
  ae: { common: ["Injection-site pain, fatigue, headache, myalgia, fever [UNVERIFIED-KNOWLEDGE]."], serious: ["Thrombosis with thrombocytopenia syndrome incl. cerebral venous sinus thrombosis — very rare, sometimes fatal, mostly within 3 weeks [EMA]", "Capillary leak syndrome; anaphylaxis [EMA]"] },
  monitor: ["Observe 15 min; advise urgent care for headache, leg swelling, abdominal pain or petechiae in the following weeks [EMA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "sars-cov-2-covid-19-vaccine-vector-non-replicating", indication_id: "adult", label: "COVID-19 vaccination, adults — 0.5 mL IM per dose", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 0.5, unit: "mL", per: "dose" }, interval_h: null, caps: { max_single: 0.5, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole dose", flags: ["2 doses 4–12 weeks apart", "Booster ≥ 3 months later", "EU authorisation withdrawn 2024"], sources: ["EMA"] }
  ],
  sources: [EMA("Vaxzevria suspension for injection (withdrawn 27 Mar 2024)", "vaxzevria", "last updated 22 Aug 2024"), NEML_SRC],
  dose: { tagline: "Adenovirus-vector COVID-19 vaccine (Vaxzevria) — 0.5 mL IM × 2, 4–12 weeks apart; very rare TTS; EU authorisation withdrawn 2024.",
    adult: [{ ind: "COVID-19 prevention", text: "0.5 mL IM; second dose 4–12 weeks later; booster ≥ 3 months after.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

/*NEXT*/
})();
