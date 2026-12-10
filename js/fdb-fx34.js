/* Clinical Disease Guide — Drug monograph database, batch FX-34 (10 Dec 2026): daclizumab, telaprevir, ocriplasmin, corticorelin, aminohippuric-acid.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-34 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("daclizumab", {
  inn: "Daclizumab", atc: "L04AC01", cls: "Anti-CD25 (IL-2 receptor α) monoclonal antibody",
  linked: ["natalizumab", "ocrelizumab", "alemtuzumab", "basiliximab"],
  forms: ["Injection 150 mg/mL prefilled autoinjector or syringe (SC) [FDA].", "Withdrawn worldwide in 2018 (immune encephalitis) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "Blocks CD25, modulating IL-2 signalling and expanding CD56-bright NK cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["Monthly SC dosing [FDA]."],
  ind: { adult: ["Relapsing MS, generally after inadequate response to ≥ 2 MS drugs; REMS-only [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Relapsing MS", "150 mg SC once monthly [FDA]."], ["Before each dose", "ALT/AST and bilirubin monthly, and for 6 months after the last dose [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 150 mg monthly." },
  adj: { hepatic: "Contraindicated in liver disease or ALT/AST ≥ 2 × ULN [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pre-existing hepatic disease or impairment, incl. ALT or AST ≥ 2 × ULN [FDA].", "Autoimmune hepatitis or other autoimmune liver condition [UNVERIFIED-KNOWLEDGE].", "Prior hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nasopharyngitis, URTI, rash, influenza, dermatitis, oropharyngeal pain, bronchitis, eczema, lymphadenopathy [FDA]."], serious: ["Autoimmune hepatitis and fatal liver failure (boxed) [FDA]", "Immune-mediated disorders — skin, lymphadenopathy, colitis (5% serious) (boxed) [FDA]", "Infections; depression and suicide; hypersensitivity [FDA]"] },
  monitor: ["LFTs and bilirubin monthly until 6 months after stopping; skin and bowel symptoms; mood [FDA]."],
  local: notBT(),
  calc: [
    { drug: "daclizumab", indication_id: "ms", label: "Relapsing MS — 150 mg SC once monthly", route: "SC", population: ADULT,
      basis: "fixed", dose: { value: 150, unit: "mg", per: "dose" }, interval_h: 720, caps: { max_single: 150, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 150, unit: "mg/mL" }], rounding: "Whole syringe", flags: ["LFTs before every dose"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZINBRYTA (daclizumab) injection — BLA761029, label revised 2017-08 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/761029s007lbl.pdf"], NEML_SRC],
  dose: { tagline: "Monthly SC antibody for relapsing MS (withdrawn 2018) — 150 mg once monthly; liver tests before every dose.",
    boxedTitle: "WARNING: HEPATIC INJURY INCLUDING AUTOIMMUNE HEPATITIS and OTHER IMMUNE-MEDIATED DISORDERS",
    boxed: "Hepatic Injury Including Autoimmune Hepatitis: ZINBRYTA can cause severe liver injury, including autoimmune hepatitis and liver failure. Fatal cases have occurred. Liver injury, including autoimmune hepatitis and acute liver failure, can occur at any time during treatment with ZINBRYTA, with cases reported up to 5 months after the last dose of ZINBRYTA. ZINBRYTA is contraindicated in patients with pre-existing hepatic disease or hepatic impairment. Prior to starting ZINBRYTA, obtain serum transaminases (ALT and AST) and bilirubin levels. Test transaminase levels and total bilirubin monthly and assess before the next dose of ZINBRYTA. Follow transaminase levels and total bilirubin monthly for 6 months after the last dose of ZINBRYTA. In case of elevation in transaminases or total bilirubin, treatment interruption or discontinuation may be required. Other Immune-Mediated Disorders: In addition to autoimmune hepatitis, a variety of immune-mediated disorders including skin reactions, lymphadenopathy, non-infectious colitis, and other serious conditions can occur in patients treated with ZINBRYTA. Overall, serious immune-mediated disorders were observed in 5% of patients treated with ZINBRYTA. If a patient develops a serious immune-mediated disorder, consider stopping ZINBRYTA and refer the patient to a specialist to ensure comprehensive diagnostic evaluation and appropriate treatment. Some patients required systemic corticosteroids or other immunosuppressant treatment for autoimmune hepatitis or other immune-mediated disorders and continued this treatment after the last dose of ZINBRYTA. Because of the risks of hepatic injury, including autoimmune hepatitis, and other immune-mediated disorders, ZINBRYTA is available only through a restricted program under a Risk Evaluation and Mitigation Strategy (REMS) called the ZINBRYTA REMS Program.",
    adult: [{ ind: "Relapsing MS", text: "150 mg SC monthly.", calc: ["ms"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("telaprevir", {
  inn: "Telaprevir", atc: "J05AP02", cls: "HCV NS3/4A protease inhibitor",
  linked: ["boceprevir", "simeprevir", "ribavirin", "peginterferon-alfa-2a"],
  forms: ["Tablets 375 mg [FDA].", DISC],
  moa: "Inhibits HCV NS3/4A protease [FDA].",
  pk: ["Take with food (not low-fat) [FDA].", "Strong CYP3A inhibitor [FDA]."],
  ind: { adult: ["Genotype 1 chronic HCV with compensated liver disease, with peginterferon alfa + ribavirin [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["HCV GT1", "1125 mg twice daily (10–14 h apart) with food, with Peg-IFN + RBV for 12 weeks, then Peg-IFN + RBV alone per response [FDA]."], ["Dose reduction", "Never reduce the telaprevir dose; stop it for serious toxicity [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Fixed 1125 mg BD." },
  adj: { hepatic: "Not recommended for Child-Pugh ≥ 7 (B or C) [FDA]." },
  tox: { human: "—", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["All contraindications of Peg-IFN and ribavirin [FDA].", "Pregnancy, or a male whose partner is pregnant [FDA].", "With drugs highly dependent on CYP3A or strong CYP3A inducers [FDA]."],
  ae: { common: ["Rash, itch, anaemia, nausea, haemorrhoids, diarrhoea, anorectal discomfort, taste change, fatigue, vomiting, anal itch [FDA]."], serious: ["SJS, DRESS, TEN — fatal (boxed) [FDA]", "Anaemia [FDA]"] },
  monitor: ["Hb, HCV RNA at weeks 4 and 12; rash [FDA]."],
  local: notBT(),
  calc: [
    { drug: "telaprevir", indication_id: "hcv", label: "HCV GT1 — 1125 mg twice daily with food × 12 weeks", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1125, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_single: 1125, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 375, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Never alone — with Peg-IFN + ribavirin", "Stop all three for serious rash"], sources: ["FDA"] }
  ],
  sources: [["FDA", "INCIVEK (telaprevir) tablets — NDA201917, label revised 2013-10 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2013/201917s010lbl.pdf"], NEML_SRC],
  dose: { tagline: "First-wave HCV protease inhibitor (superseded) — 1125 mg twice daily with food for 12 weeks, with Peg-IFN/ribavirin.",
    boxedTitle: "WARNING: SERIOUS SKIN REACTIONS",
    boxed: "Fatal and non-fatal serious skin reactions, including Stevens Johnson Syndrome (SJS), Drug Reaction with Eosinophilia and Systemic Symptoms (DRESS), and Toxic Epidermal Necrolysis (TEN), have been reported in patients treated with INCIVEK combination treatment. Fatal cases have been reported in patients with progressive rash and systemic symptoms who continued to receive INCIVEK combination treatment after a serious skin reaction was identified. For serious skin reactions, including rash with systemic symptoms or a progressive severe rash, INCIVEK, peginterferon alfa, and ribavirin must be discontinued immediately. Discontinuing other medications known to be associated with serious skin reactions should be considered. Patients should be promptly referred for urgent medical care.",
    adult: [{ ind: "HCV GT1", text: "1125 mg BD × 12 wk.", calc: ["hcv"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ocriplasmin", {
  inn: "Ocriplasmin", atc: "S01XA22", cls: "Recombinant proteolytic enzyme (intravitreal)",
  linked: ["ranibizumab", "aflibercept"],
  forms: ["Intravitreal injection 0.375 mg/0.3 mL (1.25 mg/mL) vial [FDA]."],
  moa: "Truncated plasmin that cleaves fibronectin and laminin at the vitreoretinal interface [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Symptomatic vitreomacular adhesion [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["VMA", "0.125 mg (0.1 mL) intravitreal once, single dose, to the affected eye; no dilution [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Single intravitreal dose — no calculator." },
  adj: {},
  tox: { human: "—", animal: LD, manage: "—" },
  contra: ["None [FDA]."],
  ae: { common: ["Floaters, conjunctival haemorrhage, eye pain, photopsia, blurred vision, macular hole, reduced acuity, retinal oedema (≥ 5%) [FDA]."], serious: ["Vision loss from progression with traction [FDA]", "Endophthalmitis, intraocular haemorrhage, raised IOP [FDA]", "Lens subluxation [FDA]"] },
  monitor: ["Vision; report symptoms promptly [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "JETREA (ocriplasmin) intravitreal injection — BLA125422, label 2017 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/125422s038lbl.pdf"], NEML_SRC],
  dose: { tagline: "Single intravitreal enzyme injection for symptomatic vitreomacular adhesion — 0.125 mg once.",
    adult: [{ ind: "VMA", text: "0.125 mg once." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("corticorelin", {
  inn: "Corticorelin (ovine triflutate)", atc: "V04CD04", cls: "Diagnostic CRH analogue",
  linked: ["tetracosactide", "metyrapone"],
  forms: ["Powder for injection 100 mcg vial; reconstitute with 2 mL saline — do not shake [FDA]."],
  moa: "Stimulates pituitary ACTH release [FDA].",
  pk: ["ACTH peaks 15–60 min; cortisol 30–120 min [FDA]."],
  ind: { adult: ["Differentiating pituitary from ectopic ACTH production in ACTH-dependent Cushing's syndrome [UNVERIFIED-KNOWLEDGE]."], paed: ["Limited data; 1 mcg/kg used [FDA]."] },
  adult: [["CRH test", "1 mcg/kg IV over 30 s; blood ACTH (and cortisol) at 15, 30, 60 min; doses above 1 mcg/kg not recommended [FDA]."], ["Repeat", "Same time of day as the first test [FDA]."]],
  paed: { tiers: ["Few tests; 1 mcg/kg was used [FDA]."], transition: "Same.", calcNote: "1 mcg/kg once." },
  adj: {},
  tox: { human: "> 3–5 mcg/kg: prolonged flushing, tachycardia, hypotension; rarely loss of consciousness, asystole [FDA].", animal: LD, manage: "Symptomatic [FDA]." },
  contra: ["Hypersensitivity to ovine corticorelin or excipients [FDA]."],
  ae: { common: ["Flushing of face, neck, chest; urge to take a deep breath [FDA]."], serious: ["Hypersensitivity: dyspnoea, wheeze, urticaria, angioedema [FDA]", "Tachycardia, hypotension at higher doses [FDA]"] },
  monitor: ["BP and pulse during the test [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "corticorelin", indication_id: "test", label: "CRH stimulation test — 1 mcg/kg IV over 30 s (once)", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 1, unit: "mcg", per: "dose" }, interval_h: null, caps: { max_single: 100, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mcg/mL" }], rounding: "0.1 mL", flags: ["Not above 1 mcg/kg", "Label also lists 100 mcg per patient"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ACTHREL (corticorelin ovine triflutate) for injection — NDA020162, label 2015 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2015/020162s010lbl.pdf"], NEML_SRC],
  dose: { tagline: "Diagnostic CRH test for Cushing's — 1 mcg/kg IV over 30 s, ACTH at 15, 30, 60 min.",
    adult: [{ ind: "CRH test", text: "1 mcg/kg IV once.", calc: ["test"] }],
    child: [{ ind: "CRH test", text: "1 mcg/kg (limited data).", calc: ["test"] }] }
});

FDB_M("aminohippuric-acid", {
  inn: "Aminohippuric acid (PAH)", atc: "V04CH30", cls: "Diagnostic agent (renal plasma flow)",
  linked: ["iohexol"],
  forms: ["Aminohippurate sodium 20% (200 mg/mL) injection, 10 mL vial; latex stopper [FDA]."],
  moa: "Filtered and secreted so completely that its clearance approximates effective renal plasma flow [FDA].",
  pk: ["Renal clearance [FDA]."],
  ind: { adult: ["Estimating effective renal plasma flow (ERPF); measuring tubular secretory capacity (TmPAH) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["ERPF", "Priming 6–10 mg/kg IV, then infusion 10–24 mg/min to hold plasma PAH at 2 mg/100 mL [FDA]."], ["TmPAH (research)", "Plasma 40–60 mg/100 mL; infuse slowly [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Priming dose only; infusion rate fixed." },
  adj: {},
  tox: { human: "—", animal: "IV LD50 in female mice 7.22 g/kg [FDA].", manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to the product or components [FDA]."],
  ae: { common: ["Warmth, urge to urinate or defecate, flushing, tingling, nausea, vomiting, cramps [FDA]."], serious: ["Anaphylaxis, angioedema [FDA]", "Heart failure from volume in low cardiac reserve [FDA]"] },
  monitor: ["Observe for reactions throughout [FDA]."],
  local: notBT(),
  calc: [
    { drug: "aminohippuric-acid", indication_id: "prime", label: "ERPF — priming 6–10 mg/kg IV (then 10–24 mg/min infusion)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 6, value_max: 10, unit: "mg", per: "dose" }, interval_h: null, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 200, unit: "mg/mL" }], rounding: "0.1 mL", flags: ["Infusion 10–24 mg/min after the prime"], sources: ["FDA"] }
  ],
  sources: [["FDA", "AMINOHIPPURATE SODIUM 'PAH' injection — NDA005619, label 2011 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2011/005619s021lbl.pdf"], NEML_SRC],
  dose: { tagline: "Renal plasma flow test agent — prime 6–10 mg/kg IV, then 10–24 mg/min infusion.",
    adult: [{ ind: "ERPF", text: "6–10 mg/kg prime.", calc: ["prime"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
