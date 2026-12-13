/* Clinical Disease Guide — Drug monograph database, batch FX-116 (13 Dec 2026): anthrax vaccine adsorbed (BioThrax), human rabies immune
   globulin (HYPERRAB), live attenuated intranasal influenza vaccine (FluMist), protein-subunit COVID-19 vaccine (NUVAXOVID 2026-27),
   CpG-adjuvanted hepatitis B vaccine (HEPLISAV-B). Sources: current FDA package inserts (DailyMed set IDs); research copies in
   _work/research/labels/. Bhutan alternatives named where the NEML lists one. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-116 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";
const IMM = "Immunocompromised people, including those on immunosuppressive therapy, may respond less [FDA].";
const POP = { min_age_months: null, max_age_months: null, min_weight_kg: null, max_weight_kg: null };

FDB_M("anthrax-vaccine-adsorbed", {
  inn: "Anthrax vaccine adsorbed (AVA, BioThrax)", atc: "J07AC01", cls: "Inactivated cell-free filtrate vaccine (Bacillus anthracis protective antigen)", risk: "High",
  linked: ["anthrax-immunoglobulin", "ciprofloxacin", "doxycycline"],
  forms: ["5 mL multidose vial (ten 0.5 mL doses); stopper contains natural rubber latex [FDA]."],
  moa: "Cell-free filtrate of an avirulent B. anthracis strain rich in protective antigen, adsorbed on aluminium hydroxide — antibody blocks anthrax toxin [FDA].",
  pk: ["Post-exposure efficacy is based only on animal models of inhalational anthrax [FDA]."],
  ind: { adult: ["Pre-exposure prophylaxis in people 18–65 years at high occupational or other risk [FDA].", "Post-exposure prophylaxis after suspected or confirmed exposure, with recommended antibacterials [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Pre-exposure (IM)", "0.5 mL IM at 0, 1 and 6 months; boosters 6 and 12 months after the primary series, then every 12 months [FDA]."], ["Pre-exposure (SC, bleeding risk)", "0.5 mL SC at 0, 2, 4 weeks and 6 months; same boosters [FDA]."], ["Post-exposure", "0.5 mL SC at 0, 2 and 4 weeks with antimicrobial therapy [FDA]."]],
  paed: { tiers: ["Under 18 years: not established [FDA]."], transition: "Adults 18–65 only.", calcNote: VAXNOTE },
  adj: { preg: "Can cause fetal harm — weigh benefit against fetal risk; tell the patient [FDA].", other: "Latex in the vial stopper [FDA]." },
  tox: TOXV,
  contra: ["Anaphylaxis after a previous dose or to any component, including aluminium, benzethonium chloride and formaldehyde [FDA]."],
  ae: { common: ["Injection-site tenderness, pain, erythema, oedema, arm motion limitation (≥ 10%); muscle aches, headache, fatigue (≥ 5%) [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Pregnancy status before vaccination [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BioThrax (Anthrax Vaccine Adsorbed) — Emergent BioDefense", "e0b11800-8922-11df-b3d7-0002a5d5c51b", "2026-10-23"), NEML_SRC],
  dose: { tagline: "Anthrax vaccine for high-risk adults 18–65 — IM 0, 1, 6 months with yearly boosters; post-exposure SC 0, 2, 4 weeks with antibiotics.",
    cautionTitle: "Pregnancy", caution: "BioThrax can cause fetal harm — weigh the benefit against the fetal risk (translated from label section 5.3).",
    adult: [{ ind: "Pre-exposure", text: "0.5 mL IM at 0, 1, 6 months; boosters at +6, +12 months then yearly." }, { ind: "Post-exposure", text: "0.5 mL SC at 0, 2, 4 weeks with antibiotics." }],
    child: [{ ind: "Under 18 years", text: "Not established." }] }
});

FDB_M("rabies-immunoglobulin-human", {
  inn: "Rabies immune globulin (human), HRIG (HYPERRAB 300 IU/mL)", atc: "J06BB05", cls: "Human hyperimmune immunoglobulin (passive immunisation)", risk: "High",
  linked: ["rabies-vaccine", "rabies-immunoglobulin-equine", "tetanus-immunoglobulin"],
  forms: ["300 IU/mL solution: 1 mL, 3 mL and 5 mL single-dose vials [FDA]."],
  moa: "Neutralising anti-rabies antibody bridges the gap until the vaccine response develops [FDA].",
  pk: ["Give with the first vaccine dose, or within 7 days of it; after 7 days the vaccine antibody response is presumed and HRIG is not indicated [FDA]."],
  ind: { adult: ["Post-exposure prophylaxis, with rabies vaccine, for anyone suspected of exposure who has not been previously vaccinated [FDA].", "Not for people previously vaccinated with a confirmed adequate titre — vaccine only [FDA]."], paed: ["Same weight-based dose; the label's schedule applies to all ages, though section 8.4 lists paediatric safety and effectiveness as not established [FDA]."] },
  adult: [["Post-exposure", "20 IU/kg (0.0665 mL/kg) once, as soon as possible, ideally with the first vaccine dose. Infiltrate the full dose into and around the wound(s) if feasible; give any remainder IM away from the vaccine site [FDA]."], ["Wound care first", "Wash all wounds immediately with soap and water; irrigate with povidone-iodine if available [FDA]."]],
  paed: { tiers: ["20 IU/kg once, as for adults [FDA]."], transition: "Same per-kg dose.", calcNote: "20 IU/kg = 0.0665 mL/kg of the 300 IU/mL product." },
  adj: { other: "Do not exceed 20 IU/kg — more may suppress the vaccine response [UNVERIFIED-KNOWLEDGE]. Never give alone. Made from human plasma — infection-transmission risk [FDA]." },
  tox: { human: "Overdose may partially suppress active antibody production from the vaccine [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "No specific treatment [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site pain, headache, injection-site nodule, abdominal pain, diarrhoea, nasal congestion, oropharyngeal pain (> 5%) [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Complete the full rabies vaccine course [FDA]."],
  local: { neml: "Human RIG is not on the Bhutan NEML 2025; equine rabies immunoglobulin (ERIG) is the listed product [BT-NEML].", strengths: "Not available through the Bhutan formulary — use ERIG.", stg: "Not in Bhutan STG 2024 [BT-STG]." },
  calc: [{ drug: "rabies-immunoglobulin-human", indication_id: "pep", label: "20 IU/kg once, wound infiltration", route: "Infiltration / IM", population: POP, basis: "mg_per_kg", dose: { value: 20, unit: "IU", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual", formulations: [{ form: "inj", strength: 300, unit: "IU/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["Once only", "With rabies vaccine dose 1"], sources: ["FDA"] }],
  sources: [FDA("HYPERRAB (Rabies Immune Globulin [Human]) 300 IU/mL — Grifols", "f82880b8-998c-4659-8f20-6dcc81f258e9", "2026-11-01"), NEML_SRC],
  dose: { tagline: "Human rabies immunoglobulin — 20 IU/kg once, infiltrated into the wound, with the first rabies vaccine dose.",
    adult: [{ ind: "Post-exposure (unvaccinated)", text: "20 IU/kg once, into and around the wound; remainder IM.", calc: ["pep"] }],
    child: [{ ind: "Post-exposure", text: "20 IU/kg once, same method.", calc: ["pep"] }] }
});

FDB_M("influenza-vaccine-live-intranasal", {
  inn: "Influenza vaccine live, intranasal (LAIV, FluMist)", atc: "J07BB03", cls: "Live attenuated cold-adapted influenza vaccine", risk: "Standard",
  linked: ["influenza-vaccine", "oseltamivir"],
  forms: ["0.2 mL single-dose intranasal sprayer [FDA]."],
  moa: "Live attenuated, cold-adapted influenza A and B strains replicate in the nose and induce mucosal and systemic immunity [FDA].",
  pk: ["Annual seasonal composition [FDA]."],
  ind: { adult: ["Prevention of influenza in people 2 through 49 years [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["9–49 years", "0.2 mL once (0.1 mL per nostril) [FDA]."]],
  paed: { tiers: ["2–8 years: 1 or 2 doses of 0.2 mL by vaccination history; if 2, at least 1 month apart [FDA].", "Under 2 years: not approved — more hospitalisation and wheezing [FDA]."], transition: "Single dose from 9 years.", calcNote: VAXNOTE },
  adj: { other: "Children under 5 with recurrent wheezing and anyone with asthma may wheeze more. If GBS within 6 weeks of a previous flu vaccine, weigh benefit [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component including egg protein, or after any influenza vaccine [FDA].", "Children and adolescents through 17 years on aspirin or aspirin-containing therapy (Reye syndrome) [FDA]."],
  ae: { common: ["Runny nose or nasal congestion; fever > 100 °F (2–6 years); sore throat (adults) [FDA]."], serious: ["Wheezing [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Avoid aspirin for 4 weeks after vaccination in under-18s [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Inactivated influenza vaccine is the NEML product [BT-NEML]."),
  calc: [],
  sources: [FDA("FluMist (Influenza Vaccine Live, Intranasal) — MedImmune/AstraZeneca", "b8f34cfb-ee00-4b4a-aff8-643fe6f1d9e1", "2026-07-22"), NEML_SRC],
  dose: { tagline: "Needle-free live nasal flu vaccine for ages 2–49 — 0.1 mL each nostril; not for asthma, under-2s or children on aspirin.",
    adult: [{ ind: "9–49 years", text: "0.2 mL intranasal once (0.1 mL per nostril)." }],
    child: [{ ind: "2–8 years", text: "0.2 mL intranasal; 2 doses 1 month apart if vaccine-naive." }, { ind: "Under 2 years", text: "Not approved." }] }
});

FDB_M("covid-19-vaccine-protein-subunit", {
  inn: "COVID-19 vaccine, adjuvanted, recombinant spike protein (NUVAXOVID 2026-2027 Formula)", atc: "J07BN", cls: "Recombinant protein nanoparticle vaccine with Matrix-M adjuvant", risk: "Standard",
  linked: ["sars-cov-2-covid-19-vaccine-mrna-spike-protein", "sars-cov-2-covid-19-vaccine-vector-non-replicating"],
  forms: ["0.5 mL single-dose prefilled syringe [FDA]."],
  moa: "Recombinant SARS-CoV-2 spike protein nanoparticles with Matrix-M adjuvant (Quillaja saponins) [FDA].",
  pk: ["Check the syringe says 2026-2027 Formula [FDA]."],
  ind: { adult: ["Prevention of COVID-19 in people 65 years and older, or 12–64 years with at least one high-risk condition [FDA]."], paed: ["12–17 years with a high-risk condition [FDA]."] },
  adult: [["Single dose", "0.5 mL IM; at least 2 months after any previous COVID-19 vaccine [FDA]."]],
  paed: { tiers: ["12–17 years with a high-risk condition: 0.5 mL IM once [FDA].", "Under 12 years: not approved [FDA]."], transition: "Same dose.", calcNote: VAXNOTE },
  adj: { other: "Clinical-trial evidence of increased myocarditis and pericarditis risk [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component or after a previous Novavax COVID-19 vaccine [FDA]."],
  ae: { common: ["Injection-site tenderness (77%) and pain (64%), muscle pain (57%), fatigue (56%), headache (55%), malaise (43%) [FDA]."], serious: ["Myocarditis and pericarditis [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Seek care for chest pain, breathlessness or palpitations after vaccination [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NUVAXOVID 2026-2027 Formula (COVID-19 Vaccine, Adjuvanted) — Novavax/Sanofi", "9afb20dd-54ee-475a-98f3-5bfcf9546faf", "2026-08-25"), NEML_SRC],
  dose: { tagline: "Non-mRNA protein COVID-19 vaccine — single 0.5 mL IM dose for 65+ or high-risk 12–64, ≥ 2 months after the last COVID dose.",
    adult: [{ ind: "65+ or high-risk 12–64", text: "0.5 mL IM once." }],
    child: [{ ind: "12–17 years, high risk", text: "0.5 mL IM once." }] }
});

FDB_M("hepatitis-b-vaccine-adjuvanted", {
  inn: "Hepatitis B vaccine (recombinant), CpG 1018-adjuvanted (HEPLISAV-B)", atc: "J07BC01", cls: "Recombinant HBsAg vaccine with TLR9-agonist adjuvant", risk: "Standard",
  linked: ["hepatitis-b-vaccine", "hepatitis-a-b-vaccine", "hepatitis-b-immunoglobulin"],
  forms: ["0.5 mL single-dose prefilled syringe (20 mcg HBsAg + 3000 mcg CpG 1018) [FDA]."],
  moa: "HBsAg with a CpG 1018 TLR9 adjuvant — protective anti-HBs after only 2 doses [FDA].",
  pk: ["Two-dose schedule [FDA]."],
  ind: { adult: ["Prevention of infection by all known HBV subtypes in adults 18 years and older [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Primary", "0.5 mL IM (deltoid) at 0 and 1 month [FDA]."]],
  paed: { tiers: ["Under 18 years: not established — use standard hepatitis B vaccine [FDA]."], transition: "Adults only.", calcNote: VAXNOTE },
  adj: { immuno: IMM, other: "May not prevent infection if hepatitis B is already present but unrecognised [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction after any hepatitis B vaccine or to any component, including yeast [FDA]."],
  ae: { common: ["Injection-site pain (9–39%); fatigue (10–17%), headache (5–17%) [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Post-vaccination anti-HBs in health workers and immunocompromised people [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Standard hepatitis B vaccine is on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("HEPLISAV-B (Hepatitis B Vaccine, Adjuvanted) — Dynavax", "d61c7f99-438b-4cac-ae10-997ff4c0fd1f", "2026-02-19"), NEML_SRC],
  dose: { tagline: "Two-dose adult hepatitis B vaccine — 0.5 mL IM at 0 and 1 month.",
    adult: [{ ind: "18 years and older", text: "0.5 mL IM at 0 and 1 month." }],
    child: [{ ind: "Under 18 years", text: "Not established — use standard vaccine." }] }
});
})();
