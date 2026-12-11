/* Clinical Disease Guide — Drug monograph database, batch CU-70 (11 Dec 2026): melphalan flufenamide, polihexanide, temoporfin, valoctocogene roxaparvovec, pipotiazine.
   Sources: EU SmPCs (EMA product information) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-70 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("melphalan-flufenamide", {
  inn: "Melphalan flufenamide (melflufen)", atc: "L01AA10", cls: "Peptide-conjugated alkylating agent", risk: "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["melphalan", "dexamethasone", "lenalidomide", "pomalidomide"],
  forms: ["Powder for concentrate 20 mg vial [EMA]."],
  moa: "Lipophilic peptide-drug conjugate releasing melphalan inside cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["30-minute IV infusion, peripheral or central line [EMA]."],
  ind: { adult: ["With dexamethasone: multiple myeloma after ≥ 2 prior lines, refractory to lenalidomide and the last line; after autologous transplant only if time to progression ≥ 3 years [EMA]."], paed: ["Not established under 18 years [EMA]."] },
  adult: [["Multiple myeloma", "40 mg IV on day 1 of each 28-day cycle; 30 mg if body weight ≤ 60 kg; until progression or unacceptable toxicity [EMA]."], ["Dexamethasone", "40 mg orally on days 1, 8, 15, 22 (20 mg if ≥ 75 years) [EMA]."], ["Dose reductions", "> 60 kg: 40 → 30 → 20 → 15 mg; ≤ 60 kg: 30 → 20 → 15 mg; stop if 15 mg not tolerated [EMA]."], ["Withhold", "If neutrophils < 1 × 10⁹/L or platelets < 50 × 10⁹/L; resume one level lower [EMA]."], ["Renal", "eGFR 30–45: 30 mg; < 30: insufficient data [EMA]."]],
  paed: { tiers: ["Not established [EMA]."], transition: "Adults.", calcNote: "Fixed weight-band doses." },
  adj: { renal: "eGFR 30–45 mL/min/1.73 m²: 30 mg; < 30: no recommendation [EMA].", hepatic: "No change in mild impairment; insufficient data moderate–severe [EMA].", preg: "Avoid unless the woman's condition requires it; contraindicated in breastfeeding [EMA]." },
  tox: { human: "Nausea, vomiting, marrow suppression [EMA].", animal: LD, manage: "Weekly blood counts for ≥ 4 weeks; transfusion, antimicrobials, growth factors; no antidote [EMA]." },
  contra: ["Hypersensitivity [EMA].", "Breastfeeding [EMA]."],
  ae: { common: ["Thrombocytopenia 83%, neutropenia 72%, anaemia 66%; nausea, diarrhoea, pyrexia [EMA]."], serious: ["Pneumonia and respiratory infections [EMA]", "Bleeding with thrombocytopenia [EMA]", "Second primary malignancies (MDS, AML) [EMA]", "Tissue damage on extravasation [EMA]"] },
  monitor: ["Blood counts at baseline, during treatment, more often in the first 2 months [EMA]."],
  local: notBT(),
  calc: [
    { drug: "melphalan-flufenamide", indication_id: "over60", label: "Myeloma, > 60 kg — 40 mg IV day 1 every 28 days", route: "IV", population: pop(216, null, 60.001, null),
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 672, divided_doses: 1, caps: { max_single: 40, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Whole mg",
      renal: [{ crcl_min: 30, crcl_max: 44.999, action: "lower_of", abs_dose: 30, interval_h: 672, note: "eGFR 30–45: 30 mg" }, { crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "eGFR under 30: no dose recommendation" }],
      flags: ["With dexamethasone", "Hold if ANC < 1 or platelets < 50", "Kidney bands use eGFR in the label"], sources: ["EMA"] },
    { drug: "melphalan-flufenamide", indication_id: "upto60", label: "Myeloma, ≤ 60 kg — 30 mg IV day 1 every 28 days", route: "IV", population: pop(216, null, null, 60),
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 672, divided_doses: 1, caps: { max_single: 30, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Whole mg",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "eGFR under 30: no dose recommendation" }],
      flags: ["With dexamethasone", "Hold if ANC < 1 or platelets < 50"], sources: ["EMA"] }
  ],
  sources: [EMA("Pepaxti 20 mg powder for concentrate", "pepaxti", "updated 23 Nov 2026"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Melflufen for relapsed/refractory myeloma — 40 mg IV (30 mg if ≤ 60 kg) on day 1 every 28 days with dexamethasone.",
    adult: [{ ind: "Multiple myeloma, > 60 kg", text: "40 mg IV day 1 every 28 days.", calc: ["over60"] }, { ind: "Multiple myeloma, ≤ 60 kg", text: "30 mg IV day 1 every 28 days.", calc: ["upto60"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("polihexanide", {
  inn: "Polihexanide (PHMB)", atc: "D08AC05 S01AX24", cls: "Biguanide antiseptic — antiamoebic eye drops", risk: "Standard",
  linked: ["chlorhexidine", "propamidine", "natamycin"],
  forms: ["Eye drops 0.8 mg/mL (0.08%) single-dose containers; contain phosphates [EMA]."],
  moa: "Cationic biguanide disrupting Acanthamoeba membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic absorption negligible [EMA]."],
  ind: { adult: ["Acanthamoeba keratitis in adults and children ≥ 12 years [EMA]."], paed: ["≥ 12 years [EMA]."] },
  adult: [["Intensive phase (19 days)", "1 drop in the affected eye: 16×/day hourly (daytime) for 5 days → 8×/day 2-hourly for 7 days → 6×/day 3-hourly for 7 days [EMA]."], ["Continuation", "4×/day 4-hourly until cure, max 12 months [EMA]."], ["Re-intensify", "Restart the 19-day phase if inflammation worsens with negative culture; stop if positive culture [EMA]."], ["Technique", "≥ 5 min after other eye drops; single use [EMA]."]],
  paed: { tiers: ["≥ 12 years: adult regimen [EMA].", "< 12 years: not established [EMA]."], transition: "Adult regimen from 12 y.", calcNote: "Eye drops — no calculator." },
  adj: { preg: "Preferably avoid in pregnancy [EMA]." },
  tox: { human: "Overdose unlikely by eye [EMA].", animal: LD, manage: "Symptomatic [EMA]." },
  contra: ["Hypersensitivity [EMA].", "Urgent need of eye surgery for advanced Acanthamoeba keratitis [EMA]."],
  ae: { common: ["Eye pain/discomfort, redness [EMA]."], serious: ["Corneal calcification with phosphate drops on damaged corneas (very rare) [EMA]"] },
  monitor: ["Corneal healing; culture if worsening [EMA]."],
  local: notBT(),
  calc: [],
  sources: [EMA("AKANTIOR 0.8 mg/mL eye drops", "akantior", "updated 29 Nov 2024"), NEML_SRC],
  dose: { tagline: "Acanthamoeba keratitis drops — 19-day intensive taper (16→8→6 times a day) then 4 times daily up to 12 months.",
    adult: [{ ind: "Acanthamoeba keratitis", text: "1 drop: 16×/d × 5 d, 8×/d × 7 d, 6×/d × 7 d, then 4×/d until cure." }],
    child: [{ ind: "≥ 12 years", text: "Adult regimen." }] }
});

FDB_M("temoporfin", {
  inn: "Temoporfin", atc: "L01XD05", cls: "Photosensitiser for photodynamic therapy", risk: "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]",
  linked: ["porfimer-sodium", "aminolevulinic-acid"],
  forms: ["Solution for injection 1 mg/mL (contains ethanol and propylene glycol) [EMA]."],
  moa: "Light-activated (652 nm) photosensitiser causing tumour necrosis [EMA].",
  pk: ["Illuminate 90–110 h after injection [EMA]."],
  ind: { adult: ["Palliative treatment of advanced head and neck squamous cell carcinoma failing prior therapies and unsuitable for radiotherapy, surgery or systemic chemotherapy [EMA]."], paed: ["No relevant paediatric use [EMA]."] },
  adult: [["Photodynamic therapy", "0.15 mg/kg single slow IV injection over ≥ 6 min via a large proximal vein, with the supplied in-line filter; do not dilute or flush with saline [EMA]."], ["Illumination", "96 h later (90–110 h): 652 nm laser, 20 J/cm² at 100 mW/cm² (~200 s) per field, margin 0.5 cm [EMA]."], ["Repeat", "Second course allowed, ≥ 4 weeks apart [EMA]."]],
  paed: { tiers: ["Not applicable [EMA]."], transition: "Adults.", calcNote: "0.15 mg/kg once." },
  adj: { other: "Photosensitivity: avoid sunlight and bright indoor light for 15 days (sunscreen does not protect); protect the injection arm for 6 months [EMA]. Reposition pulse oximeters every 10–15 min [EMA]." },
  tox: { human: "Deeper necrosis if illuminated; photosensitivity [EMA].", animal: LD, manage: "Illuminate only if benefit justifies; wait ≥ 4 weeks before re-dosing [EMA]." },
  contra: ["Porphyria or light-exacerbated disease; porphyrin hypersensitivity [EMA].", "Tumour eroding a major vessel at the site [EMA].", "Surgery or slit-lamp eye examination planned within 30 days [EMA].", "Other photosensitising therapy [EMA]."],
  ae: { common: ["Local pain, oedema, necrosis at the illuminated site; GI and skin reactions [EMA]."], serious: ["Fistula, perforation, vascular rupture, sepsis [EMA]", "Photosensitivity burns; extravasation injury [EMA]"] },
  monitor: ["Light protection; local tissue reaction [EMA]."],
  local: notBT(),
  calc: [
    { drug: "temoporfin", indication_id: "pdt", label: "Head and neck SCC PDT — 0.15 mg/kg IV once", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.15, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL",
      flags: ["Over ≥ 6 min with in-line filter", "Laser at 96 h", "Strict light protection 15 days"], sources: ["EMA"] }
  ],
  sources: [EMA("Foscan 1 mg/mL solution for injection", "foscan", "updated 12 Feb 2026"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Photodynamic therapy for palliative head and neck SCC — 0.15 mg/kg IV, laser at 96 h; strict light avoidance.",
    adult: [{ ind: "Advanced head and neck SCC (palliative)", text: "0.15 mg/kg IV once; 652 nm light 90–110 h later.", calc: ["pdt"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("valoctocogene-roxaparvovec", {
  inn: "Valoctocogene roxaparvovec", atc: "B02BD15", cls: "AAV5 gene therapy — factor VIII (B-domain deleted)", risk: "Standard",
  linked: ["coagulation-factor-viii", "emicizumab", "fidanacogene-elaparvovec"],
  forms: ["Solution for infusion 2 × 10¹³ vg/mL; ≥ 8 mL per vial [EMA]."],
  moa: "AAV5 vector expressing hFVIII-SQ in hepatocytes [EMA].",
  pk: ["Single IV infusion [EMA]."],
  ind: { adult: ["Severe haemophilia A in adults without factor VIII inhibitor history and without detectable AAV5 antibodies [EMA]."], paed: ["Not indicated [EMA]."] },
  adult: [["Haemophilia A", "6 × 10¹³ vg/kg as a single IV infusion [EMA]."], ["Volume", "Body weight (kg) × 3 = mL; vials = mL ÷ 8, rounded up (70 kg → 210 mL, 27 vials) [EMA]."], ["Before", "Confirm no anti-AAV5 antibodies; baseline liver assessment [EMA]."], ["After", "Monitor ALT and factor VIII; corticosteroids for ALT rises as needed [EMA]."]],
  paed: { tiers: ["Not indicated [EMA]."], transition: "Adults.", calcNote: "3 mL/kg once." },
  adj: { hepatic: "Contraindicated with significant hepatic fibrosis or cirrhosis [EMA]." },
  tox: { human: "No experience; higher factor VIII could raise thrombosis risk [EMA].", animal: LD, manage: "Symptomatic and supportive [EMA]." },
  contra: ["Hypersensitivity [EMA].", "Active acute or uncontrolled chronic infection [EMA].", "Significant hepatic fibrosis or cirrhosis [EMA]."],
  ae: { common: ["ALT rise 83%, AST 70%, LDH 57%, CPK 48%; nausea 37%; headache 35% [EMA]."], serious: ["Infusion-related reactions [EMA]", "Hepatotoxicity [EMA]"] },
  monitor: ["ALT and factor VIII activity after infusion [EMA]."],
  local: notBT(),
  calc: [
    { drug: "valoctocogene-roxaparvovec", indication_id: "hemA", label: "Severe haemophilia A — 3 mL/kg (6 × 10¹³ vg/kg) IV once", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 3, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Whole mL", flags: ["Single lifetime dose", "Vials = mL ÷ 8, round up", "Only if AAV5 antibody-negative"], sources: ["EMA"] }
  ],
  sources: [EMA("ROCTAVIAN 2 × 10¹³ vg/mL solution for infusion", "roctavian", "updated 14 Jan 2026"), NEML_SRC],
  dose: { tagline: "One-time AAV5 gene therapy for severe haemophilia A — 6 × 10¹³ vg/kg (weight × 3 mL); monitor ALT and FVIII.",
    adult: [{ ind: "Severe haemophilia A", text: "6 × 10¹³ vg/kg IV once (= 3 mL/kg).", calc: ["hemA"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

FDB_M("pipotiazine", {
  inn: "Pipotiazine (palmitate)", atc: "N05AC04", cls: "Long-acting depot phenothiazine antipsychotic", risk: "Standard",
  linked: ["fluphenazine", "flupentixol", "haloperidol"],
  forms: ["Depot injection 25 mg/mL and 50 mg/mL (IM only) [HC-PM]."],
  moa: "Phenothiazine neuroleptic, depot ester [HC-PM].",
  pk: ["One injection may control symptoms for 3–6 weeks [HC-PM]."],
  ind: { adult: ["Maintenance treatment of chronic non-agitated schizophrenia (stabilised on shorter-acting drugs) [HC-PM]."], paed: ["Not indicated in children [HC-PM]."] },
  adult: [["Starting", "50–100 mg deep IM, individualised; increase by 25 mg every 2–3 weeks if needed [HC-PM]."], ["Maintenance", "Usually 75–150 mg every 4 weeks; some need 25–50 mg, others up to 250 mg [HC-PM]."], ["Over 50 years", "Start lower [HC-PM]."], ["Rules", "Do not raise the dose to stretch the interval; dry syringe, ≥ 21 G needle [HC-PM]."]],
  paed: { tiers: ["Not indicated [HC-PM]."], transition: "Adults.", calcNote: "Individualised depot dosing — no calculator." },
  adj: { renal: "Contraindicated in renal insufficiency [HC-PM].", hepatic: "Contraindicated in liver disease [HC-PM].", other: "Not for elderly with dementia, confusion or agitation [HC-PM]." },
  tox: { human: "Severe extrapyramidal reactions, hypotension, lethargy, sedation [HC-PM].", animal: LD, manage: "Antiparkinsonian agent; airway; norepinephrine or phenylephrine (not epinephrine) for hypotension [HC-PM]." },
  contra: ["Circulatory collapse; depressed consciousness or coma (esp. CNS depressants) [HC-PM].", "Severe depression; blood dyscrasias; liver disease; renal insufficiency; phaeochromocytoma; severe cardiovascular disease [HC-PM].", "Phenothiazine hypersensitivity; subcortical brain damage [HC-PM]."],
  ae: { common: ["Extrapyramidal reactions (high incidence) [HC-PM]."], serious: ["Tardive dyskinesia [HC-PM]", "Sudden death; silent pneumonia [HC-PM]", "Increased mortality in elderly with dementia [HC-PM]"] },
  monitor: ["Regular supervision for lowest effective dose [HC-PM].", "Liver and blood tests occasionally; kidney tests long term [HC-PM]."],
  local: notBT("Fluphenazine decanoate is the usual depot alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [HC("PIPORTIL L4 (pipotiazine palmitate injection), sanofi-aventis Canada", "https://pdf.hres.ca/dpd_pm/00014620.PDF", "revised 31 Oct 2011"), NEML_SRC],
  dose: { tagline: "Monthly depot phenothiazine for chronic schizophrenia — start 50–100 mg IM, usual 75–150 mg every 4 weeks.",
    adult: [{ ind: "Chronic schizophrenia (maintenance)", text: "50–100 mg IM to start; 75–150 mg every 4 weeks (range 25–250 mg)." }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

/*NEXT*/
})();
