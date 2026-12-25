/* Clinical Disease Guide — Drug monograph database, batch CU-72 (12 Dec 2026): abarelix, beractant, poractant alfa, calfactant, onabotulinumtoxinA.
   Sources: last FDA labels (Drugs@FDA), UK SmPCs, Health Canada monographs, EMA product information — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-72 scope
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
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("abarelix", {
  inn: "Abarelix", atc: "L02BX01", cls: "GnRH antagonist (synthetic decapeptide)", risk: "Standard",
  linked: ["degarelix", "goserelin", "bicalutamide"],
  forms: ["Powder for injectable suspension: 100 mg abarelix per dose (IM depot) [FDA].", DISC],
  moa: "Blocks pituitary GnRH receptors, suppressing LH/FSH and testosterone without an initial surge [UNVERIFIED-KNOWLEDGE].",
  pk: ["Slow IM absorption: peak 43.4 ng/mL at ~3 days; half-life 13.2 ± 3.2 days [FDA].", "96–99% protein bound; CYP450 not known to be involved [FDA]."],
  ind: { adult: ["Palliative treatment of advanced symptomatic prostate cancer when LHRH agonists are not appropriate and surgical castration is refused, with risk of neurological compromise, ureteral/bladder outlet obstruction, or severe bone pain despite narcotics [FDA]."], paed: ["Not indicated [FDA]."] },
  adult: [["Prostate cancer (palliative)", "100 mg IM into the buttock on days 1, 15 and 29, then every 4 weeks [FDA]."], ["Response", "Check serum total testosterone just before the day-29 dose and every 8 weeks thereafter; effectiveness beyond 12 months not established [FDA]."], ["Restricted", "Only physicians enrolled in the Plenaxis PLUS programme; observe 30 min after each injection [FDA]."]],
  paed: { tiers: ["Not indicated [FDA]."], transition: "Men only.", calcNote: "Fixed 100 mg schedule." },
  adj: { preg: "Not indicated in women; may cause fetal harm [FDA].", other: "Effectiveness falls more in men > 225 lb (102 kg) — monitor testosterone closely [FDA]. Weigh QT risk if baseline QTc > 450 ms or with class IA/III antiarrhythmics [FDA]." },
  tox: { human: "Maximum tolerated dose not determined; no accidental overdose reported (max studied 150 mg) [FDA].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity to any component [FDA].", "Women and children [FDA]."],
  ae: { common: ["Hot flushes, sleep disturbance (79%), breast enlargement (44%) [FDA]."], serious: ["Immediate-onset systemic allergic reactions with hypotension/syncope (cumulative risk rises with duration) [FDA]", "Loss of testosterone suppression over time [FDA]", "QT prolongation; transaminase rise; bone loss [FDA]"] },
  monitor: ["Observe ≥ 30 min after each injection [FDA].", "Testosterone before day 29 and every 8 weeks; transaminases at baseline and periodically [FDA]."],
  local: notBT(),
  calc: [
    { drug: "abarelix", indication_id: "adult", label: "Advanced prostate cancer — 100 mg IM (days 1, 15, 29, then every 4 weeks)", route: "IM", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Whole dose", flags: ["Days 1, 15, 29, then every 4 weeks", "Observe 30 min (anaphylaxis)", "Restricted programme"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PLENAXIS (abarelix for injectable suspension) — NDA021320, label Dec 2003 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/21320_plenaxis_lbl.pdf"], NEML_SRC],
  dose: { tagline: "GnRH antagonist for palliative advanced prostate cancer — 100 mg IM days 1, 15, 29 then 4-weekly; anaphylaxis risk (US-discontinued).",
    boxedTitle: "Immediate-onset systemic allergic reactions; restricted programme",
    boxed: "Immediate-onset systemic allergic reactions, some resulting in hypotension and syncope, have occurred after administration of Plenaxis. These immediate-onset reactions have been reported to occur following any administration of Plenaxis, including after the initial dose. The cumulative risk of such a reaction increases with the duration of treatment. Following each injection of Plenaxis, patients should be observed for at least 30 minutes in the office and in the event of an allergic reaction, managed appropriately. Only physicians who have enrolled in the Plenaxis PLUS Program (Plenaxis User Safety Program), based on their attestation of qualifications and acceptance of prescribing responsibilities, may prescribe Plenaxis. Plenaxis is indicated for the palliative treatment of men with advanced symptomatic prostate cancer, in whom LHRH agonist therapy is not appropriate and who refuse surgical castration, and have one or more of the following: (1) risk of neurological compromise due to metastases, (2) ureteral or bladder outlet obstruction due to local encroachment or metastatic disease, or (3) severe bone pain from skeletal metastases persisting on narcotic analgesia. The effectiveness of Plenaxis in suppressing serum testosterone to castrate levels decreases with continued dosing in some patients. Effectiveness beyond 12 months has not been established. Treatment failure can be detected by measuring serum total testosterone concentrations just prior to administration on Day 29 and every 8 weeks thereafter. [FDA]",
    adult: [{ ind: "Advanced symptomatic prostate cancer (palliative)", text: "100 mg IM days 1, 15, 29, then every 4 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not indicated." }] }
});

const SURF_ADJ = { other: "Oxygenation and lung compliance can change rapidly — reassess oxygen and ventilator settings frequently [FDA]." };
FDB_M("beractant", {
  inn: "Beractant", atc: "R07AA02", cls: "Natural (bovine lung extract) pulmonary surfactant", risk: "Standard",
  linked: ["poractant-alfa", "calfactant"],
  forms: ["Intratracheal suspension 25 mg phospholipids/mL (4 mL and 8 mL vials) [FDA]."],
  moa: "Replaces deficient surfactant, lowering alveolar surface tension [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally in the lung [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Prevention and rescue treatment of respiratory distress syndrome (RDS) in premature infants [FDA]."] },
  adult: [["—", "Neonatal product only [NEP]."]],
  paed: { tiers: ["Each dose 100 mg phospholipids/kg birth weight (4 mL/kg) intratracheally via a 5 French end-hole catheter [FDA].", "Prevention: first dose as soon as possible, preferably within 15 min of birth; rescue: preferably by 8 h of age [FDA].", "Up to 4 doses in the first 48 h, no more often than every 6 h, if respiratory distress continues [FDA]."], transition: "Premature infants only.", calcNote: "4 mL/kg birth weight per dose." },
  adj: SURF_ADJ,
  tox: { human: "Not reported; animal data suggest airway obstruction [FDA].", animal: LD, manage: "Symptomatic; transient rales need no action [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["During dosing: transient bradycardia (11.9% of doses), oxygen desaturation (9.8%) [FDA]."], serious: ["Endotracheal tube reflux/obstruction; rapid changes in oxygenation [FDA]"] },
  monitor: ["Oxygen saturation and heart rate during dosing; blood gases after [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Surfactant is used in NICUs per local availability [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "beractant", indication_id: "neo", label: "RDS, premature infants — 4 mL/kg birth weight per dose", route: "Intratracheal", population: NEO,
      basis: "mg_per_kg", dose: { value: 4, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.1 mL", flags: ["Use birth weight", "Up to 4 doses in 48 h, ≥ 6 h apart", "= 100 mg phospholipids/kg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("SURVANTA (beractant) intratracheal suspension — AbbVie", "7ef9e3a5-fc39-4ae1-0dad-6b47a1684635", "2020-10-15"), NEML_SRC],
  dose: { tagline: "Bovine surfactant for preterm RDS — 4 mL/kg birth weight intratracheally, up to 4 doses in 48 h (≥ 6 h apart).",
    adult: [{ ind: "—", text: "Neonatal use only." }],
    child: [{ ind: "RDS prevention / rescue (premature infants)", text: "4 mL/kg (100 mg phospholipid/kg) per dose; ≤ 4 doses in 48 h.", calc: ["neo"] }] }
});

FDB_M("poractant-alfa", {
  inn: "Poractant alfa", atc: "R07AA02", cls: "Natural (porcine lung) pulmonary surfactant", risk: "Standard",
  linked: ["beractant", "calfactant"],
  forms: ["Intratracheal suspension 80 mg/mL: 120 mg/1.5 mL and 240 mg/3 mL vials [FDA]."],
  moa: "Replaces deficient surfactant [UNVERIFIED-KNOWLEDGE].",
  pk: ["No human PK studies; acts at the alveolar surface [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Rescue treatment of RDS in premature infants, reducing mortality and pneumothoraces [FDA]."] },
  adult: [["—", "Neonatal product only [NEP]."]],
  paed: { tiers: ["Initial 2.5 mL/kg birth weight intratracheally (2 aliquots via 5 Fr catheter, or single bolus via dual-lumen tube) [FDA].", "Up to 2 repeat doses of 1.25 mL/kg about every 12 h if RDS persists; maximum total 5 mL/kg [FDA]."], transition: "Premature infants only.", calcNote: "Initial 2.5 mL/kg; repeats 1.25 mL/kg." },
  adj: SURF_ADJ,
  tox: { human: "None reported [FDA].", animal: LD, manage: "Aspirate as much suspension as possible; supportive care [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Bradycardia, hypotension, endotracheal tube blockage, oxygen desaturation [FDA]."], serious: ["Rapid changes in oxygenation/compliance [FDA]"] },
  monitor: ["Frequent clinical and blood gas assessment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "poractant-alfa", indication_id: "init", label: "RDS rescue — initial 2.5 mL/kg birth weight", route: "Intratracheal", population: NEO,
      basis: "mg_per_kg", dose: { value: 2.5, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.1 mL", flags: ["Use birth weight", "Max total 5 mL/kg incl. repeats"], sources: ["FDA"] },
    { drug: "poractant-alfa", indication_id: "repeat", label: "RDS rescue — repeat 1.25 mL/kg (up to 2, ~12 h apart)", route: "Intratracheal", population: NEO,
      basis: "mg_per_kg", dose: { value: 1.25, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.1 mL", flags: ["Up to 2 repeat doses", "Max total 5 mL/kg"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("CUROSURF (poractant alfa) intratracheal suspension — Chiesi USA", "99bef307-00bd-4379-9f45-ede1380e74d4", "2025-12-10"), NEML_SRC],
  dose: { tagline: "Porcine surfactant for preterm RDS rescue — 2.5 mL/kg, then up to two 1.25 mL/kg doses 12 h apart (max 5 mL/kg).",
    adult: [{ ind: "—", text: "Neonatal use only." }],
    child: [{ ind: "RDS rescue — initial", text: "2.5 mL/kg birth weight.", calc: ["init"] }, { ind: "RDS rescue — repeat", text: "1.25 mL/kg, up to 2 doses ~12 h apart.", calc: ["repeat"] }] }
});

FDB_M("calfactant", {
  inn: "Calfactant", atc: "R07AA02", cls: "Natural (calf lung lavage) pulmonary surfactant", risk: "Standard",
  linked: ["beractant", "poractant-alfa"],
  forms: ["Intratracheal suspension 35 mg/mL: 105 mg/3 mL and 210 mg/6 mL vials [FDA]."],
  moa: "Replaces deficient surfactant [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally in the lung [FDA]."],
  ind: { adult: ["Not applicable [NEP]."], paed: ["Reduce the risk of RDS in preterm neonates < 29 weeks at risk [FDA].", "Rescue treatment of RDS in preterm neonates ≤ 72 h old who need intubation [FDA]."] },
  adult: [["—", "Neonatal product only [NEP]."]],
  paed: { tiers: ["3 mL/kg birth weight intratracheally (two 1.5 mL/kg aliquots via side-port adapter) [FDA].", "Every 12 h, up to 3 doses in total; prophylaxis within 30 min of birth [FDA]."], transition: "Preterm neonates only.", calcNote: "3 mL/kg per dose." },
  adj: SURF_ADJ,
  tox: { human: "Not described [NEP].", animal: LD, manage: "Aspirate suspension; supportive care [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Cyanosis, bradycardia, airway obstruction, reflux into the tube during dosing [FDA]."], serious: ["Intraventricular haemorrhage and periventricular leukomalacia reported [FDA]"] },
  monitor: ["Frequent monitoring of oxygenation and ventilation [FDA]."],
  local: notBT(),
  calc: [
    { drug: "calfactant", indication_id: "neo", label: "RDS prevention / rescue — 3 mL/kg birth weight every 12 h (max 3 doses)", route: "Intratracheal", population: NEO,
      basis: "mg_per_kg", dose: { value: 3, unit: "mL", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest 0.1 mL", flags: ["Use birth weight", "Two aliquots of 1.5 mL/kg", "Up to 3 doses"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("INFASURF (calfactant) intratracheal suspension — ONY Biotech", "315c128a-272d-4c57-bfbe-1a8b3402af08", "2026-10-29"), NEML_SRC],
  dose: { tagline: "Calf surfactant for preterm RDS — 3 mL/kg birth weight every 12 h, up to 3 doses; prophylaxis < 29 weeks within 30 min.",
    adult: [{ ind: "—", text: "Neonatal use only." }],
    child: [{ ind: "RDS prevention / rescue", text: "3 mL/kg per dose every 12 h, max 3 doses.", calc: ["neo"] }] }
});

FDB_M("onabotulinumtoxina", {
  inn: "OnabotulinumtoxinA (botulinum toxin type A)", atc: "M03AX01", cls: "Acetylcholine release inhibitor (neurotoxin)", risk: "Standard",
  linked: ["incobotulinumtoxina", "rimabotulinumtoxinb", "letibotulinumtoxina", "baclofen", "mirabegron"],
  forms: ["Powder for injection 100 Units (and 200 Units) vials; reconstitute with preservative-free 0.9% saline [FDA]."],
  moa: "Blocks acetylcholine release at the neuromuscular junction (chemical denervation) [FDA].",
  pk: ["Local effect; units are not interchangeable with other botulinum toxin products [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Overactive bladder; neurogenic detrusor overactivity [FDA].", "Chronic migraine prophylaxis (≥ 15 headache days/month) [FDA].", "Upper/lower limb spasticity; cervical dystonia; severe axillary hyperhidrosis; blepharospasm and strabismus (≥ 12 y) [FDA]."], paed: ["Spasticity from 2 years; NDO from 5 years; blepharospasm/strabismus from 12 years [FDA]."] },
  adult: [["Overactive bladder", "100 Units intradetrusor (maximum dose) [FDA]."], ["Chronic migraine", "155 Units IM as 5 Units per site across 7 head/neck muscle areas [FDA]."], ["Axillary hyperhidrosis", "50 Units intradermally per axilla [FDA]."], ["Adult lower limb spasticity", "300–400 Units divided among 5 muscles [FDA]."], ["Cumulative maximum", "Adults ≤ 400 Units in a 3-month interval [FDA]."]],
  paed: { tiers: ["Upper limb spasticity: 3–6 Units/kg divided among muscles; max 6 Units/kg or 200 Units, whichever is lower [FDA].", "Lower limb spasticity: 4–8 Units/kg; max 8 Units/kg or 300 Units, whichever is lower [FDA].", "Total per 3 months: lower of 10 Units/kg or 340 Units [FDA]."], transition: "Adult doses in adults.", calcNote: "Weight-based paediatric spasticity blocks; adult fixed doses by indication." },
  adj: { other: "Not interchangeable with other botulinum toxins (units differ) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Signs may be delayed: generalised weakness, ptosis, dysphagia, respiratory compromise [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Monitor for days; supportive/respiratory care; consider antitoxin early [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any botulinum toxin product [FDA].", "Infection at the injection site [FDA].", "Intradetrusor use with urinary tract infection, or urinary retention / PVR > 200 mL without clean intermittent catheterisation [FDA]."],
  ae: { common: ["Injection-site pain; UTI and urinary retention (bladder use); neck pain, headache (migraine) [UNVERIFIED-KNOWLEDGE]."], serious: ["Distant spread of toxin: dysphagia, breathing difficulty, death [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Swallowing and breathing problems in the weeks after injection [FDA].", "Post-void residual after bladder injection [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "onabotulinumtoxina", indication_id: "ped_upper", label: "Paediatric upper limb spasticity (≥ 2 y) — 3–6 Units/kg (max 200 Units)", route: "IM", population: pop(24, 215, null, null),
      basis: "mg_per_kg", dose: { value: 3, value_max: 6, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 200, unit: "Units" }, weight_basis: "actual",
      formulations: [], rounding: "Whole Units", flags: ["Divided among affected muscles", "≤ 10 Units/kg or 340 Units per 3 months overall"], sources: ["FDA"] },
    { drug: "onabotulinumtoxina", indication_id: "ped_lower", label: "Paediatric lower limb spasticity (≥ 2 y) — 4–8 Units/kg (max 300 Units)", route: "IM", population: pop(24, 215, null, null),
      basis: "mg_per_kg", dose: { value: 4, value_max: 8, unit: "Units", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 300, unit: "Units" }, weight_basis: "actual",
      formulations: [], rounding: "Whole Units", flags: ["Divided among affected muscles", "≤ 10 Units/kg or 340 Units per 3 months overall"], sources: ["FDA"] }
  ],
  sources: [FDA("BOTOX (onabotulinumtoxinA) for injection — Allergan", "a6f42753-d31e-4b23-8da0-4b990fee4b38", "2026-02-02"), NEML_SRC],
  dose: { tagline: "Botulinum toxin A — OAB 100 U, chronic migraine 155 U, hyperhidrosis 50 U/axilla; children spasticity 3–8 U/kg; distant-spread warning.",
    boxedTitle: "Distant spread of toxin effect",
    boxed: "Postmarketing reports indicate that the effects of BOTOX and all botulinum toxin products may spread from the area of injection to produce symptoms consistent with botulinum toxin effects. These may include asthenia, generalized muscle weakness, diplopia, ptosis, dysphagia, dysphonia, dysarthria, urinary incontinence and breathing difficulties. These symptoms have been reported hours to weeks after injection. Swallowing and breathing difficulties can be life threatening and there have been reports of death. The risk of symptoms is probably greatest in children treated for spasticity but symptoms can also occur in adults treated for spasticity and other conditions, particularly in those patients who have an underlying condition that would predispose them to these symptoms. In unapproved uses and in approved indications, cases of spread of effect have been reported at doses comparable to those used to treat cervical dystonia and spasticity and at lower doses. [FDA]",
    adult: [{ ind: "Overactive bladder", text: "100 Units intradetrusor." }, { ind: "Chronic migraine", text: "155 Units (5 Units × 31 sites)." }, { ind: "Axillary hyperhidrosis", text: "50 Units per axilla." }, { ind: "Lower limb spasticity", text: "300–400 Units; ≤ 400 Units per 3 months." }],
    child: [{ ind: "Upper limb spasticity (≥ 2 y)", text: "3–6 Units/kg; max 200 Units.", calc: ["ped_upper"] }, { ind: "Lower limb spasticity (≥ 2 y)", text: "4–8 Units/kg; max 300 Units.", calc: ["ped_lower"] }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-12 */
(function(){ const B = {"beractant":{"IN":[["Survanta","Abbott Healthcare Pvt Ltd","Survanta 25Mg Vial Of 8Ml Suspension For Injection"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/survanta-injection-8ml-748"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
