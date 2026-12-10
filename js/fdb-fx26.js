/* Clinical Disease Guide — Drug monograph database, batch FX-26 (10 Dec 2026): abciximab, aducanumab, amprenavir, aprotinin, betrixaban.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-26 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ANTITHR = "High-alert medication (antithrombotic agent) [ISMP]";

FDB_M("abciximab", {
  inn: "Abciximab", atc: "B01AC13", cls: "Glycoprotein IIb/IIIa receptor antagonist (chimeric Fab)", risk: ANTITHR,
  linked: ["eptifibatide", "tirofiban", "heparin"],
  forms: ["Injection 2 mg/mL, 5 mL vial (10 mg) [FDA].", DISC],
  moa: "Binds platelet GP IIb/IIIa, blocking fibrinogen binding and aggregation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Platelet function recovers over ~48 h [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Adjunct to PCI to prevent cardiac ischaemic complications, with aspirin and heparin [FDA].", "Unstable angina not responding to therapy when PCI is planned within 24 h [FDA]."], paed: ["Not studied [FDA]."] },
  adult: [["PCI", "0.25 mg/kg IV bolus 10–60 min before PCI, then 0.125 mcg/kg/min (max 10 mcg/min) for 12 h [FDA]."], ["Unstable angina, PCI within 24 h", "0.25 mg/kg bolus, then 10 mcg/min for 18–24 h, ending 1 h after PCI [FDA]."], ["Failed PCI / serious bleeding", "Stop the infusion (and heparin for bleeding) [FDA]."]],
  paed: { tiers: ["Not studied [FDA]."], transition: "Adults.", calcNote: "Bolus only; infusion in mcg/kg/min." },
  adj: {},
  tox: { human: "Bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; platelet transfusion [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active internal bleeding; significant GI/GU bleeding within 6 weeks [FDA].", "Stroke within 2 years or with residual deficit; intracranial neoplasm, AVM or aneurysm [FDA].", "Bleeding diathesis; platelets < 100,000/µL; oral anticoagulant within 7 days unless PT ≤ 1.2× control [FDA].", "Major surgery or trauma within 6 weeks; severe uncontrolled hypertension; vasculitis [FDA].", "IV dextran before or during PCI [FDA].", "Hypersensitivity to the product or murine proteins [FDA]."],
  ae: { common: ["Bleeding, mainly in the first 36 h (major bleeding 10.6% with bolus + infusion in early trials) [FDA]."], serious: ["Major and fatal bleeding [FDA]", "Thrombocytopenia [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Platelets, haemoglobin, ACT/aPTT, access site [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "abciximab", indication_id: "bolus", label: "PCI — 0.25 mg/kg IV bolus (then infusion)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.25, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 2, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Then 0.125 mcg/kg/min (max 10 mcg/min) × 12 h", "With aspirin and heparin"], sources: ["FDA"] }
  ],
  sources: [["FDA", "REOPRO (abciximab) injection — BLA103575, label revised 2019-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/103575s5138lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "IV GP IIb/IIIa blocker for PCI — 0.25 mg/kg bolus then 0.125 mcg/kg/min (max 10 mcg/min) for 12 h.",
    adult: [{ ind: "PCI", text: "0.25 mg/kg bolus + infusion.", calc: ["bolus"] }],
    child: [{ ind: "—", text: "Not studied." }] }
});

FDB_M("aducanumab", {
  inn: "Aducanumab", atc: "N06DX03", cls: "Anti-amyloid-beta monoclonal antibody",
  linked: ["lecanemab", "donanemab", "donepezil"],
  forms: ["Injection 100 mg/mL: 170 mg/1.7 mL and 300 mg/3 mL vials [FDA].", "Withdrawn by the maker in 2024 [UNVERIFIED-KNOWLEDGE]."],
  moa: "Binds aggregated amyloid beta and reduces plaques [FDA].",
  pk: ["—"],
  ind: { adult: ["Alzheimer's disease — mild cognitive impairment or mild dementia with confirmed amyloid pathology (accelerated approval) [FDA]."], paed: ["Not applicable [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Titration (IV over ~1 h, every 4 weeks)", "Infusions 1–2: 1 mg/kg; 3–4: 3 mg/kg; 5–6: 6 mg/kg; 7 onward: 10 mg/kg [FDA]."], ["MRI", "Within 1 year before starting, then before infusions 5, 7, 9 and 12; act on ARIA by type and severity [FDA]."], ["Missed dose", "Give as soon as possible, ≥ 21 days apart [FDA]."]],
  paed: { tiers: ["Not applicable [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "mg/kg by titration step." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["ARIA-E, headache, ARIA-H microhaemorrhage and superficial siderosis, falls [FDA]."], serious: ["ARIA incl. serious intracerebral haemorrhage (boxed) [FDA]", "Higher ARIA risk in ApoE ε4 homozygotes (boxed) [FDA]", "Hypersensitivity incl. angioedema [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Brain MRI schedule; ApoE ε4 testing before start [FDA]."],
  local: notBT(),
  calc: [
    { drug: "aducanumab", indication_id: "maint", label: "Infusion 7 onward — 10 mg/kg IV every 4 weeks", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 672, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Earlier steps: 1, 3, 6 mg/kg (2 infusions each)", "Dilute in 100 mL saline; 0.2 µm filter"], sources: ["FDA"] },
    { drug: "aducanumab", indication_id: "t1", label: "Infusions 1–2 — 1 mg/kg IV", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 672, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 100, unit: "mg/mL" }], rounding: "0.1 mL", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "ADUHELM (aducanumab-avwa) injection — BLA761178, label revised 2023-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/761178s011lbl.pdf"], NEML_SRC],
  dose: { tagline: "Anti-amyloid antibody for early Alzheimer's (since withdrawn) — titrate 1 → 3 → 6 → 10 mg/kg IV every 4 weeks with MRI checks.",
    boxedTitle: "WARNING: AMYLOID RELATED IMAGING ABNORMALITIES",
    boxed: "Monoclonal antibodies directed against aggregated forms of beta amyloid, including ADUHELM, can cause amyloid related imaging abnormalities (ARIA), characterized as ARIA with edema (ARIA-E) and ARIA with hemosiderin deposition (ARIA-H). Incidence and timing of ARIA vary among treatments. ARIA usually occurs early in treatment and is usually asymptomatic, although serious and life-threatening events rarely can occur. Serious intracerebral hemorrhages, some of which have been fatal, have been observed in patients treated with this class of medications. ApoE ε4 Homozygotes: Patients who are apolipoprotein E ε4 (ApoE ε4) homozygotes (approximately 15% of Alzheimer's disease patients) treated with this class of medications, including ADUHELM, have a higher incidence of ARIA, including symptomatic, serious, and severe radiographic ARIA, compared to heterozygotes and noncarriers. Testing for ApoE ε4 status should be performed prior to initiation of treatment to inform the risk of developing ARIA. Prior to testing, prescribers should discuss with patients the risk of ARIA across genotypes and the implications of genetic testing results. Prescribers should inform patients that if genotype testing is not performed they can still be treated with ADUHELM; however, it cannot be determined if they are ApoE ε4 homozygotes and at higher risk for ARIA. Consider the benefit of ADUHELM for the treatment of Alzheimer's disease and potential risk of serious adverse events associated with ARIA when deciding to initiate treatment with ADUHELM.",
    adult: [{ ind: "Early Alzheimer's", text: "Titrate to 10 mg/kg q4w.", calc: ["t1", "maint"] }],
    child: [{ ind: "—", text: "Not applicable." }] }
});

FDB_M("amprenavir", {
  inn: "Amprenavir", atc: "J05AE05", cls: "HIV protease inhibitor",
  linked: ["fosamprenavir", "ritonavir", "darunavir"],
  forms: ["Capsules 50 mg (high vitamin E content) [FDA].", "Oral solution (separate label; propylene glycol — not under 4 y) [FDA].", DISC],
  moa: "Inhibits HIV-1 protease [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A4 substrate and inhibitor; avoid high-fat meals [FDA]."],
  ind: { adult: ["HIV-1, with other antiretrovirals [FDA]."], paed: ["From 4 y [FDA]."] },
  adult: [["HIV-1 (capsules)", "1,200 mg twice daily [FDA]."], ["With ritonavir", "1,200 mg + ritonavir 200 mg once daily, or 600 mg + ritonavir 100 mg twice daily [FDA]."], ["Liver", "Child-Pugh 5–8: 450 mg twice daily; 9–12: 300 mg twice daily [FDA]."]],
  paed: { tiers: ["13–16 y and ≥ 50 kg: 1,200 mg twice daily [FDA].", "4–12 y, or 13–16 y < 50 kg: 20 mg/kg twice daily or 15 mg/kg three times daily, max 2,400 mg/day [FDA]."], transition: "Adult dose from 50 kg.", calcNote: "mg/kg in children." },
  adj: { hepatic: "Reduce by Child-Pugh score [FDA].", other: "No extra vitamin E [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["With dihydroergotamine, ergonovine, ergotamine, methylergonovine, cisapride, pimozide, midazolam, triazolam [FDA].", "With ritonavir: also flecainide, propafenone [FDA].", "Oral solution: under 4 y and some other groups [FDA]."],
  ae: { common: ["Nausea, vomiting, diarrhoea, abdominal pain; rash in 22% [FDA]."], serious: ["Severe rash incl. Stevens–Johnson [UNVERIFIED-KNOWLEDGE]", "Hyperglycaemia, lipodystrophy [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Rash, glucose, lipids [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "amprenavir", indication_id: "adult", label: "HIV-1 — 1,200 mg twice daily", route: "PO", population: pop(156, null, 50, null),
      basis: "fixed", dose: { value: 1200, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["24 capsules per dose", "Child-Pugh 5–8: 450 mg; 9–12: 300 mg"], sources: ["FDA"] },
    { drug: "amprenavir", indication_id: "child", label: "Child 4–16 y (< 50 kg) — 20 mg/kg twice daily", route: "PO", population: pop(48, 204, null, 49.999),
      basis: "mg_per_kg", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "capsule", strength: 50, unit: "mg", whole: true }], rounding: "Nearest 50 mg capsule", flags: ["Max 2,400 mg/day", "Alternative 15 mg/kg three times daily"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AGENERASE (amprenavir) capsules — NDA021007, label revised 2005-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2005/021007s017lbl.pdf"], NEML_SRC],
  dose: { tagline: "Older HIV protease inhibitor (replaced by fosamprenavir) — 1,200 mg twice daily; child 20 mg/kg twice daily.",
    adult: [{ ind: "HIV-1", text: "1,200 mg BD.", calc: ["adult"] }],
    child: [{ ind: "4–16 y < 50 kg", text: "20 mg/kg BD.", calc: ["child"] }] }
});

FDB_M("aprotinin", {
  inn: "Aprotinin", atc: "B02AB01", cls: "Serine protease inhibitor (antifibrinolytic, bovine)",
  linked: ["tranexamic-acid", "aminocaproic-acid"],
  forms: ["Injection 10,000 KIU/mL (1.4 mg/mL), 100 and 200 mL [FDA].", DISC],
  moa: "Inhibits plasmin, kallikrein and trypsin, reducing fibrinolysis [FDA].",
  pk: ["—"],
  ind: { adult: ["Reduce blood loss and transfusion in CABG on cardiopulmonary bypass [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Regimen A (central line)", "1 mL test dose; 2 million KIU (200 mL) load; 2 million KIU pump prime; 500,000 KIU/h (50 mL/h) during surgery [FDA]."], ["Regimen B", "Half of regimen A: 1 million KIU load, 1 million KIU prime, 250,000 KIU/h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "KIU regimens — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to aprotinin [FDA]."],
  ae: { common: ["—"], serious: ["Anaphylaxis, especially on re-exposure (test dose first) [FDA]", "Renal dysfunction [UNVERIFIED-KNOWLEDGE]", "Graft thrombosis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Anaphylaxis readiness; kidney function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "TRASYLOL (aprotinin) injection — NDA020304, label (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2006/020304s009lbl.pdf"], NEML_SRC],
  dose: { tagline: "Bovine antifibrinolytic for CABG on bypass — test dose, then 2 million KIU load, pump prime and 500,000 KIU/h.",
    adult: [{ ind: "CABG", text: "Regimen A or B (KIU)." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("betrixaban", {
  inn: "Betrixaban", atc: "B01AF04", cls: "Oral factor Xa inhibitor", risk: "High-alert medication (anticoagulant) [ISMP]",
  linked: ["rivaroxaban", "apixaban", "enoxaparin"],
  forms: ["Capsules 40 mg and 80 mg [FDA].", DISC],
  moa: "Directly inhibits factor Xa [FDA].",
  pk: ["P-gp substrate; take with food [FDA]."],
  ind: { adult: ["VTE prophylaxis in adults hospitalised for acute medical illness with restricted mobility and other risks [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["VTE prophylaxis", "160 mg once, then 80 mg once daily with food for 35–42 days [FDA]."], ["P-gp inhibitors or CrCl 15–29", "80 mg once, then 40 mg daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "CrCl 15–29: 80 mg then 40 mg [FDA].", hepatic: "Avoid in moderate or severe impairment [FDA]." },
  tox: { human: "Bleeding [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Protamine, vitamin K and tranexamic acid not expected to reverse [FDA]." },
  contra: ["Active pathological bleeding [FDA].", "Severe hypersensitivity to betrixaban [FDA]."],
  ae: { common: ["Bleeding (> 5%) [FDA]."], serious: ["Spinal/epidural haematoma (boxed) [FDA]", "Serious or fatal bleeding [FDA]", "Thrombosis in triple-positive antiphospholipid syndrome [FDA]"] },
  monitor: ["Bleeding; kidney function [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "betrixaban", indication_id: "maint", label: "VTE prophylaxis — 80 mg once daily (after 160 mg first dose)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 80, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 80, unit: "mg", whole: true }], rounding: "Whole capsules",
      renal: [{ crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 40, note: "CrCl 15–29: 40 mg daily (first dose 80 mg)" }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15: no dosing in the label — not recommended without specialist advice" }],
      flags: ["First dose 160 mg", "P-gp inhibitor: 80 mg then 40 mg", "With food; 35–42 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "BEVYXXA (betrixaban) capsules — NDA208383, label revised 2020-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/208383s007lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral factor Xa inhibitor for extended VTE prophylaxis in medical inpatients — 160 mg, then 80 mg daily for 35–42 days.",
    boxedTitle: "WARNING: SPINAL/EPIDURAL HEMATOMA",
    boxed: "Epidural or spinal hematomas may occur in patients treated with betrixaban who are receiving neuraxial anesthesia or undergoing spinal puncture. The risk of these events may be increased by the use of in-dwelling epidural catheters or the concomitant use of medical products affecting hemostasis. These hematomas may result in long-term or permanent paralysis. Consider these risks when scheduling patients for spinal procedures.",
    adult: [{ ind: "VTE prophylaxis", text: "160 mg, then 80 mg daily.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"abciximab":{"IN":[["Reopro","Eli Lilly And Company","Reopro 2 Mg Injection 5 Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/reopro-2-mg-injection-5-ml-203800"]},"betrixaban":{"IN":[],"BD":[["BetriXa","Square Pharmaceuticals PLC","40 mg"]],"src":["https://medex.com.bd/brands/28628/betrixa-40-mg-capsule"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
