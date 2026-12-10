/* Clinical Disease Guide — Drug monograph database, batch FX-13 (10 Dec 2026): tofersen, vestronidase-alfa, taliglucerase-alfa, talimogene-laherparepvec, tisagenlecleucel.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-13 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ONC = "High-alert medication (antineoplastic agent) [ISMP]";

FDB_M("tofersen", {
  inn: "Tofersen", atc: "N07XX22", cls: "Antisense oligonucleotide targeting SOD1 mRNA",
  linked: ["riluzole", "edaravone"],
  forms: ["Intrathecal injection 100 mg/15 mL (6.7 mg/mL) vial [FDA]."],
  moa: "Binds SOD1 mRNA, causing its degradation and reducing SOD1 protein [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effective CSF half-life about 4 weeks [FDA]."],
  ind: { adult: ["ALS with a SOD1 mutation (accelerated approval, based on lower plasma NfL) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["SOD1-ALS", "100 mg (15 mL) intrathecal bolus over 1–3 min: 3 loading doses 14 days apart, then every 28 days [FDA]."], ["Procedure", "Remove about 10 mL CSF first; use within 4 h of drawing up [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed 100 mg intrathecal." },
  adj: { other: "Monitor for myelitis, raised intracranial pressure and aseptic meningitis [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pain, fatigue, arthralgia, raised CSF white cells, myalgia [FDA]."], serious: ["Myelitis and radiculitis [FDA]", "Papilloedema and raised intracranial pressure [FDA]", "Aseptic meningitis [FDA]"] },
  monitor: ["Neurological symptoms; headache, visual change [FDA]."],
  local: notBT("Riluzole is the usual ALS drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tofersen", indication_id: "adult", label: "SOD1-ALS — 100 mg intrathecal every 28 days (after 3 loading doses)", route: "IT", population: ADULT,
      basis: "fixed", dose: { value: 100, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 100, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 6.6667, unit: "mg/mL" }], rounding: "Whole 15 mL vial (100 mg/15 mL)", flags: ["Loading: 3 doses 14 days apart", "Intrathecal only"], sources: ["FDA"] }
  ],
  sources: [["FDA", "QALSODY (tofersen) injection, for intrathecal use — Biogen (NDA215887), label effective 2026-10-23", CU_DM("81356b45-1cb7-4eef-88ea-e44cc18b47c5")], NEML_SRC],
  dose: { tagline: "Intrathecal antisense drug for SOD1-mutation ALS — 100 mg × 3 loading doses 2 weeks apart, then every 4 weeks.",
    adult: [{ ind: "SOD1-ALS", text: "100 mg IT, loading then every 28 days.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("vestronidase-alfa", {
  inn: "Vestronidase alfa", atc: "A16AB18", cls: "Enzyme replacement (recombinant beta-glucuronidase)",
  linked: ["laronidase", "idursulfase"],
  forms: ["Injection 10 mg/5 mL (2 mg/mL) vial [FDA]."],
  moa: "Replaces deficient beta-glucuronidase, clearing stored glycosaminoglycans [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life about 2.3 h [FDA]."],
  ind: { adult: ["Mucopolysaccharidosis VII (Sly syndrome); CNS effect unknown [FDA]."], paed: ["MPS VII in children [FDA]."] },
  adult: [["MPS VII", "4 mg/kg IV every 2 weeks over about 4 h (2.5% of volume in hour 1, rest over 3 h) [FDA]."], ["Premedication", "Non-sedating antihistamine ± antipyretic 30–60 min before [FDA]."]],
  paed: { tiers: ["Same 4 mg/kg every 2 weeks [FDA]."], transition: "Same.", calcNote: "4 mg/kg." },
  adj: { other: "Observe 60 min after each infusion [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Infusion-site extravasation, diarrhoea, rash, anaphylaxis, infusion-site swelling, peripheral swelling, itch [FDA]."], serious: ["Anaphylaxis, even with the first dose (boxed) [FDA]"] },
  monitor: ["During and 60 min after each infusion [FDA]."],
  local: notBT(),
  calc: [
    { drug: "vestronidase-alfa", indication_id: "all", label: "MPS VII — 4 mg/kg IV every 2 weeks", route: "IV", population: pop(null, null, null, null),
      basis: "mg_per_kg", dose: { value: 4, unit: "mg", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 2, unit: "mg/mL" }], rounding: "Nearest 0.1 mL", flags: ["Premedicate", "Observe 60 min after"], sources: ["FDA"] }
  ],
  sources: [["FDA", "MEPSEVII (vestronidase alfa-vjbk) injection — Ultragenyx (BLA761047), label effective 2026-11-23", CU_DM("925d4e21-fd98-474d-a34d-a0b3558ed750")], NEML_SRC],
  dose: { tagline: "Enzyme replacement for MPS VII (Sly syndrome) — 4 mg/kg IV every 2 weeks.",
    boxedTitle: "WARNING: ANAPHYLAXIS",
    boxed: "Anaphylaxis has occurred with MEPSEVII administration, as early as the first dose, therefore appropriate medical support should be readily available when MEPSEVII is administered. Closely observe patients during and for 60 minutes after MEPSEVII infusion. Immediately discontinue the MEPSEVII infusion if the patient experiences anaphylaxis.",
    adult: [{ ind: "MPS VII", text: "4 mg/kg every 2 weeks.", calc: ["all"] }],
    child: [{ ind: "MPS VII", text: "4 mg/kg every 2 weeks.", calc: ["all"] }] }
});

FDB_M("taliglucerase-alfa", {
  inn: "Taliglucerase alfa", atc: "A16AB11", cls: "Enzyme replacement (plant-cell glucocerebrosidase)",
  linked: ["imiglucerase", "velaglucerase-alfa", "eliglustat"],
  forms: ["Powder for infusion 200 units vial [FDA]."],
  moa: "Replaces glucocerebrosidase, reducing glucocerebroside in macrophages [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Type 1 Gaucher disease [FDA]."], paed: ["Type 1 Gaucher disease from 4 years [FDA]."] },
  adult: [["Treatment-naïve", "60 units/kg IV every other week over 60–120 min [FDA]."], ["Switching from imiglucerase", "Same units/kg as the imiglucerase dose, every other week [FDA]."]],
  paed: { tiers: ["≥ 4 years: same as adults [FDA]."], transition: "Same.", calcNote: "60 units/kg." },
  adj: { other: "Start in a setting able to manage anaphylaxis [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Headache, arthralgia, fatigue, nausea, dizziness, abdominal pain, itch, flushing, vomiting, urticaria [FDA]."], serious: ["Hypersensitivity incl. anaphylaxis (boxed) [FDA]"] },
  monitor: ["Hb, platelets, spleen/liver size [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "taliglucerase-alfa", indication_id: "all", label: "Gaucher type 1 — 60 units/kg IV every other week", route: "IV", population: pop(48, null, null, null),
      basis: "mg_per_kg", dose: { value: 60, unit: "units", per: "dose" }, interval_h: 336, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "200-unit vials; prepare per label", flags: ["Units — not mg", "Switching: same units/kg as imiglucerase"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ELELYSO (taliglucerase alfa) for injection — Pfizer (BLA022458), label effective 2025-12-29", CU_DM("fa3cbd5d-677c-4b19-9032-d9182cb69a83")], NEML_SRC],
  dose: { tagline: "Enzyme replacement for type 1 Gaucher disease (≥ 4 y) — 60 units/kg IV every other week.",
    boxedTitle: "WARNING: HYPERSENSITIVITY REACTIONS INCLUDING ANAPHYLAXIS",
    boxed: "Patients treated with enzyme replacement therapies have experienced life‑threatening hypersensitivity reactions, including anaphylaxis. Anaphylaxis has occurred during the early course of enzyme replacement therapy and after extended duration of therapy. Initiate ELELYSO in a healthcare setting with appropriate medical monitoring and support measures, including access to cardiopulmonary resuscitation equipment. If a severe hypersensitivity reaction (e.g., anaphylaxis) occurs, discontinue ELELYSO and immediately initiate appropriate medical treatment, including use of epinephrine. Inform patients of the symptoms of life‑threatening hypersensitivity reactions, including anaphylaxis and to seek immediate medical care should symptoms occur.",
    adult: [{ ind: "Gaucher type 1", text: "60 units/kg every other week.", calc: ["all"] }],
    child: [{ ind: "≥ 4 years", text: "60 units/kg every other week.", calc: ["all"] }] }
});

FDB_M("talimogene-laherparepvec", {
  inn: "Talimogene laherparepvec", atc: "L01XL02", cls: "Oncolytic herpes simplex virus (live, modified)", risk: ONC,
  linked: ["nivolumab"],
  forms: ["1 mL vials: 10⁶ PFU/mL (initial dose, light green cap) and 10⁸ PFU/mL (later doses, royal blue cap) [FDA]."],
  moa: "Replicates in tumour cells causing lysis and releases GM-CSF to stimulate anti-tumour immunity [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Local treatment of unresectable cutaneous, subcutaneous and nodal melanoma recurrent after surgery; no proven survival or visceral benefit [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Melanoma (intralesional)", "Initial: up to 4 mL of 10⁶ PFU/mL; 3 weeks later up to 4 mL of 10⁸ PFU/mL; then every 2 weeks up to 4 mL of 10⁸ PFU/mL; volume per lesion by size [FDA]."], ["Never IV", "Intralesional only [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Volume by lesion size — no calculator." },
  adj: { pregnancy: "Contraindicated in pregnancy [FDA].", other: "Contacts and staff avoid lesions, dressings, body fluids; pregnant or immunocompromised staff should not handle [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Aciclovir for herpetic complications [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Immunocompromised patients (disseminated herpes risk) [FDA].", "Pregnancy [FDA]."],
  ae: { common: ["Fatigue, chills, pyrexia, nausea, influenza-like illness, injection-site pain [FDA]."], serious: ["Herpetic infection, incl. accidental exposure of others [FDA]", "Injection-site necrosis or ulceration, immune-mediated events, plasmacytoma at injection site, obstructive airway disorder, hepatic haemorrhage after intrahepatic injection [FDA]"] },
  monitor: ["Injection sites; herpes symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "IMLYGIC (talimogene laherparepvec) suspension for intralesional injection — Amgen (BLA125518), label effective 2024-11-29", CU_DM("64ffb680-ea8c-42fc-9649-9e8c0eb77ddb")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Oncolytic virus injected into melanoma lesions — up to 4 mL per visit (10⁶ then 10⁸ PFU/mL).",
    adult: [{ ind: "Melanoma lesions", text: "Up to 4 mL per visit; weeks 0, 3, then every 2 weeks." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tisagenlecleucel", {
  inn: "Tisagenlecleucel", atc: "L01XL04", cls: "CD19-directed CAR-T cell therapy (autologous)", risk: ONC,
  linked: ["tocilizumab", "blinatumomab", "axicabtagene-ciloleucel"],
  forms: ["Cell suspension for IV infusion in patient-specific bags [FDA]."],
  moa: "Patient T cells engineered to express an anti-CD19 chimeric antigen receptor [FDA].",
  pk: ["Expansion and persistence vary widely [FDA]."],
  ind: { adult: ["Relapsed/refractory large B-cell lymphoma after ≥ 2 lines [FDA].", "Relapsed/refractory follicular lymphoma after ≥ 2 lines (accelerated) [FDA]."], paed: ["B-cell precursor ALL, refractory or second+ relapse, up to 25 years [FDA]."] },
  adult: [["DLBCL / FL", "0.6–6.0 × 10⁸ CAR-positive viable T cells IV, single dose [FDA]."], ["Before infusion", "Lymphodepletion if needed; premedicate with paracetamol and H1-antihistamine; tocilizumab on hand; no leukodepleting filter; verify patient identity [FDA]."]],
  paed: { tiers: ["ALL ≤ 25 y, ≤ 50 kg: 0.2–5.0 × 10⁶ CAR-positive viable T cells/kg [FDA].", "ALL ≤ 25 y, > 50 kg: 0.1–2.5 × 10⁸ cells total [FDA]."], transition: "Fixed cell dose from the manufacturer.", calcNote: "Cell dose supplied by the manufacturer — no calculator." },
  adj: { other: "Not with active infection or inflammatory disorders [FDA]." },
  tox: { human: "—", animal: LD, manage: "CRS: tocilizumab ± corticosteroids [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["ALL: CRS, infections, hypogammaglobulinaemia, fever, poor appetite, headache, febrile neutropenia, haemorrhage, encephalopathy, hypotension, hypoxia, AKI [FDA].", "DLBCL: CRS, infections, fever, diarrhoea, nausea, fatigue, hypotension, oedema, haemorrhage, dyspnoea, headache [FDA]."], serious: ["CRS, neurological toxicity, secondary T-cell malignancies (boxed) [FDA]", "Prolonged cytopenias, serious infections, hypogammaglobulinaemia [FDA]"] },
  monitor: ["Daily for CRS/neurotoxicity for at least the first week; stay near a certified centre [UNVERIFIED-KNOWLEDGE].", "Blood counts; immunoglobulins; lifelong for secondary cancers [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "KYMRIAH (tisagenlecleucel) suspension for IV infusion — Novartis, label effective 2025-12-16", CU_DM("aad3ba54-dfd3-4cb3-9e2b-c5ef89559189")], ISMP_SRC, NEML_SRC],
  dose: { tagline: "CD19 CAR-T for relapsed B-ALL (≤ 25 y), large B-cell and follicular lymphoma — single cell-dose infusion.",
    boxedTitle: "WARNING: CYTOKINE RELEASE SYNDROME, NEUROLOGICAL TOXICITIES, and SECONDARY HEMATOLOGICAL MALIGNANCIES",
    boxed: "Cytokine Release Syndrome (CRS), including fatal or life-threatening reactions, occurred in patients receiving KYMRIAH. Do not administer KYMRIAH to patients with active infection or inflammatory disorders. Treat severe or life-threatening CRS with tocilizumab or tocilizumab and corticosteroids. Neurological toxicities, including severe or life-threatening reactions, occurred following treatment with KYMRIAH, including concurrently with CRS. Monitor for neurological events after treatment with KYMRIAH. Provide supportive care and/or corticosteroids as needed. T cell malignancies have occurred following treatment of hematologic malignancies with BCMA- and CD19- directed genetically modified autologous T cell immunotherapies, including KYMRIAH.",
    adult: [{ ind: "DLBCL / FL", text: "0.6–6.0 × 10⁸ CAR-T cells once." }],
    child: [{ ind: "B-ALL ≤ 25 y", text: "≤ 50 kg: 0.2–5.0 × 10⁶ cells/kg; > 50 kg: 0.1–2.5 × 10⁸ cells." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
