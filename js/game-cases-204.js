/* Clinical Quest cases, set 204 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   right-sided diverticulitis, achalasia, gastric outlet obstruction, autoimmune hepatitis, primary biliary cholangitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Right-sided diverticulitis ===================== */
  add({
    id: "diverticulitis-right-not-appendix", chapter: "diverticular-disease", chapterTitle: "Diverticular Disease and Diverticulitis",
    title: "Right-sided, but not the appendix", teaser: "A 58-year-old man has two days of constant right lower abdominal pain and a low fever. Everyone says appendix. The scan says diverticulitis — common on the right in Asian patients. Does he even need antibiotics?", specialty: "Surgery", hue: 25, level: 3, diff: 3, band: 3,
    badge: "Not Every Case Needs Antibiotics", diagnosis: "Right-sided uncomplicated diverticulitis",
    patient: "Man, 58", setting: "District hospital surgical OPD, Mongar",
    vitals: { T: "37.9 °C", HR: "88", BP: "132/82", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise right-sided diverticulitis", stages: [3] },
      { t: "Decide on antibiotics", stages: [4] },
      { t: "Spot complications and plan follow-up", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "nsaid-opioid", t: "NSAIDs or opioids in diverticular disease." },
      { id: "miss-complicated", t: "Missing complicated disease." }
    ],
    intro: "<p>A 58-year-old man has <b>2 days of constant right lower abdominal pain</b>, temperature 37.9 °C. He is eating a little and walking comfortably.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain and bowels", a: "<b>Constant pain; slightly loose stools.</b>", k: "key", why: "Constant lower abdominal pain with fever and bowel change suggests diverticulitis.", sec: "presentation" },
        { t: "Urine with air or faeces; vomiting, constipation", a: "None.", k: "ok", why: "These suggest fistula or obstruction (complicated).", sec: "presentation" },
        { t: "Weight loss, anaemia", a: "None.", k: "ok", why: "These suggest colorectal cancer.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Right iliac fossa tenderness; no mass, guarding or rigidity.</b>", k: "key", why: "No mass or rigidity — uncomplicated.", sec: "presentation" },
        { t: "Sepsis signs", a: "None.", k: "ok", why: "Sepsis means complicated disease.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CRP, FBC", tier: 2, tat: 60, a: "CRP 85; WBC 12,000.", k: "ok", why: "Supports inflammation.", sec: "presentation" },
        { t: "Ultrasound / CT", tier: 3, tat: 240, a: "<b>Right-sided uncomplicated diverticulitis; appendix normal.</b>", k: "key", why: "Imaging separates diverticulitis from appendicitis.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Constant lower abdominal pain (left; often right in Asian people), fever, tenderness, bowel change = diverticulitis. Right-sided disease is easily mistaken for appendicitis.",
        options: [
          { t: "Right-sided uncomplicated diverticulitis", ok: true, why: "Scan shows diverticulitis with a normal appendix.", ref: "NICE NG147; diverticular chapter" },
          { t: "Appendicitis — appendicectomy", ok: false, harm: 25, why: "The appendix is normal on imaging." },
          { t: "IBS", ok: false, harm: 20, why: "IBS has no fever or raised CRP." },
          { t: "Ureteric colic", ok: false, harm: 15, why: "No loin pain or haematuria; imaging shows diverticulitis." }
        ] },
      { type: "choose", tag: "Treat", q: "He is systemically well. Antibiotics?", sec: "manage", heal: 15,
        teach: "Systemically well: consider no antibiotics, paracetamol, re-present if worse. Unwell, immunosuppressed or comorbid: oral co-amoxiclav 500/125 mg TDS for 5 days. Avoid NSAIDs and opioids (perforation risk).",
        options: [
          { t: "Paracetamol, no antibiotics for now, clear safety-net advice to return", ok: true, why: "NICE: systemically well patients may not need antibiotics.", ref: "NICE NG147" },
          { t: "Diclofenac for pain", ok: false, harm: 25, pit: "nsaid-opioid", why: "NSAIDs raise perforation risk in diverticular disease." },
          { t: "IV antibiotics and laparotomy", ok: false, harm: 30, why: "Uncomplicated and well — no surgery." },
          { t: "Co-amoxiclav 5,000/1,250 mg TDS", ok: false, harm: 40, why: "Tenfold error: 500/125 mg TDS if antibiotics are needed." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p>Two days later: <b>fever 39 °C, a tender mass</b>, and he looks unwell.</p>", q: "Now?", sec: "manage",
        teach: "Complicated (mass, rigidity, sepsis, fistula, obstruction) → same-day hospital: IV co-amoxiclav 1.2 g TDS; CT within 24 h; abscess > 3 cm → drain.",
        options: [
          { t: "Admit: IV co-amoxiclav 1.2 g TDS, CT within 24 h, drain abscess > 3 cm", ok: true, why: "A mass with sepsis suggests abscess.", ref: "NICE NG147" },
          { t: "Continue at home", ok: false, harm: 35, pit: "miss-complicated", why: "Complicated disease needs hospital." },
          { t: "Morphine and home", ok: false, harm: 30, pit: "nsaid-opioid", why: "Opioids add perforation risk; he needs admission." },
          { t: "Colonoscopy now", ok: false, harm: 25, why: "Colonoscopy is delayed 6–8 weeks." }
        ] },
      { type: "choose", tag: "After", q: "Follow-up and prevention?", sec: "manage",
        teach: "Colonoscopy 6–8 weeks after complicated episode (~10% of CTs cannot exclude cancer). High-fibre diet for life; nuts and seeds are NOT risk factors. No mesalazine or antibiotics to prevent recurrence.",
        options: [
          { t: "Colonoscopy at 6–8 weeks; high-fibre diet; nuts and seeds are fine", ok: true, why: "Excludes cancer and reduces recurrence.", ref: "NICE NG147" },
          { t: "Avoid nuts and seeds forever", ok: false, harm: 10, why: "Nuts and seeds are not risk factors." },
          { t: "Long-term antibiotics to prevent recurrence", ok: false, harm: 20, why: "Not recommended for prevention." },
          { t: "No follow-up", ok: false, harm: 20, why: "Cancer must be excluded after complicated disease." }
        ] }
    ],
    debrief: `<ul><li><b>Right-sided diverticulitis</b> is common in Asian people — image before calling it appendicitis.</li>
      <li><b>Well:</b> paracetamol, maybe no antibiotics. <b>Unwell:</b> co-amoxiclav 500/125 TDS × 5 days.</li>
      <li><b>Avoid NSAIDs/opioids.</b> Complicated → IV, CT, drain > 3 cm.</li>
      <li>Colonoscopy 6–8 weeks; nuts and seeds are fine.</li></ul>`
  });

  /* ===================== 2. Achalasia ===================== */
  add({
    id: "achalasia-rice-at-night", chapter: "achalasia-dysphagia", chapterTitle: "Dysphagia and Achalasia",
    title: "Rice comes back at night", teaser: "A 38-year-old teacher has had food and water sticking for two years. She regurgitates undigested rice at night. PPIs haven't helped. Endoscopy first — then the pressure test.", specialty: "Gastroenterology", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Solids and Liquids", diagnosis: "Achalasia",
    patient: "Woman, 38, teacher", setting: "District hospital medical OPD, Trongsa",
    vitals: { HR: "78", BP: "112/70", T: "36.7 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Localise and characterise dysphagia", stages: [3] },
      { t: "Investigate in the right order", stages: [4] },
      { t: "Treatment and the cancer mimic", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-scope", t: "Skipping endoscopy." },
      { id: "nifedipine", t: "Relying on drugs that don't work." }
    ],
    intro: "<p>A 38-year-old teacher has <b>2 years of food and water 'sticking' low in the chest</b>, regurgitates <b>undigested rice at night</b>, and <b>coughs lying down</b>. PPIs did not help.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Solids or liquids", a: "<b>Both from the start; slowly worse.</b>", k: "key", why: "Solids and liquids from the start, slowly progressive = achalasia pattern.", sec: "presentation" },
        { t: "Weight loss", a: "3 kg over 2 years.", k: "ok", why: "Rapid marked loss suggests cancer.", sec: "populations" },
        { t: "Coughing on swallowing, nasal regurgitation", a: "No.", k: "ok", why: "These suggest oropharyngeal dysphagia.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neuro, skin, hands", a: "<b>Normal; no Raynaud or tight skin.</b>", k: "key", why: "Excludes neurological and systemic sclerosis causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Upper endoscopy with biopsy", tier: 3, tat: 2880, a: "<b>Dilated oesophagus with food residue; no tumour.</b>", k: "key", why: "Endoscopy with biopsies for all new dysphagia.", sec: "glance" },
        { t: "Manometry", tier: 3, tat: 20160, a: "Usually referral abroad.", k: "ok", why: "Manometry confirms achalasia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "presentation",
        teach: "Food sticking behind the sternum = oesophageal. Solids and liquids from the start, slow over months–years, nocturnal regurgitation = achalasia. Solids only, progressive = mechanical (cancer if rapid).",
        options: [
          { t: "Achalasia (confirm with manometry)", ok: true, why: "Solids and liquids, slow, nocturnal regurgitation, dilated oesophagus.", ref: "Dysphagia chapter [2]" },
          { t: "GERD — double the PPI", ok: false, harm: 20, why: "PPIs failed; the pattern is achalasia." },
          { t: "Globus", ok: false, harm: 20, why: "Globus has no impaired swallowing." },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "No fatigable ptosis or speech." }
        ] },
      { type: "choose", tag: "Order", q: "What comes first for new dysphagia?", sec: "glance", heal: 15,
        teach: "Upper endoscopy with biopsies for all new dysphagia; urgent (suspected-cancer pathway). Then manometry for achalasia.",
        options: [
          { t: "Endoscopy with biopsy first, then manometry", ok: true, why: "Cancer must be excluded before labelling achalasia.", ref: "Dysphagia chapter [1][3]" },
          { t: "Manometry only", ok: false, harm: 20, pit: "no-scope", why: "Endoscopy excludes cancer first." },
          { t: "Trial of nifedipine first", ok: false, harm: 20, pit: "nifedipine", why: "Calcium channel blockers are not shown effective." },
          { t: "No tests — she's young", ok: false, harm: 25, pit: "no-scope", why: "All new dysphagia needs endoscopy." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment options?", sec: "manage",
        teach: "Pneumatic balloon dilation, laparoscopic Heller myotomy with fundoplication, or POEM — all first-line (not curative). Botulinum toxin for poor procedure candidates. Nitrates/CCBs not shown effective.",
        options: [
          { t: "Refer for dilation, Heller myotomy or POEM", ok: true, why: "These lower LES pressure effectively.", ref: "Dysphagia chapter [2]" },
          { t: "Nifedipine long term", ok: false, harm: 20, pit: "nifedipine", why: "Not shown effective in achalasia." },
          { t: "Higher-dose PPI", ok: false, harm: 15, why: "PPIs don't treat achalasia." },
          { t: "Soft diet only, forever", ok: false, harm: 15, why: "Procedures relieve obstruction." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>A <b>68-year-old</b> has <b>3 months of rapidly worsening dysphagia</b> to solids and has lost <b>10 kg</b>.</p>", q: "Think?", sec: "ddx",
        teach: "Older, rapid onset, marked weight loss → cancer first (pseudoachalasia) — endoscopy, CT/EUS with biopsy.",
        options: [
          { t: "Cancer first — urgent endoscopy with biopsy, CT", ok: true, why: "Rapid dysphagia with weight loss in older people is cancer until proven otherwise.", ref: "Dysphagia chapter [1][2]" },
          { t: "Achalasia — dilate", ok: false, harm: 30, why: "Must exclude cancer first." },
          { t: "Reflux — PPI and review in 3 months", ok: false, harm: 35, why: "A PPI trial delays the cancer diagnosis." },
          { t: "Botulinum toxin", ok: false, harm: 25, why: "Exclude cancer before any LES treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Solids + liquids from start, slow, nocturnal regurgitation</b> = achalasia.</li>
      <li><b>Endoscopy with biopsy</b> for all new dysphagia; then manometry.</li>
      <li><b>Dilation, Heller or POEM;</b> CCBs/nitrates don't work.</li>
      <li><b>Older + rapid + weight loss</b> = cancer first.</li></ul>`
  });

  /* ===================== 3. Gastric outlet obstruction ===================== */
  add({
    id: "goo-pain-tablets-splash", chapter: "gastric-outlet-obstruction", chapterTitle: "Gastric Outlet Obstruction (and Infant Pyloric Stenosis)",
    title: "Last night's rice", teaser: "A 60-year-old farmer who takes 'pain tablets' for his knees vomits large amounts of rice eaten the night before. His abdomen splashes when shaken. Read the electrolytes — and don't give a prokinetic.", specialty: "Surgery", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Decompress First", diagnosis: "Benign gastric outlet obstruction (NSAID ulcer) with hypochloraemic hypokalaemic alkalosis",
    patient: "Man, 60", setting: "District hospital emergency, Zhemgang",
    vitals: { HR: "108", BP: "102/66", T: "36.6 °C", RR: "14" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise GOO and its metabolic picture", stages: [3] },
      { t: "Resuscitate correctly", stages: [4] },
      { t: "Find and treat the cause", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "prokinetic", t: "Prokinetics for a blocked outlet." },
      { id: "no-k", t: "Fluids without potassium." }
    ],
    intro: "<p>A 60-year-old farmer takes <b>'pain tablets' for knee pain</b>. For 3 weeks he has <b>vomited large amounts of rice eaten the previous evening</b>; he has <b>lost 6 kg</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Vomit content", a: "<b>Undigested food from hours before; no bile.</b>", k: "key", why: "Large non-bilious vomits of old food suggest GOO.", sec: "presentation" },
        { t: "Pain tablets", a: "<b>Diclofenac daily for a year.</b>", k: "key", why: "NSAIDs cause ulcers that scar the pylorus.", sec: "presentation" },
        { t: "Early satiety, fullness", a: "Yes.", k: "ok", why: "Typical GOO features.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Succussion splash", a: "<b>Present more than 6 h after eating.</b>", k: "key", why: "A splash > 6 h after a meal suggests retention.", sec: "presentation" },
        { t: "Epigastric mass", a: "None palpable.", k: "ok", why: "A mass suggests cancer.", sec: "presentation" },
        { t: "Hydration", a: "Dry; tachycardic.", k: "ok", why: "Volume loss from vomiting.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Electrolytes and bicarbonate", tier: 2, tat: 60, a: "<b>Na 131, K 2.8, Cl 86, HCO₃ 36.</b>", k: "key", why: "Vomiting acid gives hypochloraemic hypokalaemic alkalosis.", sec: "patho" },
        { t: "Creatinine, glucose, FBC", tier: 2, tat: 60, a: "Creatinine mildly high.", k: "ok", why: "Pre-renal from volume loss.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis and metabolic state?", sec: "patho",
        teach: "Vomiting stomach contents loses H⁺, Cl⁻ and water → hypochloraemic metabolic alkalosis + volume loss; the kidney saves Na⁺ by losing K⁺ and H⁺ (paradoxical aciduria) → hypokalaemia.",
        options: [
          { t: "GOO with hypochloraemic hypokalaemic metabolic alkalosis", ok: true, why: "Low Cl, low K, high HCO₃ from vomiting acid.", ref: "GOO chapter" },
          { t: "Metabolic acidosis", ok: false, harm: 20, why: "HCO₃ 36 is a metabolic alkalosis, not acidosis." },
          { t: "Gastroenteritis", ok: false, harm: 20, why: "Old food vomiting with a splash is retention." },
          { t: "Small-bowel obstruction", ok: false, harm: 15, why: "SBO has bilious vomiting and colic." }
        ] },
      { type: "choose", tag: "Resus", q: "First 24 hours?", sec: "manage", heal: 15,
        teach: "Nil by mouth; NG tube on free drainage/suction; 0.9% saline with added KCl, monitor urine output and electrolytes; IV omeprazole. No prokinetics.",
        options: [
          { t: "NBM, NG tube, 0.9% saline with KCl, IV omeprazole; no prokinetics", ok: true, why: "Decompresses and corrects chloride, potassium and volume.", ref: "GOO chapter [1]" },
          { t: "Metoclopramide to empty the stomach", ok: false, harm: 30, pit: "prokinetic", why: "No prokinetics against a blocked outlet." },
          { t: "5% dextrose without potassium", ok: false, harm: 30, pit: "no-k", why: "Needs saline for chloride and KCl for potassium." },
          { t: "Sodium bicarbonate", ok: false, harm: 35, why: "He is already alkalotic; bicarbonate worsens it." }
        ] },
      { type: "choose", tag: "Cause", q: "After decompression?", sec: "manage",
        teach: "Endoscopy (or CT) after decompression; biopsy every ulcer or mass. Ulcer oedema settles in 2–5 days; scar → balloon dilation or surgery. Eradicate H. pylori (STG triple therapy), stop NSAIDs and smoking.",
        options: [
          { t: "Endoscopy with biopsy; stop diclofenac; H. pylori eradication; dilation or surgery for scar", ok: true, why: "Treats the cause and excludes cancer.", ref: "GOO chapter [1][4]" },
          { t: "Keep diclofenac for his knees", ok: false, harm: 25, why: "NSAIDs caused the ulcer and must be stopped." },
          { t: "No endoscopy — clearly an ulcer", ok: false, harm: 25, why: "Every ulcer or mass must be biopsied." },
          { t: "Discharge on oral antacids only", ok: false, harm: 20, why: "Scar stenosis may need dilation or surgery." }
        ] },
      { type: "choose", tag: "Baby", scene: "<p>A <b>4-week-old boy</b> has <b>non-bilious projectile vomiting</b>, is hungry after each vomit, and is severely dehydrated.</p>", q: "Plan (3.5 kg)?", sec: "manage",
        teach: "Infant pyloric stenosis: if severely dehydrated, 0.9% saline 20 mL/kg (3.5 kg → 70 mL); NG tube; refer. Correct alkalosis and potassium before surgery.",
        options: [
          { t: "0.9% saline 70 mL (20 mL/kg) bolus, NG tube, refer for pyloromyotomy", ok: true, why: "20 × 3.5 = 70 mL; correct before surgery.", ref: "Bhutan STG; GOO chapter [3]" },
          { t: "700 mL bolus", ok: false, harm: 40, why: "Tenfold error: 20 mL/kg × 3.5 kg = 70 mL." },
          { t: "Change the formula and send home", ok: false, harm: 30, why: "This is surgical obstruction." },
          { t: "Operate before fluids", ok: false, harm: 30, why: "Correct alkalosis and potassium before surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Old food vomiting + splash > 6 h</b> = GOO.</li>
      <li><b>Low Cl, low K, high HCO₃</b> from vomiting acid.</li>
      <li><b>NG, saline + KCl, IV omeprazole;</b> no prokinetics.</li>
      <li><b>Endoscopy + biopsy;</b> stop NSAIDs; H. pylori. Baby: saline 20 mL/kg.</li></ul>`
  });

  /* ===================== 4. Autoimmune hepatitis ===================== */
  add({
    id: "aih-thyroid-ast-raised", chapter: "autoimmune-hepatitis-adult", chapterTitle: "Autoimmune Hepatitis",
    title: "ALT that won't settle", teaser: "A 38-year-old woman with hypothyroidism has had ALT three to five times normal for six months. No alcohol, no herbs, no hepatitis virus. The autoantibodies and IgG tell the story.", specialty: "Hepatology", hue: 55, level: 3, diff: 3, band: 3,
    badge: "Count the Score", diagnosis: "Definite autoimmune hepatitis (type 1)",
    patient: "Woman, 38, 60 kg", setting: "District hospital medical OPD, Mongar",
    vitals: { HR: "76", BP: "118/74", T: "36.7 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Exclude other causes", stages: [3] },
      { t: "Score and diagnose", stages: [4] },
      { t: "Start treatment and plan maintenance", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-viral", t: "Steroids without excluding viral hepatitis." },
      { id: "stop-early", t: "Stopping treatment when ALT normalises." }
    ],
    intro: "<p>A 38-year-old woman with <b>hypothyroidism</b> has had <b>ALT 3–5 × ULN for 6 months</b>, found on routine bloods. She is tired.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Alcohol, herbs, drugs", a: "<b>None.</b>", k: "key", why: "DILI, herbal injury and alcohol are key differentials.", sec: "ddx" },
        { t: "Other autoimmune disease", a: "Hypothyroidism.", k: "ok", why: "Associations support AIH.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Liver signs", a: "<b>No jaundice, ascites or encephalopathy.</b>", k: "key", why: "Decompensation or acute severe AIH would need urgent liver unit care.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HBsAg, anti-HCV, HEV", tier: 2, tat: 1440, a: "<b>All negative.</b>", k: "key", why: "Always exclude viral hepatitis.", sec: "ddx" },
        { t: "ANA/SMA, IgG", tier: 3, tat: 4320, a: "ANA 1:160; IgG 1.4 × ULN.", k: "ok", why: "Autoantibodies and IgG score points.", sec: "glance" },
        { t: "Liver biopsy", tier: 3, tat: 10080, a: "Typical interface hepatitis.", k: "ok", why: "Histology completes the score.", sec: "glance" }
      ] },
      { type: "choose", tag: "Score", q: "Simplified AIH score?", sec: "presentation",
        teach: "Simplified score: ANA 1:160 (2) + IgG > 1.1 × ULN (2) + typical histology (2) + viral hepatitis absent (2) = 8. ≥ 6 probable, ≥ 7 definite.",
        options: [
          { t: "Score 8 — definite AIH", ok: true, why: "2 + 2 + 2 + 2 = 8, above 7.", ref: "AIH chapter [1]" },
          { t: "Score 4 — unlikely", ok: false, harm: 25, why: "Each of four items scores 2 here." },
          { t: "Probable only (6)", ok: false, harm: 10, why: "The total is 8, which is definite." },
          { t: "Fatty liver", ok: false, harm: 20, why: "High IgG, ANA and typical biopsy point to AIH." }
        ] },
      { type: "choose", tag: "Treat", q: "Induction (60 kg)?", sec: "manage", heal: 15,
        teach: "Prednisolone e.g. 30 mg daily tapering to 20 mg over 4 weeks (AASLD) with azathioprine 1–2 mg/kg (60–120 mg for 60 kg) once bilirubin falling and TPMT known; mycophenolate 2 g/day if azathioprine unavailable (azathioprine not on NEML).",
        options: [
          { t: "Prednisolone 30 mg daily tapering + steroid-sparing drug (azathioprine 60–120 mg or mycophenolate 2 g/day)", ok: true, why: "1–2 mg/kg × 60 kg = 60–120 mg.", ref: "AASLD; EASL; AIH chapter" },
          { t: "Prednisolone 300 mg daily", ok: false, harm: 40, why: "Tenfold error: 30 mg daily." },
          { t: "No treatment — ALT is only 3–5 ×", ok: false, harm: 25, why: "Untreated AIH progresses to cirrhosis." },
          { t: "Steroids before viral tests", ok: false, harm: 25, pit: "no-viral", why: "Viral hepatitis must be excluded first." }
        ] },
      { type: "choose", tag: "Maintain", q: "ALT normal at 8 weeks. Stop?", sec: "manage",
        teach: "Aim for normal ALT/AST and IgG; maintain on the lowest effective dose for years; most relapse after withdrawal (50–90%). Bone protection; vaccinate against hepatitis A and B.",
        options: [
          { t: "Continue lowest effective dose for years; bone protection; hepatitis A/B vaccines", ok: true, why: "Most patients (50–90%) relapse if treatment is stopped.", ref: "AIH chapter [1]" },
          { t: "Stop all treatment now", ok: false, harm: 30, pit: "stop-early", why: "50–90% relapse after withdrawal." },
          { t: "Stop and recheck in a year", ok: false, harm: 25, pit: "stop-early", why: "Relapse is likely and silent." },
          { t: "Increase steroids", ok: false, harm: 15, why: "She is in remission; use lowest effective dose." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>Another woman with AIH presents <b>jaundiced and confused</b> (encephalopathy).</p>", q: "Plan?", sec: "manage",
        teach: "Acute severe AIH or ACLF with encephalopathy → urgent liver unit and transplant assessment. Decompensated AIH still benefits from steroids (mortality 56% → 14% in an old trial).",
        options: [
          { t: "Urgent transfer to a liver unit for steroids and transplant assessment", ok: true, why: "Encephalopathy marks acute severe disease needing a liver unit.", ref: "AIH chapter [1]" },
          { t: "Manage at home with oral prednisolone", ok: false, harm: 35, why: "Encephalopathy needs urgent liver unit care." },
          { t: "Withhold steroids because she is decompensated", ok: false, harm: 25, why: "Decompensated AIH still benefits from steroids." },
          { t: "Review in clinic next month", ok: false, harm: 35, why: "Acute severe AIH can progress to liver failure." }
        ] }
    ],
    debrief: `<ul><li><b>Exclude viral, drug, alcohol</b> causes first.</li>
      <li><b>Simplified score:</b> ≥ 6 probable, ≥ 7 definite.</li>
      <li><b>Prednisolone + azathioprine 1–2 mg/kg</b> (or mycophenolate).</li>
      <li><b>Maintain for years;</b> 50–90% relapse if stopped.</li></ul>`
  });

  /* ===================== 5. Primary biliary cholangitis ===================== */
  add({
    id: "pbc-itch-at-night-alp", chapter: "primary-biliary-cholangitis", chapterTitle: "Primary Biliary Cholangitis (PBC) & Sclerosing Cholangitis",
    title: "Itching every night", teaser: "A 52-year-old woman can't sleep for itching. Her ALP is high on routine bloods, and she has yellow plaques near her eyes. AMA is positive. Ursodeoxycholic acid for life — by weight.", specialty: "Hepatology", hue: 60, level: 3, diff: 2, band: 3,
    badge: "Dose by Weight, for Life", diagnosis: "Primary biliary cholangitis",
    patient: "Woman, 52, 60 kg", setting: "District hospital medical OPD, Paro",
    vitals: { HR: "74", BP: "124/78", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose PBC", stages: [3] },
      { t: "Dose UDCA by weight", stages: [4] },
      { t: "Treat itch and protect bones", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "UDCA dose errors." },
      { id: "cholestyramine-timing", t: "Cholestyramine with other medicines." }
    ],
    intro: "<p>A 52-year-old woman has <b>itching, worse at night</b>, and fatigue. Routine bloods show a <b>raised ALP</b>. She has <b>yellow plaques near her eyelids</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Itch and fatigue", a: "<b>Itch worse at night; tired.</b>", k: "key", why: "Itch and fatigue are typical; many have none.", sec: "presentation" },
        { t: "Dry eyes/mouth; thyroid", a: "Dry eyes.", k: "ok", why: "Sjögren and thyroid disease are associated.", sec: "overview" },
        { t: "Bowel symptoms", a: "None.", k: "ok", why: "IBD suggests PSC instead.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Xanthelasma; scratch marks.</b>", k: "key", why: "Xanthelasma from high cholesterol in cholestasis.", sec: "presentation" },
        { t: "Liver signs", a: "None.", k: "ok", why: "Look for cirrhosis.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ALP, AMA", tier: 3, tat: 4320, a: "<b>ALP 3 × ULN; AMA positive.</b>", k: "key", why: "Raised ALP + AMA positive = PBC.", sec: "glance" },
        { t: "Ultrasound", tier: 2, tat: 240, a: "No duct dilatation.", k: "ok", why: "Excludes large-duct obstruction.", sec: "overview" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "PBC: autoimmune destruction of small bile ducts; ~95% women aged 40–70; raised ALP + AMA positive (90–95%).",
        options: [
          { t: "Primary biliary cholangitis", ok: true, why: "Woman 52, raised ALP, AMA positive, itch.", ref: "Merck; APASL" },
          { t: "PSC", ok: false, harm: 15, why: "PSC is mostly men 25–45 with IBD; no specific antibody." },
          { t: "Gallstones", ok: false, harm: 15, why: "Ultrasound shows no duct dilatation." },
          { t: "Eczema", ok: false, harm: 20, why: "Raised ALP and AMA mean liver disease." }
        ] },
      { type: "choose", tag: "UDCA", q: "UDCA dose (60 kg)?", sec: "manage", heal: 15,
        teach: "Ursodeoxycholic acid 13–15 mg/kg/day, lifelong: 13–15 × 60 = 780–900 mg/day. Not on NEML — usually bought privately. Check response at 6–12 months (ALP and AST ≤ 1.5 × ULN, normal bilirubin).",
        options: [
          { t: "UDCA 780–900 mg/day (13–15 mg/kg) for life; check response at 6–12 months", ok: true, why: "13–15 mg/kg × 60 kg = 780–900 mg.", ref: "Merck; APASL" },
          { t: "UDCA 8,000 mg/day", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 780–900 mg/day." },
          { t: "UDCA for 3 months only", ok: false, harm: 25, why: "UDCA is a lifelong treatment in PBC." },
          { t: "Prednisolone", ok: false, harm: 20, why: "UDCA, not steroids, is PBC treatment." }
        ] },
      { type: "choose", tag: "Itch", q: "Itch treatment?", sec: "manage",
        teach: "First: cholestyramine 4–16 g/day; give other medicines 1 hour before or 4–6 hours after. Second: rifampicin 150–300 mg twice daily (check liver tests). Intractable itch is a transplant indication.",
        options: [
          { t: "Cholestyramine; take UDCA 1 h before or 4–6 h after; rifampicin second line with LFT checks", ok: true, why: "Cholestyramine binds other drugs including UDCA.", ref: "APASL; Merck" },
          { t: "Take cholestyramine together with UDCA", ok: false, harm: 20, pit: "cholestyramine-timing", why: "It binds UDCA; separate the doses." },
          { t: "Antihistamine only", ok: false, harm: 10, why: "Cholestyramine is first-line." },
          { t: "Rifampicin without LFT checks", ok: false, harm: 20, why: "Rifampicin can cause hepatitis." }
        ] },
      { type: "choose", tag: "Bones", q: "Bones and vitamins?", sec: "manage",
        teach: "Calcium 1000–1500 mg/day and vitamin D 1000 IU/day; alendronate 70 mg weekly for osteoporosis; replace vitamins A, D, E, K if deficient.",
        options: [
          { t: "Calcium 1000–1500 mg + vitamin D 1000 IU daily; alendronate 70 mg weekly if osteoporotic", ok: true, why: "Cholestasis causes bone loss.", ref: "APASL" },
          { t: "Alendronate 70 mg daily", ok: false, harm: 25, why: "Alendronate is 70 mg weekly." },
          { t: "No bone care needed", ok: false, harm: 15, why: "Cholestasis in PBC causes bone loss." },
          { t: "Vitamin D 100,000 IU daily", ok: false, harm: 30, why: "Tenfold-plus error: the dose is 1000 IU daily." }
        ] }
    ],
    debrief: `<ul><li><b>Woman 40–70, raised ALP, AMA +</b> = PBC.</li>
      <li><b>UDCA 13–15 mg/kg/day for life</b> (60 kg → 780–900 mg).</li>
      <li><b>Cholestyramine</b> first for itch — separate from other drugs.</li>
      <li><b>Calcium + vitamin D;</b> alendronate weekly if osteoporotic.</li></ul>`
  });
})();
