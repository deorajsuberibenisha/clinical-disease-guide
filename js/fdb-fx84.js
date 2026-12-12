/* Clinical Disease Guide — Drug monograph database, batch FX-84 (12 Dec 2026): tropatepine, prazepam, etifoxine, moxisylyte, clotiazepam.
   No US or UK labels exist. Sources: German Fachinformation (translated, tag EU-SmPC).
   Research copies in _work/research/intl2/. Same rules as js/fdb-a2.js. Uses FDB_M from js/fdb-a2.js (must load after it). */
(function () { // FX-84 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const LD = "Animal LD50: Not established in primary source. [NEP]";
const pop = (a, b, w1, w2) => ({ min_age_months: a, max_age_months: b, min_weight_kg: w1, max_weight_kg: w2 });
const ADULT = pop(216, null, null, null);
const EU = (t, url, rev) => ["EU-SmPC", t + " — " + rev, url];
const FI = "Fachinfo-Service (Germany)";
const BD = "BDPM (France), RCP updated 30/11/2026", BU = id => "https://base-donnees-publique.medicaments.gouv.fr/medicament/" + id + "/extrait";
const BZ_CAUTION = "Any treatment with benzodiazepines, particularly prolonged use, can cause physical and psychological dependence, which can occur at therapeutic doses; stopping can then cause withdrawal (insomnia, headache, marked anxiety, muscle pain and tension). Keep treatment as short as possible — overall no longer than 8–12 weeks including the taper [EU-SmPC, translated].";

FDB_M("tropatepine", {
  inn: "Tropatepine (hydrochloride)", atc: "N04AA12", cls: "Anticholinergic antiparkinsonian",
  linked: ["trihexyphenidyl", "biperiden", "benzatropine"],
  forms: ["Tablets 10 mg; injection 10 mg/2 mL (Lepticur) [EU-SmPC]."],
  moa: "Central antimuscarinic [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Neuroleptic-induced parkinsonism [EU-SmPC]."], paed: ["Not recommended under 18 (no data) [EU-SmPC]."] },
  adult: [["Usual", "On average 2–3 tablets (20–30 mg) a day, adjusted to duration and severity of symptoms [EU-SmPC]."], ["Stopping", "Avoid abrupt withdrawal [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Preferably avoid at any stage; late use can cause atropinic effects in the newborn (tachycardia, urinary retention, delayed meconium) [EU-SmPC].", other: "Dopaminergic ergots: confusion. Other anticholinergics (tricyclics, sedating antihistamines, phenothiazines, clozapine, disopyramide) add effects [EU-SmPC]." },
  tox: { human: "Anticholinergic poisoning: mydriasis, agitation, confusion, hallucinations, seizures, tachycardia, hyperthermia [EU-SmPC].", animal: LD, manage: "Decontaminate; symptomatic; proposed antidote neostigmine 0.5–2.5 mg IM or slow IV [EU-SmPC]." },
  contra: ["Hypersensitivity; angle-closure glaucoma risk; decompensated heart disease; urinary retention from urethroprostatic disorders [EU-SmPC]."],
  ae: { common: ["Dry mouth, blurred accommodation, raised eye pressure, urinary problems, constipation [EU-SmPC]."], serious: ["Confusion (rare) [EU-SmPC]", "Paralytic ileus with other anticholinergics (very rare) — emergency [EU-SmPC]", "Possible dependence [EU-SmPC]"] },
  monitor: ["Abdominal distension or pain → urgent assessment (ileus) [EU-SmPC].", "Cognition in dementia or Parkinson's [EU-SmPC]."],
  local: notBT("Trihexyphenidyl or biperiden are the usual alternatives [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "tropatepine", indication_id: "adult", label: "Neuroleptic parkinsonism — 10 mg two to three times daily (adult)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole tablet", flags: ["Not in glaucoma or prostatism", "Watch for ileus"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Lepticur 10 mg, comprimé (France) — RCP, translated from French", BU("66631817"), BD), NEML_SRC],
  dose: { tagline: "French anticholinergic for antipsychotic-induced parkinsonism — on average 20–30 mg a day.",
    cautionTitle: "Paralytic ileus",
    caution: "Paralytic ileus, which may present with abdominal distension and pain, requires emergency management. Abrupt interruption of anticholinergic treatment may unbalance control of the parkinsonian syndrome [EU-SmPC, translated].",
    adult: [{ ind: "Neuroleptic parkinsonism", text: "2–3 tablets (20–30 mg) a day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("prazepam", {
  inn: "Prazepam", atc: "N05BA11", cls: "Long-acting benzodiazepine anxiolytic",
  linked: ["diazepam", "clorazepate", "chlordiazepoxide", "flumazenil"],
  forms: ["Tablets 10 mg, scored 40 mg; oral drops 15 mg/mL (Lysanxia) [EU-SmPC]."],
  moa: "GABA-A positive modulator (benzodiazepine) [UNVERIFIED-KNOWLEDGE].",
  pk: ["Long-acting via active metabolite desmethyldiazepam [UNVERIFIED-KNOWLEDGE]."],
  ind: { adult: ["Severe or disabling anxiety; prevention and treatment of delirium tremens and alcohol withdrawal [EU-SmPC]."], paed: ["Not recommended in children; tablets unsuitable under 6 [EU-SmPC]."] },
  adult: [["Usual", "10–30 mg a day in divided doses [EU-SmPC]."], ["Psychiatry", "20–60 mg a day [EU-SmPC]."], ["Elderly, renal or hepatic impairment", "Reduce, e.g. by half [EU-SmPC]."], ["Duration", "As short as possible, ≤ 8–12 weeks including taper; alcohol withdrawal 8–10 days [EU-SmPC]."]],
  paed: { tiers: ["Not recommended [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Halve dose [EU-SmPC].", hepatic: "Halve dose; severe impairment contraindicated (encephalopathy) [EU-SmPC].", preg: "Cleft-lip signal in case–control studies (< 2/1000 vs 1/1000); late use — neonatal sedation, hypotonia, withdrawal [EU-SmPC; neonatal effects UNVERIFIED-KNOWLEDGE].", other: "Alcohol, opioids and other CNS depressants [EU-SmPC]." },
  tox: { human: "CNS depression from drowsiness to coma; life-threatening with other depressants including alcohol [EU-SmPC].", animal: LD, manage: "Supportive; flumazenil can be considered [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity; severe respiratory failure; sleep apnoea; severe hepatic failure; myasthenia [EU-SmPC]."],
  ae: { common: ["Drowsiness, reduced alertness, dizziness, headache, ataxia [EU-SmPC]."], serious: ["Anterograde amnesia [EU-SmPC]", "Dependence and withdrawal [EU-SmPC]", "Paradoxical agitation, aggression [EU-SmPC]"] },
  monitor: ["Review need regularly; taper slowly [EU-SmPC].", "Falls in elderly [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Diazepam is the NEML benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "prazepam", indication_id: "adult", label: "Severe anxiety — 10 mg up to three times daily (adult; psychiatry up to 60 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 40, max_daily: 60, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 10, unit: "mg" }, { form: "tablet", strength: 40, unit: "mg" }], rounding: "Whole tablet", renal_note: "Halve dose in renal or hepatic impairment.", flags: ["≤ 8–12 weeks", "Elderly: half dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Lysanxia 10 mg, comprimé (France) — RCP, translated from French", BU("62949690"), BD), NEML_SRC],
  dose: { tagline: "Long-acting benzodiazepine for severe anxiety and alcohol withdrawal — 10–30 mg/day.",
    cautionTitle: "Dependence", caution: BZ_CAUTION,
    adult: [{ ind: "Anxiety", text: "10–30 mg/day (psychiatry 20–60).", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not recommended." }] }
});

FDB_M("etifoxine", {
  inn: "Etifoxine (hydrochloride)", atc: "N05BX03", cls: "Benzoxazine non-benzodiazepine anxiolytic",
  linked: ["buspirone", "hydroxyzine"],
  forms: ["Capsules 50 mg (Stresam) [EU-SmPC]."],
  moa: "GABA-A modulation and neurosteroid synthesis [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Psychosomatic manifestations of anxiety [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Usual", "3–4 capsules (150–200 mg) a day in 2–3 doses, for a few days to a few weeks [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Severe impairment contraindicated [EU-SmPC].", hepatic: "Severe impairment contraindicated [EU-SmPC].", preg: "Preferably avoid at any stage; breast-feeding not recommended [EU-SmPC]." },
  tox: { human: "Somnolence [EU-SmPC].", animal: LD, manage: "Symptomatic; no specific antidote [EU-SmPC]." },
  contra: ["Hypersensitivity; shock; severe hepatic and/or renal failure; myasthenia; previous severe hepatitis or skin reaction (DRESS, SJS, exfoliative dermatitis) with etifoxine [EU-SmPC]."],
  ae: { common: ["Mild drowsiness at the start [EU-SmPC]."], serious: ["DRESS, Stevens–Johnson syndrome, exfoliative dermatitis (very rare) [EU-SmPC]", "Hepatitis, hepatic cytolysis (very rare, 2–4 weeks in) [EU-SmPC]", "Anaphylaxis, angioedema [EU-SmPC]"] },
  monitor: ["LFTs before and about 1 month after starting in patients with liver risk factors [EU-SmPC].", "Stop permanently at any skin reaction [EU-SmPC]."],
  local: notBT(),
  calc: [
    { drug: "etifoxine", indication_id: "adult", label: "Anxiety — 50 mg three to four times daily (adult; 3–4 capsules/day in 2–3 doses)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 50, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 100, max_daily: 200, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "capsule", strength: 50, unit: "mg" }], rounding: "Whole capsule", flags: ["Stop for any rash — never restart", "LFTs if liver risk"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Stresam, gélule (France) — RCP, translated from French", BU("63136857"), BD), NEML_SRC],
  dose: { tagline: "Non-benzodiazepine anxiolytic common in France — 150–200 mg a day for days to weeks.",
    cautionTitle: "Skin and liver reactions",
    caution: "Serious skin reactions (DRESS, Stevens–Johnson syndrome, generalised exfoliative dermatitis) have been reported very rarely; if a skin reaction occurs, treatment must be stopped immediately and never reintroduced. Serious hepatic cytolysis has been reported, usually 2–4 weeks after starting [EU-SmPC, translated].",
    adult: [{ ind: "Anxiety", text: "3–4 capsules/day in 2–3 doses.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("moxisylyte", {
  inn: "Moxisylyte (thymoxamine) hydrochloride", atc: "C04AX10", cls: "Alpha-1 blocking peripheral vasodilator",
  linked: ["nifedipine", "iloprost"],
  forms: ["Coated tablets 30 mg (Carlytene) [EU-SmPC]."],
  moa: "Alpha-adrenergic antagonist vasodilator [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Adjunct for chronic cognitive and neurosensory deficit in the elderly (not Alzheimer's or dementias); Raynaud's syndrome [EU-SmPC]."], paed: ["Not established [NEP]."] },
  adult: [["Usual", "30 mg morning, midday and evening with meals; max 3 tablets (90 mg) a day [EU-SmPC]."]],
  paed: { tiers: ["Not established [NEP]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { preg: "Not advised in pregnancy or breast-feeding [EU-SmPC].", other: "Enzyme inducers favour hepatotoxicity [EU-SmPC]." },
  tox: { human: "Hypotension, priapism, raised transaminases; hepatitis reported at 6 tablets a day [EU-SmPC].", animal: LD, manage: "Supportive [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity [EU-SmPC]."],
  ae: { common: ["Nausea, diarrhoea [EU-SmPC]."], serious: ["Cytolytic or mixed hepatitis above 200 mg/day; transaminase rise above 90 mg/day [EU-SmPC]"] },
  monitor: ["Do not exceed 90 mg a day [EU-SmPC]."],
  local: notBT("Nifedipine is the usual drug for Raynaud's [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "moxisylyte", indication_id: "adult", label: "Raynaud's — 30 mg three times daily with meals (adult; max 90 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 30, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 30, max_daily: 90, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 30, unit: "mg" }], rounding: "Whole tablet — do not chew", flags: ["Hepatotoxic above 90 mg/day"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Carlytene 30 mg, comprimé enrobé (France) — RCP, translated from French", BU("61438732"), BD), NEML_SRC],
  dose: { tagline: "Alpha-blocking vasodilator for Raynaud's — 30 mg three times daily, never above 90 mg.",
    cautionTitle: "Hepatotoxicity above 90 mg/day",
    caution: "Rare cytolytic or mixed hepatitis has been seen at doses above 200 mg per 24 h and transient transaminase rises above 90 mg per 24 h, favoured by enzyme inducers. It is recommended not to exceed 90 mg per 24 h [EU-SmPC, translated].",
    adult: [{ ind: "Raynaud's", text: "30 mg TDS with meals.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Not established." }] }
});

FDB_M("clotiazepam", {
  inn: "Clotiazepam", atc: "N05BA21", cls: "Thienodiazepine anxiolytic",
  linked: ["diazepam", "oxazepam", "alprazolam", "flumazenil"],
  forms: ["Tablets 5 mg; scored 10 mg (Veratran) [EU-SmPC]."],
  moa: "Benzodiazepine-receptor agonist [UNVERIFIED-KNOWLEDGE].",
  pk: ["Not detailed here [NEP]."],
  ind: { adult: ["Severe or disabling anxiety; prevention and treatment of delirium tremens and alcohol withdrawal [EU-SmPC]."], paed: ["Adults only; contraindicated under 6 [EU-SmPC]."] },
  adult: [["Usual", "10–30 mg per 24 h [EU-SmPC]."], ["Elderly, renal or hepatic impairment", "Reduce, e.g. by half [EU-SmPC]."], ["Duration", "≤ 8–12 weeks including taper; alcohol withdrawal 8–10 days [EU-SmPC]."]],
  paed: { tiers: ["Reserved for adults [EU-SmPC]."], transition: "Adults.", calcNote: "Fixed-dose calculator." },
  adj: { renal: "Halve dose [EU-SmPC].", hepatic: "Halve dose; severe impairment contraindicated [EU-SmPC].", preg: "Cleft-lip signal in case–control studies (< 2/1000 vs 1/1000) [EU-SmPC].", other: "Alcohol and CNS depressants [EU-SmPC]." },
  tox: { human: "Confusion, lethargy; severe — ataxia, hypotonia, hypotension, respiratory distress, rarely coma [EU-SmPC].", animal: LD, manage: "Symptomatic [EU-SmPC]." },
  contra: ["Hypersensitivity to clotiazepam or any thieno/benzodiazepine; myasthenia; severe chronic respiratory failure; acute angle-closure glaucoma; obstructive sleep apnoea; severe hepatic failure; under 6 [EU-SmPC]."],
  ae: { common: ["Headache, drowsiness [EU-SmPC]."], serious: ["Dependence, withdrawal, rebound anxiety [EU-SmPC]", "Anaphylaxis (very rare); leucopenia [EU-SmPC]"] },
  monitor: ["Review need regularly; taper slowly [EU-SmPC]."],
  local: notBT("Diazepam is the NEML benzodiazepine [UNVERIFIED-KNOWLEDGE]."),
  calc: [
    { drug: "clotiazepam", indication_id: "adult", label: "Severe anxiety — 5–10 mg up to three times daily (adult; 10–30 mg/day)", route: "PO", population: ADULT,
      basis: "fixed", dose: { value: 10, unit: "mg", per: "dose" }, interval_h: 8, caps: { max_single: 10, max_daily: 30, unit: "mg" }, weight_basis: "NEP",
      formulations: [{ form: "tablet", strength: 5, unit: "mg" }, { form: "tablet", strength: 10, unit: "mg" }], rounding: "Whole or half tablet", renal_note: "Halve dose in renal or hepatic impairment.", flags: ["≤ 8–12 weeks", "Elderly: half dose"], sources: ["EU-SmPC"] }
  ],
  sources: [EU("Veratran 5 mg, comprimé (France) — RCP, translated from French", BU("65558647"), BD), NEML_SRC],
  dose: { tagline: "Thienodiazepine anxiolytic — 10–30 mg a day, for the shortest time.",
    cautionTitle: "Dependence", caution: BZ_CAUTION.replace("benzodiazepines", "thieno- or benzodiazepines"),
    adult: [{ ind: "Anxiety", text: "10–30 mg/day.", calc: ["adult"] }],
    child: [{ ind: "—", text: "Adults only." }] }
});

})();
(function(){ const B = {};
  Object.entries(B).forEach(([id,b]) => { if (window.FDB && window.FDB[id] && !((window.FDB[id].brands||{}).IN||[]).length) window.FDB[id].brands = b; }); })();
