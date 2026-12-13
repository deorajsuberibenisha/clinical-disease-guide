/* Clinical Disease Guide — Drug monograph database, batch FX-158 (14 Dec 2026): vidarabine, mepacrine, cyclandelate,
   nomifensine, tubocurarine. No current label read. Sources: PubChem (DrugBank/HSDB) and Europe PMC abstracts.
   Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-158 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("vidarabine", {
  inn: "Vidarabine (ara-A; Vira-A)", atc: "J05AB03", cls: "Nucleoside antiviral (adenine arabinoside)",
  linked: ["aciclovir", "ganciclovir"],
  forms: [NOLAB, "Formerly 3% ophthalmic ointment and IV infusion [UNVERIFIED-KNOWLEDGE]."],
  moa: "Phosphorylated to the triphosphate; competitively inhibits viral DNA polymerase and terminates the DNA chain [PubChem].",
  pk: ["Plasma half-life 1.5 h; metabolite ara-hypoxanthine 3.3 h [PubChem]."],
  ind: { adult: ["Herpes simplex (incl. keratitis), varicella and zoster (historical; aciclovir replaced it) [PubChem].", "Adenovirus haemorrhagic cystitis in immunocompromised patients (limited options) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Herpes infections", "No current label; use aciclovir [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Potential teratogen — only for strong indication without alternative [PubChem].", other: "Ophthalmic use only under close ophthalmologist supervision [PubChem]." },
  tox: { human: "Hallucinosis with excessive doses [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Neurotoxicity (hallucinosis) at excessive doses [PubChem]"] },
  monitor: ["Ophthalmologist supervision for eye use [PubChem]."],
  local: notBT("Aciclovir is listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Vidarabine", 21704, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "First systemic anti-herpes drug — replaced by aciclovir; occasional use for adenovirus cystitis.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mepacrine", {
  inn: "Mepacrine (quinacrine)", atc: "P01AX05", cls: "Acridine antiprotozoal / antimalarial",
  linked: ["metronidazole", "tinidazole", "chloroquine"],
  forms: [NOLAB, "Available from compounding/special-import sources [UNVERIFIED-KNOWLEDGE]."],
  moa: "Intercalates DNA, inhibiting transcription; exact antiparasitic mechanism unknown [PubChem].",
  pk: ["Half-life 5–14 days [PubChem]."],
  ind: { adult: ["Giardiasis, cutaneous leishmaniasis, malignant effusions (DrugBank); tapeworm, malaria (historical) [PubChem].", "Low-dose malaria treatment in P. vivax controlled human infection studies: 100 mg at 0, 8, 16, 24, 48 and 72 h [Lit]."], paed: ["Bitter: crush and mix with jam, honey or chocolate syrup, or use empty capsules [PubChem]."] },
  adult: [["Controlled human malaria infection (research)", "100 mg at 0, 8, 16, 24, 48, 72 h [Lit]. Giardiasis dose: Not established in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Should not be given in pregnancy — crosses the placenta; one possible case of renal agenesis/hydrocephalus [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Pregnancy [PubChem]."],
  ae: { common: ["Vomiting in children (bitter taste) [PubChem]."], serious: ["Yellow skin, toxic psychosis (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["—"],
  local: notBT("Metronidazole or tinidazole for giardiasis [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Mepacrine (quinacrine)", 237, "DrugBank, HSDB"), LIT("Geraedts TJM, Bok J, Graumans W, et al. Optimising experimental human-to-mosquito transmission of Plasmodium vivax. Lancet Microbe 2026 (PMID 43166529)", "43166529"), NEML_SRC],
  dose: { tagline: "Old acridine for giardiasis and malaria — very long half-life; avoid in pregnancy.",
    adult: [{ ind: "Research malaria", text: "100 mg × 6 doses over 72 h." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("cyclandelate", {
  inn: "Cyclandelate", atc: "C04AX01", cls: "Peripheral vasodilator (papaverine-like)",
  linked: ["pentoxifylline", "papaverine"],
  forms: [NOLAB],
  moa: "Direct vascular smooth-muscle relaxation, possibly calcium-channel antagonism; papaverine-like [PubChem].",
  pk: ["Not established in humans; rat tissue effective half-life 2.8–4.1 days [PubChem]."],
  ind: { adult: ["Claudication, arteriosclerosis, Raynaud's, night leg cramps — value not convincingly shown in any vascular disease [PubChem].", "Migraine prophylaxis: 1600 mg/day for 16 weeks did not cut attack frequency vs placebo but was better on global impression [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Migraine (trial)", "1600 mg/day used in a 16-week RCT [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Uncertain effect on optic-nerve perfusion in glaucoma [PubChem]." },
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: [] },
  monitor: ["—"],
  local: notBT(),
  calc: [],
  sources: [PC("Cyclandelate", 2893, "DrugBank, HSDB"), LIT("Diener HC, Krupp P, Schmitt T, et al. Cyclandelate in the prophylaxis of migraine: a placebo-controlled study. Cephalalgia 2001 (PMID 11298666)", "11298666"), NEML_SRC],
  dose: { tagline: "Old vasodilator with no proven benefit in vascular disease.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("nomifensine", {
  inn: "Nomifensine (Merital — withdrawn 1986)", atc: "N06AX04", cls: "Tetrahydroisoquinoline antidepressant (noradrenaline/dopamine reuptake inhibitor; withdrawn)",
  linked: ["bupropion"],
  forms: [NOLAB, "Removed from the US market 23 Jan 1986 (haemolytic anaemia) [PubChem]."],
  moa: "Potent inhibitor of noradrenaline and dopamine reuptake [PubChem].",
  pk: ["Unconjugated nomifensine plasma half-life about 1.9 h [PubChem]."],
  ind: { adult: ["Formerly depression [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Immune haemolytic anaemia; sudden drug fever (7 patients, usually within 2 weeks) [PubChem]. Mild heart-rate rise; no QRS/QT effect at ≤ 200 mg/day [PubChem].", animal: LD, manage: "Stop drug [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Haemolytic anaemia [PubChem]", "Drug fever [PubChem]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Fluoxetine/amitriptyline per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Nomifensine", 4528, "HSDB"), NEML_SRC],
  dose: { tagline: "Withdrawn 1986 — immune haemolytic anaemia.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("tubocurarine", {
  inn: "Tubocurarine (d-tubocurarine)", atc: "M03AA02", cls: "Non-depolarising neuromuscular blocker (benzylisoquinoline)",
  linked: ["rocuronium", "vecuronium", "neostigmine"],
  forms: [NOLAB],
  moa: "Competitive antagonist at postsynaptic nicotinic ACh receptors [PubChem].",
  pk: ["Half-life 1–2 h (80–120 min) [PubChem]."],
  ind: { adult: ["Muscle relaxation in surgical anaesthesia, intubation, orthopaedic reductions (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Anaesthesia", "No current label; modern agents are used [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Respiratory acidosis and hypokalaemia enhance, respiratory alkalosis reduces the block; myasthenia gravis — very sensitive, reduce dose [PubChem]." },
  tox: { human: "Hypotension from histamine release and ganglion block when given IV too fast, in excess or repeatedly [PubChem].", animal: LD, manage: "Ventilation; reverse with neostigmine; IV fluids/vasopressors for hypotension [PubChem; UNVERIFIED-KNOWLEDGE]." },
  contra: ["Asthma without proper premedication [PubChem]."],
  ae: { common: ["Hypotension, histamine release [PubChem]."], serious: ["Bronchospasm [UNVERIFIED-KNOWLEDGE]", "Prolonged paralysis [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Neuromuscular monitoring, BP [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Vecuronium/atracurium where listed [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Tubocurarine", 6000, "DrugBank, HSDB"), NEML_SRC],
  dose: { tagline: "The original curare relaxant — histamine release and hypotension; replaced by modern blockers.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
