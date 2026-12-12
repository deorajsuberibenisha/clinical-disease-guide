/* Clinical Disease Guide — Drug monograph database, batch FX-87 (12 Dec 2026): metopimazine, morniflumate, naftazone, troxerutin, flubendazole.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-87 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";

FDB_M("metopimazine", {
  inn: "Metopimazine", atc: "A04AD05", cls: "Phenothiazine antiemetic (peripheral D2 antagonist)",
  linked: ["domperidone", "metoclopramide", "ondansetron"],
  forms: ["Capsules 15 mg; oral lyophilisate 7.5 mg; oral solution 0.1%; suppository 5 mg; injection 10 mg/mL (Vogalene, Vogalib) [EU-SmPC]."],
  moa: "Dopamine D2 antagonist antiemetic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Risk of accumulation in renal or hepatic impairment [EU-SmPC]."],
  ind: { adult: ["Symptomatic treatment of nausea and vomiting [EU-SmPC]."], paed: ["6–12 years and ≥ 15 kg: capsules max 15 mg/day; younger children — solution, suppository or lyophilisate [EU-SmPC]."] },
  adult: [["Adults and > 12 y", "15–30 mg a day: 1 capsule per dose up to twice daily, 15 min before meals, ≥ 4–6 h apart [EU-SmPC]."], ["Duration", "Stop when symptoms resolve; max 5 days [EU-SmPC]."]],
  paed: { tiers: ["6–12 years, ≥ 15 kg: max 15 mg/day (1 capsule) [EU-SmPC].", "< 6 years: not capsules — use solution 0.1%, 5 mg suppository or 7.5 mg lyophilisate [EU-SmPC]."], transition: "Adult dose from 12 years.", calcNote: "Fixed-dose calculator (capsules)." },
  adj: { renal: "Caution — accumulation [EU-SmPC].", hepatic: "Caution — accumulation [EU-SmPC].", preg: "Can be used if needed (> 11,000 first-trimester exposures without excess malformation or miscarriage); caution in breast-feeding [EU-SmPC].", other: "Alcohol and sedatives [EU-SmPC]." },
  tox: { human: "At 5× dose: CNS depression, hypotonia, hypotension; no deaths reported [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity; angle-closure glaucoma risk; urinary retention from urethroprostatic disorders [EU-SmPC]."],
  ae: { common: ["Sedation, somnolence (rare) [EU-SmPC]."], serious: ["Acute dystonia (torticollis, oculogyric crisis, trismus) [EU-SmPC]", "Hypersensitivity incl. angioedema [EU-SmPC]", "Orthostatic hypotension in elderly [EU-SmPC]"] },
  monitor: ["Elderly: sedation and hypotension [EU-SmPC]."],
  local: notBT("Metoclopramide or ondansetron instead [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "metopimazine", indication_id: "adult", label: "Nausea / vomiting — 15 mg up to twice daily before meals (adult & > 12 y; max 5 days)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 15, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 15, unit: "mg" }], rounding: "Whole capsule", flags: ["Max 5 days", "≥ 4–6 h between doses"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Vogalene 15 mg, gélule (France) — RCP, translated from French", BU("69503737"), BD), NEML_SRC],
  dose: { tagline: "French over-the-counter-style antiemetic — 15 mg up to twice daily for ≤ 5 days.",
    cautionTitle: "Short course only",
    caution: "Stop treatment as soon as symptoms disappear; the maximum recommended duration is 5 days. Do not use with risk of angle-closure glaucoma or urinary retention [EU-SmPC, translated].",
    adult: [{ ind: "Nausea / vomiting", text: "15 mg OD–BD, max 30 mg/day.", calc: ["adult"] }],
    child: [{ ind: "6–12 y (≥ 15 kg)", text: "Max 15 mg/day; under 6 use liquid, suppository or lyophilisate." }] }
});

FDB_M("morniflumate", {
  inn: "Morniflumate (niflumic acid ester)", atc: "M01AX22", cls: "Fenamate-type NSAID (rectal, paediatric)",
  linked: ["ibuprofen", "naproxen"],
  forms: ["Scored suppository 400 mg (Nifluril Enfants); related adult product Nifluril 250 mg capsule contains niflumic acid [EU-SmPC]."],
  moa: "Prodrug of niflumic acid — COX inhibition [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Not for adults (paediatric product) [EU-SmPC]."], paed: ["6 months–12 years: juvenile rheumatoid arthritis; pain in ENT and dental inflammation [EU-SmPC]."] },
  adult: [["—", "Paediatric product only; adults use niflumic acid capsules 250 mg, 750–1000 mg/day (max 1500) [EU-SmPC]."]],
  paed: { tiers: ["6–30 months: ½ suppository (200 mg) twice daily [EU-SmPC].", "30 months–12 years: 1 suppository (400 mg) per 10 kg per day, max 3 a day [EU-SmPC].", "ENT/dental use: max 4–5 days; keep rectal use as short as possible [EU-SmPC]."], transition: "From 12 years: niflumic acid capsules.", calcNote: "Calculator: 6–30 months 200 mg twice daily; 30 months–12 y 40 mg/kg/day as 2 doses." },
  adj: { renal: "Severe impairment contraindicated [EU-SmPC].", hepatic: "Severe impairment contraindicated [EU-SmPC].", preg: "Contraindicated from 24 weeks; avoid before unless essential [EU-SmPC].", other: "Contraindicated with mifamurtide [EU-SmPC]." },
  tox: { human: "Usually mild: GI irritation, drowsiness, headache; reversible glomerulonephritis after 7.5 g niflumic acid [EU-SmPC].", animal: LD, manage: "Symptomatic [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; NSAID/aspirin allergy or asthma; prior NSAID GI bleed/perforation; active or recurrent peptic ulcer; severe hepatic, renal or heart failure; recent proctitis or rectal bleeding; with mifamurtide; under 6 months; pregnancy from 24 weeks [EU-SmPC]."],
  ae: { common: ["GI upset; local rectal irritation [UNVERIFIED-KNOWLEDGE]."], serious: ["Asthma attacks in aspirin-sensitive patients [EU-SmPC]", "Anaphylaxis, angioedema [EU-SmPC]", "Thrombocytopenia (rare) [EU-SmPC]"] },
  monitor: ["Lowest dose for the shortest time [EU-SmPC]."],
  local: notBT("Ibuprofen is the NEML paediatric NSAID [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "morniflumate", indication_id: "infant", label: "6–30 months — ½ suppository (200 mg) twice daily", route: "PR", population: pop(6, 30, null, null),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "suppository", strength: 400, unit: "mg" }], rounding: "Half suppository", flags: ["ENT use ≤ 4–5 days"], sources: ["EU-SmPC"] },
    { drug: "morniflumate", indication_id: "child", label: "30 months–12 y — 400 mg per 10 kg per day (shown as 2 doses; max 3 suppositories/day)", route: "PR", population: pop(30, 144, null, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "kg" }, interval_h: 12, caps: { max_single: 600, max_daily: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "suppository", strength: 400, unit: "mg" }], rounding: "Nearest half suppository (200 mg)", flags: ["Shortest possible rectal course"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Nifluril Enfants 400 mg, suppositoire sécable (France) — RCP, translated from French", BU("68820460"), BD), EU("Nifluril 250 mg, gélule (niflumic acid, France) — RCP, translated", BU("66085510"), BD), NEML_SRC],
  dose: { tagline: "Paediatric NSAID suppository from France — 200 mg twice daily under 30 months; 400 mg per 10 kg/day above.",
    cautionTitle: "NSAID and pregnancy",
    caution: "From the start of the 6th month of pregnancy (24 weeks of amenorrhoea) any use, even a single dose, is contraindicated; a single dose from 24 weeks warrants fetal cardiac and renal ultrasound [EU-SmPC, translated].",
    adult: [{ ind: "—", text: "Children only." }],
    child: [{ ind: "6–30 months", text: "200 mg BD.", calc: ["infant"] }, { ind: "30 m–12 y", text: "400 mg per 10 kg per day (max 1200 mg).", calc: ["child"] }] }
});

FDB_M("naftazone", {
  inn: "Naftazone", atc: "C05CX02", cls: "Capillary-stabilising venotonic",
  linked: ["diosmin"],
  forms: ["Tablets 30 mg (Etioven) [EU-SmPC]."],
  moa: "Vasculoprotector acting on capillaries [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Symptoms of venous-lymphatic insufficiency (heavy legs, pain, restless legs on lying down) [EU-SmPC]."], paed: ["Not established under 18 [EU-SmPC]."] },
  adult: [["Usual", "30 mg once daily at midday [EU-SmPC]."]],
  paed: { tiers: ["Not established [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Caution [EU-SmPC].", hepatic: "Severe impairment — caution [EU-SmPC].", preg: "Only if necessary; breast-feeding not advised [EU-SmPC]." },
  tox: { human: "None reported [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Occasional mild digestive upset [EU-SmPC]."], serious: ["None listed [EU-SmPC]"] },
  monitor: ["Symptomatic only [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Compression and leg elevation [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "naftazone", indication_id: "adult", label: "Venous insufficiency — 30 mg once daily at midday (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 30, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }], rounding: "Whole tablet", flags: ["Symptomatic treatment"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Etioven 30 mg, comprimé (France) — RCP, translated from French", BU("60073451"), BD), NEML_SRC],
  dose: { tagline: "Venotonic for heavy, painful legs — 30 mg once daily.",
    cautionTitle: "Caution", caution: "Caution is required in severe hepatic insufficiency and in renal insufficiency [EU-SmPC, translated].",
    adult: [{ ind: "Venous insufficiency", text: "30 mg OD midday.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("troxerutin", {
  inn: "Troxerutin", atc: "C05CA04", cls: "Flavonoid venotonic (rutoside)",
  linked: ["diosmin", "naftazone"],
  forms: ["Sachet 3500 mg powder; oral solution 3500 mg/7 mL (Veinamitol) [EU-SmPC]."],
  moa: "Raises venous tone and reduces capillary permeability [EU-SmPC].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Venous-lymphatic insufficiency symptoms; functional signs of acute haemorrhoids [EU-SmPC]."], paed: ["Not stated [NEP]."] },
  adult: [["Usual", "1 sachet (3500 mg) a day in water, preferably with a meal [EU-SmPC]."], ["Haemorrhoids", "Short course; examine if not settling quickly [EU-SmPC]."]],
  paed: { tiers: ["Not stated [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Must not be used in pregnancy; not advised in breast-feeding [EU-SmPC]." },
  tox: { human: "Not applicable [EU-SmPC].", animal: LD, manage: "—" },
  contra: ["None listed [EU-SmPC]."],
  ae: { common: ["Rare nausea; mannitol — diarrhoea [EU-SmPC]."], serious: ["None listed [EU-SmPC]"] },
  monitor: ["Haemorrhoids not settling → proctological examination [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "troxerutin", indication_id: "adult", label: "Venous insufficiency / haemorrhoids — 3500 mg sachet once daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 3500, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 3500, max_daily: 3500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "sachet", strength: 3500, unit: "mg" }], rounding: "Whole sachet", flags: ["Not in pregnancy"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Veinamitol 3500 mg, poudre en sachet (France) — RCP, translated from French", BU("65529777"), BD), NEML_SRC],
  dose: { tagline: "Flavonoid venotonic for heavy legs and haemorrhoid flares — one 3.5 g sachet daily.",
    cautionTitle: "Haemorrhoids", caution: "In a haemorrhoid flare this product does not replace specific treatment of other anal diseases; treatment should be short and, if symptoms do not settle quickly, a proctological examination is needed [EU-SmPC, translated].",
    adult: [{ ind: "Venous / haemorrhoids", text: "1 sachet OD with a meal.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not stated." }] }
});

FDB_M("flubendazole", {
  inn: "Flubendazole", atc: "P02CA05", cls: "Benzimidazole anthelmintic",
  linked: ["mebendazole", "albendazole", "pyrantel"],
  forms: ["Tablets 100 mg (chewable); oral suspension 2% (Fluvermal) [EU-SmPC]."],
  moa: "Benzimidazole tubulin inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Pinworm (enterobiasis), ascariasis, trichuriasis, hookworm [EU-SmPC]."], paed: ["Same doses as adults; suspension for young children [EU-SmPC]."] },
  adult: [["Pinworm", "100 mg single dose; repeat after 15–20 days; treat household and enforce hygiene [EU-SmPC]."], ["Ascaris, Trichuris, hookworm", "100 mg morning and evening for 3 days [EU-SmPC]."]],
  paed: { tiers: ["Same as adults [EU-SmPC].", "Under 1 year: only if worms significantly affect nutrition or growth [EU-SmPC]."], transition: "Same dose.", calcNote: "Fixed-dose calculators." },
  adj: { preg: "Not recommended (rat teratogenicity); avoid breast-feeding [EU-SmPC]." },
  tox: { human: "Cramps, nausea, vomiting, diarrhoea; massive prolonged doses (hydatid) — reversible liver injury, blood dyscrasias [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Abdominal pain, nausea [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["No fasting or purge needed [EU-SmPC]."],
  local: notBT("Albendazole or mebendazole from the NEML [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "flubendazole", indication_id: "pinworm", label: "Pinworm — 100 mg single dose, repeat in 15–20 days (adult and child)", route: "PO", population: pop(12, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 100, max_daily: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }, { form: "suspension", strength: 20, unit: "mg/mL" }], rounding: "1 tablet or 5 mL", flags: ["Single dose — repeat after 15–20 days", "Treat household"], sources: ["EU-SmPC"] },
    { drug: "flubendazole", indication_id: "nematode", label: "Ascaris / whipworm / hookworm — 100 mg twice daily for 3 days (adult and child)", route: "PO", population: pop(12, null, null, null),
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 100, unit: "mg" }, { form: "suspension", strength: 20, unit: "mg/mL" }], rounding: "1 tablet or 5 mL", flags: ["3 days"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Fluvermal, comprimé (France) — RCP, translated from French", BU("60968336"), BD), NEML_SRC],
  dose: { tagline: "Benzimidazole wormer — 100 mg once for pinworm (repeat at 2–3 weeks) or twice daily for 3 days.",
    cautionTitle: "Pregnancy and infants", caution: "Not recommended in pregnancy or in women of childbearing potential without contraception. In children under 1 year give only if worms significantly affect nutrition and growth [EU-SmPC, translated].",
    adult: [{ ind: "Pinworm", text: "100 mg once, repeat in 15–20 days.", calc: ["pinworm"] }, { ind: "Other worms", text: "100 mg BD × 3 days.", calc: ["nematode"] }],
    child: [{ ind: "Same doses", text: "Suspension 2% (5 mL = 100 mg) for young children." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
