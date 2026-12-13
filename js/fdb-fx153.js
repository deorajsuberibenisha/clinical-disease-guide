/* Clinical Disease Guide — Drug monograph database, batch FX-153 (14 Dec 2026): glutethimide, mesoridazine, terfenadine, astemizole,
   amobarbital. Withdrawn/discontinued drugs with no current label. Sources: PubChem (DrugBank/HSDB/T3DB/LactMed) and Europe PMC
   abstracts (_work/research/pubchem, _work/research/epmc). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-153 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("glutethimide", {
  inn: "Glutethimide (Doriden — discontinued)", atc: "N05CE01", cls: "Piperidinedione sedative-hypnotic (obsolete)",
  linked: ["phenobarbital", "codeine"],
  forms: [NOLAB],
  moa: "Barbiturate-like CNS depressant (possibly GABA agonist); anticholinergic (mydriasis, reduced secretions and gut motility); induces CYP2D6, raising codeine-to-morphine conversion [PubChem].",
  pk: ["Biphasic decline: first phase about 4 h, second 10–12 h; longer in severe poisoning [PubChem]."],
  ind: { adult: ["Formerly short-term insomnia; replaced by safer agents [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Insomnia", "Obsolete — no dose given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Self-poisoning in pregnancy (1–15 g, mean 4.2 g) showed no fetotoxic or neurotoxic effect in exposed children (Hungarian study) [Lit].", other: "Caution in conditions worsened by anticholinergic effects: prostatic hypertrophy, stenosing peptic ulcer, pyloroduodenal or bladder-neck obstruction, angle-closure glaucoma [PubChem]." },
  tox: { human: "Toxic doses: marked mydriasis, adynamic ileus, bladder atony, prolonged coma; combined chronic use with codeine caused marked neuronal energy depletion in rats, consistent with high overdose risk [PubChem; Lit].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Gastric irritation, nausea, hiccups, dry mouth, diarrhoea, blurred vision [PubChem].", "Rashes — stop if rash appears [PubChem]."], serious: ["Exfoliative dermatitis (rare) [PubChem]", "Blood dyscrasias: thrombocytopenic purpura, aplastic anaemia, leucopenia, megaloblastic anaemia [PubChem]", "Peripheral neuropathy, acute intermittent porphyria, jaundice [PubChem]"] },
  monitor: ["Not applicable — discontinued [NEP]."],
  local: notBT(),
  calc: [],
  sources: [PC("Glutethimide", 3487, "DrugBank, HSDB"), LIT("Petik D, Acs N, Bánhidy F, Czeizel AE. Large doses of glutethimide used for self-poisoning during pregnancy and human fetuses. Toxicol Ind Health 2008 (PMID 18818183)", "18818183"), LIT("Loghin F, Popa DS, Socaciu C. Glutethimide and sub-chronic codeine in rat brain. J Cell Mol Med 2001 (PMC6740115)", "PMC6740115"), NEML_SRC],
  dose: { tagline: "Obsolete barbiturate-like hypnotic with anticholinergic toxicity; dangerous with codeine.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("mesoridazine", {
  inn: "Mesoridazine (Serentil — discontinued)", atc: "N05AC03", cls: "Piperidine phenothiazine antipsychotic",
  linked: ["thioridazine", "chlorpromazine", "haloperidol"],
  forms: [NOLAB],
  moa: "Phenothiazine; reduces neuronal input to the reticular formation; dopamine antagonism (class) [PubChem].",
  pk: ["Half-life 24–48 hours [PubChem]."],
  ind: { adult: ["Formerly schizophrenia, organic brain disorders, alcohol withdrawal symptoms, psychoneuroses [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Schizophrenia", "Discontinued — no dose given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Breastfeeding: no published experience — other antipsychotics preferred [NLM].", other: "Extreme caution in untreated epilepsy and during withdrawal from alcohol, barbiturates or benzodiazepines [PubChem]. QT prolongation like thioridazine [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Phenothiazine class toxicity [UNVERIFIED-KNOWLEDGE].", animal: "LD50 mouse IV 33 mg/kg (besylate) [PubChem].", manage: "Supportive; ECG monitoring [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Weight gain, increased appetite; peripheral oedema 1–3%; inhibited ejaculation (phenothiazine class) [PubChem]."], serious: ["QT prolongation (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["ECG (class) [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Haloperidol, chlorpromazine, risperidone or olanzapine per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Mesoridazine", 4078, "DrugBank, HSDB, T3DB, LactMed"), NEML_SRC],
  dose: { tagline: "Discontinued thioridazine-metabolite phenothiazine; long half-life (24–48 h).",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("terfenadine", {
  inn: "Terfenadine (Seldane — withdrawn 1998)", atc: "R06AX12", cls: "Non-sedating H1-antihistamine (prodrug of fexofenadine)",
  linked: ["fexofenadine", "loratadine", "astemizole"],
  forms: [NOLAB, "US single and combination products withdrawn from 1 February 1998 [PubChem]."],
  moa: "Competitive H1-receptor antagonist (relatively irreversible at higher concentrations); little anticholinergic or antiserotonergic effect [PubChem].",
  pk: ["Metabolised to the carboxylic acid (fexofenadine); steady-state half-lives 16.4 h (terfenadine) and 20.2 h (metabolite) on 60 mg twice daily [PubChem]."],
  ind: { adult: ["Formerly allergic rhinitis, hay fever, allergic skin disorders [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Allergic rhinitis", "Withdrawn — fexofenadine is its active metabolite [PubChem]. 60 mg twice daily was the regimen in PK studies [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "QT prolongation/torsades when metabolism is blocked (e.g. azole antifungals, macrolides) or in overdose [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Cardiac arrhythmia risk was the reason for withdrawal [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "ECG monitoring; treat torsades (magnesium) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn [NEP]."],
  ae: { common: ["Sedation and headache 5–16%; GI upset 5–8%; increased appetite [PubChem]."], serious: ["QT prolongation, torsades de pointes [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Cetirizine or loratadine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Terfenadine", 5405, "DrugBank, HSDB, T3DB"), NEML_SRC],
  dose: { tagline: "Withdrawn 1998 (cardiac arrhythmias) — use its metabolite fexofenadine.",
    adult: [{ ind: "—", text: "Withdrawn; use fexofenadine." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("astemizole", {
  inn: "Astemizole (Hismanal — withdrawn 1999)", atc: "R06AX11", cls: "Long-acting H1-antihistamine (withdrawn)",
  linked: ["terfenadine", "loratadine", "cetirizine"],
  forms: [NOLAB, "Withdrawn from US and Canadian markets in June 1999 [PubChem]."],
  moa: "H1-receptor antagonist; blocks the cardiac rapid delayed-rectifier potassium current (IKr), causing QT prolongation [PubChem].",
  pk: ["Very long elimination with metabolites: initial half-life 7–9 days (75% fall), terminal about 19 days [PubChem]."],
  ind: { adult: ["Formerly allergic rhinitis and conjunctivitis [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["—", "Withdrawn [PubChem]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Antihistamine safety in pregnancy not established [PubChem].", other: "QT prolongation when its metabolism is impaired [PubChem]." },
  tox: { human: "Altered repolarisation, notched inverted T waves, TU waves, QT prolongation, AV block, ventricular tachycardia/fibrillation; rare torsades de pointes [PubChem].", animal: LD, manage: "ECG monitoring; arrhythmia management [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not applicable — withdrawn [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Torsades de pointes, ventricular arrhythmia [PubChem]"] },
  monitor: ["Not applicable [NEP]."],
  local: notBT("Cetirizine or loratadine [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Astemizole", 2247, "DrugBank, HSDB, T3DB"), NEML_SRC],
  dose: { tagline: "Withdrawn 1999 — QT prolongation/torsades; metabolites persist for weeks.",
    adult: [{ ind: "—", text: "Withdrawn." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("amobarbital", {
  inn: "Amobarbital (amylobarbitone; Amytal sodium)", atc: "N05CA02", cls: "Intermediate-acting barbiturate",
  linked: ["phenobarbital", "secobarbital", "pentobarbital"],
  forms: [NOLAB, "Amobarbital (free acid) no longer available in the US; amobarbital sodium was the parenteral salt [PubChem]."],
  moa: "Binds GABA-A receptor (α or β subunit; distinct from GABA and benzodiazepine sites), prolonging GABA effect; reticular formation especially sensitive [PubChem].",
  pk: ["IV bolus: biphasic, about 40 min then 20–25 h (range 14–42 h); mean 23.8 h in 36 subjects [PubChem].", "Neonatal half-life 2.5 times maternal after 200 mg IM in labour [PubChem]."],
  ind: { adult: ["Short-term insomnia (≤ 2 weeks); sedation, anxiety; acute agitation in psychosis; narcoanalysis (parenteral) [PubChem].", "Wada test for language/memory lateralisation (methohexital may be better) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Insomnia / sedation", "Not established — no label read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { preg: "Prolonged neonatal half-life after use in labour [PubChem].", other: "Barbiturate–alcohol type dependence [PubChem]." },
  tox: { human: "Barbiturate class toxicity: CNS and respiratory depression [PubChem; UNVERIFIED-KNOWLEDGE].", animal: "LD50 rat oral 250 mg/kg [PubChem].", manage: "Supportive; airway and ventilation [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Dependence [PubChem]", "Respiratory depression (class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation, breathing [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Phenobarbital is the listed barbiturate [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Amobarbital", 2164, "DrugBank, HSDB, T3DB"), LIT("Conradi N, Rosenberg F, Biermann L, et al. Methohexital vs amobarbital in the Wada test. Epilepsy Behav 2020 (PMID 33246234)", "33246234"), NEML_SRC],
  dose: { tagline: "Intermediate-acting barbiturate (half-life ~24 h) — mainly historical; Wada test use.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
