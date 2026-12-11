/* Clinical Disease Guide — Drug monograph database, batch CU-55 (11 Dec 2026): loprazolam, sodium selenite, iodine, phenol, dibrompropamidine.
   Sources: UK SmPCs (electronic medicines compendium) — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-55 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("loprazolam", {
  inn: "Loprazolam", atc: "N05CD11", cls: "Benzodiazepine hypnotic (intermediate-acting)", risk: "Standard",
  linked: ["temazepam", "nitrazepam", "lormetazepam", "zopiclone"],
  forms: ["Tablets 1 mg (as mesilate; contain lactose) [UK-SmPC]."],
  moa: "Enhances GABA-A receptor activity at the benzodiazepine site [UNVERIFIED-KNOWLEDGE].",
  pk: ["Taken at bedtime [UK-SmPC]."],
  ind: { adult: ["Short-term treatment of insomnia (difficulty falling asleep and/or frequent awakening) only when severe, disabling or causing extreme distress [UK-SmPC]."], paed: ["Insufficient evidence in children [UK-SmPC]."] },
  adult: [["Insomnia", "1 mg at bedtime; may increase to 1.5 or 2 mg if necessary; usually a few days to 2 weeks, max 4 weeks including taper; agree an exit plan before starting [UK-SmPC]."], ["Elderly", "Limit to 1 mg at bedtime [UK-SmPC]."], ["Frail / debilitated", "Start half a tablet; do not exceed 1 mg [UK-SmPC]."]],
  paed: { tiers: ["Not recommended — insufficient evidence [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed nightly dose." },
  adj: { other: "Taper gradually; longer taper after long-term benzodiazepine use [UK-SmPC]." },
  tox: { human: "Benzodiazepine overdose usually not life-threatening alone [UK-SmPC].", animal: LD, manage: "Symptomatic; early gastric lavage; consider flumazenil in hospital [UK-SmPC]." },
  contra: ["Benzodiazepine sensitivity [UK-SmPC].", "Acute pulmonary insufficiency, severe respiratory insufficiency, sleep apnoea [UK-SmPC].", "Myasthenia gravis [UK-SmPC].", "Phobic or obsessional states; monotherapy of depression or depression-related anxiety; chronic psychosis; alcohol intake [UK-SmPC]."],
  ae: { common: ["Next-day headache, nausea, drowsiness, hypotonia, blurred vision, dizziness, ataxia [UK-SmPC]."], serious: ["Dependence, abuse and withdrawal (rebound insomnia, anxiety; severe: derealisation, hyperacusis) [UK-SmPC]", "Paradoxical aggression, disinhibition, uncovering of depression with suicidality [UK-SmPC]", "Anterograde amnesia [UK-SmPC]"] },
  monitor: ["Duration of use; signs of misuse or paradoxical reactions [UK-SmPC]."],
  local: notBT("Short courses of a NEML benzodiazepine if listed."),
  calc: [
    { drug: "loprazolam", indication_id: "adult", label: "Insomnia — 1 mg at bedtime (up to 2 mg; elderly max 1 mg)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 1, value_max: 2, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 2, max_daily: 2, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 1, unit: "mg" }], rounding: "Whole or half tablets",
      flags: ["Elderly: max 1 mg", "Frail: start 0.5 mg, max 1 mg", "Max 4 weeks including taper"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Loprazolam 1 mg tablets", 4192, "Jan 2026"), NEML_SRC],
  dose: { tagline: "Benzodiazepine hypnotic — 1 mg at bedtime (max 2 mg; elderly 1 mg), up to 4 weeks.",
    adult: [{ ind: "Insomnia", text: "1 mg nocte, up to 2 mg.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("sodium-selenite", {
  inn: "Sodium selenite (selenium)", atc: "A12CE02", cls: "Trace element (selenium) for parenteral nutrition", risk: "Standard",
  linked: [],
  forms: ["Concentrate for infusion: selenium 10 micrograms/mL (as sodium selenite 21.9 mcg/mL), 10 mL vial = 100 mcg selenium [UK-SmPC]."],
  moa: "Replaces selenium, a cofactor of glutathione peroxidase and other selenoproteins [UNVERIFIED-KNOWLEDGE].",
  pk: ["IV only after dilution — never inject undiluted [UK-SmPC]."],
  ind: { adult: ["Prevent selenium deficiency during parenteral nutrition [UK-SmPC].", "Proven selenium deficiency not correctable by diet [UK-SmPC]."], paed: ["PN supplementation in infants and children [UK-SmPC].", "Adolescents and proven deficiency in children: no data [UK-SmPC]."] },
  adult: [["PN supplement", "60–100 micrograms selenium daily, diluted in PN or isotonic infusion [UK-SmPC]."], ["Proven deficiency", "100 micrograms up to max 400 micrograms daily short-term until levels normalise [UK-SmPC]."], ["Target", "Adjust to blood/serum selenium; reduce if above normal [UK-SmPC]."]],
  paed: { tiers: ["Infants and children (PN): 2 micrograms/kg/day; low birth weight 2–3 micrograms/kg/day; children max 30 micrograms/day [UK-SmPC].", "Adolescents: no data [UK-SmPC]."], transition: "Adult dosing from 18 y in this app.", calcNote: "mcg/kg/day in infants and children; fixed in adults." },
  adj: { other: "Long-term PN: check levels every 6–12 months [UK-SmPC]." },
  tox: { human: "Acute: garlicky breath, tiredness, nausea, vomiting, diarrhoea, abdominal pain; chronic: nail/hair changes, peripheral polyneuropathy [UK-SmPC].", animal: LD, manage: "Stop; symptomatic; dialysis in extreme overdose; no antidote [UK-SmPC]." },
  contra: ["Hypersensitivity to selenium-containing products [UK-SmPC]."],
  ae: { common: ["None observed in normal use [UK-SmPC]."], serious: ["Selenosis with overdose [UK-SmPC]"] },
  monitor: ["Whole-blood or serum selenium [UK-SmPC]."],
  local: notBT("Trace-element additives per PN pharmacy."),
  calc: [
    { drug: "sodium-selenite", indication_id: "pn_adult", label: "PN supplement, adults — 60–100 mcg selenium daily IV", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 60, value_max: 100, unit: "mcg", per: "dose" }, interval_h: 24, caps: { max_single: 100, max_daily: 100, unit: "mcg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 10, unit: "mcg/mL" }], rounding: "Nearest 1 mL",
      flags: ["Dilute — never inject undiluted", "Proven deficiency: 100–400 mcg/day short-term"], sources: ["UK-SmPC"] },
    { drug: "sodium-selenite", indication_id: "pn_child", label: "PN supplement, infants and children — 2 mcg/kg/day (max 30 mcg)", route: "IV", population: pop(0, 143.999, null, null),
      basis: "mg_per_kg", dose: { value: 2, unit: "mcg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: { max_single: 30, max_daily: 30, unit: "mcg" }, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 10, unit: "mcg/mL" }], rounding: "0.1 mL",
      flags: ["Low birth weight: 2–3 mcg/kg/day", "Adolescents: no data", "Dilute in PN"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("SELENIUM 10 micrograms/mL concentrate for solution for infusion", 5362, "May 2019"), NEML_SRC],
  dose: { tagline: "Selenium for parenteral nutrition — adults 60–100 mcg/day; children 2 mcg/kg/day (max 30 mcg); always diluted.",
    adult: [{ ind: "PN", text: "60–100 mcg/day IV.", calc: ["pn_adult"] }, { ind: "Proven deficiency", text: "100–400 mcg/day short-term." }],
    child: [{ ind: "PN (infants, children)", text: "2 mcg/kg/day, max 30 mcg.", calc: ["pn_child"] }] }
});

FDB_M("iodine", {
  inn: "Iodine (aqueous oral solution; tincture)", atc: "D08AG03", cls: "Iodine — antithyroid pre-operative agent (oral) and skin antiseptic", risk: "Standard",
  linked: ["potassium-iodide", "povidone-iodine"],
  forms: ["Aqueous Iodine Oral Solution BP (Lugol's): iodine 5% + potassium iodide 10% w/v [UK-SmPC].", "Iodine Tincture BP: iodine 2.5% + potassium iodide 2.5% w/v, cutaneous [UK-SmPC]."],
  moa: "Excess iodide acutely blocks thyroid hormone release and reduces gland vascularity; free iodine is a broad-spectrum antiseptic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Oral solution: dilute well in milk or water [UK-SmPC]."],
  ind: { adult: ["Pre-operative management of hyperthyroidism (oral solution) [UK-SmPC].", "Antiseptic for minor wounds, cuts and abrasions (tincture) [UK-SmPC]."], paed: ["Oral: same dose, with caution [UK-SmPC].", "Tincture: not in newborns [UK-SmPC]."] },
  adult: [["Pre-op hyperthyroidism", "0.1–0.3 mL oral solution well diluted, three times daily for 6 days; not for long-term use [UK-SmPC]."], ["Antiseptic", "Tincture applied to the affected part with cotton wool or brush; do not cover with occlusive dressing; not on large open wounds [UK-SmPC]."]],
  paed: { tiers: ["Oral: 0.1–0.3 mL TDS × 6 days (same as adults), use with caution [UK-SmPC].", "Tincture: contraindicated in newborns [UK-SmPC]."], transition: "Same dose.", calcNote: "Fixed volume." },
  adj: { preg: "Oral solution contraindicated in pregnancy and lactation [UK-SmPC].", other: "Tincture contraindicated in thyroid disorders or with lithium [UK-SmPC]." },
  tox: { human: "Metallic taste, vomiting, abdominal pain, diarrhoea; renal failure 1–3 days later; death from circulatory failure, epiglottic swelling or pulmonary oedema; fatal dose 2–3 g iodine [UK-SmPC].", animal: LD, manage: "Milk and starch mucilage; lavage with dilute starch or 1% sodium thiosulfate if no oesophageal damage; fluids, analgesia, airway [UK-SmPC]." },
  contra: ["Hypersensitivity to iodine or iodides [UK-SmPC].", "Oral solution: pregnancy and lactation [UK-SmPC].", "Tincture: newborns; thyroid disorders; lithium therapy [UK-SmPC]."],
  ae: { common: ["Metallic taste, increased salivation, mouth burning [UK-SmPC]."], serious: ["Iodism / hypersensitivity: urticaria, angioedema, purpura, fever, arthralgia, eosinophilia, coryza, salivary gland pain [UK-SmPC]", "Bloody diarrhoea, depression [UK-SmPC]"] },
  monitor: ["Thyroid status before surgery; signs of iodism [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Povidone-iodine (antiseptic) and potassium iodide per NEML."),
  calc: [
    { drug: "iodine", indication_id: "preop", label: "Pre-operative hyperthyroidism — 0.1–0.3 mL TDS × 6 days", route: "PO", population: pop(null, null, null, null),
      basis: "fixed", dose: { value: 0.1, value_max: 0.3, unit: "mL", per: "dose" }, interval_h: 8, caps: { max_single: 0.3, max_daily: 0.9, unit: "mL" }, weight_basis: "NEP",
      formulations: [{ form: "oral solution (iodine 5% + KI 10%)", strength: 1, unit: "mL/mL" }], rounding: "Measure 0.1 mL",
      flags: ["Dilute well in milk or water", "6 days only", "Contraindicated in pregnancy and lactation", "Children: same dose, with caution"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Aqueous Iodine Oral Solution BP", 4828, "Nov 2014"), UK("Iodine Tincture BP", 4871, "Feb 2015"), NEML_SRC],
  dose: { tagline: "Lugol's iodine before thyroid surgery — 0.1–0.3 mL diluted, three times daily for 6 days; tincture is a skin antiseptic.",
    adult: [{ ind: "Pre-op hyperthyroidism", text: "0.1–0.3 mL TDS × 6 days.", calc: ["preop"] }, { ind: "Minor wounds", text: "Tincture to the area; no occlusion." }],
    child: [{ ind: "Pre-op hyperthyroidism", text: "0.1–0.3 mL TDS × 6 days, with caution.", calc: ["preop"] }] }
});

FDB_M("phenol", {
  inn: "Phenol (oily phenol injection)", atc: "C05BB05", cls: "Sclerosing agent for haemorrhoids (also antiseptic)", risk: "Standard",
  linked: [],
  forms: ["Oily Phenol Injection 5% w/v (50 mg/mL) in almond oil [UK-SmPC]."],
  moa: "Chemical irritant producing submucosal fibrosis that fixes the haemorrhoid [UNVERIFIED-KNOWLEDGE].",
  pk: ["Submucosal injection only [UK-SmPC]."],
  ind: { adult: ["Analgesic sclerosant for internal haemorrhoids [UK-SmPC]."], paed: ["Contraindicated in neonates and children [UK-SmPC]."] },
  adult: [["Internal haemorrhoids", "2–3 mL into the submucosa at the base of each haemorrhoid; several sites allowed, max total 10 mL per session [UK-SmPC]."]],
  paed: { tiers: ["Contraindicated [UK-SmPC]."], transition: "Adults and elderly.", calcNote: "Procedural volume — no calculator." },
  adj: { other: "Not intrathecal; avoid intravenous injection; pain if close to anal verge [UK-SmPC]." },
  tox: { human: "Phenol absorption: abdominal pain, dizziness, methaemoglobinaemia, haemoglobinuria, arrhythmia, respiratory/circulatory failure, coma, death [UK-SmPC].", animal: LD, manage: "No antidote; supportive [UK-SmPC]." },
  contra: ["Hypersensitivity to phenol, nuts (especially almond oil) [UK-SmPC].", "Neonates and children [UK-SmPC].", "Large areas [UK-SmPC]."],
  ae: { common: ["Pain, discomfort, irritation, fever [UK-SmPC]."], serious: ["Ulceration, tissue necrosis, sterile abscess [UK-SmPC]", "Prostatic abscess, necrotising fasciitis, retroperitoneal sepsis after misplaced injection [UK-SmPC]", "Impotence, urinary incontinence, hepatitis [UK-SmPC]"] },
  monitor: ["Post-procedure pain, fever, urinary symptoms [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Rubber band ligation where available."),
  calc: [],
  sources: [UK("Oily Phenol Injection 5% w/v", 3608, "Aug 2018"), NEML_SRC],
  dose: { tagline: "Sclerosant for internal haemorrhoids — 2–3 mL submucosal per haemorrhoid, max 10 mL per session.",
    cautionTitle: "Injection site",
    caution: "For submucosal injection only. Not for intrathecal use. Care should also be taken to avoid accidental intravenous injection. Complications of therapy can include local ulceration and sterile abscess formation. These complications may be serious following a misplaced injection (e.g. prostatic abscess). Care in choosing the correct site of injection is mandatory. [UK-SmPC]",
    adult: [{ ind: "Internal haemorrhoids", text: "2–3 mL per site, max 10 mL total." }],
    child: [{ ind: "—", text: "Contraindicated." }] }
});

FDB_M("dibrompropamidine", {
  inn: "Dibrompropamidine isetionate", atc: "D08AC01", cls: "Aromatic diamidine topical antiseptic", risk: "Standard",
  linked: [],
  forms: ["Cream 0.15% w/w (Brulidine) [UK-SmPC]."],
  moa: "Antibacterial and antifungal diamidine [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [UK-SmPC]."],
  ind: { adult: ["First-aid dressing for minor burns, scalds, abrasions [UK-SmPC].", "Surface infections incl. penicillin-resistant staphylococci and some Gram-negatives [UK-SmPC].", "Scalp ringworm (M. canis), superficial fungal infection, pyodermas, otitis externa, nappy rash [UK-SmPC]."], paed: ["No specific recommendations [UK-SmPC]."] },
  adult: [["All uses", "Apply to the area directly or on a light dressing 2–3 times daily [UK-SmPC]."]],
  paed: { tiers: ["No specific recommendations; prolonged use may cause skin necrosis in infants [UK-SmPC]."], transition: "—", calcNote: "Topical." },
  adj: { other: "Avoid prolonged use (delays healing) [UK-SmPC]." },
  tox: { human: "A whole tube (≤ 75 mg) swallowed is unlikely to be toxic [UK-SmPC].", animal: LD, manage: "None needed [UK-SmPC]." },
  contra: ["Hypersensitivity to dibrompropamidine or excipients [UK-SmPC]."],
  ae: { common: ["Rare sensitisation or contact dermatitis — stop [UK-SmPC]."], serious: ["Skin necrosis in infants with prolonged use [UK-SmPC]"] },
  monitor: ["Healing; contact dermatitis [UK-SmPC]."],
  local: notBT("Povidone-iodine or silver sulfadiazine for burns per NEML."),
  calc: [],
  sources: [UK("Brulidine 0.15% w/w cream", 102492, "Sep 2025"), NEML_SRC],
  dose: { tagline: "Antiseptic cream for minor burns and skin infections — apply 2–3 times daily.",
    adult: [{ ind: "Minor burns / skin infections", text: "Apply 2–3 times daily." }],
    child: [{ ind: "—", text: "No specific recommendations; avoid prolonged use in infants." }] }
});

})();
