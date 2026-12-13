/* Clinical Disease Guide — Drug monograph database, batch FX-113 (13 Dec 2026): recombinant zoster vaccine, RSV vaccines (adjuvanted RSVPreF3; bivalent
   RSVpreF), yellow fever vaccine, MMRV vaccine. Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/.
   None is on the Bhutan NEML 2025 or the national schedule. Fixed volumes — no calculators. Same rules as js/fdb-a2.js. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-113 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in the Bhutan national immunization schedule [BT-NEML]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const TOXV = { human: "Not applicable — single fixed doses [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const VAXNOTE = "Fixed-volume vaccine — no calculator.";
const GBS = "Post-marketing observational data suggest an increased risk of Guillain–Barré syndrome in the 42 days after vaccination [FDA].";

FDB_M("zoster-vaccine-recombinant", {
  inn: "Zoster vaccine recombinant, adjuvanted (SHINGRIX)", atc: "J07BK03", cls: "Recombinant glycoprotein E vaccine with AS01B adjuvant (herpes zoster)", risk: "Standard",
  linked: ["varicella-zoster-virus-vaccine-live-oka-merck-strain", "aciclovir", "valaciclovir"],
  forms: ["0.5 mL dose: vial of lyophilised gE antigen reconstituted with adjuvant suspension vial, or ready-to-use prefilled syringe [FDA]."],
  moa: "Recombinant varicella-zoster glycoprotein E with AS01B adjuvant boosts gE-specific T-cell and antibody immunity [FDA].",
  pk: ["Two doses needed [FDA]."],
  ind: { adult: ["Prevention of herpes zoster (shingles) in adults 50 years and older [FDA].", "Adults 18 years and older at increased risk from immunodeficiency or immunosuppression (disease or therapy) [FDA].", "Not for prevention of primary varicella (chickenpox) [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Standard", "0.5 mL IM, then 0.5 mL 2–6 months later [FDA]."], ["Immunocompromised (shorter schedule)", "0.5 mL IM, then 0.5 mL 1–2 months later [FDA]."]],
  paed: { tiers: ["Under 18 years: not established [FDA]."], transition: "Adults only.", calcNote: VAXNOTE },
  adj: { other: GBS + " Syncope can follow injection [FDA]." },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) to any component or after a previous dose [FDA]."],
  ae: { common: ["Injection-site pain (78%), redness (38%), swelling (26%); myalgia (45%), fatigue (45%), headache (38%), shivering (27%), fever (21%), GI symptoms (17%) [FDA]."], serious: ["Guillain–Barré syndrome (42-day window) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Warn about 2–3 days of local and systemic reactions [FDA]."],
  local: notBT("Antivirals for shingles are on the NEML [BT-NEML]."),
  calc: [],
  sources: [FDA("SHINGRIX (Zoster Vaccine Recombinant, Adjuvanted) — GlaxoSmithKline", "0280849d-5c78-4a9d-8941-4eab429f6bd8", "2026-08-31"), NEML_SRC],
  dose: { tagline: "Recombinant shingles vaccine — 2 × 0.5 mL IM, 2–6 months apart (1–2 months if immunocompromised); 50+ or 18+ at risk.",
    adult: [{ ind: "50 years and older", text: "0.5 mL IM ×2, 2–6 months apart." }, { ind: "18+ immunocompromised", text: "0.5 mL IM ×2, 1–2 months apart." }],
    child: [{ ind: "Under 18 years", text: "Not established." }] }
});

FDB_M("rsv-vaccine-adjuvanted", {
  inn: "Respiratory syncytial virus vaccine, adjuvanted (RSVPreF3 + AS01E, AREXVY)", atc: "J07BX05", cls: "Recombinant prefusion F-protein vaccine (RSV)", risk: "Standard",
  linked: ["rsv-vaccine-bivalent", "nirsevimab"],
  forms: ["Single 0.5 mL dose after reconstituting lyophilised antigen with adjuvant suspension (vial or prefilled syringe) [FDA]."],
  moa: "Recombinant RSV prefusion F glycoprotein with AS01E adjuvant induces neutralising antibody and T-cell responses [FDA].",
  pk: ["Single dose [FDA]."],
  ind: { adult: ["Prevention of RSV lower respiratory tract disease in adults 60 years and older, and in adults 18–59 years at increased risk [FDA].", "Not for use in pregnancy [FDA]."], paed: ["Not for children; animal data suggest it would be unsafe under 2 years (enhanced respiratory disease) [FDA]."] },
  adult: [["Single dose", "0.5 mL IM once [FDA]."]],
  paed: { tiers: ["Not for children; unsafe under 2 years in an animal model [FDA]."], transition: "Adults only.", calcNote: VAXNOTE },
  adj: { preg: "Not for use in pregnant individuals [FDA].", other: GBS },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) to any component [FDA]."],
  ae: { common: ["60 years and older: injection-site pain (61%), fatigue (34%), myalgia (29%), headache (27%), arthralgia (18%) [FDA]."], serious: ["Guillain–Barré syndrome (42-day window) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Observe after injection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("AREXVY (Respiratory Syncytial Virus Vaccine, Adjuvanted) — GlaxoSmithKline", "1e50f275-002e-413f-a840-66ee3cb3740c", "2026-07-27"), NEML_SRC],
  dose: { tagline: "Adjuvanted RSV vaccine for older and at-risk adults — single 0.5 mL IM dose; not in pregnancy.",
    adult: [{ ind: "60+, or 18–59 at increased risk", text: "0.5 mL IM once." }],
    child: [{ ind: "Children", text: "Not for use." }] }
});

FDB_M("rsv-vaccine-bivalent", {
  inn: "Respiratory syncytial virus vaccine, bivalent prefusion F (RSVpreF, ABRYSVO)", atc: "J07BX05", cls: "Recombinant prefusion F-protein vaccine (RSV A and B), unadjuvanted", risk: "Standard",
  linked: ["rsv-vaccine-adjuvanted", "nirsevimab"],
  forms: ["Single 0.5 mL dose after reconstituting lyophilised antigen with sterile water (Act-O-Vial, vial + syringe, or two vials) [FDA]."],
  moa: "Stabilised prefusion F antigens of RSV A and B induce neutralising antibody; in pregnancy, antibody crosses the placenta to protect the infant [FDA].",
  pk: ["Single dose [FDA]."],
  ind: { adult: ["Pregnant individuals at 32 through 36 weeks to protect infants from RSV lower respiratory tract disease from birth to 6 months [FDA].", "Adults 60 years and older [FDA].", "Adults 18–59 years at increased risk [FDA]."], paed: ["Infants are protected through maternal vaccination [FDA]."] },
  adult: [["Pregnancy 32–36 weeks", "0.5 mL IM once [FDA]."], ["Older or at-risk adults", "0.5 mL IM once [FDA]."]],
  paed: { tiers: ["Not given to children; infant protection comes from maternal vaccination at 32–36 weeks [FDA]."], transition: "Adults and pregnancy.", calcNote: VAXNOTE },
  adj: { preg: "Give only at 32 through 36 weeks to avoid a possible risk of preterm birth with earlier use [FDA].", other: GBS },
  tox: TOXV,
  contra: ["Severe allergic reaction (e.g. anaphylaxis) to any component [FDA]."],
  ae: { common: ["Pregnancy: injection-site pain (41%), headache (31%), muscle pain (27%), nausea (20%) [FDA].", "60 years and older: fatigue (16%), headache (13%), injection-site pain [FDA]."], serious: ["Possible preterm birth if given before 32 weeks [FDA]", "Guillain–Barré syndrome (42-day window) [FDA]"] },
  monitor: ["Confirm gestational age 32–36 weeks before giving in pregnancy [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ABRYSVO (Respiratory Syncytial Virus Vaccine) — Pfizer", "be18292e-b1a2-4815-a0ed-003efaa6bea3", "2026-07-14"), NEML_SRC],
  dose: { tagline: "RSV prefusion F vaccine — 0.5 mL IM once at 32–36 weeks of pregnancy (protects the baby) or in older/at-risk adults.",
    cautionTitle: "Pregnancy timing and GBS",
    caution: "To avoid the potential risk of preterm birth, give in pregnancy only at 32 through 36 weeks of gestation. Increased risk of Guillain–Barré syndrome in the 42 days after vaccination [FDA, translated].",
    adult: [{ ind: "Pregnancy 32–36 weeks", text: "0.5 mL IM once." }, { ind: "60+, or 18–59 at risk", text: "0.5 mL IM once." }],
    child: [{ ind: "Infants", text: "Protected via maternal vaccination; not given to children." }] }
});

FDB_M("yellow-fever-vaccine", {
  inn: "Yellow fever vaccine, live (17D-204, YF-VAX)", atc: "J07BL01", cls: "Live attenuated viral vaccine (yellow fever)", risk: "Standard",
  linked: ["mmr-vaccine", "japanese-encephalitis-vaccine"],
  forms: ["Lyophilised powder, single-dose vial, reconstituted with the supplied sodium chloride diluent; 0.5 mL dose; grown in chick embryos [FDA]."],
  moa: "Live attenuated 17D-204 yellow fever virus induces neutralising antibody; one dose gives long-lasting protection in most healthy people [FDA].",
  pk: ["Some countries require proof of vaccination (ICVP) for entry [FDA]."],
  ind: { adult: ["Prevention of yellow fever in people 9 months and older living in or travelling to endemic areas (South America, Africa), and laboratory staff handling the virus [FDA]."], paed: ["From 9 months [FDA]."] },
  adult: [["Primary", "0.5 mL subcutaneous, single dose [FDA]."], ["Additional dose", "For people who may not have had an adequate response: vaccinated in pregnancy, after HSCT, or with HIV [FDA]."], ["Booster", "0.5 mL if last dose 10 or more years ago and at increased risk (long stays, rural West Africa, laboratory staff) [FDA]."]],
  paed: { tiers: ["9 months and older: 0.5 mL SC [FDA].", "Under 9 months: contraindicated (vaccine-associated neurotropic disease) [FDA]."], transition: "Same dose from 9 months.", calcNote: VAXNOTE },
  adj: { immuno: "Contraindicated in severe immunosuppression (AIDS, leukaemia, lymphoma, generalised malignancy, systemic steroids, alkylators, antimetabolites, radiation) and thymus disorders (myasthenia gravis, thymoma, thymectomy) [FDA].", preg: "Give in pregnancy only if clearly needed [FDA].", other: "Breastfeeding: vaccine-associated neurotropic disease has occurred in exclusively breastfed infants of vaccinated mothers — weigh need. Age 60 and older: higher risk of serious adverse events [FDA]." },
  tox: TOXV,
  contra: ["Acute hypersensitivity to any component, or to eggs or egg products [FDA].", "Infants under 9 months [FDA].", "Severe immunosuppression [FDA].", "Thymus disorder with abnormal immune function [FDA]."],
  ae: { common: ["Mild headache, myalgia, low-grade fever for 5–10 days; injection-site reactions [FDA]."], serious: ["Yellow fever vaccine-associated viscerotropic disease (YEL-AVD) — multi-organ failure, first dose only [FDA]", "Vaccine-associated neurotropic disease (YEL-AND) — encephalitis, GBS, ADEM [FDA]", "Anaphylaxis (egg allergy) [FDA]"] },
  monitor: ["Record on the International Certificate of Vaccination or Prophylaxis (ICVP) [FDA]."],
  local: notBT("Bhutan is not a yellow fever endemic country; vaccine needed only for travel [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("YF-VAX (Yellow Fever Vaccine) — Sanofi Pasteur", "613aaac9-ec18-4b22-addb-599e1193e6f5", "2026-06-16"), NEML_SRC],
  dose: { tagline: "Live yellow fever vaccine for travel — 0.5 mL SC once from 9 months; booster only if at continued high risk after 10 years.",
    cautionTitle: "Serious live-vaccine reactions",
    caution: "Viscerotropic disease (multi-organ failure) and neurotropic disease have occurred, more often in people 60 and older and with thymus disorders. Contraindicated under 9 months, in severe immunosuppression, thymus disorders and egg anaphylaxis [FDA, translated].",
    adult: [{ ind: "Travel to endemic area", text: "0.5 mL SC once." }],
    child: [{ ind: "9 months and older", text: "0.5 mL SC once." }, { ind: "Under 9 months", text: "Contraindicated." }] }
});

FDB_M("mmrv-vaccine", {
  inn: "Measles, mumps, rubella and varicella vaccine, live (ProQuad)", atc: "J07BD54", cls: "Live attenuated combined viral vaccine", risk: "Standard",
  linked: ["mmr-vaccine", "varicella-zoster-virus-vaccine-live-oka-merck-strain", "varicella-zoster-immune-globulin"],
  forms: ["Lyophilised vaccine reconstituted with supplied sterile diluent; about 0.5 mL per dose; contains gelatin [FDA]."],
  moa: "Live attenuated measles, mumps, rubella and varicella (Oka/Merck) viruses [FDA].",
  pk: ["Use preservative- and antiseptic-free syringes for reconstitution (they inactivate the live virus) [FDA]."],
  ind: { adult: ["Not for adults or children 13 years and older [FDA]."], paed: ["Prevention of measles, mumps, rubella and varicella in children 12 months through 12 years [FDA]."] },
  adult: [["Adults", "Not indicated — use MMR and varicella vaccines separately [FDA]."]],
  paed: { tiers: ["Dose 1 at 12–15 months (any time through 12 years): about 0.5 mL IM or SC [FDA].", "Dose 2 at 4–6 years [FDA].", "Spacing: at least 1 month after a measles-containing vaccine; at least 3 months after a varicella-containing vaccine [FDA]."], transition: "Not given from 13 years.", calcNote: VAXNOTE },
  adj: { immuno: "Do not give if immunodeficient or immunosuppressed — measles inclusion-body encephalitis and disseminated infection have occurred [FDA].", preg: "Contraindicated in pregnancy [FDA].", other: "Avoid salicylates for 6 weeks (Reye syndrome). Avoid close contact with high-risk varicella-susceptible people (vaccine virus transmission). Caution with thrombocytopenia or egg anaphylaxis [FDA]." },
  tox: TOXV,
  contra: ["Hypersensitivity to any component, including gelatin, or to a previous dose of MMR II, ProQuad or Varivax [FDA].", "Immunosuppression [FDA].", "Moderate or severe febrile illness [FDA].", "Active untreated tuberculosis [FDA].", "Pregnancy [FDA]."],
  ae: { common: ["Injection-site pain, erythema and swelling; fever; irritability [FDA]."], serious: ["Febrile seizures 5–12 days after dose 1 at 12–23 months — higher than MMR + varicella given separately [FDA]", "Thrombocytopenia [FDA]", "Disseminated vaccine-virus infection in immunosuppressed people [FDA]"] },
  monitor: ["Ask about personal or family history of febrile seizures before dose 1 [FDA]."],
  local: notBT("MMR vaccine is on the NEML and in the national schedule [BT-NEML]."),
  calc: [],
  sources: [FDA("ProQuad (Measles, Mumps, Rubella and Varicella Virus Vaccine Live) — Merck", "73eae9fc-507b-4c9c-883d-63eb2e3cc6f6", "2025-11-07"), NEML_SRC],
  dose: { tagline: "MMR + varicella in one live vaccine for 1–12 years — dose 1 at 12–15 months, dose 2 at 4–6 years.",
    cautionTitle: "Febrile seizures",
    caution: "Dose 1 at 12–23 months causes more fever and febrile seizures 5–12 days later than MMR and varicella vaccines given separately; use caution with a personal or family history of febrile seizures. Contraindicated in immunosuppression and pregnancy [FDA, translated].",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "12 months–12 years", text: "0.5 mL IM/SC at 12–15 months and at 4–6 years." }] }
});
})();
