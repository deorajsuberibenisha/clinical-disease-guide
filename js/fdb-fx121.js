/* Clinical Disease Guide — Drug monograph database, batch FX-121 (13 Dec 2026): zileuton (ZYFLO), fecal microbiota live-jslm (REBYOTA),
   fecal microbiota spores live-brpk (VOWST), birch triterpenes gel (FILSUVEZ), copper histidinate (ZYCUBO).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/. None is on the Bhutan NEML 2025.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-121 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const FMTOX = { human: "Not applicable — single course [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Not applicable [NEP]." };
const FMRISK = "Made from human faeces — may transmit infectious agents and may contain food allergens [FDA].";

FDB_M("zileuton", {
  inn: "Zileuton", atc: "R03DC01", cls: "5-lipoxygenase inhibitor (leukotriene synthesis inhibitor)", risk: "Moderate",
  linked: ["montelukast", "theophylline", "budesonide"],
  forms: ["Tablet 600 mg (ZYFLO) [FDA]."],
  moa: "Inhibits 5-lipoxygenase, blocking formation of leukotrienes LTB4 and cysteinyl leukotrienes [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not removed by dialysis [FDA]."],
  ind: { adult: ["Prophylaxis and chronic treatment of asthma from 12 years [FDA].", "Not for reversal of acute bronchospasm; can continue during exacerbations [FDA]."], paed: ["12 years and older [FDA]."] },
  adult: [["Asthma", "600 mg orally four times a day (2,400 mg/day), with meals and at bedtime [FDA]."]],
  paed: { tiers: ["12 years and older: as adults [FDA].", "Under 12 years: not recommended (hepatotoxicity) [FDA]."], transition: "Adult dose from 12 years.", calcNote: "Fixed 600 mg tablet dose — no calculator." },
  adj: { hepatic: "Contraindicated in active liver disease or ALT ≥ 3 × ULN; caution with heavy alcohol use or past liver disease; women over 65 had more ALT rises [FDA].", other: "Doubles theophylline levels (halve theophylline and monitor); raises warfarin PT; doubles propranolol AUC [FDA]." },
  tox: { human: "6.6–9.0 g single dose: vomiting, recovered [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Symptomatic and supportive; not dialysable [FDA]." },
  contra: ["Active liver disease or transaminases ≥ 3 × ULN [FDA].", "Hypersensitivity to zileuton or ingredients [FDA]."],
  ae: { common: ["Headache, dyspepsia, nausea, pain [UNVERIFIED-KNOWLEDGE].", "> 1%: arthralgia, chest pain, dizziness, insomnia, pruritus, somnolence, UTI [FDA]."], serious: ["Hepatotoxicity — ALT ≥ 3 × ULN in 1.9% [FDA]", "Neuropsychiatric events: sleep disorders, behaviour change [FDA]", "Low white count (1%) [FDA]"] },
  monitor: ["Transaminases before starting and periodically [FDA].", "Theophylline level and INR if co-prescribed [FDA].", "Mood and sleep [FDA]."],
  local: notBT("Montelukast is the leukotriene option if available [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("ZYFLO (zileuton) tablets — Chiesi USA", "aee65202-fddb-497f-9f11-17cc727cb157", "2025-11-30"), NEML_SRC],
  dose: { tagline: "Oral 5-lipoxygenase inhibitor for asthma (12+) — 600 mg four times daily; check liver enzymes; halves theophylline needs.",
    cautionTitle: "Liver injury", caution: "Zileuton can raise transaminases — check before starting and periodically; contraindicated with active liver disease or ALT ≥ 3 × ULN (translated from label).",
    adult: [{ ind: "Asthma", text: "600 mg orally four times daily." }],
    child: [{ ind: "12 years and older", text: "600 mg four times daily." }, { ind: "Under 12 years", text: "Not recommended." }] }
});

FDB_M("fecal-microbiota-live", {
  inn: "Fecal microbiota, live-jslm (REBYOTA)", atc: "A07FA", cls: "Live biotherapeutic — rectal faecal microbiota suspension", risk: "Moderate",
  linked: ["fecal-microbiota-spores-live", "vancomycin", "fidaxomicin", "bezlotoxumab"],
  forms: ["150 mL single-dose rectal suspension, frozen, with administration set [FDA]."],
  moa: "Restores gut microbial diversity that resists C. difficile recolonisation [UNVERIFIED-KNOWLEDGE].",
  pk: ["Thaw in refrigerator about 24 hours; use within 5 days (including thawing) [FDA]."],
  ind: { adult: ["Prevention of C. difficile recurrence in adults after antibiotic treatment for recurrent CDI [FDA].", "Not a treatment for CDI [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Single dose", "150 mL rectally, 24–72 hours after the last CDI antibiotic dose; patient in left-side or knee-chest position [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed single dose — no calculator." },
  adj: { other: FMRISK },
  tox: FMTOX,
  contra: ["Severe allergic reaction to any known component [FDA]."],
  ae: { common: ["Abdominal pain (9%), diarrhoea (7%), abdominal distension (4%), flatulence, nausea (3%) [FDA]."], serious: ["Transmitted infection (theoretical) [FDA]", "Anaphylaxis [FDA]"] },
  monitor: ["Recurrence of diarrhoea within 8 weeks [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("REBYOTA (fecal microbiota, live-jslm) rectal suspension — Ferring", "7af8a7f6-a441-4dc6-a151-138a89166fbb", "2024-12-23"), NEML_SRC],
  dose: { tagline: "Rectal microbiota product to prevent recurrent C. difficile — single 150 mL dose 24–72 h after antibiotics.",
    adult: [{ ind: "Recurrent CDI prevention", text: "150 mL rectally once, 24–72 h after antibiotics." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("fecal-microbiota-spores-live", {
  inn: "Fecal microbiota spores, live-brpk (VOWST)", atc: "A07FA", cls: "Live biotherapeutic — oral purified Firmicutes spores", risk: "Moderate",
  linked: ["fecal-microbiota-live", "vancomycin", "fidaxomicin", "bezlotoxumab"],
  forms: ["Capsules (SER-109), bottle of 12 — one course [FDA]."],
  moa: "Purified bacterial spores repopulate the gut and restore resistance to C. difficile [UNVERIFIED-KNOWLEDGE].",
  pk: ["Take on an empty stomach before the first meal [FDA]."],
  ind: { adult: ["Prevention of C. difficile recurrence in adults after antibacterial treatment for recurrent CDI [FDA].", "Not a treatment for CDI [FDA]."], paed: ["Under 18 years: not established [FDA]."] },
  adult: [["Preparation", "Finish CDI antibiotics 2–4 days before; drink 296 mL magnesium citrate the day before and at least 8 hours before the first dose; fast 8 hours [FDA]."], ["Dose", "4 capsules orally once daily for 3 days [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed course — no calculator." },
  adj: { renal: "In trials, patients with impaired kidney function used 250 mL PEG-electrolyte solution instead of magnesium citrate (off-label) [FDA].", other: FMRISK },
  tox: FMTOX,
  contra: ["None [FDA]."],
  ae: { common: ["Abdominal distension (31%), fatigue (22%), constipation (14%), chills (11%), diarrhoea (10%) [FDA]."], serious: ["Transmitted infection (theoretical) [FDA]"] },
  monitor: ["Recurrence of diarrhoea [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("VOWST (fecal microbiota spores, live-brpk) capsules — Aimmune/Nestlé", "99e5a37a-930c-4641-bcdd-7013ec1c15fe", "2026-04-23"), NEML_SRC],
  dose: { tagline: "Oral microbiota capsules to prevent recurrent C. difficile — 4 capsules daily ×3 days after a magnesium citrate bowel prep.",
    adult: [{ ind: "Recurrent CDI prevention", text: "4 capsules once daily ×3 days, fasting." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("birch-triterpenes", {
  inn: "Birch triterpenes (betulin-rich birch bark extract) 10% gel (FILSUVEZ)", atc: "D03AX13", cls: "Topical wound-healing agent", risk: "Low",
  linked: ["beremagene-geperpavec"],
  forms: ["Topical gel 10% w/w, 23.4 g single-use sterile tube [FDA]."],
  moa: "Birch bark triterpenes (mainly betulin) support re-epithelialisation of EB wounds; exact mechanism unknown [UNVERIFIED-KNOWLEDGE].",
  pk: ["Minimal systemic exposure [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Wounds of dystrophic and junctional epidermolysis bullosa [FDA]."], paed: ["From 6 months [FDA]."] },
  adult: [["Application", "1 mm layer on the cleansed wound at each dressing change, without rubbing in; cover with a non-adhesive dressing (or apply to the dressing) until healed [FDA]."]],
  paed: { tiers: ["6 months and older: as adults [FDA]."], transition: "Same.", calcNote: "Topical — no calculator." },
  adj: { other: "Stop on an infected wound until the infection clears. Not for eyes or mucous membranes. One tube per use [FDA]." },
  tox: { human: "Not established [NEP].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Irrigate accidental eye or mucosal contact with water [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Application-site reactions (≥ 2%) [FDA]."], serious: ["Hypersensitivity: urticaria, dermatitis [FDA]"] },
  monitor: ["Wound healing and infection [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("FILSUVEZ (birch triterpenes) topical gel 10% — Chiesi USA", "32ba9194-734c-47d4-84e1-b21e28a85ec5", "2026-07-24"), NEML_SRC],
  dose: { tagline: "Epidermolysis bullosa wound gel — 1 mm layer at each dressing change until healed (from 6 months).",
    adult: [{ ind: "EB wounds", text: "1 mm layer at dressing changes." }],
    child: [{ ind: "6 months and older", text: "1 mm layer at dressing changes." }] }
});

FDB_M("copper-histidinate", {
  inn: "Copper histidinate (ZYCUBO)", atc: "A16AX", cls: "Copper replacement (Menkes disease)", risk: "High",
  linked: ["zinc-sulfate"],
  forms: ["Lyophilised vial 2.9 mg copper histidinate (= 0.5 mg elemental copper), for SC injection [FDA]."],
  moa: "Supplies copper in a form that bypasses the defective ATP7A intestinal absorption in Menkes disease [UNVERIFIED-KNOWLEDGE].",
  pk: ["Subcutaneous [FDA]."],
  ind: { adult: ["Not for adults [FDA]."], paed: ["Menkes disease in children; not for occipital horn syndrome [FDA]."] },
  adult: [["Adults", "Not indicated [FDA]."]],
  paed: { tiers: ["Under 1 year: 1.45 mg SC twice daily (8–12 hours apart) [FDA].", "1 to < 17 years: 1.45 mg SC once daily [FDA]."], transition: "Fixed dose; frequency falls at 1 year.", calcNote: "Fixed 1.45 mg dose — no calculator." },
  adj: { renal: "Copper accumulation can cause kidney injury — reduce frequency, withhold or stop if labs worsen [FDA].", hepatic: "Can cause liver dysfunction — same approach [FDA]." },
  tox: { human: "Copper accumulation: kidney injury, liver dysfunction, blood abnormalities [FDA].", animal: "Animal LD50: Not established in primary source. [NEP]", manage: "Reduce frequency, withhold or discontinue [FDA]." },
  contra: ["None [FDA]."],
  ae: { common: ["Pneumonia (30%), viral infection (27%), respiratory failure (23%), seizure (23%) — reflecting Menkes disease itself [FDA]."], serious: ["Kidney injury, liver dysfunction, haematological abnormalities [FDA]"] },
  monitor: ["Baseline copper, caeruloplasmin, electrolytes, renal and liver function, FBC; then every 6 weeks for 6 months, every 3 months for 18 months, then every 6 months [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("ZYCUBO (copper histidinate) for injection — Sentynl Therapeutics", "e3aeefc2-f44d-4337-9c2e-3dba44a89e48", "2026-01-12"), NEML_SRC],
  dose: { tagline: "Menkes disease copper replacement — 1.45 mg SC twice daily under 1 year, once daily from 1 year; close lab monitoring.",
    cautionTitle: "Copper accumulation", caution: "Copper may accumulate and cause kidney injury, liver dysfunction and blood abnormalities — monitor and adjust the dose (translated from label section 5.1).",
    adult: [{ ind: "Adults", text: "Not indicated." }],
    child: [{ ind: "Under 1 year", text: "1.45 mg SC twice daily." }, { ind: "1–16 years", text: "1.45 mg SC once daily." }] }
});
})();
