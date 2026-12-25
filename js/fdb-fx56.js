/* Clinical Disease Guide — Drug monograph database, batch FX-56 (11 Dec 2026): atidarsagene-autotemcel, beremagene-geperpavec, susoctocog-alfa, varicella-zoster-immune-globulin, vaccinia-immunoglobulin.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-56 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];

FDB_M("atidarsagene-autotemcel", {
  inn: "Atidarsagene autotemcel", atc: "A16AB21", cls: "Autologous haematopoietic stem-cell gene therapy (ARSA lentiviral vector)",
  linked: [],
  forms: ["Frozen suspension of genetically modified autologous CD34+ cells, 1–8 infusion bags of 10–20 mL (Lenmeldy) [FDA]."],
  moa: "The child's own CD34+ cells are transduced with a lentiviral vector carrying a functional ARSA gene, so their progeny make arylsulfatase A [FDA].",
  pk: ["Engraftment and vector copy number persist long term after myeloablative conditioning [FDA]."],
  ind: { adult: ["Not indicated in adults [FDA]."], paed: ["Children with pre-symptomatic late infantile, pre-symptomatic early juvenile or early symptomatic early juvenile metachromatic leukodystrophy (MLD) [FDA]."] },
  adult: [["—", "Not for adults [FDA]."]],
  paed: { tiers: ["Single IV infusion after myeloablative conditioning; dose in CD34+ cells/kg by subtype — PSLI minimum 4.2 × 10⁶/kg, PSEJ 9 × 10⁶/kg, ESEJ 6.6 × 10⁶/kg; maximum 30 × 10⁶/kg [FDA]."], transition: "One-time treatment.", calcNote: "Cell dose set by the manufacturer from the bag certificate — no calculator." },
  adj: { other: "HSC mobilisation and apheresis first; myeloablative conditioning required before infusion [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Not applicable (fixed autologous product) [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Febrile neutropenia (Grade 3 in 82% within 1 month), stomatitis, infections, veno-occlusive disease — mostly from conditioning [FDA]."], serious: ["Thrombosis and thromboembolism [FDA]", "Encephalitis [FDA]", "Serious infection [FDA]", "Veno-occlusive disease [FDA]", "Delayed platelet engraftment; neutrophil engraftment failure [FDA]", "Insertional oncogenesis — haematological malignancy possible [FDA]"] },
  monitor: ["Thrombosis risk before and after infusion; consider antithrombotic prophylaxis [FDA].", "Blood counts until engraftment; liver tests for VOD [FDA].", "CBC with differential at least annually for at least 15 years for haematological malignancy [FDA]."],
  local: notBT("Specialist gene-therapy centres abroad only."),
  calc: [],
  sources: [DM("LENMELDY (atidarsagene autotemcel) suspension for IV infusion", "Orchard Therapeutics", "2026-10", "b3e307a7-561b-43b6-a784-9cb1dcfc5196"), NEML_SRC],
  dose: { tagline: "One-time gene therapy for early metachromatic leukodystrophy — single IV infusion of the child's own modified stem cells after conditioning.",
    adult: [{ ind: "—", text: "Not indicated." }],
    child: [{ ind: "MLD (PSLI, PSEJ, ESEJ)", text: "Single IV dose: minimum 4.2–9 × 10⁶ CD34+ cells/kg by subtype; max 30 × 10⁶/kg." }] }
});

FDB_M("beremagene-geperpavec", {
  inn: "Beremagene geperpavec", atc: "D03AX16", cls: "Topical HSV-1 vector gene therapy (COL7A1)",
  linked: [],
  forms: ["Kit: biological suspension vial (5 × 10⁹ PFU/mL) + excipient gel vial, mixed to a gel for topical use (Vyjuvek) [FDA]."],
  moa: "Replication-deficient, non-integrating HSV-1 vector delivers COL7A1 to wound cells, which then make type VII collagen to anchor the epidermis [FDA].",
  pk: ["Not systemically absorbed in measurable amounts; vector DNA may be shed from treated wounds [FDA]."],
  ind: { adult: ["Wounds in dystrophic epidermolysis bullosa with COL7A1 mutation(s) [FDA]."], paed: ["Same, from birth [FDA]."] },
  adult: [["DEB wounds", "Apply gel to wounds once weekly; max 4 × 10⁹ PFU (2 mL gel) per week [FDA]."]],
  paed: { tiers: ["< 3 y: max 2 × 10⁹ PFU (1 mL gel) per week [FDA].", "≥ 3 y: max 4 × 10⁹ PFU (2 mL gel) per week [FDA]."], transition: "Adult maximum from 3 years.", calcNote: "Topical, volume by wound area — no calculator." },
  adj: {},
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Not applicable [NEP]." },
  contra: ["None [FDA]."],
  ae: { common: ["Itching, chills, redness, rash, cough, runny nose (> 5%) [FDA]."], serious: ["Accidental exposure of caregivers to vector [FDA]"] },
  monitor: ["Wound closure; re-treat re-opened wounds first [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("VYJUVEK (beremagene geperpavec-svdt) topical gel kit", "Krystal Biotech", "2026-10", "fe207c8c-04b4-4fdf-87cf-6dbc7eb6e9c2"), NEML_SRC],
  dose: { tagline: "Topical gene therapy for dystrophic epidermolysis bullosa wounds — gel droplets 1 cm apart once a week.",
    cautionTitle: "Avoid contact with treated wounds", caution: "Avoid direct contact with treated wounds and dressings until the next dressing change; clean the area if accidental exposure occurs [FDA].",
    adult: [{ ind: "DEB wounds", text: "Weekly; max 2 mL gel (4 × 10⁹ PFU)/week." }],
    child: [{ ind: "< 3 y", text: "Weekly; max 1 mL gel (2 × 10⁹ PFU)/week." }, { ind: "≥ 3 y", text: "As adults." }] }
});

FDB_M("susoctocog-alfa", {
  inn: "Susoctocog alfa", atc: "B02BD14", cls: "Recombinant porcine-sequence factor VIII",
  linked: ["coagulation-factor-viia"],
  forms: ["Lyophilised powder 500 units per single-dose vial with diluent (Obizur) [FDA]."],
  moa: "B-domain-deleted porcine factor VIII replaces FVIII; human anti-FVIII autoantibodies cross-react less with the porcine sequence [FDA].",
  pk: ["Titrate to measured factor VIII recovery; do not exceed 200 units/dL [FDA]."],
  ind: { adult: ["On-demand treatment and control of bleeding in adults with acquired haemophilia A [FDA].", "Not for congenital haemophilia A or von Willebrand disease; not established with baseline anti-porcine inhibitor > 20 BU [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Any bleed — initial", "200 units/kg IV; lower initial doses were associated with lack of efficacy [FDA]."], ["Minor/moderate (target FVIII 50–100%)", "Then titrate every 4–12 h to trough and response [FDA]."], ["Major (target 100–200%; 50–100% once controlled)", "Then titrate every 4–12 h [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Initial dose calculator 200 units/kg." },
  adj: { other: "Check anti-porcine FVIII inhibitors before starting if possible [FDA]." },
  tox: { human: "Factor VIII above 200% — thrombotic risk [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; supportive [NEP]." },
  contra: ["Life-threatening hypersensitivity to Obizur or hamster proteins [FDA].", "Congenital haemophilia A with inhibitors [FDA]."],
  ae: { common: ["Development of inhibitors to porcine FVIII (> 5% in trial) [FDA]."], serious: ["Anaphylaxis [FDA]", "Inhibitor development or anamnestic response — loss of efficacy [FDA]"] },
  monitor: ["Factor VIII activity 30 min and 3 h after first dose and 30 min after later doses [FDA].", "Anti-porcine FVIII inhibitor titre [FDA]."],
  local: notBT(),
  calc: [
    { drug: "susoctocog-alfa", indication_id: "initial", label: "Acquired haemophilia A — initial 200 units/kg IV", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 200, unit: "units", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "500-unit vials; round to whole vials per local practice", flags: ["Units — not mg", "Then titrate every 4–12 h to factor VIII levels", "Keep FVIII ≤ 200%"], sources: ["FDA"] }
  ],
  sources: [DM("OBIZUR (antihemophilic factor (recombinant), porcine sequence) for injection", "Takeda", "2025-03", "a69ccbb3-7648-4978-8c6d-7ca6b95a9b01"), NEML_SRC],
  dose: { tagline: "Porcine factor VIII for acquired haemophilia A bleeding — 200 units/kg IV first, then titrate to FVIII levels every 4–12 h.",
    adult: [{ ind: "Bleeding, acquired haemophilia A", text: "200 units/kg IV, then titrate.", calc: ["initial"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("varicella-zoster-immune-globulin", {
  inn: "Varicella zoster immune globulin (human)", atc: "J06BB03", cls: "Hyperimmune immunoglobulin (anti-VZV)",
  linked: ["aciclovir"],
  forms: ["Liquid 125 IU anti-VZV per vial (≈ 1.2 mL extractable) for IM use (Varizig) [FDA]."],
  moa: "Passive antibodies against varicella-zoster virus [FDA].",
  pk: ["Give as soon as possible after exposure, ideally within 96 h; up to 10 days [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Post-exposure prophylaxis of varicella in high-risk people: immunocompromised, adults without immunity, pregnant women [FDA]."], paed: ["Immunocompromised children, newborns of mothers with varicella around delivery, premature infants, infants < 1 year [FDA]."] },
  adult: [["Post-exposure (> 40 kg)", "625 IU (5 vials) IM once, divided between sites [FDA]."]],
  paed: { tiers: ["≤ 2 kg 62.5 IU (½ vial); 2.1–10 kg 125 IU; 10.1–20 kg 250 IU; 20.1–30 kg 375 IU; 30.1–40 kg 500 IU [FDA]."], transition: "625 IU above 40 kg.", calcNote: "Weight band calculator (label table)." },
  adj: { other: "Consider a second full dose if a high-risk patient is re-exposed more than 3 weeks after the first dose [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["History of anaphylaxis or severe systemic reaction to human immune globulins [FDA].", "IgA-deficient patients with antibodies to IgA and a history of hypersensitivity [FDA]."],
  ae: { common: ["Injection-site pain (3%), headache (2%), rash (≥ 1%) [FDA]."], serious: ["Thrombosis [FDA]", "Hypersensitivity/anaphylaxis [FDA]", "Bleeding with IM injection in thrombocytopenia or coagulation disorders [FDA]"] },
  monitor: ["Watch for varicella for 28 days — the incubation can be prolonged [UNVERIFIED-KNOWLEDGE].", "Live vaccines (MMR, varicella) may need deferral after immune globulin [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "varicella-zoster-immune-globulin", indication_id: "pep", label: "Post-exposure prophylaxis — single IM dose by weight", route: "IM", population: pop(0, null, null, null),
      basis: "band", dose: { value: null, unit: "IU", per: "dose" }, interval_h: null, divided_doses: 1,
      bands: [
        { min_weight_kg: 0, max_weight_kg: 2.0001, text: "62.5 IU (½ vial, 0.6 mL) IM once", daily: 62.5 },
        { min_weight_kg: 2.0001, max_weight_kg: 10.0001, text: "125 IU (1 vial, 1.2 mL) IM once", daily: 125 },
        { min_weight_kg: 10.0001, max_weight_kg: 20.0001, text: "250 IU (2 vials, 2.4 mL) IM once", daily: 250 },
        { min_weight_kg: 20.0001, max_weight_kg: 30.0001, text: "375 IU (3 vials, 3.6 mL) IM once", daily: 375 },
        { min_weight_kg: 30.0001, max_weight_kg: 40.0001, text: "500 IU (4 vials, 4.8 mL) IM once", daily: 500 },
        { min_weight_kg: 40.0001, max_weight_kg: null, text: "625 IU (5 vials, 6.0 mL) IM once", daily: 625 }],
      caps: { max_single: 625, unit: "IU" }, weight_basis: "actual", formulations: [], rounding: "Label table", flags: ["As soon as possible, ideally within 96 h", "Divide between two or more IM sites"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], DM("VARIZIG (varicella zoster immune globulin (human)) injection", "Kamada", "2026-10", "f367f996-aafa-4b8b-8cb4-63a009cd2015"), NEML_SRC],
  dose: { tagline: "Passive varicella prophylaxis for high-risk exposed people — one IM dose by weight (62.5–625 IU), ideally within 96 h.",
    adult: [{ ind: "Post-exposure", text: "625 IU IM once (> 40 kg).", calc: ["pep"] }],
    child: [{ ind: "Post-exposure", text: "62.5–500 IU by weight band.", calc: ["pep"] }] }
});

FDB_M("vaccinia-immunoglobulin", {
  inn: "Vaccinia immune globulin intravenous (human)", atc: "J06BB", cls: "Hyperimmune immunoglobulin (anti-vaccinia)",
  linked: ["tecovirimat"],
  forms: ["Solution ≥ 50,000 units per 20 mL single-dose vial, may be supplied frozen (CNJ-016) [FDA]."],
  moa: "Passive antibodies that neutralise vaccinia virus [FDA].",
  pk: ["Contains maltose [FDA]."],
  ind: { adult: ["Complications of vaccinia (smallpox) vaccination: eczema vaccinatum, progressive vaccinia, severe generalised vaccinia, vaccinia in extensive skin disease, aberrant infection of eye (not isolated keratitis), mouth or other high-risk sites [FDA]."], paed: ["Safety and effectiveness < 16 y not established [FDA]."] },
  adult: [["Severe vaccinia complication", "6,000 units/kg IV as soon as symptoms appear; consider 9,000 units/kg if no response; up to 24,000 units/kg tolerated in volunteers [FDA]."]],
  paed: { tiers: ["Not established (< 16 y) [FDA]."], transition: "≥ 16 y as adults.", calcNote: "Calculator 6,000 units/kg." },
  adj: { other: "Thrombosis risk factors: max daily dose 12,000 units/kg [FDA].", renal: "Renal dysfunction/failure reported with IGIV — use minimum rate in renal risk [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Not established in primary source. [NEP]", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Isolated vaccinia keratitis [FDA].", "History of anaphylaxis to human immune globulin; IgA deficiency with anti-IgA antibodies [FDA]."],
  ae: { common: ["Headache, nausea, rigors, dizziness [FDA]."], serious: ["False high glucose readings with GDH-PQQ meters (maltose) [FDA]", "Thrombosis [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Use glucose-specific monitors and strips only [FDA].", "Renal function and urine output; thrombosis signs [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Supplied from national stockpiles (US CDC) only."),
  calc: [
    { drug: "vaccinia-immunoglobulin", indication_id: "treat", label: "Severe vaccinia complication — 6,000 units/kg IV", route: "IV", population: pop(192, null, null, null),
      basis: "mg_per_kg", dose: { value: 6000, unit: "units", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [], rounding: "Vials ≥ 50,000 units (20 mL) — use the vial's stated potency", flags: ["Units — not mg", "9,000 units/kg if no response", "Max 12,000 units/kg/day with thrombosis risk"], sources: ["FDA"] }
  ],
  sources: [DM("CNJ-016 (vaccinia immune globulin intravenous (human))", "Emergent BioSolutions", "2025-12", "a4f9f620-e6e4-4a03-a9a7-79007c8c2cfe"), NEML_SRC],
  dose: { tagline: "Antibody treatment for severe smallpox-vaccine (vaccinia) complications — 6,000 units/kg IV.",
    boxedTitle: "Interactions with glucose monitoring systems", boxed: "Blood glucose measurement in patients receiving VIGIV must be done with a glucose-specific method (monitor and test strips) to avoid interference by maltose contained in VIGIV. Glucose dehydrogenase pyrroloquinolinequinone (GDH-PQQ) or glucose-dye-oxidoreductase method (monitor and test strips) must not be used for blood glucose testing in patients receiving VIGIV, since maltose in IGIV products has been shown to give falsely high blood glucose levels in these testing systems [FDA].",
    adult: [{ ind: "Vaccinia complication", text: "6,000 units/kg IV once; repeat or 9,000 units/kg if needed.", calc: ["treat"] }],
    child: [{ ind: "< 16 y", text: "Not established." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
