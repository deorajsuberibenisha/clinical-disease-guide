/* Clinical Disease Guide — Drug monograph database, batch FX-114 (13 Dec 2026): Hib conjugate vaccine (ActHIB), Tdap (BOOSTRIX),
   hexavalent DTaP-IPV-Hib-HepB (VAXELIS), 20-valent pneumococcal conjugate (Prevnar 20), 23-valent pneumococcal polysaccharide (PNEUMOVAX 23).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. Not on the Bhutan NEML 2025 as these
   products (Bhutan uses pentavalent, DTP, Td, IPV and PCV13 — js/fdb-vax.js). Fixed volumes — no calculators. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-114 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";
const GBS_TT = "If Guillain–Barré syndrome occurred within 6 weeks of a previous tetanus toxoid-containing vaccine, weigh benefits and risks [FDA].";
const APNOEA = "Apnoea after IM vaccination has occurred in some preterm infants — decide timing on the infant's condition [FDA].";

FDB_M("haemophilus-b-conjugate-vaccine", {
  inn: "Haemophilus b conjugate vaccine (PRP-T, ActHIB)", atc: "J07AG01", cls: "Polysaccharide–tetanus toxoid conjugate vaccine (Hib)", risk: "Standard",
  linked: ["pentavalent-vaccine", "hexavalent-vaccine", "ceftriaxone"],
  forms: ["Lyophilised powder + 0.4% saline diluent; 0.5 mL dose contains 10 mcg PRP conjugated to tetanus toxoid [FDA]."],
  moa: "Hib capsular polysaccharide (PRP) conjugated to tetanus toxoid — T-cell-dependent anti-PRP antibody in infants [FDA].",
  pk: ["Four-dose series [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["Prevention of invasive Hib disease in children 2 months through 5 years [FDA]."] },
  adult: [["Adults", "Not indicated [FDA]."]],
  paed: { tiers: ["Primary: 0.5 mL IM at 2, 4 and 6 months [FDA].", "Booster: 0.5 mL IM at 15–18 months [FDA].", "Not established under 6 weeks or from 6 years [FDA]."], transition: "Not given from 6 years.", calcNote: VAXNOTE },
  adj: { other: GBS_TT + " " + APNOEA },
  tox: TOXV,
  contra: ["Severe allergic reaction after any Hib or tetanus toxoid-containing vaccine or any component [FDA]."],
  ae: { common: ["2–16 months: fussiness/irritability (75%), inconsolable crying (58%), lethargy (51%); local tenderness [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT("Hib is given inside the pentavalent vaccine at 6, 10, 14 weeks [BT-NEML]."),
  calc: [],
  sources: [FDA("ActHIB (Haemophilus b Conjugate Vaccine, Tetanus Toxoid Conjugate) — Sanofi Pasteur", "8143d01c-4911-40db-95b2-47f3ebea2a7d", "2026-05-27"), NEML_SRC],
  dose: { tagline: "Single-antigen Hib vaccine — 0.5 mL IM at 2, 4, 6 months and 15–18 months.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6 months; booster 15–18 months." }] }
});

FDB_M("tdap-vaccine", {
  inn: "Tetanus toxoid, reduced diphtheria toxoid and acellular pertussis vaccine (Tdap, BOOSTRIX)", atc: "J07AJ52", cls: "Toxoid + acellular pertussis booster vaccine", risk: "Standard",
  linked: ["td-vaccine", "dtp-vaccine", "tetanus-immunoglobulin"],
  forms: ["0.5 mL single-dose prefilled syringe [FDA]."],
  moa: "Booster of antibody to tetanus and diphtheria toxins and pertussis antigens; maternal antibody protects the newborn [FDA].",
  pk: ["Shake vigorously to a white suspension [FDA]."],
  ind: { adult: ["Booster against tetanus, diphtheria and pertussis from 10 years [FDA].", "Third trimester of pregnancy to protect infants under 2 months from pertussis [FDA]."], paed: ["From 10 years [FDA]."] },
  adult: [["Booster", "0.5 mL IM, 5 years or more after the DTaP series or a Td dose; may repeat 9 years or more after the first Tdap [FDA]."], ["Tetanus-prone wound", "0.5 mL IM if 5 years or more since the last tetanus toxoid-containing vaccine [FDA]."], ["Pregnancy", "0.5 mL IM in the third trimester [FDA]."]],
  paed: { tiers: ["10 years and older: as adults [FDA].", "Under 10 years: not indicated [FDA]."], transition: "Same dose from 10 years.", calcNote: VAXNOTE },
  adj: { preg: "Indicated in the third trimester to protect the newborn [FDA].", other: GBS_TT + " Defer in progressive or unstable neurological conditions. No Tdap within 10 years of an Arthus-type reaction to a tetanus toxoid vaccine [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction after any tetanus-, diphtheria- or pertussis-containing vaccine or any component [FDA].", "Encephalopathy within 7 days of a previous pertussis-containing vaccine [FDA]."],
  ae: { common: ["Injection-site pain, redness, swelling (arm circumference increase in adolescents); headache, fatigue, GI symptoms (≥ 15%) [FDA]."], serious: ["Arthus-type reaction (repeated tetanus doses) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Record dose for wound-management decisions [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Td (not Tdap) is used in Bhutan for pregnancy and school boosters [BT-NEML]."),
  calc: [],
  sources: [FDA("BOOSTRIX (Tdap) — GlaxoSmithKline", "cd98bff9-4602-4268-d68d-029a14a5513b", "2026-07-17"), NEML_SRC],
  dose: { tagline: "Tdap booster from 10 years — 0.5 mL IM; also each pregnancy in the third trimester to protect the newborn from whooping cough.",
    adult: [{ ind: "Booster", text: "0.5 mL IM; repeat 9+ years later if needed." }, { ind: "Pregnancy", text: "0.5 mL IM in the third trimester." }, { ind: "Tetanus-prone wound", text: "0.5 mL IM if 5+ years since last tetanus vaccine." }],
    child: [{ ind: "10 years and older", text: "0.5 mL IM." }, { ind: "Under 10 years", text: "Not indicated." }] }
});

FDB_M("hexavalent-vaccine", {
  inn: "DTaP-IPV-Hib-HepB hexavalent vaccine (VAXELIS)", atc: "J07CA09", cls: "Combined diphtheria, tetanus, acellular pertussis, inactivated polio, Hib conjugate and hepatitis B vaccine", risk: "Standard",
  linked: ["pentavalent-vaccine", "ipv-vaccine", "hepatitis-b-vaccine"],
  forms: ["0.5 mL single-dose prefilled syringe [FDA]."],
  moa: "Six-antigen combination; Hib PRP conjugated to meningococcal outer membrane protein [FDA].",
  pk: ["Three doses are a primary course for diphtheria, tetanus, Hib and polio; a further pertussis dose is still needed [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["3-dose series from 6 weeks through 4 years (before the 5th birthday) [FDA]."] },
  adult: [["Adults", "Not indicated [FDA]."]],
  paed: { tiers: ["0.5 mL IM at 2, 4 and 6 months; first dose as early as 6 weeks [FDA].", "Can complete a hepatitis B series [FDA].", "Complete pertussis priming with a further DTaP-containing dose per schedule [FDA]."], transition: "Not given from 5 years.", calcNote: VAXNOTE },
  adj: { other: "Weigh benefit if fever ≥ 40.5 °C, hypotonic-hyporesponsive episode or inconsolable crying ≥ 3 hours within 48 hours, or seizures within 3 days, after a previous pertussis vaccine. " + GBS_TT + " " + APNOEA },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component or to any diphtheria, tetanus, pertussis, polio, hepatitis B or Hib vaccine [FDA].", "Encephalopathy within 7 days of a previous pertussis vaccine with no other cause [FDA].", "Progressive neurological disorder until treatment is established [FDA]."],
  ae: { common: ["Injection-site pain, redness, swelling; fever; crying, irritability, drowsiness, reduced eating, vomiting [FDA]."], serious: ["Anaphylaxis [FDA]", "Apnoea in preterm infants [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT("The Bhutan schedule uses pentavalent vaccine plus separate IPV [BT-NEML]."),
  calc: [],
  sources: [FDA("VAXELIS (DTaP-IPV-Hib-HepB) — MSP Vaccine Company", "3ed8472a-c6eb-4076-9d66-025ede589e3d", "2026-04-28"), NEML_SRC],
  dose: { tagline: "6-in-1 infant vaccine — 0.5 mL IM at 2, 4 and 6 months (from 6 weeks); a further pertussis dose is still needed.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6 months (first from 6 weeks)." }] }
});

FDB_M("pneumococcal-conjugate-vaccine-20-valent", {
  inn: "Pneumococcal 20-valent conjugate vaccine (PCV20, Prevnar 20)", atc: "J07AL02", cls: "Pneumococcal polysaccharide–CRM197 conjugate vaccine", risk: "Standard",
  linked: ["pcv13-vaccine", "pneumococcal-polysaccharide-vaccine-23", "pneumococcal-conjugate-vaccine-21-valent"],
  forms: ["0.5 mL single-dose prefilled syringe [FDA]."],
  moa: "Capsular polysaccharides of 20 serotypes conjugated to CRM197 induce opsonophagocytic antibody [FDA].",
  pk: ["Shake to a uniform white suspension [FDA]."],
  ind: { adult: ["Prevention of invasive disease and pneumonia caused by the 20 vaccine serotypes in adults 18 years and older [FDA]."], paed: ["Invasive disease from 6 weeks; otitis media (7 serotypes) from 6 weeks through 5 years [FDA]."] },
  adult: [["18 years and older", "0.5 mL IM, single dose [FDA]."]],
  paed: { tiers: ["Infants: 0.5 mL IM at 2, 4, 6 and 12–15 months [FDA]."], transition: "Single dose for adults.", calcNote: VAXNOTE },
  adj: { other: APNOEA + " Immunocompromised people may respond less [UNVERIFIED-KNOWLEDGE]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component or to diphtheria toxoid [FDA]."],
  ae: { common: ["Infants: irritability (> 60%), injection-site pain (> 30%), drowsiness (> 30%), decreased appetite, redness, swelling, fever [FDA].", "Adults: injection-site pain, myalgia, fatigue, headache [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "Apnoea in preterm infants [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT("PCV13 is the Bhutan schedule vaccine (6, 10 weeks, 9 months) [BT-NEML]."),
  calc: [],
  sources: [FDA("PREVNAR 20 (Pneumococcal 20-valent Conjugate Vaccine) — Pfizer/Wyeth", "d4e2cf51-e6a8-4103-bb1d-6120c6474ff8", "2026-07-24"), NEML_SRC],
  dose: { tagline: "20-valent pneumococcal conjugate — infants 2, 4, 6, 12–15 months; adults a single 0.5 mL IM dose.",
    adult: [{ ind: "18 years and older", text: "0.5 mL IM once." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6 and 12–15 months." }] }
});

FDB_M("pneumococcal-polysaccharide-vaccine-23", {
  inn: "Pneumococcal vaccine polyvalent, 23-valent polysaccharide (PPSV23, PNEUMOVAX 23)", atc: "J07AL01", cls: "Pneumococcal capsular polysaccharide vaccine", risk: "Standard",
  linked: ["pneumococcal-conjugate-vaccine-20-valent", "pcv13-vaccine"],
  forms: ["0.5 mL single-dose vial or prefilled syringe, clear solution [FDA]."],
  moa: "Purified capsular polysaccharides of 23 serotypes — T-cell-independent antibody; poor response under 2 years [FDA].",
  pk: ["Not mixed with other vaccines in one syringe [FDA]."],
  ind: { adult: ["Prevention of pneumococcal disease from the 23 serotypes in people 50 years and older [FDA]."], paed: ["2 years and older at increased risk [FDA]."] },
  adult: [["Single dose", "0.5 mL IM or SC (deltoid or lateral mid-thigh) [FDA]."], ["Revaccination", "Only for high-risk people per ACIP; not routine in immunocompetent people [FDA]."]],
  paed: { tiers: ["2 years and older at increased risk: 0.5 mL IM or SC [FDA].", "Under 2 years: not approved — no effective immune response [FDA]."], transition: "Same dose from 2 years.", calcNote: VAXNOTE },
  adj: { other: "Defer in moderate or severe acute illness. Caution in severely compromised cardiac or pulmonary function [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component [FDA]."],
  ae: { common: ["Injection-site pain/soreness (60%), swelling (20%), erythema (16%); headache (18%), asthenia/fatigue (13%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Cellulitis-like injection-site reactions [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PNEUMOVAX 23 (Pneumococcal Vaccine Polyvalent) — Merck", "bb362a20-6d91-4ae8-bebb-9ee8b2591814", "2024-10-24"), NEML_SRC],
  dose: { tagline: "23-valent polysaccharide pneumococcal vaccine — 0.5 mL IM/SC once from 50 years or 2+ years at risk.",
    adult: [{ ind: "50 years and older / at risk", text: "0.5 mL IM or SC once." }],
    child: [{ ind: "2 years and older at risk", text: "0.5 mL IM or SC." }, { ind: "Under 2 years", text: "Not approved." }] }
});
})();
