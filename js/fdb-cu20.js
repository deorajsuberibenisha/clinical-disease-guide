/* Clinical Disease Guide — Drug monograph database, batch CU-20 (10 Dec 2026): tenofovir alafenamide, teriflunomide, sulindac, probenecid.
   Common drugs, priority list. Sources: FDA labels (DailyMed set IDs).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-20 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("tenofovir-alafenamide", {
  inn: "Tenofovir alafenamide", atc: "J05AF13", cls: "Nucleotide reverse-transcriptase inhibitor (HBV)",
  linked: ["tenofovir-disoproxil", "entecavir", "lamivudine"],
  forms: ["Tablets 25 mg (Vemlidy) [FDA]."],
  moa: "Prodrug of tenofovir; tenofovir diphosphate blocks HBV reverse transcriptase [FDA].",
  pk: ["Taken with food; much lower plasma tenofovir than TDF for the same effect [UNVERIFIED-KNOWLEDGE].", "P-gp/BCRP substrate; tenofovir removed by haemodialysis (extraction about 54%) [FDA]."],
  ind: { adult: ["Chronic hepatitis B with compensated liver disease [FDA]."], paed: ["6 years and over and ≥ 25 kg [FDA]."] },
  adult: [["Chronic hepatitis B", "25 mg once daily with food [FDA]."], ["Before starting", "Test for HIV (do not use alone in HIV); check creatinine, CrCl, urine glucose and protein (+ phosphate in CKD) [FDA]."], ["Haemodialysis", "On dialysis days give after dialysis [FDA]."]],
  paed: { tiers: ["6 years and over, ≥ 25 kg: 25 mg once daily [FDA]."], transition: "Same dose.", calcNote: "Fixed daily dose." },
  adj: { renal: "No adjustment for CrCl ≥ 15; CrCl < 15 not recommended unless on chronic haemodialysis (then dose after dialysis) [FDA].", hepatic: "Not recommended in decompensated (Child-Pugh B or C) disease [FDA].", other: "Rifampicin, rifabutin, rifapentine, St John's wort, phenytoin, phenobarbital, oxcarbazepine: not recommended; with carbamazepine give 2 tablets daily [FDA]." },
  tox: { human: "No specific overdose syndrome [FDA].", animal: LD, manage: "Supportive; haemodialysis removes tenofovir (about 54%) [FDA]." },
  contra: ["None listed [FDA]."],
  ae: { common: ["Headache (≥ 10%) [FDA]."], serious: ["Severe hepatitis flare on stopping (boxed) [FDA]", "New or worse kidney impairment, Fanconi syndrome [FDA]", "Lactic acidosis with hepatomegaly and steatosis [FDA]", "HIV resistance if HIV untreated [FDA]"] },
  monitor: ["Kidney function, urine glucose/protein; liver tests for months after stopping [FDA]."],
  local: notBT("Tenofovir disoproxil 300 mg is the NEML HBV drug [BT-NEML]."),
  calc: [
    { drug: "tenofovir-alafenamide", indication_id: "hbv", label: "Chronic hepatitis B — 25 mg once daily with food (≥ 6 y, ≥ 25 kg)", route: "PO", population: pop(72, null, 25, null),
      basis: "fixed", dose: { value: 25, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 25, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 25, unit: "mg", whole: true }], rounding: "1 tablet",
      renal: [{ crcl_min: 0, crcl_max: 14.999, action: "avoid", factor: null, note: "CrCl under 15: not recommended unless on chronic haemodialysis — then 25 mg daily, after dialysis on dialysis days" }],
      flags: ["Test for HIV first", "With carbamazepine: 50 mg daily", "Never stop abruptly — hepatitis flare"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VEMLIDY (tenofovir alafenamide) tablets — Gilead (NDA208464), label effective 2026-11-20", CU_DM("72e6b33c-0351-4070-9172-eeaa186c01d2")], NEML_SRC],
  dose: { tagline: "Hepatitis B — 25 mg once daily with food; kinder to kidneys and bone than TDF.",
    boxedTitle: "Posttreatment severe acute exacerbation of hepatitis B",
    boxed: "Discontinuation of anti-hepatitis B therapy, including VEMLIDY, may result in severe acute exacerbations of hepatitis B. Hepatic function should be monitored closely with both clinical and laboratory follow-up for at least several months in patients who discontinue anti-hepatitis B therapy, including VEMLIDY. If appropriate, resumption of anti-hepatitis B therapy may be warranted. [FDA].",
    adult: [{ ind: "Chronic hepatitis B", text: "25 mg once daily.", calc: ["hbv"] }],
    child: [{ ind: "≥ 6 y and ≥ 25 kg", text: "25 mg once daily.", calc: ["hbv"] }] }
});

FDB_M("teriflunomide", {
  inn: "Teriflunomide", atc: "L04AA31", cls: "Pyrimidine-synthesis inhibitor (MS immunomodulator)",
  linked: ["leflunomide", "colestyramine"],
  forms: ["Tablets 7 mg, 14 mg (Aubagio) [FDA]."],
  moa: "Inhibits dihydro-orotate dehydrogenase, slowing proliferation of activated lymphocytes; active metabolite of leflunomide [UNVERIFIED-KNOWLEDGE].",
  pk: ["Very slow elimination: about 8 months (up to 2 years) to fall below 0.02 mg/L without accelerated elimination [FDA]."],
  ind: { adult: ["Relapsing forms of multiple sclerosis (CIS, relapsing-remitting, active secondary progressive) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Relapsing MS", "7 mg or 14 mg once daily, with or without food [FDA]."], ["Before starting", "Liver tests and CBC within 6 months; latent TB screen; exclude pregnancy; blood pressure [FDA]."], ["Accelerated elimination", "Colestyramine 8 g every 8 h (or 4 g if poorly tolerated) or activated charcoal 50 g every 12 h, for 11 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed daily dose." },
  adj: { hepatic: "Contraindicated in severe hepatic impairment [FDA].", pregnancy: "Contraindicated; reliable contraception; if pregnant, stop and do accelerated elimination [FDA].", other: "No live vaccines (long half-life after stopping) [FDA]." },
  tox: { human: "No human overdose experience; 70 mg/day for 14 days tolerated [FDA].", animal: LD, manage: "Colestyramine or activated charcoal to speed elimination [FDA]." },
  contra: ["Severe hepatic impairment [FDA].", "Pregnancy; women of reproductive potential without effective contraception [FDA].", "Current leflunomide [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Headache, diarrhoea, nausea, hair thinning, ALT rise [FDA]."], serious: ["Severe liver injury including liver failure (boxed) [FDA]", "Embryofetal toxicity (boxed) [FDA]", "Low white cells, serious infections, TB reactivation [FDA]", "SJS/TEN, DRESS, anaphylaxis — stop and eliminate [FDA]", "Peripheral neuropathy; raised blood pressure; interstitial lung disease [FDA]"] },
  monitor: ["ALT at least monthly for 6 months; CBC if infection; blood pressure [FDA]."],
  local: notBT("MS specialist referral [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "teriflunomide", indication_id: "ms", label: "Relapsing MS — 14 mg once daily (or 7 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 14, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 14, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 14, unit: "mg", whole: true }], rounding: "1 tablet", flags: ["7 mg also licensed", "ALT monthly for 6 months", "Exclude pregnancy"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AUBAGIO (teriflunomide) tablets — Genzyme (NDA202992), label effective 2026-02-20", CU_DM("4650d12c-b9c8-4525-b07f-a2d773eca155")], NEML_SRC],
  dose: { tagline: "Oral MS disease-modifier — 7 or 14 mg daily; liver and pregnancy risks; washes out over months.",
    boxedTitle: "Hepatotoxicity and embryofetal toxicity",
    boxed: "Hepatotoxicity: Clinically significant and potentially life-threatening liver injury, including acute liver failure requiring transplant, has been reported in patients treated with AUBAGIO in the postmarketing setting. Concomitant use of AUBAGIO with other hepatotoxic drugs may increase the risk of severe liver injury. Obtain transaminase and bilirubin levels within 6 months before initiation of AUBAGIO therapy. Monitor ALT levels at least monthly for six months after starting AUBAGIO. If drug induced liver injury is suspected, discontinue AUBAGIO and start an accelerated elimination procedure with cholestyramine or charcoal. AUBAGIO is contraindicated in patients with severe hepatic impairment. Patients with pre-existing liver disease may be at increased risk of developing elevated serum transaminases when taking AUBAGIO. Embryofetal Toxicity: AUBAGIO is contraindicated for use in pregnant women and in females of reproductive potential who are not using effective contraception because of the potential for fetal harm. Teratogenicity and embryolethality occurred in animals at plasma teriflunomide exposures lower than that in humans. Exclude pregnancy before the start of treatment with AUBAGIO in females of reproductive potential. Advise females of reproductive potential to use effective contraception during AUBAGIO treatment and during an accelerated drug elimination procedure after AUBAGIO treatment. Stop AUBAGIO and use an accelerated drug elimination procedure if the patient becomes pregnant. [FDA].",
    adult: [{ ind: "Relapsing MS", text: "7 or 14 mg once daily.", calc: ["ms"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulindac", {
  inn: "Sulindac", atc: "M01AB02", cls: "NSAID (indene acetic acid; prodrug)",
  linked: ["indometacin", "naproxen", "ibuprofen", "colchicine"],
  forms: ["Tablets 200 mg, scored [FDA].", "150 mg tablets also marketed [UNVERIFIED-KNOWLEDGE]."],
  moa: "Prodrug; activity lies in the sulfide metabolite [FDA], which inhibits COX-1 and COX-2 prostaglandin synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life 7.8 h (sulindac) and 16.4 h (active sulfide) [FDA]."],
  ind: { adult: ["Osteoarthritis, rheumatoid arthritis, ankylosing spondylitis [FDA].", "Acute painful shoulder; acute gouty arthritis [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["OA, RA, ankylosing spondylitis", "150 mg twice daily with food; adjust to response; max 400 mg/day [FDA]."], ["Acute painful shoulder", "200 mg twice daily for 7–14 days, then reduce [FDA]."], ["Acute gout", "200 mg twice daily, usually 7 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed twice-daily dose." },
  adj: { renal: "Advanced kidney disease: not recommended (if essential, monitor closely) [FDA].", pregnancy: "Avoid from about 30 weeks (ductus closure); from about 20 weeks may cause oligohydramnios [FDA].", other: "Lowest effective dose for the shortest time [FDA]." },
  tox: { human: "Stupor, coma, reduced urine output, hypotension; rare deaths [FDA].", animal: LD, manage: "Empty stomach / activated charcoal; supportive; urine alkalinisation increased excretion in animals [FDA]." },
  contra: ["Asthma, urticaria or allergic reaction after aspirin or other NSAIDs [FDA].", "CABG surgery setting [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Dyspepsia, GI pain, nausea, diarrhoea, constipation, headache, dizziness, rash [UNVERIFIED-KNOWLEDGE]."], serious: ["MI and stroke (boxed) [FDA]", "GI bleeding, ulceration, perforation (boxed) [FDA]", "Pancreatitis — stop and never restart [FDA]", "Kidney injury; hypersensitivity syndromes [FDA]"] },
  monitor: ["Blood pressure, kidney function, GI symptoms, blood count [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ibuprofen and diclofenac are the NEML NSAIDs [BT-NEML]."),
  calc: [
    { drug: "sulindac", indication_id: "arth", label: "Arthritis — 150 mg twice daily with food (max 400 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "¾ of a 200 mg scored tablet, or a 150 mg tablet",
      renal_note: "Advanced kidney disease: not recommended; if unavoidable, monitor kidney function closely.", flags: ["With food", "Lowest dose, shortest time"], sources: ["FDA"] },
    { drug: "sulindac", indication_id: "acute", label: "Acute gout or painful shoulder — 200 mg twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 200, max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "1 tablet",
      renal_note: "Advanced kidney disease: not recommended; if unavoidable, monitor kidney function closely.", flags: ["Gout: about 7 days", "Shoulder: 7–14 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Sulindac tablets (ANDA072051), label effective 2026-11-02", CU_DM("1fffe88d-50c8-45cf-ac7c-a62b665c89a8")], NEML_SRC],
  dose: { tagline: "NSAID — 150 mg twice daily for arthritis, 200 mg twice daily for acute gout or shoulder; max 400 mg/day.",
    boxedTitle: "Cardiovascular thrombotic events and gastrointestinal risk",
    boxed: "Cardiovascular Thrombotic Events: Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal. This risk may occur early in treatment and may increase with duration of use. Sulindac tablets are contraindicated in the setting of coronary artery bypass graft (CABG) surgery. Gastrointestinal Risk: NSAIDs cause an increased risk of serious gastrointestinal adverse events including bleeding, ulceration, and perforation of the stomach or intestines, which can be fatal. These events can occur at any time during use and without warning symptoms. Elderly patients are at greater risk for serious gastrointestinal events. [FDA].",
    adult: [{ ind: "Arthritis", text: "150 mg BD.", calc: ["arth"] }, { ind: "Acute gout / shoulder", text: "200 mg BD.", calc: ["acute"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("probenecid", {
  inn: "Probenecid", atc: "M04AB01", cls: "Uricosuric; renal tubular secretion blocker",
  linked: ["allopurinol", "febuxostat", "colchicine", "benzylpenicillin", "amoxicillin"],
  forms: ["Tablets 500 mg [FDA]."],
  moa: "Blocks renal tubular reabsorption of urate (uricosuric) and tubular secretion of penicillins (raising their levels) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Prolongs the half-life of many co-administered drugs [FDA]."],
  ind: { adult: ["Hyperuricaemia of gout [FDA].", "Adjunct to raise and prolong penicillin levels [FDA]."], paed: ["Penicillin adjunct from 2 years [FDA]."] },
  adult: [["Gout (after the attack settles)", "250 mg twice daily for 1 week, then 500 mg twice daily; increase by 500 mg every 4 weeks if needed, usually ≤ 2 g/day [FDA]."], ["Penicillin adjunct", "2 g/day in divided doses (less in older people with kidney impairment) [FDA]."], ["Urine", "Plenty of fluids; keep urine alkaline (sodium bicarbonate 3–7.5 g/day or potassium citrate 7.5 g/day) until urate normal [FDA]."]],
  paed: { tiers: ["Under 2 years: contraindicated [FDA].", "2–14 years (penicillin adjunct): 25 mg/kg first dose, then 40 mg/kg/day in 4 doses [FDA].", "Over 50 kg: adult dose [FDA]."], transition: "Adult dose from 15 years or above 50 kg.", calcNote: "Weight-based in children." },
  adj: { renal: "May not work when GFR ≤ 30 mL/min [FDA].", other: "Raises methotrexate levels — reduce methotrexate and monitor [FDA]." },
  tox: { human: "Gastric intolerance may signal excess dose [FDA].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Children under 2 years [FDA].", "Do not start during an acute gout attack [FDA].", "Not recommended with blood dyscrasias or uric acid kidney stones [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Headache, dizziness, nausea, vomiting, anorexia, sore gums, urinary frequency [FDA]."], serious: ["Gout flare when starting [FDA]", "Uric acid stones, renal colic, nephrotic syndrome [FDA]", "Hepatic necrosis; aplastic anaemia, haemolytic anaemia (G6PD) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Serum urate; kidney function; urine pH [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Allopurinol is the NEML urate-lowering drug [BT-NEML]."),
  calc: [
    { drug: "probenecid", indication_id: "gout", label: "Gout — 250 mg twice daily for 1 week, then 500 mg twice daily", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Half tablet",
      renal_note: "GFR 30 mL/min or less: probenecid may not be effective.", flags: ["Start after the attack settles", "Week 2 on: 500 mg BD", "Fluids + alkaline urine"], sources: ["FDA"] },
    { drug: "probenecid", indication_id: "pen", label: "Penicillin adjunct — 500 mg four times daily (2 g/day)", route: "PO", population: pop(180, null, null, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 2000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "1 tablet",
      renal_note: "Older people with kidney impairment: reduce the dose.", flags: [], sources: ["FDA"] },
    { drug: "probenecid", indication_id: "child", label: "Child 2–14 years (≤ 50 kg) — 10 mg/kg four times daily (40 mg/kg/day)", route: "PO", population: pop(24, 180, null, 50),
      basis: "mg_per_kg", dose: { value: 40, unit: "mg", per: "day" }, interval_h: 6, divided_doses: 4, caps: { max_daily: 2000, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 500, unit: "mg" }], rounding: "Nearest half tablet", flags: ["First dose 25 mg/kg", "Over 50 kg: adult dose"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Probenecid tablets 500 mg (ANDA217020), label effective 2026-11-06", CU_DM("65b4888c-d49a-433f-9bfd-17880ae40069")], NEML_SRC],
  dose: { tagline: "Uricosuric for gout and penicillin booster — 250 mg BD → 500 mg BD (gout); 2 g/day with penicillin.",
    adult: [{ ind: "Gout", text: "250 mg BD × 1 wk → 500 mg BD.", calc: ["gout"] }, { ind: "Penicillin adjunct", text: "500 mg QDS.", calc: ["pen"] }],
    child: [{ ind: "2–14 years", text: "25 mg/kg, then 40 mg/kg/day in 4 doses.", calc: ["child"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-09 */
(function(){ const B = {"teriflunomide":{"IN":[["Teru","Msn Laboratories","Teru Ms 14Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/teru-ms-14mg-tab-10-s-212408"]},"sulindac":{"IN":[],"BD":[["Clinorel","Opsonin Pharma Ltd","100 mg"],["Lindac","Popular Pharmaceuticals PLC","100 mg"],["Sulidac","Eskayef Pharmaceuticals Ltd","100 mg"]],"src":["https://medex.com.bd/brands/11615/clinorel-100-mg-tablet","https://medex.com.bd/brands/11617/lindac-100-mg-tablet","https://medex.com.bd/brands/11619/sulidac-100-mg-tablet"]},"probenecid":{"IN":[["Bencid","Geno Pharmaceuticals Ltd","Bencid 500Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/bencid-500mg-tablet-37067"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
