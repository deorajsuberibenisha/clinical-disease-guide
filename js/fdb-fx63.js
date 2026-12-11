/* Clinical Disease Guide — Drug monograph database, batch FX-63 (11 Dec 2026): atosiban, lipegfilgrastim, lutropin-alfa, idebenone, agalsidase-alfa.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-63 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("atosiban", {
  inn: "Atosiban", atc: "G02CX01", cls: "Oxytocin-receptor antagonist (tocolytic)",
  linked: ["nifedipine", "magnesium-sulfate", "betamethasone"],
  forms: ["Solution for injection 6.75 mg/0.9 mL (bolus) and concentrate 37.5 mg/5 mL for infusion (Tractocile and generics) [UK-SmPC]."],
  moa: "Competitive antagonist of oxytocin receptors in the uterus, reducing contraction frequency [UNVERIFIED-KNOWLEDGE].",
  pk: ["Little renal excretion; no data in renal or hepatic impairment [UK-SmPC]."],
  ind: { adult: ["Delay imminent preterm birth in adult women with regular contractions (≥ 30 s, ≥ 4 per 30 min), cervix 1–3 cm (0–3 in nulliparas) and ≥ 50% effaced, 24–33 completed weeks, normal fetal heart rate [UK-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["Preterm labour", "IV in 3 stages: bolus 6.75 mg over 1 min, then 300 micrograms/min for 3 h, then 100 micrograms/min up to 45 h; total course ≤ 48 h and preferably ≤ 330.75 mg [UK-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Bolus calculator; infusion stages in text." },
  adj: { renal: "No dose change expected; no data [UK-SmPC].", hepatic: "No data — caution [UK-SmPC]." },
  tox: { human: "Few overdose cases; no specific signs [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Gestation < 24 or > 33 completed weeks [UK-SmPC].", "PROM > 30 weeks; abnormal fetal heart rate; IUFD; suspected intrauterine infection [UK-SmPC].", "Antepartum haemorrhage needing delivery; placenta praevia; abruption [UK-SmPC].", "Eclampsia or severe pre-eclampsia needing delivery; any condition where continuing pregnancy is hazardous [UK-SmPC].", "Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Nausea; also headache, dizziness, tachycardia, hypotension, vomiting, hot flush, injection-site reaction [UK-SmPC]."], serious: ["Uterine atony and postpartum haemorrhage (post-marketing) [UK-SmPC]", "Dyspnoea, pulmonary oedema, especially with multiple pregnancy or other tocolytics [UK-SmPC]"] },
  monitor: ["Contractions and fetal heart rate; blood loss after delivery [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Nifedipine is the usual tocolytic; give antenatal corticosteroids."),
  calc: [
    { drug: "atosiban", indication_id: "bolus", label: "Step 1 — 6.75 mg IV bolus over 1 minute", route: "IV", population: pop(216, null, null, null),
      basis: "fixed", dose: { value: 6.75, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 6.75, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial (bolus)", strength: 7.5, unit: "mg/mL" }], rounding: "0.9 mL",
      flags: ["Then 300 micrograms/min × 3 h (24 mL/h of 0.75 mg/mL)", "Then 100 micrograms/min (8 mL/h) up to 45 h", "Max 48 h, ≤ 330.75 mg per course"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Atosiban 37.5 mg/5 mL concentrate for solution for infusion", 3262, "1 Jan 2021"), NEML_SRC],
  dose: { tagline: "Tocolytic for preterm labour at 24–33 weeks — 6.75 mg IV bolus, then 300 then 100 micrograms/min for up to 48 h.",
    adult: [{ ind: "Preterm labour", text: "6.75 mg bolus → 300 mcg/min 3 h → 100 mcg/min ≤ 45 h.", calc: ["bolus"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("lipegfilgrastim", {
  inn: "Lipegfilgrastim", atc: "L03AA14", cls: "Long-acting glyco-pegylated G-CSF",
  linked: ["filgrastim", "pegfilgrastim", "efbemalenograstim-alfa"],
  forms: ["Pre-filled syringe 6 mg/0.6 mL (Lonquex) [UK-SmPC]."],
  moa: "Stimulates neutrophil production; pegylation prolongs action [UNVERIFIED-KNOWLEDGE].",
  pk: ["Exposure falls with body weight; efficacy may be lower > 95 kg [UK-SmPC]."],
  ind: { adult: ["Reduce duration of neutropenia and febrile neutropenia after cytotoxic chemotherapy (not CML or MDS) [UK-SmPC]."], paed: ["Not established ≤ 17 y [UK-SmPC]."] },
  adult: [["Chemotherapy cycle", "6 mg SC once per cycle about 24 h after chemotherapy [UK-SmPC]."]],
  paed: { tiers: ["Not established [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed 6 mg." },
  adj: { other: "No dose change in elderly [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Musculoskeletal pain, nausea [UK-SmPC]."], serious: ["Capillary leak syndrome [UK-SmPC]", "Splenic rupture, ARDS (G-CSF class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Full blood count [UNVERIFIED-KNOWLEDGE].", "Signs of capillary leak (oedema, hypotension, low albumin) [UK-SmPC]."],
  local: notBT("Filgrastim where available in oncology units."),
  calc: [
    { drug: "lipegfilgrastim", indication_id: "cycle", label: "6 mg SC once per chemotherapy cycle (~24 h after)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 6, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 6, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pre-filled syringe", strength: 6, unit: "mg", whole: true }], rounding: "One syringe", flags: ["Not within 24 h before or after chemotherapy"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Lonquex (lipegfilgrastim) 6 mg solution for injection", 5422, "20 Jun 2024"), NEML_SRC],
  dose: { tagline: "Once-per-cycle G-CSF to prevent chemotherapy neutropenia — 6 mg SC about 24 h after chemotherapy.",
    adult: [{ ind: "Chemotherapy neutropenia", text: "6 mg SC per cycle.", calc: ["cycle"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("lutropin-alfa", {
  inn: "Lutropin alfa", atc: "G03GA07", cls: "Recombinant human LH",
  linked: ["follitropin-alfa", "choriogonadotropin-alfa"],
  forms: ["Powder for injection 75 IU per vial with solvent, for SC use (Luveris) [UK-SmPC]."],
  moa: "Supplies LH activity needed for follicular oestrogen production and maturation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Daily SC injection; first dose under medical supervision [UK-SmPC]."],
  ind: { adult: ["With FSH, stimulation of follicular development in adult women with severe LH and FSH deficiency [UK-SmPC]."], paed: ["Not applicable [NEP]."] },
  adult: [["LH/FSH deficiency", "75 IU SC daily with follitropin alfa 75–150 IU; adjust FSH by ultrasound and oestrogen response; then hCG for final maturation [UK-SmPC]."]],
  paed: { tiers: ["Not applicable [NEP]."], transition: "—", calcNote: "Fixed 75 IU daily." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Withhold hCG if overstimulated [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Hypothalamic or pituitary tumours [UK-SmPC].", "Unexplained ovarian enlargement/cyst (not PCOS) or gynaecological bleeding [UK-SmPC].", "Ovarian, uterine or breast cancer [UK-SmPC].", "Conditions incompatible with pregnancy (primary ovarian failure, sex-organ malformations, fibroids) [UK-SmPC]."],
  ae: { common: ["Injection-site reactions, headache, abdominal pain, nausea [UK-SmPC]."], serious: ["Ovarian hyperstimulation syndrome [UNVERIFIED-KNOWLEDGE]", "Thromboembolism [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Follicle size by ultrasound; oestradiol [UK-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [UK("Luveris (lutropin alfa) 75 IU powder and solvent for injection", 1573, "Mar 2024"), NEML_SRC],
  dose: { tagline: "Recombinant LH added to FSH for women with hypogonadotropic hypogonadism — 75 IU SC daily.",
    adult: [{ ind: "LH/FSH deficiency", text: "75 IU SC daily with FSH." }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("idebenone", {
  inn: "Idebenone", atc: "N06BX13", cls: "Short-chain benzoquinone (mitochondrial electron carrier)",
  linked: [],
  forms: ["Film-coated tablets 150 mg (Raxone) [UK-SmPC]."],
  moa: "Transfers electrons to complex III, bypassing complex I defects and restoring ATP in retinal ganglion cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with food [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Visual impairment in adolescents and adults with Leber's hereditary optic neuropathy (LHON) [UK-SmPC]."], paed: ["≥ 12 y; < 12 y not established [UK-SmPC]."] },
  adult: [["LHON", "300 mg three times daily (900 mg/day) [UK-SmPC]."]],
  paed: { tiers: ["≥ 12 y: as adults [UK-SmPC].", "< 12 y: not established [UK-SmPC]."], transition: "Adult dose from 12 y.", calcNote: "Fixed 300 mg TDS." },
  adj: { renal: "No specific dose; caution [UK-SmPC].", hepatic: "No specific dose; caution — events led to interruption [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Diarrhoea, nasopharyngitis, cough, back pain [UK-SmPC]."], serious: ["Liver enzyme rises (hepatitis reported) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Liver tests; reddish-brown urine is a harmless metabolite effect [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "idebenone", indication_id: "lhon", label: "LHON — 300 mg three times daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 900, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 150, unit: "mg", whole: true }], rounding: "Two 150 mg tablets per dose", flags: ["With food"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Raxone (idebenone) 150 mg film-coated tablets", 2269, "Mar 2024"), NEML_SRC],
  dose: { tagline: "Mitochondrial treatment for Leber's hereditary optic neuropathy — 300 mg three times daily (≥ 12 y).",
    adult: [{ ind: "LHON", text: "300 mg TDS.", calc: ["lhon"] }],
    child: [{ ind: "≥ 12 y", text: "300 mg TDS.", calc: ["lhon"] }] }
});

FDB_M("agalsidase-alfa", {
  inn: "Agalsidase alfa", atc: "A16AB03", cls: "Enzyme replacement (α-galactosidase A, human cell line)",
  linked: ["agalsidase-beta", "migalastat"],
  forms: ["Concentrate 1 mg/mL (3.5 mL vial) for IV infusion (Replagal) [UK-SmPC]."],
  moa: "Replaces α-galactosidase A, reducing Gb3 storage [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV over 40 minutes every other week [UK-SmPC]."],
  ind: { adult: ["Long-term enzyme replacement in confirmed Fabry disease [UK-SmPC]."], paed: ["7–18 y studied; 0–6 y not established [UK-SmPC]."] },
  adult: [["Fabry disease", "0.2 mg/kg IV over 40 min every other week [UK-SmPC]."]],
  paed: { tiers: ["7–18 y: 0.2 mg/kg every other week (no unexpected safety issues) [UK-SmPC].", "0–6 y: not established [UK-SmPC]."], transition: "Same mg/kg.", calcNote: "0.2 mg/kg calculator." },
  adj: { renal: "No adjustment; eGFR < 60 may limit renal response [UK-SmPC].", other: "> 65 y: no regimen recommended (not studied) [UK-SmPC]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Infusion-associated reactions (13.7% of adults): rigors, fever, flushing, headache, nausea [UK-SmPC]."], serious: ["Hypersensitivity [UK-SmPC]"] },
  monitor: ["Infusion reactions; antibodies [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "agalsidase-alfa", indication_id: "fabry", label: "Fabry — 0.2 mg/kg IV every other week", route: "IV", population: pop(84, null, null, null),
      basis: "mg_per_kg", dose: { value: 0.2, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Infuse over 40 min"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Replagal (agalsidase alfa) 1 mg/mL concentrate for infusion", 9186, "20 Jan 2026"), NEML_SRC],
  dose: { tagline: "Enzyme replacement for Fabry disease — 0.2 mg/kg IV every other week over 40 minutes.",
    adult: [{ ind: "Fabry disease", text: "0.2 mg/kg IV q2w.", calc: ["fabry"] }],
    child: [{ ind: "≥ 7 y", text: "0.2 mg/kg IV q2w.", calc: ["fabry"] }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"atosiban":{"IN":[["Tosiban","Zuventus Health Care Ltd","Tosiban 37.5 Mg Injection 5Ml"],["Xtan","Msn Laboratories","Xtan 6.75 Mg Injection 1 No's"]],"BD":[["Atosiban Sun","Sun Pharmaceutical (Bangladesh) Ltd","6.75 mg/0.9 ml"],["Tocoban","Incepta Pharmaceuticals Ltd","6.75 mg/0.9 ml"],["Toco","Beacon Pharmaceuticals PLC","6.75 mg/0.9 ml"]],"src":["https://pharmeasy.in/online-medicine-order/tosiban-37-5-mg-injection-5ml-213472","https://pharmeasy.in/online-medicine-order/xtan-6-75-mg-injection-1-no-s-4193057","https://medex.com.bd/brands/35421/atosiban-sun-675-mg-iv-infusion","https://medex.com.bd/brands/30203/tocoban-675-mg-iv-infusion"]},"idebenone":{"IN":[["Norwayz","Intas Pharmaceuticals Ltd","Norwayz 45Mg Strip Of 10 Tablets"],["Idebest","Linux Laboratories","Idebest 45 Strip Of 10 Tablets"],["Ideox","Orchid Chemicals \\u0026 Pharmaceuticals Ltd","Ideox 45Mg Strip Of 10 Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/norwayz-45mg-tablet-14013","https://pharmeasy.in/online-medicine-order/idebest-45-strip-of-10-tablets-170986","https://pharmeasy.in/online-medicine-order/ideox-45mg-tablet-74893"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
