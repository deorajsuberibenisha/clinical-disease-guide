/* Clinical Disease Guide — Drug monograph database, batch FX-135 (13 Dec 2026): cardiometabolic combinations and normal immunoglobulin —
   empagliflozin + metformin (SYNJARDY), losartan + hydrochlorothiazide, amlodipine + valsartan (EXFORGE),
   human normal immunoglobulin IV 10% (PRIVIGEN), human normal immunoglobulin SC 20% (HIZENTRA).
   Sources: current FDA package inserts (DailyMed set IDs); research copies in _work/research/labels/; Bhutan NEML 2025. ATC groups via NLM RxClass.
   Uses FDB_M (load after js/fdb-a2.js). */
(function () { // FX-135 scope
const NEML_SRC = ["BT-NEML", "National Essential Medicines List 2025 — Ministry of Health, Bhutan", ""];
const notBT = (alt) => ({ neml: "Not on the Bhutan NEML 2025 [BT-NEML]." + (alt ? " " + alt : ""), strengths: "Not available through the Bhutan formulary.", stg: "Not in Bhutan STG 2024 [BT-STG]." });
const DM = id => "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + id;
const FDA = (t, setid, eff) => ["FDA", t + " — label effective " + eff + " (DailyMed)", DM(setid)];
const NOLD = "Animal LD50: Not established in primary source. [NEP]";
const FETBOX = "When pregnancy is detected, stop as soon as possible. Drugs acting directly on the renin-angiotensin system can cause injury and death to the developing fetus (translated from label).";
const IGTHROMB = "Thrombosis may occur with immune globulin products. Risk factors include advanced age, prolonged immobilisation, hypercoagulable states, previous venous or arterial thrombosis, oestrogens, indwelling central catheters, hyperviscosity and cardiovascular risk factors; it can occur without known risk factors. For patients at risk, give the minimum dose and infusion rate practicable, ensure adequate hydration, and monitor for thrombosis and hyperviscosity (translated from label).";
const IG_SER = ["Thrombosis [FDA]", "Severe hypersensitivity/anaphylaxis, especially IgA-deficient patients with anti-IgA antibodies [FDA]", "Aseptic meningitis syndrome [FDA]", "Haemolysis [FDA]", "Transfusion-related acute lung injury (TRALI) [FDA]", "May carry infectious agents (made from human plasma) [FDA]"];

FDB_M("empagliflozin-metformin", {
  inn: "Empagliflozin + metformin (SYNJARDY / SYNJARDY XR)", atc: "A10BD", cls: "SGLT2 inhibitor + biguanide", risk: "Moderate",
  linked: ["empagliflozin", "metformin", "sitagliptin-metformin", "dapagliflozin"],
  forms: ["SYNJARDY tablets 5/500, 5/1000, 12.5/500, 12.5/1000 mg [FDA].", "SYNJARDY XR extended-release tablets [FDA]."],
  moa: "Empagliflozin inhibits renal SGLT2, reducing glucose reabsorption and increasing urinary glucose excretion; metformin is a biguanide [FDA].",
  pk: ["SYNJARDY twice daily with meals; SYNJARDY XR once daily with the morning meal [FDA]."],
  ind: { adult: ["Type 2 diabetes in adults (SYNJARDY and XR) [FDA]."], paed: ["SYNJARDY (immediate-release) for type 2 diabetes from 10 years [FDA]."] },
  adult: [["Switching from metformin", "Same total metformin dose + empagliflozin 10 mg/day [FDA]."], ["Switching from empagliflozin", "Same empagliflozin dose + metformin 1,000 mg/day [FDA]."], ["Maximum", "Empagliflozin 25 mg + metformin 2,000 mg a day; escalate gradually [FDA]."]],
  paed: { tiers: ["≥ 10 years: individualise from current regimen; max empagliflozin 25 mg + metformin 2,000 mg/day, twice daily with meals [FDA].", "< 10 years: not established [UNVERIFIED-KNOWLEDGE]."], transition: "Same maximums as adults.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Check eGFR first; do not start if eGFR < 45; contraindicated < 30 [FDA].", other: "Correct volume depletion before starting, especially elderly, renal impairment or loop diuretics [FDA]." },
  tox: { human: "Overdose: contact poison centre or toxicologist [FDA].", animal: NOLD, manage: "Supportive care; haemodialysis removes metformin [UNVERIFIED-KNOWLEDGE]." },
  contra: ["eGFR < 30 mL/min/1.73 m² [FDA].", "Acute or chronic metabolic acidosis including DKA [FDA].", "Hypersensitivity to empagliflozin, metformin or excipients (angioedema reported) [FDA]."],
  ae: { common: ["Empagliflozin (≥ 5%): urinary tract infection, female genital fungal infection [FDA].", "Metformin (> 5%): diarrhoea, nausea/vomiting, flatulence, abdominal discomfort, indigestion, asthenia, headache [FDA]."], serious: ["Lactic acidosis [FDA]", "Ketoacidosis, even with normal glucose [FDA]", "Volume depletion [FDA]", "Urosepsis, pyelonephritis, Fournier's gangrene [FDA]", "Hypoglycaemia with insulin or sulfonylurea [UNVERIFIED-KNOWLEDGE]"] },
  monitor: ["eGFR before and during [FDA].", "Ketones in at-risk patients; check for ketoacidosis whatever the glucose [FDA].", "Genital/perineal pain, swelling or fever [FDA]."],
  local: notBT("Metformin is listed; empagliflozin is not [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("SYNJARDY / SYNJARDY XR (empagliflozin and metformin HCl) tablets — Boehringer Ingelheim", "0fdd0255-0055-65f3-b2c0-db8fbb87beae", "2026-08-25"), NEML_SRC],
  dose: { tagline: "SGLT2 inhibitor plus metformin — from 10 years for the twice-daily tablet; max 25/2000 mg a day; don't start at eGFR < 45.",
    boxedTitle: "Lactic acidosis", boxed: "Post-marketing metformin-associated lactic acidosis has caused death, hypothermia, hypotension and resistant bradyarrhythmias. If suspected, stop the drug, start supportive care in hospital and give prompt haemodialysis (translated from label).",
    adult: [{ ind: "Type 2 diabetes", text: "Empagliflozin 10 mg/day + current metformin; max 25/2000 mg/day." }],
    child: [{ ind: "Type 2 diabetes ≥ 10 y", text: "Individualise; max 25 mg + 2000 mg/day." }] }
});

FDB_M("losartan-hydrochlorothiazide", {
  inn: "Losartan + hydrochlorothiazide", atc: "C09DA", cls: "Angiotensin II receptor blocker + thiazide diuretic", risk: "Moderate",
  linked: ["losartan", "hydrochlorothiazide", "amlodipine-valsartan", "amlodipine"],
  forms: ["Tablets 50/12.5, 100/12.5 and 100/25 mg [FDA]."],
  moa: "Losartan blocks AT1 receptors; hydrochlorothiazide increases sodium and water excretion — additive BP lowering [UNVERIFIED-KNOWLEDGE].",
  pk: ["Once daily [FDA]."],
  ind: { adult: ["Hypertension [FDA].", "Stroke risk reduction in hypertension with left ventricular hypertrophy (evidence this does not apply to Black patients) [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Hypertension", "Start 50/12.5 mg once daily; after 3 weeks increase as needed to a maximum of 100/25 mg [FDA]."], ["Hypertension with LVH", "Start 50/12.5 mg if not controlled on monotherapy; max 100/25 mg [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Monitor renal function and potassium in susceptible patients [FDA].", preg: "Stop as soon as pregnancy is detected — fetal toxicity [FDA].", other: "Potassium-raising drugs: hyperkalaemia; lithium toxicity; NSAIDs raise renal risk and blunt effect [FDA]." },
  tox: { human: "Likely hypotension and tachycardia; bradycardia possible [FDA].", animal: "Losartan: significant lethality in mice at 1000 mg/kg and rats at 2000 mg/kg orally [FDA].", manage: "Supportive treatment for hypotension; correct electrolytes [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "Anuria [FDA].", "With aliskiren in diabetes [FDA]."],
  ae: { common: ["≥ 2% above placebo: dizziness, URTI, cough, back pain [FDA]."], serious: ["Fetal toxicity [FDA]", "Hypotension with volume/salt depletion [FDA]", "Renal impairment, hyperkalaemia [FDA]", "Fluid and electrolyte imbalance [FDA]", "Acute angle-closure glaucoma [FDA]", "Lupus flare [FDA]"] },
  monitor: ["Potassium, sodium and creatinine [FDA].", "Blood pressure [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Losartan and hydrochlorothiazide are listed separately [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("Losartan potassium and hydrochlorothiazide tablets USP (generic)", "7f71ce32-50c5-4eb6-ae4d-fc974307d4f5", "2026-12-08"), NEML_SRC],
  dose: { tagline: "ARB + thiazide once daily — start 50/12.5 mg, max 100/25 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: FETBOX,
    adult: [{ ind: "Hypertension", text: "50/12.5 mg once daily; max 100/25 mg." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("amlodipine-valsartan", {
  inn: "Amlodipine + valsartan (EXFORGE)", atc: "C09DB", cls: "Dihydropyridine calcium-channel blocker + angiotensin II receptor blocker", risk: "Moderate",
  linked: ["amlodipine", "valsartan", "losartan-hydrochlorothiazide", "sacubitril-valsartan"],
  forms: ["Tablets 5/160, 10/160, 5/320 and 10/320 mg [FDA]."],
  moa: "Amlodipine dilates arteries by blocking calcium channels; valsartan blocks AT1 receptors [FDA].",
  pk: ["Once daily; most effect within 2 weeks [FDA]."],
  ind: { adult: ["Hypertension — not controlled on monotherapy, or as initial therapy when several drugs are likely needed [FDA]."], paed: ["Not established [FDA]."] },
  adult: [["Initial therapy", "5/160 mg once daily, titrate to a maximum of 10/320 mg [FDA]."], ["Add-on or switch", "Use for uncontrolled monotherapy, or to lower the dose of a poorly tolerated component; may replace titrated components [FDA]."]],
  paed: { tiers: ["Not established [FDA]."], transition: "Adults only.", calcNote: "Fixed tablets — no calculator." },
  adj: { renal: "Monitor renal function and potassium in susceptible patients [FDA].", preg: "Stop as soon as pregnancy is detected — fetal toxicity [FDA]." },
  tox: { human: "Amlodipine overdose: marked, possibly prolonged hypotension up to fatal shock [FDA].", animal: "Amlodipine: deaths at 40 mg/kg (mice) and 100 mg/kg (rats) single oral dose [FDA].", manage: "Cardiovascular support, elevate limbs, fluids; vasopressors if needed [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Hypersensitivity to any component [FDA].", "With aliskiren in diabetes [FDA]."],
  ae: { common: ["≥ 2% above placebo: peripheral oedema, nasopharyngitis, URTI, dizziness [FDA]."], serious: ["Fetal toxicity [FDA]", "Hypotension with volume depletion [FDA]", "Worsening angina or MI on starting/increasing [FDA]", "Renal impairment, hyperkalaemia [FDA]"] },
  monitor: ["Potassium and creatinine [FDA].", "Blood pressure and oedema [UNVERIFIED-KNOWLEDGE]."],
  local: notBT("Amlodipine is listed; ARB choice per NEML [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("EXFORGE (amlodipine and valsartan) tablets — Novartis", "d0caec89-96ec-411d-a933-63eda74a6da7", "2026-02-17"), NEML_SRC],
  dose: { tagline: "CCB + ARB once daily — start 5/160 mg, max 10/320 mg; stop in pregnancy.",
    boxedTitle: "Fetal toxicity", boxed: FETBOX,
    adult: [{ ind: "Hypertension", text: "5/160 mg once daily; max 10/320 mg." }],
    child: [{ ind: "Children", text: "Not established." }] }
});

FDB_M("immunoglobulin-human-normal-iv", {
  inn: "Human normal immunoglobulin, intravenous 10% (IVIG; PRIVIGEN)", atc: "J06BA", cls: "Pooled human IgG — immune replacement and immunomodulation", risk: "High",
  linked: ["immunoglobulin-human-normal-sc", "anti-d-rh-immunoglobulin", "hepatitis-b-immunoglobulin", "prednisolone"],
  forms: ["10% liquid (0.1 g/mL) for IV infusion; L-proline stabilised, sucrose-free [FDA]."],
  moa: "Supplies a broad spectrum of opsonising and neutralising IgG antibodies; mechanism not fully known, may include immunomodulation [FDA].",
  pk: ["Start infusion at 0.5 mg/kg/min (0.005 mL/kg/min) and increase as tolerated [FDA]."],
  ind: { adult: ["Primary humoral immunodeficiency (replacement) [FDA].", "Chronic immune thrombocytopenia, 15 years and older [FDA].", "CIDP in adults (maintenance not studied beyond 6 months) [FDA]."], paed: ["Primary immunodeficiency — studied in children and adolescents [FDA].", "Chronic ITP from 15 years [FDA]."] },
  adult: [["Primary immunodeficiency", "200–800 mg/kg every 3–4 weeks; rate up to 8 mg/kg/min [FDA]."], ["Chronic ITP", "1 g/kg daily for 2 consecutive days; rate up to 4 mg/kg/min [FDA]."], ["CIDP", "Loading 2 g/kg over 2–5 days; maintenance 1 g/kg over 1–2 days every 3 weeks; rate up to 8 mg/kg/min [FDA]."]],
  paed: { tiers: ["PI: same mg/kg dosing as adults [UNVERIFIED-KNOWLEDGE].", "ITP: from 15 years, 1 g/kg/day × 2 days [FDA].", "Kawasaki disease: 2 g/kg once, within the first 10 days (Harriet Lane)", "Antibody deficiency replacement: 400–500 mg/kg every 4 weeks (loading 400 mg/kg daily for 2 days if IgG very low) (Harriet Lane)"], transition: "mg/kg dosing throughout.", calcNote: "Weight-based (mg/kg); infusion rate titrated — no calculator block yet." },
  adj: { renal: "Renal dysfunction, acute renal failure, osmotic nephrosis and death may occur in predisposed patients (renal insufficiency, diabetes, age > 65, volume depletion, sepsis, paraproteinaemia, nephrotoxic drugs) — use lowest dose and rate [FDA]." },
  tox: { human: "Fluid overload and hyperviscosity, especially elderly or renal impairment [FDA].", animal: NOLD, manage: "Stop infusion; supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anaphylactic or severe systemic reaction to human immune globulin [FDA].", "Hyperprolinaemia (contains L-proline) [FDA].", "IgA deficiency with anti-IgA antibodies and hypersensitivity history [FDA]."],
  ae: { common: ["PI (> 5%): headache, fatigue, nausea, chills, vomiting, back pain, fever, abdominal pain, diarrhoea, cough [FDA].", "ITP: haemolysis findings, headache, fever, anaemia, nausea, vomiting [FDA]."], serious: ["Renal dysfunction and failure [FDA]", "Hyperproteinaemia, hyperviscosity, hyponatraemia [FDA]"].concat(IG_SER) },
  monitor: ["Renal function and urine output in at-risk patients [FDA].", "Haemoglobin for haemolysis — risk with high dose and non-O blood group [FDA].", "Hydrate before infusion [FDA]."],
  local: notBT("Specialist/referral product [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [["Harriet Lane", "The Harriet Lane Handbook, 23rd ed. (Johns Hopkins Hospital; Elsevier 2023) — Chapter 30 Formulary and Chapter 31 Drugs in Kidney Failure; children's doses checked Dec 2026", ""], FDA("PRIVIGEN (immune globulin intravenous [human], 10% liquid) — CSL Behring", "7e5649da-75be-4a42-8eeb-4aeba562c401", "2026-05-04"), NEML_SRC],
  dose: { tagline: "Pooled IgG by IV infusion — 200–800 mg/kg every 3–4 weeks for immunodeficiency; 1 g/kg × 2 days for chronic ITP; hydrate and go slow.",
    boxedTitle: "Thrombosis, renal dysfunction and acute renal failure", boxed: IGTHROMB + " Renal dysfunction, acute renal failure, osmotic nephrosis and death may occur with IVIG in predisposed patients (translated from label).",
    adult: [{ ind: "Primary immunodeficiency", text: "200–800 mg/kg IV every 3–4 weeks." }, { ind: "Chronic ITP", text: "1 g/kg/day × 2 days." }, { ind: "CIDP", text: "2 g/kg load, then 1 g/kg every 3 weeks." }],
    child: [{ ind: "Primary immunodeficiency", text: "mg/kg dosing as for adults (specialist)." }, { ind: "Kawasaki disease", text: "2 g/kg once (Harriet Lane)." }, { ind: "Antibody replacement", text: "400–500 mg/kg every 4 weeks (Harriet Lane)." }] }
});

FDB_M("immunoglobulin-human-normal-sc", {
  inn: "Human normal immunoglobulin, subcutaneous 20% (SCIG; HIZENTRA)", atc: "J06BA", cls: "Pooled human IgG for subcutaneous home infusion", risk: "High",
  linked: ["immunoglobulin-human-normal-iv"],
  forms: ["20% solution (0.2 g/mL) in single-dose vials and prefilled syringes [FDA]."],
  moa: "Supplies a broad spectrum of opsonising and neutralising IgG antibodies; mechanism not fully known, may include immunomodulation [FDA].",
  pk: ["Weekly to every-2-week SC infusions; check IgG trough before switching [FDA]."],
  ind: { adult: ["Primary immunodeficiency [FDA].", "Maintenance therapy for CIDP [FDA]."], paed: ["Primary immunodeficiency from 2 years [FDA]."] },
  adult: [["PI — switching from IVIG (weekly)", "Weekly dose (g) = previous IVIG dose (g) × 1.37 ÷ weeks between IVIG doses; start 1 week after last IVIG [FDA]."], ["PI — every 2 weeks", "Twice the calculated weekly dose [FDA]."], ["CIDP", "0.2 g/kg weekly, increase to 0.4 g/kg weekly if symptoms worsen; if worse on 0.4 g/kg, return to IVIG [FDA]."]],
  paed: { tiers: ["≥ 2 years (PI): same conversion formula [FDA].", "< 2 years: not established (studied 2–16 years) [FDA]."], transition: "Adult formula from 2 years.", calcNote: "Conversion from previous IVIG dose — no calculator block." },
  adj: { renal: "Monitor renal function, BUN and urine output in at-risk patients [FDA]." },
  tox: { human: "Not established in primary source. [NEP]", animal: NOLD, manage: "Supportive care [UNVERIFIED-KNOWLEDGE]." },
  contra: ["Anaphylactic or severe systemic reaction to human immune globulin or inactive ingredients such as polysorbate 80 [FDA].", "Hyperprolinaemia type I or II [FDA].", "IgA deficiency with anti-IgA antibodies and hypersensitivity history [FDA]."],
  ae: { common: ["≥ 5%: infusion-site reactions (swelling, redness, heat, pain, haematoma, itch), headache, diarrhoea, fatigue, back pain, nausea [FDA]."], serious: IG_SER.concat(["Renal dysfunction [FDA]"]) },
  monitor: ["IgG trough levels to guide dose [FDA].", "Renal function in at-risk patients [FDA]."],
  local: notBT("Specialist/referral product [UNVERIFIED-KNOWLEDGE]."),
  calc: [],
  sources: [FDA("HIZENTRA (immune globulin subcutaneous [human], 20% liquid) — CSL Behring", "7b58f5ff-0316-49a3-b585-1f6003ddb953", "2023-04-20"), NEML_SRC],
  dose: { tagline: "Home subcutaneous IgG — weekly dose = previous IVIG dose × 1.37 ÷ interval in weeks; CIDP 0.2–0.4 g/kg weekly.",
    boxedTitle: "Thrombosis", boxed: IGTHROMB,
    adult: [{ ind: "Primary immunodeficiency", text: "Previous IVIG dose × 1.37 ÷ weeks between doses, weekly." }, { ind: "CIDP", text: "0.2–0.4 g/kg SC weekly." }],
    child: [{ ind: "PI ≥ 2 years", text: "Same conversion formula." }] }
});
})();
