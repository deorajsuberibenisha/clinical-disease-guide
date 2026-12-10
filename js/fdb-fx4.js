/* Clinical Disease Guide — Drug monograph database, batch FX-4 (10 Dec 2026): spesolimab, sparsentan, sotatercept, ponesimod, plazomicin.
   Remaining index drugs with current labels. Sources: FDA labels (DailyMed set IDs) unless tagged otherwise.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-4 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const CU_DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
FDB_M("spesolimab", {
  inn: "Spesolimab", atc: "L04AC22", cls: "IL-36 receptor antagonist (monoclonal antibody)",
  linked: ["acitretin", "ciclosporin"],
  forms: ["IV concentrate 450 mg/7.5 mL (60 mg/mL) vial [FDA].", "SC prefilled syringe 300 mg/2 mL (150 mg/mL) [FDA]."],
  moa: "Blocks IL-36 receptor signalling that drives neutrophilic pustular inflammation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Clearance and half-life independent of dose [FDA]."],
  ind: { adult: ["Generalized pustular psoriasis (flares, and maintenance when not flaring) [FDA]."], paed: ["From 12 years and ≥ 40 kg [FDA]."] },
  adult: [["GPP flare (IV)", "900 mg IV over 90 min once; if symptoms persist, another 900 mg after 1 week [FDA]."], ["Not flaring (SC)", "600 mg SC loading, then 300 mg 4 weeks later and every 4 weeks [FDA]."], ["After IV flare treatment", "Start 300 mg SC every 4 weeks, 4 weeks after the IV dose — no loading [FDA]."]],
  paed: { tiers: ["12 years and ≥ 40 kg: as adults [FDA]."], transition: "Same.", calcNote: "Fixed doses." },
  adj: { other: "Screen for TB first; finish vaccinations; avoid live vaccines during treatment [FDA]." },
  tox: { human: "No data [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Severe or life-threatening hypersensitivity (DRESS, anaphylaxis) [FDA]."],
  ae: { common: ["Flare (IV): fatigue, headache, nausea, itch, infusion-site bruising, UTI [FDA]."], serious: ["Infections; TB [FDA]", "Hypersensitivity, DRESS, infusion reactions [FDA]"] },
  monitor: ["TB screen; infection signs [FDA]."],
  local: notBT("Severe GPP needs a referral dermatology centre [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "spesolimab", indication_id: "flare", label: "GPP flare — 900 mg IV once (may repeat at 1 week)", route: "IV", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 900, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 900, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 450, unit: "mg/vial" }], rounding: "Two vials", flags: ["Over 90 min, diluted", "Second 900 mg after 1 week if still flaring", "Then 300 mg SC every 4 weeks from week 4"], sources: ["FDA"] },
    { drug: "spesolimab", indication_id: "sc_load", label: "Not flaring — 600 mg SC loading", route: "SC", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 600, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 600, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 300, unit: "mg", whole: true }], rounding: "Two syringes", flags: ["Then 300 mg every 4 weeks"], sources: ["FDA"] },
    { drug: "spesolimab", indication_id: "sc_maint", label: "Maintenance — 300 mg SC every 4 weeks", route: "SC", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 300, unit: "mg", per: "dose" }, interval_h: 672, caps: { max_single: 300, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "prefilled syringe", strength: 300, unit: "mg", whole: true }], rounding: "One syringe", flags: ["Every 4 weeks"], sources: ["FDA"] }
  ],
  sources: [["FDA", "SPEVIGO (spesolimab-sbzo) injection — Boehringer Ingelheim (BLA761244), label effective 2026-04-08", CU_DM("41a481ee-3062-45d1-aed5-17e8b105634d")], NEML_SRC],
  dose: { tagline: "IL-36R antibody for generalized pustular psoriasis — 900 mg IV for a flare; 600 then 300 mg SC every 4 weeks.",
    adult: [{ ind: "GPP flare", text: "900 mg IV (repeat at 1 week if needed).", calc: ["flare"] }, { ind: "Not flaring", text: "600 mg SC, then 300 mg every 4 weeks.", calc: ["sc_load", "sc_maint"] }],
    child: [{ ind: "≥ 12 y and ≥ 40 kg", text: "As adults.", calc: ["flare", "sc_load", "sc_maint"] }] }
});

FDB_M("sparsentan", {
  inn: "Sparsentan", atc: "C09XX01", cls: "Dual endothelin + angiotensin II receptor antagonist",
  linked: ["losartan", "budesonide"],
  forms: ["Tablets 200 mg, 400 mg [FDA]."],
  moa: "Blocks endothelin type A and angiotensin II type 1 receptors, lowering proteinuria [FDA].",
  pk: ["Half-life about 9.6 h at steady state; CYP3A metabolism [FDA]."],
  ind: { adult: ["Slow kidney decline in primary IgA nephropathy at risk of progression [FDA].", "Reduce proteinuria in FSGS without nephrotic syndrome [FDA]."], paed: ["FSGS from 8 years [FDA]."] },
  adult: [["IgAN", "200 mg once daily for 14 days, then 400 mg once daily as tolerated [FDA]."], ["FSGS > 50 kg", "400 mg once daily for 14 days, then 800 mg once daily [FDA]."], ["FSGS ≤ 50 kg", "200 mg for 14 days, then 400 mg once daily [FDA]."], ["Before starting", "Stop RAAS inhibitors and ERAs; check LFTs and bilirubin; exclude pregnancy (REMS) [FDA]."]],
  paed: { tiers: ["FSGS, 8 years and over: by weight as adults [FDA]."], transition: "Same weight rule.", calcNote: "Start dose; double after 14 days as tolerated." },
  adj: { hepatic: "Avoid in any hepatic impairment (Child-Pugh A–C) [FDA].", pregnancy: "Contraindicated; contraception until 2 weeks after stopping [FDA].", other: "No ARBs, ERAs or aliskiren together [FDA]." },
  tox: { human: "Hypotension expected [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy [FDA].", "With ARBs, ERAs or aliskiren [FDA]."],
  ae: { common: ["Hyperkalaemia, hypotension, peripheral oedema, dizziness, anaemia, AKI [FDA]."], serious: ["Hepatotoxicity (boxed) [FDA]", "Embryo-fetal toxicity (boxed) [FDA]", "Hypotension, AKI, hyperkalaemia, fluid retention [FDA]"] },
  monitor: ["ALT/AST and bilirubin before and every 3 months; potassium, creatinine, BP; monthly pregnancy test per REMS [FDA]."],
  local: notBT("Specialist nephrology [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sparsentan", indication_id: "igan", label: "IgAN — 200 mg daily × 14 days, then 400 mg", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Increase to 400 mg after 14 days", "Stop ACEi/ARB first", "REMS"], sources: ["FDA"] },
    { drug: "sparsentan", indication_id: "fsgs_hi", label: "FSGS > 50 kg — 400 mg × 14 days, then 800 mg", route: "PO", population: pop(96, null, 50.1, null),
      basis: "fixed", dose: { value: 400, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 800, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 400, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Increase to 800 mg after 14 days", "REMS"], sources: ["FDA"] },
    { drug: "sparsentan", indication_id: "fsgs_lo", label: "FSGS ≤ 50 kg — 200 mg × 14 days, then 400 mg", route: "PO", population: pop(96, null, null, 50),
      basis: "fixed", dose: { value: 200, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 400, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "tablet", strength: 200, unit: "mg", whole: true }], rounding: "Whole tablets", flags: ["Increase to 400 mg after 14 days", "REMS"], sources: ["FDA"] }
  ],
  sources: [["FDA", "FILSPARI (sparsentan) tablets — Travere (NDA216403), label effective 2026-04-09", CU_DM("d7354af1-f304-f4d9-e053-2995a90ab219")], NEML_SRC],
  dose: { tagline: "Dual ERA/ARB for IgA nephropathy and FSGS — 200 → 400 mg (FSGS > 50 kg: 400 → 800 mg); REMS, no pregnancy.",
    boxedTitle: "WARNING: HEPATOTOXICITY and EMBRYO-FETAL TOXICITY",
    boxed: "Because of the risk of hepatotoxicity, FILSPARI is available only through a restricted program called the FILSPARI REMS. Under the FILSPARI REMS, prescribers, patients, and pharmacies must enroll in the program. Hepatotoxicity: Some Endothelin Receptor Antagonists (ERAs) have caused elevations of aminotransferases, hepatotoxicity, and liver failure. In clinical studies, elevations in aminotransferases (ALT or AST) of at least 3-times the Upper Limit of Normal (ULN) have been observed in up to 3.5% of FILSPARI-treated patients, including cases confirmed with rechallenge. Measure transaminases and bilirubin before initiating treatment and then every 3 months during treatment. Interrupt treatment and closely monitor patients who develop aminotransferase elevations more than 3-times ULN. FILSPARI should generally be avoided in patients with elevated aminotransferases (>3-times ULN) at baseline because monitoring for hepatotoxicity may be more difficult and these patients may be at increased risk for serious hepatotoxicity. Embryo-Fetal Toxicity: FILSPARI is contraindicated for use during pregnancy because it may cause fetal harm if used by pregnant patients. Therefore, in patients who can become pregnant, exclude pregnancy prior to initiation of FILSPARI. Advise use of effective contraception before the initiation of treatment, during treatment, and for two weeks after discontinuation of treatment with FILSPARI. When pregnancy is detected, discontinue FILSPARI as soon as possible.",
    adult: [{ ind: "IgA nephropathy", text: "200 mg daily × 14 days, then 400 mg.", calc: ["igan"] }, { ind: "FSGS", text: "By weight: 400 → 800 mg (> 50 kg) or 200 → 400 mg.", calc: ["fsgs_hi", "fsgs_lo"] }],
    child: [{ ind: "FSGS ≥ 8 years", text: "By weight, as adults.", calc: ["fsgs_hi", "fsgs_lo"] }] }
});

FDB_M("sotatercept", {
  inn: "Sotatercept", atc: "C02KX06", cls: "Activin signalling inhibitor (fusion protein)",
  linked: ["ambrisentan", "macitentan", "sildenafil", "tadalafil"],
  forms: ["Powder for SC injection 45 mg and 60 mg vials (kits); 50 mg/mL after reconstitution [FDA]."],
  moa: "Traps activins and growth differentiation factors, rebalancing pro- and anti-proliferative signalling in pulmonary vessels [UNVERIFIED-KNOWLEDGE].",
  pk: ["Effective half-life about 24 days [FDA]."],
  ind: { adult: ["PAH (WHO Group 1) to improve exercise capacity and functional class and reduce clinical worsening [FDA]."], paed: ["Not established under 18 years [FDA]."] },
  adult: [["Start", "0.3 mg/kg SC; check Hgb and platelets first; do not start if platelets < 50 × 10⁹/L [FDA]."], ["Target", "0.7 mg/kg SC every 3 weeks [FDA]."], ["Volume", "Weight × dose ÷ 50 mg/mL, rounded to the nearest 0.1 mL [FDA]."], ["Delay ≥ 3 weeks", "Hgb rise > 2 g/dL and above ULN, rise > 4 g/dL from baseline, > 2 g/dL above ULN, or platelets < 50 × 10⁹/L [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "mg/kg every 3 weeks." },
  adj: { pregnancy: "May cause fetal harm; effective contraception [FDA].", other: "May impair fertility in women and men [FDA]." },
  tox: { human: "Overdose may raise Hgb (erythrocytosis) [FDA].", animal: LD, manage: "Supportive; monitor Hgb [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Serious hypersensitivity (anaphylaxis, angioedema) [FDA]."],
  ae: { common: ["Headache, epistaxis, telangiectasia, diarrhoea, rash, raised Hgb, dizziness, erythema, gingival and GI bleeding, infections [FDA]."], serious: ["Erythrocytosis (thrombosis, hyperviscosity) [FDA]", "Severe thrombocytopenia [FDA]", "Serious bleeding [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Hgb and platelets before each of the first 5 doses, then periodically [FDA]."],
  local: notBT("PAH specialist centre [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sotatercept", indication_id: "start", label: "First dose — 0.3 mg/kg SC", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.3, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 50, unit: "mg/mL" }], round_to: 5, rounding: "Nearest 0.1 mL = 5 mg (label)", flags: ["Platelets ≥ 50 × 10⁹/L before starting", "Then 0.7 mg/kg every 3 weeks"], sources: ["FDA"] },
    { drug: "sotatercept", indication_id: "target", label: "Target — 0.7 mg/kg SC every 3 weeks", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.7, unit: "mg", per: "dose" }, interval_h: 504, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 50, unit: "mg/mL" }], round_to: 5, rounding: "Nearest 0.1 mL = 5 mg (label)", flags: ["Hgb and platelets before each of first 5 doses"], sources: ["FDA"] }
  ],
  sources: [["FDA", "WINREVAIR (sotatercept-csrk) for injection — Merck (BLA761363), label effective 2026-09-21", CU_DM("21693ee2-cd23-4137-ac67-066bb3a4a9b7")], NEML_SRC],
  dose: { tagline: "Activin inhibitor for PAH — 0.3 mg/kg SC, then 0.7 mg/kg every 3 weeks; watch Hgb and platelets.",
    adult: [{ ind: "Start", text: "0.3 mg/kg SC.", calc: ["start"] }, { ind: "Target", text: "0.7 mg/kg every 3 weeks.", calc: ["target"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("ponesimod", {
  inn: "Ponesimod", atc: "L04AE04", cls: "S1P receptor modulator",
  linked: ["fingolimod", "siponimod", "ozanimod"],
  forms: ["Tablets: 14-day starter pack (2–10 mg) and 20 mg [FDA]."],
  moa: "Selective S1P1 modulator that keeps lymphocytes in lymph nodes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Elimination half-life about 33 h; mainly faecal [FDA]."],
  ind: { adult: ["Relapsing MS (CIS, relapsing-remitting, active secondary progressive) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Titration (starter pack)", "Days 1–2 2 mg, 3–4 3 mg, 5–6 4 mg, day 7 5 mg, day 8 6 mg, day 9 7 mg, day 10 8 mg, day 11 9 mg, days 12–14 10 mg [FDA]."], ["Maintenance", "20 mg once daily from day 15 [FDA]."], ["Before starting", "CBC, ECG, LFTs, eye exam; first-dose monitoring if bradycardia, 1st/2nd-degree (Mobitz I) block, MI or heart failure [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "Maintenance 20 mg." },
  adj: { hepatic: "Not recommended in Child-Pugh B or C [FDA].", pregnancy: "Embryo-lethal and malformations in animals [FDA]." },
  tox: { human: "Bradycardia [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["MI, unstable angina, stroke, TIA, decompensated HF or class III–IV HF in last 6 months [FDA].", "Mobitz II, third-degree block, sick sinus or SA block without pacemaker [FDA]."],
  ae: { common: ["URTI, raised transaminases, hypertension [FDA]."], serious: ["Infections [FDA]", "Bradyarrhythmia and AV block [FDA]", "Respiratory effects, liver injury [FDA]", "Macular oedema [FDA]"] },
  monitor: ["CBC, LFTs, BP; eye exam if vision changes; infection signs for 1–2 weeks after stopping [FDA]."],
  local: notBT(),
  calc: [
    { drug: "ponesimod", indication_id: "adult", label: "Maintenance — 20 mg once daily (after titration)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 20, unit: "mg", per: "dose" }, interval_h: 24, caps: { max_single: 20, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 20, unit: "mg", whole: true }], rounding: "Whole tablet", flags: ["14-day starter-pack titration first", "Re-titrate after missed doses"], sources: ["FDA"] }
  ],
  sources: [["FDA", "PONVORY (ponesimod) tablets — Janssen (NDA213498), label effective 2026-11-13", CU_DM("5be69660-738c-4db7-b0d4-517aa873dc41")], NEML_SRC],
  dose: { tagline: "S1P modulator for relapsing MS — 14-day titration, then 20 mg daily.",
    adult: [{ ind: "Relapsing MS", text: "Titrate 2→10 mg over 14 days, then 20 mg daily.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("plazomicin", {
  inn: "Plazomicin", atc: "J01GB14", cls: "Aminoglycoside antibacterial",
  linked: ["amikacin", "gentamicin"],
  forms: ["Injection 500 mg/10 mL (50 mg/mL) vial [FDA]."],
  moa: "Binds the bacterial 30S ribosome; designed to resist many aminoglycoside-modifying enzymes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Half-life about 3.5 h with normal kidneys [FDA]."],
  ind: { adult: ["Complicated UTI including pyelonephritis, 18 years and over, when there are few or no other options [FDA]."], paed: ["Not established under 18 years [FDA]."] },
  adult: [["cUTI", "15 mg/kg IV over 30 min every 24 h for 4–7 days (CrCl ≥ 90) [FDA]."], ["Weight", "Total body weight; adjusted body weight if TBW is ≥ 25% above IBW [FDA]."], ["Kidney (CrCl, Cockcroft-Gault)", "60–<90: 15 mg/kg q24h; 30–<60: 10 mg/kg q24h; 15–<30: 10 mg/kg q48h; < 15 or RRT: no recommendation; TDM if CrCl < 90 [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults.", calcNote: "15 mg/kg; CrCl-adjusted." },
  adj: { renal: "See table; check CrCl daily [FDA].", pregnancy: "Aminoglycosides can cause fetal harm [FDA]." },
  tox: { human: "Nephro- and ototoxicity, neuromuscular blockade [FDA].", animal: LD, manage: "Haemodialysis may help [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any aminoglycoside [FDA]."],
  ae: { common: ["Decreased renal function, diarrhoea, hypertension, headache, nausea, vomiting, hypotension [FDA]."], serious: ["Nephrotoxicity, ototoxicity, neuromuscular blockade, fetal harm (boxed) [FDA]", "Hypersensitivity, C. difficile [FDA]"] },
  monitor: ["CrCl daily; trough TDM if CrCl < 90; hearing [FDA]."],
  local: notBT("Gentamicin and amikacin are the NEML aminoglycosides [BT-NEML]."),
  calc: [
    { drug: "plazomicin", indication_id: "cuti", label: "cUTI — 15 mg/kg IV every 24 h", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 15, unit: "mg", per: "dose" }, interval_h: 24, divided_doses: 1, caps: {}, weight_basis: "actual",
      formulations: [{ form: "vial", strength: 50, unit: "mg/mL" }], rounding: "Nearest 0.1 mL",
      renal: [{ crcl_min: 30, crcl_max: 59.999, action: "reduce_dose", set_value: 10, interval_h: 24 }, { crcl_min: 15, crcl_max: 29.999, action: "reduce_dose", set_value: 10, interval_h: 48 }, { crcl_min: 0, crcl_max: 14.999, action: "avoid", note: "CrCl < 15 or renal replacement: no dosing recommendation in the label" }],
      flags: ["Adjusted body weight if TBW ≥ 25% over IBW", "TDM if CrCl < 90", "4–7 days"], sources: ["FDA"] }
  ],
  sources: [["FDA", "ZEMDRI (plazomicin) injection — Cipla (NDA210303), label effective 2024-12-20", CU_DM("eccf9fd9-53ac-4252-a106-5567b3a82a70")], NEML_SRC],
  dose: { tagline: "Reserve aminoglycoside for cUTI — 15 mg/kg IV daily, reduced by CrCl; TDM below 90.",
    boxedTitle: "WARNING: NEPHROTOXICITY, OTOTOXICITY, NEUROMUSCULAR BLOCKADE and FETAL HARM",
    boxed: "Nephrotoxicity has been reported with ZEMDRI. The risk of nephrotoxicity is greater in patients with impaired renal function, the elderly, and in those receiving concomitant nephrotoxic medications. Assess creatinine clearance in all patients prior to initiating therapy and daily during therapy. Therapeutic Drug Monitoring (TDM) is recommended for complicated urinary tract infection (cUTI) patients with CLcr less than 90 mL/min to avoid potentially toxic levels. Ototoxicity, manifested as hearing loss, tinnitus, and/or vertigo, has been reported with ZEMDRI. Symptoms of aminoglycoside-associated ototoxicity may be irreversible and may not become evident until after completion of therapy. Aminoglycoside-associated ototoxicity has been observed primarily in patients with a family history of hearing loss, patients with renal impairment, and in patients receiving higher doses and/or longer durations of therapy than recommended. Aminoglycosides have been associated with neuromuscular blockade. During therapy with ZEMDRI, monitor for adverse reactions associated with neuromuscular blockade, particularly in high-risk patients, such as patients with underlying neuromuscular disorders (including myasthenia gravis) or in patients concomitantly receiving neuromuscular blocking agents. Aminoglycosides, including ZEMDRI, can cause fetal harm when administered to a pregnant woman.",
    adult: [{ ind: "Complicated UTI", text: "15 mg/kg IV every 24 h.", calc: ["cuti"] }],
    child: [{ ind: "—", text: "Not established." }] }
});


})();
/* Brands (PharmEasy India, MedEx Bangladesh), 2026-12-10 */
(function(){ const B = {"sparsentan":{"IN":[],"BD":[["Sparxen","Everest Pharmaceuticals Ltd","200 mg"]],"src":["https://medex.com.bd/brands/40188/sparxen-200-mg-tablet"]}};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
