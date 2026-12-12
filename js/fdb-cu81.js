/* Clinical Disease Guide — Drug monograph database, batch CU-81 (12 Dec 2026): zenocutuzumab, cosibelimab, penpulimab, difamilast, finafloxacin.
   Sources: current FDA labels (DailyMed set IDs) — drugs missing from the WHO/NLM index; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-81 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const EMA = (t, slug, rev) => ["EMA", t + " — EU SmPC (EPAR product information), " + rev + " (European Medicines Agency)", "https://www.ema.europa.eu/en/medicines/human/EPAR/" + slug];
const TB = ["WHO-TB", "WHO consolidated operational handbook on tuberculosis, Module 4: treatment and care — WHO, April 2025", "https://iris.who.int/handle/10665/381095"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", CU_DM(setid)];
const NEO = pop(0, 1, null, null);
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const IMAE = "Immune-mediated pneumonitis, colitis, hepatitis, endocrinopathies, dermatologic reactions, nephritis; transplant rejection [FDA]";
FDB_M("zenocutuzumab", {
  inn: "Zenocutuzumab", atc: "L01FX", cls: "Bispecific HER2 × HER3 antibody", risk: ONC,
  linked: ["afatinib"],
  forms: ["Injection 375 mg/18.75 mL (20 mg/mL) vial [FDA]."],
  moa: "Blocks NRG1-driven HER2/HER3 signalling [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV every 2 weeks [FDA]."],
  ind: { adult: ["Advanced/metastatic NSCLC or pancreatic adenocarcinoma with an NRG1 gene fusion, progressing after prior systemic therapy — accelerated approval [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["NRG1-fusion cancers", "750 mg IV over 4 hours every 2 weeks until progression or toxicity [FDA]."], ["Before each dose", "Premedicate for infusion reactions; check LVEF before starting [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 750 mg." },
  adj: { preg: "Can cause embryo-fetal harm — effective contraception [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Diarrhoea, musculoskeletal pain, fatigue (≥ 10%) [FDA] [UNVERIFIED-KNOWLEDGE]."], serious: ["Infusion reactions/anaphylaxis [FDA]", "ILD/pneumonitis; left ventricular dysfunction [FDA]"] },
  monitor: ["LVEF; respiratory symptoms; infusion reactions [FDA]."],
  local: notBT(),
  calc: [
    { drug: "zenocutuzumab", indication_id: "nrg1", label: "NRG1-fusion NSCLC / pancreatic cancer — 750 mg IV every 2 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 750, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: { max_single: 750, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 20, unit: "mg/mL" }], rounding: "2 vials (37.5 mL)", flags: ["Over 4 h with premedication"], sources: ["FDA"] }
  ],
  sources: [FDA("BIZENGRI (zenocutuzumab-zbco) injection — Partner Therapeutics", "203daea4-fc87-40a4-a92f-ba2351b16de1", "2026-05-19"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "HER2×HER3 bispecific for NRG1-fusion NSCLC/pancreatic cancer — 750 mg IV over 4 h every 2 weeks.",
    boxedTitle: "Embryo-fetal toxicity",
    boxed: "Embryo-Fetal Toxicity: Exposure to BIZENGRI during pregnancy can cause embryo-fetal harm. Advise patients of this risk and the need for effective contraception. [FDA]",
    adult: [{ ind: "NRG1-fusion NSCLC or pancreatic adenocarcinoma", text: "750 mg IV every 2 weeks.", calc: ["nrg1"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cosibelimab", {
  inn: "Cosibelimab", atc: "L01FF", cls: "PD-L1-blocking monoclonal antibody", risk: ONC,
  linked: ["cemiplimab", "pembrolizumab"],
  forms: ["Injection 300 mg/5 mL (60 mg/mL) vial [FDA]."],
  moa: "Blocks PD-L1, restoring anti-tumour T-cell activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV every 3 weeks [FDA]."],
  ind: { adult: ["Metastatic or locally advanced cutaneous squamous cell carcinoma not suitable for curative surgery or radiation [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Cutaneous SCC", "1,200 mg IV over 60 min every 3 weeks until progression or toxicity [FDA]."], ["Toxicity", "No dose reductions; withhold for grade 3 and stop for grade 4 immune-mediated reactions [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 1,200 mg." },
  adj: { preg: "Can cause fetal harm; no breastfeeding [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Fatigue, musculoskeletal pain, rash, diarrhoea, hypothyroidism, constipation, nausea, headache, pruritus, oedema (≥ 10%) [FDA]."], serious: [IMAE, "Infusion reactions; complications of allogeneic HSCT [FDA]"] },
  monitor: ["Liver enzymes, creatinine, thyroid function before and during treatment [FDA]."],
  local: notBT(),
  calc: [
    { drug: "cosibelimab", indication_id: "cscc", label: "Cutaneous SCC — 1,200 mg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 1200, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 1200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 60, unit: "mg/mL" }], rounding: "4 vials (20 mL)", flags: ["Over 60 min"], sources: ["FDA"] }
  ],
  sources: [FDA("UNLOXCYT (cosibelimab-ipdl) injection — Sun Pharma", "06bdadd5-d2db-406f-a3f8-de47f48a52e3", "2026-09-21"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "PD-L1 antibody for advanced cutaneous SCC — 1,200 mg IV every 3 weeks; immune-mediated toxicities.",
    adult: [{ ind: "Metastatic / locally advanced cutaneous SCC", text: "1,200 mg IV every 3 weeks.", calc: ["cscc"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("penpulimab", {
  inn: "Penpulimab (-kcqx)", atc: "L01FF", cls: "PD-1-blocking monoclonal antibody", risk: ONC,
  linked: ["toripalimab", "tislelizumab", "gemcitabine", "cisplatin"],
  forms: ["Injection 100 mg/10 mL (10 mg/mL) vial [FDA]."],
  moa: "Blocks PD-1 [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV every 2–3 weeks [FDA]."],
  ind: { adult: ["First-line recurrent/metastatic non-keratinising nasopharyngeal carcinoma with cisplatin or carboplatin + gemcitabine [FDA].", "Single agent after platinum and ≥ 1 other prior line [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["With chemotherapy", "200 mg IV over 60 min every 3 weeks (given first, then gemcitabine, then platinum), up to 24 months [FDA]."], ["Single agent", "200 mg IV over 60 min every 2 weeks, up to 24 months [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 200 mg." },
  adj: { other: "Withhold/stop for immune-mediated reactions per label [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["With chemotherapy: nausea, vomiting, hypothyroidism, constipation (≥ 20%) [FDA]."], serious: [IMAE, "Infusion reactions; complications of allogeneic HSCT [FDA]"] },
  monitor: ["Liver, renal and thyroid tests; immune-mediated symptoms [FDA] [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "penpulimab", indication_id: "combo", label: "NPC with chemotherapy — 200 mg IV every 3 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "2 vials (20 mL)", flags: ["Up to 24 months"], sources: ["FDA"] },
    { drug: "penpulimab", indication_id: "mono", label: "NPC single agent — 200 mg IV every 2 weeks", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: { max_single: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mg/mL" }], rounding: "2 vials (20 mL)", flags: ["Up to 24 months"], sources: ["FDA"] }
  ],
  sources: [FDA("Penpulimab-kcqx injection — Akeso Biopharma", "830004e8-31af-4cc6-ab16-e870cab1c5ca", "2026-09-08"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "PD-1 antibody for nasopharyngeal carcinoma — 200 mg IV every 3 weeks with chemo, or every 2 weeks alone (≤ 24 months).",
    adult: [{ ind: "NPC, first line with chemotherapy", text: "200 mg every 3 weeks.", calc: ["combo"] }, { ind: "NPC, later line alone", text: "200 mg every 2 weeks.", calc: ["mono"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("difamilast", {
  inn: "Difamilast", atc: "D11AH", cls: "Topical phosphodiesterase-4 inhibitor", risk: "Standard",
  linked: ["crisaborole", "roflumilast", "tacrolimus"],
  forms: ["Ointment 1% (10 mg/g) [FDA]."],
  moa: "PDE4 inhibition reduces inflammatory cytokines in skin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Mild to moderate atopic dermatitis in patients ≥ 2 years [FDA]."], paed: ["From 2 years [FDA]."] },
  adult: [["Atopic dermatitis", "Thin layer twice daily to affected areas, rubbed in completely; avoid infected skin; wash hands after [FDA]."]],
  paed: { tiers: ["≥ 2 years: same [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "Not for eyes, mouth or vagina [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Nasopharyngitis (≥ 1%) [FDA]."], serious: [] },
  monitor: ["Response; skin infection [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ADQUEY (difamilast ointment 1%) — Acrotech", "46c95e41-fa29-4e11-9d94-0fd4f0291c34", "2026-02-25"), NEML_SRC],
  dose: { tagline: "PDE4 ointment for mild–moderate atopic dermatitis (≥ 2 y) — thin layer twice daily.",
    adult: [{ ind: "Atopic dermatitis", text: "Thin layer BD." }],
    child: [{ ind: "≥ 2 years", text: "Thin layer BD." }] }
});

FDB_M("finafloxacin", {
  inn: "Finafloxacin", atc: "S02AA", cls: "Fluoroquinolone ear drops", risk: "Standard",
  linked: ["ciprofloxacin", "ofloxacin"],
  forms: ["Otic suspension 0.3% (3 mg/mL) [FDA]."],
  moa: "Fluoroquinolone inhibiting bacterial DNA gyrase/topoisomerase IV [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical otic [FDA]."],
  ind: { adult: ["Acute otitis externa (with or without otowick) caused by Pseudomonas aeruginosa or Staphylococcus aureus, from 1 year [FDA]."], paed: ["≥ 1 year [FDA]."] },
  adult: [["Acute otitis externa", "4 drops into the affected ear(s) twice daily for 7 days [FDA]."], ["With otowick", "First dose may be doubled (8 drops), then 4 drops BD for 7 days [FDA]."], ["Technique", "Warm the bottle in the hand 1–2 min, shake; lie ear-up and stay 60 s [FDA]."]],
  paed: { tiers: ["≥ 1 year: same as adults [FDA]."], transition: "Same.", calcNote: "Drops — no calculator." },
  adj: { other: "Prolonged use → overgrowth of non-susceptible organisms [FDA]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Ear pruritus, nausea (1%) [FDA]."], serious: ["Allergic reactions in quinolone-sensitive patients [FDA]"] },
  monitor: ["Clinical response by day 7 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Ciprofloxacin ear drops are the usual alternative [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("XTORO (finafloxacin otic suspension 0.3%) — Fonseca Biosciences", "5c628272-019e-4511-8d5c-dcf56023da25", "2026-03-24"), NEML_SRC],
  dose: { tagline: "Quinolone ear drops for acute otitis externa (≥ 1 y) — 4 drops twice daily for 7 days.",
    adult: [{ ind: "Acute otitis externa", text: "4 drops BD × 7 days (8-drop first dose with otowick)." }],
    child: [{ ind: "≥ 1 year", text: "Same." }] }
});

/*NEXT*/
})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-12 */
(function(){ const B = {"difamilast":{"IN":[],"BD":[["Atofix","Eskayef Pharmaceuticals Ltd","1% w/w"]],"src":["https://medex.com.bd/brands/38960/atofix-1-w-ointment"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
