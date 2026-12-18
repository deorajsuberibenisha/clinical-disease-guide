/* Clinical Quest cases, set 231 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — kidney puzzles.
   Renovascular hypertension with flash oedema, distal RTA with hypokalaemic paralysis, Gitelman vs hidden vomiting/diuretics,
   Alport syndrome in a deaf boy with haematuria, ADPKD and aneurysm screening. Every finding, threshold and dose is taken
   from the named chapter (js/pages/<chapter>.js) and its references (Merck / Lu 2026 / KDIGO commentary as cited there). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Renal artery stenosis ===================== */
  add({
    id: "ras-flash-oedema-acei-creat", chapter: "renal-artery-stenosis", chapterTitle: "Renal Artery Stenosis (Renovascular Hypertension)",
    title: "Flash oedema after enalapril", teaser: "A 68-year-old smoker with BP 196/104 on three drugs has woken drowning twice this month. Two weeks after enalapril was added, his creatinine went from 1.2 to 2.1. Then a 26-year-old woman arrives with new severe hypertension. Same arteries, different disease.", specialty: "Nephrology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Watch the Creatinine", diagnosis: "Atherosclerotic bilateral renal artery stenosis",
    patient: "Man, 68", setting: "Medical ward, JDWNRH",
    vitals: { BP: "196/104", HR: "92", SpO2: "92%", Creatinine: "2.1 mg/dL (was 1.2)" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Uncontrolled renovascular hypertension damages heart and kidneys." },
    objectives: [
      { t: "Suspect renovascular disease", stages: [3] },
      { t: "Image and treat", stages: [4, 5] },
      { t: "FMD in the young", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stent-all", t: "Stenting every atherosclerotic stenosis." },
      { id: "acei-blind", t: "ACE inhibitor without creatinine checks." }
    ],
    intro: "<p>A 68-year-old smoker with <b>resistant hypertension</b> has <b>flash pulmonary oedema</b>; creatinine rose <b>75%</b> after enalapril.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP course, oedema, drugs", a: "<b>BP worse over 6 months despite amlodipine, hydrochlorothiazide, atenolol; two nights waking breathless; creatinine rose after enalapril.</b>", k: "key", min: 1, why: "Abrupt worsening, resistant BP, flash oedema and the ACE-inhibitor creatinine rise are all clues.", sec: "presentation" },
        { t: "Adherence, smoking, vascular disease", a: "Takes all tablets; 40 pack-years; leg claudication.", k: "ok", min: 1, why: "Non-adherence is a common cause of 'resistant' BP; vascular disease fits atherosclerosis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bruits, chest, pulses", a: "<b>Abdominal bruit; basal crackles; weak foot pulses.</b>", k: "key", min: 1, why: "Bruit and vascular disease support renal artery stenosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Renal Doppler ultrasound, potassium", tier: 3, tat: 120, a: "<b>Both renal arteries stenosed; kidney sizes differ by 1.5 cm; K 4.2.</b>", k: "key", why: "Duplex confirms stenosis; normal K argues against primary aldosteronism.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Why suspect renovascular hypertension?", sec: "glance",
        teach: "Suspect when BP is abrupt in onset, resistant, > 180 systolic, starts before 30 or after 50, comes with flash pulmonary oedema, or creatinine rises ≥ 50% after an ACE inhibitor/ARB (think bilateral RAS).",
        options: [
          { t: "Resistant BP after 50, flash oedema and a ≥ 50% creatinine rise on ACE inhibitor", ok: true, why: "These are the listed clues; the creatinine rise suggests bilateral stenosis.", ref: "RAS chapter [1] (Merck)" },
          { t: "Essential hypertension — add a fourth drug", ok: false, harm: 20, why: "Several red flags point to a secondary cause." },
          { t: "Primary aldosteronism", ok: false, harm: 15, why: "Potassium is normal; flash oedema fits RAS better." },
          { t: "Phaeochromocytoma", ok: false, harm: 15, why: "No episodes of headache, sweating or palpitations." }
        ] },
      { type: "choose", tag: "Atherosclerotic", q: "Atherosclerotic RAS. Treatment?", sec: "manage",
        teach: "Atherosclerotic: BP control (amlodipine, losartan with creatinine monitoring), atorvastatin, aspirin, stop smoking. Stenting added no benefit to medical therapy in CORAL; revascularisation for selected patients (e.g. recurrent flash oedema).",
        options: [
          { t: "Medical therapy (BP control, atorvastatin, aspirin, stop smoking); consider revascularisation as he has recurrent flash oedema", ok: true, why: "Medical therapy is the base; CORAL showed no routine stenting benefit, but selected patients are revascularised.", ref: "RAS chapter [1][2] (Merck; CORAL)" },
          { t: "Stent every patient with RAS", ok: false, harm: 20, pit: "stent-all", why: "CORAL found routine stenting added no benefit." },
          { t: "Stop all antihypertensives to protect the kidneys", ok: false, harm: 25, why: "Uncontrolled BP causes flash oedema and stroke." },
          { t: "No statin needed", ok: false, harm: 15, why: "Atherosclerotic disease needs a statin and aspirin." }
        ] },
      { type: "choose", tag: "ACEi", q: "Continue an ACE inhibitor or ARB?", sec: "drugs",
        teach: "Losartan/enalapril: recheck creatinine after starting; a ≥ 50% rise suggests bilateral RAS.",
        options: [
          { t: "Only with close creatinine monitoring; stop if it rises again ≥ 50%", ok: true, why: "RAAS blockade can drop filtration in bilateral stenosis.", ref: "RAS chapter (Merck)" },
          { t: "Double the enalapril", ok: false, harm: 25, pit: "acei-blind", why: "Creatinine already rose 75%." },
          { t: "ACE inhibitor plus ARB together", ok: false, harm: 25, pit: "acei-blind", why: "Dual blockade worsens kidney function." },
          { t: "No need to recheck creatinine", ok: false, harm: 20, pit: "acei-blind", why: "Recheck after starting is required." }
        ] },
      { type: "choose", tag: "FMD", scene: "<p>A <b>26-year-old woman</b> has new BP 178/110 and an abdominal bruit.</p>", q: "Most likely and treatment?", sec: "populations",
        teach: "Young women with hypertension: think FMD (~20% of RAS). FMD: angioplasty — cure ~90%. Bruit in ~50% of FMD.",
        options: [
          { t: "Fibromuscular dysplasia — imaging and angioplasty (cure ~90%)", ok: true, why: "FMD affects young women and angioplasty usually cures it.", ref: "RAS chapter (Merck)" },
          { t: "Atherosclerosis — medical therapy only", ok: false, harm: 20, why: "Young woman fits FMD, which responds to angioplasty." },
          { t: "Lifelong drugs without imaging", ok: false, harm: 20, why: "A curable cause would be missed." },
          { t: "Anxiety", ok: false, harm: 25, why: "BP 178/110 with a bruit needs investigation." }
        ] },
      { type: "choose", tag: "Work-up", multi: true, q: "Before labelling 'resistant hypertension' — select all.", sec: "ddx",
        teach: "Differentials: primary aldosteronism (low K), phaeochromocytoma (episodes), non-adherence (common). Kidney size difference > 1 cm.",
        options: [
          { t: "Check adherence", ok: true, why: "Non-adherence is a common cause of 'resistant' hypertension.", ref: "RAS chapter (Merck)" },
          { t: "Check potassium (aldosteronism)", ok: true, why: "Low potassium suggests primary aldosteronism." },
          { t: "Ask about episodic headache and sweating", ok: true, why: "Episodes suggest phaeochromocytoma." },
          { t: "Assume renovascular in everyone", ok: false, harm: 15, why: "Other secondary causes must be excluded." }
        ] }
    ],
    debrief: `<ul><li><b>Clues:</b> abrupt/resistant BP, &gt; 180, onset &lt; 30 or &gt; 50, flash oedema, creatinine ↑ ≥ 50% on ACEi.</li>
      <li><b>Atherosclerotic:</b> medical therapy (CORAL); revascularise selected.</li>
      <li><b>ACEi/ARB</b> only with creatinine checks.</li>
      <li><b>Young woman → FMD →</b> angioplasty (~90% cure).</li></ul>`
  });

  /* ===================== 2. Distal RTA ===================== */
  add({
    id: "rta-distal-paralysis-sjogren", chapter: "renal-tubular-acidosis", chapterTitle: "Renal Tubular Acidosis (RTA)",
    title: "Can't lift her arms, dry mouth", teaser: "A 36-year-old woman, 60 kg, wakes unable to lift her arms or legs. K 2.1, bicarbonate 13, chloride high, anion gap normal, urine pH 6.5. She has dry eyes and mouth and kidney stones. Read the acid–base and find the cause.", specialty: "Nephrology", hue: 165, level: 3, diff: 5, band: 6,
    badge: "Normal Gap, High Urine pH", diagnosis: "Distal (type 1) RTA from Sjögren syndrome",
    patient: "Woman, 36, 60 kg", setting: "Emergency, JDWNRH",
    vitals: { K: "2.1 mmol/L", HCO3: "13 mmol/L", "Urine pH": "6.5", HR: "88" }, start: 50, target: 35,
    decay: { grace: 35, every: 4, drop: 4, why: "Severe hypokalaemia threatens breathing and heart rhythm." },
    objectives: [
      { t: "Type the RTA", stages: [3] },
      { t: "Treat safely", stages: [4, 5] },
      { t: "Find cause and follow up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "bicarb-first", t: "Alkali before potassium." },
      { id: "dose", t: "Alkali dose error." }
    ],
    intro: "<p>A 36-year-old has <b>flaccid weakness</b>, <b>K 2.1</b>, <b>normal anion gap acidosis</b> and <b>urine pH 6.5</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weakness, diarrhoea, dry eyes, stones", a: "<b>Woke unable to move limbs; no diarrhoea; dry eyes and mouth for years; two kidney stones.</b>", k: "key", min: 1, why: "No diarrhoea points to a renal cause; sicca and stones suggest Sjögren with distal RTA.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Power, reflexes, breathing, glands", a: "<b>Power 2/5 all limbs; reflexes reduced; breathing adequate; parotid swelling.</b>", k: "key", min: 1, why: "Hypokalaemic paralysis; check breathing; parotids support Sjögren.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Gas, electrolytes, anion gap, urine pH, ECG", tier: 2, tat: 30, a: "<b>pH 7.28; HCO₃ 13; Cl high; anion gap normal; urine pH 6.5; ECG U waves.</b>", k: "key", why: "Normal-gap acidosis with high urine pH and low K = distal RTA.", sec: "glance" },
        { t: "Anti-Ro/La, renal ultrasound", tier: 3, tat: 1440, a: "Anti-Ro positive; nephrocalcinosis.", k: "ok", why: "Confirms Sjögren and distal RTA complications.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Type", q: "Which RTA?", sec: "glance",
        teach: "Type 1 (distal): HCO₃ often < 15, K low, urine pH > 5.5; paralysis, stones, nephrocalcinosis. Type 2: HCO₃ 12–20, K low. Type 4: HCO₃ > 17, K high, urine pH < 5.5.",
        options: [
          { t: "Distal (type 1) RTA", ok: true, why: "HCO₃ 13, low K and urine pH 6.5 with stones fit type 1.", ref: "RTA chapter [1] (Merck; Lu 2026)" },
          { t: "Type 4 RTA", ok: false, harm: 20, why: "Type 4 has high potassium and acid urine." },
          { t: "High anion gap acidosis (DKA)", ok: false, harm: 15, why: "The anion gap is normal, not high." },
          { t: "Diarrhoea-related acidosis", ok: false, harm: 15, why: "She has no diarrhoea at all." }
        ] },
      { type: "choose", tag: "Order", q: "K 2.1 and HCO₃ 13. What first?", sec: "manage",
        teach: "Potassium citrate if hypokalaemia; alkali target HCO₃ 22–24. STANDARD (not in chapter): replace potassium before or with alkali, because correcting acidosis drives potassium into cells and worsens paralysis.",
        options: [
          { t: "Replace potassium first (IV with monitoring), then alkali", ok: true, why: "Alkali alone pushes potassium into cells and can worsen paralysis.", ref: "RTA chapter; STANDARD" },
          { t: "IV sodium bicarbonate first", ok: false, harm: 30, pit: "bicarb-first", why: "Bicarbonate first can drop potassium further and stop breathing." },
          { t: "Fludrocortisone", ok: false, harm: 20, why: "Fludrocortisone is for type 4 and lowers potassium." },
          { t: "Furosemide", ok: false, harm: 25, why: "Furosemide wastes more potassium." }
        ] },
      { type: "choose", tag: "Alkali", q: "Long-term alkali, 60 kg. NEML sodium bicarbonate 500 mg ≈ 6 mEq.", sec: "drugs",
        teach: "Type 1: alkali adults 0.25–0.5 mEq/kg every 6 h. 60 kg → 15–30 mEq 6-hourly ≈ 2.5–5 tablets of 500 mg 6-hourly. Potassium citrate preferred if hypokalaemia or stones (not on NEML).",
        options: [
          { t: "15–30 mEq 6-hourly (≈ 2.5–5 × 500 mg tablets); potassium citrate if obtainable", ok: true, why: "0.25–0.5 mEq/kg × 60 kg = 15–30 mEq every 6 h.", ref: "RTA chapter [1] (Merck)" },
          { t: "150–300 mEq 6-hourly", ok: false, harm: 30, pit: "dose", why: "Tenfold over-dose: 15–30 mEq." },
          { t: "1.5–3 mEq 6-hourly", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: 15–30 mEq." },
          { t: "10–15 mEq/kg/day", ok: false, harm: 15, why: "That is the proximal (type 2) dose." }
        ] },
      { type: "choose", tag: "Cause", q: "Anti-Ro positive. Next?", sec: "manage",
        teach: "Treat the cause (e.g. Sjögren, drugs). Target bicarbonate 22–24.",
        options: [
          { t: "Treat Sjögren (rheumatology) and keep HCO₃ 22–24", ok: true, why: "Treating the cause and the acidosis protects bones and kidneys.", ref: "RTA chapter (Lu 2026; Merck)" },
          { t: "Stop alkali once K is normal", ok: false, harm: 20, why: "Distal RTA needs lifelong alkali." },
          { t: "Ignore the sicca symptoms", ok: false, harm: 15, why: "Sjögren is the cause and needs care." },
          { t: "Steroids for the RTA alone", ok: false, harm: 15, why: "Alkali is the RTA treatment." }
        ] },
      { type: "choose", tag: "Follow-up", multi: true, q: "Long-term care — select all.", sec: "populations",
        teach: "Stones, nephrocalcinosis; children: untreated slows growth; hearing loss in inherited distal RTA.",
        options: [
          { t: "Monitor for stones and nephrocalcinosis", ok: true, why: "Distal RTA causes stones and nephrocalcinosis.", ref: "RTA chapter (Lu 2026)" },
          { t: "Regular bicarbonate and potassium checks", ok: true, why: "Keeps target bicarbonate 22–24." },
          { t: "Teach weakness warning signs", ok: true, why: "Recurrent hypokalaemic paralysis can occur." },
          { t: "High-dose thiazide for stones", ok: false, harm: 20, why: "Thiazides worsen hypokalaemia." }
        ] }
    ],
    debrief: `<ul><li><b>Normal-gap acidosis, no diarrhoea</b> → RTA. Low K + urine pH &gt; 5.5 = distal.</li>
      <li><b>Potassium before alkali</b> in hypokalaemic paralysis.</li>
      <li><b>Alkali 0.25–0.5 mEq/kg 6-hourly</b> (60 kg = 15–30 mEq); target HCO₃ 22–24.</li>
      <li><b>Find the cause</b> (Sjögren); watch stones.</li></ul>`
  });

  /* ===================== 3. Gitelman ===================== */
  add({
    id: "gitelman-cramps-lowmg-lowca", chapter: "gitelman-bartter", chapterTitle: "Gitelman and Bartter Syndromes",
    title: "Cramps, low K, low Mg — is she vomiting?", teaser: "A 22-year-old woman, 50 kg, has cramps, tetany and fatigue. K 2.6, bicarbonate 32, Mg 0.45, BP 100/64. Urine potassium and chloride are high, urine calcium low. Before you call it a tubulopathy, exclude two hidden causes.", specialty: "Nephrology", hue: 95, level: 3, diff: 5, band: 6,
    badge: "Exclude the Hidden", diagnosis: "Gitelman syndrome",
    patient: "Woman, 22, 50 kg", setting: "Medical OPD, JDWNRH",
    vitals: { K: "2.6 mmol/L", HCO3: "32 mmol/L", Mg: "0.45 mmol/L", BP: "100/64" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Severe hypokalaemia and hypomagnesaemia risk arrhythmia." },
    objectives: [
      { t: "Exclude mimics", stages: [3] },
      { t: "Bartter or Gitelman", stages: [4] },
      { t: "Treat", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "no-exclude", t: "Not excluding vomiting or diuretics." },
      { id: "dose", t: "Potassium dose error." }
    ],
    intro: "<p>A 22-year-old with <b>cramps and tetany</b>: <b>low K, alkalosis, low Mg</b>, normal-low BP.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vomiting, diuretics, laxatives, eating", a: "<b>Denies vomiting, diuretics, laxatives; eats normally; cramps since her teens.</b>", k: "key", min: 1, why: "Vomiting and hidden diuretic use mimic these syndromes.", sec: "glance" },
        { t: "Joints, growth", a: "Knee pains; normal height.", k: "ok", min: 1, why: "Chondrocalcinosis and normal growth fit Gitelman.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, teeth, Chvostek", a: "<b>BP 100/64; no dental erosion or knuckle calluses; Chvostek positive.</b>", k: "key", min: 1, why: "Normal-low BP; no signs of vomiting; tetany from low Mg.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine K, Cl, Ca; urine diuretic screen", tier: 3, tat: 1440, a: "<b>Urine K and Cl high; urine calcium low; diuretic screen negative.</b>", k: "key", why: "High urine chloride excludes vomiting; negative screen excludes diuretics.", sec: "glance" }
      ] },
      { type: "choose", tag: "Mimics", q: "Before labelling a tubulopathy?", sec: "glance",
        teach: "Low K + metabolic alkalosis + high urine K and Cl + normal/low BP, once vomiting and hidden diuretic use are excluded = Bartter or Gitelman.",
        options: [
          { t: "Exclude vomiting (urine chloride) and hidden diuretic use (urine screen)", ok: true, why: "Both mimic the electrolyte picture.", ref: "Gitelman–Bartter chapter [1] (Merck)" },
          { t: "Diagnose Gitelman without excluding mimics", ok: false, harm: 20, pit: "no-exclude", why: "Hidden vomiting or diuretics are common mimics." },
          { t: "Primary aldosteronism", ok: false, harm: 15, why: "BP is low-normal, not high." },
          { t: "Psychiatric referral only", ok: false, harm: 15, why: "Tests show renal salt wasting." }
        ] },
      { type: "choose", tag: "Which", q: "Low urine calcium, low Mg, adult onset.", sec: "ddx",
        teach: "Gitelman: distal tubule (like thiazide), late childhood–adult onset, urine calcium low, Mg low, neuromuscular symptoms common, growth normal. Bartter: loop (like furosemide), early onset, urine Ca normal/high, nephrocalcinosis, growth failure.",
        options: [
          { t: "Gitelman syndrome", ok: true, why: "Low urine Ca, low Mg, adult onset, cramps.", ref: "Gitelman–Bartter chapter [1] (Merck)" },
          { t: "Bartter syndrome", ok: false, harm: 15, why: "Bartter has normal/high urine calcium and early onset." },
          { t: "Distal RTA", ok: false, harm: 15, why: "RTA gives acidosis, not alkalosis." },
          { t: "Liddle syndrome", ok: false, harm: 15, why: "Liddle causes hypertension." }
        ] },
      { type: "choose", tag: "Potassium", q: "50 kg. Starting KCl?", sec: "drugs",
        teach: "Gitelman: potassium chloride about 1–3 mmol/kg/day to start. 50 kg → 50–150 mmol/day in divided doses.",
        options: [
          { t: "KCl 50–150 mmol/day divided (1–3 mmol/kg/day)", ok: true, why: "1–3 mmol/kg × 50 kg = 50–150 mmol/day.", ref: "Gitelman–Bartter chapter [1] (Merck)" },
          { t: "KCl 500–1500 mmol/day", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: dangerous hyperkalaemia." },
          { t: "KCl 5–15 mmol/day", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: 50–150 mmol/day." },
          { t: "Potassium-free diet", ok: false, harm: 25, why: "She is losing potassium in urine." }
        ] },
      { type: "choose", tag: "Mg", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Magnesium salts for Mg wasting (aspartate, citrate, lactate better absorbed; diarrhoea limits dose); sodium supplements long term; genetic counselling.",
        options: [
          { t: "Magnesium salts, titrated to diarrhoea", ok: true, why: "Mg 0.45 causes tetany; correcting Mg helps K too.", ref: "Gitelman–Bartter chapter [1] (Merck)" },
          { t: "Liberal salt intake", ok: true, why: "Sodium supplements long term for salt wasting." },
          { t: "Genetic counselling", ok: true, why: "Inherited tubulopathy; family counselling recommended." },
          { t: "Add a thiazide", ok: false, harm: 25, why: "Gitelman already behaves like a thiazide." }
        ] },
      { type: "choose", tag: "Bartter", scene: "<p>A <b>3-year-old</b> with polyuria, growth faltering, nephrocalcinosis and high urine calcium; born preterm after polyhydramnios.</p>", q: "Specific therapy?", sec: "populations",
        teach: "Bartter: NSAIDs (indomethacin, ibuprofen) or COX-2 inhibitors with acid suppression; KCl to keep K ≥ 3 mmol/L.",
        options: [
          { t: "Bartter — NSAID (indomethacin/ibuprofen) with acid suppression, plus KCl to K ≥ 3", ok: true, why: "NSAIDs reduce prostaglandin-driven salt loss in Bartter.", ref: "Gitelman–Bartter chapter [1] (Merck)" },
          { t: "Furosemide", ok: false, harm: 25, why: "Bartter already behaves like furosemide." },
          { t: "Fluid restriction", ok: false, harm: 25, why: "Polyuric child would dehydrate." },
          { t: "Magnesium alone", ok: false, harm: 15, why: "Mg is usually normal in Bartter." }
        ] }
    ],
    debrief: `<ul><li><b>Low K + alkalosis + high urine K/Cl + normal-low BP</b> → exclude vomiting and diuretics first.</li>
      <li><b>Gitelman:</b> low urine Ca, low Mg, adult. <b>Bartter:</b> high urine Ca, early, growth failure.</li>
      <li><b>KCl 1–3 mmol/kg/day</b> (50 kg = 50–150 mmol) + magnesium + salt.</li>
      <li><b>Bartter:</b> NSAID with acid suppression.</li></ul>`
  });

  /* ===================== 4. Alport ===================== */
  add({
    id: "alport-boy-deaf-haematuria-uncle", chapter: "alport-syndrome", chapterTitle: "Alport Syndrome",
    title: "Blood in the urine, can't hear the teacher", teaser: "An 11-year-old boy has persistent microscopic haematuria, episodes of cola-coloured urine and is struggling to hear in class. His maternal uncle started dialysis at 28. Start kidney protection now.", specialty: "Paediatric nephrology", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Ears, Eyes, Kidneys", diagnosis: "X-linked Alport syndrome",
    patient: "Boy, 11", setting: "Paediatric OPD, JDWNRH",
    vitals: { BP: "118/76", Urine: "blood 3+, protein 1+", Creatinine: "0.6 mg/dL", HR: "84" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Delay in ACE inhibition speeds progression to kidney failure." },
    objectives: [
      { t: "Recognise Alport", stages: [3] },
      { t: "Confirm and protect", stages: [4, 5] },
      { t: "Family and future", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "benign", t: "Calling it benign haematuria." },
      { id: "late-acei", t: "Waiting for CKD before ACE inhibitor." }
    ],
    intro: "<p>An 11-year-old with <b>persistent haematuria</b>, <b>hearing difficulty</b> and an <b>uncle on dialysis at 28</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Urine, hearing, family", a: "<b>Cola urine with colds; can't hear the teacher; mother's brother on dialysis from 28; mother has microscopic haematuria.</b>", k: "key", min: 1, why: "Haematuria, hearing loss and maternal-line kidney failure suggest X-linked Alport.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, hearing, eyes", a: "<b>BP 118/76 (high for age); bilateral high-tone hearing loss; eyes normal so far.</b>", k: "key", min: 1, why: "High-frequency deafness; eye changes usually appear in late teens.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine protein:creatinine, audiogram, genetics/biopsy (referral)", tier: 3, tat: 1440, a: "<b>Proteinuria; high-frequency sensorineural loss; COL4A5 variant.</b>", k: "key", why: "Genetic testing or type IV collagen staining confirms.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "glance",
        teach: "Haematuria plus hearing loss, an eye abnormality or family history of kidney failure = Alport. ~⅔ X-linked (COL4A5); males CKD at 20–30 (juvenile). Thin basement membrane disease: haematuria without progression.",
        options: [
          { t: "X-linked Alport syndrome", ok: true, why: "Haematuria, deafness and an affected maternal uncle.", ref: "Alport chapter [1][2] (Merck; MedlinePlus)" },
          { t: "Benign thin basement membrane disease", ok: false, harm: 20, pit: "benign", why: "Deafness and family kidney failure mean progression." },
          { t: "Post-streptococcal GN", ok: false, harm: 15, why: "Persistent haematuria with deafness and family history." },
          { t: "IgA nephropathy", ok: false, harm: 15, why: "Hearing loss and family history fit Alport." }
        ] },
      { type: "choose", tag: "Protect", q: "Kidney protection?", sec: "drugs",
        teach: "Early ACE inhibitor or ARB slows progression; enalapril and losartan are on the NEML 2025.",
        options: [
          { t: "Start an ACE inhibitor (enalapril) now; ARB if intolerant", ok: true, why: "Early RAAS blockade slows progression and is available locally.", ref: "Alport chapter [1] (Merck); Bhutan note" },
          { t: "Wait until creatinine rises", ok: false, harm: 25, pit: "late-acei", why: "Early treatment is what slows progression." },
          { t: "Prednisolone", ok: false, harm: 20, why: "Alport is not inflammatory." },
          { t: "No treatment exists", ok: false, harm: 25, why: "ACE inhibitors slow decline." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Other care — select all.", sec: "manage",
        teach: "Hearing aids; eye care; manage as for CKD.",
        options: [
          { t: "Hearing aids and school support", ok: true, why: "High-frequency loss affects learning.", ref: "Alport chapter (Merck)" },
          { t: "Eye checks for lenticonus and cataract", ok: true, why: "Eye changes appear in late teens." },
          { t: "CKD monitoring (BP, proteinuria, creatinine)", ok: true, why: "Manage as for any chronic kidney disease." },
          { t: "Avoid all sports", ok: false, harm: 10, why: "No such restriction is indicated." }
        ] },
      { type: "choose", tag: "Family", q: "His mother and 7-year-old sister?", sec: "populations",
        teach: "Women with X-linked disease: usually milder, slower. Genetic counselling.",
        options: [
          { t: "Genetic counselling; check mother and sister (women usually milder but need follow-up)", ok: true, why: "Female carriers can develop kidney disease, more slowly.", ref: "Alport chapter (Merck)" },
          { t: "Girls are never affected", ok: false, harm: 20, why: "Women are usually milder, not unaffected." },
          { t: "No family testing", ok: false, harm: 20, why: "Counselling is recommended." },
          { t: "Treat the sister with ACE inhibitor without testing", ok: false, harm: 15, why: "Test her first before treating." }
        ] },
      { type: "choose", tag: "Future", q: "If he reaches kidney failure?", sec: "manage",
        teach: "Kidney transplant works well; anti-GBM disease can occur in the graft, usually in males.",
        options: [
          { t: "Transplant works well; watch for anti-GBM disease in the graft", ok: true, why: "Rare but recognised graft complication in males.", ref: "Alport chapter (Merck)" },
          { t: "Transplant contraindicated", ok: false, harm: 20, why: "Kidney transplant works well." },
          { t: "Alport recurs in every graft", ok: false, harm: 15, why: "Anti-GBM is the risk, not recurrence." },
          { t: "Dialysis only", ok: false, harm: 15, why: "Transplant is a good option." }
        ] }
    ],
    debrief: `<ul><li><b>Haematuria + deafness/eye change/family kidney failure</b> → Alport.</li>
      <li><b>~⅔ X-linked;</b> males CKD at 20–30; women milder.</li>
      <li><b>Start ACEi/ARB early</b> (NEML).</li>
      <li><b>Hearing aids, eye checks;</b> transplant works — watch for graft anti-GBM.</li></ul>`
  });

  /* ===================== 5. ADPKD ===================== */
  add({
    id: "adpkd-haematuria-father-dialysis-sah", chapter: "pkd-adult", chapterTitle: "Polycystic Kidney Disease (ADPKD) — Adults",
    title: "Haematuria after lifting, father on dialysis", teaser: "A 34-year-old man with hypertension had visible haematuria after lifting. His father started dialysis at 55 and an aunt died suddenly of a brain haemorrhage. Ultrasound shows large cystic kidneys. Protect the kidneys — and screen the brain.", specialty: "Nephrology", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Screen the Brain", diagnosis: "ADPKD with family history of subarachnoid haemorrhage",
    patient: "Man, 34", setting: "Medical OPD, JDWNRH",
    vitals: { BP: "152/96", HR: "78", Creatinine: "1.0 mg/dL", Urine: "blood 2+" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Uncontrolled BP speeds kidney decline; an aneurysm can rupture." },
    objectives: [
      { t: "Diagnose ADPKD", stages: [3] },
      { t: "Slow progression", stages: [4, 5] },
      { t: "Screen and counsel", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "nsaid", t: "NSAIDs for cyst pain." },
      { id: "no-mra", t: "No aneurysm screen despite family history." }
    ],
    intro: "<p>A 34-year-old with <b>hypertension</b> and <b>visible haematuria</b>; father on dialysis; aunt died of a <b>brain haemorrhage</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Family, pain, headache", a: "<b>Father on dialysis at 55; aunt died suddenly of brain bleed; dull flank pain; no headache.</b>", k: "key", min: 1, why: "Autosomal dominant family history; SAH in a relative changes screening.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, flanks, heart", a: "<b>BP 152/96; ballotable kidneys; soft mid-systolic click.</b>", k: "key", min: 1, why: "Hypertension, palpable kidneys, possible mitral prolapse.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Renal ultrasound, creatinine, urine", tier: 2, tat: 120, a: "<b>Enlarged kidneys with many bilateral cysts; liver cysts; creatinine normal.</b>", k: "key", why: "Ultrasound with age-based cyst criteria in a family-history patient.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "ddx",
        teach: "ADPKD: family history, flank pain, haematuria, hypertension, palpable kidneys; ultrasound with age-based cyst criteria. Simple cysts: few, normal-size kidneys.",
        options: [
          { t: "ADPKD", ok: true, why: "Family history, many bilateral cysts, enlarged kidneys, liver cysts.", ref: "ADPKD chapter [1]" },
          { t: "Simple renal cysts", ok: false, harm: 15, why: "Simple cysts are few with normal-size kidneys." },
          { t: "Renal cell carcinoma", ok: false, harm: 15, why: "Cysts are simple and bilateral, not a solid mass." },
          { t: "Hydatid disease", ok: false, harm: 15, why: "Bilateral multiple cysts with family history fit ADPKD." }
        ] },
      { type: "choose", tag: "Slow", multi: true, q: "Slow progression — select all.", sec: "manage",
        teach: "Strict BP control with ACE inhibitor (enalapril) or ARB (losartan); increase water to suppress vasopressin if safe; tolvaptan (specialist) for rapid progressors.",
        options: [
          { t: "Strict BP control with enalapril or losartan", ok: true, why: "RAAS blockade is the base of ADPKD BP control.", ref: "ADPKD chapter [1]" },
          { t: "Increase water intake", ok: true, why: "Suppresses vasopressin, which drives cyst growth." },
          { t: "Tolvaptan referral if rapid progression (not under 18; liver risk)", ok: true, why: "For high-risk rapid progressors only." },
          { t: "Fluid restriction", ok: false, harm: 20, why: "Water suppresses vasopressin; restriction does the opposite." }
        ] },
      { type: "choose", tag: "Pain", q: "Flank pain from cysts?", sec: "drugs",
        teach: "Pain: simple analgesia (paracetamol); avoid NSAIDs in CKD; cyst aspiration for severe pain. Cyst bleed: rest, fluids, analgesia.",
        options: [
          { t: "Paracetamol; avoid NSAIDs; cyst aspiration if severe", ok: true, why: "NSAIDs harm kidney function.", ref: "ADPKD chapter [1]" },
          { t: "Regular diclofenac", ok: false, harm: 25, pit: "nsaid", why: "NSAIDs are avoided in kidney disease." },
          { t: "Nephrectomy now", ok: false, harm: 20, why: "Only for massive kidneys." },
          { t: "Opioids long term first-line", ok: false, harm: 15, why: "Simple analgesia comes first." }
        ] },
      { type: "choose", tag: "Aneurysm", q: "Aunt died of SAH. Screen?", sec: "populations",
        teach: "Aneurysm screening: not routine for all; selective if family history of intracranial aneurysm, SAH or unexplained sudden death — MR angiography without contrast; urgently if symptoms; rescreen high-risk negatives every 5–10 years.",
        options: [
          { t: "MR angiography (no contrast); rescreen every 5–10 years if negative", ok: true, why: "Family history of SAH makes him high risk.", ref: "ADPKD chapter [1][2] (KDIGO 2025 commentary)" },
          { t: "No screening — not routine", ok: false, harm: 25, pit: "no-mra", why: "Screening is selective — and he qualifies." },
          { t: "Contrast CT angiography yearly", ok: false, harm: 15, why: "MRA without contrast; every 5–10 years." },
          { t: "Screen only if headache", ok: false, harm: 20, pit: "no-mra", why: "Screen before symptoms in high-risk families." }
        ] },
      { type: "choose", tag: "Counsel", q: "His 8-year-old daughter?", sec: "populations",
        teach: "Autosomal dominant, near-complete penetrance; each child has a 50% risk. Kidney failure 35–45% by age 60.",
        options: [
          { t: "Each child has a 50% risk; counsel, check BP regularly", ok: true, why: "Autosomal dominant inheritance.", ref: "ADPKD chapter [1]" },
          { t: "25% risk", ok: false, harm: 15, why: "Dominant inheritance gives 50%." },
          { t: "Only sons are affected", ok: false, harm: 15, why: "ADPKD is autosomal, not X-linked." },
          { t: "Children can't be affected", ok: false, harm: 20, why: "She has a 50% risk of ADPKD." }
        ] }
    ],
    debrief: `<ul><li><b>Family history + bilateral cysts + enlarged kidneys</b> → ADPKD.</li>
      <li><b>ACEi/ARB, water,</b> tolvaptan for rapid progressors.</li>
      <li><b>Paracetamol, no NSAIDs.</b></li>
      <li><b>MRA (no contrast)</b> if family history of aneurysm/SAH/sudden death; 50% risk to children.</li></ul>`
  });
})();
