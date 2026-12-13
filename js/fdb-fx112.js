/* Clinical Disease Guide — Drug monograph database, batch FX-112 (13 Dec 2026): hepatitis A + B vaccine, meningococcal ACWY conjugate vaccine,
   meningococcal group B vaccine, rotavirus vaccine (monovalent, Rotarix), rotavirus vaccine (pentavalent, RotaTeq).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025 or the
   national schedule. Fixed volumes — no calculators. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-112 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";
const COMPL = "People with complement deficiency or on terminal-complement inhibitors (e.g. eculizumab) remain at increased risk of meningococcal disease even after vaccination [FDA].";

FDB_M("hepatitis-a-b-vaccine", {
  inn: "Hepatitis A and hepatitis B (recombinant) vaccine (TWINRIX)", atc: "J07BC20", cls: "Combined inactivated hepatitis A and recombinant hepatitis B vaccine", risk: "Standard",
  linked: ["hepatitis-a-vaccine", "hepatitis-b-vaccine", "hepatitis-b-vaccine-adjuvanted"],
  forms: ["1 mL prefilled syringe: 720 ELISA units inactivated hepatitis A virus + 20 mcg recombinant HBsAg [FDA]."],
  moa: "Induces anti-HAV and anti-HBs antibody [FDA].",
  pk: ["Shake vigorously to a uniform hazy white suspension before use [FDA]."],
  ind: { adult: ["Active immunization against hepatitis A and all known subtypes of hepatitis B in people 18 years and older [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Standard", "1 mL IM at 0, 1 and 6 months [FDA]."], ["Accelerated", "1 mL IM on days 0, 7 and 21–30, then a booster at month 12 [FDA]."]],
  paed: { tiers: ["Under 18 years: not established — use the single-antigen vaccines [FDA]."], transition: "Adults only.", calcNote: VAXNOTE },
  adj: { other: "Not in the gluteal region. Syncope can follow injection [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction after any hepatitis A- or hepatitis B-containing vaccine, or to any component including yeast and neomycin [FDA]."],
  ae: { common: ["Injection-site soreness (35–41%) and redness; headache (13–22%), fatigue (11–14%) [FDA]."], serious: ["Anaphylaxis (rare) [FDA]", "Syncope [FDA]"] },
  monitor: ["Observe after injection; anaphylaxis treatment at hand [FDA]."],
  local: notBT("Single-antigen hepatitis B vaccine is on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("TWINRIX (Hepatitis A & Hepatitis B (Recombinant) Vaccine) — GlaxoSmithKline", "18e8f9fc-4d62-4d30-4ab7-bac03336171e", "2026-05-14"), NEML_SRC],
  dose: { tagline: "Combined hepatitis A + B vaccine for adults — 1 mL IM at 0, 1, 6 months (or days 0, 7, 21–30 + 12 months).",
    adult: [{ ind: "Standard", text: "1 mL IM at 0, 1 and 6 months." }, { ind: "Accelerated", text: "1 mL IM days 0, 7, 21–30; booster at 12 months." }],
    child: [{ ind: "Under 18 years", text: "Not established." }] }
});

FDB_M("meningococcal-acwy-conjugate-vaccine", {
  inn: "Meningococcal (groups A, C, W, Y) conjugate vaccine (MenQuadfi)", atc: "J07AH08", cls: "Polysaccharide–tetanus toxoid conjugate vaccine (Neisseria meningitidis A, C, W, Y)", risk: "Standard",
  linked: ["meningococcal-b-vaccine", "ceftriaxone", "rifampicin"],
  forms: ["Solution for injection, 0.5 mL single-dose vial [FDA]."],
  moa: "Serogroup A, C, W and Y capsular polysaccharides conjugated to tetanus toxoid induce bactericidal antibody [FDA].",
  pk: ["Does not protect against serogroup B [FDA]."],
  ind: { adult: ["Prevention of invasive meningococcal disease caused by serogroups A, C, W and Y [FDA]."], paed: ["From 6 weeks of age [FDA]."] },
  adult: [["2 years and older", "0.5 mL IM, single dose [FDA]."], ["Booster", "0.5 mL once from 13 years if at continued risk and 3 years or more since a previous ACWY conjugate vaccine [FDA]."], ["After polysaccharide vaccine", "0.5 mL once if 3 years or more since a meningococcal polysaccharide vaccine [FDA]."]],
  paed: { tiers: ["From 6 weeks: 4 doses at 2, 4, 6 and 12–18 months [FDA].", "6–11 months: 2 doses; the second in the second year of life and at least 3 months after the first [FDA].", "12–23 months: 2 doses at least 3 months apart [FDA].", "2 years and older: single dose [FDA]."], transition: "Single dose from 2 years.", calcNote: VAXNOTE },
  adj: { immuno: "Reduced response possible on immunosuppressants. " + COMPL, other: "Guillain–Barré syndrome has followed another quadrivalent conjugate vaccine — weigh benefit if there is a history of GBS. Does not replace tetanus immunization [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component, a previous dose, or any tetanus toxoid-containing vaccine [FDA]."],
  ae: { common: ["Injection-site pain (35–45%), myalgia (27–35%), headache, malaise [FDA]."], serious: ["Anaphylaxis [FDA]", "Syncope [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MENQUADFI (Meningococcal (Groups A, C, Y, W) Conjugate Vaccine) — Sanofi Pasteur", "ab1c3318-578e-4d0c-a21e-fc6df07e9fb7", "2026-04-23"), NEML_SRC],
  dose: { tagline: "Quadrivalent meningococcal conjugate vaccine from 6 weeks — infant 4-dose series; single 0.5 mL dose from 2 years.",
    adult: [{ ind: "Primary", text: "0.5 mL IM once." }, { ind: "Booster (continued risk)", text: "0.5 mL once, 3 years or more after the last dose." }],
    child: [{ ind: "6 weeks–5 months start", text: "2, 4, 6 and 12–18 months." }, { ind: "6–23 months start", text: "2 doses, at least 3 months apart (second in the 2nd year)." }, { ind: "2 years and older", text: "0.5 mL once." }] }
});

FDB_M("meningococcal-b-vaccine", {
  inn: "Meningococcal group B vaccine (4CMenB, BEXSERO)", atc: "J07AH09", cls: "Recombinant protein + outer-membrane-vesicle vaccine (Neisseria meningitidis B)", risk: "Standard",
  linked: ["meningococcal-acwy-conjugate-vaccine", "ceftriaxone"],
  forms: ["Suspension for injection, 0.5 mL single-dose prefilled syringe [FDA]."],
  moa: "Antigens NHBA, NadA and fHbp with outer-membrane vesicles induce complement-mediated bactericidal antibody [FDA].",
  pk: ["Shake immediately before use [FDA]."],
  ind: { adult: ["Prevention of invasive disease caused by N. meningitidis serogroup B in people 10 through 25 years [FDA]."], paed: ["From 10 years [FDA]."] },
  adult: [["Two-dose", "0.5 mL IM at 0 and 6 months; if the second dose is given before 6 months, give a third at least 4 months after the second [FDA]."], ["Three-dose (higher risk)", "0.5 mL IM at 0, 1–2 and 6 months [FDA]."]],
  paed: { tiers: ["10 years and older: as adults [FDA].", "Under 10 years: not established [FDA]."], transition: "Same at 10–25 years.", calcNote: VAXNOTE },
  adj: { immuno: COMPL, other: "Do not interchange with other meningococcal B vaccines to complete a series [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction to any component or after a previous dose [FDA]."],
  ae: { common: ["Injection-site pain (87–92%), fatigue (45–49%), headache (37–41%), nausea, erythema, myalgia, swelling [FDA]."], serious: ["Anaphylaxis [FDA]", "Syncope [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("BEXSERO (Meningococcal Group B Vaccine) — GlaxoSmithKline", "f70cf2fc-6e6d-4a74-9f7a-db8fec072fd7", "2024-08-19"), NEML_SRC],
  dose: { tagline: "Meningococcal B vaccine, 10–25 years — 0.5 mL IM at 0 and 6 months (or 0, 1–2, 6 months at higher risk).",
    adult: [{ ind: "10–25 years", text: "0.5 mL IM at 0 and 6 months; or 0, 1–2 and 6 months." }],
    child: [{ ind: "10 years and older", text: "As adults." }, { ind: "Under 10 years", text: "Not established." }] }
});

FDB_M("rotavirus-vaccine-live-oral-monovalent", {
  inn: "Rotavirus vaccine, live, oral (monovalent G1P[8], ROTARIX)", atc: "J07BH01", cls: "Live attenuated oral viral vaccine (human rotavirus)", risk: "Standard",
  linked: ["rotavirus-vaccine-live-oral-pentavalent", "oral-rehydration-salts", "zinc-sulfate"],
  forms: ["Oral suspension, 1.5 mL single dose in a prefilled oral applicator [FDA]."],
  moa: "Live attenuated human rotavirus (G1P[8]) replicates in the gut and protects against G1 and non-G1 (G3, G4, G9) gastroenteritis [FDA].",
  pk: ["No restriction on feeds, including breast milk, before or after [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["Prevention of rotavirus gastroenteritis in infants 6 weeks up to 24 weeks of age [FDA]."] },
  adult: [["Adults", "Not indicated [FDA]."]],
  paed: { tiers: ["Dose 1 from 6 weeks: 1.5 mL orally [FDA].", "Dose 2 at least 4 weeks later; complete both by 24 weeks of age [FDA].", "If the infant spits out or regurgitates most of a dose, one replacement dose may be given at the same visit [FDA]."], transition: "Not given after 24 weeks.", calcNote: VAXNOTE },
  adj: { immuno: "Safety not established in primary or secondary immunodeficiency [FDA].", other: "Delay if acute diarrhoea or vomiting [FDA]." },
  tox: TOXV,
  contra: ["Hypersensitivity to the vaccine or any component [FDA].", "Uncorrected congenital GI malformation predisposing to intussusception [FDA].", "History of intussusception [FDA].", "Severe combined immunodeficiency (SCID) [FDA]."],
  ae: { common: ["Fussiness/irritability, cough/runny nose, fever, loss of appetite, vomiting (≥ 5%) [FDA]."], serious: ["Intussusception — cases within 31 days of the first dose in post-marketing data [FDA]", "Vaccine-virus gastroenteritis in infants later found to have SCID [FDA]"] },
  monitor: ["Tell parents to seek care at once for severe abdominal pain, persistent vomiting, blood in stool or abdominal swelling [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Rotavirus vaccine is not in the Bhutan national schedule [BT-NEML]."),
  calc: [],
  sources: [FDA("ROTARIX (Rotavirus Vaccine, Live, Oral) — GlaxoSmithKline", "f3182470-1965-4e20-dbaf-e3506f893ea5", "2026-09-25"), NEML_SRC],
  dose: { tagline: "2-dose oral rotavirus vaccine — 1.5 mL at 6+ weeks and 4+ weeks later; finish by 24 weeks.",
    cautionTitle: "Intussusception",
    caution: "Intussusception has occurred, mostly within 31 days after the first dose. Contraindicated after previous intussusception, with uncorrected GI malformation, or SCID [FDA, translated].",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "1.5 mL orally at 6 weeks or later; second dose 4+ weeks later; complete by 24 weeks." }] }
});

FDB_M("rotavirus-vaccine-live-oral-pentavalent", {
  inn: "Rotavirus vaccine, live, oral, pentavalent (RotaTeq)", atc: "J07BH02", cls: "Live oral human–bovine reassortant viral vaccine", risk: "Standard",
  linked: ["rotavirus-vaccine-live-oral-monovalent", "oral-rehydration-salts"],
  forms: ["Oral solution 2 mL single-dose ampule or tube [FDA]."],
  moa: "Five human–bovine reassortant rotaviruses (G1, G2, G3, G4, P1A[8]) protect against G1, G2, G3, G4 and G9 gastroenteritis [FDA].",
  pk: ["No restriction on food or breast milk before or after [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["Prevention of rotavirus gastroenteritis — 3-dose series between 6 and 32 weeks of age [FDA]."] },
  adult: [["Adults", "Not indicated [FDA]."]],
  paed: { tiers: ["Dose 1 at 6–12 weeks: 2 mL orally [FDA].", "Doses 2 and 3 at 4–10-week intervals [FDA].", "Do not give the third dose after 32 weeks of age [FDA]."], transition: "Not given after 32 weeks.", calcNote: VAXNOTE },
  adj: { immuno: "No data in potentially immunocompromised infants (e.g. HIV) [FDA].", other: "No data in infants with active acute GI illness, chronic diarrhoea or failure to thrive [FDA]." },
  tox: TOXV,
  contra: ["Hypersensitivity to any component [FDA].", "Severe combined immunodeficiency (SCID) [FDA].", "History of intussusception [FDA]."],
  ae: { common: ["Diarrhoea, vomiting, irritability, otitis media, nasopharyngitis, bronchospasm [FDA]."], serious: ["Intussusception — cases within 21 days of the first dose, clustered in the first 7 days [FDA]", "Vaccine-virus gastroenteritis in infants with SCID [FDA]"] },
  monitor: ["Advise parents about signs of intussusception [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Rotavirus vaccine is not in the Bhutan national schedule [BT-NEML]."),
  calc: [],
  sources: [FDA("RotaTeq (Rotavirus Vaccine, Live, Oral, Pentavalent) — Merck", "aaf3b24e-85fd-43ee-b657-2ee4df312ec3", "2026-05-15"), NEML_SRC],
  dose: { tagline: "3-dose oral rotavirus vaccine — 2 mL starting at 6–12 weeks, 4–10 weeks apart; last dose by 32 weeks.",
    cautionTitle: "Intussusception",
    caution: "Intussusception has occurred within 21 days of the first dose, mostly in the first 7 days. Contraindicated after previous intussusception and in SCID [FDA, translated].",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Infants", text: "2 mL orally ×3: first at 6–12 weeks, then every 4–10 weeks; none after 32 weeks." }] }
});
})();
