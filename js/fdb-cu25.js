/* Clinical Disease Guide — Drug monograph database, batch CU-25 (9 Dec 2026): risankizumab, tildrakizumab, tralokinumab, palivizumab, peramivir.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-25 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("risankizumab", {
  inn: "Risankizumab", atc: "L04AC18", cls: "Interleukin-23 (p19) antagonist monoclonal antibody", risk: "Standard",
  linked: ["guselkumab", "tildrakizumab", "ustekinumab", "adalimumab"],
  forms: ["Pen or prefilled syringe 150 mg/mL; prefilled syringe 55 mg/0.37 mL (Skyrizi) [FDA].", "On-body injector 180 mg/1.2 mL and 360 mg/2.4 mL; IV vial 600 mg/10 mL [FDA]."],
  moa: "Binds the p19 subunit of IL-23 and blocks its receptor, damping the IL-23/Th17 inflammatory pathway [FDA].",
  pk: ["Terminal half-life about 28 days (psoriasis), 21 days (Crohn's) [FDA].", "Kidney and liver impairment not studied [FDA]."],
  ind: { adult: ["Moderate–severe plaque psoriasis; psoriatic arthritis [FDA].", "Moderate–severe Crohn's disease and ulcerative colitis [FDA]."], paed: ["Plaque psoriasis and psoriatic arthritis from 6 years [FDA]."] },
  adult: [["Psoriasis; psoriatic arthritis", "150 mg SC at weeks 0 and 4, then every 12 weeks [FDA]."], ["Crohn's disease", "Induction 600 mg IV (over ≥ 1 h) at weeks 0, 4, 8, or 720 mg SC at weeks 0, 2, 4, 8; maintenance 180 or 360 mg SC at week 12 then every 8 weeks [FDA]."], ["Ulcerative colitis", "Induction 1,200 mg IV (over ≥ 2 h) at weeks 0, 4, 8; maintenance 180 or 360 mg SC at week 12 then every 8 weeks [FDA]."], ["Before starting (IBD)", "Liver enzymes and bilirubin; complete vaccinations; consider TB screening [FDA]."]],
  paed: { tiers: ["Psoriasis / PsA ≥ 6 years: < 40 kg 55 mg; ≥ 40 kg 150 mg SC at weeks 0, 4, then every 12 weeks [FDA]."], transition: "150 mg from 40 kg.", calcNote: "Weight band." },
  adj: { renal: "Not studied [FDA].", hepatic: "IBD: drug-induced liver injury during induction — check liver tests through induction [FDA].", other: "Avoid live vaccines [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of serious hypersensitivity to risankizumab or excipients [FDA]."],
  ae: { common: ["Upper respiratory infections, headache, fatigue, injection-site reactions, tinea [UNVERIFIED-KNOWLEDGE]."], serious: ["Anaphylaxis [FDA]", "Serious infection; TB [FDA]", "Hepatotoxicity during IBD induction [FDA]"] },
  monitor: ["Infections; liver tests in IBD (baseline and through induction, then as needed) [FDA]."],
  local: notBT("Specialist biologic supply only."),
  calc: [
    { drug: "risankizumab", indication_id: "pso", label: "Psoriasis / PsA — 150 mg SC weeks 0, 4, then 12-weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 2016, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled pen", strength: 150, unit: "mg", whole: true }], rounding: "1 pen", flags: ["Second dose at week 4", "Then every 12 weeks"], sources: ["FDA"] },
    { drug: "risankizumab", indication_id: "child", label: "Child ≥ 6 y psoriasis / PsA — by weight", route: "SC", population: pop(72, 215, null, null),
      basis: "band", bands: [{ min_weight_kg: 0, max_weight_kg: 40, text: "55 mg SC weeks 0, 4, then every 12 weeks", daily: 55 }, { min_weight_kg: 40, max_weight_kg: null, text: "150 mg SC weeks 0, 4, then every 12 weeks", daily: 150 }],
      dose: { value: 55, unit: "mg", per: "dose" }, interval_h: 2016, caps: { max_single: 150, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "prefilled syringe", strength: 55, unit: "mg", whole: true }], rounding: "1 syringe", flags: ["Band edge 40 kg"], sources: ["FDA"] },
    { drug: "risankizumab", indication_id: "cd", label: "Crohn's induction — 600 mg IV weeks 0, 4, 8", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 600, unit: "mg", whole: true }], rounding: "1 vial", flags: ["Over ≥ 1 h", "Then 180 or 360 mg SC every 8 weeks from week 12", "LFTs during induction"], sources: ["FDA"] },
    { drug: "risankizumab", indication_id: "uc", label: "UC induction — 1,200 mg IV weeks 0, 4, 8", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1200, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 600, unit: "mg", whole: true }], rounding: "2 vials", flags: ["Over ≥ 2 h", "Then 180 or 360 mg SC every 8 weeks from week 12", "LFTs during induction"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SKYRIZI (risankizumab-rzaa) injection — AbbVie (BLA761105/BLA761262), label effective 2026-10-23", CU_DM("7148c8eb-b39e-e20a-6494-a6df82392858")], NEML_SRC],
  dose: { tagline: "IL-23 blocker — 150 mg SC at weeks 0, 4 then every 12 weeks for psoriasis; IV induction then SC for Crohn's and UC.",
    adult: [{ ind: "Psoriasis / PsA", text: "150 mg SC wk 0, 4, then q12 weeks.", calc: ["pso"] }, { ind: "Crohn's", text: "600 mg IV wk 0, 4, 8; then 180–360 mg SC q8 weeks.", calc: ["cd"] }, { ind: "UC", text: "1,200 mg IV wk 0, 4, 8; then 180–360 mg SC q8 weeks.", calc: ["uc"] }],
    child: [{ ind: "Psoriasis / PsA ≥ 6 y", text: "< 40 kg 55 mg; ≥ 40 kg 150 mg.", calc: ["child"] }] }
});

FDB_M("tildrakizumab", {
  inn: "Tildrakizumab", atc: "L04AC17", cls: "Interleukin-23 (p19) antagonist monoclonal antibody", risk: "Standard",
  linked: ["risankizumab", "guselkumab", "ustekinumab"],
  forms: ["Prefilled syringe 100 mg/mL (Ilumya) [FDA]."],
  moa: "Binds the p19 subunit of IL-23 and blocks its interaction with the IL-23 receptor [FDA].",
  pk: ["Long half-life (weeks) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Moderate–severe plaque psoriasis (candidates for systemic or phototherapy) [FDA].", "Active psoriatic arthritis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Plaque psoriasis (± PsA)", "100 mg SC at weeks 0 and 4, then every 12 weeks [FDA]."], ["PsA without moderate–severe psoriasis", "100 mg SC every 12 weeks [FDA]."], ["Before starting", "TB evaluation; complete vaccinations [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed dose." },
  adj: { other: "Avoid live vaccines [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to tildrakizumab or excipients [FDA]."],
  ae: { common: ["Upper respiratory infections, injection-site reactions, diarrhoea [FDA]."], serious: ["Hypersensitivity incl. angioedema and urticaria [FDA]", "Serious infection; TB [FDA]"] },
  monitor: ["TB before treatment; infection signs [FDA]."],
  local: notBT("Specialist biologic supply only."),
  calc: [
    { drug: "tildrakizumab", indication_id: "adult", label: "Psoriasis — 100 mg SC weeks 0, 4, then 12-weekly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 2016, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 100, unit: "mg", whole: true }], rounding: "1 syringe", flags: ["Second dose at week 4", "TB screen first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ILUMYA (tildrakizumab-asmn) injection — Sun Pharmaceutical (BLA761067), label effective 2026-11-02", CU_DM("c6a322bb-51b9-4f0e-8642-62a9682ffcde")], NEML_SRC],
  dose: { tagline: "IL-23 blocker for psoriasis and PsA — 100 mg SC at weeks 0, 4, then every 12 weeks.",
    adult: [{ ind: "Psoriasis / PsA", text: "100 mg SC wk 0, 4, then q12 weeks.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tralokinumab", {
  inn: "Tralokinumab", atc: "D11AH07", cls: "Interleukin-13 antagonist monoclonal antibody", risk: "Standard",
  linked: ["dupilumab"],
  forms: ["Prefilled syringe 150 mg/mL; autoinjector 300 mg/2 mL (Adbry) [FDA]."],
  moa: "Human IgG4 antibody that binds IL-13 and stops it reaching the IL-13 receptor α1 and α2 [FDA].",
  pk: ["Half-life about 3 weeks [FDA].", "No meaningful PK change with mild–moderate kidney or mild liver impairment [FDA]."],
  ind: { adult: ["Moderate–severe atopic dermatitis not controlled by topical therapy [FDA]."], paed: ["Same, from 12 years [FDA]."] },
  adult: [["Atopic dermatitis", "Loading 600 mg SC, then 300 mg every 2 weeks [FDA]."], ["Step-down", "Under 100 kg with clear or almost clear skin after 16 weeks: 300 mg every 4 weeks may be considered [FDA]."]],
  paed: { tiers: ["12–17 years: loading 300 mg SC, then 150 mg every 2 weeks [FDA]."], transition: "Adult dosing from 18.", calcNote: "Fixed dose." },
  adj: { renal: "No adjustment mild–moderate [FDA].", hepatic: "No adjustment mild [FDA].", other: "Treat helminth infections first; avoid live vaccines; complete vaccinations before starting [FDA]." },
  tox: { human: "No specific treatment; monitor and treat symptoms [FDA].", animal: LD, manage: "Supportive [FDA]." },
  contra: ["Known hypersensitivity to tralokinumab or excipients [FDA]."],
  ae: { common: ["Upper respiratory infections, conjunctivitis, injection-site reactions, eosinophilia [FDA]."], serious: ["Anaphylaxis, angioedema [FDA]", "Conjunctivitis and keratitis [FDA]", "Helminth infections [FDA]"] },
  monitor: ["New or worse eye symptoms [FDA]."],
  local: notBT("Specialist biologic supply only."),
  calc: [
    { drug: "tralokinumab", indication_id: "adult", label: "Atopic dermatitis — 300 mg SC every 2 weeks (after 600 mg load)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 336, caps: { max_single: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "autoinjector", strength: 300, unit: "mg", whole: true }], rounding: "1 autoinjector or 2 × 150 mg syringes", flags: ["First dose 600 mg loading", "< 100 kg & clear at 16 wk: may give every 4 weeks"], sources: ["FDA"] },
    { drug: "tralokinumab", indication_id: "child", label: "12–17 y — 150 mg SC every 2 weeks (after 300 mg load)", route: "SC", population: pop(144, 215, null, null),
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 336, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 150, unit: "mg", whole: true }], rounding: "1 syringe", flags: ["First dose 300 mg loading", "Given by or with an adult"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ADBRY (tralokinumab-ldrm) injection — LEO Pharma (BLA761180), label effective 2025-12-17", CU_DM("d8020b69-3001-44e2-9b5d-5f93d9aaf6e1")], NEML_SRC],
  dose: { tagline: "IL-13 blocker for atopic dermatitis — 600 mg load then 300 mg SC every 2 weeks (12–17 y: 300 then 150 mg).",
    adult: [{ ind: "Atopic dermatitis", text: "600 mg load, then 300 mg SC every 2 weeks.", calc: ["adult"] }],
    child: [{ ind: "Atopic dermatitis 12–17 y", text: "300 mg load, then 150 mg SC every 2 weeks.", calc: ["child"] }] }
});

FDB_M("palivizumab", {
  inn: "Palivizumab", atc: "J06BD01", cls: "Anti-RSV F protein monoclonal antibody", risk: "Standard",
  linked: ["nirsevimab"],
  forms: ["Solution for IM injection 50 mg/0.5 mL and 100 mg/1 mL vials (Synagis) [FDA]."],
  moa: "Humanised antibody to the RSV F (fusion) protein; neutralises the virus and blocks fusion [FDA].",
  pk: ["Elimination half-life 24.5 days in children; levels fall after cardiopulmonary bypass [FDA]."],
  ind: { adult: ["Not indicated [FDA]."], paed: ["Prevention of serious RSV lower respiratory disease in: preterm ≤ 35 weeks and ≤ 6 months old at season start; BPD treated in the last 6 months and ≤ 24 months old; haemodynamically significant congenital heart disease and ≤ 24 months old [FDA].", "Not for treating established RSV disease [FDA]."] },
  adult: [["—", "Paediatric only [FDA]."]],
  paed: { tiers: ["15 mg/kg IM monthly through the RSV season; first dose before the season starts [FDA].", "After cardiopulmonary bypass: extra dose as soon as possible, then resume monthly [FDA].", "Continue monthly doses even if RSV infection occurs [FDA]."], transition: "Up to 24 months at season start.", calcNote: "mg/kg on current weight each month." },
  adj: { other: "Caution in thrombocytopenia or coagulation disorders (IM) [FDA]. May interfere with some RSV antigen tests [FDA]." },
  tox: { human: "Doses up to 85 mg/kg reported; monitor and treat symptoms [FDA].", animal: LD, manage: "Symptomatic [FDA]." },
  contra: ["Previous significant hypersensitivity to palivizumab [FDA]."],
  ae: { common: ["Fever, rash [FDA]."], serious: ["Anaphylaxis and anaphylactic shock, including fatal cases — stop permanently [FDA]"] },
  monitor: ["Observe after injection for hypersensitivity [FDA]."],
  local: notBT("Specialist neonatal / paediatric supply only."),
  calc: [
    { drug: "palivizumab", indication_id: "child", label: "RSV prophylaxis — 15 mg/kg IM monthly", route: "IM", population: pop(0, 24, null, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 720, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "Volume = dose ÷ 100 mg/mL",
      flags: ["Monthly through RSV season", "Extra dose after cardiopulmonary bypass", "Prevention only — not treatment"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "SYNAGIS (palivizumab) injection — Sobi, label effective 2026-01-21", CU_DM("3a0096c7-8139-44cd-bba4-520ab05c2cb2")], NEML_SRC],
  dose: { tagline: "RSV-preventing antibody for high-risk infants — 15 mg/kg IM every month through the RSV season.",
    adult: [{ ind: "—", text: "Not indicated." }],
    child: [{ ind: "RSV prevention (high-risk ≤ 24 months)", text: "15 mg/kg IM monthly.", calc: ["child"] }] }
});

FDB_M("peramivir", {
  inn: "Peramivir", atc: "J05AH03", cls: "Neuraminidase inhibitor (IV)", risk: "Standard",
  linked: ["oseltamivir", "zanamivir", "baloxavir-marboxil"],
  forms: ["Injection 200 mg/20 mL (10 mg/mL) single-use vial (Rapivab) [FDA]."],
  moa: "Inhibits influenza neuraminidase, stopping release of new virus from infected cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Cleared by the kidney; exposure rises sharply in kidney impairment [FDA].", "Liver impairment not studied [FDA]."],
  ind: { adult: ["Acute uncomplicated influenza, symptoms ≤ 2 days [FDA]."], paed: ["Same, from 6 months [FDA]."] },
  adult: [["Influenza (≥ 13 years)", "600 mg IV single dose over 15–30 min, within 2 days of onset [FDA]."], ["CrCl 30–49", "200 mg [FDA]."], ["CrCl 10–29", "100 mg [FDA]."], ["Haemodialysis", "Give after dialysis [FDA]."]],
  paed: { tiers: ["6 months–12 years: 12 mg/kg IV single dose, max 600 mg [FDA].", "2–12 years: CrCl 30–49 → 4 mg/kg; CrCl 10–29 → 2 mg/kg [FDA].", "Under 2 years with CrCl < 50: no dosing recommendation [FDA]."], transition: "600 mg from 13 years.", calcNote: "mg/kg, max 600 mg." },
  adj: { renal: "Adults: CrCl 30–49 → 200 mg; 10–29 → 100 mg; give after dialysis [FDA].", hepatic: "Not studied [FDA]." },
  tox: { human: "No human overdose experience [FDA].", animal: LD, manage: "Supportive; cleared by kidney and by haemodialysis [FDA]." },
  contra: ["Known serious hypersensitivity or anaphylaxis to peramivir [FDA]."],
  ae: { common: ["Diarrhoea [FDA]."], serious: ["Anaphylaxis, Stevens-Johnson syndrome, erythema multiforme [FDA]", "Neuropsychiatric events (delirium, abnormal behaviour) [FDA]"] },
  monitor: ["Skin and allergic reactions; behaviour [FDA]."],
  local: notBT("Use oseltamivir (on NEML) for influenza in Bhutan."),
  calc: [
    { drug: "peramivir", indication_id: "adult", label: "Influenza ≥ 13 y — 600 mg IV once", route: "IV", population: pop(156, null, null, null),
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 600, unit: "mg" }, weight_basis: "NEP",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 200, note: "CrCl 30–49: 200 mg" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", set_value: 100, note: "CrCl 10–29: 100 mg" }],
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "Exact volume", flags: ["Single dose", "Within 2 days of symptoms", "Dialysis: give after"], sources: ["FDA"] },
    { drug: "peramivir", indication_id: "child", label: "Influenza 6 mo–12 y — 12 mg/kg IV once (max 600 mg)", route: "IV", population: pop(6, 155, null, null),
      basis: "mg_per_kg", dose: { value: 12, unit: "mg", per: "dose" }, interval_h: null, caps: { max_single: 600, unit: "mg" }, weight_basis: "actual",
      renal: [{ crcl_min: 30, crcl_max: 49.999, action: "reduce_dose", set_value: 4, note: "2–12 y CrCl 30–49: 4 mg/kg" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", set_value: 2, note: "2–12 y CrCl 10–29: 2 mg/kg" }],
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "Exact volume", flags: ["Single dose", "Under 2 y with CrCl < 50: no recommendation"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RAPIVAB (peramivir) injection — BioCryst, label effective 2024-06-18", CU_DM("fe04f6cd-e71c-4bd4-abac-97720bba2a0d")], NEML_SRC],
  dose: { tagline: "Single-dose IV neuraminidase inhibitor — 600 mg (child 12 mg/kg) within 2 days of flu symptoms; cut for kidney impairment.",
    adult: [{ ind: "Influenza", text: "600 mg IV once.", calc: ["adult"] }],
    child: [{ ind: "Influenza 6 mo–12 y", text: "12 mg/kg IV once (max 600 mg).", calc: ["child"] }] }
});

})();
