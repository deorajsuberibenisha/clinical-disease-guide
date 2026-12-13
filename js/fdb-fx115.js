/* Clinical Disease Guide — Drug monograph database, batch FX-115 (13 Dec 2026): 21-valent pneumococcal conjugate (CAPVAXIVE), chikungunya VLP
   vaccine (VIMKUNYA), smallpox and mpox vaccine (JYNNEOS), Ebola Zaire vaccine (ERVEBO), tick-borne encephalitis vaccine (TICOVAC).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025.
   Fixed volumes — no calculators. Same rules as js/fdb-a2.js. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-115 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";
const IMM = "Immunocompromised people, including those on immunosuppressive therapy, may respond less [FDA].";

FDB_M("pneumococcal-conjugate-vaccine-21-valent", {
  inn: "Pneumococcal 21-valent conjugate vaccine (PCV21, CAPVAXIVE)", atc: "J07AL02", cls: "Pneumococcal polysaccharide–CRM197 conjugate vaccine (adult serotype design)", risk: "Standard",
  linked: ["pneumococcal-conjugate-vaccine-20-valent", "pneumococcal-polysaccharide-vaccine-23", "pcv13-vaccine"],
  forms: ["0.5 mL single-dose prefilled syringe, clear to opalescent solution [FDA]."],
  moa: "21 serotypes (including 15A, 15C, 16F, 23A, 23B, 24F, 31, 35B — common in adult invasive disease) conjugated to CRM197 [FDA].",
  pk: ["Single dose [FDA]."],
  ind: { adult: ["Prevention of invasive pneumococcal disease and pneumonia from the 21 vaccine serotypes in adults 18 years and older [FDA]."], paed: ["Invasive disease in children 2 through 17 years at increased risk [FDA]."] },
  adult: [["Single dose", "0.5 mL IM once [FDA]."]],
  paed: { tiers: ["2–17 years at increased risk: 0.5 mL IM once [FDA].", "Under 2 years: not established [FDA]."], transition: "Same dose.", calcNote: VAXNOTE },
  adj: { immuno: IMM, other: "Syncope can follow injection [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component or to diphtheria toxoid [FDA]."],
  ae: { common: ["18–49 years: injection-site pain (73%), fatigue (36%), headache (28%), myalgia (16%), erythema, swelling [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT("PCV13 is the Bhutan schedule pneumococcal vaccine [BT-NEML]."),
  calc: [],
  sources: [FDA("CAPVAXIVE (Pneumococcal 21-valent Conjugate Vaccine) — Merck", "1a264c2f-d2f8-4ab5-bc5e-fbed0001ede6", "2026-06-17"), NEML_SRC],
  dose: { tagline: "Adult-focused 21-valent pneumococcal conjugate — single 0.5 mL IM dose (adults; at-risk children 2–17).",
    adult: [{ ind: "18 years and older", text: "0.5 mL IM once." }],
    child: [{ ind: "2–17 years at increased risk", text: "0.5 mL IM once." }, { ind: "Under 2 years", text: "Not established." }] }
});

FDB_M("chikungunya-vaccine", {
  inn: "Chikungunya vaccine, recombinant VLP, adsorbed (VIMKUNYA)", atc: "J07BX", cls: "Virus-like-particle vaccine (chikungunya virus)", risk: "Standard",
  linked: ["japanese-encephalitis-vaccine"],
  forms: ["0.8 mL single-dose prefilled syringe, white cloudy suspension [FDA]."],
  moa: "Non-infectious virus-like particles of CHIKV capsid and E1/E2 envelope proteins (Senegal 37997 strain) induce neutralising antibody — no live virus [FDA].",
  pk: ["Single dose; may be held at room temperature (up to 25 °C) for 2 hours after leaving the refrigerator [FDA]."],
  ind: { adult: ["Prevention of chikungunya disease in people 12 years and older — accelerated approval based on neutralising antibody; clinical benefit to be confirmed [FDA]."], paed: ["From 12 years [FDA]."] },
  adult: [["Single dose", "0.8 mL IM once [FDA]."]],
  paed: { tiers: ["12 years and older: 0.8 mL IM once [FDA].", "Under 12 years: not established [FDA]."], transition: "Same dose from 12 years.", calcNote: VAXNOTE },
  adj: { immuno: IMM },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component [FDA]."],
  ae: { common: ["Injection-site pain (24%); fatigue (20%), headache (18%), myalgia (18%) [FDA]."], serious: ["Anaphylaxis [FDA]", "Syncope [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VIMKUNYA (Chikungunya Vaccine, Recombinant, Adsorbed) — Bavarian Nordic", "5e9a8ff0-3fdf-448a-97b3-83e6b904d864", "2026-04-27"), NEML_SRC],
  dose: { tagline: "Non-live chikungunya VLP vaccine — single 0.8 mL IM dose from 12 years (accelerated approval).",
    adult: [{ ind: "12 years and older", text: "0.8 mL IM once." }],
    child: [{ ind: "12 years and older", text: "0.8 mL IM once." }, { ind: "Under 12 years", text: "Not established." }] }
});

FDB_M("smallpox-mpox-vaccine", {
  inn: "Smallpox and mpox vaccine, live, non-replicating (MVA-BN, JYNNEOS)", atc: "J07BX01", cls: "Live non-replicating modified vaccinia Ankara vaccine", risk: "Standard",
  linked: ["vaccinia-immunoglobulin", "tecovirimat"],
  forms: ["0.5 mL dose: ready-to-use single vial, or lyophilised antigen + diluent (two-vial) [FDA].", "Frozen storage; once thawed may be kept at 2–8 °C for 4 weeks [FDA]."],
  moa: "Modified vaccinia Ankara does not replicate in human cells but induces orthopoxvirus-neutralising antibody against smallpox and mpox [FDA].",
  pk: ["Two doses 4 weeks apart [FDA]."],
  ind: { adult: ["Prevention of smallpox and mpox in adults 18 years and older at high risk [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Primary", "0.5 mL SC ×2, 4 weeks apart [FDA]."]],
  paed: { tiers: ["Under 18 years: not established [FDA]."], transition: "Adults only.", calcNote: VAXNOTE },
  adj: { immuno: IMM, other: "No contraindications are listed; a severe allergic reaction to a previous dose or component raises the risk — weigh against the risk of smallpox or mpox [FDA]." },
  tox: TOXV,
  contra: ["None listed in the current label [FDA]."],
  ae: { common: ["Injection-site pain (85%), redness (61%), swelling (52%), induration (45%), itching (43%); muscle pain (43%), headache (35%), fatigue (30%), nausea (17%), chills (10%) [FDA]."], serious: ["Myocarditis, pericarditis (post-marketing) [FDA]", "ADEM, Bell's palsy, optic neuritis (post-marketing) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Report chest pain or breathlessness after vaccination [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("JYNNEOS (Smallpox and Monkeypox Vaccine, Live, Non-replicating) — Bavarian Nordic", "b115e2e7-c24d-4306-b26c-8696ac61c9f7", "2025-03-31"), NEML_SRC],
  dose: { tagline: "Non-replicating smallpox/mpox vaccine for high-risk adults — 0.5 mL SC ×2, 4 weeks apart.",
    adult: [{ ind: "High-risk adults", text: "0.5 mL SC on day 0 and week 4." }],
    child: [{ ind: "Under 18 years", text: "Not established." }] }
});

FDB_M("ebola-zaire-vaccine", {
  inn: "Ebola Zaire vaccine, live (rVSVΔG-ZEBOV-GP, ERVEBO)", atc: "J07BX02", cls: "Live attenuated recombinant vesicular stomatitis virus vector vaccine", risk: "Standard",
  linked: ["ansuvimab"],
  forms: ["1 mL single-dose vial, frozen suspension (store at −80 to −60 °C) [FDA]."],
  moa: "Live recombinant VSV expressing Zaire ebolavirus glycoprotein induces protective immunity [FDA].",
  pk: ["Thaw at room temperature (not in a refrigerator); use within 4 hours; do not refreeze [FDA].", "Duration of protection unknown [FDA]."],
  ind: { adult: ["Prevention of disease caused by Zaire ebolavirus in people 12 months and older [FDA].", "Does not protect against other Ebolavirus species or Marburg virus [FDA]."], paed: ["From 12 months [FDA]."] },
  adult: [["Single dose", "1 mL IM once [FDA]."]],
  paed: { tiers: ["12 months and older: 1 mL IM once [FDA].", "Under 12 months: not established [FDA]."], transition: "Same dose.", calcNote: VAXNOTE },
  adj: { preg: "No adequate studies in pregnancy [FDA].", other: "Vaccine-virus RNA found in blood, saliva, urine and skin vesicle fluid — transmission is theoretically possible. Keep up infection-control practice [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component, including rice protein [FDA]."],
  ae: { common: ["Adults: injection-site pain (70%), headache (55%), feverishness (39%), myalgia (33%), fatigue, arthralgia (19%), chills; arthritis (5%), rash [FDA].", "12 months–2 years: feverishness (83%), crying, decreased appetite [FDA]."], serious: ["Anaphylaxis [FDA]", "Arthritis and vesicular rash [FDA]"] },
  monitor: ["Continue PPE and infection control after vaccination [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ERVEBO (Ebola Zaire Vaccine, Live) — Merck", "2b1db7a1-c3f2-42e5-8499-91724edbf65e", "2026-04-20"), NEML_SRC],
  dose: { tagline: "Live Ebola Zaire vaccine — single 1 mL IM dose from 12 months; frozen storage.",
    adult: [{ ind: "At risk / outbreak response", text: "1 mL IM once." }],
    child: [{ ind: "12 months and older", text: "1 mL IM once." }] }
});

FDB_M("tick-borne-encephalitis-vaccine", {
  inn: "Tick-borne encephalitis vaccine, inactivated (TICOVAC)", atc: "J07BA01", cls: "Inactivated whole-virus vaccine (TBE virus)", risk: "Standard",
  linked: ["japanese-encephalitis-vaccine"],
  forms: ["Prefilled syringe: 0.25 mL (1–15 years) and 0.5 mL (16 years and older); contains human albumin [FDA]."],
  moa: "Inactivated TBE virus (Neudörfl strain) adsorbed on aluminium hydroxide induces neutralising antibody [FDA].",
  pk: ["Complete the primary series at least 1 week before exposure [FDA]."],
  ind: { adult: ["Prevention of tick-borne encephalitis [FDA]."], paed: ["From 1 year [FDA]."] },
  adult: [["16 years and older", "0.5 mL IM: day 0; 14 days–3 months later; then 5–12 months after the second [FDA]."], ["Booster", "Fourth dose at least 3 years after the primary series if exposure continues [FDA]."]],
  paed: { tiers: ["1–15 years: 0.25 mL IM: day 0; 1–3 months later; then 5–12 months after the second [FDA].", "Under 1 year: not established [FDA]."], transition: "0.5 mL from 16 years.", calcNote: VAXNOTE },
  adj: { immuno: IMM, other: "Contains human albumin — extremely remote risk of viral or vCJD transmission [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component [FDA]."],
  ae: { common: ["1–15 years: tenderness (18%), pain (11%), headache (11%), fever (10%), restlessness (9%) [FDA].", "16–65 years: local tenderness and pain, fatigue, headache [FDA]."], serious: ["Anaphylaxis [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("TICOVAC (Tick-Borne Encephalitis Vaccine) — Pfizer", "da102644-62a9-41c2-8a91-6fc19a03e6f1", "2026-03-17"), NEML_SRC],
  dose: { tagline: "Inactivated TBE vaccine — 3 doses (0.25 mL 1–15 y, 0.5 mL 16+); booster after 3+ years if exposed.",
    adult: [{ ind: "16 years and older", text: "0.5 mL IM: day 0, 14 days–3 months, then 5–12 months later." }],
    child: [{ ind: "1–15 years", text: "0.25 mL IM: day 0, 1–3 months, then 5–12 months later." }] }
});
})();
