/* Clinical Disease Guide — Drug monograph database, batch FX-11 (10 Dec 2026): efgartigimod-alfa, evinacumab, setmelanotide, zilucoplan, pozelimab.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-11 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const MENBOX = "Life-threatening and fatal meningococcal infections — vaccinate (MenACWY + MenB) ≥ 2 weeks before (boxed) [FDA]";

FDB_M("efgartigimod-alfa", {
  inn: "Efgartigimod alfa", atc: "L04AA58", cls: "Neonatal Fc receptor (FcRn) blocker (antibody fragment)",
  linked: ["rozanolixizumab", "pyridostigmine", "eculizumab"],
  forms: ["IV: 400 mg/20 mL (20 mg/mL) vial (Vyvgart) [FDA].", "SC with hyaluronidase (Vyvgart Hytrulo): prefilled syringe 1,000 mg/10,000 units per 5 mL; vial 1,008 mg/11,200 units [FDA]."],
  moa: "Blocks FcRn, speeding IgG breakdown and lowering pathogenic autoantibodies [FDA].",
  pk: ["Terminal half-life 80–120 h (3–5 days) [FDA]."],
  ind: { adult: ["Generalised myasthenia gravis (IV and SC) [FDA].", "Chronic inflammatory demyelinating polyneuropathy (SC Hytrulo only) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["gMG — IV (Vyvgart)", "10 mg/kg IV over 1 h once weekly × 4 weeks; ≥ 120 kg: 1,200 mg per infusion; repeat cycles by clinical response [FDA]."], ["gMG — SC (Hytrulo)", "1,000 mg (syringe) or 1,008 mg (vial) SC once weekly × 4 weeks per cycle [FDA]."], ["CIDP — SC (Hytrulo)", "1,000 mg (syringe) or 1,008 mg (vial) SC once weekly, continuous [FDA]."], ["Vaccines", "Give needed vaccines before a cycle; no live vaccines during treatment [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "IV 10 mg/kg (cap 1,200 mg); SC fixed." },
  adj: { other: "Delay with active infection [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to efgartigimod alfa products (anaphylaxis, hypotension with syncope); Hytrulo also to hyaluronidase [FDA]."],
  ae: { common: ["Respiratory tract infections, headache, urinary tract infection [FDA].", "SC: injection-site reactions (≥ 15%) [FDA]."], serious: ["Infections [FDA]", "Hypersensitivity incl. anaphylaxis [FDA]", "Infusion/injection reactions [FDA]"] },
  monitor: ["Infection signs; hypersensitivity during and after dosing [FDA]."],
  local: notBT("Pyridostigmine and steroids are the usual myasthenia treatment [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "efgartigimod-alfa", indication_id: "iv", label: "gMG — 10 mg/kg IV weekly × 4 (max 1,200 mg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "Nearest mL", flags: ["4 weekly doses per cycle", "≥ 120 kg: 1,200 mg"], sources: ["FDA"] },
    { drug: "efgartigimod-alfa", indication_id: "sc", label: "gMG / CIDP — 1,000 mg SC weekly (Hytrulo syringe)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 1000, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 1008, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 200, unit: "mg/mL" }], rounding: "5 mL syringe", flags: ["gMG: 4-week cycles; CIDP: continuous", "Vial (HCP only): 1,008 mg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VYVGART (efgartigimod alfa-fcab) injection, for IV use — argenx, label effective 2026-05-13", CU_DM("8aefc8e3-26d6-4ff6-aab9-a7542927e084")], ["FDA", "VYVGART HYTRULO (efgartigimod alfa and hyaluronidase-qvfc) — argenx, label effective 2026-07-15", CU_DM("7104d9e5-9910-47f5-9a93-741ac50f43b6")], NEML_SRC],
  dose: { tagline: "FcRn blocker for antibody-positive myasthenia (IV or SC) and CIDP (SC) — weekly doses in cycles.",
    adult: [{ ind: "gMG — IV", text: "10 mg/kg weekly × 4, max 1,200 mg.", calc: ["iv"] }, { ind: "gMG / CIDP — SC", text: "1,000 mg weekly.", calc: ["sc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("evinacumab", {
  inn: "Evinacumab", atc: "C10AX17", cls: "Anti-ANGPTL3 monoclonal antibody",
  linked: ["evolocumab", "atorvastatin", "ezetimibe", "lomitapide"],
  forms: ["Concentrate 150 mg/mL: 345 mg/2.3 mL and 1,200 mg/8 mL vials [FDA]."],
  moa: "Blocks ANGPTL3, raising lipoprotein and endothelial lipase activity and lowering LDL-C independent of LDL receptors [UNVERIFIED-KNOWLEDGE].",
  pk: ["Target-mediated elimination; half-life not constant [FDA]."],
  ind: { adult: ["Homozygous familial hypercholesterolaemia, with diet and other LDL-lowering therapy [FDA]."], paed: ["HoFH from 1 year [FDA]."] },
  adult: [["HoFH", "15 mg/kg IV over 60 min every 4 weeks; LDL-C response from 2 weeks [FDA]."], ["Missed dose", "Give as soon as possible, then monthly from that date [FDA]."]],
  paed: { tiers: ["≥ 1 year: 15 mg/kg IV every 4 weeks [FDA]."], transition: "Same mg/kg.", calcNote: "15 mg/kg monthly." },
  adj: { pregnancy: "May cause fetal harm — consider pregnancy test; contraception [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["History of serious hypersensitivity to evinacumab [FDA]."],
  ae: { common: ["Nasopharyngitis, influenza-like illness, dizziness, rhinorrhoea, nausea, fatigue [FDA]."], serious: ["Serious hypersensitivity incl. anaphylaxis [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["LDL-C; infusion reactions [FDA]."],
  local: notBT(),
  calc: [
    { drug: "evinacumab", indication_id: "all", label: "HoFH — 15 mg/kg IV every 4 weeks", route: "IV", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 672, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 150, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Infuse over 60 min with 0.2–5 micron filter"], sources: ["FDA"] }
  ],
  sources: [["FDA", "EVKEEZA (evinacumab-dgnb) injection — Regeneron, label effective 2025-09-25", CU_DM("73412138-6d8f-4ea6-bb72-a740190470ff")], NEML_SRC],
  dose: { tagline: "ANGPTL3 antibody for homozygous FH (≥ 1 y) — 15 mg/kg IV every 4 weeks.",
    adult: [{ ind: "HoFH", text: "15 mg/kg every 4 weeks.", calc: ["all"] }],
    child: [{ ind: "HoFH ≥ 1 y", text: "15 mg/kg every 4 weeks.", calc: ["all"] }] }
});

FDB_M("setmelanotide", {
  inn: "Setmelanotide", atc: "A08AA12", cls: "Melanocortin-4 receptor agonist",
  linked: ["semaglutide", "metreleptin"],
  forms: ["Injection 10 mg/mL multiple-dose vial [FDA]."],
  moa: "Restores MC4R signalling downstream of a broken leptin–melanocortin pathway, reducing hunger [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effective half-life about 11 h [FDA]."],
  ind: { adult: ["Weight reduction in acquired hypothalamic obesity [FDA].", "Bardet-Biedl syndrome, or POMC, PCSK1 or LEPR deficiency obesity [FDA]."], paed: ["Hypothalamic obesity from 4 years; BBS/POMC/PCSK1/LEPR from 2 years [FDA]."] },
  adult: [["Hypothalamic obesity", "Start 0.5 mg SC once daily × 2 weeks, titrate (label table) to 3 mg daily [FDA]."], ["BBS / POMC / PCSK1 / LEPR (≥ 12 y)", "Start 2 mg daily × 2 weeks; then 3 mg daily (back to 2 mg if not tolerated; 1 mg if 2 mg start not tolerated) [FDA]."], ["Kidney", "eGFR < 15: not recommended; eGFR 15–29: lower doses (hypothalamic obesity: not recommended) — see label [FDA]."]],
  paed: { tiers: ["6–< 12 y (BBS/monogenic): start 1 mg daily, titrate to 3 mg [FDA].", "2–< 6 y (BBS/monogenic) and 4–< 6 y (hypothalamic): start 0.5 mg daily; maintenance by body weight (label table) [FDA].", "Maintenance from 6 years: 3 mg daily [FDA]."], transition: "3 mg daily from 6 years.", calcNote: "Calculator shows the 3 mg maintenance dose from 6 years; under 6, use the label's weight table." },
  adj: { renal: "eGFR < 15 not recommended; 15–29 reduced [FDA].", other: "Watch for GI effects during titration [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prior serious hypersensitivity to setmelanotide [FDA]."],
  ae: { common: ["Skin hyperpigmentation, injection-site reactions, nausea, headache, diarrhoea, abdominal pain, vomiting, depression, spontaneous penile erection [FDA]."], serious: ["Sexual arousal disturbance — erection > 4 h needs emergency care [FDA]", "Depression and suicidal ideation [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Mood; skin lesions (full-body exam); weight [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "setmelanotide", indication_id: "maint", label: "Maintenance (≥ 6 y) — 3 mg SC once daily", route: "SC", population: pop(72, null, null, null),
      basis: "fixed", dose: { value: 3, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 3, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "0.3 mL",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "eGFR < 15: not recommended" }, { crcl_min: 15, crcl_max: 29.999, action: "avoid", note: "eGFR 15–29: use the label's reduced renal schedule (hypothalamic obesity: not recommended)" }],
      flags: ["Reach after 2-week titration steps", "Start: 0.5 mg (HO), 1 mg (6–11 y), 2 mg (≥ 12 y BBS/monogenic)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "IMCIVREE (setmelanotide) injection — Rhythm, label effective 2026-04-01", CU_DM("70c3ccf7-4df0-4c75-ba07-fede9970c8d9")], NEML_SRC],
  dose: { tagline: "MC4R agonist for genetic or hypothalamic obesity — titrate to 3 mg SC daily.",
    adult: [{ ind: "HO / BBS / monogenic", text: "Titrate to 3 mg daily.", calc: ["maint"] }],
    child: [{ ind: "6 y and over", text: "Titrate to 3 mg daily.", calc: ["maint"] }, { ind: "2–5 y", text: "Start 0.5 mg; weight-based maintenance (label)." }] }
});

FDB_M("zilucoplan", {
  inn: "Zilucoplan", atc: "L04AJ06", cls: "Complement C5 inhibitor (macrocyclic peptide)",
  linked: ["eculizumab", "ravulizumab", "pyridostigmine"],
  forms: ["Prefilled syringes 16.6 mg/0.416 mL, 23 mg/0.574 mL, 32.4 mg/0.81 mL [FDA]."],
  moa: "Binds C5, blocking its cleavage and membrane attack complex formation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 172 h (7–8 days) [FDA]."],
  ind: { adult: ["Generalised myasthenia gravis, AChR antibody positive [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["gMG (daily SC)", "< 56 kg: 16.6 mg; 56–< 77 kg: 23 mg; ≥ 77 kg: 32.4 mg once daily [FDA]."], ["Before starting", "Meningococcal vaccines ≥ 2 weeks before (else antibiotic prophylaxis); baseline amylase and lipase; REMS [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weight bands." },
  adj: { other: "Stop if pancreatitis suspected [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Do not start with unresolved serious Neisseria meningitidis infection [FDA]."],
  ae: { common: ["Injection-site reactions, upper respiratory infection, diarrhoea [FDA]."], serious: [MENBOX, "Other infections [FDA]", "Pancreatitis and pancreatic cysts [FDA]"] },
  monitor: ["Signs of meningococcal infection; amylase/lipase [FDA]."],
  local: notBT(),
  calc: [
    { drug: "zilucoplan", indication_id: "lo", label: "gMG < 56 kg — 16.6 mg SC daily", route: "SC", population: pop(216, null, null, 55.999),
      basis: "fixed", dose: { value: 16.6, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 16.6, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Red-plunger syringe", flags: ["Meningococcal vaccination first", "REMS"], sources: ["FDA"] },
    { drug: "zilucoplan", indication_id: "mid", label: "gMG 56–< 77 kg — 23 mg SC daily", route: "SC", population: pop(216, null, 56, 76.999),
      basis: "fixed", dose: { value: 23, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 23, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Orange-plunger syringe", flags: ["Meningococcal vaccination first", "REMS"], sources: ["FDA"] },
    { drug: "zilucoplan", indication_id: "hi", label: "gMG ≥ 77 kg — 32.4 mg SC daily", route: "SC", population: pop(216, null, 77, null),
      basis: "fixed", dose: { value: 32.4, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 32.4, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "Dark-blue-plunger syringe", flags: ["Meningococcal vaccination first", "REMS"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZILBRYSQ (zilucoplan) injection — UCB, label effective 2026-02-03", CU_DM("9f1d53d6-e495-4a3a-8bb9-680a15d25034")], NEML_SRC],
  dose: { tagline: "Daily SC C5 inhibitor for AChR-positive myasthenia — 16.6 / 23 / 32.4 mg by weight; meningococcal vaccine first.",
    boxedTitle: "WARNING: SERIOUS MENINGOCOCCAL INFECTIONS",
    boxed: "ZILBRYSQ, a complement inhibitor, increases the risk of serious infections caused by Neisseria meningitidis. Life-threatening and fatal meningococcal infections have occurred in patients treated with complement inhibitors. These infections may become rapidly life-threatening or fatal if not recognized and treated early. Complete or update vaccination for meningococcal bacteria (for serogroups A, C, W, Y, and B) at least 2 weeks prior to the first dose of ZILBRYSQ, unless the risks of delaying therapy outweigh the risk of developing a serious infection. Comply with the most current Advisory Committee on Immunization Practices (ACIP) recommendations for vaccination against meningococcal bacteria in patients receiving a complement inhibitor. Patients receiving ZILBRYSQ are at increased risk for invasive disease caused by Neisseria meningitidis, even if they develop antibodies following vaccination. Monitor patients for early signs and symptoms of serious meningococcal infections and evaluate immediately if infection is suspected. Because of the risk of serious meningococcal infections, ZILBRYSQ is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called ZILBRYSQ REMS.",
    adult: [{ ind: "Generalised MG", text: "Daily: 16.6 / 23 / 32.4 mg by weight.", calc: ["lo", "mid", "hi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pozelimab", {
  inn: "Pozelimab", atc: "L04AJ11", cls: "Anti-C5 monoclonal antibody",
  linked: ["eculizumab", "ravulizumab"],
  forms: ["Injection 400 mg/2 mL (200 mg/mL) vial [FDA]."],
  moa: "Blocks complement C5 [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life about 13.5 days after the IV load [FDA]."],
  ind: { adult: ["CD55-deficient protein-losing enteropathy (CHAPLE disease) [FDA]."], paed: ["CHAPLE from 1 year [FDA]."] },
  adult: [["CHAPLE", "Day 1: 30 mg/kg IV load; from day 8: 10 mg/kg SC once weekly (may rise to 12 mg/kg after ≥ 3 doses); max 800 mg weekly [FDA]."], ["Vaccines", "MenACWY + MenB ≥ 2 weeks before, or antibiotic prophylaxis if urgent [FDA]."]],
  paed: { tiers: ["≥ 1 year: same mg/kg schedule [FDA]."], transition: "Same.", calcNote: "Load 30 mg/kg IV; weekly 10 mg/kg SC, max 800 mg." },
  adj: { other: "Switching between complement inhibitors can cause immune complexes and hypersensitivity [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Unresolved Neisseria meningitidis infection [FDA]."],
  ae: { common: ["Upper respiratory infection, fracture, urticaria, alopecia [FDA]."], serious: [MENBOX, "Other encapsulated bacterial infections [FDA]", "Systemic hypersensitivity [FDA]"] },
  monitor: ["Meningococcal infection signs; albumin and IgG response [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "pozelimab", indication_id: "load", label: "Day 1 — 30 mg/kg IV loading dose", route: "IV", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 200, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Single dose", "Vaccinate first"], sources: ["FDA"] },
    { drug: "pozelimab", indication_id: "maint", label: "From day 8 — 10 mg/kg SC weekly (max 800 mg)", route: "SC", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 800, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 200, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["May increase to 12 mg/kg from week 4"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VEOPOZ (pozelimab-bbfg) injection — Regeneron (BLA761339), label effective 2025-12-04", CU_DM("a8d6f10e-9430-450a-a3dd-b538f9b2a308")], NEML_SRC],
  dose: { tagline: "C5 antibody for CHAPLE disease (≥ 1 y) — 30 mg/kg IV load, then 10 mg/kg SC weekly.",
    boxedTitle: "WARNING: SERIOUS MENINGOCOCCAL INFECTIONS",
    boxed: "Life-threatening and fatal meningococcal infections have occurred in patients treated with complement inhibitors. Meningococcal infection may become rapidly life-threatening or fatal if not recognized and treated early. Complete or update meningococcal vaccination (for serogroups A, C, W and Y, and serogroup B) at least 2 weeks prior to administering the first dose of VEOPOZ, unless the risks of delaying therapy outweigh the risk of developing a meningococcal infection. Follow the most current Advisory Committee on Immunization Practices (ACIP) recommendations for meningococcal vaccination in patients receiving a complement inhibitor. Patients receiving VEOPOZ are at increased risk for invasive disease caused by N. meningitidis, even if they develop antibodies following vaccination. Monitor patients for early signs of meningococcal infections and evaluate immediately if infection is suspected.",
    adult: [{ ind: "CHAPLE", text: "30 mg/kg IV once, then 10 mg/kg SC weekly.", calc: ["load", "maint"] }],
    child: [{ ind: "≥ 1 year", text: "Same mg/kg schedule.", calc: ["load", "maint"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
