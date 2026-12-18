/* Clinical Quest cases, set 233 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — infections that hide.
   Fever in a returned pilgrim, NTM mistaken for MDR-TB, paragonimiasis mistaken for TB, fascioliasis with eosinophilia,
   Q fever in a yak herder with a valve. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js) and its references (NHS / CDC / Merck / WHO as cited; EXPERT OPINION labelled). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Fever after travel ===================== */
  add({
    id: "travel-pilgrim-fever-pf-platelets", chapter: "fever-returned-traveller", chapterTitle: "Fever after travel",
    title: "Back from the plains with a fever", teaser: "A 48-year-old pilgrim returned from the Indian plains 12 days ago with fever, rigors and headache. Platelets 62, bilirubin rising, and he took 'some tablets' for malaria. Always test for malaria — and when it's severe, don't wait.", specialty: "Infectious diseases", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Always Test for Malaria", diagnosis: "Severe imported falciparum malaria",
    patient: "Man, 48", setting: "Emergency, Phuentsholing",
    vitals: { T: "39.8 °C", HR: "118", BP: "98/60", Platelets: "62 ×10⁹/L" }, start: 50, target: 25,
    decay: { grace: 25, every: 4, drop: 4, why: "Severe falciparum malaria kills within hours to days." },
    objectives: [
      { t: "Test correctly", stages: [3] },
      { t: "Treat severe disease", stages: [4, 5] },
      { t: "Wider differential and public health", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-malaria", t: "Skipping the malaria test after prophylaxis." },
      { id: "wait", t: "Waiting to treat severe illness." }
    ],
    intro: "<p>A 48-year-old <b>returned from the Indian plains 12 days ago</b> with <b>fever, rigors</b>; platelets <b>62</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Where, when, prophylaxis, activities", a: "<b>Pilgrimage to the plains; back 12 days; took some antimalarial tablets irregularly; mosquito bites; no fresh-water swimming, no sexual exposure.</b>", k: "key", min: 1, why: "Dates, places, activities and prophylaxis frame the incubation period and risks.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Jaundice, eschar, conscious level", a: "<b>Mildly jaundiced; drowsy but rousable; no eschar; no rash.</b>", k: "key", min: 1, why: "Drowsiness and jaundice are severity markers; no eschar makes scrub typhus less likely.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Malaria RDT and film", tier: 1, tat: 20, a: "<b>RDT P. falciparum positive; film parasitaemia high.</b>", k: "key", why: "Always test for malaria, even after prophylaxis.", sec: "invest" },
        { t: "FBC, LFT, creatinine, blood cultures", tier: 2, tat: 60, a: "Platelets 62; bilirubin 3.4; creatinine 1.9; cultures sent.", k: "ok", why: "Clues and organ function; cultures for typhoid and sepsis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Test", q: "He took prophylaxis. Malaria test?", sec: "glance",
        teach: "Always test for malaria, even after prophylaxis (NHS). Low platelets → malaria/dengue/HIV; abnormal LFT → hepatitis/leptospirosis.",
        options: [
          { t: "Yes — always test for malaria even after prophylaxis", ok: true, why: "Prophylaxis reduces but does not remove the risk.", ref: "Fever after travel chapter [1] (NHS)" },
          { t: "No — prophylaxis rules it out", ok: false, harm: 30, pit: "no-malaria", why: "Prophylaxis is not complete protection, especially if irregular." },
          { t: "Only test if he had rigors on alternate days", ok: false, harm: 20, pit: "no-malaria", why: "Fever patterns are unreliable." },
          { t: "Treat as dengue without testing", ok: false, harm: 25, why: "Low platelets fit both; test for malaria." }
        ] },
      { type: "choose", tag: "Severe", q: "Pf positive, drowsy, jaundiced, creatinine 1.9.", sec: "manage",
        teach: "Severe: artesunate if malaria possible, ceftriaxone (EXPERT OPINION). Treat now.",
        options: [
          { t: "IV artesunate now (plus ceftriaxone until sepsis excluded); admit", ok: true, why: "Severe falciparum needs parenteral artesunate immediately.", ref: "Fever after travel chapter (EXPERT OPINION); malaria page" },
          { t: "Oral artemether–lumefantrine and send home", ok: false, harm: 30, pit: "wait", why: "Oral treatment is for uncomplicated malaria only." },
          { t: "Wait for parasite count to rise", ok: false, harm: 35, pit: "wait", why: "Severe malaria is treated at once." },
          { t: "Doxycycline alone", ok: false, harm: 25, why: "Doxycycline is not a treatment for severe malaria." }
        ] },
      { type: "choose", tag: "Supportive", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Check organ function; children and pregnancy have a lower threshold for admission (EXPERT OPINION). STANDARD (malaria chapter, not this one): monitor glucose, complete an oral ACT after artesunate; platelets only if bleeding.",
        options: [
          { t: "Check glucose and repeat it", ok: true, why: "Hypoglycaemia complicates severe malaria and artesunate therapy.", ref: "Malaria page" },
          { t: "Monitor urine output and creatinine", ok: true, why: "Creatinine 1.9 signals kidney involvement." },
          { t: "Switch to a full oral ACT course when he can swallow", ok: true, why: "Complete treatment after parenteral artesunate." },
          { t: "Transfuse platelets routinely", ok: false, harm: 15, why: "Low platelets in malaria rarely need transfusion without bleeding." }
        ] },
      { type: "choose", tag: "Differential", scene: "<p>A different returning traveller: <b>3 weeks after return</b>, fever, ALT 900, malaria test negative.</p>", q: "Think of?", sec: "ddx",
        teach: "2–6 weeks: malaria, typhoid, hepatitis A/E, acute HIV (CDC). High ALT/bilirubin → hepatitis, leptospirosis (NHS). Eschar → scrub typhus (EXPERT OPINION).",
        options: [
          { t: "Hepatitis A/E, leptospirosis, typhoid, acute HIV — test accordingly", ok: true, why: "Incubation and high ALT point to these.", ref: "Fever after travel chapter (CDC; NHS)" },
          { t: "Dengue only", ok: false, harm: 15, why: "Dengue usually has a shorter incubation." },
          { t: "Stop investigating — malaria negative", ok: false, harm: 25, why: "Other causes remain to be tested." },
          { t: "Leishmaniasis first", ok: false, harm: 10, why: "Leishmaniasis is a > 6-week cause." }
        ] },
      { type: "choose", tag: "Notify", q: "Public health step for imported malaria?", sec: "glance",
        teach: "Imported malaria from India and returning labourers is an important source of Bhutan's remaining cases — notify the VDCP (LOCAL ADAPTATION).",
        options: [
          { t: "Notify the VDCP (vector-borne disease programme)", ok: true, why: "Imported cases threaten Bhutan's malaria elimination.", ref: "Fever after travel chapter; Bhutan note (LOCAL ADAPTATION)" },
          { t: "No notification needed", ok: false, harm: 20, why: "Imported malaria must be notified." },
          { t: "Quarantine the family", ok: false, harm: 15, why: "Malaria is not spread person to person." },
          { t: "Notify only if he dies", ok: false, harm: 25, why: "Notify every imported case." }
        ] }
    ],
    debrief: `<ul><li><b>Always test for malaria</b> after travel, even after prophylaxis.</li>
      <li><b>Severe Pf</b> → IV artesunate now (± ceftriaxone).</li>
      <li><b>Clues:</b> low platelets (malaria/dengue/HIV), high ALT (hepatitis/lepto), 2–6 weeks (typhoid, hepatitis, HIV).</li>
      <li><b>Notify the VDCP.</b></li></ul>`
  });

  /* ===================== 2. NTM ===================== */
  add({
    id: "ntm-mac-bronchiectasis-xpert-neg", chapter: "ntm-infection", chapterTitle: "Nontuberculous mycobacteria (NTM, 'atypical TB')",
    title: "AFB positive, Xpert negative", teaser: "A 66-year-old woman with bronchiectasis after old TB has a year of cough, fatigue and weight loss. Sputum is AFB-positive but GeneXpert is negative, and 'TB treatment failure' is being discussed. Culture before you call it MDR.", specialty: "Respiratory / TB", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Culture the Species", diagnosis: "MAC lung disease",
    patient: "Woman, 66", setting: "Chest clinic, JDWNRH",
    vitals: { T: "37.4 °C", SpO2: "94%", Weight: "lost 5 kg", HR: "88" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Mislabelled MDR-TB brings toxic drugs; untreated MAC progresses." },
    objectives: [
      { t: "Suspect NTM", stages: [3] },
      { t: "Treat correctly", stages: [4, 5] },
      { t: "Other NTM forms", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "mdr-label", t: "Labelling MDR-TB." },
      { id: "mono", t: "Macrolide monotherapy." }
    ],
    intro: "<p>A 66-year-old with <b>bronchiectasis and old TB</b>: chronic cough, weight loss; <b>AFB+ but Xpert−</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Past TB, bronchiectasis, symptoms", a: "<b>TB treated 15 years ago; bronchiectasis; cough and fatigue for a year; 5 kg weight loss.</b>", k: "key", min: 1, why: "Older patients with bronchiectasis or old TB get MAC lung disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, weight", a: "<b>Coarse crackles; thin.</b>", k: "key", min: 1, why: "Consistent with bronchiectasis plus chronic infection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum AFB + mycobacterial culture × 3, Xpert, CXR/CT", tier: 3, tat: 1440, a: "<b>AFB+ ×3; Xpert negative; culture: M. avium complex; fibronodular changes and thin-walled cavity.</b>", k: "key", why: "Culture identifies the species; Xpert is negative in NTM.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "AFB+, Xpert−. Interpretation?", sec: "ddx",
        teach: "AFB+, Xpert− → think NTM; culture gives the species. NTM may be mistaken for treatment failure or MDR-TB — discuss with TB programme.",
        options: [
          { t: "Probable NTM — mycobacterial culture and species ID; discuss with TB programme", ok: true, why: "Xpert detects M. tuberculosis only; NTM is AFB+ and Xpert−.", ref: "NTM chapter [1] (Merck); Bhutan note" },
          { t: "MDR-TB — start second-line drugs", ok: false, harm: 30, pit: "mdr-label", why: "Xpert−; NTM is commonly mislabelled as MDR-TB." },
          { t: "Restart first-line TB treatment", ok: false, harm: 20, why: "Identify the organism first." },
          { t: "Contaminant — ignore", ok: false, harm: 20, why: "Three positives with symptoms and cavity are disease." }
        ] },
      { type: "choose", tag: "Regimen", q: "MAC with a cavity. Regimen?", sec: "drugs",
        teach: "Lung MAC: azithromycin + ethambutol + rifampicin (three times weekly for nodular disease, daily ± amikacin for cavitary); duration ≥ 12 months. Clarithromycin never alone.",
        options: [
          { t: "Daily azithromycin + ethambutol + rifampicin ± amikacin, for ≥ 12 months", ok: true, why: "Cavitary disease needs daily three-drug therapy ± amikacin.", ref: "NTM chapter [1] (Merck)" },
          { t: "Clarithromycin alone", ok: false, harm: 30, pit: "mono", why: "Macrolide monotherapy breeds resistance." },
          { t: "Standard 6-month TB regimen", ok: false, harm: 20, why: "MAC needs a macrolide-based regimen for ≥ 12 months." },
          { t: "3 months of therapy", ok: false, harm: 20, why: "Treatment duration is ≥ 12 months." }
        ] },
      { type: "choose", tag: "Monitor", multi: true, q: "Monitoring — select all.", sec: "drugs",
        teach: "Ethambutol: vision checks (EXPERT OPINION); amikacin for cavitary/resistant.",
        options: [
          { t: "Vision checks on ethambutol", ok: true, why: "Ethambutol can damage the optic nerve.", ref: "NTM chapter (EXPERT OPINION)" },
          { t: "Repeat sputum cultures", ok: true, why: "Culture conversion guides duration." },
          { t: "Hearing and kidney checks if amikacin used", ok: true, why: "Aminoglycosides are ototoxic and nephrotoxic." },
          { t: "Isolate her family", ok: false, harm: 15, why: "NTM is environmental, not spread person to person." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>3-year-old</b> has a painless, violaceous neck node for 2 months; well; TB tests negative; culture grows NTM.</p>", q: "Treatment?", sec: "populations",
        teach: "Lymphadenitis: children 1–5; child node: excision.",
        options: [
          { t: "Surgical excision of the node", ok: true, why: "Excision is the treatment for NTM lymphadenitis in children.", ref: "NTM chapter [1] (Merck)" },
          { t: "Six months of TB drugs", ok: false, harm: 20, why: "Excision, not TB treatment." },
          { t: "Incision and drainage", ok: false, harm: 20, why: "Drainage leaves a chronic sinus." },
          { t: "Amoxicillin", ok: false, harm: 15, why: "Not effective against NTM." }
        ] },
      { type: "choose", tag: "HIV", q: "Advanced HIV, CD4 low, fever, weight loss, MAC in blood culture.", sec: "populations",
        teach: "Disseminated MAC late in HIV: clarithromycin + ethambutol; ART; suppression until immune recovery.",
        options: [
          { t: "Clarithromycin + ethambutol, start ART, continue until immune recovery", ok: true, why: "Listed regimen for disseminated MAC.", ref: "NTM chapter [1] (Merck)" },
          { t: "Clarithromycin alone", ok: false, harm: 25, pit: "mono", why: "A macrolide is never given alone." },
          { t: "Delay ART for a year", ok: false, harm: 25, why: "ART drives immune recovery." },
          { t: "Stop after 2 weeks", ok: false, harm: 20, why: "Suppression continues until immune recovery." }
        ] }
    ],
    debrief: `<ul><li><b>AFB+, Xpert−</b> → think NTM; culture for species.</li>
      <li><b>Don't label MDR-TB</b> — discuss with the TB programme.</li>
      <li><b>MAC lung:</b> azithromycin + ethambutol + rifampicin (± amikacin) ≥ 12 months; never macrolide alone.</li>
      <li><b>Child node → excise;</b> HIV disseminated → clarithro + ethambutol + ART.</li></ul>`
  });

  /* ===================== 3. Paragonimiasis ===================== */
  add({
    id: "paragonimus-crab-haemoptysis-afb-neg", chapter: "paragonimiasis", chapterTitle: "Paragonimiasis (Lung Fluke)",
    title: "Haemoptysis, TB negative, raw crabs", teaser: "A 30-year-old man from a village near the Indian border has coughed rusty sputum for 5 months. Three AFB smears and GeneXpert are negative; he was started on TB treatment anyway. He loves raw crab chutney. Eosinophils are 1.8.", specialty: "Infectious diseases", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Ask About Crabs", diagnosis: "Pulmonary paragonimiasis",
    patient: "Man, 30", setting: "Medical OPD, Samdrup Jongkhar",
    vitals: { T: "37.6 °C", SpO2: "96%", Eos: "1.8 ×10⁹/L", HR: "84" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Months of wrong TB treatment delay a simple cure." },
    objectives: [
      { t: "Suspect paragonimiasis", stages: [3] },
      { t: "Confirm and treat", stages: [4, 5] },
      { t: "Complications and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "tb-label", t: "Continuing TB treatment without evidence." },
      { id: "brain", t: "Missing cerebral disease." }
    ],
    intro: "<p>A 30-year-old with <b>5 months of rusty sputum</b>, <b>TB tests negative</b>, eats <b>raw crabs</b>; eosinophils <b>1.8</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, cough, chest pain", a: "<b>Raw crab chutney often; rusty sputum and chest pain for 5 months; 2 months of TB drugs with no change.</b>", k: "key", min: 1, why: "Raw crab plus chronic haemoptysis and failed TB therapy.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, neuro", a: "<b>Reduced breath sounds right base; neuro normal.</b>", k: "key", min: 1, why: "Effusion is common; check for brain involvement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum and stool for eggs, serology, CXR", tier: 3, tat: 1440, a: "<b>Paragonimus eggs in sputum; serology positive; nodular cystic shadows and small right effusion.</b>", k: "key", why: "Eggs or serology confirm.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "glance",
        teach: "Chronic cough with blood-stained sputum, chest pain or effusion, TB-negative sputum, in someone who eats raw crabs or crayfish = paragonimiasis. Endemic in north-east India; eosinophilia is a clue.",
        options: [
          { t: "Paragonimiasis", ok: true, why: "Raw crab, haemoptysis, eosinophilia, TB-negative.", ref: "Paragonimiasis chapter [1][3] (Merck; WHO)" },
          { t: "Smear-negative TB — continue treatment", ok: false, harm: 25, pit: "tb-label", why: "No microbiological evidence and no response; eggs found." },
          { t: "Lung cancer", ok: false, harm: 15, why: "Young, eosinophilia, eggs in sputum." },
          { t: "Bronchiectasis", ok: false, harm: 15, why: "Doesn't explain eosinophilia or eggs." }
        ] },
      { type: "choose", tag: "Treat", q: "Drug of choice?", sec: "drugs",
        teach: "Praziquantel 3 times daily for 2 days — drug of choice; weight-based dose per monograph. Triclabendazole alternative. Not on NEML 2025 — special procurement.",
        options: [
          { t: "Praziquantel three times daily for 2 days (weight-based)", ok: true, why: "Drug of choice for paragonimiasis.", ref: "Paragonimiasis chapter [1] (Merck)" },
          { t: "Continue TB drugs for 6 months", ok: false, harm: 25, pit: "tb-label", why: "TB drugs don't treat flukes." },
          { t: "Albendazole single dose", ok: false, harm: 15, why: "Not the recommended drug." },
          { t: "Praziquantel once only", ok: false, harm: 15, why: "Three times daily for 2 days." }
        ] },
      { type: "choose", tag: "TB drugs", q: "What about the TB treatment he started?", sec: "ddx",
        teach: "Pulmonary TB: AFB/GeneXpert positive. Before starting TB treatment — or when there is no response — ask about raw crabs.",
        options: [
          { t: "Review with the TB programme and stop if TB is not confirmed", ok: true, why: "Unnecessary TB drugs carry toxicity.", ref: "Paragonimiasis chapter; Bhutan note" },
          { t: "Continue both indefinitely", ok: false, harm: 20, pit: "tb-label", why: "There is no evidence of TB." },
          { t: "Switch to MDR-TB drugs", ok: false, harm: 30, why: "No evidence of TB at all." },
          { t: "Stop without telling the programme", ok: false, harm: 10, why: "Coordinate with the TB programme." }
        ] },
      { type: "choose", tag: "Brain", scene: "<p>His brother, also a crab eater, has <b>new seizures and weakness</b>; eosinophilia.</p>", q: "Treatment?", sec: "manage",
        teach: "Brain (ectopic): seizures, weakness. Cerebral: short course of glucocorticoids with praziquantel; extrapulmonary disease may need several courses.",
        options: [
          { t: "Praziquantel with a short course of steroids; may need several courses", ok: true, why: "Steroids reduce inflammation as flukes die in the brain.", ref: "Paragonimiasis chapter (Merck)" },
          { t: "Praziquantel alone", ok: false, harm: 20, pit: "brain", why: "Cerebral disease needs steroid cover." },
          { t: "Anticonvulsant only", ok: false, harm: 20, pit: "brain", why: "Treat the parasite as well as seizures." },
          { t: "TB meningitis regimen", ok: false, harm: 20, why: "This is not TB meningitis." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention — select all.", sec: "manage",
        teach: "Eat crabs and crayfish only well cooked; raw, salted, pickled or smoked crabs and raw crab extract transmit.",
        options: [
          { t: "Cook crabs and crayfish thoroughly", ok: true, why: "Cooking kills the larvae.", ref: "Paragonimiasis chapter (Merck; Singh 2012)" },
          { t: "Pickling or salting is not safe", ok: true, why: "Salted, pickled or smoked crabs still transmit." },
          { t: "Screen family members who share the food", ok: true, why: "Shared meals mean shared exposure." },
          { t: "Freezing makes raw crab safe", ok: false, harm: 10, why: "Only thorough cooking is recommended." }
        ] }
    ],
    debrief: `<ul><li><b>Chronic haemoptysis, TB-negative, raw crabs, eosinophilia</b> → paragonimiasis.</li>
      <li><b>Sputum/stool eggs, serology.</b></li>
      <li><b>Praziquantel TDS × 2 days;</b> steroids with it for cerebral disease.</li>
      <li><b>Stop unneeded TB drugs</b> with the programme; cook crabs.</li></ul>`
  });

  /* ===================== 4. Fascioliasis ===================== */
  add({
    id: "fasciola-watercress-ruq-eos", chapter: "fascioliasis", chapterTitle: "Fascioliasis (Liver Fluke)",
    title: "Big tender liver, eosinophils, watercress", teaser: "A 40-year-old woman from a cattle-farming village has weeks of right upper quadrant pain, fever, urticaria and a tender liver. Eosinophils 4.2. Stool is negative for eggs. She picks wild watercress from a stream where cattle graze.", specialty: "Infectious diseases / hepatology", hue: 105, level: 3, diff: 5, band: 6,
    badge: "Serology, Not Just Stool", diagnosis: "Acute fascioliasis",
    patient: "Woman, 40", setting: "Medical OPD, Bumthang",
    vitals: { T: "38.2 °C", HR: "96", Eos: "4.2 ×10⁹/L", ALT: "86 U/L" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Untreated flukes move to the bile ducts and cause cholangitis." },
    objectives: [
      { t: "Suspect fascioliasis", stages: [3] },
      { t: "Confirm", stages: [4] },
      { t: "Treat correctly", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "pzq", t: "Praziquantel for Fasciola." },
      { id: "stool-only", t: "Relying on stool eggs early." }
    ],
    intro: "<p>A 40-year-old with <b>RUQ pain, fever, tender liver</b> and <b>eosinophils 4.2</b>; eats <b>wild watercress</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, symptoms, timing", a: "<b>Eats raw watercress from a cattle-grazed stream; 6 weeks RUQ pain, fever, itchy hives, weight loss.</b>", k: "key", min: 1, why: "Raw water plants from grazed areas plus acute hepatic symptoms.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Liver, skin", a: "<b>Tender enlarged liver; urticaria; not jaundiced.</b>", k: "key", min: 1, why: "Acute phase features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fasciola serology, stool eggs, ultrasound", tier: 3, tat: 1440, a: "<b>Serology positive; stool negative; ultrasound: small hypoechoic tracks in liver.</b>", k: "key", why: "Eggs appear only 3–4 months after infection; serology is positive earlier.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "glance",
        teach: "RUQ pain, big tender liver, fever and eosinophilia in someone who eats watercress or raw water plants = fascioliasis. Exclude parasites before diagnosing HES.",
        options: [
          { t: "Acute fascioliasis", ok: true, why: "Watercress, tender liver, fever, eosinophilia.", ref: "Fascioliasis chapter [1] (Merck)" },
          { t: "Hypereosinophilic syndrome — start steroids", ok: false, harm: 25, why: "Exclude parasites before diagnosing HES." },
          { t: "Amoebic liver abscess", ok: false, harm: 15, why: "Eosinophilia and watercress point to Fasciola." },
          { t: "Viral hepatitis", ok: false, harm: 15, why: "Doesn't explain eosinophilia." }
        ] },
      { type: "choose", tag: "Confirm", q: "Stool negative. Rule it out?", sec: "invest",
        teach: "Do Fasciola serology as well as stool for eggs — eggs appear only 3–4 months after infection.",
        options: [
          { t: "No — serology is positive; eggs appear only after 3–4 months", ok: true, why: "Early stool is often negative.", ref: "Fascioliasis chapter [1] (Merck)" },
          { t: "Yes — negative stool excludes it", ok: false, harm: 25, pit: "stool-only", why: "Eggs are absent in the acute phase." },
          { t: "Liver biopsy needed", ok: false, harm: 15, why: "Serology suffices; no biopsy needed." },
          { t: "Repeat stool weekly before treating", ok: false, harm: 15, pit: "stool-only", why: "Serology already confirms." }
        ] },
      { type: "choose", tag: "Treat", q: "Drug?", sec: "drugs",
        teach: "Triclabendazole: 2 doses 12 hours apart, with food, for ≥ 6 years (WHO-recommended; donation programme). Praziquantel not recommended — high failure rate. Nitazoxanide limited data.",
        options: [
          { t: "Triclabendazole, 2 doses 12 h apart with food (via WHO donation)", ok: true, why: "WHO-recommended treatment.", ref: "Fascioliasis chapter [1][2] (Merck; WHO)" },
          { t: "Praziquantel", ok: false, harm: 25, pit: "pzq", why: "Praziquantel has a high failure rate in fascioliasis." },
          { t: "Albendazole", ok: false, harm: 15, why: "Not the recommended drug." },
          { t: "Steroids alone", ok: false, harm: 20, why: "Steroids do not kill the fluke." }
        ] },
      { type: "choose", tag: "Chronic", scene: "<p>Months later another patient has <b>jaundice, fever and rigors</b>; ultrasound shows a dilated common bile duct with flukes.</p>", q: "Management?", sec: "manage",
        teach: "Chronic: cholangitis, obstructive jaundice, pancreatitis. ERCP for biliary obstruction or cholangitis.",
        options: [
          { t: "Treat cholangitis, ERCP for obstruction, plus triclabendazole", ok: true, why: "ERCP clears obstruction; triclabendazole kills the fluke.", ref: "Fascioliasis chapter (Merck)" },
          { t: "Antibiotics only", ok: false, harm: 20, why: "The bile duct obstruction remains." },
          { t: "Praziquantel and discharge", ok: false, harm: 25, pit: "pzq", why: "Wrong drug and untreated obstruction." },
          { t: "Cholecystectomy", ok: false, harm: 15, why: "Flukes are in the bile duct." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention and special groups — select all.", sec: "populations",
        teach: "Do not eat raw watercress or water plants from areas grazed by sheep or cattle. Children under 6: Merck regimen is for ≥ 6 years — specialist.",
        options: [
          { t: "No raw watercress/water plants from grazed areas", ok: true, why: "Cysts on plants transmit infection.", ref: "Fascioliasis chapter (Merck)" },
          { t: "Specialist advice for children under 6", ok: true, why: "The regimen is described for ≥ 6 years." },
          { t: "Ask about water plants in unexplained eosinophilia", ok: true, why: "Bhutan note for livestock-farming areas." },
          { t: "Washing watercress makes it safe", ok: false, harm: 10, why: "Avoid raw plants from grazed areas." }
        ] }
    ],
    debrief: `<ul><li><b>RUQ pain + tender liver + fever + eosinophilia + watercress</b> → fascioliasis.</li>
      <li><b>Serology,</b> not just stool (eggs only after 3–4 months).</li>
      <li><b>Triclabendazole</b> 2 doses 12 h apart — <b>not praziquantel</b>.</li>
      <li><b>ERCP</b> for biliary obstruction.</li></ul>`
  });

  /* ===================== 5. Q fever ===================== */
  add({
    id: "qfever-yak-herder-valve", chapter: "q-fever", chapterTitle: "Q Fever (Coxiella burnetii)",
    title: "Yak herder with fever, no rash", teaser: "A 44-year-old yak herder helped with calving three weeks ago. Now he has fever to 40, a severe headache, dry cough and a tender liver. No rash. He had rheumatic fever as a child and has a murmur. Treat the fever — and protect the valve.", specialty: "Infectious diseases", hue: 70, level: 3, diff: 5, band: 6,
    badge: "Ask About the Valve", diagnosis: "Acute Q fever in a patient with valve disease",
    patient: "Man, 44", setting: "District hospital, Bumthang",
    vitals: { T: "40.0 °C", HR: "102", SpO2: "95%", ALT: "142 U/L" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Doxycycline works best if started within 3 days." },
    objectives: [
      { t: "Recognise Q fever", stages: [3] },
      { t: "Treat by group", stages: [4, 5, 6] },
      { t: "Prevent endocarditis", stages: [7] }
    ],
    pitfalls: [
      { id: "valve", t: "Not asking about valve disease." },
      { id: "dose", t: "Doxycycline dose error." }
    ],
    intro: "<p>A yak herder <b>3 weeks after calving</b> has <b>fever, headache, dry cough, tender liver</b>, no rash; known <b>murmur</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Animal exposure, raw milk, heart", a: "<b>Helped yak and cattle calving 3 weeks ago; drinks raw milk; rheumatic fever as a child.</b>", k: "key", min: 1, why: "Animal birth products and raw milk transmit Coxiella; valve disease is the danger.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, chest, liver, heart", a: "<b>No rash or eschar; basal crackles; tender liver; mitral regurgitation murmur.</b>", k: "key", min: 1, why: "No rash (unlike rickettsia); pneumonitis, hepatitis and a damaged valve.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Serology (phase II IgG) + PCR, LFT, CXR", tier: 3, tat: 1440, a: "<b>PCR positive; phase II IgG rising; ALT 142; patchy infiltrates.</b>", k: "key", why: "PCR early and phase II serology confirm acute Q fever.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Fever with pneumonia or hepatitis in someone who handles cattle, sheep or goats — and no rash — think Q fever. Onset 2–3 weeks after exposure.",
        options: [
          { t: "Acute Q fever", ok: true, why: "Animal birthing exposure, fever, pneumonitis, hepatitis, no rash.", ref: "Q fever chapter [2] (Merck)" },
          { t: "Scrub typhus", ok: false, harm: 15, why: "No eschar; animal birthing exposure fits Q fever." },
          { t: "Viral hepatitis", ok: false, harm: 15, why: "Pneumonitis and exposure fit Q fever." },
          { t: "Brucellosis only", ok: false, harm: 10, why: "PCR confirms Coxiella, not Brucella." }
        ] },
      { type: "choose", tag: "Adult", q: "Treatment?", sec: "drugs",
        teach: "Acute adult: doxycycline 100 mg 12-hourly for 14 days — most effective if started within 3 days (CDC).",
        options: [
          { t: "Doxycycline 100 mg 12-hourly for 14 days, started now", ok: true, why: "CDC regimen; start early.", ref: "Q fever chapter [3] (CDC)" },
          { t: "Doxycycline 1000 mg 12-hourly", ok: false, harm: 30, pit: "dose", why: "Tenfold error: the dose is 100 mg." },
          { t: "Amoxicillin", ok: false, harm: 20, why: "Beta-lactams don't treat Coxiella." },
          { t: "Wait for serology to convert", ok: false, harm: 20, why: "Start within 3 days of symptoms if possible." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>His <b>10-year-old son, 30 kg</b>, has the same illness.</p>", q: "Dose?", sec: "populations",
        teach: "Children: doxycycline 2.2 mg/kg (max 100 mg) 12-hourly — 14 days if ≥ 8 years or high risk. 30 kg → 66 mg 12-hourly.",
        options: [
          { t: "Doxycycline 66 mg 12-hourly for 14 days (2.2 mg/kg)", ok: true, why: "2.2 mg/kg × 30 kg = 66 mg, under the 100 mg max.", ref: "Q fever chapter (CDC)" },
          { t: "Doxycycline 660 mg 12-hourly", ok: false, harm: 30, pit: "dose", why: "Tenfold over-dose: 66 mg." },
          { t: "Doxycycline 6.6 mg", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: 66 mg." },
          { t: "Avoid doxycycline in all children", ok: false, harm: 20, why: "CDC recommends doxycycline in children." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "His wife, 20 weeks pregnant, is also unwell with Q fever.", sec: "populations",
        teach: "Pregnancy: cotrimoxazole 160/800 mg 12-hourly until 32 weeks; specialist after (CDC).",
        options: [
          { t: "Cotrimoxazole 160/800 mg 12-hourly until 32 weeks; specialist", ok: true, why: "This is the CDC pregnancy regimen.", ref: "Q fever chapter (CDC)" },
          { t: "Doxycycline 14 days", ok: false, harm: 15, why: "Cotrimoxazole is the pregnancy regimen." },
          { t: "No treatment in pregnancy", ok: false, harm: 25, why: "Treatment is recommended." },
          { t: "Cotrimoxazole 1600/8000 mg", ok: false, harm: 30, pit: "dose", why: "Tenfold error: 160/800 mg." }
        ] },
      { type: "choose", tag: "Valve", multi: true, q: "His rheumatic valve — select all.", sec: "manage",
        teach: "~40% with valve disease get endocarditis. Ask about valve disease, aneurysm, grafts — echo and serology follow-up for those at risk. Chronic endocarditis: doxycycline + hydroxychloroquine ≥ 18 months.",
        options: [
          { t: "Echocardiography", ok: true, why: "Baseline and to look for endocarditis.", ref: "Q fever chapter (Merck)" },
          { t: "Serology follow-up to detect persistent infection", ok: true, why: "~40% with valve disease develop endocarditis." },
          { t: "If endocarditis: doxycycline + hydroxychloroquine ≥ 18 months", ok: true, why: "CDC regimen for chronic endocarditis." },
          { t: "No follow-up after 14 days", ok: false, harm: 25, pit: "valve", why: "Valve patients need follow-up." }
        ] }
    ],
    debrief: `<ul><li><b>Animal birthing exposure + fever + pneumonitis/hepatitis, no rash</b> → Q fever.</li>
      <li><b>Doxycycline 100 mg 12-hourly × 14 days</b>; child 2.2 mg/kg (max 100 mg).</li>
      <li><b>Pregnancy:</b> cotrimoxazole 160/800 mg 12-hourly to 32 weeks.</li>
      <li><b>Valve disease:</b> echo + serology follow-up (~40% endocarditis).</li></ul>`
  });
})();
