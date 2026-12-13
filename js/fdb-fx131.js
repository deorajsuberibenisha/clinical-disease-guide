/* Clinical Disease Guide — Drug monograph database, batch FX-131 (13 Dec 2026): inhaled combinations I —
   budesonide + glycopyrronium + formoterol (BREZTRI), fluticasone furoate + umeclidinium + vilanterol (TRELEGY),
   fluticasone furoate + vilanterol (BREO), umeclidinium + vilanterol (ANORO), tiotropium + olodaterol (STIOLTO).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025.
   ATC: WHO R03AK / R03AL group codes (NLM RxClass lists only the single components). Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-131 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const BTALT = "Salbutamol, beclometasone and budesonide inhalers are the usual listed options [UNVERIFIED-KNOWLEDGE].";
const NOTACUTE = "Not for acute symptoms or acutely deteriorating disease — keep a short-acting reliever [FDA].";
const NOLABA = "Do not add another LABA-containing product (overdose risk) [FDA].";
const ACUTECI = "Primary treatment of status asthmaticus or other acute COPD/asthma episodes needing intensive measures [FDA].";
const MILK = "Severe milk-protein allergy (lactose powder) or hypersensitivity to any component [FDA].";
const LABA_OD = "β-agonist excess: seizures, angina, BP change, tachycardia up to 200/min, arrhythmias, tremor, hyperglycaemia, hypokalaemia, metabolic acidosis; high antimuscarinic doses give anticholinergic signs [FDA].";
const OD_MANAGE = "Stop the inhaler; supportive care; a cardioselective beta-blocker may be considered with care (can cause bronchospasm); cardiac monitoring [FDA].";
const ICS_SER = ["Pneumonia in COPD [FDA]", "Oral candidiasis — rinse mouth after use [FDA]", "Immunosuppression, hypercorticism/adrenal suppression, reduced bone density [FDA]", "Paradoxical bronchospasm [FDA]"];
const AM_SER = ["Worsening narrow-angle glaucoma [FDA]", "Worsening urinary retention [FDA]"];
const LABA_SER = ["Serious asthma events with LABA alone (no ICS) [FDA]", "Cardiovascular effects, hypokalaemia, hyperglycaemia [FDA]"];

FDB_M("budesonide-glycopyrronium-formoterol", {
  inn: "Budesonide + glycopyrronium + formoterol (BREZTRI AEROSPHERE)", atc: "R03AL", cls: "Triple inhaler — ICS + LAMA + LABA (pMDI)", risk: "Moderate",
  linked: ["budesonide", "glycopyrronium", "formoterol", "budesonide-formoterol", "fluticasone-furoate-umeclidinium-vilanterol"],
  forms: ["Pressurised MDI: budesonide 160 mcg / glycopyrrolate 9 mcg / formoterol 4.8 mcg per actuation (COPD) [FDA].", "160/18/4.8 mcg per actuation (asthma) [FDA]."],
  moa: "Inhaled corticosteroid reduces airway inflammation; glycopyrronium (antimuscarinic) and formoterol (long-acting β2 agonist) relax airway smooth muscle [FDA].",
  pk: ["Prime before first use and if unused > 7 days; rinse mouth after use [FDA]."],
  ind: { adult: ["COPD maintenance in adults [FDA].", "Asthma maintenance, 12 years and older [FDA]."], paed: ["Asthma maintenance from 12 years [FDA]."] },
  adult: [["COPD", "2 inhalations of 160/9/4.8 mcg twice daily [FDA]."], ["Asthma", "2 inhalations of 160/18/4.8 mcg twice daily [FDA]."], ["Maximum", "2 inhalations twice daily [FDA]."]],
  paed: { tiers: ["≥ 12 years (asthma): 2 inhalations of 160/18/4.8 mcg twice daily [FDA].", "< 12 years: not established [FDA]."], transition: "Adult asthma dose from 12 years.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (e.g. ritonavir) may cause systemic steroid effects; caution with other adrenergic drugs [FDA]." },
  tox: { human: LABA_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [ACUTECI, "Hypersensitivity to budesonide, glycopyrrolate, formoterol or excipients [FDA]."],
  ae: { common: ["≥ 2% (COPD): URTI, pneumonia, back pain, oral candidiasis, influenza, muscle spasm, UTI, cough, sinusitis, diarrhoea [FDA]."], serious: ICS_SER.concat(AM_SER, LABA_SER) },
  monitor: ["Symptom control and reliever use [UNVERIFIED-KNOWLEDGE].", "Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("BREZTRI AEROSPHERE (budesonide, glycopyrrolate, formoterol fumarate) inhalation aerosol — AstraZeneca", "715433dc-cb2b-43ea-b6df-c5b4177adc6c", "2026-04-27"), NEML_SRC],
  dose: { tagline: "Twice-daily triple inhaler for COPD (and asthma ≥ 12 y) — 2 puffs twice daily; not a reliever.",
    adult: [{ ind: "COPD", text: "2 puffs of 160/9/4.8 mcg twice daily." }, { ind: "Asthma", text: "2 puffs of 160/18/4.8 mcg twice daily." }],
    child: [{ ind: "Asthma, ≥ 12 years", text: "2 puffs of 160/18/4.8 mcg twice daily." }] }
});

FDB_M("fluticasone-furoate-umeclidinium-vilanterol", {
  inn: "Fluticasone furoate + umeclidinium + vilanterol (TRELEGY ELLIPTA)", atc: "R03AL", cls: "Triple inhaler — ICS + LAMA + LABA (dry powder)", risk: "Moderate",
  linked: ["fluticasone-furoate", "umeclidinium-bromide", "fluticasone-furoate-vilanterol", "umeclidinium-vilanterol", "budesonide-glycopyrronium-formoterol"],
  forms: ["Ellipta dry-powder inhaler 100/62.5/25 mcg and 200/62.5/25 mcg per actuation [FDA]."],
  moa: "Inhaled corticosteroid plus long-acting antimuscarinic and long-acting β2 agonist bronchodilators [FDA].",
  pk: ["Once daily at the same time; rinse mouth after use [FDA]."],
  ind: { adult: ["COPD maintenance [FDA].", "Asthma maintenance, 18 years and older [FDA]."], paed: ["Not established under 18 years [FDA]."] },
  adult: [["COPD", "1 inhalation of 100/62.5/25 mcg once daily [FDA]."], ["Asthma", "1 inhalation of 100/62.5/25 or 200/62.5/25 mcg once daily [FDA]."], ["Maximum", "Once every 24 hours [FDA]."]],
  paed: { tiers: ["< 18 years: not established [FDA]."], transition: "Adults only.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors (e.g. ketoconazole): caution; MAOIs and tricyclics: extreme caution (vilanterol) [FDA]." },
  tox: { human: LABA_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [ACUTECI, MILK],
  ae: { common: ["≥ 1% (COPD): URTI, pneumonia, bronchitis, oral candidiasis, headache, back pain, arthralgia, influenza, sinusitis, pharyngitis [FDA]."], serious: ICS_SER.concat(AM_SER, LABA_SER) },
  monitor: ["Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("TRELEGY ELLIPTA (fluticasone furoate, umeclidinium, vilanterol) inhalation powder — GSK", "b5a81d5a-4648-4c7a-951d-33c014a63c7e", "2023-06-02"), NEML_SRC],
  dose: { tagline: "Once-daily triple dry-powder inhaler for COPD and adult asthma — 1 inhalation daily; not a reliever.",
    adult: [{ ind: "COPD", text: "1 inhalation of 100/62.5/25 mcg once daily." }, { ind: "Asthma", text: "1 inhalation of 100/62.5/25 or 200/62.5/25 mcg once daily." }],
    child: [{ ind: "Children", text: "Not established under 18 years." }] }
});

FDB_M("fluticasone-furoate-vilanterol", {
  inn: "Fluticasone furoate + vilanterol (BREO ELLIPTA)", atc: "R03AK", cls: "ICS + LABA dry-powder inhaler", risk: "Moderate",
  linked: ["fluticasone-furoate", "fluticasone-furoate-umeclidinium-vilanterol", "budesonide-formoterol", "fluticasone-propionate-salmeterol"],
  forms: ["Ellipta inhaler 50/25, 100/25 and 200/25 mcg per actuation [FDA]."],
  moa: "Inhaled corticosteroid reduces airway inflammation; vilanterol (long-acting β2 agonist) relaxes airway smooth muscle [FDA].",
  pk: ["Once daily at the same time; rinse mouth after use [FDA]."],
  ind: { adult: ["COPD maintenance [FDA].", "Asthma maintenance, 5 years and older [FDA]."], paed: ["Asthma maintenance from 5 years [FDA]."] },
  adult: [["COPD", "1 inhalation of 100/25 mcg once daily [FDA]."], ["Asthma (≥ 18 y)", "1 inhalation of 100/25 or 200/25 mcg once daily [FDA]."]],
  paed: { tiers: ["12–17 years (asthma): 1 inhalation of 100/25 mcg once daily [FDA].", "5–11 years (asthma): 1 inhalation of 50/25 mcg once daily [FDA].", "< 5 years: not established [FDA]."], transition: "Adult range from 18 years.", calcNote: "Fixed inhaled dose by age band — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors: caution; MAOIs and tricyclics: extreme caution [FDA]." },
  tox: { human: LABA_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [ACUTECI, MILK],
  ae: { common: ["≥ 3%: nasopharyngitis, URTI, headache, oral candidiasis, back pain, pneumonia, bronchitis, sinusitis, cough [FDA]."], serious: ICS_SER.concat(LABA_SER) },
  monitor: ["Growth in children on inhaled steroids [UNVERIFIED-KNOWLEDGE].", "Mouth for candidiasis [FDA].", NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("BREO ELLIPTA (fluticasone furoate and vilanterol) inhalation powder — GSK", "96428df1-ea05-431a-98d3-1ec2c4b63878", "2024-11-07"), NEML_SRC],
  dose: { tagline: "Once-daily ICS/LABA inhaler for COPD and asthma from 5 years — 1 inhalation daily.",
    adult: [{ ind: "COPD", text: "1 inhalation of 100/25 mcg once daily." }, { ind: "Asthma", text: "1 inhalation of 100/25 or 200/25 mcg once daily." }],
    child: [{ ind: "Asthma 12–17 y", text: "100/25 mcg once daily." }, { ind: "Asthma 5–11 y", text: "50/25 mcg once daily." }] }
});

FDB_M("umeclidinium-vilanterol", {
  inn: "Umeclidinium + vilanterol (ANORO ELLIPTA)", atc: "R03AL", cls: "LAMA + LABA dry-powder inhaler", risk: "Moderate",
  linked: ["umeclidinium-bromide", "tiotropium-olodaterol", "fluticasone-furoate-umeclidinium-vilanterol", "tiotropium"],
  forms: ["Ellipta inhaler 62.5/25 mcg per actuation [FDA]."],
  moa: "Long-acting antimuscarinic plus long-acting β2 agonist — dual bronchodilation [FDA].",
  pk: ["Once daily at the same time; no adjustment for age, renal impairment or moderate hepatic impairment [FDA]."],
  ind: { adult: ["COPD maintenance [FDA].", "Not for asthma or acute bronchospasm [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["COPD", "1 inhalation of 62.5/25 mcg once daily; not more than once every 24 hours [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults with COPD only.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Strong CYP3A4 inhibitors: caution; MAOIs and tricyclics: extreme caution [FDA]." },
  tox: { human: LABA_OD, animal: NOLD, manage: OD_MANAGE },
  contra: [MILK],
  ae: { common: ["≥ 1% and above placebo: pharyngitis, sinusitis, lower RTI, constipation, diarrhoea, limb pain, muscle spasm, neck pain, chest pain [FDA]."], serious: ["Paradoxical bronchospasm [FDA]"].concat(AM_SER, LABA_SER) },
  monitor: [NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("ANORO ELLIPTA (umeclidinium and vilanterol) inhalation powder — GSK", "2dbd0671-c565-40c5-bf0f-e324db26799c", "2023-06-02"), NEML_SRC],
  dose: { tagline: "Once-daily LAMA/LABA dry-powder inhaler for COPD — not for asthma.",
    adult: [{ ind: "COPD", text: "1 inhalation of 62.5/25 mcg once daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("tiotropium-olodaterol", {
  inn: "Tiotropium + olodaterol (STIOLTO RESPIMAT)", atc: "R03AL", cls: "LAMA + LABA soft-mist inhaler", risk: "Moderate",
  linked: ["tiotropium", "olodaterol", "umeclidinium-vilanterol", "glycopyrronium-formoterol"],
  forms: ["Respimat soft-mist inhaler: tiotropium 2.5 mcg + olodaterol 2.5 mcg per actuation [FDA]."],
  moa: "Long-acting antimuscarinic plus long-acting β2 agonist — dual bronchodilation [FDA].",
  pk: ["Insert cartridge and prime before first use [FDA]."],
  ind: { adult: ["Long-term once-daily COPD maintenance [FDA].", "Not for asthma or acute bronchospasm [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["COPD", "2 inhalations once daily at the same time; not more than 2 inhalations in 24 hours [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults with COPD only.", calcNote: "Fixed inhaled dose — no calculator." },
  adj: { other: "Other adrenergic drugs may add effects; xanthines, steroids and non-potassium-sparing diuretics may worsen hypokalaemia [FDA]." },
  tox: { human: LABA_OD, animal: NOLD, manage: OD_MANAGE },
  contra: ["LABA without inhaled corticosteroid in asthma [FDA].", "Hypersensitivity to tiotropium, ipratropium, olodaterol or any component [FDA]."],
  ae: { common: ["> 3%: nasopharyngitis, cough, back pain [FDA]."], serious: ["Paradoxical bronchospasm [FDA]", "Hypersensitivity including angioedema [FDA]"].concat(AM_SER, LABA_SER) },
  monitor: [NOTACUTE, NOLABA],
  local: notBT(BTALT),
  calc: [],
  sources: [FDA("STIOLTO RESPIMAT (tiotropium bromide and olodaterol) inhalation spray — Boehringer Ingelheim", "01e15aee-40e0-23f3-537f-c96dd63e2cb1", "2025-06-30"), NEML_SRC],
  dose: { tagline: "Once-daily LAMA/LABA soft-mist inhaler for COPD — 2 puffs once daily.",
    adult: [{ ind: "COPD", text: "2 inhalations once daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
