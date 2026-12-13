/* Clinical Disease Guide — Drug monograph database, batch FX-151 (14 Dec 2026): papaveretum, paramethadione, paramethasone,
   pargyline, oxypertine. No current US/FR/ES label found. Sources: PubChem (DrugBank/HSDB) and Europe PMC abstracts
   (_work/research/pubchem, _work/research/epmc). Uses FDB_M from js/fdb-a2.js. */
(function () { // FX-151 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const NOLAB = "No current label found in DailyMed, BDPM (France) or CIMA (Spain), searched 13–14 Dec 2026 [NEP].";
const LIT = (cite, id) => ["Lit", cite, /^PMC/.test(id) ? "https://europepmc.org/article/PMC/" + id : "https://europepmc.org/article/MED/" + id];
const PC = (name, cid, what) => ["PubChem", name + " — PubChem CID " + cid + " (" + what + "), accessed 14 Dec 2026", "https://pubchem.ncbi.nlm.nih.gov/compound/" + cid];

FDB_M("papaveretum", {
  inn: "Papaveretum (mixture of opium alkaloid hydrochlorides)", atc: "N02AA10", cls: "Opioid analgesic (opium alkaloids)",
  linked: ["morphine", "buprenorphine", "naloxone"],
  forms: [NOLAB, "Injection used in UK hospital studies (IV/IM) [Lit]."],
  moa: "Opioid analgesic (opium alkaloid mixture) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Acute and post-operative pain; premedication (with hyoscine) [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Acute abdominal pain (RCT, 100 patients)", "Up to 20 mg IM early on admission cut median pain score from 8.3 to 3.1 and did not impair diagnosis [Lit]."], ["Post-hysterectomy (RCT)", "10 mg IV on demand; efficacy not reduced by prior or later buprenorphine 0.15 mg [Lit]."], ["Peri-operative (study)", "20–30 mg IV [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Opioid class cautions: respiratory depression, sedation, dependence [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "Opioid toxicity (class): miosis, respiratory depression, coma [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Naloxone and airway support (class) [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Respiratory depression (opioid class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Sedation and respiratory rate [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Morphine is the listed strong opioid [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Papaveretum", 127053505, "WHO ATC"), LIT("Attard AR, Corlett MJ, Kidner NJ, et al. Safety of early pain relief for acute abdominal pain. BMJ 1992 (PMC1883284)", "PMC1883284"), LIT("Green DW, O'Connor L, Hanna M. Buprenorphine and papaveretum sequentially after abdominal hysterectomy. Br J Anaesth 1993 (PMID 8329254)", "8329254"), LIT("Carli F, Kulkarni P, Webster JD, MacDonald IA. Post-surgery epidural blockade and perioperative hypothermia. Acta Anaesthesiol Scand 1995 (PMID 8607306)", "8607306"), NEML_SRC],
  dose: { tagline: "Opium-alkaloid mixture — 10–20 mg IM/IV in studies; early analgesia did not mask abdominal diagnoses.",
    adult: [{ ind: "Acute pain (studies)", text: "10–20 mg IV/IM." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("paramethadione", {
  inn: "Paramethadione (Paradione — discontinued)", atc: "N03AC01", cls: "Oxazolidinedione anticonvulsant",
  linked: ["trimethadione", "ethosuximide", "valproic-acid"],
  forms: [NOLAB],
  moa: "Oxazolidinedione anticonvulsant like trimethadione [PubChem].",
  pk: ["Single 300 mg oral dose: peak about 6 µg/mL at 1 h, 0.3 µg/mL at 48 h; the demethylated metabolite rose to 8.4 µg/mL at 32 h and persisted at 48 h [Lit]."],
  ind: { adult: ["Absence (petit mal) seizures refractory to other drugs; displaced by ethosuximide [PubChem]."], paed: ["Absence seizures (historical) [PubChem]."] },
  adult: [["Absence seizures", "Obsolete — dose not given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { renal: "Nephropathy may develop insidiously — urinalysis before and periodically during treatment [PubChem].", preg: "Avoid: suggestive evidence of increased congenital abnormalities, as with trimethadione [PubChem]." },
  tox: { human: "Same limitations as trimethadione; slightly less potent, fewer photophobia/rash cases, no myasthenia-like syndrome [PubChem].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Pregnancy (avoid) [PubChem]."],
  ae: { common: ["Photophobia, skin rashes [PubChem]."], serious: ["Nephropathy [PubChem]", "Teratogenicity [PubChem]"] },
  monitor: ["Urinalysis before and during therapy [PubChem]."],
  local: notBT("Sodium valproate or ethosuximide for absences [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Paramethadione", 8280, "DrugBank, HSDB"), LIT("Hoffman DJ, Chun AH. Paramethadione and metabolite serum levels after a single oral dose. J Pharm Sci 1975 (PMID 1185541)", "1185541"), NEML_SRC],
  dose: { tagline: "Obsolete oxazolidinedione for absence seizures — teratogenic and nephrotoxic; use valproate/ethosuximide.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Discontinued." }] }
});

FDB_M("paramethasone", {
  inn: "Paramethasone (acetate)", atc: "H02AB05", cls: "Synthetic glucocorticoid",
  linked: ["prednisolone", "dexamethasone", "hydrocortisone"],
  forms: [NOLAB, "Parenteral product (TRINIOL) described in Spanish literature [Lit]."],
  moa: "Synthetic hydrocortisone analogue; 10 times as potent as cortisone; almost no mineralocorticoid effect [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Conditions responding to glucocorticoids (inflammatory, allergic) — not adrenal insufficiency (lacks sodium retention) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Glucocorticoid-responsive disease", "No label dose read; 6 mg/day was used in a 10-day skin study [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "Not for replacement therapy in adrenocortical insufficiency [PubChem]." },
  tox: { human: "Glucocorticoid class effects; increased appetite and weight gain in about 1/3 [PubChem].", animal: LD, manage: "—" },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Increased appetite with weight gain (about 1/3) [PubChem]."], serious: ["Infrequent oedema and hypertension [PubChem]", "Pseudo-allergic reactions to parenteral product reported [Lit]", "Protein depletion, osteoporosis (moderate at low–moderate doses) [PubChem]"] },
  monitor: ["Glucocorticoid class monitoring [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Prednisolone or dexamethasone [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Paramethasone", 5875, "DrugBank, HSDB"), LIT("Valdivieso R, Subiza J, et al. Pseudo-allergic reactions to corticosteroids: diagnosis and alternatives. J Investig Allergol Clin Immunol 1995 (PMID 7582165)", "7582165"), LIT("Cortés-Gallegos V, et al. Inverted skin changes induced by estrogen and estrogen/glucocorticoid on aging dermis. Gynecol Endocrinol 1996 (PMID 8701786)", "8701786"), NEML_SRC],
  dose: { tagline: "Glucocorticoid ~10× cortisone with little salt retention — no current label; not for adrenal replacement.",
    adult: [{ ind: "—", text: "No current label." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("pargyline", {
  inn: "Pargyline (Eutonyl — discontinued)", atc: "C02KC01", cls: "MAO inhibitor antihypertensive",
  linked: ["selegiline", "phenelzine"],
  forms: [NOLAB],
  moa: "Monoamine oxidase inhibitor (preferentially MAO-B), raising monoamine neurotransmitter levels [PubChem].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Moderate to severe hypertension (historical) [PubChem]."], paed: ["Not established [NEP]."] },
  adult: [["Hypertension", "Discontinued — dose not given in sources read [NEP]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: { other: "MAOI class: tyramine reactions and serotonergic/sympathomimetic interactions [UNVERIFIED-KNOWLEDGE]." },
  tox: { human: "MAOI class toxicity [UNVERIFIED-KNOWLEDGE].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["Hypertensive crisis with tyramine (MAOI class) [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["Not applicable — discontinued [NEP]."],
  local: notBT(),
  calc: [],
  sources: [PC("Pargyline", 4688, "DrugBank"), NEML_SRC],
  dose: { tagline: "Discontinued MAO-inhibitor antihypertensive — now only a research tool.",
    adult: [{ ind: "—", text: "Discontinued." }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("oxypertine", {
  inn: "Oxypertine", atc: "N05AE01", cls: "Indole antipsychotic (amine-depleting)",
  linked: ["haloperidol", "sulpiride"],
  forms: [NOLAB, "Used in Japan [Lit]."],
  moa: "Depletes noradrenaline, dopamine and serotonin in rat brain; dopaminergic profile may explain an activating effect in apathetic patients [Lit].",
  pk: ["Not established in sources read [NEP]."],
  ind: { adult: ["Schizophrenia; also studied in delirium and tardive dyskinesia [Lit]."], paed: ["Not established [NEP]."] },
  adult: [["Delirium (study)", "20–60 mg once at bedtime [Lit]."], ["Tardive dyskinesia (RCT)", "Superior to placebo after 8 weeks in 33 patients; dose not stated in abstract [Lit]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "—", calcNote: "No calculator." },
  adj: {},
  tox: { human: "Not established in sources read [NEP].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Not established in sources read [NEP]."],
  ae: { common: ["Not established in sources read [NEP]."], serious: ["May cause tardive dyskinesia (rat data, like haloperidol) [Lit]"] },
  monitor: ["Movement disorders [Lit]."],
  local: notBT("Haloperidol, risperidone or olanzapine per Bhutan STG [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [PC("Oxypertine", 4640, "WHO ATC"), LIT("Soni SD, Freeman HL, Hussein EM. Oxypertine in tardive dyskinesia: an 8-week controlled study. Br J Psychiatry 1984 (PMID 6140973)", "6140973"), LIT("Nakamura J, et al. Mianserin in delirium compared with oxypertine and haloperidol. Nihon Shinkei Seishin Yakurigaku Zasshi 1994 (PMID 7975931)", "7975931"), LIT("Motohashi N, et al. Effects of sulpiride and oxypertine on the dopaminergic system in rat striatum. Neuropsychobiology 1992 (PMID 1351265)", "1351265"), NEML_SRC],
  dose: { tagline: "Amine-depleting indole antipsychotic (Japan) — 20–60 mg at bedtime in delirium studies.",
    adult: [{ ind: "Delirium (study)", text: "20–60 mg at night." }],
    child: [{ ind: "—", text: "Not established." }] }
});

})();
