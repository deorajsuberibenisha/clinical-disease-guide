/* Clinical Disease Guide — Drug monograph database, batch FX-136 (13 Dec 2026): coagulation factor and DTaP-based childhood vaccines —
   4-factor prothrombin complex concentrate (KCENTRA), DTaP-IPV (KINRIX), DTaP-HepB-IPV (PEDIARIX), DTaP-IPV/Hib (PENTACEL), DTaP (DAPTACEL).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025.
   ATC: B02BD via NLM RxClass; vaccines use WHO groups J07CA (combinations) / J07AJ (pertussis). Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-136 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const EPI = "Bhutan's routine programme uses its own listed combination vaccines — follow the national immunisation schedule [UNVERIFIED-KNOWLEDGE].";
const VTOX = { human: "No overdose section in the label [FDA].", animal: NOLD, manage: "Not applicable — single measured doses [UNVERIFIED-KNOWLEDGE]." };
const PERT_CI = ["Encephalopathy within 7 days of a previous pertussis-containing vaccine with no other cause [FDA].", "Progressive neurological disorder until treatment is established and the condition is stable [FDA]."];
const PERT_WP = ["After a previous pertussis vaccine: fever ≥ 40.5 °C, hypotonic-hyporesponsive episode or inconsolable crying ≥ 3 h within 48 h, or seizures within 3 days — weigh benefits and risks [FDA]", "Guillain-Barré syndrome within 6 weeks of a previous tetanus-toxoid vaccine — weigh benefits and risks [FDA]", "Syncope after injection — prevent falls [FDA]", "Apnoea after IM vaccination in some preterm infants [FDA]"];
const IM = "0.5 mL intramuscular; not in the gluteal area [FDA].";

FDB_M("prothrombin-complex-concentrate", {
  inn: "Prothrombin complex concentrate, 4-factor (human) (KCENTRA)", atc: "B02BD", cls: "Coagulation factor replacement — factors II, VII, IX, X with proteins C and S", risk: "High",
  linked: ["phytomenadione", "warfarin", "tranexamic-acid"],
  forms: ["Lyophilised powder, single-dose vials of about 500 or 1000 units (factor IX) with factors II, VII, X and proteins C and S; contains heparin [FDA]."],
  moa: "Supplies the vitamin K-dependent factors II, VII, IX and X (the prothrombin complex) plus proteins C and S, replacing those lowered by vitamin K antagonists [FDA].",
  pk: ["IV at 0.12 mL/kg/min (about 3 units/kg/min), up to 8.4 mL/min [FDA]."],
  ind: { adult: ["Urgent reversal of vitamin K antagonist (e.g. warfarin) anticoagulation in adults with acute major bleeding or needing urgent surgery/invasive procedure [FDA]."], paed: ["Not studied in children [FDA]."] },
  adult: [["INR 2 to < 4", "25 units/kg (max 2,500 units) [FDA]."], ["INR 4–6", "35 units/kg (max 3,500 units) [FDA]."], ["INR > 6", "50 units/kg (max 5,000 units) [FDA]."], ["With every dose", "Give vitamin K at the same time; repeat dosing not recommended; dose on weight up to 100 kg [FDA]."]],
  paed: { tiers: ["Not studied [FDA]."], transition: "Adults only.", calcNote: "Units/kg by INR band, capped at 100 kg — use the table." },
  adj: { other: "Use the actual factor IX potency printed on the vial [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Thrombosis risk rises with dose [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anaphylaxis or severe reaction to KCENTRA or components (heparin, factors, proteins C/S, antithrombin III, albumin) [FDA].", "Disseminated intravascular coagulation [FDA].", "Known heparin-induced thrombocytopenia (contains heparin) [FDA]."],
  ae: { common: ["≥ 2.8%: headache, nausea/vomiting, hypotension, anaemia [FDA]."], serious: ["Arterial and venous thromboembolism, fatal and non-fatal [FDA]", "Hypersensitivity [FDA]", "Possible transmission of infectious agents, e.g. viruses, vCJD (human plasma) [FDA]"] },
  monitor: ["INR and clinical response during and after treatment; INR usually ≤ 1.3 within 30 min in trials [FDA].", "Signs of thrombosis [FDA]."],
  local: notBT("Fresh frozen plasma and vitamin K are the usual options [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("KCENTRA (prothrombin complex concentrate, human) — CSL Behring", "eee1afb8-324c-42e4-8bf0-f0c9da5e6d42", "2023-05-16"), NEML_SRC],
  dose: { tagline: "Rapid warfarin reversal for major bleeding or urgent surgery — 25/35/50 units/kg by INR, with IV vitamin K.",
    boxedTitle: "Arterial and venous thromboembolic complications", boxed: "Patients on vitamin K antagonists have conditions that predispose to thromboembolism. Weigh the benefit of reversal against the thrombotic risk, especially with previous thromboembolism, and restart anticoagulation as soon as the thrombotic risk outweighs the bleeding risk. Fatal and non-fatal arterial and venous thromboembolism have been reported (translated from label).",
    adult: [{ ind: "Warfarin reversal", text: "INR 2–<4: 25 units/kg; 4–6: 35 units/kg; >6: 50 units/kg (weight capped at 100 kg) + vitamin K." }],
    child: [{ ind: "Children", text: "Not studied." }] }
});

FDB_M("dtap-ipv-vaccine", {
  inn: "Diphtheria, tetanus, acellular pertussis and inactivated poliovirus vaccine (DTaP-IPV; KINRIX)", atc: "J07CA", cls: "Combined childhood booster vaccine (inactivated)", risk: "Low",
  linked: ["dtap-hepb-ipv-vaccine", "dtap-ipv-hib-vaccine", "dtap-vaccine", "hexavalent-vaccine"],
  forms: ["0.5 mL suspension for IM injection [FDA]."],
  moa: "Toxoids and pertussis antigens plus inactivated poliovirus induce protective antibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well before use [FDA]."],
  ind: { adult: ["Not for adults [UNVERIFIED-KNOWLEDGE]."], paed: ["Single dose at 4–6 years as the 5th DTaP and 4th IPV dose, in children whose earlier DTaP doses were INFANRIX and/or PEDIARIX [FDA]."] },
  adult: [["Adults", "Not indicated [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["4–6 years (before 7th birthday): single 0.5 mL IM dose [FDA]."], transition: "Older children/adults use Tdap boosters [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Contains neomycin and polymyxin B traces [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction after any diphtheria-, tetanus-, pertussis- or polio-containing vaccine, or any component including neomycin and polymyxin B [FDA]."].concat(PERT_CI),
  ae: { common: ["Local (≥ 25%): redness, increased arm circumference, swelling [FDA].", "General (≥ 15%): drowsiness, fever, loss of appetite [FDA]."], serious: PERT_WP.slice(0, 3) },
  monitor: ["Observe for syncope and allergic reaction after injection [FDA]."],
  local: notBT(EPI),
  calc: [],
  sources: [FDA("KINRIX (DTaP-IPV) vaccine — GlaxoSmithKline", "6b5f89e9-1292-4f13-5590-44c874bf299c", "2026-05-14"), NEML_SRC],
  dose: { tagline: "Pre-school DTaP-polio booster — one 0.5 mL IM dose at 4–6 years.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "4–6 years", text: "Single 0.5 mL IM dose." }] }
});

FDB_M("dtap-hepb-ipv-vaccine", {
  inn: "DTaP–hepatitis B (recombinant)–inactivated poliovirus vaccine (PEDIARIX)", atc: "J07CA", cls: "Combined infant primary-series vaccine (inactivated)", risk: "Low",
  linked: ["dtap-ipv-vaccine", "dtap-ipv-hib-vaccine", "hexavalent-vaccine", "hepatitis-b-vaccine"],
  forms: ["0.5 mL suspension for IM injection [FDA]."],
  moa: "Toxoids, pertussis antigens, hepatitis B surface antigen and inactivated poliovirus induce protective antibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well before use [FDA]."],
  ind: { adult: ["Not for adults [UNVERIFIED-KNOWLEDGE]."], paed: ["3-dose primary series against diphtheria, tetanus, pertussis, hepatitis B and polio in infants of HBsAg-negative mothers; from 6 weeks to before 7th birthday [FDA]."] },
  adult: [["Adults", "Not indicated [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Three 0.5 mL IM doses at 2, 4 and 6 months [FDA].", "Earliest 6 weeks; not after 7th birthday [FDA]."], transition: "Boosters with other DTaP/IPV products [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose — no calculator." },
  adj: { other: IM },
  tox: VTOX,
  contra: ["Severe allergic reaction after any diphtheria-, tetanus-, pertussis-, hepatitis B- or polio-containing vaccine, or any component [FDA]."].concat(PERT_CI),
  ae: { common: ["≥ 25%: injection-site pain, redness, swelling; fever ≥ 38 °C; drowsiness, irritability, loss of appetite [FDA]."], serious: ["Higher fever rates than separate vaccines [FDA]"].concat(PERT_WP.slice(1)) },
  monitor: ["Temperature after vaccination [UNVERIFIED-KNOWLEDGE].", "Observe for syncope and allergic reaction [FDA]."],
  local: notBT(EPI),
  calc: [],
  sources: [FDA("PEDIARIX (DTaP-HepB-IPV) vaccine — GlaxoSmithKline", "b63c4c7d-3dbf-419d-84cc-2c1957b92be7", "2026-05-14"), NEML_SRC],
  dose: { tagline: "Infant 3-in-1 combination (DTaP + hepatitis B + polio) — 0.5 mL IM at 2, 4 and 6 months.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6 months." }] }
});

FDB_M("dtap-ipv-hib-vaccine", {
  inn: "DTaP–inactivated poliovirus–Haemophilus b conjugate vaccine (PENTACEL)", atc: "J07CA", cls: "Combined infant vaccine (inactivated)", risk: "Low",
  linked: ["dtap-ipv-vaccine", "dtap-hepb-ipv-vaccine", "dtap-vaccine", "hexavalent-vaccine"],
  forms: ["Liquid DTaP-IPV used to reconstitute lyophilised ActHIB; 0.5 mL dose [FDA]."],
  moa: "Toxoids, pertussis antigens, inactivated poliovirus and Hib polysaccharide-tetanus conjugate induce protective antibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Reconstitute and give immediately [FDA]."],
  ind: { adult: ["Not for adults [UNVERIFIED-KNOWLEDGE]."], paed: ["4-dose series against diphtheria, tetanus, pertussis, polio and invasive Hib disease, from 6 weeks to before 5th birthday [FDA]."] },
  adult: [["Adults", "Not indicated [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["0.5 mL IM at 2, 4, 6 and 15–18 months [FDA].", "First dose as early as 6 weeks [FDA]."], transition: "Pre-school DTaP-IPV booster afterwards [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Three doses complete primary protection against diphtheria, tetanus, Hib and polio; four for pertussis [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction after Pentacel, any ingredient, or any diphtheria, tetanus, pertussis, polio or Hib vaccine [FDA]."].concat(PERT_CI),
  ae: { common: ["Systemic (> 50%): fussiness/irritability, inconsolable crying [FDA].", "Local (> 30%): tenderness, increased arm circumference [FDA]."], serious: PERT_WP },
  monitor: ["Observe for syncope and allergic reaction [FDA]."],
  local: notBT(EPI),
  calc: [],
  sources: [FDA("PENTACEL (DTaP-IPV/Hib) vaccine — Sanofi Pasteur", "67d5c665-ca88-49ba-b7d3-7145d9878cf0", "2026-11-20"), NEML_SRC],
  dose: { tagline: "Infant DTaP + polio + Hib combination — 0.5 mL IM at 2, 4, 6 and 15–18 months.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6, 15–18 months." }] }
});

FDB_M("dtap-vaccine", {
  inn: "Diphtheria, tetanus and acellular pertussis vaccine (DTaP; DAPTACEL)", atc: "J07AJ", cls: "Childhood acellular pertussis combination vaccine (inactivated)", risk: "Low",
  linked: ["dtap-ipv-vaccine", "dtap-ipv-hib-vaccine", "dtap-hepb-ipv-vaccine", "hexavalent-vaccine"],
  forms: ["0.5 mL suspension for IM injection [FDA]."],
  moa: "Diphtheria and tetanus toxoids with acellular pertussis antigens induce protective antibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Shake well before use [FDA]."],
  ind: { adult: ["Not for adults [UNVERIFIED-KNOWLEDGE]."], paed: ["5-dose series from 6 weeks to before 7th birthday [FDA]."] },
  adult: [["Adults", "Not indicated [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["0.5 mL IM at 2, 4 and 6 months (6–8 weeks apart), 15–20 months and 4–6 years [FDA].", "First dose as early as 6 weeks [FDA]."], transition: "Tdap from 7 years [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Four doses complete primary pertussis immunisation; the 5th is a booster [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction after DAPTACEL or any tetanus, diphtheria or pertussis vaccine, or any component [FDA]."].concat(PERT_CI),
  ae: { common: ["Systemic (> 50%): fussiness/irritability, inconsolable crying, decreased activity [FDA].", "Fever ≥ 38 °C in 6–16% [FDA]."], serious: PERT_WP },
  monitor: ["Observe for syncope and allergic reaction [FDA]."],
  local: notBT(EPI),
  calc: [],
  sources: [FDA("DAPTACEL (DTaP) vaccine — Sanofi Pasteur", "06f34d0f-4e72-41d3-967f-8abf3f2005c1", "2026-09-02"), NEML_SRC],
  dose: { tagline: "Childhood DTaP — 5 doses of 0.5 mL IM at 2, 4, 6, 15–20 months and 4–6 years.",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "6 weeks – 6 years", text: "0.5 mL IM × 5 doses." }] }
});
})();
