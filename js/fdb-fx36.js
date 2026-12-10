/* Clinical Disease Guide — Drug monograph database, batch FX-36 (10 Dec 2026): interferon-alfa-2b, peginterferon-alfa-2b, oxandrolone, parathyroid-hormone, albiglutide.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-36 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const IFN_BOX_T = "WARNING";

FDB_M("interferon-alfa-2b", {
  inn: "Interferon alfa-2b", atc: "L03AB05", cls: "Recombinant alpha interferon",
  linked: ["peginterferon-alfa-2b", "peginterferon-alfa-2a", "ribavirin", "ropeginterferon-alfa-2b"],
  forms: ["Powder for injection 10, 18, 50 million IU vials; solution forms existed [FDA].", DISC],
  moa: "Binds type I interferon receptors: antiviral, antiproliferative and immunomodulatory effects [UNVERIFIED-KNOWLEDGE].",
  pk: ["IM, SC, intralesional or IV [FDA]."],
  ind: { adult: ["Hairy cell leukaemia; adjuvant malignant melanoma; follicular lymphoma; condylomata acuminata; AIDS-related Kaposi sarcoma; chronic hepatitis C; chronic hepatitis B [FDA]."], paed: ["Chronic hepatitis B from 1 y; chronic hepatitis C (with ribavirin) 3–16 y [FDA]."] },
  adult: [["Hairy cell leukaemia", "2 million IU/m² IM/SC three times a week up to 6 months [FDA]."], ["Melanoma (adjuvant)", "Induction 20 million IU/m² IV over 20 min, 5 days a week × 4 weeks; maintenance 10 million IU/m² SC three times a week × 48 weeks [FDA]."], ["Follicular lymphoma", "5 million IU SC three times a week up to 18 months with chemotherapy [FDA]."], ["Condylomata", "1 million IU per lesion (max 5 lesions) three times a week on alternate days × 3 weeks [FDA]."], ["Kaposi sarcoma", "30 million IU/m² SC/IM three times a week [FDA]."], ["Hepatitis C", "3 million IU SC/IM three times a week [FDA]."], ["Hepatitis B", "5 million IU daily or 10 million IU three times a week × 16 weeks [FDA]."]],
  paed: { tiers: ["Hepatitis B: 3 million IU/m² three times a week for week 1, then 6 million IU/m² three times a week (max 10 million IU) [FDA]."], transition: "Adult dosing in adults.", calcNote: "Million-IU and BSA dosing — no calculator." },
  adj: { hepatic: "Contraindicated in decompensated liver disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to interferon alpha [FDA].", "Autoimmune hepatitis [FDA].", "Decompensated liver disease [FDA].", "With ribavirin: pregnancy (or pregnant partner), haemoglobinopathies, and ribavirin contraindications [FDA]."],
  ae: { common: ["Flu-like illness: fever, headache, chills, myalgia, fatigue; injection-site reactions [FDA]."], serious: ["Fatal neuropsychiatric, autoimmune, ischaemic, infectious disorders (boxed) [FDA]", "Depression and suicide (more in children) [FDA]", "Thyroid disease, cytopenias, retinopathy [UNVERIFIED-KNOWLEDGE]", "Growth slowing in children [FDA]"] },
  monitor: ["FBC, LFTs, TSH; mood; eye exam [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "INTRON A (interferon alfa-2b) for injection — BLA103132, label revised 2021 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/103132s5202lbl.pdf"], NEML_SRC],
  dose: { tagline: "Recombinant interferon for hepatitis B/C, hairy cell leukaemia, melanoma, lymphoma, Kaposi and warts — doses in million IU (often per m²) three times a week.",
    boxedTitle: IFN_BOX_T,
    boxed: "Alpha interferons, including INTRON A, cause or aggravate fatal or life-threatening neuropsychiatric, autoimmune, ischemic, and infectious disorders. Patients should be monitored closely with periodic clinical and laboratory evaluations. Patients with persistently severe or worsening signs or symptoms of these conditions should be withdrawn from therapy. In many but not all cases these disorders resolve after stopping INTRON A therapy.",
    adult: [{ ind: "Hepatitis C", text: "3 million IU TIW." }, { ind: "Hepatitis B", text: "5 MIU daily or 10 MIU TIW." }, { ind: "Hairy cell leukaemia", text: "2 MIU/m² TIW." }],
    child: [{ ind: "Hepatitis B", text: "3 → 6 MIU/m² TIW (max 10 MIU)." }] }
});

FDB_M("peginterferon-alfa-2b", {
  inn: "Peginterferon alfa-2b", atc: "L03AB10", cls: "Pegylated alpha interferon",
  linked: ["interferon-alfa-2b", "peginterferon-alfa-2a", "ribavirin", "boceprevir"],
  forms: ["Injection 50, 80, 120, 150 mcg per 0.5 mL (vial or pen) [FDA].", DISC],
  moa: "Long-acting alpha interferon [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weekly SC [FDA]."],
  ind: { adult: ["Chronic hepatitis C with compensated liver disease, in combination regimens (or monotherapy) [FDA]."], paed: ["Chronic hepatitis C from 3 y with ribavirin [FDA]."] },
  adult: [["With ribavirin ± protease inhibitor", "1.5 mcg/kg SC once weekly [FDA]."], ["Monotherapy", "1 mcg/kg SC once weekly for 1 year [FDA]."], ["Kidney", "CrCl 30–50: reduce dose 25%; 10–29 or haemodialysis: 50%; with ribavirin avoid if CrCl < 50 [FDA]."]],
  paed: { tiers: ["3–17 y: 60 mcg/m² SC weekly with ribavirin [FDA]."], transition: "Adult mcg/kg from 18 y.", calcNote: "mcg/kg weekly; children by BSA (not calculated)." },
  adj: { renal: "CrCl 30–50: −25%; 10–29: −50% [FDA].", hepatic: "Contraindicated Child-Pugh > 6 [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity (urticaria, angioedema, anaphylaxis, SJS/TEN) to interferon alpha [FDA].", "Autoimmune hepatitis [FDA].", "Hepatic decompensation (Child-Pugh > 6) [FDA].", "Ribavirin contraindications when combined [FDA]."],
  ae: { common: ["Injection-site reaction, fatigue, headache, rigors, fever, nausea, myalgia, anxiety/irritability (> 40%) [FDA]."], serious: ["Fatal neuropsychiatric, autoimmune, ischaemic, infectious disorders (boxed) [FDA]", "Cardiac events, stroke, retinopathy, cytopenias, thyroid disease, pancreatitis, colitis [FDA]", "Growth impairment in children [FDA]"] },
  monitor: ["FBC, chemistry, TSH; HCV RNA at 12 weeks; mood; eye exam [FDA]."],
  local: notBT(),
  calc: [
    { drug: "peginterferon-alfa-2b", indication_id: "combo", label: "HCV with ribavirin — 1.5 mcg/kg SC once weekly", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1.5, unit: "mcg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest pen/vial strength", 
      renal: [{ crcl_min: 30, crcl_max: 50, action: "reduce_dose", factor: 0.75, note: "CrCl 30–50: reduce dose 25% (avoid ribavirin if CrCl < 50)" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", factor: 0.5, note: "CrCl 10–29: reduce dose 50%" }],
      flags: ["Pen strengths 50–150 mcg"], sources: ["FDA"] },
    { drug: "peginterferon-alfa-2b", indication_id: "mono", label: "HCV monotherapy — 1 mcg/kg SC once weekly", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1, unit: "mcg", per: "dose" }, interval_h: 168, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Nearest pen/vial strength",
      renal: [{ crcl_min: 30, crcl_max: 50, action: "reduce_dose", factor: 0.75, note: "CrCl 30–50: reduce dose 25%" }, { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", factor: 0.5, note: "CrCl 10–29: reduce dose 50%" }],
      flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "PEGINTRON (peginterferon alfa-2b) injection — BLA103949, label revised 2019-01 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/103949s5313lbl.pdf"], NEML_SRC],
  dose: { tagline: "Weekly pegylated interferon for hepatitis C (superseded by DAAs) — 1.5 mcg/kg with ribavirin; children 60 mcg/m².",
    boxedTitle: "WARNING: RISK OF SERIOUS DISORDERS",
    boxed: "Alpha interferons, including PEGINTRON, may cause or aggravate fatal or life-threatening neuropsychiatric, autoimmune, ischemic, and infectious disorders. Patients should be monitored closely with periodic clinical and laboratory evaluations. Patients with persistently severe or worsening signs or symptoms of these conditions should be withdrawn from therapy. In many, but not all cases, these disorders resolve after stopping PEGINTRON therapy.",
    adult: [{ ind: "HCV + ribavirin", text: "1.5 mcg/kg weekly.", calc: ["combo"] }, { ind: "Monotherapy", text: "1 mcg/kg weekly.", calc: ["mono"] }],
    child: [{ ind: "HCV 3–17 y", text: "60 mcg/m² weekly." }] }
});

FDB_M("oxandrolone", {
  inn: "Oxandrolone", atc: "A14AA08", cls: "17α-alkylated anabolic steroid (Schedule III)",
  linked: ["oxymetholone", "testosterone", "danazol"],
  forms: ["Tablets 2.5 mg [FDA].", DISC],
  moa: "Androgen-receptor agonist with strong anabolic action [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Adjunct to offset protein catabolism of prolonged corticosteroids; relief of bone pain in osteoporosis [FDA]."], paed: ["Same, with bone-age monitoring [FDA]."] },
  adult: [["Adjunct", "2.5–20 mg daily in 2–4 divided doses; courses 2–4 weeks, repeated intermittently [FDA]."]],
  paed: { tiers: ["0.1 mg/kg per day (0.045 mg/lb), intermittent [FDA].", "Watch bone age — may close epiphyses [FDA]."], transition: "Adult range from adulthood.", calcNote: "Children 0.1 mg/kg/day." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known or suspected prostate or male breast carcinoma [FDA].", "Breast carcinoma in women with hypercalcaemia [FDA].", "Pregnancy [FDA].", "Nephrosis [FDA].", "Hypercalcaemia [FDA]."],
  ae: { common: ["Virilisation, acne, oedema, menstrual change, raised LFTs [FDA]."], serious: ["Peliosis hepatis, liver tumours, adverse lipid change (boxed-style) [FDA]", "Cholestatic jaundice [FDA]", "Hypercalcaemia in breast cancer [FDA]", "Raised INR with warfarin [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["LFTs, lipids; INR with warfarin; bone age in children [FDA]."],
  local: notBT(),
  calc: [
    { drug: "oxandrolone", indication_id: "adult", label: "Adult — 2.5–20 mg/day in 2–4 doses (e.g. 2.5–10 mg BD)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 2.5, value_max: 20, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_daily: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg" }], rounding: "Half tablets", flags: ["2–4 week courses"], sources: ["FDA"] },
    { drug: "oxandrolone", indication_id: "child", label: "Child — 0.1 mg/kg per day", route: "PO", population: pop(null, 216, null, null),
      basis: "mg_per_kg", dose: { value: 0.1, unit: "mg", per: "day" }, interval_h: 24, divided_doses: 1, caps: { max_daily: 20, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 2.5, unit: "mg" }], rounding: "Nearest quarter tablet", flags: ["Bone-age X-ray"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Oxandrolone tablets USP (Upsher-Smith) — ANDA076761, label 2006 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2006/076761lbl.pdf"], NEML_SRC],
  dose: { tagline: "Anabolic steroid for corticosteroid catabolism and osteoporotic bone pain — 2.5–20 mg/day in divided doses; children 0.1 mg/kg/day; liver risks.",
    boxedTitle: "WARNINGS",
    boxed: "PELIOSIS HEPATIS, A CONDITION IN WHICH LIVER AND SOMETIMES SPLENIC TISSUE IS REPLACED WITH BLOOD-FILLED CYSTS, HAS BEEN REPORTED IN PATIENTS RECEIVING ANDROGENIC ANABOLIC STEROID THERAPY. THESE CYSTS ARE SOMETIMES PRESENT WITH MINIMAL HEPATIC DYSFUNCTION, BUT AT OTHER TIMES THEY HAVE BEEN ASSOCIATED WITH LIVER FAILURE. THEY ARE OFTEN NOT RECOGNIZED UNTIL LIFE-THREATENING LIVER FAILURE OR INTRA-ABDOMINAL HEMORRHAGE DEVELOPS. WITHDRAWAL OF DRUG USUALLY RESULTS IN COMPLETE DISAPPEARANCE OF LESIONS. LIVER CELL TUMORS ARE ALSO REPORTED. MOST OFTEN THESE TUMORS ARE BENIGN AND ANDROGEN-DEPENDENT, BUT FATAL MALIGNANT TUMORS HAVE BEEN REPORTED. WITHDRAWAL OF DRUG OFTEN RESULTS IN REGRESSION OR CESSATION OF PROGRESSION OF THE TUMOR. HOWEVER, HEPATIC TUMORS ASSOCIATED WITH ANDROGENS OR ANABOLIC STEROIDS ARE MUCH MORE VASCULAR THAN OTHER HEPATIC TUMORS AND MAY BE SILENT UNTIL LIFE-THREATENING INTRA-ABDOMINAL HEMORRHAGE DEVELOPS. BLOOD LIPID CHANGES THAT ARE KNOWN TO BE ASSOCIATED WITH INCREASED RISK OF ATHEROSCLEROSIS ARE SEEN IN PATIENTS TREATED WITH ANDROGENS OR ANABOLIC STEROIDS. THESE CHANGES INCLUDE DECREASED HIGH-DENSITY LIPOPROTEINS AND SOMETIMES INCREASED LOW-DENSITY LIPOPROTEINS. THE CHANGES MAY BE VERY MARKED AND COULD HAVE A SERIOUS IMPACT ON THE RISK OF ATHEROSCLEROSIS AND CORONARY ARTERY DISEASE.",
    adult: [{ ind: "Adjunct", text: "2.5–20 mg/day divided.", calc: ["adult"] }],
    child: [{ ind: "Adjunct", text: "0.1 mg/kg/day.", calc: ["child"] }] }
});

FDB_M("parathyroid-hormone", {
  inn: "Parathyroid hormone (rhPTH 1-84)", atc: "H05AA03", cls: "Recombinant parathyroid hormone",
  linked: ["teriparatide", "calcitriol", "alfacalcidol"],
  forms: ["Dual-chamber cartridge 25, 50, 75, 100 mcg (multi-dose pen) [FDA].", "US supply ended 2024 [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces PTH: raises calcium by bone, renal and (via calcitriol) gut actions [UNVERIFIED-KNOWLEDGE].",
  pk: ["SC in the thigh once daily [FDA]."],
  ind: { adult: ["Hypocalcaemia of hypoparathyroidism, with calcium and vitamin D, when not controlled on them alone [FDA]."], paed: ["Avoid with open epiphyses (osteosarcoma risk) [FDA]."] },
  adult: [["Start", "50 mcg SC daily; cut active vitamin D by 50% if Ca > 7.5 mg/dL; check Ca in 3–7 days [FDA]."], ["Titrate", "Up by 25 mcg every 4 weeks to max 100 mcg; down to 25 mcg if Ca repeatedly > 9 mg/dL [FDA]."]],
  paed: { tiers: ["Avoid with open epiphyses [FDA]."], transition: "Adults.", calcNote: "Fixed start 50 mcg." },
  adj: {},
  tox: { human: "Hypercalcaemia [FDA].", animal: LD, manage: "Stop; hydrate [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA]."],
  ae: { common: ["Paraesthesia, hypocalcaemia, headache, hypercalcaemia, nausea, hypoaesthesia, diarrhoea, vomiting, arthralgia, hypercalciuria, limb pain (> 10%) [FDA]."], serious: ["Osteosarcoma risk (rats) (boxed) [FDA]", "Severe hyper- or hypocalcaemia, esp. on stopping [FDA]", "Digoxin toxicity with hypercalcaemia [FDA]"] },
  monitor: ["Serum calcium 3–7 days after any change; urine calcium [FDA]."],
  local: notBT(),
  calc: [
    { drug: "parathyroid-hormone", indication_id: "start", label: "Hypoparathyroidism — start 50 mcg SC once daily", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mcg", per: "dose" }, interval_h: 24, caps: { max_single: 100, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "cartridge", strength: 50, unit: "mcg" }], rounding: "Cartridge strength", flags: ["Titrate 25 mcg every 4 weeks; range 25–100 mcg"], sources: ["FDA"] }
  ],
  sources: [["FDA", "NATPARA (parathyroid hormone) for injection — BLA125511, label revised 2022-04 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/125511s028lbl.pdf"], NEML_SRC],
  dose: { tagline: "Daily PTH(1-84) for hypoparathyroidism uncontrolled on calcium/vitamin D — 50 mcg, titrate 25–100 mcg; REMS.",
    boxedTitle: "WARNING: POTENTIAL RISK OF OSTEOSARCOMA",
    boxed: "In male and female rats, parathyroid hormone caused an increase in the incidence of osteosarcoma (a malignant bone tumor) that was dependent on dose and treatment duration. A risk to humans could not be excluded. Because of the potential risk of osteosarcoma, prescribe NATPARA only to patients who cannot be well-controlled on calcium and active forms of vitamin D and for whom the potential benefits are considered to outweigh the potential risk. Avoid use of NATPARA in patients who are at increased baseline risk for osteosarcoma (including those with Paget's disease of bone or unexplained elevations of alkaline phosphatase, pediatric and young adult patients with open epiphyses, patients with hereditary disorders predisposing to osteosarcoma or patients with a history of prior external beam or implant radiation therapy involving the skeleton). NATPARA is available only through a restricted program called the NATPARA REMS Program.",
    adult: [{ ind: "Hypoparathyroidism", text: "50 mcg daily, 25–100.", calc: ["start"] }],
    child: [{ ind: "—", text: "Avoid with open epiphyses." }] }
});

FDB_M("albiglutide", {
  inn: "Albiglutide", atc: "A10BJ04", cls: "GLP-1 receptor agonist (weekly)",
  linked: ["dulaglutide", "semaglutide", "liraglutide", "exenatide"],
  forms: ["Pen 30 mg and 50 mg (powder, reconstitute) [FDA].", DISC],
  moa: "GLP-1 receptor agonist fused to albumin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weekly, any time, with or without meals [FDA]."],
  ind: { adult: ["Type 2 diabetes, with diet and exercise; not first-line [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["T2DM", "30 mg SC once weekly; increase to 50 mg if needed; missed dose within 3 days [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed weekly." },
  adj: { renal: "Watch kidney function with GI side effects [FDA]." },
  tox: { human: "GI upset [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Personal/family history of medullary thyroid carcinoma or MEN 2 [FDA].", "Serious hypersensitivity to albiglutide [FDA]."],
  ae: { common: ["URTI, diarrhoea, nausea, injection-site reaction, cough, back pain, arthralgia, sinusitis, influenza [FDA]."], serious: ["Thyroid C-cell tumour risk (boxed) [FDA]", "Acute pancreatitis [FDA]", "Hypoglycaemia with sulfonylureas/insulin [FDA]", "Acute kidney injury [FDA]"] },
  monitor: ["HbA1c; pancreatitis symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "albiglutide", indication_id: "t2dm", label: "T2DM — 30 mg SC once weekly (up to 50 mg)", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 168, caps: { max_single: 50, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "pen", strength: 30, unit: "mg" }], rounding: "Whole pen", flags: ["50 mg if more control needed"], sources: ["FDA"] }
  ],
  sources: [["FDA", "TANZEUM (albiglutide) for injection — BLA125431, label revised 2017-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/125431s020lbl.pdf"], NEML_SRC],
  dose: { tagline: "Weekly GLP-1 agonist for type 2 diabetes (discontinued 2018) — 30 mg, up to 50 mg, once weekly.",
    boxedTitle: "WARNING: RISK OF THYROID C-CELL TUMORS",
    boxed: "Carcinogenicity of albiglutide could not be assessed in rodents, but other glucagon-like peptide-1 (GLP-1) receptor agonists have caused thyroid C-cell tumors in rodents at clinically relevant exposures. Human relevance of GLP-1 receptor-agonist-induced C-cell tumors in rodents has not been determined. It is unknown whether TANZEUM causes thyroid C-cell tumors, including medullary thyroid carcinoma (MTC), in humans. TANZEUM is contraindicated in patients with a personal or family history of MTC or in patients with Multiple Endocrine Neoplasia syndrome type 2 (MEN 2). Counsel patients regarding the potential risk of MTC and symptoms of thyroid tumors.",
    adult: [{ ind: "T2DM", text: "30–50 mg weekly.", calc: ["t2dm"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
