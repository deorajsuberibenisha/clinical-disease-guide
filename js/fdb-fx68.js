/* Clinical Disease Guide — Drug monograph database, batch FX-68 (11 Dec 2026): piperacillin, sulfanilamide (vaginal), glycine (urological irrigant).
   Index drugs with no current DailyMed label; text labels from Drugs@FDA (_work/research/fdaold/*.txt).
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-68 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const DISC = "Discontinued in the US (Drugs@FDA marketing status) — last FDA label shown; check local availability [FDA].";
const DAF = (t, url) => ["FDA", t + " (Drugs@FDA)", url];

FDB_M("piperacillin", {
  inn: "Piperacillin sodium", atc: "J01CA12", cls: "Ureidopenicillin (extended-spectrum, antipseudomonal penicillin)",
  linked: ["piperacillin-tazobactam", "gentamicin", "ceftazidime", "probenecid", "vecuronium"],
  forms: ["Powder for injection (IV or IM), piperacillin sodium (Pipracil); 1.85 mEq (42.5 mg) sodium per gram [FDA].", DISC, "Most countries now use piperacillin with tazobactam instead [UNVERIFIED-KNOWLEDGE]."],
  moa: "Bactericidal semisynthetic penicillin inhibiting cell-wall synthesis; active against gram-negative (incl. Pseudomonas aeruginosa), gram-positive and anaerobic bacteria; destroyed by many beta-lactamases [FDA].",
  pk: ["Not absorbed orally; IM peak ~30 min (2 g → ~36 µg/mL) [FDA].", "Half-life ~1 h; 60–80% excreted unchanged in urine in 24 h; also biliary (bile up to ~3200 µg/mL); 16% protein bound; enters CSF when meninges inflamed [FDA].", "Half-life ×2 in mild–moderate and ×5–6 in severe renal impairment; neonates 2–4× longer [FDA]."],
  ind: { adult: ["Serious infections due to susceptible organisms: intra-abdominal, urinary tract, gynaecological, septicaemia, lower respiratory, skin and skin structure, bone and joint, uncomplicated gonococcal urethritis [FDA].", "Surgical prophylaxis: intra-abdominal, vaginal or abdominal hysterectomy, caesarean section [FDA]."], paed: ["Safety and effectiveness not established; doses under 12 years not studied in controlled trials [FDA]."] },
  adult: [["Serious infections (septicaemia, nosocomial pneumonia, intra-abdominal, gynaecological, skin)", "12–18 g/day IV (200–300 mg/kg/day) divided every 4–6 h; usual 3–4 g every 4–6 h as a 20–30 min infusion [FDA]."], ["Complicated UTI", "8–16 g/day IV (125–200 mg/kg/day) divided every 6–8 h [FDA]."], ["Uncomplicated UTI; most community-acquired pneumonia", "6–8 g/day IM or IV (100–125 mg/kg/day) divided every 6–12 h [FDA]."], ["Uncomplicated gonorrhoea", "2 g IM once, with probenecid 1 g orally 30 min before [FDA]."], ["Maximum", "Usually 24 g/day; IM no more than 2 g per site [FDA]."], ["Duration", "Usually 7–10 days (gynaecological 3–10); continue 48–72 h after symptoms settle; S. pyogenes at least 10 days [FDA]."], ["Prophylaxis", "2 g IV just before surgery, repeat doses per procedure, stop within 24 h [FDA]."]],
  paed: { tiers: ["Not established; doses under 12 years not studied [FDA]."], transition: "Adults.", calcNote: "Fixed-dose calculator (adult serious infection)." },
  adj: { renal: "CrCl 20–40: complicated UTI 9 g/day (3 g every 8 h); serious systemic 12 g/day (4 g every 8 h); uncomplicated UTI no change. CrCl < 20: uncomplicated or complicated UTI 6 g/day (3 g every 12 h); serious systemic 8 g/day (4 g every 12 h). Haemodialysis: max 6 g/day (2 g every 8 h) plus 1 g after each dialysis [FDA].", hepatic: "With combined renal and hepatic failure, serum levels help guide dosing [FDA].", preg: "Category B; use only if clearly needed. Low concentrations in breast milk — caution [FDA].", other: "Sodium 255–765 mg (11–33 mEq) a day at usual doses — consider in heart failure [FDA]. Do not mix with an aminoglycoside in the same syringe or bag [FDA]." },
  tox: { human: "No specific data; penicillins in overdose can cause neuromuscular hyperirritability or seizures [FDA].", animal: LD, manage: "Stop the drug, symptomatic and supportive care; removed by haemodialysis, not peritoneal dialysis [FDA]." },
  contra: ["History of allergic reaction to any beta-lactam, including penicillins and/or cephalosporins [FDA]."],
  ae: { common: ["Thrombophlebitis 4%, injection-site pain or induration 2%, diarrhoea 2%, rash 1% [FDA]."], serious: ["Anaphylaxis (sometimes fatal) [FDA]", "Bleeding with abnormal coagulation tests, more in renal failure [FDA]", "SJS/TEN, interstitial nephritis, haemolytic anaemia, agranulocytosis, neutropenia with prolonged high doses [FDA]", "Seizures at high IV doses; hypokalaemia; C. difficile colitis [FDA]"] },
  monitor: ["Renal, hepatic and blood counts during prolonged therapy [FDA].", "Potassium in those with low reserves; coagulation with anticoagulants; methotrexate levels [FDA].", "Syphilis serology at gonorrhoea diagnosis and after 3 months [FDA]."],
  local: notBT("Piperacillin-tazobactam is the form in use [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "piperacillin", indication_id: "serious", label: "Serious infection — 4 g IV every 6 h (adult)", route: "IV", population: ADULT,
      basis: "fixed", dose: { value: 4000, unit: "mg", per: "dose" }, interval_h: 6, caps: { max_daily: 24000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 4000, unit: "mg" }], rounding: "Whole vials", renal_note: "CrCl 20–40: 4 g every 8 h; < 20: 4 g every 12 h; HD: 2 g every 8 h + 1 g after dialysis", flags: ["Range 3–4 g every 4–6 h (12–18 g/day)", "Infuse over 20–30 min", "Never mix with an aminoglycoside"], sources: ["FDA"] }
  ],
  sources: [DAF("PIPRACIL (piperacillin for injection) — Wyeth, NDA 50-545/S-053, label 2008", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2008/050545s053lbl.pdf"), NEML_SRC],
  dose: { tagline: "Antipseudomonal penicillin given alone (now usually with tazobactam) — 3–4 g IV every 4–6 h (US-discontinued).",
    cautionTitle: "Penicillin anaphylaxis",
    caution: "SERIOUS AND OCCASIONALLY FATAL HYPERSENSITIVITY (ANAPHYLACTIC/ANAPHYLACTOID) REACTIONS HAVE BEEN REPORTED IN PATIENTS ON PENICILLIN THERAPY. THESE REACTIONS ARE MORE LIKELY TO OCCUR IN INDIVIDUALS WITH A HISTORY OF PENICILLIN HYPERSENSITIVITY AND/OR A HISTORY OF SENSITIVITY TO MULTIPLE ALLERGENS. ... BEFORE INITIATING THERAPY WITH PIPRACIL, CAREFUL INQUIRY SHOULD BE MADE CONCERNING PREVIOUS HYPERSENSITIVITY REACTIONS TO PENICILLINS, CEPHALOSPORINS OR OTHER ALLERGENS. IF AN ALLERGIC REACTION OCCURS, PIPRACIL SHOULD BE DISCONTINUED AND APPROPRIATE THERAPY INSTITUTED [FDA].",
    adult: [{ ind: "Serious infection", text: "3–4 g IV every 4–6 h; max 24 g/day.", calc: ["serious"] }, { ind: "Complicated UTI", text: "8–16 g/day IV divided every 6–8 h." }, { ind: "Gonorrhoea", text: "2 g IM once + probenecid 1 g." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulfanilamide", {
  inn: "Sulfanilamide (vaginal)", atc: "D06BA05", cls: "Sulfonamide anti-infective — vaginal cream",
  linked: ["clotrimazole", "miconazole", "fluconazole", "nystatin", "sulfadiazine"],
  forms: ["Vaginal cream 15% in an acid-buffered base (pH ~4.3), 4 oz tube with applicator (AVC) [FDA].", DISC],
  moa: "Blocks metabolic processes needed for bacterial growth; the acid base favours normal vaginal lactobacilli [FDA].",
  pk: ["Absorbed from the vaginal mucosa — the usual oral-sulfonamide precautions apply [FDA].", "Crosses the placenta (fetal levels 50–90% of maternal) and enters breast milk [FDA]."],
  ind: { adult: ["Vulvovaginitis caused by Candida albicans [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Candida vulvovaginitis", "One applicatorful (about 6 g) intravaginally once or twice daily; continue for 30 days even though symptoms improve within a few days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Topical (vaginal) — no calculator." },
  adj: { preg: "Category C; give only if clearly needed; use applicators with caution after the seventh month [FDA]. Avoid while breast-feeding — sulfonamides in milk have caused kernicterus [FDA]." },
  tox: { human: "No reports of accidental overdose [FDA].", animal: "Oral LD50 of sulfanilamide 3700–4200 mg/kg (mice) [FDA].", manage: "Not known if dialysable; supportive [FDA]." },
  contra: ["Sensitivity to this product or to sulfonamides [FDA]."],
  ae: { common: ["Local discomfort or burning (local sensitivity 0.2% in trials) [FDA]."], serious: ["Systemic sulfonamide reactions: rash, hypersensitivity, agranulocytosis, aplastic anaemia, other blood dyscrasias (deaths reported with oral sulfonamides) [FDA]", "Rarely goitre, diuresis, hypoglycaemia [FDA]"] },
  monitor: ["Watch for skin rash or systemic toxicity — stop if they occur [FDA]."],
  local: notBT("Clotrimazole pessaries or fluconazole are the usual thrush treatments [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [DAF("AVC (sulfanilamide) Vaginal Cream 15% — NDA 6-530/S-019, label rev. 09/2011 (2013 approval)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2013/006530s019lbl.pdf"), NEML_SRC],
  dose: { tagline: "Old sulfonamide vaginal cream for Candida — one applicatorful once or twice daily for 30 days (US-discontinued).",
    cautionTitle: "Absorbed — treat as a systemic sulfonamide",
    caution: "Because sulfonamides are absorbed from the vaginal mucosa, the usual precautions for oral sulfonamides apply. Patients should be observed for skin rash or evidence of systemic toxicity, and if these develop, the medications should be discontinued [FDA].",
    adult: [{ ind: "Candida vulvovaginitis", text: "One applicatorful (~6 g) PV once or twice daily for 30 days." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("glycine", {
  inn: "Glycine 1.5% irrigation", atc: "B05CX03", cls: "Urological irrigating solution (non-electrolyte, slightly hypotonic)",
  linked: ["sorbitol", "mannitol", "sodium-chloride"],
  forms: ["1.5% Glycine Irrigation USP (1.5 g/100 mL; 200 mOsmol/L; pH ~6.1), 3000 mL flexible irrigation containers — not for injection [FDA]."],
  moa: "Non-haemolytic, non-conducting irrigant with a refractive index close to water — used for transurethral resection [FDA].",
  pk: ["Absorbed through opened prostatic venous sinuses; metabolised to serine and to ammonia (then urea); part excreted by the kidneys [FDA]."],
  ind: { adult: ["Irrigation during transurethral prostatic or bladder surgery [FDA]."], paed: ["Not addressed in the label [NEP]."] },
  adult: [["TURP / bladder surgery", "As required for irrigation, only through transurethral urological instruments [FDA]."], ["Bag height", "Absorption rises considerably if the container is more than 60 cm (24 in) above the patient [FDA]."]],
  paed: { tiers: ["Not addressed in the label [NEP]."], transition: "—", calcNote: "Irrigation volume as required — no calculator." },
  adj: { renal: "Contraindicated in anuria; caution in severe renal dysfunction [FDA].", hepatic: "Care if liver function is impaired — ammonia from glycine can accumulate [FDA].", other: "Caution in severe cardiopulmonary disease [FDA]." },
  tox: { human: "Large absorption (TURP syndrome): fluid overload, heart failure, hyponatraemia and water intoxication; literature reports hyperammonaemia, transient blindness, coma and digitalis toxicity [FDA].", animal: LD, manage: "Stop the irrigant and reassess fluid and electrolyte status [FDA]." },
  contra: ["Not for injection; anuria [FDA]."],
  ae: { common: ["Marked diuresis, fluid and electrolyte disturbance [FDA]."], serious: ["Hyponatraemia, water intoxication, pulmonary congestion, fulminant heart failure [FDA]", "Visual disturbances incl. transient blindness, convulsions, coma, hyperammonaemia [FDA]"] },
  monitor: ["Cardiovascular status before and during TURP [FDA].", "Serum sodium; fluid balance; ammonia if liver disease [FDA]."],
  local: notBT(),
  calc: [],
  sources: [DAF("1.5% Glycine Irrigation USP — B. Braun, NDA 16-784/S-035, label 2014", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/016784s035lbl.pdf"), NEML_SRC],
  dose: { tagline: "Irrigating fluid for TURP and bladder resection — absorption can cause hyponatraemia and fluid overload.",
    cautionTitle: "Absorbed irrigant is a systemic drug",
    caution: "Since irrigating fluids used during transurethral prostatectomy have been demonstrated to enter the systemic circulation in relatively large volumes, any irrigation solution must be regarded as a systemic drug. Absorption of large amounts of fluids containing glycine and the resultant osmotic diuresis may significantly affect cardiopulmonary and renal dynamics. Absorption of large amounts of irrigating solution can also result in pronounced hyponatremia and water intoxication [FDA].",
    adult: [{ ind: "TURP / bladder surgery", text: "As required for irrigation; bag ≤ 60 cm above patient." }],
    child: [{ ind: "—", text: "Not addressed." }] }
});

})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-11 — not yet checked for these three; left empty */
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
