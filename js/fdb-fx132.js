/* Clinical Disease Guide — Drug monograph database, batch FX-132 (13 Dec 2026): inhaled combinations II —
   glycopyrronium + formoterol (BEVESPI), budesonide + formoterol (SYMBICORT), fluticasone propionate + salmeterol (ADVAIR DISKUS),
   mometasone + formoterol (DULERA), salbutamol (albuterol) + budesonide (AIRSUPRA).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025.
   ATC: R03AK via NLM RxClass for Symbicort/Advair/Dulera; WHO group codes for the rest. Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-132 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const BTALT = "Salbutamol, beclometasone and budesonide inhalers are the usual listed options [UNVERIFIED-KNOWLEDGE].";
const NOTACUTE = "Not for acute symptoms or acutely deteriorating disease — keep a short-acting reliever [FDA].";
const NOLABA = "Do not add another LABA-containing product (overdose risk) [FDA].";
const ACUTECI = "Primary treatment of status asthmaticus or other acute asthma/COPD episodes needing intensive measures [FDA].";
const B_OD = "β-agonist excess: tachycardia, arrhythmia, angina, BP change, tremor, seizures, hypokalaemia, hyperglycaemia [FDA].";
const OD_MANAGE = "Stop the inhaler; supportive care; a cardioselective beta-blocker may be considered with care (can cause bronchospasm); cardiac monitoring [FDA].";
const ICS_SER = ["Oral candidiasis — rinse mouth after use [FDA]", "Immunosuppression, hypercorticism/adrenal suppression, reduced bone density [FDA]", "Paradoxical bronchospasm [FDA]"];
const LABA_SER = ["Serious asthma events with LABA alone (no ICS) [FDA]", "Cardiovascular effects, hypokalaemia, hyperglycaemia [FDA]"];
const GROWTH = "Growth velocity in children on inhaled steroids [FDA].";

FDB_M("glycopyrronium-formoterol", {
  inn: "Glycopyrronium + formoterol (BEVESPI AEROSPHERE)", atc: "R03AL", cls: "LAMA + LABA pressurised MDI", risk: "Moderate",
  linked: ["glycopyrronium", "formoterol", "tiotropium-olodaterol", "umeclidinium-vilanterol", "budesonide-glycopyrronium-formoterol"],
  forms: ["Pressurised MDI: glycopyrrolate 9 mcg / formoterol fumarate 4.8 mcg per inhalation [FDA]."],
  moa: "Long-acting antimuscarinic plus long-acting β2 agonist — dual bronchodilation [FDA].",
  pk: ["Prime before first use [FDA]."],
  ind: { adult: ["COPD maintenance [FDA].", "Not for asthma or acute bronchospasm [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["COPD", "2 inhalations twice daily (18/9.6 mcg per dose); not more than 2 inhalations twice daily [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults with COPD only.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Caution with other adrenergic drugs, MAOIs, tricyclics and non-potassium-sparing diuretics [FDA]." },
  tox: { human: B_OD, animal: NOLD, manage: OD_MANAGE },
  contra: ["LABA without inhaled corticosteroid in asthma [FDA].", "Hypersensitivity to glycopyrrolate, formoterol or any component [FDA]."],
  ae: { common: ["≥ 2% and above placebo: urinary tract infection, cough [FDA]."], serious: ["Paradoxical bronchospasm [FDA]", "Worsening narrow-angle glaucoma or urinary retention [FDA]"].concat(LABA_SER) },
  monitor: [NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("BEVESPI AEROSPHERE (glycopyrrolate and formoterol fumarate) inhalation aerosol — AstraZeneca", "ae02436e-9528-490e-a844-0c0f6f2843f9", "2023-03-24"), NEML_SRC],
  dose: { tagline: "Twice-daily LAMA/LABA aerosol for COPD — 2 puffs twice daily; not for asthma.",
    adult: [{ ind: "COPD", text: "2 inhalations twice daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("budesonide-formoterol", {
  inn: "Budesonide + formoterol (SYMBICORT)", atc: "R03AK", cls: "ICS + LABA pressurised MDI", risk: "Moderate",
  linked: ["budesonide", "formoterol", "fluticasone-propionate-salmeterol", "mometasone-formoterol", "salbutamol-budesonide"],
  forms: ["Pressurised MDI: budesonide 80 or 160 mcg + formoterol 4.5 mcg per inhalation [FDA]."],
  moa: "Inhaled corticosteroid reduces airway inflammation; formoterol (rapid-onset long-acting β2 agonist) acts locally as a bronchodilator [FDA].",
  pk: ["2 inhalations about 12 hours apart; rinse mouth after use [FDA]."],
  ind: { adult: ["Asthma (6 years and older) [FDA].", "COPD maintenance, including reducing exacerbations [FDA]."], paed: ["Asthma from 6 years [FDA]."] },
  adult: [["Asthma (≥ 12 y)", "2 inhalations of 80/4.5 or 160/4.5 mcg twice daily, by severity [FDA]."], ["COPD", "2 inhalations of 160/4.5 mcg twice daily [FDA]."]],
  paed: { tiers: ["6 to < 12 years: 2 inhalations of 80/4.5 mcg twice daily [FDA].", "≥ 12 years: adult asthma dose [FDA].", "< 6 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adult asthma dose from 12 years.", calcNote: "Fixed inhaled dose by age band — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (e.g. ritonavir, ketoconazole): caution — systemic steroid effects [FDA]." },
  tox: { human: B_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [ACUTECI, "Hypersensitivity to any component [FDA]."],
  ae: { common: ["Asthma (> 3%): nasopharyngitis, headache, URTI, sore throat, sinusitis, influenza, back pain [FDA].", "COPD: nasopharyngitis, oral candidiasis, bronchitis, sinusitis, URTI [FDA]."], serious: ["Pneumonia in COPD [FDA]"].concat(ICS_SER, LABA_SER) },
  monitor: [GROWTH, "Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("SYMBICORT (budesonide and formoterol fumarate dihydrate) inhalation aerosol — AstraZeneca", "fafa4cf1-99c2-43d5-73ad-51f256de3be0", "2019-07-24"), NEML_SRC],
  dose: { tagline: "Twice-daily ICS/LABA aerosol for asthma from 6 years and COPD — 2 puffs twice daily.",
    adult: [{ ind: "Asthma", text: "2 puffs of 80/4.5 or 160/4.5 mcg twice daily." }, { ind: "COPD", text: "2 puffs of 160/4.5 mcg twice daily." }],
    child: [{ ind: "Asthma 6–11 y", text: "2 puffs of 80/4.5 mcg twice daily." }] }
});

FDB_M("fluticasone-propionate-salmeterol", {
  inn: "Fluticasone propionate + salmeterol (ADVAIR DISKUS)", atc: "R03AK", cls: "ICS + LABA dry-powder inhaler", risk: "Moderate",
  linked: ["fluticasone", "salmeterol", "budesonide-formoterol", "fluticasone-furoate-vilanterol"],
  forms: ["Diskus dry-powder inhaler 100/50, 250/50 and 500/50 mcg per blister [FDA]."],
  moa: "Inhaled corticosteroid reduces airway inflammation; salmeterol (long-acting β2 agonist) relaxes airway smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["1 inhalation twice daily; more is not recommended (salmeterol adverse effects) [FDA]."],
  ind: { adult: ["Twice-daily asthma treatment, 4 years and older [FDA].", "COPD maintenance, including reducing exacerbations [FDA]."], paed: ["Asthma from 4 years [FDA]."] },
  adult: [["Asthma (≥ 12 y)", "1 inhalation of 100/50, 250/50 or 500/50 mcg twice daily, by severity [FDA]."], ["COPD", "1 inhalation of 250/50 mcg twice daily [FDA]."]],
  paed: { tiers: ["4–11 years: 1 inhalation of 100/50 mcg twice daily [FDA].", "≥ 12 years: adult asthma dose [FDA].", "< 4 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adult dose from 12 years.", calcNote: "Fixed inhaled dose by age band — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (ritonavir, clarithromycin, itraconazole, ketoconazole and others): not recommended [FDA]." },
  tox: { human: B_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [ACUTECI, "Severe milk-protein allergy or hypersensitivity to any component [FDA]."],
  ae: { common: ["Asthma (≥ 3%): URTI, pharyngitis, dysphonia, oral candidiasis, bronchitis, cough, headache [FDA]."], serious: ["Pneumonia in COPD [FDA]"].concat(ICS_SER, LABA_SER) },
  monitor: [GROWTH, "Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("ADVAIR DISKUS (fluticasone propionate and salmeterol) inhalation powder — GSK", "4eeb5f6a-593f-4a9e-9692-adefa2caf8fc", "2026-03-26"), NEML_SRC],
  dose: { tagline: "Twice-daily ICS/LABA Diskus for asthma from 4 years and COPD — 1 inhalation twice daily.",
    adult: [{ ind: "Asthma", text: "1 inhalation of 100/50–500/50 mcg twice daily." }, { ind: "COPD", text: "1 inhalation of 250/50 mcg twice daily." }],
    child: [{ ind: "Asthma 4–11 y", text: "1 inhalation of 100/50 mcg twice daily." }] }
});

FDB_M("mometasone-formoterol", {
  inn: "Mometasone furoate + formoterol (DULERA)", atc: "R03AK", cls: "ICS + LABA pressurised MDI", risk: "Moderate",
  linked: ["mometasone", "formoterol", "budesonide-formoterol", "fluticasone-propionate-salmeterol"],
  forms: ["Pressurised MDI: mometasone 50, 100 or 200 mcg + formoterol 5 mcg per inhalation [FDA]."],
  moa: "Inhaled corticosteroid reduces airway inflammation; formoterol relaxes airway smooth muscle [UNVERIFIED-KNOWLEDGE].",
  pk: ["2 inhalations twice daily; no more than this [FDA]."],
  ind: { adult: ["Asthma, 5 years and older (not for acute bronchospasm) [FDA]."], paed: ["Asthma from 5 years [FDA]."] },
  adult: [["Asthma (≥ 12 y)", "2 inhalations of 100/5 or 200/5 mcg twice daily, by severity [FDA]."]],
  paed: { tiers: ["5 to < 12 years: 2 inhalations of 50/5 mcg twice daily [FDA].", "≥ 12 years: adult dose [FDA].", "< 5 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adult dose from 12 years.", calcNote: "Fixed inhaled dose by age band — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (e.g. ketoconazole, ritonavir): caution — systemic steroid effects [FDA]." },
  tox: { human: B_OD, animal: NOLD, manage: OD_MANAGE },
  contra: ["Primary treatment of status asthmaticus or acute asthma needing intensive measures [FDA].", "Hypersensitivity to any ingredient [FDA]."],
  ae: { common: ["≥ 3% and above placebo: nasopharyngitis, sinusitis, headache [FDA]."], serious: ICS_SER.concat(LABA_SER) },
  monitor: [GROWTH, "Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("DULERA (mometasone furoate and formoterol fumarate dihydrate) inhalation aerosol — Organon", "8f399784-f257-4f31-b3dc-368bf2a1864d", "2026-07-10"), NEML_SRC],
  dose: { tagline: "Twice-daily ICS/LABA aerosol for asthma from 5 years — 2 puffs twice daily.",
    adult: [{ ind: "Asthma", text: "2 puffs of 100/5 or 200/5 mcg twice daily." }],
    child: [{ ind: "Asthma 5–11 y", text: "2 puffs of 50/5 mcg twice daily." }] }
});

FDB_M("salbutamol-budesonide", {
  inn: "Salbutamol (albuterol) + budesonide (AIRSUPRA)", atc: "R03AK", cls: "As-needed SABA + ICS reliever inhaler", risk: "Moderate",
  linked: ["salbutamol", "budesonide", "budesonide-formoterol"],
  forms: ["Pressurised MDI: albuterol 90 mcg / budesonide 80 mcg per actuation [FDA]."],
  moa: "Salbutamol relieves bronchoconstriction; budesonide treats the underlying airway inflammation with each reliever dose [UNVERIFIED-KNOWLEDGE].",
  pk: ["Prime before first use and if unused > 7 days, dropped or cleaned [FDA]."],
  ind: { adult: ["As-needed treatment or prevention of bronchoconstriction, and to reduce exacerbations, in asthma from 18 years [FDA]."], paed: ["Not established under 18 years [FDA]."] },
  adult: [["Asthma reliever", "2 actuations (180/160 mcg) as needed [FDA]."], ["Maximum", "6 doses (12 inhalations) in 24 hours [FDA]."]],
  paed: { tiers: ["< 18 years: not established [FDA]."], transition: "Adults only.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Caution with other sympathomimetics, beta-blockers, non-potassium-sparing diuretics and strong CYP3A4 inhibitors [FDA]." },
  tox: { human: B_OD, animal: NOLD, manage: OD_MANAGE },
  contra: ["Hypersensitivity to albuterol, budesonide or excipients [FDA]."],
  ae: { common: ["≥ 1%: headache, oral candidiasis, cough, dysphonia [FDA]."], serious: ["Ongoing symptoms despite use signal unstable asthma — reassess [FDA]", "Paradoxical bronchospasm [FDA]", "Cardiovascular effects [FDA]", "Excessive use may be fatal [FDA]", "Hypersensitivity [FDA]"] },
  monitor: ["Frequency of use — rising use means worsening asthma [FDA]."],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("AIRSUPRA (albuterol and budesonide) inhalation aerosol — AstraZeneca", "e60aa9f9-5139-44df-b886-ebddc3c7eb13", "2025-09-18"), NEML_SRC],
  dose: { tagline: "Reliever that adds an inhaled steroid to each salbutamol dose — 2 puffs as needed, max 12 puffs/day (adults).",
    adult: [{ ind: "Asthma reliever", text: "2 puffs as needed; max 12 puffs in 24 h." }],
    child: [{ ind: "Children", text: "Not established under 18 years." }] }
});
})();
