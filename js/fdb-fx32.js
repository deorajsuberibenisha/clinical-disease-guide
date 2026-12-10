/* Clinical Disease Guide — Drug monograph database, batch FX-32 (10 Dec 2026): simeprevir, telithromycin, teniposide, umbralisib, unoprostone.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-32 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("simeprevir", {
  inn: "Simeprevir", atc: "J05AP05", cls: "HCV NS3/4A protease inhibitor",
  linked: ["sofosbuvir", "boceprevir", "ribavirin", "peginterferon-alfa-2a"],
  forms: ["Capsules 150 mg [FDA].", DISC],
  moa: "Inhibits HCV NS3/4A protease [FDA].",
  pk: ["With food; CYP3A substrate [FDA]."],
  ind: { adult: ["Chronic HCV genotype 1 with sofosbuvir, or genotype 1/4 with peginterferon alfa + ribavirin; no or compensated cirrhosis [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["GT1 + sofosbuvir", "150 mg once daily with food: 12 weeks (no cirrhosis) or 24 weeks (Child-Pugh A) [FDA]."], ["GT1/4 + Peg-IFN + RBV", "150 mg daily for 12 weeks, then Peg-IFN + RBV for 12 or 36 more weeks [FDA]."], ["Before starting", "HBsAg/anti-HBc; Q80K screening in GT1a with Peg-IFN; LFTs [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 150 mg." },
  adj: { hepatic: "Not recommended in Child-Pugh B or C [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Contraindications of partner drugs (Peg-IFN, ribavirin — e.g. pregnancy) [FDA]."],
  ae: { common: ["With sofosbuvir: fatigue, headache, nausea. With Peg-IFN/RBV: rash incl. photosensitivity, itch, nausea [FDA]."], serious: ["HBV reactivation (boxed) [FDA]", "Hepatic decompensation and failure [FDA]", "Photosensitivity and serious rash [FDA]", "Bradycardia with amiodarone + sofosbuvir [FDA]"] },
  monitor: ["LFTs; HCV RNA [FDA]."],
  local: notBT(),
  calc: [
    { drug: "simeprevir", indication_id: "hcv", label: "HCV — 150 mg once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 150, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Never alone", "Sun protection"], sources: ["FDA"] }
  ],
  sources: [["FDA", "OLYSIO (simeprevir) capsules — NDA205123, label revised 2017-11 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/205123s014lbl.pdf"], NEML_SRC],
  dose: { tagline: "HCV protease inhibitor (superseded) — 150 mg daily with sofosbuvir or Peg-IFN/ribavirin.",
    boxedTitle: "WARNING: RISK OF HEPATITIS B VIRUS REACTIVATION IN PATIENTS COINFECTED WITH HCV AND HBV",
    boxed: "Test all patients for evidence of current or prior hepatitis B virus (HBV) infection before initiating treatment with OLYSIO. HBV reactivation has been reported in HCV/HBV coinfected patients who were undergoing or had completed treatment with HCV direct-acting antivirals and were not receiving HBV antiviral therapy. Some cases have resulted in fulminant hepatitis, hepatic failure, and death. Monitor HCV/HBV coinfected patients for hepatitis flare or HBV reactivation during HCV treatment and post-treatment follow-up. Initiate appropriate patient management for HBV infection as clinically indicated.",
    adult: [{ ind: "HCV", text: "150 mg daily.", calc: ["hcv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telithromycin", {
  inn: "Telithromycin", atc: "J01FA15", cls: "Ketolide antibacterial",
  linked: ["clarithromycin", "azithromycin", "moxifloxacin"],
  forms: ["Tablets 400 mg [FDA].", DISC],
  moa: "Binds the 50S ribosomal subunit (two domains) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Strong CYP3A4 inhibitor [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Mild–moderate community-acquired pneumonia (incl. MDR S. pneumoniae), age ≥ 18 [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["CAP", "800 mg once daily for 7–10 days, with or without food [FDA]."], ["CrCl < 30 (incl. dialysis)", "600 mg once daily; after dialysis on dialysis days [FDA]."], ["CrCl < 30 + liver impairment", "400 mg once daily [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed; renal step." },
  adj: { renal: "CrCl < 30: 600 mg (400 mg if liver impairment too) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive; ECG [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Myasthenia gravis [FDA].", "Previous hepatitis/jaundice with telithromycin or any macrolide [FDA].", "Hypersensitivity to telithromycin or macrolides [FDA].", "With cisapride or pimozide [FDA].", "With colchicine in renal or hepatic impairment [FDA]."],
  ae: { common: ["Diarrhoea, nausea, dizziness, vomiting [FDA]."], serious: ["Fatal respiratory failure in myasthenia (boxed) [FDA]", "Fatal acute liver injury [FDA]", "QTc prolongation, torsades [FDA]", "Visual disturbance, loss of consciousness [FDA]", "Toxicity with colchicine, statins, calcium-channel blockers [FDA]"] },
  monitor: ["Liver symptoms; QT risk [FDA]."],
  local: notBT(),
  calc: [
    { drug: "telithromycin", indication_id: "cap", label: "CAP — 800 mg once daily × 7–10 days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 400, unit: "mg", whole: true }], rounding: "Whole tablets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "reduce_dose", set_value: 600, note: "CrCl < 30: 600 mg daily (400 mg if also liver impairment)" }],
      flags: ["Never in myasthenia gravis"], sources: ["FDA"] }
  ],
  sources: [["FDA", "KETEK (telithromycin) tablets — NDA021144, label revised 2015-10 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/021144s019lbl.pdf"], NEML_SRC],
  dose: { tagline: "Ketolide antibiotic for community-acquired pneumonia (discontinued) — 800 mg daily for 7–10 days; never in myasthenia.",
    boxedTitle: "WARNING: CONTRAINDICATION IN MYASTHENIA GRAVIS",
    boxed: "There have been reports of fatal and life-threatening respiratory failure in patients with myasthenia gravis associated with the use of KETEK.",
    adult: [{ ind: "CAP", text: "800 mg daily × 7–10 d.", calc: ["cap"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("teniposide", {
  inn: "Teniposide", atc: "L01CB02", cls: "Podophyllotoxin topoisomerase II inhibitor", risk: ONC,
  linked: ["etoposide", "cytarabine", "vincristine"],
  forms: ["Injection 50 mg/5 mL (10 mg/mL) ampoules (polyoxyl 35 castor oil) [FDA].", DISC],
  moa: "Stabilises topoisomerase II–DNA complexes, causing strand breaks [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Not labelled for adults [UNVERIFIED-KNOWLEDGE]."], paed: ["Induction for refractory childhood ALL, with other agents [FDA]."] },
  adult: [["—", "Paediatric indication only [FDA]."]],
  paed: { tiers: ["With cytarabine: 165 mg/m² + cytarabine 300 mg/m² IV twice weekly × 8–9 doses [FDA].", "With vincristine/prednisone: 250 mg/m² + vincristine 1.5 mg/m² IV weekly × 4–8 weeks, prednisone 40 mg/m² × 28 days [FDA]."], transition: "—", calcNote: "BSA dosing — no calculator." },
  adj: { renal: "Data lacking; adjust in significant impairment [FDA].", hepatic: "Data lacking; adjust in significant impairment [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to teniposide or polyoxyl 35 castor oil [FDA]."],
  ae: { common: ["Myelosuppression, mucositis, nausea and vomiting (29%), alopecia [FDA]."], serious: ["Severe myelosuppression (boxed) [FDA]", "Hypersensitivity/anaphylaxis (boxed) [FDA]", "Hypotension with rapid infusion [FDA]", "Secondary leukaemia [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC, renal and liver tests before and during [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "VUMON (teniposide) injection — NDA020119, label 2015 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/020119s013lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "IV topoisomerase II inhibitor for refractory childhood ALL — 165–250 mg/m² in combination regimens (non-DEHP sets).",
    boxedTitle: "WARNING",
    boxed: "Teniposide injection is a cytotoxic drug which should be administered under the supervision of a qualified physician experienced in the use of cancer chemotherapeutic agents. Appropriate management of therapy and complications is possible only when adequate treatment facilities are readily available. Severe myelosuppression with resulting infection or bleeding may occur. Hypersensitivity reactions, including anaphylaxis-like symptoms, may occur with initial dosing or at repeated exposure to teniposide injection. Epinephrine, with or without corticosteroids and antihistamines, has been employed to alleviate hypersensitivity reaction symptoms.",
    adult: [{ ind: "—", text: "Paediatric use only." }],
    child: [{ ind: "Refractory ALL", text: "165 or 250 mg/m² regimens." }] }
});

FDB_M("umbralisib", {
  inn: "Umbralisib", atc: "L01EX25", cls: "PI3K-δ / CK1-ε inhibitor", risk: ONC,
  linked: ["idelalisib", "copanlisib", "zanubrutinib"],
  forms: ["Tablets 200 mg [FDA].", "Withdrawn in 2022 (excess deaths in a trial) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits PI3K-δ and casein kinase 1-ε [UNVERIFIED-KNOWLEDGE].",
  pk: ["With food [FDA]."],
  ind: { adult: ["Relapsed/refractory marginal zone lymphoma after anti-CD20 therapy; follicular lymphoma after ≥ 3 lines (accelerated approval) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["MZL / FL", "800 mg once daily with food; manage toxicity by interruption or reduction [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 800 mg." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Raised creatinine, diarrhoea–colitis, fatigue, nausea, neutropenia, transaminase rise, musculoskeletal pain, anaemia, thrombocytopenia, URTI, vomiting, abdominal pain, poor appetite, rash [FDA]."], serious: ["Serious and fatal infections [FDA]", "Neutropenia [FDA]", "Diarrhoea or non-infectious colitis [FDA]", "Hepatotoxicity; severe skin reactions; embryo-fetal toxicity [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["FBC, LFTs; infection signs [FDA]."],
  local: notBT(),
  calc: [
    { drug: "umbralisib", indication_id: "lym", label: "MZL / FL — 800 mg once daily with food", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 800, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: [], sources: ["FDA"] }
  ],
  sources: [["FDA", "UKONIQ (umbralisib) tablets — NDA213176, label 2021-02 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/213176s000lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oral PI3K-δ inhibitor for relapsed marginal zone and follicular lymphoma (withdrawn) — 800 mg once daily with food.",
    adult: [{ ind: "MZL / FL", text: "800 mg daily.", calc: ["lym"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("unoprostone", {
  inn: "Unoprostone", atc: "S01EE02", cls: "Docosanoid ocular hypotensive",
  linked: ["latanoprost", "timolol", "bimatoprost", "travoprost"],
  forms: ["Eye drops 0.15% (isopropyl) [FDA].", DISC],
  moa: "Increases aqueous outflow (BK channel activation) [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Open-angle glaucoma or ocular hypertension [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Glaucoma / OHT", "1 drop in the affected eye(s) twice daily [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Burning/stinging, dry eye, itching, longer eyelashes, injection (10–25%) [FDA]."], serious: ["Increased iris pigmentation [FDA]", "Periorbital and eyelash pigmentation [FDA]", "Worse active intraocular inflammation [FDA]"] },
  monitor: ["IOP; iris colour [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "RESCULA (unoprostone isopropyl) ophthalmic solution 0.15% — NDA021214, label 2012 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2012/021214s006s007lbl.pdf"], NEML_SRC],
  dose: { tagline: "Glaucoma eye drop — 1 drop twice daily; may darken the iris.",
    adult: [{ ind: "Glaucoma", text: "1 drop BD." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
