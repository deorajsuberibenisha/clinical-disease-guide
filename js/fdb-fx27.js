/* Clinical Disease Guide — Drug monograph database, batch FX-27 (10 Dec 2026): boceprevir, capreomycin, ceftibuten, copanlisib, delavirdine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-27 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("boceprevir", {
  inn: "Boceprevir", atc: "J05AP03", cls: "HCV NS3/4A protease inhibitor (first generation)",
  linked: ["peginterferon-alfa-2a", "ribavirin", "simeprevir", "sofosbuvir"],
  forms: ["Capsules 200 mg [FDA].", DISC],
  moa: "Inhibits HCV NS3/4A protease [FDA].",
  pk: ["Take with food, every 7–9 h; strong CYP3A4/5 interactions [FDA]."],
  ind: { adult: ["Chronic HCV genotype 1 with compensated liver disease, only with peginterferon alfa and ribavirin [FDA]."], paed: ["Not studied [FDA]."] },
  adult: [["HCV genotype 1", "Peginterferon + ribavirin for 4 weeks, then add boceprevir 800 mg three times daily (every 7–9 h) with food; total duration by viral response, prior response and cirrhosis [FDA]."], ["Never alone", "Stop if peginterferon or ribavirin is stopped [FDA]."]],
  paed: { tiers: ["Not studied [FDA]."], transition: "Adults.", calcNote: "Fixed 800 mg TDS." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["All contraindications of peginterferon alfa and ribavirin [FDA].", "Pregnancy, and men whose partners are pregnant (ribavirin) [FDA].", "Hypersensitivity to boceprevir [FDA].", "Drugs highly dependent on CYP3A4/5 with serious toxicity, and potent CYP3A4/5 inducers [FDA]."],
  ae: { common: ["Fatigue, anaemia, nausea, headache, dysgeusia (with peginterferon + ribavirin) [FDA]."], serious: ["Extra anaemia and neutropenia [FDA]", "Embryo-fetal toxicity (ribavirin) [FDA]", "Hypersensitivity incl. angioedema [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC at weeks 4, 8, 12; HCV RNA at set weeks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "boceprevir", indication_id: "hcv", label: "HCV GT1 — 800 mg three times daily (from week 5)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 200, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["With food", "Only with peginterferon + ribavirin"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VICTRELIS (boceprevir) capsules — NDA202258, label revised 2017-01 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/202258s016lbl.pdf"], NEML_SRC],
  dose: { tagline: "First-generation HCV protease inhibitor (obsolete) — 800 mg three times daily with peginterferon and ribavirin.",
    adult: [{ ind: "HCV GT1", text: "800 mg TDS with food.", calc: ["hcv"] }],
    child: [{ ind: "—", text: "Not studied." }] }
});

FDB_M("capreomycin", {
  inn: "Capreomycin", atc: "J04AB30", cls: "Polypeptide antituberculosis injectable",
  linked: ["amikacin", "streptomycin", "bedaquiline", "isoniazid"],
  forms: ["Powder for injection 1 g vial [FDA].", DISC],
  moa: "Inhibits mycobacterial protein synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion; half-life rises steeply as CrCl falls [FDA]."],
  ind: { adult: ["Pulmonary TB with susceptible strains when first-line drugs failed or cannot be used, with other TB drugs [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["TB (deep IM or IV over 60 min)", "1 g daily (not above 20 mg/kg/day) for 60–120 days, then 1 g 2–3 times weekly; total TB therapy 12–24 months [FDA]."], ["Kidney (Table 1, mg/kg every 24 h)", "CrCl 50: 7.0; 40: 5.9; 30: 4.7; 20: 3.6; 10: 2.4; 0: 1.3 — or longer intervals at higher doses [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 1 g; kidney table." },
  adj: { renal: "Table 1 mg/kg by CrCl [FDA].", other: "Avoid with streptomycin or viomycin; caution with other oto/nephrotoxic drugs [FDA]." },
  tox: { human: "Nephrotoxicity, ototoxicity, neuromuscular blockade [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to capreomycin [FDA]."],
  ae: { common: ["BUN rise (36%), abnormal urine sediment [FDA]."], serious: ["Nephrotoxicity incl. tubular necrosis [FDA]", "Eighth-nerve damage — hearing loss, tinnitus, vertigo [FDA]", "Hypokalaemia, hypocalcaemia, hypomagnesaemia [UNVERIFIED-KNOWLEDGE]", "Worse outcomes vs other MDR-TB injectables [FDA]"] },
  monitor: ["Audiometry, vestibular function, creatinine, potassium weekly [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "capreomycin", indication_id: "tb", label: "TB — 1 g IM/IV once daily (≤ 20 mg/kg/day)", route: "IM/IV", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1000, unit: "mg/vial" }], rounding: "Vial",
      renal: [{ crcl_min: 0, crcl_max: 109.999, action: "avoid", note: "Reduced kidney function: dose by label Table 1 instead (mg/kg daily — CrCl 50: 7 mg/kg, 30: 4.7, 10: 2.4, 0: 1.3)" }],
      flags: ["Not above 20 mg/kg/day", "After 60–120 days: 1 g 2–3 × weekly"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CAPASTAT SULFATE (capreomycin) for injection — NDA050095, label revised 2023-01 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/050095s078lbl.pdf"], NEML_SRC],
  dose: { tagline: "Injectable second-line TB drug (largely abandoned for MDR-TB) — 1 g daily (≤ 20 mg/kg); reduce by CrCl.",
    boxedTitle: "WARNINGS",
    boxed: "The use of Capastat Sulfate may be associated with worse clinical outcomes, i.e., decreased effectiveness and increased mortality, compared with other parenteral therapy for pulmonary multidrug-resistant tuberculosis (MDR-TB). In patients who require parenteral treatment for pulmonary MDR-TB, reserve Capastat Sulfate for those with resistance to injectable aminoglycosides and limited treatment options. The use of Capastat Sulfate in patients with renal insufficiency or preexisting auditory impairment must be undertaken with great caution, and the risk of additional cranial nerve VIII impairment or renal injury should be weighed against the benefits to be derived from therapy. Since other parenteral antituberculosis agents (streptomycin, viomycin) also have similar and sometimes irreversible toxic effects, particularly on cranial nerve VIII and renal function, simultaneous administration of these agents with Capastat Sulfate is not recommended. Use with other drugs (polymyxin A sulfate, colistin sulfate, amikacin, gentamicin, tobramycin, vancomycin, kanamycin, and neomycin) having ototoxic or nephrotoxic potential should be undertaken only with great caution.",
    adult: [{ ind: "TB", text: "1 g daily IM/IV.", calc: ["tb"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ceftibuten", {
  inn: "Ceftibuten", atc: "J01DD14", cls: "Oral third-generation cephalosporin",
  linked: ["cefixime", "cefpodoxime", "cefdinir"],
  forms: ["Capsules 400 mg [FDA].", "Oral suspension 90 mg/5 mL and 180 mg/5 mL [FDA].", DISC],
  moa: "Inhibits bacterial cell-wall synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Suspension ≥ 2 h before or 1 h after meals; renal excretion [FDA]."],
  ind: { adult: ["Acute bacterial exacerbation of chronic bronchitis, pharyngitis/tonsillitis (S. pyogenes), acute otitis media [FDA]."], paed: ["Pharyngitis/tonsillitis and otitis media from 6 months [FDA]."] },
  adult: [["All indications (≥ 12 y)", "400 mg once daily for 10 days [FDA]."], ["Kidney", "CrCl 30–49: 200 mg daily; 5–29: 100 mg daily; haemodialysis: 400 mg after each session [FDA]."]],
  paed: { tiers: ["6 months–11 y: 9 mg/kg once daily, max 400 mg, 10 days [FDA].", "> 45 kg: 400 mg [FDA]."], transition: "400 mg from 12 y or 45 kg.", calcNote: "mg/kg in children; renal steps." },
  adj: { renal: "30–49: 4.5 mg/kg or 200 mg; 5–29: 2.25 mg/kg or 100 mg daily [FDA]." },
  tox: { human: "—", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Allergy to cephalosporins [FDA]."],
  ae: { common: ["Nausea, headache, diarrhoea, dyspepsia, dizziness, abdominal pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis; cross-allergy in up to 10% with penicillin allergy [FDA]", "C. difficile diarrhoea [FDA]"] },
  monitor: ["Response; allergy history [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "ceftibuten", indication_id: "adult", label: "Adult / ≥ 12 y — 400 mg once daily × 10 days", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 400, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 200, note: "CrCl 30–49: 200 mg daily" }, { crcl_min: 5, crcl_max: 29.999, action: "reduce_dose", set_value: 100, note: "CrCl 5–29: 100 mg daily" }],
      flags: [], sources: ["FDA"] },
    { drug: "ceftibuten", indication_id: "child", label: "Child 6 months–11 y — 9 mg/kg once daily (max 400 mg)", route: "PO", population: pop(6, 144, null, null),
      basis: "mg_per_kg", dose: { value: 9, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral suspension", strength: 36, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["Empty stomach", "10 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "CEDAX (ceftibuten) capsules and oral suspension — NDA050686, label revised 2011-03 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2011/050686s016lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oral third-generation cephalosporin — 400 mg once daily (child 9 mg/kg) for 10 days.",
    adult: [{ ind: "AECB / pharyngitis / otitis", text: "400 mg daily × 10 days.", calc: ["adult"] }],
    child: [{ ind: "≥ 6 months", text: "9 mg/kg daily (max 400).", calc: ["child"] }] }
});

FDB_M("copanlisib", {
  inn: "Copanlisib", atc: "L01EM02", cls: "PI3K inhibitor (IV)", risk: ONC,
  linked: ["idelalisib", "duvelisib", "rituximab"],
  forms: ["Powder for infusion 60 mg vial [FDA].", DISC],
  moa: "Inhibits PI3K-α and -δ isoforms [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A substrate [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Relapsed follicular lymphoma after ≥ 2 prior systemic therapies (accelerated approval) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Follicular lymphoma", "60 mg IV over 1 h on days 1, 8 and 15 of each 28-day cycle [FDA]."], ["Liver", "Child-Pugh B: 45 mg; C: 30 mg [FDA]."], ["Before each dose", "Glucose controlled; BP < 150/90 [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 60 mg." },
  adj: { hepatic: "45 mg (B) / 30 mg (C) [FDA].", other: "Dose changes for toxicity [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Hyperglycaemia, diarrhoea, reduced strength/energy, hypertension, leukopenia, neutropenia, nausea, chest infections, thrombocytopenia [FDA]."], serious: ["Serious infections incl. PJP [FDA]", "Hyperglycaemia [FDA]", "Infusion-related hypertension [FDA]", "Non-infectious pneumonitis [FDA]", "Neutropenia; severe skin reactions; embryo-fetal toxicity [FDA]"] },
  monitor: ["Glucose and BP before and after infusion; FBC weekly [FDA]."],
  local: notBT(),
  calc: [
    { drug: "copanlisib", indication_id: "fl", label: "Follicular lymphoma — 60 mg IV days 1, 8, 15 / 28", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 60, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 60, unit: "mg/vial" }], rounding: "Vial", flags: ["3 weeks on, 1 week off", "Child-Pugh B 45 mg; C 30 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ALIQOPA (copanlisib) for injection — NDA209936, label revised 2023-09 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/209936s012lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "IV PI3K inhibitor for relapsed follicular lymphoma — 60 mg on days 1, 8, 15 of 28; watch glucose and BP.",
    adult: [{ ind: "FL", text: "60 mg IV d1/8/15 q28d.", calc: ["fl"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("delavirdine", {
  inn: "Delavirdine", atc: "J05AG02", cls: "Non-nucleoside reverse transcriptase inhibitor",
  linked: ["efavirenz", "nevirapine", "etravirine", "rilpivirine"],
  forms: ["Tablets 100 mg (dispersible) and 200 mg [FDA].", DISC],
  moa: "Binds HIV-1 reverse transcriptase non-competitively [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A inhibitor; with achlorhydria take with an acidic drink [FDA]."],
  ind: { adult: ["HIV-1, with at least 2 other active antiretrovirals [FDA]."], paed: ["Not established under 16 y [FDA]."] },
  adult: [["HIV-1", "400 mg three times daily, with or without food; 100 mg tablets can be dispersed in water [FDA]."], ["Antacids", "Separate by ≥ 1 h [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 16 y: adult dose [FDA]."], transition: "Adult dose from 16 y.", calcNote: "Fixed 400 mg TDS." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "With astemizole, terfenadine, ergot derivatives, cisapride, pimozide, alprazolam, midazolam, triazolam [FDA]."],
  ae: { common: ["Rash (most frequent drug-related event), nausea, headache, fatigue [FDA]."], serious: ["Severe rash incl. erythema multiforme and Stevens–Johnson [FDA]", "Hepatotoxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Rash in first weeks; LFTs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "delavirdine", indication_id: "hiv", label: "HIV-1 — 400 mg three times daily", route: "PO", population: pop(192, null, null, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Stop for severe rash"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RESCRIPTOR (delavirdine) tablets — NDA020705, label revised 2012-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/020705s018lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older NNRTI for HIV-1 (rarely used) — 400 mg three times daily; watch for rash.",
    adult: [{ ind: "HIV-1", text: "400 mg TDS.", calc: ["hiv"] }],
    child: [{ ind: "≥ 16 y", text: "Adult dose.", calc: ["hiv"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"ceftibuten":{"IN":[["Procadax","Fulford (india) Ltd","Procadax Syrup 30Ml"]],"BD":[["Inbuten","Radiant Pharmaceuticals Ltd","400 mg"],["Maxbuten","Synovia Pharma PLC","400 mg"],["Tibucef","Globe Pharmaceuticals Ltd","90 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/procadax-syp-30ml-10988","https://medex.com.bd/brands/26445/inbuten-400-mg-capsule","https://medex.com.bd/brands/26837/maxbuten-400-mg-capsule","https://medex.com.bd/brands/26668/tibucef-90-mg-powder-for-suspension"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
