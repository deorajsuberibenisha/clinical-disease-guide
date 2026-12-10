/* Clinical Disease Guide — Drug monograph database, batch FX-43 (10 Dec 2026): retigabine, benzyl-alcohol, lactitol, rifamycin, tiludronic-acid.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-43 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("retigabine", {
  inn: "Retigabine (ezogabine)", atc: "N03AX21", cls: "Potassium-channel (KCNQ) opener antiepileptic",
  linked: ["lacosamide", "lamotrigine", "carbamazepine"],
  forms: ["Tablets 50, 200, 300, 400 mg (US schedule V) [FDA].", DISC],
  moa: "Opens neuronal KCNQ (Kv7.2–7.5) potassium channels, stabilising resting potential [FDA].",
  pk: ["Three times daily, with or without food [FDA]."],
  ind: { adult: ["Adjunct for partial-onset seizures ≥ 18 y after several failed alternatives, where benefit outweighs retinal risk [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Partial seizures", "100 mg three times daily for 1 week; increase by ≤ 50 mg TDS weekly; maintenance 200–400 mg TDS (max 1,200 mg/day) [FDA]."], ["≥ 65 y; Child-Pugh > 7", "Start 50 mg TDS; max 250 mg TDS [FDA]."], ["CrCl < 50 or haemodialysis", "Start 50 mg TDS; max 200 mg TDS; supplement after dialysis [FDA]."], ["Stopping", "Taper over ≥ 3 weeks [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Start 100 mg TDS." },
  adj: { renal: "CrCl < 50: start 50 mg TDS, max 600 mg/day [FDA].", hepatic: "Child-Pugh 7–9: max 750 mg/day; > 9: max 600 mg/day [FDA]." },
  tox: { human: "Agitation, aggression, arrhythmia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Dizziness, somnolence, fatigue, confusion, vertigo, tremor, incoordination, diplopia, blurred vision, gait disturbance, dysarthria [FDA]."], serious: ["Retinal pigment abnormalities and vision loss (boxed) [FDA]", "Urinary retention [FDA]", "Blue-grey skin discoloration [FDA]", "Psychosis, hallucinations [FDA]", "QT prolongation [FDA]", "Suicidal ideation [FDA]", "Withdrawal seizures [FDA]"] },
  monitor: ["Eye exam (acuity, fundus photos, OCT) at baseline and every 6 months [FDA]; bladder symptoms; skin; ECG with QT drugs [FDA]."],
  local: notBT(),
  calc: [
    { drug: "retigabine", indication_id: "start", label: "Partial seizures — start 100 mg three times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 50, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 49.999, action: "reduce_dose", set_value: 50, note: "CrCl < 50: start 50 mg TDS, max 200 mg TDS" }],
      flags: ["≥ 65 y or Child-Pugh > 7: start 50 mg TDS", "Titrate ≤ 50 mg TDS weekly", "Eye checks every 6 months"], sources: ["FDA"] }
  ],
  sources: [["FDA", "POTIGA (ezogabine) tablets — NDA022345, label revised 2016-05 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/022345s011lbl.pdf"], NEML_SRC],
  dose: { tagline: "Last-line add-on for focal seizures (discontinued) — start 100 mg TDS, up to 400 mg TDS; retinal and skin toxicity.",
    boxedTitle: "WARNING: RETINAL ABNORMALITIES AND POTENTIAL VISION LOSS",
    boxed: "POTIGA can cause retinal abnormalities with funduscopic features similar to those seen in retinal pigment dystrophies, which are known to result in damage to the photoreceptors and vision loss. In addition, macular abnormalities characterized as vitelliform lesions have been observed. These lesions have been identified most consistently with optical coherence tomography imaging. Some patients with retinal abnormalities have been found to have abnormal visual acuity. It is not possible to determine whether POTIGA caused this decreased visual acuity, as baseline assessments are not available for these patients. Approximately one third of the patients who had eye examinations performed after approximately 4 years of treatment were found to have retinal pigmentary abnormalities. An earlier onset cannot be ruled out, and it is possible that retinal abnormalities were present earlier in the course of exposure to POTIGA. The rate of progression of retinal abnormalities and their reversibility are unknown. Reversibility of retinal pigmentary abnormalities and partial resolution of vitelliform lesions has been reported after discontinuation of ezogabine in some patients. POTIGA should only be used in patients who have responded inadequately to several alternative treatments and for whom the benefits outweigh the potential risk of vision loss. Patients who fail to show substantial clinical benefit after adequate titration should be discontinued from POTIGA. All patients taking POTIGA should have baseline and periodic (every 6 months) systematic visual monitoring by an ophthalmic professional. Testing should include visual acuity, dilated fundus photography, and optical coherence tomography. Additional testing may include fluorescein angiograms, perimetry, and electroretinograms. If retinal pigmentary abnormalities or vision changes are detected, POTIGA should be discontinued unless no other suitable treatment options are available and the benefits of treatment outweigh the potential risk of vision loss.",
    adult: [{ ind: "Focal seizures", text: "100 mg TDS → 200–400 mg TDS.", calc: ["start"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("benzyl-alcohol", {
  inn: "Benzyl alcohol (lotion 5%)", atc: "P03AX06", cls: "Suffocating pediculicide",
  linked: ["permethrin", "malathion", "abametapir", "ivermectin"],
  forms: ["Lotion 5% [FDA]."],
  moa: "Stuns louse breathing spiracles so lice asphyxiate; not ovicidal [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Head lice [FDA]."], paed: ["Head lice from 6 months [FDA]."] },
  adult: [["Head lice", "Saturate dry scalp and hair; rinse after 10 min; repeat after 7 days. Amount by hair length: short 4–8 oz, long up to 48 oz [FDA]."]],
  paed: { tiers: ["≥ 6 months, adult supervision; not in neonates (gasping syndrome) [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Neonatal gasping syndrome (systemic) [FDA].", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Eye irritation, application-site irritation, numbness [FDA]."], serious: ["Neonatal toxicity [FDA]", "Contact dermatitis [FDA]"] },
  monitor: ["Nit combing; re-treat day 7 [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ULESFIA (benzyl alcohol) lotion 5% — NDA022129, label revised 2020-04 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/022129s008lbl.pdf"], NEML_SRC],
  dose: { tagline: "Non-neurotoxic head-lice lotion from 6 months — saturate dry hair 10 min, rinse, repeat in 7 days.",
    adult: [{ ind: "Head lice", text: "10 min; repeat day 7." }],
    child: [{ ind: "≥ 6 months", text: "10 min; repeat day 7." }] }
});

FDB_M("lactitol", {
  inn: "Lactitol", atc: "A06AD12", cls: "Osmotic laxative (disaccharide sugar alcohol)",
  linked: ["lactulose", "macrogol", "senna"],
  forms: ["Powder for oral solution: 10 g packets; 280 g and 560 g bottles (10 g measuring cap) [FDA]."],
  moa: "Poorly absorbed; draws water into the colon [FDA].",
  pk: ["Other oral drugs 2 h before or after [FDA]."],
  ind: { adult: ["Chronic idiopathic constipation [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["CIC", "20 g once daily with a meal, dissolved in 120–240 mL fluid; 10 g daily if stools loose [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "20 g daily." },
  adj: {},
  tox: { human: "Diarrhoea, dehydration [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Fluids [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Mechanical GI obstruction [FDA].", "Galactosaemia [FDA]."],
  ae: { common: ["URTI, flatulence, diarrhoea, raised CK, bloating, raised BP [FDA]."], serious: ["Electrolyte imbalance in elderly with diarrhoea [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Stool frequency [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "lactitol", indication_id: "cic", label: "Constipation — 20 g once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "g", per: "dose" }, interval_h: 24, caps: { max_daily: 20, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 10, unit: "g/pouch" }], rounding: "Whole packets", flags: ["10 g if loose stools", "Separate other drugs by 2 h"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PIZENSY (lactitol) for oral solution — NDA211281, label revised 2021-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/211281s001lbl.pdf"], NEML_SRC],
  dose: { tagline: "Osmotic laxative for chronic constipation — 20 g once daily with a meal (10 g if loose).",
    adult: [{ ind: "CIC", text: "20 g daily.", calc: ["cic"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("rifamycin", {
  inn: "Rifamycin (colonic delayed-release)", atc: "A07AA13", cls: "Minimally absorbed rifamycin antibacterial",
  linked: ["rifaximin", "azithromycin", "ciprofloxacin"],
  forms: ["Delayed-release tablets 194 mg [FDA]."],
  moa: "Inhibits bacterial DNA-dependent RNA polymerase; released in the distal ileum/colon [FDA].",
  pk: ["Swallow whole; with a glass of liquid; no alcohol [FDA]."],
  ind: { adult: ["Travellers' diarrhoea from non-invasive E. coli [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Travellers' diarrhoea", "388 mg (2 tablets) twice daily for 3 days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "388 mg BD × 3 days." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity to rifamycin or other rifamycins (e.g. rifaximin) [FDA]."],
  ae: { common: ["Headache, constipation [FDA]."], serious: ["Not for fever or bloody diarrhoea — stop if worse or > 48 h [FDA]", "C. difficile [FDA]"] },
  monitor: ["Symptom response by 48 h [FDA]."],
  local: notBT(),
  calc: [
    { drug: "rifamycin", indication_id: "td", label: "Travellers' diarrhoea — 388 mg twice daily × 3 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 388, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 776, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "DR tablet", strength: 194, unit: "mg", whole: true }], rounding: "2 tablets", flags: ["Not with fever/bloody stool", "3 days only"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AEMCOLO (rifamycin) delayed-release tablets — NDA210910, label 2018-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/210910s000lbl.pdf"], NEML_SRC],
  dose: { tagline: "Gut-only antibiotic for non-invasive travellers' diarrhoea — 388 mg (2 tablets) BD for 3 days.",
    adult: [{ ind: "Travellers' diarrhoea", text: "388 mg BD × 3 d.", calc: ["td"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tiludronic-acid", {
  inn: "Tiludronic acid", atc: "M05BA05", cls: "Bisphosphonate",
  linked: ["alendronic-acid", "risedronic-acid", "etidronic-acid", "zoledronic-acid"],
  forms: ["Tablets 240 mg tiludronate disodium = 200 mg tiludronic acid [FDA].", DISC],
  moa: "Inhibits osteoclast bone resorption [UNVERIFIED-KNOWLEDGE].",
  pk: ["Plain water only; 2 h from food, calcium, antacids, indometacin; upright 30 min [FDA].", "t½ ~150 h in Paget's [FDA]."],
  ind: { adult: ["Paget's disease with ALP ≥ 2 × ULN, symptoms, or risk of complications [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Paget's", "400 mg once daily for 3 months with 6–8 oz water; wait 3 months to assess [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "400 mg daily." },
  adj: { renal: "Not recommended if CrCl < 30 [FDA]." },
  tox: { human: "Hypocalcaemia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Calcium [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Unable to sit or stand upright 30 min [FDA]."],
  ae: { common: ["Nausea (9.3%), diarrhoea (9.3%), dyspepsia (5.3%) [FDA]."], serious: ["Upper GI irritation [FDA]", "Osteonecrosis of jaw (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Serum ALP; calcium and vitamin D [FDA]."],
  local: notBT(),
  calc: [
    { drug: "tiludronic-acid", indication_id: "paget", label: "Paget's — 400 mg once daily × 3 months", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Not recommended when CrCl < 30" }],
      flags: ["Plain water, upright 30 min", "2 h from food/calcium"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SKELID (tiludronate disodium) tablets — NDA020707, label 2010 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2010/020707s006lbl.pdf"], NEML_SRC],
  dose: { tagline: "Oral bisphosphonate for Paget's disease (discontinued) — 400 mg daily for 3 months.",
    adult: [{ ind: "Paget's", text: "400 mg daily × 3 mo.", calc: ["paget"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"lactitol":{"IN":[["Lactihep","Sun Pharma","Lactihep Lemon Flavour Bottle Of 450Ml Syrup"],["Lactifiber","Sun Pharma","Lactifiber Bottle Of 180Ml Syrup"],["Gutclear","Zuventus Health Care Ltd","Gutclear Bottle Of 200Ml Syrup"]],"BD":[["Maxilax","Opsonin Pharma Ltd","10 gm/sachet"],["Sinalax","The IBN SINA Pharmaceutical PLC","10 gm/sachet"],["Lacticon","Advanced Chemical Industries PLC","10 gm/sachet"]],"src":["https://pharmeasy.in/online-medicine-order/lactihep-lemon-flavour-bottle-of-450ml-syrup-4303246","https://pharmeasy.in/online-medicine-order/lactifiber-bottle-of-180ml-syrup-3068712","https://pharmeasy.in/online-medicine-order/gutclear-syp-200ml-30111","https://medex.com.bd/brands/2371/maxilax-10-gm-oral-powder","https://medex.com.bd/brands/2372/sinalax-10-gm-oral-powder","https://medex.com.bd/brands/21347/lacticon-10-gm-oral-powder"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
