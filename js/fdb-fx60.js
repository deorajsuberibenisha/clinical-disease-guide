/* Clinical Disease Guide — Drug monograph database, batch FX-60 (11 Dec 2026): temocillin, amorolfine, dequalinium, hexetidine, propamidine.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-60 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];

FDB_M("temocillin", {
  inn: "Temocillin", atc: "J01CA17", cls: "Beta-lactamase-stable penicillin (Gram-negative)",
  linked: ["piperacillin-tazobactam", "ceftriaxone", "cefotaxime"],
  forms: ["Powder for injection/infusion 1 g and 2 g vials (Negaban) — IV or IM [UK-SmPC]."],
  moa: "6-α-methoxy penicillin stable to many beta-lactamases including ESBLs and AmpC; inactive against Pseudomonas, Gram-positives and anaerobes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mainly renal, unchanged; half-life rises with renal failure; removed by haemodialysis [UK-SmPC]."],
  ind: { adult: ["Septicaemia, UTI and lower respiratory tract infection with suspected or confirmed susceptible Gram-negative bacilli; add other agents for mixed infection [UK-SmPC]."], paed: ["Insufficient data in children [UK-SmPC]."] },
  adult: [["Usual", "4 g/day: 2 g every 12 h IV/IM or continuous infusion [UK-SmPC]."], ["High dose (critically ill)", "6 g/day: 2 g every 8 h or continuous infusion after a 2 g loading dose [UK-SmPC]."]],
  paed: { tiers: ["No recommendation — insufficient data [UK-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator with the SmPC CrCl table." },
  adj: { renal: "CrCl > 60: 2 g q12h; 30–60: 1 g q12h; 10–30: 1 g q24h; < 10: 1 g q48h or 500 mg q24h; haemodialysis 1 g q24h of interdialytic period after dialysis; CAPD 1 g IM q24h [UK-SmPC]." },
  tox: { human: "Up to 8 g/day tolerated in volunteers; convulsions possible with high doses in renal failure [UK-SmPC].", animal: LD, manage: "Haemodialysis removes temocillin [UK-SmPC]." },
  contra: ["History of allergy to any penicillin or other beta-lactam [UK-SmPC]."],
  ae: { common: ["Diarrhoea, IM injection pain, rash [UK-SmPC]."], serious: ["Anaphylaxis, angio-oedema [UK-SmPC]", "Bleeding with coagulation abnormalities, especially renal failure [UK-SmPC]", "C. difficile colitis [UK-SmPC]"] },
  monitor: ["Renal function; coagulation if bleeding [UK-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "temocillin", indication_id: "usual", label: "Usual — 2 g every 12 h (4 g/day)", route: "IV/IM", population: ADULT,
      basis: "fixed", dose: { value: 2000, unit: "mg", per: "dose" }, interval_h: 12, caps: { max_daily: 6000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 2000, unit: "mg", whole: true }], rounding: "Whole vials",
      renal: [{ crcl_min: 30, crcl_max: 60, action: "reduce_dose", set_value: 1000, note: "CrCl 30–60: 1 g every 12 h" },
        { crcl_min: 10, crcl_max: 29.999, action: "reduce_dose", set_value: 1000, interval_h: 24, note: "CrCl 10–30: 1 g every 24 h" },
        { crcl_min: 0, crcl_max: 9.999, action: "reduce_dose", set_value: 1000, interval_h: 48, note: "CrCl < 10: 1 g every 48 h (or 500 mg every 24 h)" }],
      flags: ["Gram-negative only — add cover for mixed infection"], sources: ["UK-SmPC"] },
    { drug: "temocillin", indication_id: "high", label: "Critically ill — 2 g every 8 h (6 g/day)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 2000, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_daily: 6000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 2000, unit: "mg", whole: true }], rounding: "Whole vials",
      renal: [{ crcl_min: 0, crcl_max: 60, action: "avoid", note: "CrCl ≤ 60: use the renal table (1 g q12h, q24h or q48h) — high-dose regimen not adjusted in the SmPC" }],
      flags: ["Or continuous infusion after 2 g load"], sources: ["UK-SmPC"] }
  ],
  sources: [UK("Negaban (temocillin) 1 g powder for injection/infusion", 466, "26 Jan 2018"), NEML_SRC],
  dose: { tagline: "ESBL-stable Gram-negative penicillin (UTI, bacteraemia) — 2 g IV every 12 h; 2 g every 8 h if critically ill.",
    adult: [{ ind: "Gram-negative sepsis/UTI/LRTI", text: "2 g q12h; renal table.", calc: ["usual"] }, { ind: "Critically ill", text: "2 g q8h.", calc: ["high"] }],
    child: [{ ind: "—", text: "Insufficient data." }] }
});

FDB_M("amorolfine", {
  inn: "Amorolfine", atc: "D01AE16", cls: "Topical morpholine antifungal (nail lacquer)",
  linked: ["terbinafine", "itraconazole", "ciclopirox"],
  forms: ["Nail lacquer 5% w/v with files and cleaning pads (Curanail, Loceryl) [UK-SmPC].", "Cream 0.25% in some countries [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits fungal ergosterol synthesis (Δ14-reductase and Δ7–Δ8 isomerase) [UNVERIFIED-KNOWLEDGE].",
  pk: ["No systemic effect expected from topical use [UK-SmPC]."],
  ind: { adult: ["Mild distal and lateral subungual onychomycosis by dermatophytes, yeasts or moulds, up to 2 nails [UK-SmPC]."], paed: ["Children should not be treated (no experience) [UK-SmPC]."] },
  adult: [["Onychomycosis", "File and degrease the nail, apply to the whole nail once weekly; continue until the nail regrows — usually 6 months (fingers), 9–12 months (toes); review every ~3 months [UK-SmPC]."]],
  paed: { tiers: ["Not recommended [UK-SmPC]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: { other: "Refer if diabetes, poor circulation, immunosuppression, nail dystrophy, pain or inflammation [UK-SmPC]." },
  tox: { human: "No systemic overdose expected [UK-SmPC].", animal: LD, manage: "Symptomatic if swallowed [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Rare nail discoloration, brittle or broken nails [UK-SmPC]."], serious: ["Systemic allergic reaction (unknown frequency) [UK-SmPC]"] },
  monitor: ["Do not use files from affected nails on healthy nails; no artificial nails [UK-SmPC]."],
  local: notBT("Oral terbinafine (if available) or clotrimazole for skin."),
  calc: [],
  sources: [UK("Curanail (amorolfine) 5% w/v medicated nail lacquer", 9436, "30 Sep 2026"), NEML_SRC],
  dose: { tagline: "Weekly antifungal nail lacquer for mild fungal nails (≤ 2 nails) — 6 months fingers, 9–12 months toes.",
    adult: [{ ind: "Onychomycosis", text: "Once weekly to affected nails." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("dequalinium", {
  inn: "Dequalinium chloride", atc: "G01AC05", cls: "Quaternary ammonium antiseptic (vaginal)",
  linked: ["metronidazole", "clindamycin"],
  forms: ["Vaginal tablets 10 mg (Fluomizin) [UK-SmPC].", "Lozenges 0.25 mg for sore throat elsewhere [UNVERIFIED-KNOWLEDGE]."],
  moa: "Disrupts bacterial cell membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal absorption [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Bacterial vaginosis [UK-SmPC]."], paed: ["No data < 18 y [UK-SmPC]."] },
  adult: [["Bacterial vaginosis", "One 10 mg vaginal tablet deep into the vagina each evening for 6 days; pause during menstruation; complete the course [UK-SmPC]."]],
  paed: { tiers: ["No data < 18 y [UK-SmPC]."], transition: "Adults 18–55 y studied.", calcNote: "Vaginal tablet — fixed course." },
  adj: { preg: "Do not use within 12 h before birth [UK-SmPC]." },
  tox: { human: "Higher doses may ulcerate the vagina [UK-SmPC].", animal: LD, manage: "Vaginal lavage [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC].", "Vaginal or cervical ulceration [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Vaginal candidiasis, discharge, itching, burning [UK-SmPC]."], serious: ["Vaginal ulceration and maceration (not known frequency) [UK-SmPC]"] },
  monitor: ["See a doctor if symptoms persist or recur [UK-SmPC]."],
  local: notBT("Metronidazole (NEML) is first line for bacterial vaginosis."),
  calc: [],
  sources: [UK("Fluomizin (dequalinium chloride) 10 mg vaginal tablets", 1997, "6 Jan 2023"), NEML_SRC],
  dose: { tagline: "Antiseptic vaginal tablet for bacterial vaginosis — 10 mg at night for 6 nights.",
    adult: [{ ind: "Bacterial vaginosis", text: "10 mg PV nightly × 6." }],
    child: [{ ind: "< 18 y", text: "No data." }] }
});

FDB_M("hexetidine", {
  inn: "Hexetidine", atc: "A01AB12", cls: "Antiseptic mouthwash",
  linked: ["chlorhexidine", "benzydamine", "nystatin"],
  forms: ["Mouthwash 0.1% w/v, contains alcohol (Oraldene) [UK-SmPC]."],
  moa: "Broad-spectrum antibacterial and antifungal antiseptic [UK-SmPC].",
  pk: ["Do not swallow [UK-SmPC]."],
  ind: { adult: ["Minor mouth infections including thrush; gingivitis; sore throat; recurrent aphthous ulcers; halitosis; before and after dental surgery [UK-SmPC]."], paed: ["≥ 12 y [UK-SmPC]."] },
  adult: [["Mouth/throat", "Rinse or gargle ≥ 15 mL undiluted 2–3 times daily; spit out [UK-SmPC]."]],
  paed: { tiers: ["< 12 y: not recommended [UK-SmPC]."], transition: "Adult dose from 12 y.", calcNote: "Mouthwash — no calculator." },
  adj: {},
  tox: { human: "Large swallowed volume in a small child: alcohol intoxication [UK-SmPC].", animal: LD, manage: "Symptomatic [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Taste disturbance, mouth irritation (rare) [UK-SmPC]."], serious: ["Hypersensitivity [UK-SmPC]"] },
  monitor: ["Not for persistent symptoms [UK-SmPC]."],
  local: notBT("Chlorhexidine mouthwash is the usual alternative."),
  calc: [],
  sources: [UK("Oraldene (hexetidine 0.1% w/v) mouthwash", 5459, "10 Feb 2026"), NEML_SRC],
  dose: { tagline: "Antiseptic mouthwash for gum, throat and mouth infections — 15 mL rinse 2–3 times daily, spit out (≥ 12 y).",
    adult: [{ ind: "Mouth/throat", text: "15 mL 2–3×/day." }],
    child: [{ ind: "< 12 y", text: "Not recommended." }] }
});

FDB_M("propamidine", {
  inn: "Propamidine isetionate", atc: "S01AX15", cls: "Diamidine antiseptic eye drop",
  linked: ["chloramphenicol"],
  forms: ["Eye drops 0.1% w/v, with benzalkonium (Brolene) [UK-SmPC]."],
  moa: "Aromatic diamidine active against Gram-positive non-spore-forming bacteria, less against Gram-negatives; antifungal [UK-SmPC].",
  pk: ["Topical [UK-SmPC]."],
  ind: { adult: ["Minor eye infections such as conjunctivitis and blepharitis [UK-SmPC].", "Acanthamoeba keratitis (specialist, off-label) [UNVERIFIED-KNOWLEDGE]."], paed: ["Not separately stated [NEP]."] },
  adult: [["Minor eye infection", "1–2 drops up to 4 times daily; seek advice if not improved after 2 days [UK-SmPC]."]],
  paed: { tiers: ["Not separately stated [NEP]."], transition: "Adults.", calcNote: "Eye drops — no calculator." },
  adj: {},
  tox: { human: "Swallowing a full 10 mL bottle unlikely to cause toxicity [UK-SmPC].", animal: LD, manage: "Not needed [UK-SmPC]." },
  contra: ["Hypersensitivity [UK-SmPC]."],
  ae: { common: ["Stinging or burning [UK-SmPC]."], serious: ["Hypersensitivity [UK-SmPC]"] },
  monitor: ["Stop if vision is disturbed or symptoms worsen; not with contact lenses; discard 28 days after opening [UK-SmPC]."],
  local: notBT("Chloramphenicol eye drops are on the NEML."),
  calc: [],
  sources: [UK("Brolene (propamidine isetionate 0.1%) eye drops", 13181, "1 Nov 2021"), NEML_SRC],
  dose: { tagline: "Over-the-counter antiseptic eye drop for mild conjunctivitis/blepharitis — 1–2 drops up to 4 times daily.",
    adult: [{ ind: "Minor eye infection", text: "1–2 drops ≤ QDS." }],
    child: [{ ind: "—", text: "Not stated." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 */
(function(){ const B = {"amorolfine":{"IN":[["Amroltru","Avighna Medicare Pvt Ltd","Amroltru 0.25% Tube Of 15Gm Cream"],["Fungicros","Ranbaxy Laboratories (sun Pharma)","Fungicros Tube Of 30Gm Cream"],["Loceryl","Galderma India Pvt Ltd","Loceryl 5% Nail Lacquer 2.5Ml"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/amroltru-0-25-tube-of-15gm-cream-3553824","https://pharmeasy.in/online-medicine-order/fungicros-cream-30gm-177060","https://pharmeasy.in/online-medicine-order/loceryl-5-nail-lacquer-2-5ml-11033"]},"dequalinium":{"IN":[["Dequadin","Glaxosmithkline","Dequadin Lozenges"]],"BD":[["Dekalin VT","Nuvista Pharma PLC","10 mg"],["Dequa VT","Opsonin Pharma Ltd","10 mg"],["Dequadin VT","ACME Laboratories Ltd","10 mg"]],"src":["https://pharmeasy.in/online-medicine-order/dequadin-lozenges-43151","https://medex.com.bd/brands/29501/dekalin-vt-10-mg-vaginal-tablet","https://medex.com.bd/brands/36096/dequa-vt-10-mg-vaginal-tablet","https://medex.com.bd/brands/36421/dequadin-vt-10-mg-vaginal-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
