/* Clinical Disease Guide — Drug monograph database, batch CU-133 (13 Dec 2026): see FDB_M records below — contraceptive gel, thyroid extract, HAE, depot penicillin and acne combination.
   Sources: current FDA labels (DailyMed set IDs) and WHO guidance where no FDA label exists; shown in the A–Z via fdbExtra.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-133 scope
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
const ONC = "High-alert — antineoplastic agents are on the ISMP list of high-alert medications [ISMP]";
const RADIO = "Radiopharmaceutical — trained staff and radiation safety";
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

const OPI = "High-alert — opioids are on the ISMP list of high-alert medications [ISMP]";
const INS = "High-alert — insulin is on the ISMP list of high-alert medications [ISMP]";
const COMBO = "Fixed-dose combination — see the single-ingredient monographs for full detail of each component.";

const WHO_MAL = ["WHO-GL", "WHO guidelines for malaria — WHO, 2025 (MAGICapp; incl. Annex: dosing of ACTs by body weight)", "https://www.who.int/publications/i/item/guidelines-for-malaria"];
const WHO_HIV = ["WHO-GL", "Consolidated guidelines on HIV prevention, testing, treatment, service delivery and monitoring — WHO, 2021 (with 2025 updates)", "https://www.who.int/publications/i/item/9789240031593"];
const OTC = "OTC monograph product — label 'Drug Facts'; many brands.";

FDB_M("lactic-acid-citric-acid-potassium-bitartrate", {
  inn: "Lactic acid + citric acid + potassium bitartrate vaginal gel (Phexxi)", atc: "G02BB02", cls: "Non-hormonal vaginal contraceptive (pH modulator)", risk: "Standard",
  linked: ["ethinylestradiol-levonorgestrel", "levonorgestrel"],
  forms: ["Vaginal gel 5 g pre-filled applicator: lactic acid 90 mg + citric acid 50 mg + potassium bitartrate 20 mg (1.8% / 1% / 0.4%) [FDA]."],
  moa: "Keeps vaginal pH acidic (3.5–4.5) in the presence of alkaline semen, reducing sperm motility [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally; apply up to 1 h before each act of intercourse [FDA]."],
  ind: { adult: ["On-demand prevention of pregnancy in females of reproductive potential [FDA]. Not effective when used after intercourse [FDA]."], paed: ["Post-menarchal females: expected same efficacy [FDA]."] },
  adult: [["Contraception", "1 applicator (5 g) vaginally immediately before or up to 1 h before each act of intercourse; another dose for each further act within/after 1 h [FDA]."]],
  paed: { tiers: ["Post-menarche: as adults [FDA].", "Pre-menarche: not indicated [FDA]."], transition: "Same.", calcNote: "Fixed dose; no calculator." },
  adj: { other: "Can be used with hormonal contraceptives, condoms and diaphragms; avoid with vaginal rings [FDA]." },
  tox: { human: "Local irritation only [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop use; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None listed on the label [FDA]. Avoid in recurrent UTI or urinary-tract abnormalities [FDA]."],
  ae: { common: ["Vulvovaginal burning, itching, discomfort; vaginal candidiasis; UTI; bacterial vaginosis; discharge; dysuria [FDA].", "Partner: local discomfort [FDA]."], serious: ["Cystitis and pyelonephritis [FDA]"] },
  monitor: ["Urinary symptoms [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("PHEXXI (lactic acid, citric acid, and potassium bitartrate) vaginal gel — Rx", "173ff411-7227-47b0-94dc-844e1ebaf14e", "2023-11-21"), NEML_SRC],
  dose: { tagline: "Phexxi gel — 1 applicator (5 g) vaginally up to 1 h before each act of intercourse.",
    adult: [{ ind: "Contraception", text: "5 g vaginally ≤ 1 h before each act." }],
    child: [{ ind: "Post-menarche", text: "As adults." }] }
});

FDB_M("thyroid-desiccated", {
  inn: "Thyroid, desiccated (porcine thyroid extract; Armour Thyroid-type)", atc: "H03AA05", cls: "Thyroid hormone (T4 + T3)", risk: "Moderate",
  linked: ["levothyroxine", "liothyronine"],
  forms: ["Tablets 15–300 mg [UNVERIFIED-KNOWLEDGE]; each grain provides levothyroxine 38 µg + liothyronine 9 µg [FDA]. 1 grain ≈ 60 mg [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces thyroid hormones T4 and T3 [FDA].",
  pk: ["Oral; T3 is about four times as potent as T4 per microgram [FDA]."],
  ind: { adult: ["Hypothyroidism of any cause (except transient recovery-phase thyroiditis) [FDA].", "TSH suppression in thyroid nodules/goitre and thyroid cancer [FDA]."], paed: ["Congenital and acquired hypothyroidism [FDA]."] },
  adult: [["Hypothyroidism", "Start 30 mg daily; increase by 15 mg every 2–3 weeks. Usual maintenance 60–120 mg/day [FDA]."],
    ["Long-standing myxoedema / heart disease", "Start 15 mg/day with extreme caution; reduce if angina appears [FDA]."]],
  paed: { tiers: ["0–6 months: 15–30 mg/day (4.8–6 mg/kg) [FDA].", "6–12 months: 30–45 mg/day (3.6–4.8 mg/kg) [FDA].", "1–5 years: 45–60 mg/day (3–3.6 mg/kg) [FDA].", "6–12 years: 60–90 mg/day (2.4–3 mg/kg) [FDA].", "> 12 years: > 90 mg/day (1.2–1.8 mg/kg) [FDA]."], transition: "Adult dosing when growth complete.", calcNote: "Label age table; levothyroxine is preferred [UNVERIFIED-KNOWLEDGE]." },
  adj: { other: "Elderly or cardiac disease: low start, slow titration [FDA]. Biotin supplements interfere with TSH/T4 assays — stop 2 days before testing [FDA]." },
  tox: { human: "Thyrotoxicosis: palpitations, arrhythmias, angina, tremor, sweating, weight loss; large doses can be fatal, especially with sympathomimetic amines [FDA].", animal: LD, manage: "Stop drug; β-blocker; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Uncorrected adrenal insufficiency [FDA].", "Untreated thyrotoxicosis [FDA].", "Hypersensitivity to constituents [FDA]."],
  ae: { common: ["Rare except signs of over-replacement [FDA]."], serious: ["Must not be used for obesity or weight loss — large doses toxic (boxed warning) [FDA]", "Angina, arrhythmia in heart disease [FDA]"] },
  monitor: ["TSH and T4 (and T3) after 2–3 weeks and at dose changes; then periodically [FDA]."],
  local: notBT("The NEML lists levothyroxine, which is preferred [BT-NEML]."),
  calc: [],
  sources: [FDA("Armour Thyroid (thyroid tablets, USP; unapproved pre-1938 drug) — Rx", "7a44b924-7545-4809-98ac-da207e0881ae", "2026-07-21"), NEML_SRC],
  boxed: "Drugs with thyroid hormone activity, alone or together with other therapeutic agents, have been used for the treatment of obesity. In euthyroid patients, doses within the range of daily hormonal requirements are ineffective for weight reduction. Larger doses may produce serious or even life-threatening manifestations of toxicity, particularly when given in association with sympathomimetic amines such as those used for their anorectic effects. [FDA]",
  dose: { tagline: "Desiccated thyroid — start 30 mg daily, +15 mg every 2–3 weeks; usual 60–120 mg/day (15 mg start if heart disease).",
    adult: [{ ind: "Hypothyroidism", text: "30 mg/day → usual 60–120 mg/day." }],
    child: [{ ind: "Congenital hypothyroidism", text: "0–6 months 15–30 mg/day; 1–5 years 45–60 mg/day (label table)." }] }
});

FDB_M("c1-esterase-inhibitor-recombinant", {
  inn: "C1 esterase inhibitor, recombinant (conestat alfa; Ruconest)", atc: "B06AC04", cls: "Complement C1 inhibitor (from transgenic rabbits)", risk: "High",
  linked: ["c1-esterase-inhibitor-human", "icatibant", "ecallantide", "lanadelumab"],
  forms: ["Powder 2100 U per vial for reconstitution (150 U/mL) [FDA]."],
  moa: "Restores C1-inhibitor activity, blocking complement and contact (kallikrein–bradykinin) activation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Slow IV injection over about 5 min; short half-life (about 2–3 h) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acute attacks of hereditary angioedema in adults and adolescents [FDA]. Effectiveness not established for laryngeal attacks [FDA]."], paed: ["Adolescents 13–17 years [FDA]."] },
  adult: [["Acute HAE attack", "50 U/kg slow IV over about 5 min (< 84 kg: volume in mL = weight ÷ 3); ≥ 84 kg: 4200 U (2 vials, 28 mL). Second dose allowed if symptoms persist; max 4200 U per dose and 2 doses per 24 h [FDA]."]],
  paed: { tiers: ["13–17 years: as adults [FDA].", "< 13 years: not established [FDA]."], transition: "Adult dosing from 13 years.", calcNote: "50 U/kg, max 4200 U per dose." },
  adj: { other: "Patients with thrombosis risk factors: monitor [FDA]." },
  tox: { human: "No overdose data [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Known or suspected allergy to rabbits or rabbit-derived products [FDA].", "History of life-threatening immediate hypersensitivity to C1-inhibitor products [FDA]."],
  ae: { common: ["Headache, nausea, diarrhoea [FDA]."], serious: ["Anaphylaxis [FDA]", "Arterial and venous thromboembolism [FDA]"] },
  monitor: ["Hypersensitivity during and after infusion; thrombosis risk [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("RUCONEST (C1 esterase inhibitor [recombinant]) for injection 2100 U — Rx", "66d3fecb-32a4-7781-e053-2a91aa0a83ca", "2020-04-30"), NEML_SRC],
  dose: { tagline: "Ruconest — 50 U/kg slow IV (max 4200 U), may repeat once; max 2 doses/24 h.",
    adult: [{ ind: "Acute HAE attack", text: "50 U/kg IV over 5 min; ≥ 84 kg: 4200 U." }],
    child: [{ ind: "13–17 years", text: "As adults." }] }
});

FDB_M("benzathine-procaine-benzylpenicillin", {
  inn: "Benzathine benzylpenicillin + procaine benzylpenicillin 900,000/300,000 units (Bicillin C-R 900/300)", atc: "J01CE30", cls: "Long-acting depot penicillin combination", risk: "High",
  linked: ["benzathine-benzylpenicillin", "procaine-benzylpenicillin", "benzylpenicillin"],
  forms: ["Prefilled syringe 2 mL: penicillin G benzathine 900,000 units + penicillin G procaine 300,000 units (total 1,200,000 units) [FDA]."],
  moa: "Bactericidal cell-wall synthesis inhibition; procaine salt gives earlier levels, benzathine prolonged low levels [UNVERIFIED-KNOWLEDGE].",
  pk: ["Deep IM only (buttock or ventrogluteal; mid-lateral thigh in small children) [FDA]."],
  ind: { adult: ["Moderately severe infections due to penicillin-G-susceptible streptococci (group A upper respiratory, skin/soft tissue, scarlet fever, erysipelas) and pneumococci (except meningitis) [FDA]. Not for syphilis [UNVERIFIED-KNOWLEDGE]."], paed: ["Mainly paediatric use for group A streptococcal infection [FDA]."] },
  adult: [["Pneumococcal infection (not meningitis)", "1 syringe deep IM, repeated every 2–3 days until afebrile for 48 h [FDA]."]],
  paed: { tiers: ["Group A streptococcal infection: a single injection is usually enough in children [FDA]."], transition: "Adult regimens use other Bicillin C-R strengths [UNVERIFIED-KNOWLEDGE].", calcNote: "Fixed syringe; no calculator." },
  adj: { other: "Never IV — cardiorespiratory arrest and death (boxed warning) [FDA]. Avoid anterolateral thigh [FDA]." },
  tox: { human: "Procaine reactions (anxiety, hallucinations, seizures) on accidental IV injection [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Previous hypersensitivity to any penicillin or to procaine [FDA]."],
  ae: { common: ["Injection-site pain, hypersensitivity rashes [FDA]."], serious: ["Inadvertent IV/intra-arterial injection: arrest, gangrene, transverse myelitis [FDA]", "Anaphylaxis [FDA]", "Jarisch–Herxheimer reaction [UNVERIFIED-KNOWLEDGE]", "C. difficile diarrhoea [FDA]"] },
  monitor: ["Observe 30 min after injection for anaphylaxis [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("The NEML lists benzathine benzylpenicillin alone [BT-NEML]."),
  calc: [],
  sources: [FDA("BICILLIN C-R 900/300 (penicillin G benzathine and penicillin G procaine injectable suspension) — Rx", "ba7b9199-4710-4189-a85d-77ed75befe4d", "2026-07-21"), NEML_SRC],
  boxed: "WARNING: NOT FOR INTRAVENOUS USE. DO NOT INJECT INTRAVENOUSLY OR ADMIX WITH OTHER INTRAVENOUS SOLUTIONS. THERE HAVE BEEN REPORTS OF INADVERTENT INTRAVENOUS ADMINISTRATION OF PENICILLIN G BENZATHINE WHICH HAS BEEN ASSOCIATED WITH CARDIORESPIRATORY ARREST AND DEATH. Prior to administration of this drug, carefully read the WARNINGS, ADVERSE REACTIONS, and DOSAGE AND ADMINISTRATION sections of the labeling. [FDA]",
  dose: { tagline: "Bicillin C-R 900/300 — deep IM only; single injection for paediatric group A strep; NEVER IV.",
    adult: [{ ind: "Pneumococcal (not meningitis)", text: "1 syringe IM every 2–3 days until afebrile 48 h." }],
    child: [{ ind: "Group A streptococcus", text: "Single deep IM injection." }] }
});

FDB_M("sulfacetamide-sulfur", {
  inn: "Sulfacetamide sodium 10% + sulfur 5% (topical)", atc: "D10AF", cls: "Topical sulfonamide + keratolytic", risk: "Standard",
  linked: ["sulfacetamide", "metronidazole", "azelaic-acid"],
  forms: ["Cream/lotion/wash: sulfacetamide sodium 100 mg + colloidal sulfur 50 mg per g [FDA]."],
  moa: "Sulfacetamide is bacteriostatic (folate synthesis); sulfur is keratolytic and antimicrobial [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical; minimal absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Acne vulgaris, acne rosacea, seborrhoeic dermatitis [FDA]."], paed: ["Not established < 12 years [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Acne / rosacea / seborrhoeic dermatitis", "Cleanse, then apply a thin layer 1–3 times daily [FDA]."]],
  paed: { tiers: ["< 12 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adult use from 12 years.", calcNote: "Topical; no calculator." },
  adj: { renal: "Do not use in kidney disease [FDA]." },
  tox: { human: "Not expected topically [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Wash off [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to sulfonamides, sulfur or any ingredient [FDA].", "Kidney disease [FDA]."],
  ae: { common: ["Local irritation, dryness, sulfur odour [UNVERIFIED-KNOWLEDGE]."], serious: ["Stevens–Johnson syndrome [FDA]", "Drug-induced lupus (one fatal case) [FDA]"] },
  monitor: ["Stop if rash or irritation spreads [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("Sodium sulfacetamide 10% and sulfur 5% (topical; unapproved drug) — Rx", "02acb079-f3b3-49f2-b1d9-4fc1553f72a9", "2026-12-03"), NEML_SRC],
  dose: { tagline: "Sulfacetamide 10% / sulfur 5% — thin layer 1–3 times daily for acne, rosacea, seborrhoeic dermatitis.",
    adult: [{ ind: "Acne / rosacea", text: "Thin layer 1–3 times daily." }],
    child: [{ ind: "< 12 years", text: "Not established." }] }
});

/*NEXT*/
})();
