/* Clinical Disease Guide — Drug monograph database, batch FX-117 (13 Dec 2026): digoxin immune Fab (DIGIFAB), edetate calcium disodium,
   crotalidae polyvalent immune Fab (CROFAB, ovine), crotalidae immune F(ab')2 (ANAVIP, equine), centruroides scorpion immune F(ab')2 (ANASCORP).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025; the
   NEML antisnake venom (polyvalent, Indian big-four) is the local product for snakebite. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-117 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const POP = { min_age_months: null, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const VIALNOTE = "Dosed in whole vials by clinical response, not by weight — no calculator.";
const ASV = "For snakebite in Bhutan use the NEML polyvalent antisnake venom; these US products cover only North American pit vipers [BT-NEML].";

FDB_M("digoxin-immune-fab", {
  inn: "Digoxin immune Fab (ovine), DIGIFAB", atc: "V03AB24", cls: "Antidote — ovine digoxin-specific antibody fragments", risk: "High",
  linked: ["digoxin", "metildigoxin", "potassium-chloride", "atropine"],
  forms: ["Lyophilised powder 40 mg per vial; each vial binds about 0.5 mg digoxin; reconstitute with 4 mL sterile water [FDA]."],
  moa: "Fab fragments bind free digoxin (and digitoxin) with high affinity; the complex is excreted by the kidney [FDA].",
  pk: ["Complex eliminated renally; in renal impairment Fab may persist a week or longer [FDA]."],
  ind: { adult: ["Life-threatening or potentially life-threatening digoxin toxicity: acute ingestion ≥ 10 mg (adult), chronic levels > 6 ng/mL, or severe ventricular arrhythmia, progressive bradycardia, 2nd/3rd-degree heart block unresponsive to atropine, K⁺ > 5.5 mEq/L with rapidly progressive toxicity [FDA]."], paed: ["Ingestion ≥ 4 mg or > 0.1 mg/kg; chronic level > 4 ng/mL; or life-threatening toxicity, including K⁺ > 6 mEq/L [FDA]."] },
  adult: [["Acute ingestion, amount known", "Vials = mg of digoxin ingested ÷ 0.5 [FDA]."], ["Known serum level", "Vials = serum digoxin (ng/mL) × weight (kg) ÷ 100 [FDA]."], ["Acute, amount and level unknown", "20 vials — start with 10, then 10 more if needed (avoids febrile reaction) [FDA]."], ["Chronic, level unknown", "6 vials (adults and children ≥ 20 kg) [FDA]."], ["Give", "IV over at least 30 minutes; bolus only if cardiac arrest is imminent [FDA]."]],
  paed: { tiers: ["Same formulas [FDA].", "Chronic toxicity, level unknown, < 20 kg: 1 vial [FDA].", "Watch for volume overload in children < 20 kg [FDA]."], transition: "Same formulas.", calcNote: "Formula-based (digoxin amount or level × weight) — use the formulas in the text." },
  adj: { renal: "Fab–digoxin complex is cleared slowly in renal failure — watch for rebound toxicity [FDA].", other: "Allergy to papain, chymopapain, papaya or bromelain raises reaction risk. Delay re-digitalisation until Fab has cleared (days; longer in renal failure) [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Supportive; monitor potassium and rhythm [FDA]." },
  contra: ["No known contraindications [FDA]."],
  ae: { common: ["Worsening heart failure (13%), hypokalaemia (13%), worsening atrial fibrillation (7%) [FDA]."], serious: ["Rapid fall in serum potassium [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Potassium often, especially in the first hours [FDA].", "ECG.", "Standard serum digoxin assays read falsely high after Fab — use free digoxin if needed [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("DIGIFAB (Digoxin Immune Fab [Ovine]) — BTG International", "c05ee6a5-c98b-45f4-83fd-40781639d653", "2026-09-29"), NEML_SRC],
  dose: { tagline: "Digoxin antidote — vials = mg ingested ÷ 0.5, or level × kg ÷ 100; unknown acute 20 vials, unknown chronic 6 vials.",
    cautionTitle: "Potassium drop", caution: "Serum potassium can fall rapidly after DIGIFAB — monitor often, especially in the first hours (translated from label section 5.1).",
    adult: [{ ind: "Amount known", text: "Vials = mg ingested ÷ 0.5." }, { ind: "Level known", text: "Vials = level (ng/mL) × kg ÷ 100." }, { ind: "Acute, unknown", text: "20 vials (10 + 10)." }, { ind: "Chronic, unknown", text: "6 vials." }],
    child: [{ ind: "Formulas", text: "As adults." }, { ind: "Chronic, unknown, < 20 kg", text: "1 vial." }] }
});

FDB_M("edetate-calcium-disodium", {
  inn: "Edetate calcium disodium (calcium EDTA)", atc: "V03AB03", cls: "Chelating agent (lead)", risk: "High",
  linked: ["dimercaprol", "succimer", "penicillamine"],
  forms: ["Injection 200 mg/mL, 5 mL vial (1,000 mg) [FDA]."],
  moa: "Calcium is displaced by lead (and other divalent metals such as zinc) to form a stable, water-soluble chelate excreted in urine [FDA].",
  pk: ["Excreted almost entirely in urine — establish urine flow first [FDA]."],
  ind: { adult: ["Reduction of blood and depot lead in acute and chronic lead poisoning and lead encephalopathy [FDA]."], paed: ["All ages; lead poisoning is often more severe in children [FDA]."] },
  adult: [["Blood lead 20–70 mcg/dL, no symptoms", "1,000 mg/m²/day IV or IM for 5 days [FDA]."], ["Blood lead > 70 mcg/dL or symptoms", "Use together with dimercaprol (BAL) per published protocols [FDA]."], ["Course", "5 days, then 2–4 days off; usually 2 courses [FDA]."], ["IV", "Daily dose in 250–500 mL glucose 5% or NaCl 0.9% over 8–12 hours [FDA]."], ["IM", "Daily dose in equal parts every 8–12 hours, with lidocaine/procaine to 0.5% [FDA]."]],
  paed: { tiers: ["1,000 mg/m²/day as adults [FDA].", "Encephalopathy: IM route preferred [FDA]."], transition: "Same per-m² dose.", calcNote: "1,000 mg/m²/day — never exceed the daily dose." },
  adj: { renal: "Lead nephropathy (suggested): 500 mg/m² every 24 h ×5 days if creatinine 2–3 mg/dL; every 48 h ×3 doses if 3–4 mg/dL; once weekly if > 4 mg/dL [FDA].", hepatic: "Contraindicated in hepatitis [FDA].", other: "Incompatible with glucose 10%, Ringer's, lactated Ringer's, amphotericin B and hydralazine. Do not confuse with edetate disodium (hypocalcaemia, deaths) [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Five times the dose IV over 24 h in a 16-month-old (lead 56 mcg/dL) caused no harm; a therapeutic dose may be lethal in lead encephalopathy with cerebral oedema; higher doses deepen zinc deficiency [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Treat cerebral oedema with repeated mannitol; supportive care [FDA]." },
  contra: ["Anuria [FDA].", "Active renal disease or hepatitis [FDA]."],
  ae: { common: ["IM injection-site pain, fever, chills, malaise, myalgia; nausea, vomiting, thirst [FDA]."], serious: ["Acute proximal tubular necrosis (may be fatal) [FDA]", "Raised intracranial pressure after IV infusion in encephalopathy [FDA]", "Hypotension, arrhythmia [FDA]", "Zinc depletion [FDA]"] },
  monitor: ["Urine flow throughout [FDA].", "Urinalysis, renal and liver function and electrolytes before each course; daily in severe cases, otherwise after days 2 and 5 [FDA].", "Blood lead before and after courses [UNVERIFIED-KNOWLEDGE].", "ECG during IV therapy [FDA]."],
  local: notBT(),
  calc: [{ drug: "edetate-calcium-disodium", indication_id: "lead", label: "Lead poisoning — 1,000 mg/m²/day", route: "IV / IM", population: POP, basis: "mg_per_m2", dose: { value: 1000, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual", formulations: [{ form: "inj", strength: 200, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["5 days, then 2–4 days off", "With dimercaprol if lead > 70 mcg/dL or symptoms", "IM route in encephalopathy"], sources: ["FDA"] }],
  sources: [FDA("Edetate Calcium Disodium Injection USP 200 mg/mL", "710a2c8c-3620-4f6f-b8fc-fb19ab9e9f22", "2025-02-13"), NEML_SRC],
  dose: { tagline: "Lead chelator — 1,000 mg/m²/day IV (over 8–12 h) or IM, 5 days; add dimercaprol if lead > 70 mcg/dL or symptoms.",
    boxedTitle: "Toxic effects, encephalopathy", boxed: "Can cause fatal toxicity. In lead encephalopathy with cerebral oedema, IV infusion may cause a lethal rise in intracranial pressure — use IM; if IV is needed, avoid rapid infusion. Never exceed the daily dose (translated from label).",
    adult: [{ ind: "Lead poisoning", text: "1,000 mg/m²/day for 5 days.", calc: ["lead"] }],
    child: [{ ind: "Lead poisoning", text: "1,000 mg/m²/day; IM if encephalopathy.", calc: ["lead"] }] }
});

FDB_M("crotalidae-polyvalent-immune-fab", {
  inn: "Crotalidae polyvalent immune Fab (ovine), CROFAB", atc: "J06AA03", cls: "Antivenom — ovine Fab fragments (North American pit vipers)", risk: "High",
  linked: ["antisnake-venom", "crotalidae-immune-fab2-equine", "epinephrine"],
  forms: ["Lyophilised vial (up to 1 g protein); reconstitute with 18 mL NaCl 0.9% [FDA]."],
  moa: "Ovine Fab fragments raised against four North American crotalid venoms bind and neutralise venom toxins [FDA].",
  pk: ["Shown effective within 6 hours of the bite [FDA]."],
  ind: { adult: ["North American crotalid envenomation (rattlesnakes, copperheads, cottonmouths) in adults and children [FDA]."], paed: ["Same dose as adults [FDA]."] },
  adult: [["Initial", "4–6 vials IV, diluted to 250 mL NaCl 0.9%, over at least 1 hour; observe 1 hour; repeat 4–6 vials until initial control [FDA]."], ["Maintenance", "After control, 2 vials every 6 hours ×3 doses (18 hours) [FDA]."]],
  paed: { tiers: ["Same vial dose as adults [FDA]."], transition: "Not weight-based.", calcNote: VIALNOTE },
  adj: { other: "Allergy to papaya, papain, chymopapain or bromelain — give only if benefit outweighs risk with anaphylaxis treatment ready [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." },
  contra: ["Known hypersensitivity to any component, papaya or papain — unless benefit outweighs risk [FDA]."],
  ae: { common: ["Rash, urticaria, pruritus; wheezing (acute reactions mostly mild) [FDA]."], serious: ["Recurrent coagulopathy for 1–2 weeks or more [FDA]", "Anaphylaxis [FDA]", "Serum sickness [FDA]"] },
  monitor: ["Coagulation tests and platelets; watch for recurrent coagulopathy for 1 week or longer [FDA]."],
  local: notBT(ASV),
  calc: [],
  sources: [FDA("CROFAB (Crotalidae Polyvalent Immune Fab [Ovine]) — BTG International", "77abd784-3387-420d-abdc-4fe97215d233", "2026-04-13"), NEML_SRC],
  dose: { tagline: "US pit-viper antivenom — 4–6 vials IV until control, then 2 vials every 6 h ×3; not for Asian snakes.",
    adult: [{ ind: "Envenomation", text: "4–6 vials IV over 1 h, repeat until control; then 2 vials 6-hourly ×3." }],
    child: [{ ind: "Envenomation", text: "Same vial dose." }] }
});

FDB_M("crotalidae-immune-fab2-equine", {
  inn: "Crotalidae immune F(ab')2 (equine), ANAVIP", atc: "J06AA03", cls: "Antivenom — equine F(ab')2 fragments (North American pit vipers)", risk: "High",
  linked: ["antisnake-venom", "crotalidae-polyvalent-immune-fab", "epinephrine"],
  forms: ["Lyophilised vial; reconstitute with 10 mL NaCl 0.9% [FDA]."],
  moa: "Equine F(ab')2 fragments neutralise pit-viper venom; the longer half-life of F(ab')2 reduces late venom effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["Pooled dose diluted to 250 mL NaCl 0.9% [FDA]."],
  ind: { adult: ["North American pit viper envenomation in adults and children [FDA]."], paed: ["Same dose as adults [FDA]."] },
  adult: [["Initial", "10 vials IV over 60 minutes [FDA]."], ["Control", "Further 10 vials as needed [FDA]."], ["Late", "4 vials if symptoms or coagulopathy re-emerge [FDA]."]],
  paed: { tiers: ["Same vial dose as adults [FDA]."], transition: "Not weight-based.", calcNote: VIALNOTE },
  adj: { other: "Horse-protein allergy: high risk of anaphylaxis [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pruritus, nausea, rash, arthralgia, peripheral oedema, myalgia, headache (> 2%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Serum sickness [FDA]"] },
  monitor: ["Observe in hospital at least 18 hours after initial control [FDA].", "Follow-up for serum sickness [FDA]."],
  local: notBT(ASV),
  calc: [],
  sources: [FDA("ANAVIP (Crotalidae Immune F(ab')2 [Equine]) — Rare Disease Therapeutics", "a16596a5-e87e-40c2-8e34-cea5839849c3", "2026-01-23"), NEML_SRC],
  dose: { tagline: "Equine US pit-viper antivenom — 10 vials IV over 1 h, repeat 10 as needed; 4 vials for late recurrence.",
    adult: [{ ind: "Envenomation", text: "10 vials IV over 60 min; +10 as needed; +4 for recurrence." }],
    child: [{ ind: "Envenomation", text: "Same vial dose." }] }
});

FDB_M("centruroides-immune-fab2-equine", {
  inn: "Centruroides (scorpion) immune F(ab')2 (equine), ANASCORP", atc: "J06AA", cls: "Antivenom — equine F(ab')2 fragments (bark scorpion)", risk: "High",
  linked: ["prazosin", "midazolam", "epinephrine"],
  forms: ["Lyophilised vial; reconstitute with 5 mL NaCl 0.9% [FDA]."],
  moa: "Equine F(ab')2 fragments neutralise Centruroides scorpion venom [FDA].",
  pk: ["Infuse over 10 minutes [FDA]."],
  ind: { adult: ["Clinical signs of scorpion envenomation (Centruroides) [FDA]."], paed: ["Same dose; most trial patients were children [FDA]."] },
  adult: [["Initial", "3 vials, combined and diluted to 50 mL NaCl 0.9%, IV over 10 minutes [FDA]."], ["Additional", "1 vial at a time every 30–60 minutes as needed, diluted to 50 mL, over 10 minutes [FDA]."]],
  paed: { tiers: ["Same vial dose as adults [FDA]."], transition: "Not weight-based.", calcNote: VIALNOTE },
  adj: { other: "Higher allergy risk with horse-protein hypersensitivity or previous equine or scorpion antivenom. Made from equine plasma [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Vomiting, fever, rash, nausea, pruritus (≥ 2%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Serum sickness [FDA]"] },
  monitor: ["Close monitoring of neuromotor signs and breathing [FDA].", "Follow-up for serum sickness [FDA]."],
  local: notBT("Indian red scorpion stings are usually treated with prazosin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("ANASCORP (Centruroides [Scorpion] Immune F(ab')2 [Equine]) — Rare Disease Therapeutics", "5cb65048-a30c-48e5-8bc8-897983d08068", "2025-07-16"), NEML_SRC],
  dose: { tagline: "Bark-scorpion antivenom — 3 vials IV over 10 min, then 1 vial every 30–60 min as needed.",
    adult: [{ ind: "Envenomation", text: "3 vials IV over 10 min; then 1 vial 30–60-minutely as needed." }],
    child: [{ ind: "Envenomation", text: "Same vial dose." }] }
});
})();
