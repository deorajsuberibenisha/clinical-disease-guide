/* Clinical Disease Guide — Drug monograph database, batch FX-120 (13 Dec 2026): ferric derisomaltose (MONOFERRIC), levoleucovorin
   (KHAPZORY), radium Ra-223 dichloride (XOFIGO), strontium-89 chloride, menotropins (MENOPUR).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025;
   iron sucrose and calcium folinate are the NEML alternatives. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-120 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const RADTOX = { human: "Overdose: bone marrow suppression; no specific antidote [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Supportive care, transfusion, hydration [UNVERIFIED-KNOWLEDGE]." };

FDB_M("ferric-derisomaltose", {
  inn: "Ferric derisomaltose (iron isomaltoside 1000, MONOFERRIC)", atc: "B03AC", cls: "Parenteral iron (iron–carbohydrate complex)", risk: "High",
  linked: ["saccharated-iron-oxide", "ferric-carboxymaltose", "iron-dextran"],
  forms: ["100 mg iron/mL: 100 mg/1 mL, 500 mg/5 mL, 1,000 mg/10 mL vials [FDA]."],
  moa: "Tightly bound iron–derisomaltose matrix releases iron slowly to transferrin, allowing a 1,000 mg single dose [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dilute in 100–500 mL NaCl 0.9% to more than 1 mg iron/mL; infuse over at least 20 minutes [FDA]."],
  ind: { adult: ["Iron deficiency anaemia in adults with intolerance or poor response to oral iron, or non-dialysis CKD [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["≥ 50 kg", "1,000 mg IV once over at least 20 minutes; repeat if IDA recurs [FDA]."], ["< 50 kg", "20 mg/kg actual body weight IV once over at least 20 minutes [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "20 mg/kg for adults under 50 kg." },
  adj: { other: "Do not give in iron overload. Observe for hypersensitivity for at least 30 minutes with resuscitation available [FDA]." },
  tox: { human: "Iron overload / haemosiderosis with excess dosing [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Stop iron; supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to Monoferric or any component [FDA]."],
  ae: { common: ["Rash, nausea (≥ 1%) [FDA]."], serious: ["Serious hypersensitivity: shock, hypotension, collapse [FDA]", "Hypophosphataemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Hb, ferritin, TSAT [UNVERIFIED-KNOWLEDGE].", "BP and signs of hypersensitivity during infusion [FDA]."],
  local: notBT("Iron sucrose (saccharated iron oxide) is the NEML parenteral iron [BT-NEML]."),
  calc: [{ drug: "ferric-derisomaltose", indication_id: "u50", label: "IDA, adult under 50 kg — 20 mg/kg once", route: "IV", population: { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: 50 }, basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 1000, unit: "mg" }, weight_basis: "actual", formulations: [{ form: "inj", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", renal: [], flags: ["Single dose", "Over ≥ 20 min"], sources: ["FDA"] }],
  sources: [FDA("MONOFERRIC (ferric derisomaltose injection) — Pharmacosmos", "55859d2d-0456-4fa9-b41f-f535accc97db", "2026-10-29"), NEML_SRC],
  dose: { tagline: "Single-visit IV iron — 1,000 mg once (≥ 50 kg) or 20 mg/kg (< 50 kg) over at least 20 minutes.",
    adult: [{ ind: "IDA ≥ 50 kg", text: "1,000 mg IV once." }, { ind: "IDA < 50 kg", text: "20 mg/kg IV once.", calc: ["u50"] }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("levoleucovorin", {
  inn: "Levoleucovorin (L-folinic acid, KHAPZORY)", atc: "V03AF04", cls: "Folate analogue — methotrexate rescue / fluorouracil modulator", risk: "High",
  linked: ["calcium-folinate", "methotrexate", "fluorouracil"],
  forms: ["Lyophilised powder 175 mg single-dose vial [FDA]."],
  moa: "Active L-isomer of folinic acid; bypasses dihydrofolate reductase to rescue normal cells from methotrexate, and enhances fluorouracil binding to thymidylate synthase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Dose is half that of racemic leucovorin (calcium folinate) [UNVERIFIED-KNOWLEDGE].", "IV only — never intrathecal [FDA]."],
  ind: { adult: ["Rescue after high-dose methotrexate in osteosarcoma [FDA].", "Folate-antagonist overdose or impaired methotrexate elimination [FDA].", "Metastatic colorectal cancer with fluorouracil [FDA]."], paed: ["Methotrexate rescue and overdose — established in children [FDA]."] },
  adult: [["HD-MTX rescue (normal elimination)", "7.5 mg (≈ 5 mg/m²) IV every 6 hours for 60 hours (10 doses), starting 24 hours after the start of a 12 g/m² MTX infusion [FDA]."], ["Delayed late elimination", "Continue 7.5 mg every 6 hours until MTX < 0.05 µM [FDA]."], ["Delayed early elimination / AKI", "75 mg IV every 3 hours until MTX < 1 µM, then 7.5 mg every 3 hours until < 0.05 µM [FDA]."], ["MTX overdose", "7.5 mg IV every 6 hours until MTX < 0.05 µM, starting as soon as possible [FDA]."], ["Colorectal", "100 mg/m² IV over ≥ 3 min then fluorouracil 370 mg/m², or 10 mg/m² then fluorouracil 425 mg/m², daily ×5; repeat every 4–5 weeks [FDA]."]],
  paed: { tiers: ["Methotrexate rescue and overdose: as adults (≈ 5 mg/m²) [FDA]."], transition: "Same.", calcNote: "Protocol- and MTX-level-driven — no calculator." },
  adj: { renal: "Rising creatinine after MTX needs the higher-dose schedule; keep hydration and urine pH ≥ 7 [FDA].", other: "Not for pernicious or B12-deficiency anaemia. With co-trimoxazole for PCP in HIV, racemic leucovorin increased treatment failure [FDA]." },
  tox: { human: "Excess folinic acid may reduce the effect of folate antagonists [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Supportive [NEP]." },
  contra: ["Severe hypersensitivity to leucovorin products, folic acid or folinic acid [FDA]."],
  ae: { common: ["With HD-MTX: stomatitis, vomiting (≥ 20%) [FDA].", "With fluorouracil: stomatitis, diarrhoea, nausea (> 50%) [FDA]."], serious: ["Fatal fluorouracil GI toxicity (enterocolitis, diarrhoea) [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Serum creatinine and methotrexate levels at least daily during rescue [FDA].", "Diarrhoea with fluorouracil until it resolves [FDA]."],
  local: notBT("Calcium folinate (racemic) is the NEML product [BT-NEML]."),
  calc: [],
  sources: [FDA("KHAPZORY (levoleucovorin) for injection — Acrotech", "344f65ac-9f04-49d7-b7c3-4ba19bd7b429", "2026-03-17"), NEML_SRC],
  dose: { tagline: "Methotrexate rescue — 7.5 mg IV 6-hourly from 24 h after HD-MTX until level < 0.05 µM; higher if elimination is delayed.",
    cautionTitle: "Fluorouracil toxicity", caution: "Levoleucovorin increases fluorouracil toxicity — do not start or continue while GI toxicity is present; monitor diarrhoea until resolved, as rapid fatal deterioration can occur (translated from label section 5.1).",
    adult: [{ ind: "HD-MTX rescue", text: "7.5 mg IV every 6 h ×10 from hour 24." }, { ind: "Delayed elimination / AKI", text: "75 mg every 3 h until MTX < 1 µM." }, { ind: "Colorectal", text: "100 mg/m² + 5-FU 370 mg/m² daily ×5." }],
    child: [{ ind: "HD-MTX rescue", text: "As adults (≈ 5 mg/m²)." }] }
});

FDB_M("radium-223-dichloride", {
  inn: "Radium Ra-223 dichloride (XOFIGO)", atc: "V10XX03", cls: "Alpha-emitting bone-seeking radiopharmaceutical", risk: "High",
  linked: ["strontium-89-chloride", "zoledronic-acid", "enzalutamide"],
  forms: ["6 mL vial, 1,100 kBq/mL (30 µCi/mL) at the reference date [FDA]."],
  moa: "Mimics calcium and binds hydroxyapatite at sites of increased bone turnover; alpha particles (range < 100 µm) cause double-strand DNA breaks in adjacent tumour cells [FDA].",
  pk: ["Volume = weight × 55 kBq/kg ÷ (decay factor × 1,100 kBq/mL) [FDA]."],
  ind: { adult: ["Castration-resistant prostate cancer with symptomatic bone metastases and no known visceral metastases [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Dose", "55 kBq (1.49 µCi)/kg IV every 4 weeks for 6 injections [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Radiopharmacy prepares the decay-corrected activity — no calculator." },
  adj: { preg: "Can cause fetal harm — males with female partners of reproductive potential must use effective contraception [FDA].", other: "Not recommended with abiraterone plus prednisone/prednisolone — more fractures and deaths [FDA]." },
  tox: RADTOX,
  contra: ["None [FDA]."],
  ae: { common: ["Nausea, diarrhoea, vomiting, peripheral oedema (≥ 10%) [FDA].", "Anaemia, lymphopenia, leucopenia, thrombocytopenia, neutropenia [FDA]."], serious: ["Bone marrow failure (2%) [FDA]", "Fractures with abiraterone [FDA]"] },
  monitor: ["Blood counts before starting and before every dose; stop if counts do not recover within 6–8 weeks [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("XOFIGO (radium Ra 223 dichloride injection) — Bayer", "a398400e-bd31-41a9-9696-4f7c06569ede", "2026-03-02"), NEML_SRC],
  dose: { tagline: "Alpha radiopharmaceutical for bone-metastatic CRPC — 55 kBq/kg IV every 4 weeks ×6; not with abiraterone.",
    adult: [{ ind: "mCRPC, bone only", text: "55 kBq/kg IV every 4 weeks ×6." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("strontium-89-chloride", {
  inn: "Strontium chloride Sr-89", atc: "V10BX01", cls: "Beta-emitting bone-seeking radiopharmaceutical (palliative)", risk: "High",
  linked: ["radium-223-dichloride", "zoledronic-acid", "morphine"],
  forms: ["5 mL vial, 148 MBq (4 mCi) [FDA]."],
  moa: "Calcium analogue taken up at sites of osteoblastic metastasis; beta radiation relieves bone pain [UNVERIFIED-KNOWLEDGE].",
  pk: ["Measure the dose in a calibrator just before giving [FDA]."],
  ind: { adult: ["Relief of bone pain from confirmed painful skeletal metastases [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Dose", "148 MBq (4 mCi) slow IV over 1–2 minutes; or 1.5–2.2 MBq/kg (40–60 µCi/kg) [FDA]."], ["Repeat", "By response, symptoms and blood counts — generally not sooner than 90 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Radiopharmacy dose — no calculator." },
  adj: { other: "Not recommended with seriously compromised marrow unless benefit outweighs risk [FDA]." },
  tox: RADTOX,
  contra: ["None known [FDA]."],
  ae: { common: ["Expected fall in white cells and platelets [FDA].", "Transient increase in bone pain [UNVERIFIED-KNOWLEDGE]."], serious: ["Marrow suppression; one fatal septicaemia after leucopenia [FDA]"] },
  monitor: ["Peripheral blood counts at least every other week [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("STRONTIUM CHLORIDE Sr-89 INJECTION USP — Q BioMed", "c89bcf16-399d-48e0-a4e3-849261aaa310", "2022-10-19"), NEML_SRC],
  dose: { tagline: "Palliative bone-pain radiopharmaceutical — 148 MBq (4 mCi) IV; repeat no sooner than 90 days.",
    adult: [{ ind: "Painful bone metastases", text: "148 MBq (4 mCi) slow IV, or 1.5–2.2 MBq/kg." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("menotropins", {
  inn: "Menotropins (human menopausal gonadotrophin, hMG — MENOPUR)", atc: "G03GA02", cls: "Gonadotrophin (FSH + LH activity)", risk: "High",
  linked: ["follitropin-alfa", "urofollitropin", "chorionic-gonadotrophin"],
  forms: ["Lyophilised vial 75 IU FSH + 75 IU LH, with 2 mL NaCl 0.9% diluent [FDA]."],
  moa: "FSH and LH activity stimulates multiple follicle development [FDA].",
  pk: ["SC injection in the abdomen [FDA]."],
  ind: { adult: ["Multiple follicle development and pregnancy in ovulatory women in an ART (IVF) cycle [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start (after GnRH agonist)", "225 IU SC daily [FDA]."], ["Adjust", "After 5 days, by no more than 150 IU per step [FDA]."], ["Maximum", "450 IU per day [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Specialist fertility dosing — no calculator." },
  adj: { preg: "Contraindicated in pregnancy — may cause fetal harm [FDA].", other: "Specialist use only with monitoring facilities; risk of OHSS, multiple births and abnormal ovarian enlargement [FDA]." },
  tox: { human: "Excess dosing raises the risk of OHSS [UNVERIFIED-KNOWLEDGE].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Withhold hCG trigger; manage OHSS supportively [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prior hypersensitivity to menotropins or excipients [FDA].", "High FSH (primary ovarian failure) [FDA].", "Pregnancy [FDA]."],
  ae: { common: ["Abdominal cramps, pain and enlargement; headache; injection-site pain and reaction; OHSS (≥ 2%) [FDA]."], serious: ["Ovarian hyperstimulation syndrome [FDA]", "Thromboembolism [UNVERIFIED-KNOWLEDGE]", "Multiple pregnancy [FDA]"] },
  monitor: ["Ultrasound follicle tracking and oestradiol [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("MENOPUR (menotropins for injection) — Ferring", "22c8db95-c3db-1770-8086-31356fbabe35", "2018-05-31"), NEML_SRC],
  dose: { tagline: "IVF gonadotrophin — 225 IU SC daily, adjust by ≤ 150 IU after 5 days, max 450 IU/day.",
    adult: [{ ind: "IVF stimulation", text: "225 IU SC daily; max 450 IU/day." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
