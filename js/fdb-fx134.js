/* Clinical Disease Guide — Drug monograph database, batch FX-134 (13 Dec 2026): lipid, endocrine, cardiac and diabetes —
   ezetimibe + simvastatin (VYTORIN), bempedoic acid + ezetimibe (NEXLIZET), crinecerfont (CRENESSITY), aficamten (MYQORZO),
   sitagliptin + metformin (JANUMET).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-134 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const NOATC = ""; // no ATC code yet in NLM RxClass (checked 13 Dec 2026)

FDB_M("ezetimibe-simvastatin", {
  inn: "Ezetimibe + simvastatin (VYTORIN)", atc: "C10BA", cls: "Cholesterol-absorption inhibitor + HMG-CoA reductase inhibitor (statin)", risk: "Moderate",
  linked: ["ezetimibe", "simvastatin", "bempedoic-acid-ezetimibe", "atorvastatin"],
  forms: ["Tablets ezetimibe/simvastatin 10/10, 10/20, 10/40 and 10/80 mg [FDA]."],
  moa: "Complementary actions: ezetimibe inhibits intestinal cholesterol absorption; simvastatin inhibits HMG-CoA reductase (liver synthesis) [FDA].",
  pk: ["Once daily in the evening, with or without food; avoid grapefruit juice [FDA]."],
  ind: { adult: ["Primary hyperlipidaemia (LDL-C lowering) with diet [FDA].", "Homozygous familial hypercholesterolaemia with other therapies [FDA]."], paed: ["Heterozygous familial hypercholesterolaemia from 10 years [FDA]."] },
  adult: [["Usual", "10/10 to 10/40 mg once daily in the evening [FDA]."], ["10/80 mg", "Only for patients already on 10/80 mg for ≥ 12 months without muscle toxicity; otherwise use another LDL-lowering treatment [FDA]."]],
  paed: { tiers: ["≥ 10 years (HeFH): 10/10 to 10/40 mg once daily [FDA].", "< 10 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Adult range from 10 years for HeFH.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Moderate–severe impairment: doses above 10/20 mg only with caution and close monitoring [FDA].", hepatic: "Contraindicated in acute liver failure or decompensated cirrhosis [FDA].", other: "Many interactions raise myopathy risk — see label dose limits; Chinese patients may be at higher risk [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Strong CYP3A4 inhibitors (some azoles, macrolides, antivirals, nefazodone) [FDA].", "Cyclosporine or danazol [FDA].", "Acute liver failure or decompensated cirrhosis [FDA].", "Hypersensitivity to simvastatin, ezetimibe or excipients (anaphylaxis, angioedema, SJS reported) [FDA]."],
  ae: { common: ["Raised ALT was the commonest reason for stopping more than placebo [FDA]."], serious: ["Myopathy and rhabdomyolysis — risk with age ≥ 65, hypothyroidism, renal impairment, interacting drugs, higher dose [FDA]", "Immune-mediated necrotising myopathy [FDA]", "Liver enzyme rise [FDA]"] },
  monitor: ["Lipids 4–12 weeks after starting [UNVERIFIED-KNOWLEDGE].", "CK if muscle symptoms; stop if markedly raised [FDA]."],
  local: notBT("Atorvastatin is the listed statin [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("VYTORIN (ezetimibe and simvastatin) tablets — Organon", "89b860d2-de83-468e-b7e8-76aeec2edca2", "2026-01-21"), NEML_SRC],
  dose: { tagline: "Ezetimibe plus simvastatin in one evening tablet — usual 10/10–10/40 mg; 10/80 mg only for long-term existing users.",
    adult: [{ ind: "Hyperlipidaemia", text: "10/10 to 10/40 mg once daily in the evening." }],
    child: [{ ind: "HeFH ≥ 10 y", text: "10/10 to 10/40 mg once daily." }] }
});

FDB_M("bempedoic-acid-ezetimibe", {
  inn: "Bempedoic acid + ezetimibe (NEXLIZET)", atc: "C10BA", cls: "ATP-citrate lyase inhibitor + cholesterol-absorption inhibitor", risk: "Low",
  linked: ["bempedoic-acid", "ezetimibe", "ezetimibe-simvastatin", "atorvastatin"],
  forms: ["Tablet bempedoic acid 180 mg / ezetimibe 10 mg [FDA]."],
  moa: "Bempedoic acid inhibits ATP-citrate lyase, reducing liver cholesterol synthesis; ezetimibe reduces intestinal absorption [FDA].",
  pk: ["Once daily, swallow whole; take 2 h before or 4 h after bile acid sequestrants [FDA]."],
  ind: { adult: ["LDL-C lowering in adults with hypercholesterolaemia including HeFH [FDA].", "Bempedoic acid component: reduces cardiovascular events in high-risk adults unable to take recommended statin therapy [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypercholesterolaemia", "1 tablet (180/10 mg) once daily, with or without food [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablet — no calculator." },
  adj: { other: "Avoid simvastatin > 20 mg and pravastatin > 40 mg (raised statin levels) [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Prior hypersensitivity to ezetimibe, bempedoic acid or excipients (anaphylaxis, angioedema, rash, urticaria reported) [FDA]."],
  ae: { common: ["≥ 2% above placebo: URTI, muscle spasms, hyperuricaemia, back pain, abdominal pain, bronchitis, limb pain, anaemia, raised liver enzymes, diarrhoea [FDA]."], serious: ["Hyperuricaemia and gout [FDA]", "Tendon rupture — avoid with prior tendon disorders [FDA]"] },
  monitor: ["Uric acid periodically [FDA].", "Lipids after starting [UNVERIFIED-KNOWLEDGE]."],
  local: notBT(),
  calc: [],
  sources: [FDA("NEXLIZET (bempedoic acid and ezetimibe) tablets — Esperion", "3fa2108c-0300-47b8-9d34-f762af7c93c6", "2026-06-25"), NEML_SRC],
  dose: { tagline: "Non-statin oral LDL-lowering combination — 1 tablet daily; watch uric acid and tendons.",
    adult: [{ ind: "Hypercholesterolaemia", text: "1 tablet (180/10 mg) once daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("crinecerfont", {
  inn: "Crinecerfont (CRENESSITY)", atc: NOATC, cls: "Corticotropin-releasing factor type 1 (CRF1) receptor antagonist", risk: "Moderate",
  linked: ["hydrocortisone", "prednisolone", "dexamethasone"],
  forms: ["Capsules 25, 50 and 100 mg [FDA].", "Oral solution [FDA]."],
  moa: "Selective CRF1 receptor antagonist in the pituitary — inhibits ACTH secretion and so ACTH-driven adrenal androgen production [FDA].",
  pk: ["Twice daily with morning and evening meals [FDA]."],
  ind: { adult: ["Add-on to glucocorticoid replacement to control androgens in classic congenital adrenal hyperplasia [FDA]."], paed: ["Same, from 4 years [FDA]."] },
  adult: [["Classic CAH", "100 mg twice daily with meals; keep glucocorticoid replacement [FDA]."], ["Strong CYP3A4 inducer", "200 mg twice daily [FDA]."], ["Moderate CYP3A4 inducer", "Double the evening dose [FDA]."]],
  paed: { tiers: ["10 to < 20 kg: 25 mg twice daily with a meal [FDA].", "20 to < 55 kg: 50 mg twice daily [FDA].", "≥ 55 kg: 100 mg twice daily [FDA].", "< 4 years: not established [FDA]."], transition: "Adult dose at ≥ 55 kg.", calcNote: "Weight-band fixed doses — use the tiers above." },
  adj: { other: "Strong CYP3A4 inducers: double morning and evening doses; moderate inducers: double the evening dose [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to crinecerfont or excipients (throat tightness, angioedema, generalised rash) [FDA]."],
  ae: { common: ["Adults (≥ 4%, above placebo): fatigue, headache, dizziness, arthralgia, back pain, decreased appetite, myalgia [FDA]."], serious: ["Hypersensitivity [FDA]", "Acute adrenal insufficiency or crisis if glucocorticoids are reduced too far [FDA]"] },
  monitor: ["Androgen markers (e.g. androstenedione, 17-OHP) [UNVERIFIED-KNOWLEDGE].", "Never cut glucocorticoid below replacement dose; stress dosing still needed [FDA]."],
  local: notBT(),
  calc: [],
  sources: [FDA("CRENESSITY (crinecerfont) capsules and oral solution — Neurocrine Biosciences", "fd3a6fbd-9137-428a-ba46-df6606f07d28", "2024-12-24"), NEML_SRC],
  dose: { tagline: "Add-on for classic CAH that lowers ACTH-driven androgens — 100 mg twice daily (adults); keep full steroid replacement.",
    adult: [{ ind: "Classic CAH", text: "100 mg twice daily with meals." }],
    child: [{ ind: "≥ 4 years", text: "By weight: 25 mg (10–<20 kg), 50 mg (20–<55 kg), 100 mg (≥ 55 kg) twice daily." }] }
});

FDB_M("aficamten", {
  inn: "Aficamten (MYQORZO)", atc: NOATC, cls: "Cardiac myosin inhibitor", risk: "High",
  linked: ["mavacamten", "metoprolol", "verapamil"],
  forms: ["Tablets 5, 10, 15 and 20 mg [FDA]."],
  moa: "Reduces cardiac contractility by inhibiting cardiac myosin, lowering the left ventricular outflow tract gradient [FDA].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Symptomatic obstructive hypertrophic cardiomyopathy — to improve functional capacity and symptoms [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Start", "5 mg once daily; not if LVEF < 55% [FDA]."], ["Titration", "Increase by 5 mg every 2–8 weeks guided by echo (Valsalva LVOT gradient, LVEF ≥ 50%) to a maximum of 20 mg once daily [FDA]."], ["LVEF 40–49%", "Reduce dose [FDA]."], ["LVEF < 40% or heart failure", "Interrupt [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Echo-guided titration — no calculator." },
  adj: { renal: "No change in mild–moderate impairment (eGFR ≥ 30) [FDA].", hepatic: "No change in Child-Pugh A–B [FDA].", other: "Strong CYP2C9 inhibitors, multi-pathway inhibitors and moderate–strong CYP3A inducers change exposure — dose change and extra echo needed [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Supportive care; may cause systolic dysfunction [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Rifampicin [FDA]."],
  ae: { common: ["Hypertension (8% vs 2%) was the only reaction > 5% above placebo [FDA]."], serious: ["Reduced LVEF and heart failure [FDA]", "Interaction-related heart failure or loss of effect [FDA]"] },
  monitor: ["Echocardiogram (LVEF, LVOT gradient) before and during treatment [FDA].", "Consider dose reduction or pause during serious intercurrent illness [FDA]."],
  local: notBT("Beta-blockers or verapamil remain first-line for obstructive HCM [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("MYQORZO (aficamten) tablets — Cytokinetics", "fd778507-1274-4d1a-a659-5431d55c543a", "2026-11-17"), NEML_SRC],
  dose: { tagline: "Cardiac myosin inhibitor for obstructive HCM — start 5 mg daily, echo-guided titration to max 20 mg; REMS programme.",
    boxedTitle: "Risk of heart failure", boxed: "Reduces LVEF and can cause heart failure from systolic dysfunction. Echocardiograms are required before and during treatment; do not start if LVEF < 55%; reduce dose if LVEF < 50% and ≥ 40%; interrupt if LVEF < 40% or heart-failure symptoms. Available only through the MYQORZO REMS programme (translated from label).",
    adult: [{ ind: "Obstructive HCM", text: "5 mg once daily, titrate by 5 mg every 2–8 weeks; max 20 mg." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("sitagliptin-metformin", {
  inn: "Sitagliptin + metformin (JANUMET)", atc: "A10BD", cls: "DPP-4 inhibitor + biguanide", risk: "Moderate",
  linked: ["sitagliptin", "metformin", "empagliflozin-metformin", "glimepiride"],
  forms: ["Tablets sitagliptin/metformin 50/500 and 50/1000 mg [FDA]."],
  moa: "Sitagliptin raises incretin levels (more insulin, less glucagon after meals); metformin cuts liver glucose output and improves insulin sensitivity [UNVERIFIED-KNOWLEDGE].",
  pk: ["Twice daily with meals [FDA]."],
  ind: { adult: ["Type 2 diabetes in adults, with diet and exercise; not for type 1 [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Not on metformin", "50/500 mg twice daily, increase gradually [FDA]."], ["Already on metformin", "Sitagliptin 50 mg twice daily with the current metformin dose [FDA]."], ["Maximum", "Sitagliptin 100 mg + metformin 2000 mg a day [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Check eGFR before starting; not recommended at eGFR 30–< 45; contraindicated < 30 [FDA].", other: "Stop at or before iodinated contrast in at-risk patients [FDA]; carbonic anhydrase inhibitors (e.g. topiramate) raise lactic acidosis risk [FDA]." },
  tox: { human: "Metformin overdose can cause lactic acidosis [UNVERIFIED-KNOWLEDGE].", animal: NOLD, manage: "Haemodialysis removes metformin and corrects acidosis [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 mL/min/1.73 m² [FDA].", "Acute or chronic metabolic acidosis including DKA [FDA].", "Serious hypersensitivity to sitagliptin or metformin (anaphylaxis, angioedema) [FDA]."],
  ae: { common: ["≥ 5% above placebo: diarrhoea, URTI, headache [FDA]."], serious: ["Lactic acidosis [FDA]", "Pancreatitis, including fatal haemorrhagic/necrotising [FDA]", "Heart failure (seen with other DPP-4 inhibitors) [FDA]", "Hypoglycaemia with insulin or sulfonylurea [FDA]", "Vitamin B12 deficiency [FDA]"] },
  monitor: ["eGFR before starting and at least yearly [UNVERIFIED-KNOWLEDGE].", "HbA1c; B12 periodically [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Metformin is listed; sitagliptin is not [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("JANUMET (sitagliptin and metformin HCl) tablets — Merck Sharp & Dohme", "d19c7ed0-ad5c-426e-b2df-722508f97d67", "2026-08-11"), NEML_SRC],
  dose: { tagline: "DPP-4 inhibitor plus metformin twice daily with meals — max 100/2000 mg a day; avoid at eGFR < 45.",
    boxedTitle: "Lactic acidosis", boxed: "Post-marketing metformin-associated lactic acidosis has caused death, hypothermia, hypotension and resistant bradyarrhythmias. Risk factors include renal impairment, carbonic anhydrase inhibitors such as topiramate, age ≥ 65, contrast imaging, surgery, hypoxic states, excess alcohol, hepatic impairment and mitochondrial disease. If suspected, stop and start supportive care promptly, including haemodialysis (translated from label).",
    adult: [{ ind: "Type 2 diabetes", text: "50/500 mg twice daily, titrate; max 50/1000 mg twice daily." }],
    child: [{ ind: "Children", text: "Not established." }] }
});
})();
