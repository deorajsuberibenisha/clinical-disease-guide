/* Clinical Disease Guide — Drug monograph database, batch FX-166 (14 Dec 2026): dexfenfluramine, diprophylline, pentagastrin,
   thiomersal, phenformin. No current label read. Sources: PubChem (DrugBank/HSDB/LactMed/T3DB) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-166 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("dexfenfluramine", {
  inn: "Dexfenfluramine (Redux — withdrawn 1997)", atc: "A08AA04", cls: "Serotonergic anorectic (withdrawn)",
  linked: ["fenfluramine", "lorcaserin"],
  forms: [NOLAB, "FDA asked manufacturers to withdraw fenfluramine and dexfenfluramine [PubChem]."],
  moa: "Inhibits serotonin reuptake and raises serotonin activity (satiety) [PubChem].",
  pk: ["Half-life 17–20 h (about 32 h also quoted) [PubChem]."],
  ind: { adult: ["Formerly obesity with calorie restriction [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Unusual multivalvular (mitral, aortic, tricuspid, pulmonary) regurgitant valve disease linked to use; prevalence rose with exposure duration [PubChem]. Valve injury via 5-HT2B-driven matrix remodelling [Lit].", animal: LD, manage: "Echocardiography of past users with murmurs [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn [NEP]."],
  ae: { common: ["Amblyopia in > 1% in trials [PubChem]."], serious: ["Valvular heart disease [PubChem]", "Pulmonary hypertension [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT(),
  calc: [],
  sources: [PC("Dexfenfluramine", 66265, "DrugBank, HSDB"), LIT("Oury C, Maréchal P, Donis N, et al. Dexfenfluramine and pergolide cause heart valve disease via valve metabolic reprogramming. Int J Mol Sci 2020 (PMC7312197)", "PMC7312197"), NEML_SRC],
  dose: { tagline: "Withdrawn 1997 — 'fen-phen' valve disease.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("diprophylline", {
  inn: "Diprophylline (dyphylline)", atc: "R03DA01", cls: "Theophylline derivative bronchodilator",
  linked: ["theophylline", "aminophylline"],
  forms: [NOLAB],
  moa: "Methylxanthine bronchodilator/vasodilator (phosphodiesterase inhibitor) [PubChem].",
  pk: ["Half-life about 2 h (1.8–2.1 h) [PubChem]."],
  ind: { adult: ["Acute asthma and reversible bronchospasm of chronic bronchitis/emphysema [PubChem]. Not shown superior to theophylline [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "No current label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Not recommended in coronary disease or angina [PubChem]." },
  tox: { human: "Methylxanthine class: catecholamine release; seizures in a 2026 suspected drug-provoked seizure case [PubChem; Lit].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Coronary disease/angina (not recommended) [PubChem]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Seizures (case) [Lit]"] },
  monitor: ["—"],
  local: notBT("Salbutamol; theophylline where listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Diprophylline", 3182, "DrugBank, HSDB, LactMed"), LIT("Wang M, Wu Y, Xin X, et al. Pharmacist-led management of suspected drug-provoked seizures: case report. Front Pharmacol 2026 (PMC13357824)", "PMC13357824"), NEML_SRC],
  dose: { tagline: "Short-acting theophylline relative — no advantage over theophylline.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pentagastrin", {
  inn: "Pentagastrin (Peptavlon — discontinued)", atc: "V04CG04", cls: "Synthetic gastrin analogue — diagnostic",
  linked: [],
  forms: [NOLAB],
  moa: "Gastrin analogue; stimulates gastric acid, pepsin and intrinsic factor secretion [PubChem].",
  pk: ["Circulating half-life about 10 min [PubChem]."],
  ind: { adult: ["Maximal gastric acid secretion test (single SC/IM dose, used in Europe since 1966) [PubChem].", "Experimental: gastric acute graft-versus-host disease (clinical trial planned) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Gastric acid test", "No current label dose [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Pentagastrin", 9853654, "DrugBank, HSDB"), LIT("Gawron J, Czech M, Rückert T, et al. Gastrin for acute graft-versus-host disease of the stomach. Blood 2026 (PMID 41511880)", "41511880"), NEML_SRC],
  dose: { tagline: "Diagnostic gastrin analogue (acid secretion test) — discontinued.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("thiomersal", {
  inn: "Thiomersal (thimerosal)", atc: "D08AK06", cls: "Organomercurial preservative/antiseptic",
  linked: ["influenza-vaccine"],
  forms: ["Preservative in some vaccines (multi-dose vials), biologicals, topical products and cosmetics [PubChem]."],
  moa: "Ethylmercury compound binding sulfhydryl groups of enzymes [PubChem].",
  pk: ["Mouse half-lives: blood 8.8, brain 10.7, kidney 45.2 days [PubChem]."],
  ind: { adult: ["Preservative [PubChem].", "Vet: topical antibacterial/antifungal [PubChem]."], paed: ["US paediatric routine vaccines contain no or only trace thiomersal since the 1999 AAP/USPHS precautionary statement [PubChem]."] },
  adult: [["—", "Excipient only [PubChem]."]],
  paed: { tiers: ["Excipient only [PubChem]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Mercury toxicity at high doses (class) [PubChem]. Hypersensitivity [UNVERIFIED-KNOWLEDGE].", animal: "LD50 mouse oral 91 mg/kg [PubChem].", manage: "—" },
  contra: ["Known thiomersal allergy (product-specific) [UNVERIFIED-KNOWLEDGE]."],
  ae: { common: ["Local hypersensitivity [UNVERIFIED-KNOWLEDGE]."], serious: [] },
  monitor: ["—"],
  local: notBT("Present in some multi-dose vaccines used in national programmes [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Thiomersal", 16684434, "DrugBank, HSDB, T3DB"), NEML_SRC],
  dose: { tagline: "Mercury-based vaccine preservative — removed from routine US childhood vaccines as a precaution.",
    adult: [{ ind: "—", text: "Excipient." }],
    child: [{ ind: "—", text: "Excipient." }] }
});

FDB_M("phenformin", {
  inn: "Phenformin (withdrawn in most countries)", atc: "A10BA01", cls: "Biguanide antidiabetic (withdrawn — lactic acidosis)",
  linked: ["metformin"],
  forms: [NOLAB],
  moa: "Biguanide; activates AMPK [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Type 2 diabetes (historical); unlikely to work if insulin need > 40 units/day [PubChem].", "Repurposing as anticancer (preclinical) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn — use metformin [UNVERIFIED-KNOWLEDGE]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Irreversible lactic acidosis [PubChem]. Fatal hypoglycaemia with renal glycosuria [PubChem].", animal: LD, manage: "Bicarbonate, dialysis for lactic acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Lactic acidosis [PubChem]", "Hypoglycaemia [PubChem]", "Transient myopia [PubChem]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Metformin is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Phenformin", 8249, "DrugBank, HSDB"), LIT("Li XD, Shao L, Huang JM, et al. Phenformin pharmacokinetics and lactic acidosis mediated by gut microbiota in rats. Life Sci 2026 (PMID 42710778)", "42710778"), NEML_SRC],
  dose: { tagline: "Withdrawn biguanide — lactic acidosis; still found in some illegal 'herbal' diabetes products.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
