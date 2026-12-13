/* Clinical Disease Guide — Drug monograph database, batch FX-137 (13 Dec 2026): vaccines —
   15-valent pneumococcal conjugate (VAXNEUVANCE), meningococcal ABCWY (PENBRAYA), RSV mRNA (mRESVIA),
   live vaccinia smallpox/mpox vaccine (ACAM2000), anthrax vaccine adsorbed, adjuvanted (CYFENDUS).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025.
   ATC: WHO J07 vaccine groups. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-137 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const VTOX = { human: "No overdose section in the label [FDA].", animal: NOLD, manage: "Not applicable — single measured doses [UNVERIFIED-KNOWLEDGE]." };
const ANAPH = "Have treatment for anaphylaxis immediately available [FDA].";
const SYNC = "Syncope after injection — prevent falls [FDA]";
const IMMUNO = "Reduced response in immunocompromised people [FDA]";

FDB_M("pneumococcal-conjugate-vaccine-15-valent", {
  inn: "Pneumococcal 15-valent conjugate vaccine (PCV15; VAXNEUVANCE)", atc: "J07AL", cls: "Pneumococcal polysaccharide–CRM197 conjugate vaccine", risk: "Low",
  linked: ["pneumococcal-conjugate-vaccine-20-valent", "pneumococcal-conjugate-vaccine-21-valent", "pneumococcal-polysaccharide-vaccine-23"],
  forms: ["0.5 mL prefilled syringe for IM injection [FDA]."],
  moa: "Induces IgG and opsonophagocytic antibodies against capsular polysaccharides of serotypes 1, 3, 4, 5, 6A, 6B, 7F, 9V, 14, 18C, 19A, 19F, 22F, 23F and 33F [FDA].",
  pk: ["Shake vigorously to an opalescent suspension just before use [FDA]."],
  ind: { adult: ["Prevention of invasive disease caused by the 15 serotypes (label covers ages 6 weeks and older) [FDA]."], paed: ["Prevention of invasive pneumococcal disease from 6 weeks of age [FDA]."] },
  adult: [["Adults ≥ 18 years", "Single 0.5 mL IM dose [FDA]."]],
  paed: { tiers: ["Infants: 0.5 mL IM at 2, 4, 6 and 12–15 months [FDA].", "Catch-up 7–11 months: 3 doses (2 doses ≥ 4 weeks apart, 3rd after first birthday ≥ 2 months later) [FDA].", "Catch-up 12–23 months: 2 doses ≥ 2 months apart [FDA].", "2–17 years: 1 dose [FDA]."], transition: "Single dose in adults.", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Preterm infants: apnoea has followed IM vaccination — decide timing individually [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction to any component or to diphtheria toxoid [FDA]."],
  ae: { common: ["Children: irritability (57–63%), somnolence, injection-site pain, fever ≥ 38 °C (13–20%), decreased appetite, local induration, redness and swelling [FDA]."], serious: ["Anaphylaxis [FDA]", "Apnoea in preterm infants [FDA]", IMMUNO] },
  monitor: [ANAPH],
  local: notBT("Bhutan's programme uses its listed pneumococcal conjugate vaccine — follow the national schedule [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("VAXNEUVANCE (pneumococcal 15-valent conjugate vaccine) — Merck Sharp & Dohme", "1158fa93-ef41-4a29-8252-9251f94c53c8", "2026-06-17"), NEML_SRC],
  dose: { tagline: "15-serotype pneumococcal conjugate — infants at 2, 4, 6, 12–15 months; adults one dose.",
    adult: [{ ind: "Adults", text: "Single 0.5 mL IM dose." }],
    child: [{ ind: "Infants", text: "0.5 mL IM at 2, 4, 6, 12–15 months." }, { ind: "2–17 y (unvaccinated)", text: "1 dose." }] }
});

FDB_M("meningococcal-abcwy-vaccine", {
  inn: "Meningococcal groups A, B, C, W and Y vaccine (MenABCWY; PENBRAYA)", atc: "J07AH", cls: "Combined MenACWY conjugate + MenB protein vaccine", risk: "Low",
  linked: ["meningococcal-acwy-conjugate-vaccine", "meningococcal-b-vaccine"],
  forms: ["Kit: lyophilised MenACWY powder reconstituted with MenB liquid; about 0.5 mL per dose [FDA]."],
  moa: "Induces bactericidal antibodies; protection is mainly complement-mediated antibody killing of N. meningitidis [FDA].",
  pk: ["Reconstitute the MenACWY powder with the MenB syringe before use [FDA]."],
  ind: { adult: ["Prevention of invasive meningococcal disease (A, B, C, W, Y) in people 10 through 25 years [FDA]."], paed: ["From 10 years [FDA]."] },
  adult: [["10–25 years", "2 doses of about 0.5 mL IM, 6 months apart [FDA]."]],
  paed: { tiers: ["10–25 years: 2 doses 6 months apart [FDA].", "< 10 years: not approved [FDA]."], transition: "Age limit 25 years.", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Complement deficiency or terminal complement inhibitors (e.g. eculizumab): higher meningococcal risk even after vaccination [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction to any component [FDA]."],
  ae: { common: ["≥ 15% (dose 1/2): injection-site pain (89%/84%), fatigue, headache, muscle pain, local redness and swelling, joint pain, chills [FDA]."], serious: ["Anaphylaxis [FDA]", SYNC, IMMUNO, "Guillain-Barré syndrome reported after another meningococcal conjugate vaccine [FDA]"] },
  monitor: [ANAPH],
  local: notBT(),
  calc: [],
  sources: [FDA("PENBRAYA (meningococcal groups A, B, C, W, Y vaccine) — Pfizer", "fd5652b6-5ae4-437e-a456-47deaf500794", "2026-11-19"), NEML_SRC],
  dose: { tagline: "One vaccine covering meningococcal A, B, C, W and Y for ages 10–25 — 2 doses 6 months apart.",
    adult: [{ ind: "10–25 years", text: "2 doses IM, 6 months apart." }],
    child: [{ ind: "≥ 10 years", text: "2 doses IM, 6 months apart." }] }
});

FDB_M("rsv-vaccine-mrna", {
  inn: "Respiratory syncytial virus mRNA vaccine (mRESVIA)", atc: "J07BX", cls: "mRNA vaccine encoding RSV prefusion F protein", risk: "Low",
  linked: ["rsv-vaccine-adjuvanted", "rsv-vaccine-bivalent", "nirsevimab"],
  forms: ["0.5 mL frozen prefilled syringe — thaw before use [FDA]."],
  moa: "Induces an immune response against the RSV prefusion F protein [FDA].",
  pk: ["Thaw in refrigerator or at room temperature per label times [FDA]."],
  ind: { adult: ["Prevention of RSV lower respiratory tract disease in people ≥ 60 years [FDA].", "Adults 18–59 years at increased risk of RSV LRTD [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Eligible adults", "Single 0.5 mL IM dose [FDA]."]],
  paed: { tiers: ["Not established under 18 years [FDA]."], transition: "Adults only.", calcNote: "Fixed dose — no calculator." },
  adj: { other: "Immunocompromised people may respond less [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction to any component [FDA]."],
  ae: { common: ["≥ 60 y (≥ 10%): injection-site pain (56%), fatigue, headache, myalgia, arthralgia, axillary swelling/tenderness, chills [FDA]."], serious: ["Anaphylaxis [FDA]", SYNC, IMMUNO] },
  monitor: [ANAPH],
  local: notBT(),
  calc: [],
  sources: [FDA("mRESVIA (respiratory syncytial virus vaccine, mRNA) — Moderna", "e5c837e7-41e8-496a-9c85-6b0453b35948", "2026-08-07"), NEML_SRC],
  dose: { tagline: "Single-dose mRNA RSV vaccine for adults ≥ 60 (and 18–59 at higher risk).",
    adult: [{ ind: "RSV prevention", text: "Single 0.5 mL IM dose." }],
    child: [{ ind: "Children", text: "Not indicated." }] }
});

FDB_M("smallpox-vaccine-live", {
  inn: "Smallpox and mpox vaccine, live vaccinia virus (ACAM2000)", atc: "J07BX", cls: "Live replicating vaccinia virus vaccine (scarification)", risk: "High",
  linked: ["smallpox-mpox-vaccine", "vaccinia-immunoglobulin", "tecovirimat"],
  forms: ["Multi-dose vial of lyophilised live vaccinia with diluent; given with a bifurcated needle [FDA]."],
  moa: "Vaccinia (an orthopoxvirus) causes a local skin infection and immunity that cross-protects against variola and mpox [FDA].",
  pk: ["Percutaneous scarification only, by trained staff [FDA]."],
  ind: { adult: ["Prevention of smallpox and mpox in people at high risk of infection [FDA]."], paed: ["Not studied in children; use based on adult and historical data [FDA]."] },
  adult: [["High-risk individuals", "One droplet (about 0.0025 mL) by 15 jabs of a bifurcated needle; check for a take [FDA]."]],
  paed: { tiers: ["Not studied; serious complications more likely under 12 months [FDA]."], transition: "Specialist public-health use only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Fetal vaccinia and fetal death reported — higher risk in pregnancy [FDA].", other: "Live virus spreads to close contacts with the same risks — site care and covering essential [FDA]." },
  tox: VTOX,
  contra: ["Severe immunodeficiency (e.g. bone marrow transplant, immunodeficiency needing isolation) [FDA]."],
  ae: { common: ["Expected vaccination-site reaction (take) [UNVERIFIED-KNOWLEDGE].", "Self-limited rashes such as urticaria and folliculitis [FDA]."], serious: ["Myocarditis/pericarditis (about 5.7 per 1000 primary vaccinees) [FDA]", "Encephalitis, encephalopathy [FDA]", "Progressive, generalised or eczema vaccinatum [FDA]", "Stevens-Johnson syndrome [FDA]", "Ocular vaccinia and blindness [FDA]", "Fetal death [FDA]", "Transmission to contacts [FDA]"] },
  monitor: ["Chest pain or breathlessness after vaccination [UNVERIFIED-KNOWLEDGE].", "Vaccination site until healed [FDA]."],
  local: notBT("Specialist/public-health stockpile only [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("ACAM2000 (smallpox and mpox vaccine, live) — Emergent BioSolutions", "f8b2634b-ccd7-4a42-8db3-26ba9e9627e6", "2025-02-25"), NEML_SRC],
  dose: { tagline: "Live vaccinia vaccine by scarification for people at high smallpox/mpox risk — serious complications; spreads to contacts.",
    boxedTitle: "Serious complications", boxed: "Myocarditis and/or pericarditis in about 5.7 per 1,000 healthy adult primary vaccinees. Encephalitis, encephalopathy, progressive or generalised vaccinia, severe skin infections, erythema multiforme major including SJS, eczema vaccinatum with permanent sequelae or death, and fetal death have occurred. Accidental eye infection can cause blindness. Risks are higher with heart disease, eye disease on topical steroids, immune deficiency, eczema or exfoliative skin conditions, age under 12 months and pregnancy. Live virus can spread to close contacts with the same risks (translated from label).",
    adult: [{ ind: "High-risk adults", text: "One droplet by 15 jabs of a bifurcated needle." }],
    child: [{ ind: "Children", text: "Not studied — specialist decision only." }] }
});

FDB_M("anthrax-vaccine-adjuvanted", {
  inn: "Anthrax vaccine adsorbed, adjuvanted (AVA + CpG 7909; CYFENDUS)", atc: "J07AC", cls: "Inactivated anthrax vaccine for post-exposure prophylaxis", risk: "Moderate",
  linked: ["anthrax-vaccine-adsorbed", "anthrax-immunoglobulin", "ciprofloxacin", "doxycycline"],
  forms: ["0.5 mL suspension for IM injection [FDA]."],
  moa: "Induces antibodies to protective antigen that may neutralise anthrax lethal and oedema toxins [FDA].",
  pk: ["Swirl gently — do not shake [FDA]."],
  ind: { adult: ["Post-exposure prophylaxis after suspected or confirmed B. anthracis exposure, 18–65 years, with recommended antibiotics; efficacy based only on animal studies [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Post-exposure", "0.5 mL IM at week 0 and week 2, with antibiotics [FDA]."]],
  paed: { tiers: ["Not established under 18 years [FDA]."], transition: "Ages 18–65 only.", calcNote: "Fixed dose — no calculator." },
  adj: { preg: "Can cause fetal harm — more birth defects after first-trimester BioThrax exposure in an observational study [FDA]." },
  tox: VTOX,
  contra: ["Severe allergic reaction after CYFENDUS, BioThrax or any component [FDA]."],
  ae: { common: ["Injection site (≥ 10%): tenderness 88%, pain 86%, limited arm movement, warmth, induration, itch, swelling, redness [FDA].", "Systemic: muscle aches 75%, tiredness 67%, headache 58% [FDA]."], serious: ["Anaphylaxis [FDA]", "Fetal harm [FDA]"] },
  monitor: [ANAPH],
  local: notBT("Public-health emergency stockpile only [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("CYFENDUS (anthrax vaccine adsorbed, adjuvanted) — Emergent BioSolutions", "d4f29180-7c76-40ac-9341-cf62702c4090", "2026-10-23"), NEML_SRC],
  dose: { tagline: "Two-dose post-exposure anthrax vaccine (week 0 and 2) given with antibiotics, ages 18–65.",
    adult: [{ ind: "Anthrax PEP", text: "0.5 mL IM at weeks 0 and 2 + antibiotics." }],
    child: [{ ind: "Children", text: "Not indicated." }] }
});
})();
