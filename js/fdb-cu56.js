/* Clinical Disease Guide — Drug monograph database, batch CU-56 (11 Dec 2026): varicella vaccine live (Oka/Merck), COVID-19 mRNA vaccine, sodium pertechnetate Tc 99m, helium, procaine.
   Sources: US FDA labels / SPL (DailyMed set IDs). Procaine: last US label (Novocain, 2007; product discontinued).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-56 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("varicella-zoster-virus-vaccine-live-oka-merck-strain", {
  inn: "Varicella vaccine, live (Oka/Merck)", atc: "J07BK01", cls: "Live attenuated viral vaccine", risk: "Standard",
  linked: ["varicella-zoster-immune-globulin"],
  forms: ["Lyophilised vaccine + sterile diluent; one dose ≈ 0.5 mL after reconstitution (Varivax) [FDA]."],
  moa: "Live attenuated varicella-zoster virus induces active immunity [FDA].",
  pk: ["SC or IM [FDA].", "Use syringes free of preservatives, antiseptics and detergents — they can inactivate the virus [FDA]."],
  ind: { adult: ["Active immunisation against varicella from 12 months of age [FDA]."], paed: ["From 12 months; no data < 12 months [FDA]."] },
  adult: [["≥ 13 y and adults", "Two 0.5 mL doses at least 4 weeks apart [FDA]."]],
  paed: { tiers: ["12 months–12 y: dose 1 at 12–15 months (any time to 12 y), dose 2 at 4–6 y [FDA].", "≥ 3 months between varicella-containing vaccine doses; ≥ 1 month after a measles-containing vaccine unless given the same day [FDA]."], transition: "13 y and over: 2 doses ≥ 4 weeks apart.", calcNote: "Fixed 0.5 mL." },
  adj: { immuno: "Contraindicated in immunodeficiency or immunosuppression (disseminated vaccine-strain disease reported) [FDA].", preg: "Contraindicated in pregnancy; avoid pregnancy for 3 months after [FDA].", other: "No immune globulins or blood products at the same time [FDA]. No aspirin for 6 weeks after in ages 12 months–17 y (Reye syndrome) [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Severe allergy to any component incl. neomycin and gelatin, or to a previous varicella vaccine [FDA].", "Immunosuppression [FDA].", "Febrile illness > 38.5 °C [FDA].", "Active untreated tuberculosis [FDA].", "Pregnancy [FDA]."],
  ae: { common: ["Fever (children 14.7% ≥ 38.9 °C), injection-site complaints (19–24%) [FDA]."], serious: ["Varicella-like rash, local or generalised [FDA]", "Vaccine-virus transmission to susceptible contacts [FDA]"] },
  monitor: ["Avoid close contact with susceptible high-risk people (immunocompromised, non-immune pregnant women, some newborns) for up to 6 weeks if possible [FDA]."],
  local: notBT("Follow the Bhutan national immunisation schedule."),
  calc: [
    { drug: "varicella-zoster-virus-vaccine-live-oka-merck-strain", indication_id: "all", label: "Varicella vaccine — 0.5 mL SC or IM (2-dose series)", route: "SC/IM", population: pop(12, null, null, null),
      basis: "fixed", dose: { value: 0.5, unit: "mL", per: "dose" }, interval_h: null, caps: { max_single: 0.5, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole reconstituted vial",
      flags: ["12 m–12 y: 12–15 months and 4–6 years", "≥ 13 y: 2 doses ≥ 4 weeks apart", "Live vaccine — not in pregnancy or immunosuppression"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VARIVAX (varicella virus vaccine live) — US prescribing information, label 2026-08-06", CU_DM("524cf052-e90e-4595-af0a-608edbe9bd31")], NEML_SRC],
  dose: { tagline: "Live chickenpox vaccine — 0.5 mL, two doses (12–15 months and 4–6 years; ≥ 13 y 4 weeks apart).",
    adult: [{ ind: "Non-immune ≥ 13 y", text: "0.5 mL × 2, ≥ 4 weeks apart.", calc: ["all"] }],
    child: [{ ind: "12 months–12 y", text: "0.5 mL at 12–15 months and 4–6 years.", calc: ["all"] }] }
});

FDB_M("sars-cov-2-covid-19-vaccine-mrna-spike-protein", {
  inn: "COVID-19 vaccine, mRNA (2026–2027 formula)", atc: "J07BN01", cls: "mRNA vaccine (lipid nanoparticle)", risk: "Standard",
  linked: [],
  forms: ["Injectable suspension: 0.3 mL single dose — vials (5–11 y, blue cap) and prefilled syringes (≥ 12 y) (Comirnaty) [FDA]."],
  moa: "Nucleoside-modified mRNA encoding the SARS-CoV-2 spike protein induces immunity [FDA].",
  pk: ["IM only; prefilled syringe: use within 4 hours; do not shake [FDA]."],
  ind: { adult: ["Prevent COVID-19 in people ≥ 65 y, or 5–64 y with at least one condition putting them at high risk of severe COVID-19 [FDA]."], paed: ["5–17 y with a high-risk condition [FDA].", "< 5 y: not established [FDA]."] },
  adult: [["All eligible ages ≥ 5 y", "Single 0.3 mL IM dose; if previously vaccinated, at least 2 months after the last COVID-19 vaccine [FDA]."]],
  paed: { tiers: ["5–11 y (high risk): 0.3 mL from the vial [FDA].", "12–17 y (high risk): 0.3 mL prefilled syringe [FDA]."], transition: "Same 0.3 mL dose.", calcNote: "Fixed volume." },
  adj: { immuno: "Immune response may be diminished in immunocompromised people [FDA].", preg: "Pregnant people are at increased risk of severe COVID-19; no evidence of fetal harm in animal studies [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["Severe allergic reaction (e.g. anaphylaxis) to any component, or to a previous Pfizer-BioNTech COVID-19 vaccine dose [FDA]."],
  ae: { common: ["Injection-site pain (up to 90.5%), fatigue (77.5%), headache (75.5%), chills, myalgia, arthralgia, fever, injection-site swelling and redness [FDA]."], serious: ["Myocarditis and pericarditis, mostly within the first week; highest in males 12–24 y [FDA]", "Anaphylaxis [FDA]", "Syncope [FDA]"] },
  monitor: ["Treatment for anaphylaxis immediately available; precautions against injury from fainting [FDA]."],
  local: notBT("Follow national COVID-19 vaccination guidance."),
  calc: [
    { drug: "sars-cov-2-covid-19-vaccine-mrna-spike-protein", indication_id: "all", label: "COVID-19 mRNA vaccine — 0.3 mL IM single dose", route: "IM", population: pop(60, null, null, null),
      basis: "fixed", dose: { value: 0.3, unit: "mL", per: "dose" }, interval_h: null, caps: { max_single: 0.3, unit: "mL" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole dose",
      flags: ["≥ 65 y, or 5–64 y with a high-risk condition", "≥ 2 months after last COVID-19 vaccine", "5–11 y: blue-cap vial; ≥ 12 y: prefilled syringe"], sources: ["FDA"] }
  ],
  sources: [["FDA", "COMIRNATY (COVID-19 vaccine, mRNA) 2026–2027 formula — US prescribing information, label 2026-09-02", CU_DM("48c86164-de07-4041-b9dc-f2b5744714e5")], NEML_SRC],
  dose: { tagline: "mRNA COVID-19 vaccine — one 0.3 mL IM dose for ≥ 65 y or high-risk 5–64 y.",
    cautionTitle: "Myocarditis and pericarditis",
    caution: "Analyses of postmarketing data from use of authorized or approved mRNA COVID-19 vaccines, including COMIRNATY, have demonstrated increased risks of myocarditis and pericarditis, with onset of symptoms typically in the first week following vaccination. The observed risk has been highest in males 12 years through 24 years of age. [FDA]",
    adult: [{ ind: "≥ 65 y or high-risk", text: "0.3 mL IM once.", calc: ["all"] }],
    child: [{ ind: "5–17 y, high-risk", text: "0.3 mL IM once.", calc: ["all"] }] }
});

FDB_M("technetium-99mtc-pertechnetate", {
  inn: "Sodium pertechnetate Tc 99m", atc: "V09FX01", cls: "Diagnostic radiopharmaceutical (generator eluate)", risk: "Standard",
  linked: ["technetium-99mtc-sestamibi", "technetium-99mtc-exametazime", "technetium-99mtc-sulfur-colloid"],
  forms: ["Eluate from Tc 99m generator (Technelite); also the source for preparing other Tc 99m kits [FDA]."],
  moa: "Pertechnetate ion is trapped like iodide by thyroid and salivary glands; gamma emitter for imaging [UNVERIFIED-KNOWLEDGE].",
  pk: ["Usually IV; bladder instillation via catheter for cystography; micropipette for nasolacrimal imaging [FDA].", "Use eluate within 12 h of elution [FDA]."],
  ind: { adult: ["Thyroid, salivary gland, urinary bladder (direct isotopic cystography for reflux) and nasolacrimal drainage imaging [FDA]."], paed: ["Thyroid imaging and direct isotopic cystography [FDA]."] },
  adult: [["Vesico-ureteral imaging", "18.5–37 MBq (0.5–1 mCi) [FDA]."], ["Thyroid", "37–370 MBq (1–10 mCi) [FDA]."], ["Salivary glands", "37–185 MBq (1–5 mCi) [FDA]."], ["Nasolacrimal", "Max 3.7 MBq (100 µCi) [FDA]."]],
  paed: { tiers: ["Vesico-ureteral: 18.5–37 MBq [FDA].", "Thyroid: 2.22–2.96 MBq (60–80 µCi)/kg [FDA]."], transition: "Adult ranges for 70 kg.", calcNote: "Thyroid in children per kg; measure in a dose calibrator." },
  adj: { preg: "Only if clearly needed; elective scans ideally in the first ~10 days after menses [FDA].", other: "Excreted in breast milk — substitute formula feeding [FDA]." },
  tox: { human: "Radiation dose; cumulative exposure may raise cancer risk [FDA].", animal: LD, manage: "Hydration and voiding to reduce dose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None known [FDA]."],
  ae: { common: ["None common [NEP]."], serious: ["Allergic reactions including anaphylaxis (infrequent) [FDA]"] },
  monitor: ["Dose measured in a calibrator immediately before use; licensed users only [FDA]."],
  local: notBT("Available only in nuclear medicine units."),
  calc: [
    { drug: "technetium-99mtc-pertechnetate", indication_id: "thy_child", label: "Thyroid imaging, children — 2.22–2.96 MBq/kg", route: "IV", population: pop(0, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 2.22, value_max: 2.96, unit: "MBq", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 370, unit: "MBq" }, weight_basis: "actual",
      formulations: [], rounding: "Dose calibrator",
      flags: ["Not above adult thyroid range (37–370 MBq)", "Radiation risk higher in children"], sources: ["FDA"] },
    { drug: "technetium-99mtc-pertechnetate", indication_id: "thy_adult", label: "Thyroid imaging, adults — 37–370 MBq", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 37, value_max: 370, unit: "MBq", per: "dose" }, interval_h: null, caps: { max_single: 370, unit: "MBq" }, weight_basis: "NEP",
      formulations: [], rounding: "Dose calibrator", flags: ["Average 70 kg adult range"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TECHNELITE (technetium Tc 99m generator) — US prescribing information, label 2026-09-02", CU_DM("626f10b5-cdbf-45b9-9cba-59a3c15f98bf")], NEML_SRC],
  dose: { tagline: "Tc-99m pertechnetate for thyroid, salivary, bladder and tear-duct scans — thyroid 37–370 MBq (child 2.22–2.96 MBq/kg).",
    adult: [{ ind: "Thyroid", text: "37–370 MBq IV.", calc: ["thy_adult"] }, { ind: "Salivary", text: "37–185 MBq." }, { ind: "Cystography", text: "18.5–37 MBq intravesical." }],
    child: [{ ind: "Thyroid", text: "2.22–2.96 MBq/kg.", calc: ["thy_child"] }, { ind: "Cystography", text: "18.5–37 MBq." }] }
});

FDB_M("helium", {
  inn: "Helium (medical gas, USP)", atc: "V03AN03", cls: "Medical gas", risk: "Standard",
  linked: ["oxygen"],
  forms: ["Compressed helium USP cylinders; helium–oxygen mixtures also supplied [FDA]."],
  moa: "Low-density inert gas; in helium–oxygen mixtures it lowers airflow resistance [UNVERIFIED-KNOWLEDGE].",
  pk: ["Inhaled; inert and not metabolised [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Rx only — the label does not state indications; given under practitioner supervision [FDA].", "Helium–oxygen mixtures are used for upper-airway obstruction and severe airflow limitation [UNVERIFIED-KNOWLEDGE]."], paed: ["As adults, under supervision [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Use", "Only by or under the supervision of a practitioner experienced in helium administration; always with adequate oxygen [FDA] [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Specialist use only [UNVERIFIED-KNOWLEDGE]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Pure helium displaces oxygen — never give without oxygen [FDA]." },
  tox: { human: "Asphyxia by oxygen displacement [FDA].", animal: LD, manage: "Remove to fresh air; give oxygen; seek medical attention [FDA]." },
  contra: ["Label: administration may be hazardous or contraindicated — specialist use only [FDA]."],
  ae: { common: ["Voice change [UNVERIFIED-KNOWLEDGE]."], serious: ["Rapid suffocation (oxygen displacement) [FDA]", "Cylinder explosion if heated [FDA]"] },
  monitor: ["Oxygen saturation; inspired oxygen fraction [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "Helium, compressed USP — US medical gas label (nexAir), 2026-11-30", CU_DM("cb33fc07-e122-4f66-aa43-b659ee150150")], NEML_SRC],
  dose: { tagline: "Medical helium (usually helium–oxygen) — specialist use only; never without oxygen.",
    cautionTitle: "Gas under pressure; suffocation",
    caution: "WARNING! CONTAINS GAS UNDER PRESSURE; MAY EXPLODE IF HEATED. MAY DISPLACE OXYGEN AND CAUSE RAPID SUFFOCATION. WARNING: Administration of helium may be hazardous or contraindicated. For use only by or under the supervision of a licensed practitioner who is experienced in the use and administration of helium and is familiar with the indications, effects, dosages, methods, and frequency and duration of administration, and with the hazards, contraindications and side effects, and the precautions to be taken. [FDA]",
    adult: [{ ind: "—", text: "Specialist prescription only." }],
    child: [{ ind: "—", text: "Specialist prescription only." }] }
});

FDB_M("procaine", {
  inn: "Procaine hydrochloride", atc: "N01BA02", cls: "Ester local anaesthetic", risk: "Standard",
  linked: ["chloroprocaine", "lidocaine", "bupivacaine", "tetracaine"],
  forms: ["Injection 1% and 2% (Novocain; US product discontinued — last label 2007); contains acetone sodium bisulfite [FDA]."],
  moa: "Blocks sodium channels in nerve membranes; ester hydrolysed by plasma cholinesterase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Short-acting ester [UNVERIFIED-KNOWLEDGE].", "Aspirate before every injection [FDA]."],
  ind: { adult: ["Local or regional anaesthesia by infiltration (0.25–0.5%) and peripheral nerve block (0.5%, 1%, 2%) [FDA]."], paed: ["Local infiltration — max 15 mg/kg of 0.5% [FDA]."] },
  adult: [["Infiltration", "0.25% or 0.5% solution; 350–600 mg is generally a safe single total dose [FDA]."], ["Peripheral nerve block", "0.5% up to 200 mL, 1% up to 100 mL, or 2% up to 50 mL (2% usually only for 10–25 mL) [FDA]."], ["Ceiling", "Usual total dose per treatment should not exceed 1,000 mg; reduce in elderly, debilitated, cardiac or liver disease [FDA]."]],
  paed: { tiers: ["Local infiltration: max 15 mg/kg of a 0.5% solution [FDA]."], transition: "Adult limits.", calcNote: "Maximum (not target) dose by weight." },
  adj: { hepatic: "Reduce dose in liver disease [FDA].", other: "Elderly/debilitated/cardiac: reduce [FDA]. Large doses avoided in heart block [FDA]." },
  tox: { human: "CNS excitation then depression, cardiovascular collapse, acidosis, cardiac arrest from high plasma levels [FDA].", animal: LD, manage: "Airway, oxygen, ventilation; treat convulsions and circulatory depression [FDA]." },
  contra: ["Hypersensitivity to procaine, ester-type anaesthetics or para-aminobenzoic acid [FDA].", "Hypersensitivity to other components [FDA]."],
  ae: { common: ["Dose-related CNS and cardiovascular reactions [FDA]."], serious: ["Systemic toxicity, cardiac arrest [FDA]", "Sulfite allergic reactions incl. asthma [FDA]", "Allergic reactions; cross-sensitivity among esters [FDA]"] },
  monitor: ["Cardiovascular and respiratory signs and consciousness after each injection; resuscitation ready [FDA]."],
  local: notBT("Lidocaine per NEML."),
  calc: [
    { drug: "procaine", indication_id: "max_child", label: "MAXIMUM infiltration dose, children — 15 mg/kg (0.5%)", route: "local", population: pop(0, 215.999, null, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "0.5% (diluted)", strength: 5, unit: "mg/mL" }], rounding: "Do not exceed",
      flags: ["This is an upper limit, not a target", "Aspirate before injecting"], sources: ["FDA"] },
    { drug: "procaine", indication_id: "infil_adult", label: "Infiltration, adults — 350–600 mg safe single total (absolute usual max 1,000 mg)", route: "local", population: ADULT,
      basis: "fixed", dose: { value: 350, value_max: 600, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "0.5% (diluted)", strength: 5, unit: "mg/mL" }, { form: "1%", strength: 10, unit: "mg/mL" }], rounding: "Smallest effective dose",
      flags: ["Upper limits, not targets", "Reduce in elderly, cardiac or liver disease"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NOVOCAIN (procaine hydrochloride) injection — US prescribing information (Hospira), label 2007-04 (discontinued)", CU_DM("c80c810a-60e0-49bd-139c-95aec3a286fc")], NEML_SRC],
  dose: { tagline: "Ester local anaesthetic — infiltration 350–600 mg safe total (max 1,000 mg); children max 15 mg/kg.",
    cautionTitle: "Local anaesthetic toxicity",
    caution: "LOCAL ANESTHETICS SHOULD ONLY BE EMPLOYED BY CLINICIANS WHO ARE WELL VERSED IN DIAGNOSIS AND MANAGEMENT OF DOSE-RELATED TOXICITY AND OTHER ACUTE EMERGENCIES WHICH MIGHT ARISE FROM THE BLOCK TO BE EMPLOYED, AND THEN ONLY AFTER INSURING THE IMMEDIATE AVAILABILITY OF OXYGEN, OTHER RESUSCITATIVE DRUGS, CARDIOPULMONARY RESUSCITATIVE EQUIPMENT, AND THE PERSONNEL RESOURCES NEEDED FOR PROPER MANAGEMENT OF TOXIC REACTIONS AND RELATED EMERGENCIES. [FDA]",
    adult: [{ ind: "Infiltration", text: "350–600 mg; max 1,000 mg per treatment.", calc: ["infil_adult"] }],
    child: [{ ind: "Infiltration", text: "Max 15 mg/kg of 0.5%.", calc: ["max_child"] }] }
});

})();
