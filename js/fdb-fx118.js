/* Clinical Disease Guide — Drug monograph database, batch FX-118 (13 Dec 2026): North American coral snake antivenin (equine), black widow
   spider antivenin (Latrodectus mactans, equine), heptavalent botulism antitoxin (BAT, equine), botulism immune globulin IV (BabyBIG, human),
   abobotulinumtoxinA (DYSPORT). Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/.
   None is on the Bhutan NEML 2025. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-118 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXN = { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VIALNOTE = "Dosed in whole vials by clinical response — no calculator.";

FDB_M("coral-snake-antivenin", {
  inn: "North American coral snake antivenin (equine) — Micrurus fulvius", atc: "J06AA03", cls: "Antivenom — whole equine immunoglobulin (elapid, Micrurus)", risk: "High",
  linked: ["antisnake-venom", "neostigmine", "epinephrine"],
  forms: ["Lyophilised vial with 10 mL sterile water diluent; each vial neutralises about 2 mg of M. fulvius venom [FDA]."],
  moa: "Equine antibodies neutralise neurotoxic coral-snake venom [FDA].",
  pk: ["Neurotoxicity may be delayed for hours [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Envenomation by North American coral snakes (Micrurus, including eastern and Texas) only [FDA]."], paed: ["Small children may need fewer vials by response [FDA]."] },
  adult: [["Dose", "3–5 vials IV by response [FDA]."], ["Rate", "First 1–2 mL over 3–5 minutes watching for allergy; then the rest at a comfortable rate [FDA]."], ["Skin test", "Consider a skin test before IV dosing [FDA]."]],
  paed: { tiers: ["Small children: dose may be reduced by response [FDA].", "Do not exceed 4 mL/min [FDA]."], transition: "Adult dose in adolescents.", calcNote: VIALNOTE },
  adj: { other: "Horse-serum sensitivity: give only if benefit outweighs risk with anaphylaxis treatment ready [FDA]." },
  tox: TOXN,
  contra: ["Prophylactic use in a patient with no symptoms [FDA].", "Known horse-serum hypersensitivity unless benefit outweighs risk [FDA]."],
  ae: { common: ["Vomiting, abdominal pain [FDA]."], serious: ["Anaphylaxis [FDA]", "Serum sickness [FDA]"] },
  monitor: ["Respiratory function — ventilate if paralysis develops [UNVERIFIED-KNOWLEDGE].", "Follow-up for serum sickness [FDA]."],
  local: notBT("For Asian elapid (cobra, krait) bites use the NEML polyvalent antisnake venom [BT-NEML]."),
  calc: [],
  sources: [FDA("North American Coral Snake Antivenin (Equine) — Pfizer/Wyeth", "6d0f94b4-82ca-37c7-edb0-4f0702cf6c8d", "2022-11-22"), NEML_SRC],
  dose: { tagline: "US coral-snake antivenom — 3–5 vials IV; first 1–2 mL slowly; not for Asian snakes.",
    adult: [{ ind: "Coral snake envenomation", text: "3–5 vials IV by response." }],
    child: [{ ind: "Coral snake envenomation", text: "Dose by response; ≤ 4 mL/min." }] }
});

FDB_M("black-widow-spider-antivenin", {
  inn: "Antivenin (Latrodectus mactans), equine — black widow spider", atc: "J06AA", cls: "Antivenom — whole equine serum (widow spider)", risk: "High",
  linked: ["calcium-gluconate", "diazepam", "epinephrine"],
  forms: ["Lyophilised vial ≥ 6,000 units, thimerosal-preserved, with 1 mL normal horse serum (1:10) for sensitivity testing [FDA]."],
  moa: "Equine antibodies neutralise black widow venom [UNVERIFIED-KNOWLEDGE].",
  pk: ["Symptoms usually settle 1–3 hours after the dose [FDA]."],
  ind: { adult: ["Symptoms of black widow spider bite (latrodectism) [FDA]."], paed: ["Same dose for children [FDA]."] },
  adult: [["Dose", "One vial reconstituted in 2.5 mL sterile water [FDA]."], ["IM", "Anterolateral thigh, so a tourniquet can be applied if a systemic reaction occurs [FDA]."], ["IV", "In 10–50 mL saline over 15 minutes — preferred if severe, under 12 years, or in shock [FDA]."], ["Repeat", "A second dose is sometimes needed [FDA]."]],
  paed: { tiers: ["One vial, as adults; IV preferred under 12 years [FDA]."], transition: "Same dose.", calcNote: VIALNOTE },
  adj: { other: "Take a horse-serum and allergy history; do a skin or conjunctival test first — anaphylaxis can still follow a negative test. If the test is positive, desensitise with 1:100 and 1:10 dilutions [FDA]." },
  tox: TOXN,
  contra: ["Not stated in the label; horse-serum sensitivity calls for testing and desensitisation [FDA]."],
  ae: { common: ["Muscle cramps [FDA]."], serious: ["Anaphylaxis [FDA]", "Serum sickness (can be fatal in sensitive patients) [FDA]"] },
  monitor: ["Observe for anaphylaxis; follow-up for serum sickness [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ANTIVENIN (Latrodectus mactans), equine — Merck", "600e54ad-af13-462f-8a2d-2c3f7d91a8cd", "2024-10-08"), NEML_SRC],
  dose: { tagline: "Black widow antivenom — one 2.5 mL vial IM (thigh) or IV over 15 min after a skin test.",
    adult: [{ ind: "Latrodectism", text: "1 vial IM or IV over 15 min; second dose rarely." }],
    child: [{ ind: "Latrodectism", text: "1 vial; IV preferred under 12 years." }] }
});

FDB_M("botulism-antitoxin-heptavalent", {
  inn: "Botulism antitoxin heptavalent (A–G), equine (BAT)", atc: "J06AA04", cls: "Antitoxin — equine F(ab')2 / Fab fragments", risk: "High",
  linked: ["botulism-immune-globulin"],
  forms: ["50 mL vial, 10–26 mL fill, frozen; minimum potency per serotype per vial (e.g. > 4,500 U type A) [FDA]."],
  moa: "Despeciated equine antibody fragments bind circulating botulinum neurotoxins A–G before they enter nerve terminals [FDA].",
  pk: ["Efficacy based on animal models [FDA]."],
  ind: { adult: ["Symptomatic botulism after documented or suspected exposure to neurotoxin A–G [FDA]."], paed: ["Children and infants (weight-banded percentage of the adult dose) [FDA]."] },
  adult: [["17 years and older", "1 vial IV, diluted 1:10 in NaCl 0.9%: start 0.5 mL/min for 30 min, double every 30 min if tolerated, max 2 mL/min [FDA]."]],
  paed: { tiers: ["1 to < 17 years: 20–100% of a vial by weight — ≤ 30 kg: % = 2 × kg; > 30 kg: % = kg + 30; minimum 20%, never over 1 vial [FDA].", "Rate: start 0.01 mL/kg/min, max 0.03 mL/kg/min, never above the adult rate [FDA].", "Under 1 year: 10% of the adult dose regardless of weight [FDA]."], transition: "Full vial from 55 kg.", calcNote: "Percent-of-vial (Salisbury rule) — see text." },
  adj: { other: "Equine plasma — infection-transmission risk. Interferes with non-glucose-specific glucose meters — use glucose-specific methods [FDA]." },
  tox: TOXN,
  contra: ["None [FDA]."],
  ae: { common: ["Fever, rash, chills, nausea, oedema (patients); headache, nausea, pruritus, urticaria (volunteers) [FDA]."], serious: ["Anaphylaxis [FDA]", "Serum sickness [FDA]", "Infusion reactions, bradycardia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Vital signs throughout the infusion [FDA].", "Follow-up for serum sickness [FDA]."],
  local: notBT("Obtained in the US through CDC emergency release [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("BAT (Botulism Antitoxin Heptavalent (A, B, C, D, E, F, G) – (Equine)) — Emergent BioSolutions", "9f3c4292-8773-4781-8264-d71c80d3eabd", "2025-05-15"), NEML_SRC],
  dose: { tagline: "Botulism antitoxin — 1 vial IV (diluted 1:10) for adults; children by weight band (20–100%); infants 10%.",
    adult: [{ ind: "Botulism", text: "1 vial IV, diluted 1:10; 0.5 → max 2 mL/min." }],
    child: [{ ind: "1–17 years", text: "% of vial = 2 × kg (≤ 30 kg) or kg + 30 (> 30 kg); min 20%." }, { ind: "Under 1 year", text: "10% of a vial." }] }
});

FDB_M("botulism-immune-globulin", {
  inn: "Botulism immune globulin intravenous (human), BabyBIG", atc: "J06BB", cls: "Human hyperimmune immunoglobulin (anti-botulinum A and B)", risk: "High",
  linked: ["botulism-antitoxin-heptavalent"],
  forms: ["Lyophilised 100 mg ± 20 mg vial; reconstitute in 2 mL sterile water (50 mg/mL) [FDA]."],
  moa: "Human IgG against botulinum neurotoxins A and B neutralises circulating toxin [FDA].",
  pk: ["Start infusion within 2 hours of reconstitution [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["Infant botulism caused by toxin type A or B, under 1 year of age [FDA]."] },
  adult: [["Adults", "Not indicated — use BAT [FDA]."]],
  paed: { tiers: ["Under 1 year: 1 mL/kg (50 mg/kg) IV once, as soon as infant botulism is diagnosed [FDA].", "Rate: 0.5 mL/kg/h for 15 minutes, then 1 mL/kg/h if no reaction [FDA]."], transition: "Infants only.", calcNote: "50 mg/kg = 1 mL/kg of reconstituted product." },
  adj: { renal: "Caution in renal insufficiency or high renal risk [FDA].", other: "Do not exceed the recommended dose, concentration and rate [FDA]." },
  tox: { human: "Limited data [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Supportive [NEP]." },
  contra: ["Prior severe reaction to human immunoglobulin [FDA].", "Selective IgA deficiency with anti-IgA antibodies — anaphylaxis risk [FDA]."],
  ae: { common: ["Skin rash (> 5%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Renal dysfunction (as with IVIG) [FDA]"] },
  monitor: ["Vital signs during infusion; renal function in at-risk infants [FDA]."],
  local: notBT(),
  calc: [{ drug: "botulism-immune-globulin", indication_id: "ib", label: "Infant botulism — 50 mg/kg (1 mL/kg) once", route: "IV", population: { min_age_months: null, max_age_months: 12, min_weight_kg: null, max_weight_kg: null }, basis: "mg_per_kg", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual", formulations: [{ form: "inj", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["Once only", "0.5 then 1 mL/kg/h"], sources: ["FDA"] }],
  sources: [FDA("BabyBIG (Botulism Immune Globulin Intravenous [Human]) — California Department of Public Health", "9ec59262-35c1-4d8e-8451-a7cfbacb0675", "2025-12-08"), NEML_SRC],
  dose: { tagline: "Infant botulism (under 1 year) — 50 mg/kg (1 mL/kg) IV once, as soon as diagnosed.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infant botulism", text: "1 mL/kg (50 mg/kg) IV once.", calc: ["ib"] }] }
});

FDB_M("abobotulinumtoxina", {
  inn: "AbobotulinumtoxinA (DYSPORT)", atc: "M03AX01", cls: "Acetylcholine-release inhibitor (botulinum toxin type A)", risk: "High",
  linked: ["onabotulinumtoxina", "incobotulinumtoxina", "baclofen"],
  forms: ["Lyophilised powder 300-unit and 500-unit vials; trace cow's milk protein [FDA]."],
  moa: "Inhibits acetylcholine release from peripheral cholinergic nerve endings [FDA].",
  pk: ["Units are not interchangeable with other botulinum toxins [FDA].", "Use within 24 h of reconstitution, refrigerated [FDA]."],
  ind: { adult: ["Cervical dystonia [FDA].", "Glabellar lines (under 65 years) [FDA].", "Upper and lower limb spasticity [FDA]."], paed: ["Spasticity from 2 years [FDA]."] },
  adult: [["Cervical dystonia", "500 units IM divided among affected muscles; re-treat every 12–16 weeks with 250–1,000 units, titrating in 250-unit steps [FDA]."], ["Glabellar lines", "50 units in five 10-unit injections; not more often than every 3 months [FDA]."], ["Spasticity", "Upper limb 500–1,000 units; lower limb up to 1,500 units; total max 1,500 units per session; ≥ 12 weeks apart [FDA]."]],
  paed: { tiers: ["Upper limb: 8–16 units/kg per limb; session max 16 units/kg or 640 units, whichever is lower [FDA].", "Lower limb: 10–15 units/kg per limb; max 15 units/kg one side, 30 units/kg both sides, or 1,000 units [FDA].", "Combined session max 30 units/kg or 1,000 units; ≥ 3 months apart [FDA]."], transition: "Adult caps apply in adults.", calcNote: "Muscle-by-muscle specialist dosing — no calculator." },
  adj: { other: "Pre-existing neuromuscular disease, swallowing or breathing problems raise risk [FDA]." },
  tox: { human: "Overdose produces systemic weakness — dysphagia and respiratory failure possibly delayed [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Observe for weeks; ventilatory support; botulism antitoxin is unlikely to reverse effects already present [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any botulinum toxin, cow's milk protein or excipients [FDA].", "Infection at the injection site [FDA]."],
  ae: { common: ["Cervical dystonia: muscle weakness, dysphagia, dry mouth, injection-site discomfort, fatigue, headache [FDA]."], serious: ["Distant spread of toxin effect [FDA]", "Dysphagia and breathing difficulty [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Swallowing, speech and breathing for weeks after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("DYSPORT (abobotulinumtoxinA) for injection — Ipsen", "71313a04-1349-4c26-b840-a39e4a3ddaed", "2024-10-24"), NEML_SRC],
  dose: { tagline: "Botulinum toxin A (Dysport units) — dystonia 500 U, spasticity up to 1,500 U adult / 30 U/kg child; not interchangeable.",
    boxedTitle: "Distant spread of toxin effect", boxed: "Botulinum toxin effects may spread from the injection site — weakness, diplopia, ptosis, dysphagia, dysphonia, breathing difficulty — hours to weeks later; swallowing and breathing problems can be fatal. Risk is probably greatest in children treated for spasticity (translated from label).",
    adult: [{ ind: "Cervical dystonia", text: "500 U IM divided; re-treat 250–1,000 U every 12–16 weeks." }, { ind: "Spasticity", text: "Up to 1,500 U per session." }],
    child: [{ ind: "Spasticity (2 years+)", text: "8–16 U/kg upper or 10–15 U/kg lower limb; max 30 U/kg or 1,000 U." }] }
});
})();
