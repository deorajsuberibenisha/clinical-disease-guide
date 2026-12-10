/* Clinical Disease Guide — Drug monograph database, batch FX-45 (10 Dec 2026): acrivastine, sulbactam, tazobactam, monobenzone, hydroquinone.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-45 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const DISC = "Discontinued in the US — last FDA label shown; check local availability.";

FDB_M("acrivastine", {
  inn: "Acrivastine", atc: "R06AX18", cls: "Short-acting non-sedating H1 antihistamine (alkylamine)",
  linked: ["pseudoephedrine", "cetirizine", "loratadine"],
  forms: ["US: SEMPREX-D capsules acrivastine 8 mg + pseudoephedrine 60 mg [FDA].", "Acrivastine 8 mg capsules alone elsewhere (e.g. UK OTC) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Peripheral H1 receptor antagonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Mostly renal (55–75% unchanged); t½ prolonged in renal impairment [FDA]."],
  ind: { adult: ["Seasonal allergic rhinitis (with decongestant when both needed) [FDA]."], paed: ["≥ 12 y [FDA]."] },
  adult: [["Allergic rhinitis", "1 capsule (8 mg/60 mg) every 4–6 h, four times daily [FDA]."], ["Kidney", "t½ +50% at CrCl 26–48 and +130% below 17 — avoid or reduce [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["≥ 12 y: as adults; < 12 y not established [FDA]."], transition: "Same.", calcNote: "Fixed combination capsule." },
  adj: { renal: "Accumulates in renal impairment [FDA]." },
  tox: { human: "Agitation, tachycardia, hypertension (pseudoephedrine) [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Sensitivity to acrivastine, alkylamine antihistamines (e.g. triprolidine), pseudoephedrine or other sympathomimetics [FDA].", "Severe hypertension or severe coronary artery disease [FDA].", "MAO inhibitors or within 14 days [FDA]."],
  ae: { common: ["Drowsiness, headache, dry mouth, insomnia, nervousness [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypertensive response; arrhythmia (pseudoephedrine) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["BP in hypertension, diabetes, IHD, glaucoma, prostatic hypertrophy [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "SEMPREX-D (acrivastine and pseudoephedrine HCl) capsules — NDA019806, label 2018-04 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/019806s013lbl.pdf"], NEML_SRC],
  dose: { tagline: "Fast, short-acting antihistamine (US only with pseudoephedrine) — 1 capsule four times daily, ≥ 12 y.",
    adult: [{ ind: "Hay fever", text: "1 capsule q4–6h, QDS." }],
    child: [{ ind: "≥ 12 y", text: "As adults." }] }
});

FDB_M("sulbactam", {
  inn: "Sulbactam", atc: "J01CG01", cls: "β-lactamase inhibitor (with ampicillin; intrinsic anti-Acinetobacter activity)",
  linked: ["ampicillin", "piperacillin-tazobactam", "meropenem"],
  forms: ["UNASYN vials 1.5 g (ampicillin 1 g + sulbactam 0.5 g), 3 g, 15 g bulk (2:1) [FDA].", "Sulbactam–durlobactam for Acinetobacter (separate product) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Irreversibly inhibits many plasmid β-lactamases, protecting ampicillin [FDA].",
  pk: ["Renal; ratio with ampicillin constant at any kidney function; dialysable [FDA]."],
  ind: { adult: ["Skin/soft tissue, intra-abdominal and gynaecological infections (as ampicillin–sulbactam) [FDA]."], paed: ["≥ 1 y: skin and skin-structure infections [FDA]."] },
  adult: [["Ampicillin–sulbactam", "1.5–3 g (total) IV/IM every 6 h; sulbactam max 4 g/day [FDA]."], ["CrCl 15–29", "1.5–3 g every 12 h [FDA]."], ["CrCl 5–14", "1.5–3 g every 24 h [FDA]."]],
  paed: { tiers: ["≥ 1 y: 300 mg/kg/day total (200 ampicillin + 100 sulbactam mg/kg/day) IV in 4 doses; ≥ 40 kg adult dose [FDA]."], transition: "Adult dose ≥ 40 kg.", calcNote: "Dose is expressed as total combination grams." },
  adj: { renal: "Extend interval: CrCl 15–29 q12h; 5–14 q24h [FDA]." },
  tox: { human: "Seizures at high CSF levels [FDA].", animal: LD, manage: "Haemodialysis removes both [FDA]." },
  contra: ["Serious hypersensitivity to penicillins/β-lactams [FDA].", "Previous cholestatic jaundice/hepatic dysfunction with UNASYN [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["IM injection pain (16%), IV-site pain, thrombophlebitis, diarrhoea (3%), rash [FDA]."], serious: ["Anaphylaxis, SCAR [FDA]", "Hepatitis/cholestatic jaundice [UNVERIFIED-KNOWLEDGE]", "C. difficile [FDA]"] },
  monitor: ["Renal, hepatic, haematological function with prolonged use [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "UNASYN (ampicillin sodium and sulbactam sodium) for injection — NDA050608, label revised 2026 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050608Orig1s058lbl.pdf"], NEML_SRC],
  dose: { tagline: "β-lactamase inhibitor given as ampicillin–sulbactam — 1.5–3 g (total) every 6 h; sulbactam ≤ 4 g/day.",
    adult: [{ ind: "As UNASYN", text: "1.5–3 g q6h." }],
    child: [{ ind: "≥ 1 y", text: "300 mg/kg/day total ÷ q6h." }] }
});

FDB_M("tazobactam", {
  inn: "Tazobactam", atc: "J01CG02", cls: "β-lactamase inhibitor (with piperacillin or ceftolozane)",
  linked: ["piperacillin-tazobactam", "metronidazole", "meropenem"],
  forms: ["ZERBAXA vials ceftolozane 1 g + tazobactam 0.5 g (1.5 g) [FDA].", "With piperacillin (8:1) — see piperacillin-tazobactam [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits class A and some class C β-lactamases [UNVERIFIED-KNOWLEDGE].",
  pk: ["Renal [FDA]."],
  ind: { adult: ["As ceftolozane–tazobactam: cIAI (with metronidazole), cUTI incl. pyelonephritis, HABP/VABP [FDA]."], paed: ["From 32 weeks' gestational age [FDA]."] },
  adult: [["cIAI / cUTI", "ZERBAXA 1.5 g IV every 8 h over 1 h; cIAI 4–14 days, cUTI 7 days [FDA]."], ["HABP/VABP", "3 g IV every 8 h, 8–14 days [FDA]."], ["CrCl 30–50", "750 mg (HABP 1.5 g) q8h [FDA]."], ["CrCl 15–29", "375 mg (HABP 750 mg) q8h [FDA]."], ["Haemodialysis", "750 mg load then 150 mg q8h (HABP 2.25 g then 450 mg), after dialysis [FDA]."]],
  paed: { tiers: ["cIAI/cUTI: 30 mg/kg (max 1.5 g) q8h over 1 h [FDA].", "HABP/VABP < 2 y: 60 mg/kg; ≥ 2 y: 75 mg/kg (max 3 g) q8h over 2 h [FDA]."], transition: "Adult dose at max.", calcNote: "Dose expressed as combination (ceftolozane + tazobactam)." },
  adj: { renal: "Reduce at CrCl ≤ 50; lower efficacy at baseline CrCl 30–50 [FDA]." },
  tox: { human: "—", animal: LD, manage: "Haemodialysis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity to ceftolozane–tazobactam, piperacillin–tazobactam or other β-lactams [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Nausea, diarrhoea, headache, pyrexia (ZERBAXA) [UNVERIFIED-KNOWLEDGE]."], serious: ["Hypersensitivity/anaphylaxis [FDA]", "C. difficile [FDA]"] },
  monitor: ["CrCl at least daily if changing [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "ZERBAXA (ceftolozane and tazobactam) for injection — NDA206829, label revised 2026-05 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/206829s023lbl.pdf"], NEML_SRC],
  dose: { tagline: "β-lactamase inhibitor in piperacillin–tazobactam and ceftolozane–tazobactam — ZERBAXA 1.5 g (3 g for pneumonia) every 8 h.",
    adult: [{ ind: "ZERBAXA", text: "1.5 g q8h (HABP 3 g)." }],
    child: [{ ind: "≥ 32 wk GA", text: "30 mg/kg q8h (HABP 60–75 mg/kg)." }] }
});

FDB_M("monobenzone", {
  inn: "Monobenzone", atc: "D11AX", cls: "Permanent melanocytotoxic depigmenting agent (cream 20%)",
  linked: ["hydroquinone"],
  forms: ["Cream 20%, 35.4 g [FDA].", DISC],
  moa: "Melanocyte-toxic phenol causing permanent depigmentation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Final depigmentation in extensive (> 50% BSA) idiopathic vitiligo [FDA]."], paed: ["Not established < 12 y [FDA]."] },
  adult: [["Vitiligo depigmentation", "Thin layer to pigmented areas 2–3 times daily; effect in 1–4 months; stop if no result by 4 months; maintain ~2 times weekly [FDA]."]],
  paed: { tiers: ["Not established < 12 y [FDA]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Accidental ingestion — call poison centre [FDA].", animal: LD, manage: "—" },
  contra: ["Any condition other than disseminated vitiligo (not a cosmetic bleach; not for freckles, melasma) [FDA].", "Hypersensitivity [FDA]."],
  ae: { common: ["Mild transient irritation and sensitisation, erythema, eczema [FDA]."], serious: ["Irreversible depigmentation, incl. distant sites [FDA]"] },
  monitor: ["Sun protection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "BENOQUIN (monobenzone) cream 20% — NDA008173, label 2000 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2003/08173slr015_benoquin_lbl.pdf"], NEML_SRC],
  dose: { tagline: "Permanent depigmenting cream for extensive vitiligo only — thin layer 2–3 times daily for 1–4 months.",
    adult: [{ ind: "Vitiligo > 50% BSA", text: "BD–TDS; maintain twice weekly." }],
    child: [{ ind: "—", text: "Not established < 12 y." }] }
});

FDB_M("hydroquinone", {
  inn: "Hydroquinone", atc: "D11AX11", cls: "Melanin-synthesis (tyrosinase) inhibitor",
  linked: ["tretinoin", "fluocinolone-acetonide", "azelaic-acid", "monobenzone"],
  forms: ["TRI-LUMA cream: fluocinolone 0.01% + hydroquinone 4% + tretinoin 0.05% [FDA].", "Hydroquinone 2–4% creams (OTC/Rx) [UNVERIFIED-KNOWLEDGE]."],
  moa: "Inhibits tyrosinase, reducing melanin production [FDA].",
  pk: ["Topical [FDA]."],
  ind: { adult: ["Short-term treatment of moderate–severe facial melasma with sun avoidance (TRI-LUMA) [FDA]."], paed: ["Not established [UNVERIFIED-KNOWLEDGE]."] },
  adult: [["Melasma", "Thin film once daily ≥ 30 min before bedtime; daily SPF 30 and sun avoidance [FDA]."]],
  paed: { tiers: ["Not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adults.", calcNote: "Topical — no calculator." },
  adj: {},
  tox: { human: "Exogenous ochronosis with prolonged use [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Stop [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Erythema, desquamation, burning, dryness, itch, acne (> 5%) [FDA]."], serious: ["Exogenous ochronosis [UNVERIFIED-KNOWLEDGE]", "Teratogenic tretinoin content in TRI-LUMA [FDA]", "Steroid effects incl. HPA suppression (TRI-LUMA) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Skin response; limit duration [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [["FDA", "TRI-LUMA (fluocinolone acetonide, hydroquinone, tretinoin) cream — NDA021112, label 2014 (Drugs@FDA)", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/021112s009lbl.pdf"], NEML_SRC],
  dose: { tagline: "Skin-lightening tyrosinase inhibitor for melasma — thin film nightly with strict sun protection.",
    adult: [{ ind: "Melasma", text: "Once nightly + SPF 30." }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"monobenzone":{"IN":[["Benoquin","Brinton Pharmaceuticals Limited","Benoquin Tube Of 30Gm Cream"]],"BD":[],"src":["https://pharmeasy.in/online-medicine-order/benoquin-cream-30gm-233749"]},"hydroquinone":{"IN":[["Melalite","Abbott Healthcare Pvt Ltd","Melalite Forte Tube Of 30Gm Cream"],["Eukroma","Jagsonpal Pharmaceuticals Ltd","Eukroma 4% Tube Of 20Gm Cream"],["Melapik","Klm Laboratories Pvt Ltd","Melapik Hq Tube Of 20Gm Cream"]],"BD":[["Spotclen","Incepta Pharmaceuticals Ltd","4%"],["Spotless","Al-Madina Pharmaceuticals Ltd","4%"]],"src":["https://pharmeasy.in/online-medicine-order/melalite-forte-cream-30gm-211","https://pharmeasy.in/online-medicine-order/eukroma-4-cream-20gm-46181","https://pharmeasy.in/online-medicine-order/melapik-hq-cream-20gm-175879","https://medex.com.bd/brands/12803/spotclen-4-cream","https://medex.com.bd/brands/32327/spotless-4-cream"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
