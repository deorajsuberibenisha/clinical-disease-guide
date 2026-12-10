/* Clinical Disease Guide — Drug monograph database, batch FX-23 (10 Dec 2026): omacetaxine-mepesuccinate, ozenoxacin, retapamulin, didanosine, stavudine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-23 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("omacetaxine-mepesuccinate", {
  inn: "Omacetaxine mepesuccinate", atc: "L01XX40", cls: "Protein-synthesis inhibitor (homoharringtonine)", risk: ONC,
  linked: ["imatinib", "dasatinib", "nilotinib", "ponatinib", "asciminib"],
  forms: ["Powder for SC injection 3.5 mg vial [FDA].", DISC],
  moa: "Inhibits protein synthesis, lowering BCR-ABL and other short-lived oncoproteins, independent of ABL binding [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Chronic- or accelerated-phase CML resistant to or intolerant of ≥ 2 tyrosine kinase inhibitors [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Induction", "1.25 mg/m² SC twice daily for 14 days every 28 days until haematological response [FDA]."], ["Maintenance", "1.25 mg/m² SC twice daily for 7 days every 28 days while benefiting [FDA]."], ["Count-based delay", "ANC < 0.5 or platelets < 50 ×10⁹/L: delay next cycle until ANC ≥ 1.0 and platelets ≥ 50, then 2 fewer dosing days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "BSA-based (mg/m²) — no calculator." },
  adj: {},
  tox: { human: "Myelosuppression [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive; transfusion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Thrombocytopenia, anaemia, neutropenia, diarrhoea, nausea, fatigue, asthenia, injection-site reaction, pyrexia, infection, lymphopenia [FDA]."], serious: ["Grade 3–4 myelosuppression; deaths in 3% [FDA]", "Bleeding incl. cerebral haemorrhage [FDA]", "Hyperglycaemia [FDA]", "Embryo-fetal toxicity [FDA]"] },
  monitor: ["FBC weekly in induction and early maintenance, then every 2 weeks; glucose [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "SYNRIBO (omacetaxine mepesuccinate) for injection — NDA203585, label revised 2021-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/203585Orig1s008lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "SC therapy for CML after ≥ 2 TKIs — 1.25 mg/m² twice daily, 14 days (induction) or 7 days (maintenance) every 28 days.",
    adult: [{ ind: "CML", text: "1.25 mg/m² SC BD, 14 then 7 days per 28-day cycle." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ozenoxacin", {
  inn: "Ozenoxacin", atc: "D06AX14", cls: "Topical non-fluorinated quinolone antibacterial",
  linked: ["retapamulin", "mupirocin", "fusidic-acid"],
  forms: ["Cream 1% (10 mg/g) [FDA].", DISC],
  moa: "Inhibits bacterial DNA gyrase and topoisomerase IV [UNVERIFIED-KNOWLEDGE].",
  pk: ["Negligible systemic absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Impetigo due to S. aureus or S. pyogenes [FDA]."], paed: ["Same, from 2 months [FDA]."] },
  adult: [["Impetigo", "Thin layer twice daily for 5 days; area up to 100 cm² [FDA]."]],
  paed: { tiers: ["≥ 12 y: up to 100 cm² [FDA].", "2 months–11 y: up to 2% body surface area, max 100 cm² [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Rare — rosacea and seborrhoeic dermatitis in one patient [FDA]."], serious: ["Microbial overgrowth with prolonged use [FDA]"] },
  monitor: ["Response by day 5 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "XEPI (ozenoxacin) cream 1% — NDA208945, label revised 2019-02 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/208945s001lbl.pdf"], NEML_SRC],
  dose: { tagline: "Topical antibiotic cream for impetigo (≥ 2 months) — thin layer twice daily for 5 days.",
    adult: [{ ind: "Impetigo", text: "BD × 5 days, ≤ 100 cm²." }],
    child: [{ ind: "≥ 2 months", text: "BD × 5 days, ≤ 2% BSA." }] }
});

FDB_M("retapamulin", {
  inn: "Retapamulin", atc: "D06AX13", cls: "Topical pleuromutilin antibacterial",
  linked: ["ozenoxacin", "mupirocin", "fusidic-acid"],
  forms: ["Ointment 1% (10 mg/g), 15 g and 30 g tubes [FDA].", DISC],
  moa: "Binds the 50S ribosomal subunit, blocking bacterial protein synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Impetigo due to methicillin-susceptible S. aureus or S. pyogenes [FDA]."], paed: ["Same, from 9 months [FDA]."] },
  adult: [["Impetigo", "Thin layer twice daily for 5 days, up to 100 cm²; may cover with gauze [FDA]."]],
  paed: { tiers: ["≥ 9 months: up to 2% body surface area [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Wipe off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Application-site irritation (≤ 2%) [FDA]."], serious: ["Sensitisation or severe irritation — stop and wipe off [FDA]", "Not for mouth, nose, eyes or vagina (epistaxis with nasal use) [FDA]"] },
  monitor: ["Response by day 3–4 [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ALTABAX (retapamulin) ointment 1% — NDA022055, label revised 2019-09 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/022055s007lbl.pdf"], NEML_SRC],
  dose: { tagline: "Topical antibiotic ointment for impetigo (≥ 9 months) — thin layer twice daily for 5 days.",
    adult: [{ ind: "Impetigo", text: "BD × 5 days, ≤ 100 cm²." }],
    child: [{ ind: "≥ 9 months", text: "BD × 5 days, ≤ 2% BSA." }] }
});

FDB_M("didanosine", {
  inn: "Didanosine", atc: "J05AF02", cls: "Nucleoside reverse transcriptase inhibitor (ddI)",
  linked: ["stavudine", "zidovudine", "lamivudine", "tenofovir-disoproxil"],
  forms: ["Delayed-release capsules (Videx EC) 125, 200, 250, 400 mg [FDA].", "Paediatric powder for oral solution (separate label) [FDA].", DISC],
  moa: "Converted to dideoxyadenosine triphosphate, which blocks HIV reverse transcriptase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion — reduce dose in kidney impairment [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["HIV-1; EC capsules if ≥ 20 kg and able to swallow [FDA]."] },
  adult: [["HIV-1 (EC, once daily, empty stomach)", "20–24 kg: 200 mg; 25–59 kg: 250 mg; ≥ 60 kg: 400 mg [FDA]."], ["Kidney (≥ 60 kg)", "CrCl 30–59: 200 mg; 10–29: 125 mg; < 10 or dialysis: 125 mg [FDA]."], ["Kidney (< 60 kg)", "CrCl 30–59: 125 mg; 10–29: 125 mg; < 10: EC not suitable [FDA]."], ["With tenofovir DF (CrCl ≥ 60)", "250 mg (≥ 60 kg) or 200 mg (< 60 kg) [FDA]."]],
  paed: { tiers: ["≥ 20 kg and can swallow capsules: weight bands as adults [FDA].", "< 20 kg: oral solution (separate label) [FDA]."], transition: "Adult bands.", calcNote: "Weight bands; kidney table." },
  adj: { renal: "Reduce by CrCl and weight (Table 2) [FDA].", hepatic: "Higher hepatotoxicity risk with liver disease [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With stavudine [FDA].", "With allopurinol (raised didanosine levels) [FDA].", "With ribavirin (fatal hepatic failure, pancreatitis, lactic acidosis) [FDA]."],
  ae: { common: ["Diarrhoea, peripheral neuropathy, nausea, headache, rash, vomiting [FDA]."], serious: ["Pancreatitis (boxed) [FDA]", "Lactic acidosis and hepatomegaly with steatosis (boxed) [FDA]", "Non-cirrhotic portal hypertension [UNVERIFIED-KNOWLEDGE]", "Optic neuritis, retinal changes [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Amylase/lipase symptoms, LFTs, lactate if symptomatic, neuropathy [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "didanosine", indication_id: "hi", label: "HIV-1 (≥ 60 kg) — 400 mg EC once daily", route: "PO", population: pop(null, null, 60, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "EC capsule", strength: 400, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 200, note: "CrCl 30–59: 200 mg daily" }, { crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 125, note: "CrCl < 30 (incl. dialysis): 125 mg daily" }],
      flags: ["Empty stomach", "With tenofovir DF: 250 mg"], sources: ["FDA"] },
    { drug: "didanosine", indication_id: "mid", label: "HIV-1 (25–59 kg) — 250 mg EC once daily", route: "PO", population: pop(null, null, 25, 59.999),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 250, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "EC capsule", strength: 250, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 10, crcl_max: 59.999, action: "reduce_dose", set_value: 125, note: "CrCl 10–59: 125 mg daily" }, { crcl_min: 0, crcl_max: 9.999, action: "avoid", note: "CrCl < 10 and < 60 kg: EC capsules not suitable — use another formulation" }],
      flags: ["Empty stomach", "With tenofovir DF: 200 mg"], sources: ["FDA"] },
    { drug: "didanosine", indication_id: "lo", label: "HIV-1 (20–24 kg) — 200 mg EC once daily", route: "PO", population: pop(null, null, 20, 24.999),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "EC capsule", strength: 200, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Must swallow capsule whole", "Empty stomach"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VIDEX EC (didanosine) delayed-release capsules — NDA021183, label revised 2018-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/021183s029lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older NRTI for HIV-1 (largely replaced) — EC once daily by weight (200/250/400 mg); never with stavudine.",
    boxedTitle: "WARNING: PANCREATITIS, LACTIC ACIDOSIS and HEPATOMEGALY with STEATOSIS",
    boxed: "Fatal and nonfatal pancreatitis has occurred during therapy with didanosine used alone or in combination regimens in both treatment-naive and treatment-experienced patients, regardless of degree of immunosuppression. VIDEX EC should be suspended in patients with suspected pancreatitis and discontinued in patients with confirmed pancreatitis. Lactic acidosis and severe hepatomegaly with steatosis, including fatal cases, have been reported with the use of nucleoside analogues alone or in combination, including didanosine and other antiretrovirals. Fatal lactic acidosis has been reported in pregnant individuals who received the combination of didanosine and stavudine with other antiretroviral agents. Coadministration of VIDEX EC and stavudine is contraindicated because of increased risk of serious and/or life-threatening events. Suspend treatment if clinical or laboratory findings suggestive of lactic acidosis or pronounced hepatotoxicity occurs.",
    adult: [{ ind: "HIV-1", text: "400 mg (≥ 60 kg) or 250 mg daily.", calc: ["hi", "mid"] }],
    child: [{ ind: "≥ 20 kg", text: "Weight bands.", calc: ["lo", "mid", "hi"] }] }
});

FDB_M("stavudine", {
  inn: "Stavudine", atc: "J05AF04", cls: "Nucleoside reverse transcriptase inhibitor (d4T)",
  linked: ["didanosine", "zidovudine", "lamivudine"],
  forms: ["Capsules 15, 20, 30, 40 mg; oral solution 1 mg/mL [FDA].", DISC],
  moa: "Thymidine analogue; its triphosphate blocks HIV reverse transcriptase [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal excretion — reduce dose in kidney impairment [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["HIV-1 from birth [FDA]."] },
  adult: [["HIV-1", "< 60 kg: 30 mg every 12 h; ≥ 60 kg: 40 mg every 12 h [FDA]."], ["Kidney (≥ 60 kg / < 60 kg)", "CrCl 26–50: 20 / 15 mg every 12 h; 10–25: 20 / 15 mg every 24 h; haemodialysis: 20 / 15 mg every 24 h after dialysis [FDA]."]],
  paed: { tiers: ["Birth–13 days: 0.5 mg/kg every 12 h [FDA].", "≥ 14 days and < 30 kg: 1 mg/kg every 12 h [FDA].", "≥ 30 kg: adult dosing [FDA]."], transition: "Adult doses from 30 kg.", calcNote: "mg/kg in children; weight bands in adults." },
  adj: { renal: "Table 1 by CrCl and weight [FDA]." },
  tox: { human: "—", animal: LD, manage: "Haemodialysis removes it [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to stavudine [FDA].", "With didanosine [FDA]."],
  ae: { common: ["Headache, diarrhoea, peripheral neuropathy, rash, nausea, vomiting [FDA]."], serious: ["Lactic acidosis and hepatomegaly with steatosis (boxed) [FDA]", "Pancreatitis with didanosine (boxed) [FDA]", "Peripheral neuropathy — numbness, tingling, pain [FDA]", "Lipoatrophy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Neuropathy symptoms; LFTs; lactate if symptomatic [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "stavudine", indication_id: "hi", label: "HIV-1 (≥ 60 kg) — 40 mg every 12 h", route: "PO", population: pop(null, null, 60, null),
      basis: "fixed", dose: { value: 40, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 40, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 40, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 26, crcl_max: 50, action: "reduce_dose", set_value: 20, note: "CrCl 26–50: 20 mg every 12 h" }, { crcl_min: 0, crcl_max: 25.999, action: "reduce_dose", set_value: 20, interval_h: 24, note: "CrCl ≤ 25 / haemodialysis: 20 mg every 24 h (after dialysis)" }],
      flags: [], sources: ["FDA"] },
    { drug: "stavudine", indication_id: "lo", label: "HIV-1 (30–59 kg) — 30 mg every 12 h", route: "PO", population: pop(null, null, 30, 59.999),
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 30, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 30, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 26, crcl_max: 50, action: "reduce_dose", set_value: 15, note: "CrCl 26–50: 15 mg every 12 h" }, { crcl_min: 0, crcl_max: 25.999, action: "reduce_dose", set_value: 15, interval_h: 24, note: "CrCl ≤ 25 / haemodialysis: 15 mg every 24 h (after dialysis)" }],
      flags: [], sources: ["FDA"] },
    { drug: "stavudine", indication_id: "child", label: "Child ≥ 14 days, < 30 kg — 1 mg/kg every 12 h", route: "PO", population: pop(0.46, 216, null, 29.999),
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 30, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: [], sources: ["FDA"] },
    { drug: "stavudine", indication_id: "neo", label: "Newborn 0–13 days — 0.5 mg/kg every 12 h", route: "PO", population: pop(0, 0.46, null, null),
      basis: "mg_per_kg", dose: { value: 0.5, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "actual",
      formulations: [{ form: "oral solution", strength: 1, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZERIT (stavudine) capsules and oral solution — NDA020413, label revised 2018-12 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/020412s041,020413s033lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older NRTI for HIV-1 (largely replaced) — 30–40 mg twice daily by weight; never with didanosine.",
    boxedTitle: "WARNING: LACTIC ACIDOSIS and HEPATOMEGALY with STEATOSIS; PANCREATITIS",
    boxed: "Lactic acidosis and severe hepatomegaly with steatosis, including fatal cases, have been reported with the use of nucleoside analogues alone or in combination, including stavudine and other antiretrovirals. Fatal lactic acidosis has been reported in pregnant individuals who received the combination of ZERIT and didanosine with other antiretroviral agents. Coadministration of ZERIT and didanosine is contraindicated because of increased risk of serious and/or life-threatening events. Suspend treatment if clinical or laboratory findings suggestive of lactic acidosis or pronounced hepatotoxicity occur. Fatal and nonfatal pancreatitis have occurred during therapy when ZERIT was part of a combination regimen that included didanosine in both treatment-naive and treatment-experienced patients, regardless of degree of immunosuppression.",
    adult: [{ ind: "HIV-1", text: "40 mg (≥ 60 kg) or 30 mg BD.", calc: ["hi", "lo"] }],
    child: [{ ind: "Newborn", text: "0.5 mg/kg BD.", calc: ["neo"] }, { ind: "Child < 30 kg", text: "1 mg/kg BD.", calc: ["child"] }, { ind: "≥ 30 kg", text: "Adult bands.", calc: ["lo", "hi"] }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"ozenoxacin":{"IN":[["Zimba","Ranbaxy Laboratories (sun Pharma)","Zimba 1% Tube Of 10Gm Cream"],["S Clear","Alkem Laboratories Ltd","S Clear Tube Of 10Gm Cream"],["Ozx","Glowderma Lab Pvt Ltd","Ozx 1% Tube Of 10Gm Cream"]],"BD":[["Zenocin","Navana Pharmaceuticals Ltd","1% w/w"],["Qupet","Incepta Pharmaceuticals Ltd","1% w/w"]],"src":["https://pharmeasy.in/online-medicine-order/zimba-1-tube-of-10gm-cream-3509469","https://pharmeasy.in/online-medicine-order/s-clear-tube-of-10gm-cream-3715314","https://pharmeasy.in/online-medicine-order/ozx-tube-of-10gm-cream-3537478","https://medex.com.bd/brands/30027/zenocin-1-w-cream","https://medex.com.bd/brands/36270/qupet-1-w-cream"]},"retapamulin":{"IN":[["Retarel","Ajanta Pharma Limited","Retarel 1% Cream 10Gm"]],"BD":[["Retabac","Square Pharmaceuticals PLC","1%"],["Retapex","Incepta Pharmaceuticals Ltd","1%"],["Pamulin","Navana Pharmaceuticals Ltd","1%"]],"src":["https://pharmeasy.in/online-medicine-order/retarel-1-cream-10gm-1420","https://medex.com.bd/brands/16660/retabac-1-ointment","https://medex.com.bd/brands/16661/retapex-1-ointment","https://medex.com.bd/brands/28493/pamulin-1-ointment"]},"didanosine":{"IN":[["Dinex","Cipla Limited","Dinex 100Mg Bottle Of 60 Chewable Tablets"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/dinex-100mg-chew-tab-43802"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
