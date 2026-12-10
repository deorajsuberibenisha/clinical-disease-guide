/* Clinical Disease Guide — Drug monograph database, batch FX-9 (10 Dec 2026): ritlecitinib, rilonacept, ropeginterferon-alfa-2b, rozanolixizumab, sutimlimab.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-9 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("ritlecitinib", {
  inn: "Ritlecitinib", atc: "L04AF08", cls: "JAK3/TEC kinase inhibitor",
  linked: ["baricitinib", "tofacitinib"],
  forms: ["Capsules 50 mg [FDA]."],
  moa: "Irreversibly inhibits JAK3 and TEC-family kinases, reducing T-cell attack on hair follicles [UNVERIFIED-KNOWLEDGE].",
  pk: ["Terminal half-life 1.3–2.3 h [FDA]."],
  ind: { adult: ["Severe alopecia areata [FDA]."], paed: ["Severe alopecia areata from 12 years [FDA]."] },
  adult: [["Alopecia areata", "50 mg once daily [FDA]."], ["Before starting", "TB test, hepatitis B/C screen, update vaccines; do not start if ALC < 500/mm³ or platelets < 100,000/mm³ [FDA]."], ["Not with", "Other JAK inhibitors, biologic immunomodulators, ciclosporin or potent immunosuppressants [FDA]."]],
  paed: { tiers: ["12 years and over: 50 mg daily [FDA]."], transition: "Same.", calcNote: "Fixed 50 mg." },
  adj: { other: "Watch glucose in diabetes (hypoglycaemia) [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to ritlecitinib [FDA]."],
  ae: { common: ["Headache, diarrhoea, acne, rash, urticaria, folliculitis, pyrexia, dizziness, raised CPK, herpes zoster, stomatitis [FDA]."], serious: ["Serious infections, mortality, malignancy, MACE, thrombosis (boxed) [FDA]", "Hypersensitivity [FDA]", "Lymphopenia, thrombocytopenia [FDA]"] },
  monitor: ["ALC and platelets at baseline and 4 weeks; TB [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ritlecitinib", indication_id: "adult", label: "Severe alopecia areata — 50 mg once daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "One capsule", flags: ["TB and hepatitis screen first", "ALC ≥ 500, platelets ≥ 100,000 to start"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LITFULO (ritlecitinib) capsules — Pfizer (NDA215830), label effective 2026-06-17", CU_DM("1882f799-61b0-4813-965a-4910c4ae419c")], NEML_SRC],
  dose: { tagline: "JAK3/TEC inhibitor for severe alopecia areata (≥ 12 y) — 50 mg once daily.",
    boxedTitle: "WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS (MACE), and THROMBOSIS",
    boxed: "Increased risk of serious bacterial, fungal, viral and opportunistic infections leading to hospitalization or death, including tuberculosis (TB). Interrupt treatment if serious infection occurs until the infection is controlled. LITFULO should not be given to patients with active tuberculosis. Test for latent TB before and during therapy; treat latent TB prior to use. Monitor all patients for active TB during treatment, even patients with initial negative, latent TB test. Higher rate of all-cause mortality, including sudden cardiovascular death with another Janus kinase inhibitor (JAK) vs. TNF blockers in rheumatoid arthritis (RA) patients. LITFULO is not approved for use in RA patients. Malignancies have occurred in patients treated with LITFULO. Higher rate of lymphomas and lung cancers with another JAK inhibitor vs. TNF blockers in RA patients. Higher rate of MACE (defined as cardiovascular death, myocardial infarction, and stroke) with another JAK inhibitor vs. TNF blockers in RA patients. Thrombosis has occurred in patients treated with LITFULO. Increased incidence of pulmonary embolism, venous and arterial thrombosis with another JAK inhibitor vs. TNF blockers.",
    adult: [{ ind: "Severe alopecia areata", text: "50 mg once daily.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 years", text: "50 mg once daily.", calc: ["adult"] }] }
});

FDB_M("rilonacept", {
  inn: "Rilonacept", atc: "L04AC04", cls: "IL-1 trap (fusion protein)",
  linked: ["anakinra", "canakinumab", "colchicine"],
  forms: ["Powder for SC injection 220 mg vial (80 mg/mL after reconstitution) [FDA]."],
  moa: "Soluble decoy receptor that binds IL-1α and IL-1β [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 7 days [FDA]."],
  ind: { adult: ["CAPS (FCAS, Muckle-Wells) [FDA].", "Recurrent pericarditis — treatment and reduce recurrence [FDA].", "Maintenance of remission in DIRA [FDA]."], paed: ["CAPS and recurrent pericarditis from 12 years; DIRA from 10 kg [FDA]."] },
  adult: [["CAPS / recurrent pericarditis", "Loading 320 mg (two 160 mg/2 mL injections, two sites), then 160 mg SC once weekly [FDA]."], ["DIRA", "4.4 mg/kg (max 320 mg) SC once weekly [FDA]."]],
  paed: { tiers: ["12–17 years (CAPS, RP): loading 4.4 mg/kg (max 320 mg), then 2.2 mg/kg (max 160 mg) weekly [FDA].", "DIRA ≥ 10 kg: 4.4 mg/kg (max 320 mg) weekly [FDA]."], transition: "Adult fixed doses from 18 years.", calcNote: "Max 2 mL per injection." },
  adj: { other: "No live vaccines; update vaccines first [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Injection-site reactions, upper respiratory infections [FDA]."], serious: ["Serious infections — do not start with active or chronic infection [FDA]", "Hypersensitivity [FDA]", "Malignancy risk unknown; lipid rises [FDA]"] },
  monitor: ["Infection signs; lipids [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Colchicine is the usual first therapy for recurrent pericarditis [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "rilonacept", indication_id: "adult", label: "CAPS / RP — 160 mg SC weekly (after 320 mg loading)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 160, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 160, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (reconstituted)", strength: 80, unit: "mg/mL" }], rounding: "2 mL", flags: ["First dose 320 mg as two injections", "No live vaccines"], sources: ["FDA"] },
    { drug: "rilonacept", indication_id: "teen", label: "12–17 y — 2.2 mg/kg SC weekly (max 160) after 4.4 mg/kg load", route: "SC", population: pop(144, 216, null, null),
      basis: "mg_per_kg", dose: { value: 2.2, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 160, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 80, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Loading 4.4 mg/kg (max 320 mg)", "Max 2 mL per injection"], sources: ["FDA"] },
    { drug: "rilonacept", indication_id: "dira", label: "DIRA — 4.4 mg/kg SC weekly (max 320 mg)", route: "SC", population: pop(null, null, 10, null),
      basis: "mg_per_kg", dose: { value: 4.4, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 320, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 80, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["1 or 2 injections (≤ 2 mL each)"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ARCALYST (rilonacept) for injection — Kiniksa (BLA125249), label effective 2026-11-30", CU_DM("ad965f38-dd22-4607-a673-2fb92f3b527a")], NEML_SRC],
  dose: { tagline: "IL-1 trap for CAPS, recurrent pericarditis and DIRA — 320 mg load, then 160 mg SC weekly (children by weight).",
    adult: [{ ind: "CAPS / recurrent pericarditis", text: "320 mg load, then 160 mg weekly.", calc: ["adult"] }, { ind: "DIRA", text: "4.4 mg/kg weekly, max 320 mg.", calc: ["dira"] }],
    child: [{ ind: "12–17 y (CAPS, RP)", text: "4.4 mg/kg load, then 2.2 mg/kg weekly.", calc: ["teen"] }, { ind: "DIRA ≥ 10 kg", text: "4.4 mg/kg weekly, max 320 mg.", calc: ["dira"] }] }
});

FDB_M("ropeginterferon-alfa-2b", {
  inn: "Ropeginterferon alfa-2b", atc: "L03AB15", cls: "Long-acting (pegylated) interferon alfa",
  linked: ["hydroxycarbamide"],
  forms: ["Prefilled syringe and pen 500 mcg/mL [FDA]."],
  moa: "Interferon alfa that suppresses the abnormal myeloproliferative clone [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 7 days [FDA]."],
  ind: { adult: ["Polycythaemia vera [FDA].", "Essential thrombocythaemia [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Polycythaemia vera", "Start 100 mcg SC every 2 weeks (50 mcg if on hydroxyurea); increase by 50 mcg every 2 weeks to max 500 mcg until counts are stable [FDA]."], ["Essential thrombocythaemia", "250 mcg, then 350 mcg at 2 weeks, then 500 mcg every 2 weeks from week 4 [FDA]."], ["Before starting", "Pregnancy test [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Titrated in mcg every 2 weeks." },
  adj: { pregnancy: "Pregnancy test before; contraception [UNVERIFIED-KNOWLEDGE].", other: "Avoid with severe or unstable cardiovascular disease [FDA]." },
  tox: { human: "No specific data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe psychiatric disorder now or before, especially severe depression or suicidality [FDA].", "Interferon hypersensitivity [FDA].", "Child-Pugh B or C hepatic impairment; active serious or untreated autoimmune disease; immunosuppressed transplant recipients [FDA]."],
  ae: { common: ["PV: influenza-like illness, arthralgia, fatigue, itch, nasopharyngitis, musculoskeletal pain [FDA].", "ET: raised transaminases, anaemia, pyrexia, infection, itch, weight loss [FDA]."], serious: ["Neuropsychiatric, autoimmune, ischaemic, infectious disorders (boxed) [FDA]", "Depression and suicide [FDA]", "Endocrine and cardiovascular toxicity [FDA]", "Cytopenias and bleeding [FDA]"] },
  monitor: ["CBC every 2 weeks during titration, then every 3–6 months; LFTs, TSH, mood, eye exams [FDA]."],
  local: notBT("Hydroxycarbamide is the usual cytoreductive alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "ropeginterferon-alfa-2b", indication_id: "pv", label: "PV — start 100 mcg SC every 2 weeks (titrate to ≤ 500)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mcg", per: "dose" }, interval_h: 336, caps: { max_single: 500, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 500, unit: "mcg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Micrograms — not mg", "50 mcg start if on hydroxyurea", "+50 mcg every 2 weeks, max 500"], sources: ["FDA"] },
    { drug: "ropeginterferon-alfa-2b", indication_id: "et", label: "ET — maintenance 500 mcg SC every 2 weeks (from week 4)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 500, unit: "mcg", per: "dose" }, interval_h: 336, caps: { max_single: 500, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 500, unit: "mcg/mL" }], rounding: "1 mL", flags: ["Micrograms — not mg", "Week 0: 250 mcg; week 2: 350 mcg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BESREMi (ropeginterferon alfa-2b-njft) injection — PharmaEssentia (BLA761166), label effective 2026-08-25", CU_DM("9583405d-53a0-49dc-88eb-5e6384ebabcb")], NEML_SRC],
  dose: { tagline: "Long-acting interferon for PV and ET — SC every 2 weeks, titrated up to 500 mcg.",
    boxedTitle: "WARNING: RISK OF SERIOUS DISORDERS",
    boxed: "Interferon alfa products may cause or aggravate fatal or life-threatening neuropsychiatric, autoimmune, ischemic, and infectious disorders. Patients should be monitored closely with periodic clinical and laboratory evaluations. Therapy should be withdrawn in patients with persistently severe or worsening signs or symptoms of these conditions. In many, but not all cases, these disorders resolve after stopping therapy.",
    adult: [{ ind: "Polycythaemia vera", text: "100 mcg every 2 weeks, +50 to max 500.", calc: ["pv"] }, { ind: "Essential thrombocythaemia", text: "250 → 350 → 500 mcg every 2 weeks.", calc: ["et"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rozanolixizumab", {
  inn: "Rozanolixizumab", atc: "L04AG16", cls: "Neonatal Fc receptor (FcRn) blocker",
  linked: ["pyridostigmine", "eculizumab"],
  forms: ["SC infusion 140 mg/mL vials: 280 mg/2 mL, 420 mg/3 mL, 560 mg/4 mL, 840 mg/6 mL [FDA]."],
  moa: "Blocks FcRn, increasing IgG breakdown and lowering pathogenic autoantibodies [UNVERIFIED-KNOWLEDGE].",
  pk: ["Transient IgG reduction [FDA]."],
  ind: { adult: ["Generalised myasthenia gravis, AChR or MuSK antibody positive [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["gMG cycle", "SC infusion once weekly for 6 weeks: < 50 kg 420 mg (3 mL); 50–< 100 kg 560 mg (4 mL); ≥ 100 kg 840 mg (6 mL) [FDA]."], ["Repeat cycles", "By clinical need; not sooner than 63 days from the previous cycle start (safety not shown) [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weight bands." },
  adj: { other: "Give needed vaccines before each cycle; no live vaccines during treatment [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, infections, diarrhoea, pyrexia, hypersensitivity, nausea [FDA]."], serious: ["Infections [FDA]", "Aseptic meningitis [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Infection signs; headache/meningism [FDA]."],
  local: notBT("Pyridostigmine is the first-line myasthenia drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "rozanolixizumab", indication_id: "lo", label: "gMG < 50 kg — 420 mg SC weekly × 6", route: "SC", population: pop(216, null, null, 49.999),
      basis: "fixed", dose: { value: 420, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 420, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 140, unit: "mg/mL" }], rounding: "3 mL", flags: ["6 weekly doses per cycle"], sources: ["FDA"] },
    { drug: "rozanolixizumab", indication_id: "mid", label: "gMG 50–< 100 kg — 560 mg SC weekly × 6", route: "SC", population: pop(216, null, 50, 99.999),
      basis: "fixed", dose: { value: 560, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 560, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 140, unit: "mg/mL" }], rounding: "4 mL", flags: ["6 weekly doses per cycle"], sources: ["FDA"] },
    { drug: "rozanolixizumab", indication_id: "hi", label: "gMG ≥ 100 kg — 840 mg SC weekly × 6", route: "SC", population: pop(216, null, 100, null),
      basis: "fixed", dose: { value: 840, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 840, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 140, unit: "mg/mL" }], rounding: "6 mL", flags: ["6 weekly doses per cycle"], sources: ["FDA"] }
  ],
  sources: [["FDA", "RYSTIGGO (rozanolixizumab-noli) injection — UCB (BLA761286), label effective 2026-10-23", CU_DM("3c0eb8c2-c042-4954-b451-3baa77f5e6d1")], NEML_SRC],
  dose: { tagline: "FcRn blocker for antibody-positive generalised myasthenia — weekly SC × 6 by weight (420/560/840 mg).",
    adult: [{ ind: "Generalised MG", text: "Weekly × 6: 420 / 560 / 840 mg by weight.", calc: ["lo", "mid", "hi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sutimlimab", {
  inn: "Sutimlimab", atc: "L04AJ04", cls: "Anti-C1s monoclonal antibody (classical complement inhibitor)",
  linked: ["rituximab"],
  forms: ["Concentrate 1,100 mg/22 mL (50 mg/mL) vial [FDA]."],
  moa: "Blocks C1s, stopping classical-pathway complement activation that drives haemolysis in CAD [UNVERIFIED-KNOWLEDGE].",
  pk: ["Target-mediated clearance [FDA]."],
  ind: { adult: ["Haemolysis in cold agglutinin disease [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["CAD", "39–< 75 kg: 6,500 mg IV; ≥ 75 kg: 7,500 mg IV — weekly for 2 weeks, then every 2 weeks [FDA]."], ["Vaccines", "Pneumococcal and meningococcal (A, C, W, Y, B) ≥ 2 weeks before [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Weight bands (from 39 kg)." },
  adj: { other: "Haemolysis may recur after stopping — monitor [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to sutimlimab [FDA]."],
  ae: { common: ["Rhinitis, headache, hypertension, acrocyanosis, Raynaud's; UTI, respiratory and bacterial infections [FDA]."], serious: ["Serious infections incl. encapsulated bacteria [FDA]", "Infusion reactions [FDA]", "Autoimmune disease risk [FDA]", "Recurrent haemolysis on stopping [FDA]"] },
  monitor: ["Hb, LDH, bilirubin; infection signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "sutimlimab", indication_id: "lo", label: "CAD 39–< 75 kg — 6,500 mg IV", route: "IV", population: pop(216, null, 39, 74.999),
      basis: "fixed", dose: { value: 6500, unit: "mg", per: "dose" }, interval_h: 336, caps: { max_single: 6500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mg/mL" }], rounding: "130 mL", flags: ["Weekly for first 2 weeks, then every 2 weeks", "Vaccinate first"], sources: ["FDA"] },
    { drug: "sutimlimab", indication_id: "hi", label: "CAD ≥ 75 kg — 7,500 mg IV", route: "IV", population: pop(216, null, 75, null),
      basis: "fixed", dose: { value: 7500, unit: "mg", per: "dose" }, interval_h: 336, caps: { max_single: 7500, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mg/mL" }], rounding: "150 mL", flags: ["Weekly for first 2 weeks, then every 2 weeks", "Vaccinate first"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ENJAYMO (sutimlimab-jome) injection — Recordati (BLA761164), label effective 2026-03-02", CU_DM("0a25363a-7781-d9f8-cb1c-be22987bf03b")], NEML_SRC],
  dose: { tagline: "C1s inhibitor for cold agglutinin disease — 6,500 or 7,500 mg IV by weight, weekly × 2 then every 2 weeks.",
    adult: [{ ind: "Cold agglutinin disease", text: "6,500 mg (39–< 75 kg) or 7,500 mg (≥ 75 kg).", calc: ["lo", "hi"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
