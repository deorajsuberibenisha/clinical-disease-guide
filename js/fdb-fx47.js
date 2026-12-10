/* Clinical Disease Guide — Drug monograph database, batch FX-47 (10 Dec 2026): cinchocaine, dextropropoxyphene, penbutolol, salicylic-acid, histamine-dihydrochloride.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-47 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";
const DM = (t, org, d, set) => ["FDA", t + " — " + org + ", DailyMed label " + d, "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + set];
const OPI = "High-alert medication (opioid, oral) [ISMP]";

FDB_M("cinchocaine", {
  inn: "Cinchocaine (dibucaine)", atc: "C05AD04", cls: "Amide local anaesthetic (topical 1%)",
  linked: ["lidocaine", "benzocaine"],
  forms: ["Ointment 1% (OTC hemorrhoidal) [FDA]."],
  moa: "Blocks sodium channels in sensory nerve endings [UNVERIFIED-KNOWLEDGE].",
  pk: ["Potent, long-acting; absorbed from broken skin and mucosa [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Temporary relief of pain and itching of haemorrhoids and other anorectal disorders [FDA]."], paed: ["≥ 12 y; under 12 ask a doctor; not under 2 y [FDA]."] },
  adult: [["Haemorrhoids", "Clean and dry area; apply externally up to 3–4 times daily; not inside the rectum [FDA]."]],
  paed: { tiers: ["≥ 12 y: as adults; < 2 y: do not use [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Ingestion in children: seizures, arrhythmia (very toxic) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Poison centre; supportive [FDA]." },
  contra: ["In or near eyes [FDA].", "Children under 2 years [FDA]."],
  ae: { common: ["Local irritation [FDA]."], serious: ["Allergic contact reactions [FDA]", "Systemic toxicity if swallowed [FDA]"] },
  monitor: ["See a doctor if bleeding or no better in 7 days [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Dibucaine 1% Hemorrhoidal Ointment (OTC Drug Facts)", "Rugby", "2025-05", "f23c8cd1-98f9-41cd-84d4-cf01c2ede29a"), NEML_SRC],
  dose: { tagline: "Potent topical anaesthetic ointment for haemorrhoid pain/itch — apply externally 3–4 times daily.",
    adult: [{ ind: "Haemorrhoids", text: "Up to 3–4 times daily." }],
    child: [{ ind: "≥ 12 y", text: "As adults; never < 2 y." }] }
});

FDB_M("dextropropoxyphene", {
  inn: "Dextropropoxyphene (propoxyphene)", atc: "N02AC04", cls: "Weak opioid analgesic (US schedule IV)", risk: OPI,
  linked: ["paracetamol", "tramadol"],
  forms: ["Capsules 65 mg (hydrochloride; DARVON) [FDA].", "US marketing ended 2010 (cardiac conduction toxicity) [UNVERIFIED-KNOWLEDGE].", DISC],
  moa: "μ-opioid agonist; metabolite norpropoxyphene blocks cardiac sodium channels [UNVERIFIED-KNOWLEDGE].",
  pk: ["CYP3A4 → norpropoxyphene (renal) [FDA]."],
  ind: { adult: ["Mild to moderate pain [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Pain", "65 mg every 4 h as needed; max 6 capsules (390 mg) per day [FDA]."], ["Elderly, hepatic or renal impairment", "Consider a lower total daily dose [FDA]."], ["Stopping", "Reduce 25–50% per day after regular use [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "65 mg q4h, max 390 mg/day." },
  adj: { renal: "Reduce total daily dose [FDA].", hepatic: "Reduce total daily dose [FDA]." },
  tox: { human: "Fatal overdose often within the first hour; respiratory depression, seizures, arrhythmia [FDA].", animal: LD, manage: "Naloxone; ventilation; sodium bicarbonate for QRS widening [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [FDA].", "Significant respiratory depression; acute/severe asthma; hypercarbia [FDA].", "Paralytic ileus [FDA]."],
  ae: { common: ["Dizziness, sedation, nausea, vomiting, constipation [FDA]."], serious: ["Overdose deaths, suicide (boxed) [FDA]", "Respiratory depression [FDA]", "Cardiac conduction abnormalities [UNVERIFIED-KNOWLEDGE]", "Dependence [FDA]"] },
  monitor: ["Sedation, breathing; CYP3A4 inhibitors [FDA]."],
  local: notBT(),
  calc: [
    { drug: "dextropropoxyphene", indication_id: "pain", label: "Pain — 65 mg every 4 h as needed (max 390 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 65, unit: "mg", per: "dose" }, interval_h: 4, caps: { max_daily: 390, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 65, unit: "mg", whole: true }], rounding: "Whole capsules", flags: ["Max 6 capsules/day", "Never with suicidal patients"], sources: ["FDA"] }
  ],
  sources: [["FDA", "DARVON (propoxyphene HCl) capsules — NDA010997, label 2009 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2009/010997s051s052lbl.pdf"], ISMP_SRC, NEML_SRC],
  dose: { tagline: "Weak opioid withdrawn for heart toxicity and overdose deaths — 65 mg every 4 h, max 390 mg/day.",
    boxedTitle: "WARNINGS",
    boxed: "There have been numerous cases of accidental and intentional overdose with propoxyphene products either alone or in combination with other CNS depressants, including alcohol. Fatalities within the first hour of overdosage are not uncommon. Many of the propoxyphene-related deaths have occurred in patients with previous histories of emotional disturbances or suicidal ideation/attempts and/or concomitant administration of sedatives, tranquilizers, muscle relaxants, antidepressants, or other CNS-depressant drugs. Do not prescribe propoxyphene for patients who are suicidal or have a history of suicidal ideation. The metabolism of propoxyphene may be altered by strong CYP3A4 inhibitors (such as ritonavir, ketoconazole, itraconazole, troleandomycin, clarithromycin, nelfinavir, nefazadone, amiodarone, amprenavir, aprepitant, diltiazem, erythromycin, fluconazole, fosamprenavir, grapefruit juice, and verapamil) leading to enhanced propoxyphene plasma levels. Patients receiving propoxyphene and any CYP3A4 inhibitor should be carefully monitored for an extended period of time and dosage adjustments should be made if warranted.",
    adult: [{ ind: "Pain", text: "65 mg q4h PRN.", calc: ["pain"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("penbutolol", {
  inn: "Penbutolol", atc: "C07AA23", cls: "Non-selective β-blocker with partial agonist activity",
  linked: ["propranolol", "atenolol", "metoprolol"],
  forms: ["Tablets 20 mg (sulfate) [FDA].", DISC],
  moa: "Non-selective β-adrenergic blockade with intrinsic sympathomimetic activity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily; no accumulation; little change on dialysis [FDA]."],
  ind: { adult: ["Mild–moderate hypertension, alone or with thiazides [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "20 mg once daily (start and maintenance); 40–80 mg no extra effect; full effect in 2 weeks (10 mg: 4–6 weeks) [FDA]."], ["Stopping", "Taper gradually, esp. ischaemic heart disease [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "20 mg daily." },
  adj: {},
  tox: { human: "Bradycardia, hypotension, bronchospasm, heart failure [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Atropine, glucagon, pacing [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Cardiogenic shock [FDA].", "Sinus bradycardia; 2nd/3rd-degree AV block [FDA].", "Bronchial asthma [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Fatigue, dizziness, headache, nausea, diarrhoea [UNVERIFIED-KNOWLEDGE]."], serious: ["Heart failure [FDA]", "Angina/MI after abrupt withdrawal [FDA]", "Masked hypoglycaemia and thyrotoxicosis [UNVERIFIED-KNOWLEDGE]", "Bronchospasm [FDA]"] },
  monitor: ["BP, heart rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [
    { drug: "penbutolol", indication_id: "htn", label: "Hypertension — 20 mg once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_daily: 80, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg" }], rounding: "Half tablets", flags: ["Higher doses add little", "Taper to stop"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LEVATOL (penbutolol sulfate) tablets — NDA018976, label 2011 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2011/018976s012lbl.pdf"], NEML_SRC],
  dose: { tagline: "Once-daily non-selective β-blocker for hypertension (discontinued) — 20 mg daily.",
    adult: [{ ind: "Hypertension", text: "20 mg daily.", calc: ["htn"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("salicylic-acid", {
  inn: "Salicylic acid (topical)", atc: "D01AE12", cls: "Keratolytic",
  linked: ["imiquimod", "methyl-salicylate"],
  forms: ["Wart gel/liquid 17% w/w; plasters (e.g. 40%) [FDA].", "Acne washes 0.5–2%; scalp preparations [UNVERIFIED-KNOWLEDGE]."],
  moa: "Softens and sheds keratin [UNVERIFIED-KNOWLEDGE].",
  pk: ["Systemic salicylate absorption from large areas [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Common and plantar warts (17%) [FDA].", "Acne, psoriasis, seborrhoeic dermatitis, calluses (various strengths) [UNVERIFIED-KNOWLEDGE]."], paed: ["Warts — label for general use [FDA]."] },
  adult: [["Warts (17%)", "Wash, soak 5 min, dry; apply a drop at a time to cover each wart; once or twice daily up to 12 weeks [FDA]."]],
  paed: { tiers: ["Same; avoid large areas in young children (salicylism) [UNVERIFIED-KNOWLEDGE]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Salicylism from extensive use: tinnitus, nausea, hyperventilation [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop; treat as salicylate poisoning [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Irritated, infected or reddened skin [FDA].", "Moles, birthmarks, hairy warts, genital or facial warts, mucosa [FDA].", "Diabetes or poor circulation [FDA]."],
  ae: { common: ["Local irritation, peeling [UNVERIFIED-KNOWLEDGE]."], serious: ["Ulceration in diabetic/ischaemic feet [UNVERIFIED-KNOWLEDGE]", "Flammable product [FDA]"] },
  monitor: ["Stop if discomfort persists [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("COMPOUND W (salicylic acid 17%) gel — Drug Facts", "Medtech Products", "2025-10", "0b25a21a-d843-49f7-a2cc-11958fd66ac4"), NEML_SRC],
  dose: { tagline: "Keratolytic for warts (17%) — apply to each wart once or twice daily for up to 12 weeks.",
    adult: [{ ind: "Warts", text: "17% OD–BD ≤ 12 wk." }],
    child: [{ ind: "Warts", text: "As adults (small areas)." }] }
});

FDB_M("histamine-dihydrochloride", {
  inn: "Histamine dihydrochloride", atc: "L03AX14", cls: "Histamine (skin-test positive control; immunomodulator in AML)",
  linked: ["cetirizine"],
  forms: ["Positive skin-test control 10 mg/mL (6 mg/mL histamine base), 5 mL dropper vial [FDA].", "Ceplene 0.5 mg/0.5 mL SC with IL-2 for AML remission maintenance (EU) [UNVERIFIED-KNOWLEDGE]."],
  moa: "H1/H2 agonist causing wheal and flare; in AML inhibits NOX2-derived oxygen radicals that suppress NK/T cells [UNVERIFIED-KNOWLEDGE].",
  pk: ["—"],
  ind: { adult: ["Positive control in prick/scratch/puncture allergy skin testing [FDA]."], paed: ["Same as adults; smaller reactions; safe in infants [FDA]."] },
  adult: [["Skin test control", "One drop by prick/scratch/puncture alongside allergen tests; read wheal and flare; observe 30 min [FDA]."]],
  paed: { tiers: ["Same as adults [FDA]."], transition: "Same.", calcNote: "Diagnostic — no calculator." },
  adj: {},
  tox: { human: "Flushing, hypotension, headache, bronchospasm [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Adrenaline available [FDA]." },
  contra: ["Hypersensitivity to histamine products [FDA].", "Hypotension, severe hypertension, vasomotor instability; severe cardiac, pulmonary or renal disease [FDA]."],
  ae: { common: ["Local itch, wheal [UNVERIFIED-KNOWLEDGE]."], serious: ["Severe asthma or allergic attacks [FDA]"] },
  monitor: ["Observe 30 min; stop antihistamines before testing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DM("Positive Skin Test Control – Histamine (histamine dihydrochloride 10 mg/mL)", "Jubilant HollisterStier", "2026-12", "5c20f3f4-65f8-4cdb-bdd1-5774da1c551b"), NEML_SRC],
  dose: { tagline: "Positive control for allergy skin-prick tests (10 mg/mL) — one drop by prick next to allergen tests.",
    adult: [{ ind: "Skin test", text: "1 drop prick/scratch." }],
    child: [{ ind: "Skin test", text: "As adults." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
