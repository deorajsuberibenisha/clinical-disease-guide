/* Clinical Disease Guide — Drug monograph database, batch FX-59 (11 Dec 2026): sodium-perborate, ferrous-fumarate, sodium-feredetate, magnesium-aspartate, lymecycline.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-59 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("sodium-perborate", {
  inn: "Sodium perborate", atc: "A01AB19", cls: "Oral oxygenating debriding agent / wound cleanser",
  linked: ["hydrogen-peroxide", "chlorhexidine", "benzydamine"],
  forms: ["Powder sachet 1.2 g sodium perborate monohydrate, dissolve in 30 mL warm water (Amosan) [FDA]."],
  moa: "Releases hydrogen peroxide in water, foaming away debris and mucus [UNVERIFIED-KNOWLEDGE].",
  pk: ["Do not swallow — borate is absorbed if swallowed [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Cleansing minor mouth wounds and gum inflammation (dental procedures, dentures, braces, injury), canker sores; removing phlegm/mucus in occasional sore mouth [FDA]."], paed: ["≥ 6 years, supervised under 12 [FDA]."] },
  adult: [["Oral rinse", "1 sachet in 30 mL warm water; swish or gargle ≥ 1 min and spit; up to 4 times daily after meals and at bedtime; max 7 days unless advised [FDA]."]],
  paed: { tiers: ["6–11 y: as adults, supervised [FDA].", "< 6 y: ask a dentist or doctor [FDA]."], transition: "Adult use from 12 y.", calcNote: "Mouth rinse — no calculator." },
  adj: {},
  tox: { human: "Swallowed borate: vomiting, diarrhoea, red skin rash; serious in children [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Get medical help or contact a Poison Control Center [FDA]." },
  contra: ["More than 7 days use without advice [FDA]."],
  ae: { common: ["Mouth irritation [FDA]."], serious: ["Swelling, rash or fever — stop and see a doctor [FDA]"] },
  monitor: ["Stop if not better in 7 days or irritation persists [FDA]."],
  local: notBT("Chlorhexidine mouthwash or warm salt water are the usual alternatives."),
  calc: [],
  sources: [DM("AMOSAN oral wound cleanser (sodium perborate monohydrate 1.2 g) — OTC Drug Facts", "Vintage Brands", "2026-09", "5bb42e02-e86b-1545-e063-6394a90aa34d"), NEML_SRC],
  dose: { tagline: "Foaming oxygen mouth rinse for sore gums, ulcers and denture wounds — 1 sachet in 30 mL water up to 4 times daily, spit out.",
    adult: [{ ind: "Mouth wounds", text: "1 sachet/30 mL, rinse ≤ 4×/day, ≤ 7 days." }],
    child: [{ ind: "≥ 6 y", text: "As adults, supervised." }] }
});

FDB_M("ferrous-fumarate", {
  inn: "Ferrous fumarate", atc: "B03AA02", cls: "Oral iron salt",
  linked: ["ferrous-sulfate", "ferrous-gluconate", "folic-acid", "deferoxamine"],
  forms: ["Syrup 140 mg/5 mL = 45 mg elemental iron per 5 mL (Fersamal) [UK-SmPC].", "Tablets 210–322 mg (≈ 65–106 mg iron) elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Replaces iron for haemoglobin synthesis [UK-SmPC].",
  pk: ["Absorption reduced after gastrectomy [UK-SmPC]."],
  ind: { adult: ["Prevention and treatment of iron deficiency [UK-SmPC]."], paed: ["Same; premature infants of low birth weight who are solely breastfed (prophylaxis) [UK-SmPC]."] },
  adult: [["Prevention", "5 mL syrup (45 mg iron) twice daily [UK-SmPC]."], ["Treatment", "10 mL syrup (90 mg iron) twice daily; usually ≤ 6 months (3 months after anaemia corrected) [UK-SmPC]."]],
  paed: { tiers: ["Treatment (term infants and children): 3–6 mg elemental iron/kg/day in 2–3 doses, max 180 mg/day [UK-SmPC].", "Prevention (elemental iron/day): 6–24 months 12.5 mg; 2–5 y 20–30 mg; 6–11 y 30–60 mg; older 60 mg [UK-SmPC].", "Preterm low-birth-weight, exclusively breastfed: 5 mg/day (up to 2 mg/kg/day) from 4–6 weeks until mixed feeding [UK-SmPC].", "Treatment: preterm 2–4 mg elemental iron/kg/day (maximum 15 mg/day); child 3–6 mg/kg/day in 2–3 doses (Harriet Lane)", "Prevention: preterm 2 mg/kg/day and term infant 1–2 mg/kg/day (maximum 15 mg/day); 2–12 years 2 mg/kg/day (maximum 30 mg/day) (Harriet Lane)"], transition: "Adult doses from adolescence.", calcNote: "All doses in mg ELEMENTAL iron (syrup 9 mg iron/mL)." },
  adj: { other: "Screen microcytic anaemia not responding to iron for B12/folate deficiency [UK-SmPC]." },
  tox: { human: "≥ 20 mg/kg elemental iron potentially toxic; 200–250 mg/kg potentially fatal: vomiting, GI bleeding, shock, acidosis, liver necrosis, later strictures [UK-SmPC].", animal: LD, manage: "Serum iron ~4 h; supportive; desferrioxamine for severe poisoning [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Paroxysmal nocturnal haemoglobinuria; haemosiderosis, haemochromatosis [UK-SmPC].", "Active peptic ulcer; regional enteritis, ulcerative colitis [UK-SmPC].", "Repeated blood transfusions; anaemias not due to iron deficiency [UK-SmPC]."],
  ae: { common: ["Nausea, epigastric pain, constipation or diarrhoea; dark stools; black teeth staining [UK-SmPC]."], serious: ["Allergy (metabisulfite in syrup) [UK-SmPC]"] },
  monitor: ["Haemoglobin response; review if no better after 4 weeks [UK-SmPC].", "Dental hygiene with long-term syrup [UK-SmPC]."],
  local: notBT("Bhutan uses ferrous sulfate (± folic acid) from the NEML."),
  calc: [
    { drug: "ferrous-fumarate", indication_id: "treat", label: "Treatment — 10 mL syrup (90 mg iron) twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 90, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 180, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (elemental iron)", strength: 9, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["mg = elemental iron", "Usually up to 6 months"], sources: ["UK-SmPC"] },
    { drug: "ferrous-fumarate", indication_id: "prev", label: "Prevention — 5 mL syrup (45 mg iron) twice daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 45, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "syrup (elemental iron)", strength: 9, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["mg = elemental iron"], sources: ["UK-SmPC"] },
    { drug: "ferrous-fumarate", indication_id: "child", label: "Child treatment — 3–6 mg iron/kg/day in 3 doses (max 180 mg/day)", route: "PO", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 3, value_max: 6, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 180, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "syrup (elemental iron)", strength: 9, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["mg = elemental iron", "Under medical advice"], sources: ["UK-SmPC"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], UK("Fersamal (ferrous fumarate 140 mg/5 mL) syrup", 2822, "23 Jul 2026"), NEML_SRC],
  dose: { tagline: "Oral iron syrup — adults 10 mL twice daily to treat; children 3–6 mg iron/kg/day in divided doses.",
    adult: [{ ind: "Iron deficiency", text: "10 mL (90 mg iron) BD; prevention 5 mL BD.", calc: ["treat", "prev"] }],
    child: [{ ind: "Iron deficiency", text: "3–6 mg iron/kg/day ÷ 2–3 (max 180).", calc: ["child"] }, { ind: "Prevention (Harriet Lane)", text: "Preterm 2 mg/kg/day; term infant 1–2 mg/kg/day (max 15 mg); 2–12 years 2 mg/kg/day (max 30 mg) elemental iron." }] }
});

FDB_M("sodium-feredetate", {
  inn: "Sodium feredetate (sodium ironedetate)", atc: "B03AB03", cls: "Oral iron chelate",
  linked: ["ferrous-fumarate", "ferrous-sulfate"],
  forms: ["Oral solution 27.5 mg elemental iron per 5 mL (Sytron); contains sorbitol [UK-SmPC]."],
  moa: "Iron–EDTA chelate supplies iron for haemoglobin synthesis [UK-SmPC].",
  pk: ["Faeces coloured black [UK-SmPC]."],
  ind: { adult: ["Iron deficiency anaemia, including pregnancy when other oral irons are not tolerated and anaemia of rheumatoid arthritis [UK-SmPC]."], paed: ["Iron deficiency anaemia in infants and children [UK-SmPC]."] },
  adult: [["Treatment", "5 mL increasing gradually to 10 mL three times daily [UK-SmPC]."]],
  paed: { tiers: ["Treatment: 3–6 mg elemental iron/kg/day (max 200 mg) in 2–3 doses [UK-SmPC].", "Prophylaxis (iron/day): 6–24 months 12.5 mg; 2–5 y 20–30 mg; 6–11 y 30–60 mg; adolescents 60 mg; LBW exclusively breastfed 5 mg/day [UK-SmPC]."], transition: "Adult dosing in adults.", calcNote: "mg ELEMENTAL iron (5.5 mg/mL)." },
  adj: {},
  tox: { human: "Iron overdose: vomiting, GI bleeding, circulatory collapse, acidosis [UK-SmPC].", animal: LD, manage: "Desferrioxamine for severe poisoning [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Haemochromatosis, haemosiderosis [UK-SmPC].", "Repeated blood transfusions or parenteral iron [UK-SmPC]."],
  ae: { common: ["Nausea, mild diarrhoea [UK-SmPC]."], serious: ["Hypersensitivity [UK-SmPC]"] },
  monitor: ["Haemoglobin; prolonged use in children may accumulate iron [UK-SmPC]."],
  local: notBT("Bhutan uses ferrous sulfate (± folic acid) from the NEML."),
  calc: [
    { drug: "sodium-feredetate", indication_id: "adult", label: "Adult — 5 mL (27.5 mg iron) three times daily, up to 10 mL", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 27.5, value_max: 55, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 165, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution (elemental iron)", strength: 5.5, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["mg = elemental iron", "Increase gradually"], sources: ["UK-SmPC"] },
    { drug: "sodium-feredetate", indication_id: "child", label: "Child — 3–6 mg iron/kg/day in 3 doses (max 200 mg/day)", route: "PO", population: pop(1, 216, null, null),
      basis: "mg_per_kg", dose: { value: 3, value_max: 6, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_daily: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "oral solution (elemental iron)", strength: 5.5, unit: "mg/mL" }], rounding: "Nearest 0.5 mL", flags: ["mg = elemental iron"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Sytron (sodium feredetate, 27.5 mg iron/5 mL) oral solution", 8791, "1 May 2025"), NEML_SRC],
  dose: { tagline: "Gentle liquid iron (iron-EDTA) for children and iron-intolerant pregnancy — child 3–6 mg iron/kg/day.",
    adult: [{ ind: "Iron deficiency anaemia", text: "5 mL TDS → 10 mL TDS.", calc: ["adult"] }],
    child: [{ ind: "Iron deficiency anaemia", text: "3–6 mg iron/kg/day ÷ 2–3 (max 200).", calc: ["child"] }] }
});

FDB_M("magnesium-aspartate", {
  inn: "Magnesium aspartate", atc: "A12CC05", cls: "Oral magnesium supplement",
  linked: ["magnesium-sulfate", "magnesium-oxide"],
  forms: ["Powder sachet: magnesium aspartate dihydrate 6.5 g = 243 mg (10 mmol) magnesium (Magnaspartate) [UK-SmPC]."],
  moa: "Replaces magnesium [UK-SmPC].",
  pk: ["Bioavailability varies between magnesium salts [UK-SmPC]."],
  ind: { adult: ["Treatment and prevention of magnesium deficiency [UK-SmPC]."], paed: ["Same, from 2 years [UK-SmPC]."] },
  adult: [["Magnesium deficiency", "1–2 sachets daily (243–486 mg = 10–20 mmol Mg) in 50–200 mL water, tea or orange juice [UK-SmPC]."]],
  paed: { tiers: ["10–18 y: 1 sachet daily [UK-SmPC].", "4–10 y: 1 sachet daily (or half) [UK-SmPC].", "2–4 y: half a sachet daily [UK-SmPC].", "< 2 y: not established [UK-SmPC]."], transition: "Adult dose over 18 y.", calcNote: "Fixed sachet doses by age (mg magnesium)." },
  adj: { renal: "Contraindicated in severe renal impairment (GFR < 30 mL/min); no change in mild–moderate [UK-SmPC]." },
  tox: { human: "Only with severe renal failure: hypotension, vomiting, hyporeflexia, somnolence, ECG changes, respiratory depression [UK-SmPC].", animal: LD, manage: "IV calcium; neostigmine; saline; haemodialysis in renal failure [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Severe renal impairment (GFR < 30 mL/min) [UK-SmPC].", "Cardiac conduction disorders (bradycardia) [UK-SmPC]."],
  ae: { common: ["Soft stools or diarrhoea at high dose (uncommon) [UK-SmPC]."], serious: ["Fatigue with long-term high dose (raised magnesium) [UK-SmPC]"] },
  monitor: ["Serum magnesium every 3–6 months, especially children and renal impairment; correct low calcium and potassium [UK-SmPC]."],
  local: notBT("Magnesium sulfate injection is on the NEML."),
  calc: [
    { drug: "magnesium-aspartate", indication_id: "adult", label: "Adult — 1 sachet (243 mg Mg = 10 mmol) daily, up to 2", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 243, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 486, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "sachet (magnesium)", strength: 243, unit: "mg", whole: true }], rounding: "Whole sachets",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment (GFR < 30): contraindicated" }], flags: ["mg = elemental magnesium", "Up to 2 sachets daily"], sources: ["UK-SmPC"] },
    { drug: "magnesium-aspartate", indication_id: "child", label: "Child 4–18 y — 1 sachet (243 mg Mg) daily", route: "PO", population: pop(48, 216, null, null),
      basis: "fixed", dose: { value: 243, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 243, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "sachet (magnesium)", strength: 243, unit: "mg", whole: true }], rounding: "Whole sachet (4–10 y may use half)",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }], flags: ["mg = elemental magnesium"], sources: ["UK-SmPC"] },
    { drug: "magnesium-aspartate", indication_id: "small", label: "Child 2–4 y — half a sachet (121.5 mg Mg) daily", route: "PO", population: pop(24, 48, null, null),
      basis: "fixed", dose: { value: 121.5, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 121.5, unit: "mg" }, weight_basis: "NEP",
      formulations: [], rounding: "Half the dissolved sachet volume",
      renal: [{ crcl_min: 0, crcl_max: 29.999, action: "avoid", note: "Severe renal impairment: contraindicated" }], flags: ["mg = elemental magnesium"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Magnaspartate 243 mg powder for oral solution", 1889, "8 Jan 2026"), NEML_SRC],
  dose: { tagline: "Oral magnesium sachet (10 mmol) — 1–2 daily in adults, 1 (or ½) in children; avoid if GFR < 30.",
    adult: [{ ind: "Mg deficiency", text: "1–2 sachets daily.", calc: ["adult"] }],
    child: [{ ind: "4–18 y", text: "1 sachet daily.", calc: ["child"] }, { ind: "2–4 y", text: "½ sachet daily.", calc: ["small"] }] }
});

FDB_M("lymecycline", {
  inn: "Lymecycline", atc: "J01AA04", cls: "Tetracycline antibacterial",
  linked: ["doxycycline", "minocycline", "tetracycline", "isotretinoin"],
  forms: ["Capsules 408 mg (= 300 mg tetracycline base) [UK-SmPC]."],
  moa: "Inhibits bacterial protein synthesis at the 30S ribosome [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take with plenty of water to avoid oesophageal ulceration [UK-SmPC]."],
  ind: { adult: ["Moderate–severe acne; acute sinusitis; exacerbation of chronic bronchitis; H. pylori; chlamydial urogenital infection; trachoma; rickettsial fever; soft-tissue infection [UK-SmPC]."], paed: ["≥ 12 y as adults; contraindicated < 8 y [UK-SmPC]."] },
  adult: [["Acne", "408 mg once daily for at least 8 weeks [UK-SmPC]."], ["Other infections", "408 mg twice daily; up to 1,224–1,632 mg/day if needed [UK-SmPC]."]],
  paed: { tiers: ["≥ 12 y: adult dose [UK-SmPC].", "8–11 y: not established [UK-SmPC].", "< 8 y: contraindicated (teeth staining, enamel hypoplasia) [UK-SmPC]."], transition: "Adult dose from 12 y.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Contraindicated in overt renal insufficiency [UK-SmPC].", hepatic: "Use with caution — accumulation [UK-SmPC]." },
  tox: { human: "Hepatotoxicity in overdose [UK-SmPC].", animal: LD, manage: "Supportive; high fluid intake [UK-SmPC]." },
  contra: ["Hypersensitivity to any tetracycline [UK-SmPC].", "Overt renal insufficiency [UK-SmPC].", "Children < 8 y [UK-SmPC].", "With oral retinoids [UK-SmPC]."],
  ae: { common: ["Nausea, abdominal pain, diarrhoea, headache [UK-SmPC]."], serious: ["Stevens–Johnson syndrome, anaphylaxis, angio-oedema, intracranial hypertension [UK-SmPC]", "Photosensitivity [UK-SmPC]"] },
  monitor: ["Avoid strong sunlight [UK-SmPC].", "Treat both partners in STI [UK-SmPC]."],
  local: notBT("Doxycycline is on the NEML."),
  calc: [
    { drug: "lymecycline", indication_id: "acne", label: "Acne — 408 mg once daily (≥ 8 weeks)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 408, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 408, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 408, unit: "mg", whole: true }], rounding: "Whole capsules", renal_note: "Overt renal insufficiency: contraindicated", flags: ["Take with a full glass of water"], sources: ["UK-SmPC"] },
    { drug: "lymecycline", indication_id: "inf", label: "Infections — 408 mg twice daily", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 408, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 1632, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 408, unit: "mg", whole: true }], rounding: "Whole capsules", renal_note: "Overt renal insufficiency: contraindicated", flags: ["Up to 3–4 capsules/day if needed"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Lymecycline 408 mg capsules", 101121, "23 Jan 2025"), NEML_SRC],
  dose: { tagline: "Once-daily tetracycline popular for acne — 408 mg daily for ≥ 8 weeks; 408 mg twice daily for infections.",
    adult: [{ ind: "Acne", text: "408 mg OD ≥ 8 wk.", calc: ["acne"] }, { ind: "Infection", text: "408 mg BD.", calc: ["inf"] }],
    child: [{ ind: "≥ 12 y", text: "As adults.", calc: ["acne", "inf"] }, { ind: "< 8 y", text: "Contraindicated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"lymecycline":{"IN":[["Lymebact","Klm Laboratories Pvt Ltd","Lymebact Strip Of 10 Capsules"],["Involym","La Pristine Bioceuticals Pvt Ltd","Involym 408Mg Strip Of 15 Capsules"],["Bd Lym","Bdr Pharmaceuticals Internationals Pvt Ltd","Bd Lym 408Mg Strip Of 10 Capsules"]],"BD":[["Lymeclin","Incepta Pharmaceuticals Ltd","408 mg"]],"src":["https://pharmeasy.in/online-medicine-order/lymebact-strip-of-10-capsules-4910330","https://pharmeasy.in/online-medicine-order/involym-408mg-cap-15-s-207239","https://pharmeasy.in/online-medicine-order/bd-lym-strip-of-10-capsules-3758834","https://medex.com.bd/brands/16575/lymeclin-408-mg-capsule"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
