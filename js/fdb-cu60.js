/* Clinical Disease Guide — Drug monograph database, batch CU-60 (11 Dec 2026): diethylcarbamazine, levamisole, oxamniquine, diloxanide, benzyl benzoate.
   No current US label or UK SmPC: source = WHO Model Formulary 2008 (CONTROL.md hierarchy: WHO when no FDA label). Doses are WHO's; wording is ours.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-60 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const WMF = ["WHO-WMF", "WHO Model Formulary 2008 — World Health Organization (published 2009)", "https://iris.who.int/handle/10665/44053"];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const NOFDA = "No current US FDA label or UK SmPC; WHO Model Formulary 2008 used [WHO-WMF].";

FDB_M("diethylcarbamazine", {
  inn: "Diethylcarbamazine", atc: "P02CB02", cls: "Antifilarial (piperazine derivative)", risk: "Standard",
  linked: ["albendazole", "ivermectin"],
  forms: ["Tablets 50 mg, 100 mg (as dihydrogen citrate) [WHO-WMF].", NOFDA],
  moa: "Kills microfilariae and some adult filarial worms [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take after meals, preferably in divided doses [WHO-WMF]."],
  ind: { adult: ["Lymphatic filariasis (bancroftian, brugian) and occult filariasis [WHO-WMF].", "Loiasis treatment and prophylaxis [WHO-WMF].", "Visceral larva migrans [WHO-WMF]."], paed: ["Children: half the adult dose under 10 y [WHO-WMF]."] },
  adult: [["Bancroftian filariasis", "1 mg/kg on day 1, increased over 3 days to 6 mg/kg/day in divided doses after meals, total 12 days [WHO-WMF]."], ["Brugian filariasis", "Same build-up to 3–6 mg/kg/day for 6–12 days [WHO-WMF]."], ["Mass drug administration", "6 mg/kg (bancroftian) once a year in divided doses over 24 h, often with albendazole 400 mg [WHO-WMF]."], ["Occult filariasis", "8 mg/kg daily for 14 days [WHO-WMF]."], ["Loiasis", "1 mg/kg day 1, doubled on 2 successive days, then 2–3 mg/kg three times daily for 18 more days; prophylaxis 300 mg weekly [WHO-WMF]."]],
  paed: { tiers: ["> 10 y: adult mg/kg doses [WHO-WMF].", "< 10 y: half the adult dose [WHO-WMF]."], transition: "Adult mg/kg from 10 y.", calcNote: "mg/kg/day, halved under 10 y." },
  adj: { renal: "Reduce dose in renal impairment [WHO-WMF].", preg: "Contraindicated — delay until after delivery [WHO-WMF].", other: "Cardiac disease caution; delay during other severe acute illness [WHO-WMF]. Largely superseded by ivermectin where onchocerciasis co-exists [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Pregnancy [WHO-WMF]."],
  ae: { common: ["Headache, dizziness, drowsiness, nausea, vomiting [WHO-WMF]."], serious: ["Reactions to dying microfilariae within hours of the first dose: fever, joint pain, urticaria, haematuria, asthma (Mazzotti-like) [WHO-WMF]", "Meningoencephalitis in heavy loiasis [WHO-WMF]", "Lymphangitis and worse lymphoedema; nodules [WHO-WMF]"] },
  monitor: ["Reactions over the first 5 days; stop at the first sign of encephalopathy in loiasis [WHO-WMF]."],
  local: notBT("Filariasis programmes supply DEC/albendazole for MDA."),
  calc: [
    { drug: "diethylcarbamazine", indication_id: "lf10", label: "Bancroftian filariasis, ≥ 10 y — target 6 mg/kg/day in divided doses (after build-up)", route: "PO", population: pop(120, null, null, null),
      basis: "mg_per_kg", dose: { value: 6, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }, { form: "tablet", strength: 100, unit: "mg" }], rounding: "Nearest 50 mg",
      flags: ["Day 1: 1 mg/kg, build up over 3 days", "12 days in total", "After meals", "Not in pregnancy"], sources: ["WHO-WMF"] },
    { drug: "diethylcarbamazine", indication_id: "lfu10", label: "Bancroftian filariasis, < 10 y — half adult dose: 3 mg/kg/day", route: "PO", population: pop(0, 119.999, null, null),
      basis: "mg_per_kg", dose: { value: 3, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }], rounding: "Nearest 25 mg",
      flags: ["Half the adult dose", "Build up over 3 days"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Antifilarial — build up to 6 mg/kg/day in divided doses for 12 days (half under 10 y); once-yearly 6 mg/kg in MDA.",
    adult: [{ ind: "Bancroftian filariasis", text: "Up to 6 mg/kg/day × 12 days.", calc: ["lf10"] }, { ind: "Loiasis prophylaxis", text: "300 mg weekly." }],
    child: [{ ind: "≥ 10 y", text: "6 mg/kg/day.", calc: ["lf10"] }, { ind: "< 10 y", text: "3 mg/kg/day.", calc: ["lfu10"] }] }
});

FDB_M("levamisole", {
  inn: "Levamisole", atc: "P02CE01", cls: "Imidazothiazole anthelmintic", risk: "Standard",
  linked: ["albendazole", "mebendazole", "pyrantel"],
  forms: ["Tablets 50 mg, 150 mg (as hydrochloride) [WHO-WMF].", NOFDA],
  moa: "Nicotinic agonist causing spastic paralysis of nematodes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Single oral dose [WHO-WMF]."],
  ind: { adult: ["Ascariasis, hookworm and mixed infections [WHO-WMF]."], paed: ["Same dose by weight [WHO-WMF]."] },
  adult: [["Ascariasis / hookworm", "2.5 mg/kg once; in severe hookworm a second dose after 7 days [WHO-WMF]."]],
  paed: { tiers: ["2.5 mg/kg single dose [WHO-WMF]."], transition: "Same mg/kg.", calcNote: "mg/kg single dose." },
  adj: { preg: "Caution in pregnancy [WHO-WMF].", other: "Contraindicated in breastfeeding [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Breastfeeding [WHO-WMF]."],
  ae: { common: ["Abdominal pain, nausea, vomiting, dizziness, headache [WHO-WMF]."], serious: ["Agranulocytosis with long-term use (not anthelmintic single dose) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stool clearance if severe hookworm [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Albendazole per NEML."),
  calc: [
    { drug: "levamisole", indication_id: "all", label: "Ascariasis / hookworm — 2.5 mg/kg single dose", route: "PO", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 2.5, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 50, unit: "mg" }, { form: "tablet", strength: 150, unit: "mg" }], rounding: "Nearest 25 mg (½ × 50 mg)",
      flags: ["Single dose; repeat after 7 days in severe hookworm"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Single-dose anthelmintic for roundworm and hookworm — 2.5 mg/kg once.",
    adult: [{ ind: "Ascariasis / hookworm", text: "2.5 mg/kg once.", calc: ["all"] }],
    child: [{ ind: "Ascariasis / hookworm", text: "2.5 mg/kg once.", calc: ["all"] }] }
});

FDB_M("oxamniquine", {
  inn: "Oxamniquine", atc: "P02BA02", cls: "Antischistosomal (S. mansoni)", risk: "Standard",
  linked: ["praziquantel"],
  forms: ["Capsules 250 mg; oral liquid 250 mg/5 mL [WHO-WMF].", NOFDA],
  moa: "Active only against Schistosoma mansoni [WHO-WMF].",
  pk: ["Oral; may impair skilled tasks [WHO-WMF]."],
  ind: { adult: ["Intestinal schistosomiasis due to S. mansoni, acute and chronic hepatosplenic [WHO-WMF]."], paed: ["As adults by weight [WHO-WMF]."] },
  adult: [["S. mansoni — West Africa, South America, Caribbean", "15 mg/kg single dose [WHO-WMF]."], ["S. mansoni — East/Central Africa, Arabian peninsula", "30 mg/kg in 2 divided doses [WHO-WMF]."], ["Resistance", "Resistant strains reported in South America [WHO-WMF]."]],
  paed: { tiers: ["West Africa/Americas, child < 30 kg: 20 mg/kg in 2 divided doses [WHO-WMF].", "East/Central Africa: 30 mg/kg in 2 doses [WHO-WMF]."], transition: "Adult regimen ≥ 30 kg.", calcNote: "mg/kg by region." },
  adj: { preg: "Avoid until after delivery unless urgent [WHO-WMF].", other: "Epilepsy: may precipitate seizures — observe [WHO-WMF]. Excreted in breast milk [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None listed; caution in pregnancy and epilepsy [WHO-WMF]."],
  ae: { common: ["Dizziness, drowsiness, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Seizures in epilepsy [WHO-WMF]"] },
  monitor: ["Observe epileptic patients closely [WHO-WMF]."],
  local: notBT("Praziquantel is first line; S. mansoni is not endemic in Bhutan [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "oxamniquine", indication_id: "west", label: "S. mansoni (W Africa / Americas), ≥ 30 kg — 15 mg/kg once", route: "PO", population: pop(null, null, 30, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 250, unit: "mg" }, { form: "oral liquid", strength: 50, unit: "mg/mL" }], rounding: "Nearest 125 mg", flags: ["Child < 30 kg: 20 mg/kg in 2 doses"], sources: ["WHO-WMF"] },
    { drug: "oxamniquine", indication_id: "west_child", label: "S. mansoni (W Africa / Americas), child < 30 kg — 20 mg/kg/day in 2 doses", route: "PO", population: pop(null, 215.999, null, 29.999),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: {}, weight_basis: "actual",
      formulations: [{ form: "oral liquid", strength: 50, unit: "mg/mL" }], rounding: "0.5 mL", flags: ["One day only"], sources: ["WHO-WMF"] },
    { drug: "oxamniquine", indication_id: "east", label: "S. mansoni (E/Central Africa, Arabia) — 30 mg/kg in 2 doses", route: "PO", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 30, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: {}, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 250, unit: "mg" }, { form: "oral liquid", strength: 50, unit: "mg/mL" }], rounding: "Nearest 125 mg", flags: ["One day only"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "S. mansoni schistosomicide — 15 mg/kg once (W Africa/Americas) or 30 mg/kg in 2 doses (E Africa).",
    adult: [{ ind: "W Africa / Americas", text: "15 mg/kg once.", calc: ["west"] }, { ind: "E/Central Africa", text: "30 mg/kg in 2 doses.", calc: ["east"] }],
    child: [{ ind: "< 30 kg (W Africa/Americas)", text: "20 mg/kg in 2 doses.", calc: ["west_child"] }, { ind: "E/Central Africa", text: "30 mg/kg in 2 doses.", calc: ["east"] }] }
});

FDB_M("diloxanide", {
  inn: "Diloxanide furoate", atc: "P01AC01", cls: "Luminal amoebicide", risk: "Standard",
  linked: ["metronidazole", "tinidazole", "paromomycin"],
  forms: ["Tablets 500 mg (furoate) [WHO-WMF].", NOFDA],
  moa: "Acts on amoebae in the bowel lumen [WHO-WMF].",
  pk: ["Oral [WHO-WMF]."],
  ind: { adult: ["Asymptomatic amoebic cyst carriers (non-endemic areas) [WHO-WMF].", "Clearing residual luminal amoebae after treatment of invasive amoebiasis [WHO-WMF]."], paed: ["Children over 25 kg [WHO-WMF]."] },
  adult: [["Amoebiasis", "500 mg three times daily for 10 days; repeat course if needed [WHO-WMF]."]],
  paed: { tiers: ["> 25 kg: 20 mg/kg/day in 3 divided doses for 10 days [WHO-WMF]."], transition: "Adult 500 mg TDS.", calcNote: "mg/kg/day in children > 25 kg." },
  adj: { preg: "Defer until after the first trimester [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None listed [WHO-WMF]."],
  ae: { common: ["Flatulence [WHO-WMF]."], serious: ["Occasional vomiting, pruritus, urticaria [WHO-WMF]"] },
  monitor: ["Stool microscopy — cure if cyst-free [WHO-WMF]."],
  local: notBT("Metronidazole per NEML; luminal agent per specialist."),
  calc: [
    { drug: "diloxanide", indication_id: "adult", label: "Amoebiasis, adults — 500 mg three times daily × 10 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 500, max_daily: 1500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["10 days"], sources: ["WHO-WMF"] },
    { drug: "diloxanide", indication_id: "child", label: "Amoebiasis, children > 25 kg — 20 mg/kg/day in 3 doses × 10 days", route: "PO", population: pop(null, 215.999, 25.0001, null),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_single: 500, max_daily: 1500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Nearest ½ tablet", flags: ["Only for children over 25 kg", "Capped at the adult dose (500 mg TDS)"], sources: ["WHO-WMF"] }
  ],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "Luminal amoebicide after invasive treatment or for cyst carriers — 500 mg three times daily for 10 days.",
    adult: [{ ind: "Amoebiasis (luminal)", text: "500 mg TDS × 10 days.", calc: ["adult"] }],
    child: [{ ind: "> 25 kg", text: "20 mg/kg/day in 3 doses × 10 days.", calc: ["child"] }] }
});

FDB_M("benzyl-benzoate", {
  inn: "Benzyl benzoate", atc: "P03AX01", cls: "Topical scabicide and pediculicide", risk: "Standard",
  linked: ["permethrin", "ivermectin"],
  forms: ["Lotion 25% [WHO-WMF].", NOFDA],
  moa: "Toxic to the scabies mite and lice [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [WHO-WMF]."],
  ind: { adult: ["Scabies; head, body and pubic lice [WHO-WMF]."], paed: ["Not recommended for children (irritation) [WHO-WMF]."] },
  adult: [["Scabies", "Apply over the whole body; repeat next day without bathing; wash off 24 h later; a third application sometimes needed [WHO-WMF]."], ["Lice", "Apply to the area and wash off after 24 h; repeat after 7 and 14 days if needed [WHO-WMF]."]],
  paed: { tiers: ["Not recommended for children [WHO-WMF]."], transition: "—", calcNote: "Topical." },
  adj: { other: "Withhold breastfeeding during treatment [WHO-WMF]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Inflamed or broken skin; eyes and mucous membranes [WHO-WMF]."],
  ae: { common: ["Local irritation, especially in children [WHO-WMF]."], serious: ["None listed [WHO-WMF]"] },
  monitor: ["Itch may persist for weeks after cure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Permethrin 5% per NEML."),
  calc: [],
  sources: [WMF, NEML_SRC],
  dose: { tagline: "25% lotion for scabies and lice — whole body, repeat next day, wash off 24 h later.",
    adult: [{ ind: "Scabies", text: "Whole body × 2 days, wash off after 24 h." }],
    child: [{ ind: "—", text: "Not recommended (use permethrin)." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"diethylcarbamazine":{"IN":[["Hetrazan","Pfizer Limited","Hetrazan 100Mg Strip Of 30 Tablets"],["Banocide","Glaxosmithkline","Banocide Forte 100Mg Strip Of 30 Tablets"],["Eofil","Fourrts India Laboratories Pvt Ltd","Eofil 150Mg Strip Of 10 Tablets"]],"BD":[["Remazin","Reman Drug Laboratories Ltd","50 mg"],["Filazine","Hudson Pharmaceuticals Ltd","100 mg"]],"src":["https://pharmeasy.in/online-medicine-order/hetrazan-100mg-strip-of-30-tablets-29625","https://pharmeasy.in/online-medicine-order/banocide-forte-100mg-strip-of-30-tablets-36782","https://pharmeasy.in/online-medicine-order/eofil-150mg-tablet-45633","https://medex.com.bd/brands/10355/remazin-50-mg-tablet","https://medex.com.bd/brands/10357/filazine-100-mg-tablet"]},"levamisole":{"IN":[["Vermisol","Khandelwal Laboratories Ltd","Vermisol 150Mg Strip Of 1 Tablet"],["Vitilex","Glowderma Lab Pvt Ltd","Vitilex 50Mg Strip Of 4 Tablets"],["I Caris","Iceberg Healthcare Pvt Ltd","I Caris 150Mg Strip Of 1 Tablets"]],"BD":[["Neotrax","ACME Laboratories Ltd","40 mg/5 ml"],["PTX","Pharmik Laboratories Ltd","40 mg/5 ml"],["G-Levamizole","Gonoshasthaya Pharma Ltd","40 mg/5 ml"]],"src":["https://pharmeasy.in/online-medicine-order/vermisol-150mg-tablet-15716","https://pharmeasy.in/online-medicine-order/vitilex-50mg-tablet-12073","https://pharmeasy.in/online-medicine-order/i-caris-150mg-strip-of-1-tablets-190624","https://medex.com.bd/brands/10316/neotrax-40-mg-syrup","https://medex.com.bd/brands/37875/ptx-40-mg-syrup","https://medex.com.bd/brands/35237/g-levamizole-40-mg-syrup"]},"diloxanide":{"IN":[["Amicline","Franco Indian Pharmaceuticals Pvt Ltd","Amicline 500Mg Strip Of 10 Tablets"],["Furamide","Abbott Healthcare Pvt Ltd","Furamide 500Mg Strip Of 10 Tablets"]],"BD":[["Dilamide","Pharmadesh Laboratories Ltd","500 mg"]],"src":["https://pharmeasy.in/online-medicine-order/amicline-500mg-tablet-34267","https://pharmeasy.in/online-medicine-order/furamide-500mg-tablet-626","https://medex.com.bd/brands/10231/dilamide-500-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
