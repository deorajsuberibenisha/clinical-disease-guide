/* Clinical Disease Guide — Drug monograph database, batch FX-174 (14 Dec 2026): South Asia-relevant set (last) — St John's wort
   (hyperici herba), pepsin, diastase. Sources: ANSM BDPM RCP Mildac 300 mg (CIS 61930096, French, translated), PubChem, Europe PMC.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-174 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const IN = "Sold in India in digestive-enzyme combinations (syrups, tablets) [UNVERIFIED-KNOWLEDGE]; no Indian prescribing information read [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const EU = (t, cis) => ["EU-SmPC", t + " — RCP (ANSM BDPM, CIS " + cis + "), French, translated; accessed 14 Dec 2026", "https://base-donnees-publique.medicaments.gouv.fr/extrait.php?specid=" + cis];

FDB_M("hyperici-herba", {
  inn: "St John's wort (Hypericum perforatum herb extract)", atc: "N06AX25", cls: "Herbal antidepressant; strong enzyme inducer",
  linked: ["sertraline", "warfarin", "ciclosporin", "digoxin", "ethinylestradiol"],
  forms: ["France: Mildac 300 mg / 600 mg coated tablets (dry extract 312 mg per 300 mg tablet, 0.1–0.3% hypericins, ≤ 6% hyperforin) [EU-SmPC].", "Herbal supplements worldwide [UNVERIFIED-KNOWLEDGE]."],
  moa: "Extract inhibits synaptosomal uptake of noradrenaline, serotonin and dopamine [EU-SmPC]. Hyperforin induces CYP3A4, CYP2C9, CYP2C19 and P-glycoprotein [EU-SmPC].",
  pk: ["Hypericin: absorption starts ~2 h; half-life ~20 h [EU-SmPC].", "Hyperforin peaks at 3–4 h; no accumulation [EU-SmPC].", "Induction appears after several days and fades about 1 week after stopping [EU-SmPC]."],
  ind: { adult: ["Traditional herbal use: mild, transient depressive symptoms [EU-SmPC]."], paed: ["No justified use in children [EU-SmPC]."] },
  adult: [["Mild transient depressive symptoms (Mildac 300 mg)", "1–3 tablets daily in 3 divided doses; first effects within 4 weeks; see a doctor if symptoms persist [EU-SmPC]."]],
  paed: { tiers: ["Not for children [EU-SmPC]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Avoid in pregnancy; do not use while breastfeeding [EU-SmPC]." },
  tox: { human: "No poisoning from extract reported to date [EU-SmPC].", animal: LD, manage: "Supportive; watch for serotonin syndrome with other serotonergic drugs [EU-SmPC]." },
  contra: ["With drugs metabolised by CYP3A4/2C9/2C19 or carried by P-gp, incl.: metabolised anticonvulsants; itraconazole, isavuconazole, voriconazole; oestroprogestogen and progestogen contraceptives; immunosuppressants; HIV and hepatitis C antivirals; tyrosine-kinase inhibitors, irinotecan, vinca alkaloids; vitamin K antagonists; digoxin, theophylline (and aminophylline), verapamil, lurasidone, voxilaprevir, buspirone, methadone, vismodegib, fexofenadine, finasteride, etoposide, cyclophosphamide [EU-SmPC].", "With other antidepressants [EU-SmPC]."],
  ae: { common: ["GI upset, allergic reactions, fatigue, agitation (frequency unknown) [EU-SmPC]."], serious: ["Photosensitivity (sunburn-like) in fair skin — avoid prolonged UV [EU-SmPC]", "Serotonin syndrome with serotonergic drugs [EU-SmPC]", "Loss of efficacy of essential co-medicines (contraceptive failure, transplant rejection, low INR) [EU-SmPC]"] },
  monitor: ["Review every co-medicine before starting or stopping (levels change for ~1 week after stopping) [EU-SmPC]."],
  local: notBT(),
  calc: [],
  sources: [EU("Mildac 300 mg, comprimé enrobé (millepertuis)", "61930096"), NEML_SRC],
  dose: { tagline: "Herbal remedy for mild low mood — a powerful enzyme inducer that defeats the pill, warfarin, transplant and HIV drugs.",
    cautionTitle: "Interactions",
    caution: "St John's wort is a powerful enzyme inducer; combining it with some medicines, including essential ones, can cause loss of their efficacy (translated) [EU-SmPC].",
    adult: [{ ind: "Mild low mood", text: "Mildac 300 mg: 1–3 tablets/day in 3 doses." }],
    child: [{ ind: "—", text: "Not for children." }] }
});

FDB_M("pepsin", {
  inn: "Pepsin", atc: "A09AA03", cls: "Digestive enzyme (gastric protease)",
  linked: ["diastase", "pancrelipase"],
  forms: [IN],
  moa: "Gastric protease digesting dietary protein [Lit; UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Dyspepsia / digestive aid (traditional) — no controlled clinical evidence found in Europe PMC search, 14 Dec 2026 [NEP]."], paed: ["Not established [NEP]."] },
  adult: [["Digestive aid", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Pepsin contributes to enamel erosion in reflux (in-vitro study) [Lit].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Treat the cause of dyspepsia [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Silva MG, Sousa KKC, de Menezes AS, Firoozmand LM. Impact of pepsin on enamel erosion. J Dent 2025 (PMID 40484309)", "40484309"), NEML_SRC],
  dose: { tagline: "Old digestive enzyme in Indian syrups — no trial evidence of benefit.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diastase", {
  inn: "Diastase (fungal amylase)", atc: "A09AA01", cls: "Digestive enzyme (starch-digesting amylase)",
  linked: ["pepsin", "pancrelipase"],
  forms: [IN],
  moa: "Amylase that digests starch [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Dyspepsia / digestive aid — described in 1890s Indian Medical Gazette notes (Taka-diastase); no modern controlled evidence found (Europe PMC search, 14 Dec 2026) [Lit; NEP]."], paed: ["Not established [NEP]."] },
  adult: [["Digestive aid", "Dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT("Treat the cause of dyspepsia [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [LIT("Buchanan WJ. Taka-diastase as a digestive agent (medicine notes). Ind Med Gaz 1897 (PMC5148399)", "PMC5148399"), NEML_SRC],
  dose: { tagline: "Fungal amylase in Indian digestive syrups — no modern evidence of benefit.",
    adult: [{ ind: "—", text: "Not established." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
