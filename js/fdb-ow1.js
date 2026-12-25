/* Clinical Disease Guide — Drug monograph database, batch OW-1 (10 Dec 2026, owner request "next two batches of drugs"):
   polystyrene-sulfonate (sodium), sodium-zirconium-cyclosilicate, sucroferric-oxyhydroxide, polymyxin-b, sodium-tetradecyl-sulfate.
   US FDA labels (DailyMed). Named OW-1 (not CU-54) so it never clashes with the auto CU run.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // OW-1 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });

FDB_M("polystyrene-sulfonate", {
  inn: "Sodium polystyrene sulfonate", atc: "V03AE01", cls: "Potassium-binding cation-exchange resin (sodium form)", risk: "Standard",
  linked: ["calcium-polystyrene-sulfonate", "patiromer", "sodium-zirconium-cyclosilicate", "calcium-gluconate"],
  forms: ["Oral/rectal suspension 15 g per 60 mL (contains sorbitol; 1,500 mg = 65 mEq sodium per 60 mL) [FDA].", "Powder for suspension also marketed (e.g. Kionex) [FDA]."],
  moa: "Exchanges sodium for potassium in the gut; in vivo exchange efficiency about 33% [FDA].",
  pk: ["Lowers potassium over hours to days — not enough alone for emergencies [FDA].", "Binds other oral drugs: give at least 3 h before or after them (6 h in gastroparesis) [FDA]."],
  ind: { adult: ["Hyperkalaemia [FDA]."], paed: ["Effectiveness in children not established; contraindicated in neonates [FDA]."] },
  adult: [["Oral", "15 g (60 mL) one to four times daily; average 15–60 g/day [FDA]."], ["Rectal (less effective)", "Enema 30 g (120 mL) to 50 g (200 mL) every 6 h, retained as long as possible, then a sodium-free cleansing enema [FDA]."], ["Position", "Give upright (aspiration risk) [FDA]."]],
  paed: { tiers: ["Smaller children and infants: lower doses, calculated on about 1 mEq potassium bound per gram of resin [FDA].", "Neonates: oral or rectal use contraindicated [FDA].", "Infant and child: 1 g/kg per dose — by mouth every 6 h (maximum 15 g per dose) or rectally every 2–6 h (maximum 30–50 g); not in newborns with slow gut (Harriet Lane)"], transition: "Adult dose in older children at the clinician's judgement [NEP].", calcNote: "No weight-based label dose — no child calculator." },
  adj: { renal: "Used in kidney failure; sodium load (one-third of resin sodium delivered) may worsen oedema or heart failure [FDA].", other: "Stop if constipation develops [FDA]." },
  tox: { human: "Hypokalaemia, hypocalcaemia, hypomagnesaemia; weakness to paralysis or apnoea, tetany, arrhythmias [FDA].", animal: LD, manage: "Correct potassium, calcium, magnesium; remove resin with laxatives or enemas [FDA]." },
  contra: ["Hypokalaemia [FDA].", "Hypersensitivity to polystyrene sulfonate resins [FDA].", "Obstructive bowel disease [FDA].", "Oral or rectal use in neonates [FDA]."],
  ae: { common: ["Gastric irritation, anorexia, nausea, vomiting, constipation; occasionally diarrhoea [FDA]."], serious: ["Intestinal necrosis, bleeding, ischaemic colitis, perforation — mostly with sorbitol [FDA]", "Hypokalaemia, hypocalcaemia, hypomagnesaemia, sodium retention [FDA]", "Faecal impaction (rectal, children); bezoars [FDA]", "Aspiration bronchitis/bronchopneumonia [FDA]"] },
  monitor: ["Serum potassium frequently within each 24 h; ECG; calcium and magnesium [FDA].", "Bowel movements [FDA]."],
  local: { neml: "Sodium form not on the Bhutan NEML 2025; calcium polystyrene sulfonate powder is listed (supplied to DH with medical officer) [BT-NEML].", strengths: "Use calcium polystyrene sulfonate in Bhutan.", stg: "Not in Bhutan STG 2024 [BT-STG]." },
  calc: [
    { drug: "polystyrene-sulfonate", indication_id: "oral", label: "Hyperkalaemia, oral — 15 g (60 mL) one to four times daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 15, unit: "g", per: "dose" }, interval_h: null, caps: { max_single: 15, max_daily: 60, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "suspension", strength: 0.25, unit: "g/mL" }], rounding: "60 mL per 15 g", flags: ["1–4 times daily (15–60 g/day)", "Upright", "Other oral drugs ≥ 3 h apart", "Not for emergencies alone"], sources: ["FDA"] },
    { drug: "polystyrene-sulfonate", indication_id: "rectal", label: "Hyperkalaemia, retention enema — 30–50 g every 6 h", route: "PR", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "g", per: "dose", value_max: 50 }, interval_h: 6, caps: { max_single: 50, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "suspension", strength: 0.25, unit: "g/mL" }], rounding: "120–200 mL", flags: ["Less effective than oral", "Follow with sodium-free cleansing enema"], sources: ["FDA"] }
  ],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], ["FDA", "Sodium polystyrene sulfonate suspension (SPS) — US prescribing information, label 2026-10-06", CU_DM("3c3b02a3-9a75-40a5-889d-97318faf881f")], NEML_SRC],
  dose: { tagline: "Sodium resin for hyperkalaemia — 15 g orally 1–4 times daily; slow onset, watch for bowel necrosis and low potassium.",
    cautionTitle: "Intestinal necrosis",
    caution: "Cases of intestinal necrosis, which may be fatal, and other serious gastrointestinal adverse events (bleeding, ischemic colitis, perforation) have been reported in association with sodium polystyrene sulfonate use. The majority of these cases reported the concomitant use of sorbitol. Concomitant administration of additional sorbitol is not recommended. Use only in patients who have normal bowel function. Discontinue use in patients who develop constipation. [FDA]",
    adult: [{ ind: "Hyperkalaemia (oral)", text: "15 g 1–4 times daily.", calc: ["oral"] }, { ind: "Hyperkalaemia (enema)", text: "30–50 g every 6 h.", calc: ["rectal"] }],
    child: [{ ind: "Infants/children", text: "Lower doses (≈ 1 mEq K per g resin); not in neonates." }, { ind: "High potassium (Harriet Lane)", text: "1 g/kg per dose: oral every 6 h (max 15 g), rectal every 2–6 h (max 30–50 g)." }] }
});

FDB_M("sodium-zirconium-cyclosilicate", {
  inn: "Sodium zirconium cyclosilicate", atc: "V03AE10", cls: "Potassium binder (non-absorbed zirconium silicate)", risk: "Standard",
  linked: ["patiromer", "polystyrene-sulfonate", "calcium-polystyrene-sulfonate"],
  forms: ["Powder for oral suspension 5 g and 10 g packets (Lokelma) [FDA]."],
  moa: "Traps potassium in exchange for hydrogen and sodium in the gut lumen, increasing faecal potassium [FDA].",
  pk: ["Not absorbed [FDA].", "Potassium falls from about 1 h after starting 10 g TDS [FDA].", "Raises gastric pH briefly — give other oral drugs 2 h before or after [FDA]."],
  ind: { adult: ["Hyperkalaemia in adults; not for emergency treatment of life-threatening hyperkalaemia (delayed onset) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start", "10 g three times daily for up to 48 h [FDA]."], ["Maintenance", "10 g once daily; adjust by 5 g at ≥ 1-week intervals; range 5 g every other day to 15 g daily [FDA]."], ["Chronic haemodialysis", "5 g once daily on non-dialysis days (10 g if K > 6.5); range 5–15 g [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Fixed." },
  adj: { renal: "Haemodialysis: non-dialysis days only; hypokalaemia risk [FDA].", other: "About 400 mg sodium per 5 g — watch for oedema in heart failure or kidney disease [FDA]." },
  tox: { human: "Hypokalaemia expected [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Check potassium; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["None [FDA]."],
  ae: { common: ["Oedema (4.4% at 5 g, 5.9% at 10 g, 16.1% at 15 g vs 2.4% placebo) [FDA]."], serious: ["Hypokalaemia (especially on haemodialysis) [FDA]", "Worsening GI motility disorders [FDA]"] },
  monitor: ["Serum potassium; on haemodialysis check after 1 week [FDA].", "Oedema and sodium intake [FDA]."],
  local: notBT("Calcium polystyrene sulfonate is the NEML potassium binder."),
  calc: [
    { drug: "sodium-zirconium-cyclosilicate", indication_id: "start", label: "Hyperkalaemia, start — 10 g three times daily for up to 48 h", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "g", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 10, unit: "g", whole: true }], rounding: "1 packet in ~3 tablespoons water", flags: ["Up to 48 h only", "Not for emergencies"], sources: ["FDA"] },
    { drug: "sodium-zirconium-cyclosilicate", indication_id: "maint", label: "Hyperkalaemia, maintenance — 10 g once daily", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "g", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 5, unit: "g", whole: true }], rounding: "Whole 5 g packets", flags: ["Range 5 g every other day to 15 g daily", "Adjust by 5 g at ≥ 1-week intervals"], sources: ["FDA"] },
    { drug: "sodium-zirconium-cyclosilicate", indication_id: "hd", label: "Chronic haemodialysis — 5 g once daily on non-dialysis days", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 5, unit: "g", per: "dose" }, interval_h: 24, caps: { max_single: 15, max_daily: 15, unit: "g" }, weight_basis: "NEP",
      formulations: [{ form: "packet", strength: 5, unit: "g", whole: true }], rounding: "1 packet", flags: ["Non-dialysis days only", "10 g start if K > 6.5 mEq/L", "Range 5–15 g"], sources: ["FDA"] }
  ],
  sources: [["FDA", "LOKELMA (sodium zirconium cyclosilicate) — AstraZeneca, US prescribing information, label 2026-11-11", CU_DM("90bf8e28-748d-4e4b-a19f-9cf483370eff")], NEML_SRC],
  dose: { tagline: "Potassium binder — 10 g TDS up to 48 h, then 10 g daily (5 g on non-dialysis days in haemodialysis); not for emergencies.",
    adult: [{ ind: "Hyperkalaemia (start)", text: "10 g TDS ≤ 48 h.", calc: ["start"] }, { ind: "Maintenance", text: "10 g daily (5 g alt days–15 g).", calc: ["maint"] }, { ind: "Haemodialysis", text: "5 g on non-dialysis days.", calc: ["hd"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sucroferric-oxyhydroxide", {
  inn: "Sucroferric oxyhydroxide", atc: "V03AE05", cls: "Iron-based phosphate binder", risk: "Standard",
  linked: ["sevelamer", "calcium-acetate", "lanthanum-carbonate"],
  forms: ["Chewable tablets 500 mg iron (= 2,500 mg sucroferric oxyhydroxide) and 250 mg iron (Velphoro) [FDA]."],
  moa: "Binds dietary phosphate in the gut by ligand exchange; bound phosphate leaves in faeces [FDA].",
  pk: ["Iron absorption low — systemic iron toxicity risk low [FDA].", "Doxycycline, aspirin, cefalexin ≥ 1 h before; levothyroxine ≥ 4 h before [FDA]."],
  ind: { adult: ["Control of serum phosphorus in CKD on dialysis [FDA]."], paed: ["Same, from 6 years [FDA]."] },
  adult: [["Start", "500 mg (iron) three times daily with meals, chewed or crushed [FDA]."], ["Titrate", "By 500 mg/day as often as weekly to target phosphorus; studied up to 3,000 mg/day [FDA]."]],
  paed: { tiers: ["6 to < 9 years: 250 mg three times daily; titrate by 250 mg/day [FDA].", "9 to < 12 years: 500 mg twice daily; titrate by 500 mg/day [FDA].", "≥ 12 years: as adults [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Age bands, fixed." },
  adj: { renal: "For dialysis patients [FDA].", hepatic: "Significant hepatic disorders not studied — monitor [FDA].", other: "Haemochromatosis/iron accumulation, peritonitis on PD, major GI surgery not studied — monitor iron [FDA]." },
  tox: { human: "No overdose reports; hypophosphataemia possible [FDA].", animal: LD, manage: "Treat hypophosphataemia by standard practice [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Discoloured (black) faeces 12%, diarrhoea 6% [FDA]."], serious: ["Iron accumulation in predisposed patients [FDA]"] },
  monitor: ["Serum phosphorus during titration and regularly after [FDA].", "Iron status in at-risk patients [FDA]."],
  local: notBT("Sevelamer 800 mg is on the NEML 2025."),
  calc: [
    { drug: "sucroferric-oxyhydroxide", indication_id: "adult", label: "Hyperphosphataemia on dialysis, ≥ 12 y — 500 mg three times daily with meals (start)", route: "PO", population: pop(144, null, null, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 8, caps: {}, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 500, unit: "mg/tab", whole: true }], rounding: "1 tablet (mg iron)", flags: ["Chew or crush", "With meals", "Titrate by 500 mg/day weekly"], sources: ["FDA"] },
    { drug: "sucroferric-oxyhydroxide", indication_id: "c9", label: "9 to < 12 years — 500 mg twice daily with meals (start)", route: "PO", population: pop(108, 144, null, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: 12, caps: {}, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 500, unit: "mg/tab", whole: true }], rounding: "1 tablet", flags: ["Titrate by 500 mg/day"], sources: ["FDA"] },
    { drug: "sucroferric-oxyhydroxide", indication_id: "c6", label: "6 to < 9 years — 250 mg three times daily with meals (start)", route: "PO", population: pop(72, 108, null, null),
      basis: "fixed", dose: { value: 250, unit: "mg", per: "dose" }, interval_h: 8, caps: {}, weight_basis: "NEP",
      formulations: [{ form: "chewable tablet", strength: 250, unit: "mg/tab", whole: true }], rounding: "1 tablet", flags: ["Titrate by 250 mg/day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "VELPHORO (sucroferric oxyhydroxide) chewable tablet — Fresenius Medical Care, US prescribing information, label 2026-10-26", CU_DM("237da26c-f38c-4faa-93ad-735e71c9d0c1")], NEML_SRC],
  dose: { tagline: "Iron-based phosphate binder for dialysis — 500 mg (iron) TDS chewed with meals; black stools expected.",
    adult: [{ ind: "Hyperphosphataemia (dialysis)", text: "500 mg TDS with meals.", calc: ["adult"] }],
    child: [{ ind: "≥ 12 y", text: "500 mg TDS.", calc: ["adult"] }, { ind: "9–< 12 y", text: "500 mg BD.", calc: ["c9"] }, { ind: "6–< 9 y", text: "250 mg TDS.", calc: ["c6"] }] }
});

FDB_M("polymyxin-b", {
  inn: "Polymyxin B", atc: "J01XB02", cls: "Polymyxin antibiotic", risk: "Standard",
  linked: ["colistin", "neomycin-polymyxin-bacitracin-eye"],
  forms: ["Powder for injection 500,000 units per vial (IV, IM, intrathecal, ophthalmic) [FDA]."],
  moa: "Cationic detergent-like action on Gram-negative bacterial membranes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Accumulates in kidney impairment — high levels cause neurotoxicity [FDA].", "Reconstituted solutions: refrigerate; discard after 72 h [FDA]."],
  ind: { adult: ["Acute infections by susceptible Pseudomonas aeruginosa: urinary tract, meninges (intrathecal only), bloodstream; eye infections [FDA].", "Serious infections by susceptible H. influenzae (meningitis), E. coli (UTI), Aerobacter aerogenes and Klebsiella pneumoniae (bacteraemia) when less toxic drugs fail [FDA]."], paed: ["As adults; infant doses in label [FDA]."] },
  adult: [["IV", "15,000–25,000 units/kg/day (normal kidneys), infusion every 12 h; total must not exceed 25,000 units/kg/day [FDA]."], ["IM (not routine — painful)", "25,000–30,000 units/kg/day divided every 4 or 6 h [FDA]."], ["Intrathecal (meningitis)", "50,000 units daily for 3–4 days, then every other day for ≥ 2 weeks after CSF cultures negative [FDA]."]],
  paed: { tiers: ["Children: IV and IM as adults [FDA].", "Infants (normal kidneys): up to 40,000 units/kg/day IV or IM; up to 45,000 units/kg/day used in prematures and newborns with Pseudomonas sepsis [FDA].", "Intrathecal under 2 years: 20,000 units daily for 3–4 days or 25,000 units every other day; then 25,000 units every other day [FDA]."], transition: "Adult per-kg dose; intrathecal adult dose from 2 years.", calcNote: "Units per kg per day, actual weight." },
  adj: { renal: "Reduce from 15,000 units/kg/day downward in kidney impairment; falling urine output or rising BUN — stop [FDA]." },
  tox: { human: "Neurotoxicity (paraesthesia, ataxia, respiratory paralysis) and nephrotoxicity [FDA].", animal: LD, manage: "Stop; assisted ventilation for respiratory paralysis [FDA]." },
  contra: ["Prior hypersensitivity to polymyxins [FDA]."],
  ae: { common: ["Severe pain at IM sites; thrombophlebitis at IV sites; facial flushing, drug fever, urticaria [FDA]."], serious: ["Nephrotoxicity (albuminuria, casts, azotaemia) [FDA]", "Neurotoxicity, apnoea with muscle relaxants [FDA]", "Pseudo-Bartter syndrome (low K, alkalosis) [FDA]", "C. difficile diarrhoea [FDA]", "Meningeal irritation with intrathecal use [FDA]"] },
  monitor: ["Baseline and frequent renal function; drug levels where available [FDA].", "Electrolytes (K, Ca, Mg) [FDA].", "Breathing after anaesthesia or muscle relaxants [FDA]."],
  local: { neml: "Injection not on the Bhutan NEML 2025; polymyxin is listed only in neomycin + polymyxin + bacitracin eye preparations [BT-NEML].", strengths: "Not available as injection.", stg: "Not in Bhutan STG 2024 [BT-STG]." },
  calc: [
    { drug: "polymyxin-b", indication_id: "iv", label: "IV — 15,000–25,000 units/kg/day in 2 doses (every 12 h)", route: "IV", population: pop(12, null, null, null),
      basis: "mg_per_kg", dose: { value: 15000, unit: "units", per: "day", value_max: 25000 }, interval_h: 12, divided_doses: 2, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 500000, unit: "units/vial" }], rounding: "Nearest 1,000 units",
      renal_note: "Kidney impairment: reduce from 15,000 units/kg/day downward (no label table) [FDA].", flags: ["Max 25,000 units/kg/day", "Hospital use; check kidney function"], sources: ["FDA"] },
    { drug: "polymyxin-b", indication_id: "iv_infant", label: "IV, infants with normal kidneys — up to 40,000 units/kg/day in 2 doses", route: "IV", population: pop(0, 12, null, null),
      basis: "mg_per_kg", dose: { value: 40000, unit: "units", per: "day" }, interval_h: 12, divided_doses: 2, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 500000, unit: "units/vial" }], rounding: "Nearest 1,000 units", flags: ["Upper limit — normal kidney function only"], sources: ["FDA"] },
    { drug: "polymyxin-b", indication_id: "it", label: "Intrathecal, > 2 years — 50,000 units once daily (3–4 days), then every other day", route: "IT", population: pop(24, null, null, null),
      basis: "fixed", dose: { value: 50000, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 50000, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "intrathecal solution", strength: 50000, unit: "units/mL" }], rounding: "1 mL", flags: ["Pseudomonas meningitis", "Continue ≥ 2 weeks after CSF sterile"], sources: ["FDA"] },
    { drug: "polymyxin-b", indication_id: "it_u2", label: "Intrathecal, < 2 years — 20,000 units once daily (3–4 days)", route: "IT", population: pop(0, 24, null, null),
      basis: "fixed", dose: { value: 20000, unit: "units", per: "dose" }, interval_h: 24, caps: { max_single: 25000, unit: "units" }, weight_basis: "NEP",
      formulations: [{ form: "intrathecal solution", strength: 50000, unit: "units/mL" }], rounding: "0.4 mL", flags: ["Then 25,000 units every other day"], sources: ["FDA"] }
  ],
  sources: [["FDA", "Polymyxin B for Injection 500,000 units — Xellia, US prescribing information, label 2026-06-22", CU_DM("b56f18c0-ef5e-4ed9-a5af-f79f3cd189b6")], NEML_SRC],
  dose: { tagline: "Polymyxin for resistant Gram-negatives — IV 15,000–25,000 units/kg/day in 2 doses; nephro- and neurotoxic.",
    boxedTitle: "Hospital use; nephrotoxicity and neurotoxicity",
    boxed: "CAUTION: WHEN THIS DRUG IS GIVEN INTRAMUSCULARLY AND/OR INTRATHECALLY, IT SHOULD BE GIVEN ONLY TO HOSPITALIZED PATIENTS, SO AS TO PROVIDE CONSTANT SUPERVISION BY A PHYSICIAN. RENAL FUNCTION SHOULD BE CAREFULLY DETERMINED AND PATIENTS WITH RENAL DAMAGE AND NITROGEN RETENTION SHOULD HAVE REDUCED DOSAGE. PATIENTS WITH NEPHROTOXICITY DUE TO POLYMYXIN B SULFATE USUALLY SHOW ALBUMINURIA, CELLULAR CASTS, AND AZOTEMIA. DIMINISHING URINE OUTPUT AND A RISING BUN ARE INDICATIONS FOR DISCONTINUING THERAPY WITH THIS DRUG. NEUROTOXIC REACTIONS MAY BE MANIFESTED BY IRRITABILITY, WEAKNESS, DROWSINESS, ATAXIA, PERIORAL PARESTHESIA, NUMBNESS OF THE EXTREMITIES, AND BLURRING OF VISION. THESE ARE USUALLY ASSOCIATED WITH HIGH SERUM LEVELS FOUND IN PATIENTS WITH IMPAIRED RENAL FUNCTION AND/OR NEPHROTOXICITY. THE CONCURRENT OR SEQUENTIAL USE OF OTHER NEUROTOXIC AND/OR NEPHROTOXIC DRUGS WITH POLYMYXIN B SULFATE, PARTICULARLY BACITRACIN, STREPTOMYCIN, NEOMYCIN, KANAMYCIN, GENTAMICIN, TOBRAMYCIN, AMIKACIN, CEPHALORIDINE, PAROMOMYCIN, VIOMYCIN, AND COLISTIN SHOULD BE AVOIDED. THE NEUROTOXICITY OF POLYMYXIN B SULFATE CAN RESULT IN RESPIRATORY PARALYSIS FROM NEUROMUSCULAR BLOCKADE, ESPECIALLY WHEN THE DRUG IS GIVEN SOON AFTER ANESTHESIA AND/OR MUSCLE RELAXANTS. USAGE IN PREGNANCY: THE SAFETY OF THIS DRUG IN HUMAN PREGNANCY HAS NOT BEEN ESTABLISHED. [FDA]",
    adult: [{ ind: "Serious Gram-negative infection (IV)", text: "15,000–25,000 units/kg/day ÷ 12-hourly.", calc: ["iv"] }, { ind: "Pseudomonas meningitis (IT)", text: "50,000 units daily, then alternate days.", calc: ["it"] }],
    child: [{ ind: "≥ 1 y (IV)", text: "As adults per kg.", calc: ["iv"] }, { ind: "Infants (IV)", text: "Up to 40,000 units/kg/day.", calc: ["iv_infant"] }, { ind: "> 2 y (IT)", text: "50,000 units.", calc: ["it"] }, { ind: "< 2 y (IT)", text: "20,000 units daily.", calc: ["it_u2"] }] }
});

FDB_M("sodium-tetradecyl-sulfate", {
  inn: "Sodium tetradecyl sulfate", atc: "C05BB04", cls: "Sclerosing agent", risk: "Standard",
  linked: [],
  forms: ["Injection 1% and 3% (3% = 60 mg/2 mL vial) for IV use [FDA]."],
  moa: "Detergent sclerosant — damages vein endothelium so the vein closes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Acts locally at injection site [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Small uncomplicated varicose veins of the legs with simple dilation and competent valves [FDA]."], paed: ["Not established [NEP]."] },
  adult: [["Strength", "1% for most; 3% for larger varicosities [FDA]."], ["Volume", "0.5–2 mL per injection (preferably 1 mL maximum); maximum 10 mL per treatment session [FDA]."], ["Test dose", "0.5 mL into a varicosity, observe several hours before a second or larger dose [FDA]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Volume-based procedure — no calculator." },
  adj: { other: "Extreme caution with arterial disease (marked arteriosclerosis, Buerger disease) [FDA]." },
  tox: { human: "Not described beyond adverse reactions [FDA].", animal: LD, manage: "Resuscitation equipment at hand; treat anaphylaxis [FDA]." },
  contra: ["Hypersensitivity; acute superficial thrombophlebitis; valvular or deep vein incompetence; huge superficial veins with wide communications to deep veins; phlebitis migrans; acute cellulitis; allergic conditions; acute infections [FDA].", "Varicosities from abdominal/pelvic tumours (unless removed); bedridden patients [FDA].", "Uncontrolled diabetes, toxic hyperthyroidism, tuberculosis, asthma, neoplasm, sepsis, blood dyscrasias, acute respiratory or skin disease [FDA]."],
  ae: { common: ["Local pain, urticaria, ulceration; permanent discoloration along the vein [FDA]."], serious: ["Anaphylaxis, including fatal [FDA]", "Tissue necrosis after extravasation [FDA]", "DVT and pulmonary embolism (up to 4 weeks) [FDA]", "Stroke, TIA, MI (arterial/air embolism) [FDA]"] },
  monitor: ["Duplex ultrasound for deep venous patency before treatment [FDA].", "Follow-up for DVT; compression after treatment [FDA]."],
  local: notBT(""),
  calc: [],
  sources: [["FDA", "Sodium tetradecyl sulfate injection 3% — Hikma, US prescribing information, label 2024-06-26", CU_DM("997394e1-ec1f-4093-e053-2a95a90a0ea0")], NEML_SRC],
  dose: { tagline: "Vein sclerosant — 0.5–2 mL (preferably ≤ 1 mL) per injection, max 10 mL per session; test dose first.",
    cautionTitle: "Anaphylaxis, extravasation necrosis, thromboembolism",
    caution: "Severe adverse local effects, including tissue necrosis, may occur following extravasation. Emergency resuscitation equipment should be immediately available. Allergic reactions, including fatal anaphylaxis, have been reported. The development of deep vein thrombosis and pulmonary embolism have been reported following sclerotherapy treatment of superficial varicosities. Stroke, transient ischemic attack, myocardial infarction, and impaired cardiac function have been reported in close temporal relationship with STS administration. [FDA]",
    adult: [{ ind: "Varicose veins", text: "0.5–2 mL per site (1% or 3%); ≤ 10 mL per session." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
