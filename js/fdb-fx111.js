/* Clinical Disease Guide — Drug monograph database, batch FX-111 (13 Dec 2026): typhoid Vi polysaccharide vaccine, oral typhoid Ty21a vaccine,
   oral cholera vaccine (CVD 103-HgR), Japanese encephalitis vaccine (inactivated, Vero cell), hepatitis A vaccine.
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025 or the national
   schedule (checked against _work/research/neml-2025.txt and the WHO schedule record of 26 Nov 2026). Vaccines: fixed volumes, so no calculators.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). Shown in the A–Z via fdbExtra. */
(function () { // FX-111 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";

FDB_M("typhoid-vi-polysaccharide-vaccine", {
  inn: "Typhoid Vi polysaccharide vaccine (Typhim Vi)", atc: "J07AP03", cls: "Inactivated polysaccharide vaccine (Salmonella Typhi)", risk: "Standard",
  linked: ["typhoid-vaccine-live-oral-ty21a", "azithromycin", "ceftriaxone"],
  forms: ["Injection 0.5 mL prefilled syringe or 20-dose vial; each 0.5 mL dose contains 25 mcg purified Vi capsular polysaccharide of S. Typhi Ty2 [FDA]."],
  moa: "Vi capsular polysaccharide induces anti-Vi antibody; T-cell-independent, so responses in children under 2 years may be inadequate [FDA].",
  pk: ["Give at least 2 weeks before expected exposure [FDA].", "Store at 2–8 °C; do not freeze — discard if frozen [FDA]."],
  ind: { adult: ["Prevention of typhoid fever in travellers to endemic areas, household contacts of a carrier, and laboratory workers handling S. Typhi — not for routine use in the US [FDA]."], paed: ["Approved from 2 years of age [FDA]."] },
  adult: [["Primary", "0.5 mL IM, single dose, at least 2 weeks before exposure [FDA]."], ["Re-vaccination", "0.5 mL every 2 years if exposure continues [FDA]."]],
  paed: { tiers: ["2 years and older: 0.5 mL IM, as adults [FDA].", "Under 2 years: not established; antibody response may be inadequate [FDA]."], transition: "Same dose at all approved ages.", calcNote: VAXNOTE },
  adj: { preg: "Give in pregnancy only if clearly needed; where possible delay to the second or third trimester [FDA]." },
  tox: TOXV,
  contra: ["History of hypersensitivity to any component of the vaccine [FDA]."],
  ae: { common: ["Injection-site pain and tenderness; headache, malaise, fatigue, myalgia [FDA]."], serious: ["Allergic reactions (rare, post-marketing) [FDA]", "Syncope after injection [FDA]"] },
  monitor: ["Observe after injection; have anaphylaxis treatment ready [FDA]."],
  local: notBT("Typhoid prevention in Bhutan relies on safe water and food; treatment per the enteric fever chapter [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("TYPHIM VI (Salmonella typhi Ty2 Vi polysaccharide antigen) — Sanofi Pasteur", "ad1fbe7f-2995-45dd-92f3-7baccaab85d9", "2026-07-30"), NEML_SRC],
  dose: { tagline: "Injectable typhoid vaccine — 0.5 mL IM once from 2 years, at least 2 weeks before travel; repeat every 2 years if exposure continues.",
    adult: [{ ind: "Typhoid prevention", text: "0.5 mL IM once; booster 0.5 mL every 2 years with continued exposure." }],
    child: [{ ind: "2 years and older", text: "0.5 mL IM, as adults." }, { ind: "Under 2 years", text: "Not established." }] }
});

FDB_M("typhoid-vaccine-live-oral-ty21a", {
  inn: "Typhoid vaccine live oral Ty21a (Vivotif)", atc: "J07AP01", cls: "Live attenuated oral bacterial vaccine (Salmonella Typhi)", risk: "Standard",
  linked: ["typhoid-vi-polysaccharide-vaccine", "proguanil", "mefloquine"],
  forms: ["Enteric-coated capsules; blister of 4 capsules; each contains 2.0–10.0 × 10⁹ viable S. Typhi Ty21a [FDA]."],
  moa: "Live attenuated S. Typhi Ty21a multiplies briefly in the gut and induces local and systemic immunity [FDA].",
  pk: ["Complete all 4 doses at least 1 week before exposure [FDA].", "Not stable at room temperature — keep at 2–8 °C, including between doses [FDA]."],
  ind: { adult: ["Immunization against typhoid fever: travellers to endemic areas, household contacts of a carrier, laboratory workers — not routine in the US [FDA]."], paed: ["Children over 6 years [FDA]."] },
  adult: [["Primary course", "1 capsule on alternate days (days 1, 3, 5 and 7), swallowed whole about 1 hour before a meal with a cold or lukewarm drink (not above 37 °C) [FDA]."], ["Re-vaccination", "Repeat the full 4-capsule course every 5 years if exposure continues [FDA]."]],
  paed: { tiers: ["Over 6 years: as adults [FDA].", "Under 6 years: not indicated [FDA]."], transition: "Same course from 6 years.", calcNote: "Fixed capsule course — no calculator." },
  adj: { immuno: "Do not give to people with congenital or acquired immunodeficiency, including those on immunosuppressive or antimitotic drugs [FDA].", preg: "Give only if clearly needed [FDA].", other: "Sulfonamides and antibiotics may kill the vaccine strain — do not give together. Give proguanil only 10 days or more after the last capsule; mefloquine and chloroquine can be given together [FDA]." },
  tox: TOXV,
  contra: ["Hypersensitivity to any component or the capsule [FDA].", "Acute febrile illness [FDA].", "Congenital or acquired immunodeficiency, including immunosuppressive or antimitotic treatment [FDA]."],
  ae: { common: ["Abdominal pain (6.4%), nausea (5.8%), headache (4.8%), fever (3.3%), diarrhoea (2.9%), vomiting, rash [FDA]."], serious: ["Not described as common [NEP]"] },
  monitor: ["Confirm all 4 doses taken on alternate days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VIVOTIF (Typhoid Vaccine Live Oral Ty21a) — Bavarian Nordic", "09d800e3-427e-4973-9261-61592d662bbd", "2025-02-07"), NEML_SRC],
  dose: { tagline: "Oral typhoid vaccine — 1 capsule on days 1, 3, 5 and 7 from age 6; finish a week before travel; keep refrigerated.",
    cautionTitle: "Live vaccine: antibiotics and immunodeficiency",
    caution: "Do not give to people with immunodeficiency or on immunosuppressive treatment, during acute febrile or gastrointestinal illness, or with sulfonamides or antibiotics (they may inactivate the vaccine strain). Proguanil only 10 days or more after the final dose [FDA, translated].",
    adult: [{ ind: "Typhoid prevention", text: "1 capsule on alternate days ×4 (days 1, 3, 5, 7); repeat course every 5 years if exposed." }],
    child: [{ ind: "Over 6 years", text: "As adults." }, { ind: "Under 6 years", text: "Not indicated." }] }
});

FDB_M("cholera-vaccine-live-oral", {
  inn: "Cholera vaccine, live, oral (CVD 103-HgR, Vaxchora)", atc: "J07AE02", cls: "Live attenuated oral bacterial vaccine (Vibrio cholerae O1)", risk: "Standard",
  linked: ["oral-rehydration-salts", "doxycycline", "azithromycin"],
  forms: ["Two foil packets (buffer + lyophilised V. cholerae CVD 103-HgR), reconstituted with bottled water to one oral dose: 100 mL (50 mL for ages 2–5) [FDA]."],
  moa: "Live attenuated V. cholerae O1 (CVD 103-HgR) induces vibriocidal antibody after a single oral dose [FDA].",
  pk: ["Single dose at least 10 days before possible exposure [FDA].", "Shed in stool for at least 7 days [FDA]."],
  ind: { adult: ["Active immunization against V. cholerae serogroup O1 disease in people 2 through 64 years travelling to cholera-affected areas [FDA].", "Effectiveness not established in people living in cholera-affected areas or with prior immunity [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Travellers 6–64 years", "100 mL single oral dose, at least 10 days before exposure; no food or drink for 60 minutes before and after [FDA]."], ["Revaccination", "Safety and effectiveness not established [FDA]."]],
  paed: { tiers: ["2–5 years: 50 mL — discard half the reconstituted buffer before adding the active component [FDA].", "6 years and older: 100 mL [FDA].", "Under 2 years: not established [FDA]."], transition: "Full 100 mL dose from 6 years.", calcNote: "Fixed oral volume by age — no calculator." },
  adj: { immuno: "Safety and effectiveness not established in immunocompromised people; caution if close contacts are immunocompromised (vaccine strain is shed) [FDA].", preg: "Not absorbed systemically; maternal use not expected to expose the fetus [FDA].", other: "No oral or IV antibiotics within 14 days before vaccination. Give at least 10 days before starting chloroquine prophylaxis [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) to any ingredient or to a previous dose of any cholera vaccine [FDA]."],
  ae: { common: ["Adults: tiredness (31%), headache (29%), abdominal pain (19%), nausea/vomiting (18%), lack of appetite (17%), diarrhoea (4%) [FDA]."], serious: ["None common [NEP]"] },
  monitor: ["Prepare and give in a health facility that can dispose of medical waste [FDA]."],
  local: notBT("Cholera control in Bhutan is by ORS, safe water and outbreak response [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("VAXCHORA (Cholera Vaccine, Live, Oral) — Bavarian Nordic", "2d33d9ae-1fe6-477e-9285-8890f6e98be4", "2025-02-07"), NEML_SRC],
  dose: { tagline: "Single-dose oral cholera vaccine for travellers 2–64 years — 100 mL (50 mL age 2–5), 10+ days before exposure.",
    cautionTitle: "Live oral vaccine",
    caution: "No antibiotics within the 14 days before vaccination; give at least 10 days before chloroquine. Not established in immunocompromised people; shed in stool for at least 7 days — caution with immunocompromised household contacts [FDA, translated].",
    adult: [{ ind: "Travellers 6–64 years", text: "100 mL orally once; nothing by mouth 60 min before and after." }],
    child: [{ ind: "2–5 years", text: "50 mL orally once." }, { ind: "Under 2 years", text: "Not established." }] }
});

FDB_M("japanese-encephalitis-vaccine", {
  inn: "Japanese encephalitis vaccine, inactivated, adsorbed (Vero cell, IXIARO)", atc: "J07BA02", cls: "Inactivated viral vaccine (Japanese encephalitis virus)", risk: "Standard",
  linked: ["tick-borne-encephalitis-vaccine", "rabies-vaccine"],
  forms: ["Suspension for injection, 0.5 mL single-dose prefilled syringe; contains protamine sulfate [FDA]."],
  moa: "Inactivated JEV strain SA14-14-2 adsorbed to aluminium hydroxide induces neutralising antibody [FDA].",
  pk: ["Complete the 2-dose primary series at least 1 week before possible exposure [FDA]."],
  ind: { adult: ["Prevention of disease caused by Japanese encephalitis virus [FDA]."], paed: ["From 2 months of age [FDA]."] },
  adult: [["Primary series", "0.5 mL IM (deltoid) ×2, 28 days apart [FDA]."], ["Booster (17 years and older)", "0.5 mL once if the primary series was over 1 year ago and exposure continues or recurs [FDA]."]],
  paed: { tiers: ["2 months to under 3 years: 0.25 mL IM ×2, 28 days apart — expel half the syringe to the red line before injecting [FDA].", "3 years and older: 0.5 mL IM ×2, 28 days apart [FDA].", "Booster under 17 years: safety and immunogenicity not evaluated [FDA]."], transition: "0.5 mL from 3 years.", calcNote: VAXNOTE },
  adj: { immuno: "Immune response may be reduced in immunocompromised people [FDA].", preg: "Use in pregnancy only if clearly needed [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) after a previous dose of IXIARO or any other JE vaccine, or to any component including protamine sulfate [FDA]."],
  ae: { common: ["Adults: injection-site pain and tenderness (> 25%), headache (> 20%), myalgia (> 10%) [FDA].", "Infants: fever (> 20%), redness, irritability, diarrhoea [FDA]."], serious: ["Hypersensitivity reactions (protamine) [FDA]"] },
  monitor: ["Have anaphylaxis treatment immediately available [FDA]."],
  local: notBT("JE vaccine is not in the Bhutan national schedule [BT-NEML]."),
  calc: [],
  sources: [FDA("IXIARO (Japanese Encephalitis Vaccine, Inactivated, Adsorbed) — Valneva", "e654303b-b7b1-4e5b-a0a1-e999110060bf", "2022-12-05"), NEML_SRC],
  dose: { tagline: "Inactivated JE vaccine — 2 doses 28 days apart (0.25 mL under 3 years, 0.5 mL from 3 years), finish a week before exposure.",
    adult: [{ ind: "Primary", text: "0.5 mL IM on day 0 and day 28." }, { ind: "Booster", text: "0.5 mL once if over 1 year since primary and still exposed (17 years and older)." }],
    child: [{ ind: "2 months to under 3 years", text: "0.25 mL IM ×2, 28 days apart." }, { ind: "3 years and older", text: "0.5 mL IM ×2, 28 days apart." }] }
});

FDB_M("hepatitis-a-vaccine", {
  inn: "Hepatitis A vaccine, inactivated (HAVRIX)", atc: "J07BC02", cls: "Inactivated viral vaccine (hepatitis A virus)", risk: "Standard",
  linked: ["hepatitis-a-b-vaccine", "hepatitis-b-vaccine"],
  forms: ["Injectable suspension: 0.5 mL (720 EL.U.) paediatric and 1 mL (1440 EL.U.) adult prefilled syringes [FDA]."],
  moa: "Formalin-inactivated hepatitis A virus adsorbed on aluminium hydroxide induces protective anti-HAV antibody [FDA].",
  pk: ["Give the primary dose at least 2 weeks before expected exposure [FDA]."],
  ind: { adult: ["Active immunization against hepatitis A [FDA]."], paed: ["From 12 months of age [FDA]."] },
  adult: [["19 years and older", "1 mL IM, then 1 mL booster 6–12 months later [FDA]."]],
  paed: { tiers: ["12 months through 18 years: 0.5 mL IM, then 0.5 mL booster 6–12 months later [FDA].", "Under 12 months: not established [FDA]."], transition: "1 mL from 19 years.", calcNote: VAXNOTE },
  adj: { immuno: "Immunosuppressive therapy (including high-dose corticosteroids) may reduce the response [FDA].", other: "Not in the gluteal region (poorer response). Can be given with immune globulin at a different site [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) after any hepatitis A-containing vaccine or to any component, including neomycin [FDA]."],
  ae: { common: ["Injection-site soreness (56% of adults, 21% of children); headache (14% of adults) [FDA]."], serious: ["Syncope after injection [FDA]", "Anaphylaxis (rare) [FDA]"] },
  monitor: ["Observe for syncope; have anaphylaxis treatment ready [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("HAVRIX (Hepatitis A Vaccine) — GlaxoSmithKline", "f9499a4d-1288-4bd3-9d59-1d72092c38cd", "2026-05-14"), NEML_SRC],
  dose: { tagline: "Inactivated hepatitis A vaccine — 2 doses 6–12 months apart: 0.5 mL (1–18 years) or 1 mL (19 years and older).",
    adult: [{ ind: "19 years and older", text: "1 mL IM, booster 1 mL at 6–12 months." }],
    child: [{ ind: "12 months–18 years", text: "0.5 mL IM, booster 0.5 mL at 6–12 months." }] }
});
})();
