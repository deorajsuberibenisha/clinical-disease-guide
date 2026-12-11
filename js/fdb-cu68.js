/* Clinical Disease Guide — Drug monograph database, batch CU-68 (11 Dec 2026): lepirudin, sulfinpyrazone, sotrovimab, efalizumab, drotrecogin alfa (activated).
   Sources: UK SmPC (electronic medicines compendium) and Health Canada product monographs — no current US labels for these products.
   Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // CU-68 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const ADULT = { min_age_months: 216, max_age_months: null, min_weight_kg: null, max_weight_kg: null };
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const UK = (t, id, rev) => ["UK-SmPC", t + " — SmPC, revised " + rev + " (electronic medicines compendium)", "https://www.medicines.org.uk/emc/product/" + id + "/smpc"];
const ISMP_SRC = ["ISMP", "ISMP list of high-alert medications in acute care settings — ISMP/ECRI", "https://home.ecri.org/blogs/guidance-insights-tools/high-alert-medications-in-acute-care-settings"];
const HC = (t, pdf, rev) => ["HC-PM", t + " — Product Monograph, " + rev + " (Health Canada Drug Product Database)", pdf];

FDB_M("lepirudin", {
  inn: "Lepirudin", atc: "B01AE02", cls: "Direct thrombin inhibitor (recombinant hirudin)", risk: "High-alert — anticoagulants are on the ISMP list of high-alert medications [ISMP]",
  linked: ["argatroban", "bivalirudin", "fondaparinux", "heparin"],
  forms: ["Powder for injection 50 mg vial [HC-PM]."],
  moa: "Direct, irreversible thrombin inhibitor [UNVERIFIED-KNOWLEDGE].",
  pk: ["About 50% renally excreted — accumulates in renal impairment [HC-PM]."],
  ind: { adult: ["Anticoagulation in heparin-induced thrombocytopenia (HIT) with thromboembolic disease [HC-PM].", "Acute coronary syndromes without ST elevation, with ASA [HC-PM]."], paed: ["Not in the monograph [NEP]."] },
  adult: [["HIT", "0.4 mg/kg (weight up to 110 kg; max 44 mg) slow IV bolus over 15–20 s, then 0.15 mg/kg/h (max 16.5 mg/h) for 2–10 days or longer [HC-PM]."], ["ACS", "0.4 mg/kg (up to 100 kg; max 40 mg) IV bolus, then 0.15 mg/kg/h (max 15 mg/h) for 72 h [HC-PM]."], ["Before starting", "Stop heparin; no bolus if baseline aPTT > 60 s (ACS) and no infusion if > 100 s; in HIT do not start if aPTT ratio ≥ 2.5 [HC-PM]."], ["Monitoring (HIT)", "aPTT ratio 1.5–2.5; first check at 4 h; above range: stop 2 h, restart at −50%; below range: +20%; do not exceed 0.21 mg/kg/h without checking coagulation [HC-PM]."], ["Renal impairment (CrCl < 60)", "Bolus 0.2 mg/kg; infusion CrCl 45–60: 0.075; 30–44: 0.045; 15–29: 0.0225 mg/kg/h; < 15 or dialysis: avoid/stop infusion (0.1 mg/kg bolus every other day only if aPTT ratio < 1.5) [HC-PM]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Bolus only — the infusion is a continuous rate (text)." },
  adj: { renal: "Bolus 0.2 mg/kg and reduced infusion by CrCl band (see above) [HC-PM].", other: "Weight < 50 kg and age > 65: higher bleeding risk [HC-PM]." },
  tox: { human: "Bleeding with high aPTT [HC-PM].", animal: LD, manage: "Stop; check aPTT and Hb; transfuse; haemofiltration or high-flux haemodialysis may help; no antidote [HC-PM]." },
  contra: ["Hypersensitivity to hirudins [HC-PM].", "ACS: haemostatic disorders (haemophilia, ITP), active bleeding lesion, recent cranial/spinal/eye/ear surgery or trauma, shock [HC-PM]."],
  ae: { common: ["Bleeding [HC-PM]."], serious: ["Major and intracranial bleeding [HC-PM]", "Anaphylaxis (re-exposure) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["aPTT before, 4 h (HIT) or 6–8 h (ACS) after start, then at least daily [HC-PM].", "Creatinine daily in renal impairment [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "lepirudin", indication_id: "hit_bolus", label: "HIT, adults — IV bolus 0.4 mg/kg (max 44 mg)", route: "IV", population: ADULT,
      basis: "mg_per_kg", dose: { value: 0.4, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 44, unit: "mg" }, weight_basis: "actual",
      formulations: [], rounding: "0.1 mg",
      renal: [{ crcl_min: 0, crcl_max: 59.999, action: "reduce_dose", set_value: 0.2, note: "CrCl under 60: bolus 0.2 mg/kg" }],
      flags: ["Then infusion 0.15 mg/kg/h (max 16.5 mg/h) — reduce by CrCl", "Not if aPTT ratio ≥ 2.5", "ACS: max 40 mg bolus"], sources: ["HC-PM"] }
  ],
  sources: [HC("REFLUDAN (lepirudin 50 mg vial), Bayer", "https://pdf.hres.ca/dpd_pm/00004023.PDF", "approved 29 May 2007"), ISMP_SRC, NEML_SRC],
  dose: { tagline: "Hirudin for HIT — 0.4 mg/kg IV bolus then 0.15 mg/kg/h, aPTT ratio 1.5–2.5; cut bolus and infusion when CrCl < 60.",
    adult: [{ ind: "Heparin-induced thrombocytopenia", text: "Bolus 0.4 mg/kg (max 44 mg), then 0.15 mg/kg/h.", calc: ["hit_bolus"] }, { ind: "ACS (non-ST elevation)", text: "Bolus 0.4 mg/kg (max 40 mg), then 0.15 mg/kg/h (max 15 mg/h) for 72 h." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sulfinpyrazone", {
  inn: "Sulfinpyrazone", atc: "M04AB02", cls: "Uricosuric; platelet inhibitor (pyrazolone)", risk: "Standard",
  linked: ["probenecid", "allopurinol", "colchicine", "aspirin", "dipyridamole"],
  forms: ["Tablets 200 mg [HC-PM]."],
  moa: "Potent uricosuric; modifies platelet behaviour [HC-PM].",
  pk: ["Oral [HC-PM]."],
  ind: { adult: ["Thrombotic and embolic processes linked to platelet adhesion, aggregation and reduced platelet survival [HC-PM].", "Chronic gout (intercritical and gouty arthritis stages) [HC-PM]."], paed: ["Not in the monograph [NEP]."] },
  adult: [["Platelet indications", "600–800 mg/day; do not exceed 1,000 mg/day [HC-PM]."], ["Gout", "200–400 mg/day; up to 800 mg if needed; reduce to 200 mg once urate is controlled; continue without interruption, even in attacks [HC-PM]."], ["How to take", "Spread the daily dose over 24 h, with meals; switch from other uricosurics at full dose [HC-PM]."], ["Stones", "Good fluid intake and urine alkalinisation, especially early [HC-PM]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed adult daily ranges." },
  adj: { renal: "Contraindicated in severe renal disease (unless due to platelet aggregates); acute renal failure reported after MI — check BUN/creatinine [HC-PM].", hepatic: "Contraindicated in severe hepatic disease [HC-PM].", preg: "Avoid unless benefits outweigh risks [HC-PM].", other: "Avoid salicylates/citrates (block uricosuric effect; bleeding) [HC-PM]. Potentiates sulfonamides and possibly sulfonylureas/insulin [HC-PM]." },
  tox: { human: "Nausea, vomiting, epigastric pain, ataxia, convulsions, coma [HC-PM].", animal: LD, manage: "Gastric emptying; supportive care; IV glucose [HC-PM]." },
  contra: ["Active peptic ulcer [HC-PM].", "Hypersensitivity to sulfinpyrazone or other pyrazolones [HC-PM].", "Severe hepatic or renal disease (unless due to platelet aggregates) [HC-PM]."],
  ae: { common: ["Gastric complaints [HC-PM]."], serious: ["Peptic ulcer reactivation, GI bleeding [HC-PM]", "Urate stones, renal colic; acute renal failure [HC-PM]", "Anaemia, leukopenia, agranulocytosis, thrombocytopenia (rare) [HC-PM]"] },
  monitor: ["Blood counts periodically [HC-PM].", "Renal function; bleeding time with vitamin K antagonists [HC-PM]."],
  local: notBT("Allopurinol is the NEML urate-lowering drug [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "sulfinpyrazone", indication_id: "gout", label: "Chronic gout — 200–400 mg/day in 2 doses with meals", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 200, value_max: 400, unit: "mg", per: "day" }, interval_h: 12, divided_doses: 2, caps: { max_single: 400, max_daily: 800, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Half or whole tablets",
      flags: ["Up to 800 mg/day if needed", "Plenty of fluids; alkalinise urine", "Avoid aspirin"], sources: ["HC-PM"] },
    { drug: "sulfinpyrazone", indication_id: "plt", label: "Platelet indications — 600–800 mg/day in 3 doses with meals", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 600, value_max: 800, unit: "mg", per: "day" }, interval_h: 8, divided_doses: 3, caps: { max_single: 400, max_daily: 1000, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 200, unit: "mg" }], rounding: "Half or whole tablets",
      flags: ["Do not exceed 1,000 mg/day"], sources: ["HC-PM"] }
  ],
  sources: [HC("SULFINPYRAZONE tablets USP 200 mg, AA Pharma", "https://pdf.hres.ca/dpd_pm/00010588.PDF", "prepared 27 May 2010"), NEML_SRC],
  dose: { tagline: "Uricosuric for chronic gout (200–400 mg/day, up to 800) and platelet inhibitor (600–800 mg/day, max 1 g); with meals, plenty of fluid.",
    adult: [{ ind: "Chronic gout", text: "200–400 mg/day in divided doses; max 800 mg.", calc: ["gout"] }, { ind: "Platelet-related thrombosis", text: "600–800 mg/day; max 1,000 mg.", calc: ["plt"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("sotrovimab", {
  inn: "Sotrovimab", atc: "J06BD05", cls: "Anti-SARS-CoV-2 spike monoclonal antibody", risk: "Standard",
  linked: ["remdesivir"],
  forms: ["Concentrate 500 mg/8 mL (62.5 mg/mL) vial; dilute in 100 mL saline or 5% dextrose [HC-PM]."],
  moa: "Neutralising antibody against the SARS-CoV-2 spike protein [HC-PM].",
  pk: ["Single IV infusion [HC-PM]."],
  ind: { adult: ["Mild–moderate COVID-19 (confirmed by direct testing) at high risk of hospitalisation or death — interim authorisation; circulating variants may be resistant [HC-PM]."], paed: ["≥ 12 years and ≥ 40 kg: same dose [HC-PM]."] },
  adult: [["Mild–moderate COVID-19 (high risk)", "500 mg as a single IV infusion as soon as possible after symptom onset; never IV push [HC-PM]."], ["Observation", "Monitor during and ≥ 1 h after infusion [HC-PM]."]],
  paed: { tiers: ["≥ 12 years and ≥ 40 kg: 500 mg once [HC-PM].", "< 12 years or < 40 kg: not recommended [HC-PM]."], transition: "Same dose from 12 y / 40 kg.", calcNote: "Fixed single dose." },
  adj: { renal: "No adjustment [HC-PM].", preg: "No dose adjustment [HC-PM]." },
  tox: { human: "Not described [NEP].", animal: LD, manage: "Supportive [NEP]." },
  contra: ["Hypersensitivity or anaphylaxis to sotrovimab or excipients [HC-PM]."],
  ae: { common: ["Infusion-related reactions [HC-PM]."], serious: ["Anaphylaxis [HC-PM]"] },
  monitor: ["During and 1 h after infusion [HC-PM].", "Check current variant susceptibility [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "sotrovimab", indication_id: "covid", label: "COVID-19 (high risk), ≥ 12 y and ≥ 40 kg — 500 mg IV once", route: "IV", population: pop(144, null, 40, null),
      basis: "fixed", dose: { value: 500, unit: "mg", per: "dose" }, interval_h: null, divided_doses: 1, caps: { max_single: 500, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "vial", strength: 62.5, unit: "mg/mL" }], rounding: "Whole vial (8 mL)",
      flags: ["Single dose", "Dilute in 100 mL; not IV push", "Variant resistance possible"], sources: ["HC-PM"] }
  ],
  sources: [HC("SOTROVIMAB for injection 500 mg/8 mL, GlaxoSmithKline", "https://pdf.hres.ca/dpd_pm/00069318.PDF", "revised 27 Jan 2023"), NEML_SRC],
  dose: { tagline: "Anti-spike antibody for high-risk mild–moderate COVID-19 — 500 mg IV once (≥ 12 y, ≥ 40 kg); check variant activity.",
    adult: [{ ind: "Mild–moderate COVID-19, high risk", text: "500 mg IV infusion once.", calc: ["covid"] }],
    child: [{ ind: "≥ 12 y and ≥ 40 kg", text: "500 mg IV once.", calc: ["covid"] }] }
});

FDB_M("efalizumab", {
  inn: "Efalizumab", atc: "L04AG02", cls: "Anti-CD11a monoclonal antibody (T-cell immunomodulator)", risk: "Standard",
  linked: ["alefacept", "ustekinumab", "etanercept"],
  forms: ["Powder 150 mg/vial for SC injection (100 mg/mL after reconstitution: 0.1 mL per 10 kg = 1 mg/kg) [HC-PM]."],
  moa: "Binds CD11a (LFA-1), blocking T-cell activation and trafficking [UNVERIFIED-KNOWLEDGE].",
  pk: ["Weekly SC [HC-PM].", "Marketing withdrawn worldwide in 2009 (PML reports) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Moderate to severe chronic plaque psoriasis in adults who are candidates for systemic therapy or phototherapy [HC-PM]."], paed: ["Not indicated under 18 years [HC-PM]."] },
  adult: [["Plaque psoriasis", "Single initial dose 0.7 mg/kg SC, then 1 mg/kg SC weekly; no single dose above 200 mg [HC-PM]."], ["Stopping", "Abrupt stop without substitute may cause rebound, incl. erythrodermic or pustular psoriasis (5–10%) [HC-PM]."]],
  paed: { tiers: ["Not indicated (< 18 years) [HC-PM]."], transition: "Adults.", calcNote: "mg/kg weekly, max 200 mg." },
  adj: { other: "Stop if malignancy or inflammatory polyradiculoneuropathy develops [HC-PM]." },
  tox: { human: "High IV doses caused hypertension, chills, fever, severe vomiting; 4 mg/kg/wk SC for 10 weeks without toxicity [HC-PM].", animal: LD, manage: "Supportive [HC-PM]." },
  contra: ["Hypersensitivity (incl. CHO cell proteins) [HC-PM].", "Past or current malignancy [HC-PM].", "Immunodeficiency [HC-PM].", "Active tuberculosis or other severe infection [HC-PM]."],
  ae: { common: ["Flu-like symptoms with early doses [UNVERIFIED-KNOWLEDGE]."], serious: ["Serious infections; reactivation of latent infection [HC-PM]", "Thrombocytopenia [HC-PM]", "Psoriasis rebound; arthritis; polyradiculoneuropathy [HC-PM]"] },
  monitor: ["Platelet counts [HC-PM].", "Infection; skin flare on stopping [HC-PM]."],
  local: notBT(),
  calc: [
    { drug: "efalizumab", indication_id: "maint", label: "Plaque psoriasis — 1 mg/kg SC weekly (after a 0.7 mg/kg first dose)", route: "SC", population: ADULT,
      basis: "mg_per_kg", dose: { value: 1, unit: "mg", per: "dose" }, interval_h: 168, divided_doses: 1, caps: { max_single: 200, unit: "mg" }, weight_basis: "actual",
      formulations: [{ form: "vial (reconstituted)", strength: 100, unit: "mg/mL" }], rounding: "Nearest 0.05 mL",
      flags: ["First dose only: 0.7 mg/kg", "Max 200 mg per dose", "Withdrawn from markets 2009"], sources: ["HC-PM"] }
  ],
  sources: [HC("RAPTIVA (efalizumab 150 mg/vial), Serono Canada", "https://pdf.hres.ca/dpd_pm/00004072.PDF", "approved 9 Jul 2007"), NEML_SRC],
  dose: { tagline: "Anti-CD11a antibody for plaque psoriasis — 0.7 mg/kg then 1 mg/kg SC weekly (max 200 mg); withdrawn from markets in 2009.",
    adult: [{ ind: "Plaque psoriasis", text: "0.7 mg/kg once, then 1 mg/kg weekly SC; max 200 mg/dose.", calc: ["maint"] }],
    child: [{ ind: "—", text: "Not indicated under 18 years." }] }
});

FDB_M("drotrecogin-alfa-activated", {
  inn: "Drotrecogin alfa (activated)", atc: "B01AD10", cls: "Recombinant activated protein C", risk: "Standard",
  linked: ["norepinephrine", "hydrocortisone"],
  forms: ["Powder for IV infusion 5 mg and 20 mg vials [HC-PM]."],
  moa: "Antithrombotic, profibrinolytic and anti-inflammatory enzyme [HC-PM].",
  pk: ["Continuous IV infusion for 96 h [HC-PM].", "Withdrawn worldwide in 2011 after a negative trial (PROWESS-SHOCK) [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Reduction of mortality in adults with severe sepsis and high risk of death (e.g. APACHE II, multiple organ dysfunction), added to best practice; not for lower-risk patients [HC-PM]."], paed: ["Not recommended in children [HC-PM]."] },
  adult: [["Severe sepsis (high risk)", "24 mcg/kg/h IV (actual body weight) for a total of 96 hours by infusion pump [HC-PM]."]],
  paed: { tiers: ["Not recommended [HC-PM]."], transition: "Adults.", calcNote: "Continuous infusion — no calculator." },
  adj: { other: "Weigh bleeding risk carefully before use [HC-PM]." },
  tox: { human: "Bleeding [HC-PM].", animal: LD, manage: "Stop the infusion; supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Active internal bleeding [HC-PM].", "Haemorrhagic stroke within 3 months; intracranial/intraspinal surgery or severe head trauma within 2 months [HC-PM].", "Trauma with life-threatening bleeding risk; epidural catheter in place [HC-PM].", "Intracranial neoplasm, mass lesion or herniation [HC-PM].", "Hypersensitivity [HC-PM]."],
  ae: { common: ["Bleeding [HC-PM]."], serious: ["Serious and intracranial bleeding [HC-PM]"] },
  monitor: ["Bleeding signs throughout the 96 h [HC-PM]."],
  local: notBT(),
  calc: [],
  sources: [HC("XIGRIS (drotrecogin alfa (activated) 5 mg / 20 mg), Eli Lilly Canada", "https://pdf.hres.ca/dpd_pm/00008660.PDF", "approved 20 Aug 2009"), NEML_SRC],
  dose: { tagline: "Activated protein C for high-risk severe sepsis — 24 mcg/kg/h for 96 h; major bleeding risk; withdrawn from markets in 2011.",
    adult: [{ ind: "Severe sepsis, high risk of death", text: "24 mcg/kg/h IV infusion for 96 h." }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

/*NEXT*/
})();
