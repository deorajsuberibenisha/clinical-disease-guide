/* Clinical Quest cases, set 48 (17 Dec 2026): district hospital cases (band 3) —
   spontaneous bacterial peritonitis, lower GI bleeding, tuberculous pericardial tamponade,
   adolescent pneumothorax, beriberi outbreak in a monastic school.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. SBP ===================== */
  add({
    id: "sbp-wangdue", chapter: "sbp-adult", chapterTitle: "Spontaneous Bacterial Peritonitis (SBP)",
    title: "Just a bit drowsy", teaser: "A man with alcohol-related cirrhosis and tense ascites is 'just a bit drowsy' with a low-grade fever. No belly pain. A green needle and a syringe will tell you why.", specialty: "Gastroenterology", hue: 95, level: 3, diff: 3, band: 3,
    badge: "Tap Everyone", diagnosis: "Spontaneous bacterial peritonitis",
    patient: "Man, 52 years, 70 kg", setting: "District hospital, Wangdue",
    vitals: { Temp: "37.9 °C", Pulse: "98", BP: "102/64", RR: "18" }, start: 50, target: 79,
    objectives: [
      { t: "Tap the ascites and diagnose SBP", stages: [3] },
      { t: "Antibiotic plus albumin by weight", stages: [4] },
      { t: "Protect the kidneys and prevent recurrence", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "no-tap", t: "Not tapping the ascites." },
      { id: "dose-error", t: "Albumin dose errors." },
      { id: "keep-nephrotoxin", t: "Continuing diuretics or NSAIDs during kidney injury." }
    ],
    intro: "<p>A 52-year-old (70 kg) with <b>alcohol-related cirrhosis and tense ascites</b> has become <b>drowsy</b> with a temperature of 37.9 °C. He has no abdominal pain.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines", a: "<b>Spironolactone, furosemide, propranolol; ibuprofen for back pain.</b>", k: "key", why: "Diuretics, beta-blocker and NSAID matter in SBP.", sec: "manage" },
        { t: "Previous SBP", a: "None.", k: "ok", why: "Secondary prophylaxis.", sec: "manage" },
        { t: "Bleeding, black stool", a: "None.", k: "ok", why: "Variceal bleed.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Tense ascites; mild diffuse tenderness.</b>", k: "key", why: "SBP is often silent.", sec: "glance" },
        { t: "Mental state", a: "<b>Drowsy, flapping tremor.</b>", k: "key", why: "Encephalopathy triggered by infection.", sec: "glance" },
        { t: "BP, urine", a: "MAP 77; little urine today.", k: "ok", why: "Kidney injury.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Diagnostic ascitic tap", tier: 1, tat: 30, a: "<b>White cells 800/mm³, 70% neutrophils (560/mm³).</b>", k: "key", why: "Neutrophils > 250 = SBP.", sec: "glance" },
        { t: "Blood-culture bottles inoculated at bedside", tier: 2, tat: 2880, a: "Done.", k: "key", why: "Improves yield.", sec: "glance" },
        { t: "Creatinine", tier: 2, tat: 60, a: "<b>168 µmol/L (baseline 90).</b>", k: "key", why: "AKI.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Ascitic neutrophils 560/mm³, no surgical source.", sec: "glance",
        teach: "SBP: ascitic neutrophils > 250/mm³, no surgical source. Often silent — confusion, AKI or 'just worse'. Tap every admitted patient with cirrhosis and ascites, and whenever they deteriorate.",
        options: [
          { t: "Spontaneous bacterial peritonitis", ok: true, why: "Neutrophils above 250/mm³ with no surgical source.", ref: "Chapter" },
          { t: "Hepatic encephalopathy only — lactulose", ok: false, harm: 25, pit: "no-tap", why: "Infection is the trigger; it needs antibiotics." },
          { t: "Secondary peritonitis — laparotomy", ok: false, harm: 15, why: "No perforation or abscess." },
          { t: "Alcohol withdrawal", ok: false, harm: 15, why: "The ascitic tap shows infection." }
        ] },
      { type: "choose", tag: "Treat", q: "70 kg. Orders?", sec: "manage", heal: 15,
        teach: "Ceftriaxone IV (1–2 g daily) at least 5 days and until neutrophils < 250; albumin 1.5 g/kg on day 1 (70 kg → 105 g) and 1 g/kg on day 3 (70 g) — reduces hepatorenal syndrome and death.",
        options: [
          { t: "Ceftriaxone 2 g IV daily for at least 5 days, albumin 105 g today and 70 g on day 3", ok: true, why: "Albumin cuts hepatorenal syndrome and death.", ref: "Chapter; EASL" },
          { t: "Albumin 1,050 g", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 1.5 g/kg is 105 g." },
          { t: "Antibiotics without albumin", ok: false, harm: 15, why: "Albumin is part of treatment." },
          { t: "Oral amoxicillin at home", ok: false, harm: 25, why: "IV treatment in hospital." }
        ] },
      { type: "choose", tag: "Kidneys", q: "Creatinine 168. His other medicines?", sec: "manage",
        teach: "Stop diuretics and nephrotoxins (NSAIDs) during AKI; hold beta-blockers if MAP < 65; repeat the tap at 48 h if not improving.",
        options: [
          { t: "Stop diuretics and ibuprofen; hold propranolol if MAP falls below 65; repeat tap at 48 h if not improving", ok: true, why: "Protects kidneys during infection.", ref: "Chapter" },
          { t: "Increase furosemide for ascites", ok: false, harm: 20, pit: "keep-nephrotoxin", why: "More diuretic worsens kidney injury." },
          { t: "Continue ibuprofen", ok: false, harm: 20, pit: "keep-nephrotoxin", why: "NSAIDs worsen AKI in cirrhosis." },
          { t: "Large-volume tap without albumin", ok: false, harm: 15, why: "That risks precipitating kidney failure." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does SBP happen?", sec: "patho",
        teach: "Portal hypertension → leaky gut and bacterial translocation; weak immunity and low ascitic protein (complement) → infection → sepsis, hepatorenal syndrome, encephalopathy.",
        options: [
          { t: "Gut bacteria cross a congested gut wall into protein-poor ascites with weak defences", ok: true, why: "Explains prophylaxis in high-risk patients.", ref: "Chapter" },
          { t: "A perforated bowel", ok: false, why: "That's secondary peritonitis." },
          { t: "Dirty needles", ok: false, why: "It is translocation from the gut." },
          { t: "Alcohol kills bacteria", ok: false, why: "That is not the mechanism at all." }
        ] },
      { type: "choose", tag: "Prevent", q: "Recovered. Discharge plan?", sec: "manage",
        teach: "After SBP: long-term ciprofloxacin (500 mg daily) or norfloxacin (400 mg daily) while ascites persists — recurs in up to 70% within a year. Primary prophylaxis only for high risk (protein ≤ 15 g/L, Child–Pugh > 9, MELD > 16). Alcohol cessation.",
        options: [
          { t: "Long-term ciprofloxacin 500 mg daily, alcohol cessation support, review diuretics", ok: true, why: "SBP recurs in up to 70% within a year.", ref: "Chapter; NICE" },
          { t: "No prophylaxis", ok: false, harm: 20, why: "Recurrence is common without prophylaxis." },
          { t: "Resume ibuprofen", ok: false, harm: 15, pit: "keep-nephrotoxin", why: "Avoid NSAIDs in cirrhosis." },
          { t: "Ciprofloxacin 5 g daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 500 mg." }
        ] }
    ],
    debrief: `<ul><li><b>Tap everyone</b> with cirrhosis and ascites admitted or deteriorating — SBP is often silent.</li>
      <li><b>SBP:</b> ascitic neutrophils &gt; 250/mm³; inoculate culture bottles at the bedside.</li>
      <li><b>Treat:</b> ceftriaxone ≥ 5 days + albumin 1.5 g/kg day 1 and 1 g/kg day 3.</li>
      <li><b>Stop diuretics/NSAIDs</b> in AKI; long-term ciprofloxacin after an episode.</li></ul>`
  });

  /* ===================== 2. Lower GI bleed ===================== */
  add({
    id: "lgib-trashigang", chapter: "lgib-adult", chapterTitle: "Lower GI Bleeding — Adults",
    title: "Maroon stools on aspirin", teaser: "A 72-year-old on aspirin after a stroke has passed three large maroon stools with clots. Should you stop his aspirin? Give tranexamic acid? Transfuse? Each answer has evidence.", specialty: "Gastroenterology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Shock Index, Not Saline", diagnosis: "Significant lower GI bleeding (probable diverticular)",
    patient: "Man, 72 years", setting: "District hospital, Trashigang",
    vitals: { Pulse: "104", BP: "110/68", RR: "18", SpO2: "96%" }, start: 50, target: 49,
    objectives: [
      { t: "Assess severity", stages: [3] },
      { t: "Resuscitate with evidence-based choices", stages: [4] },
      { t: "Antithrombotics and when to look higher", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "txa-lgib", t: "Tranexamic acid for GI bleeding." },
      { id: "stop-secondary", t: "Stopping secondary-prevention aspirin unnecessarily." },
      { id: "over-transfuse", t: "Transfusing above the threshold." }
    ],
    intro: "<p>A 72-year-old on <b>aspirin after a stroke</b> has passed <b>three large maroon stools with clots</b> today. He had a similar episode a year ago.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Why aspirin?", a: "<b>Stroke 2 years ago.</b>", k: "key", why: "Secondary prevention — continue if possible.", sec: "manage" },
        { t: "Black stool, vomiting blood, ulcer history", a: "None.", k: "key", why: "Upper source.", sec: "glance" },
        { t: "Weight loss, bowel habit change", a: "None.", k: "ok", why: "Cancer.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse, BP", a: "<b>104, 110/68 — shock index 0.95.</b>", k: "key", why: "Over 1 is unstable.", sec: "glance" },
        { t: "Rectal exam", a: "<b>Maroon blood; no mass.</b>", k: "key", why: "Confirms; rectal cancer.", sec: "glance" },
        { t: "Abdomen", a: "Soft, non-tender.", k: "ok", why: "Ischaemic colitis.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, urea, crossmatch", tier: 2, tat: 30, a: "<b>Hb 9.8 g/dL; urea normal.</b>", k: "key", why: "High urea suggests an upper source.", sec: "manage" },
        { t: "Clotting", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Coagulopathy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Severity", q: "Shock index 0.95, Hb 9.8, normal urea.", sec: "glance",
        teach: "Shock index (HR ÷ SBP) > 1 = unstable: CT angiography and think upper source (1 in 10–15 with brisk haematochezia and shock). Stable: Oakland score ≤ 8 → outpatient colonoscopy; > 8 → admit, colonoscopy next list.",
        options: [
          { t: "Significant but currently stable bleed (shock index < 1) — admit, Oakland > 8", ok: true, why: "Age, bleeding and Hb put him over 8.", ref: "BSG; chapter" },
          { t: "Haemorrhoids — discharge", ok: false, harm: 25, why: "Maroon stools with clots at 72 need admission." },
          { t: "Unstable — straight to theatre", ok: false, harm: 15, why: "Shock index under 1; surgery is last resort." },
          { t: "Upper GI bleed certain", ok: false, why: "Normal urea, no melaena; less likely." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "Orders?", sec: "manage", heal: 15,
        teach: "Two large-bore cannulas; crystalloid for hypotension; crossmatch; restrictive transfusion Hb < 7 (< 8 with cardiovascular disease — his stroke counts); no tranexamic acid (HALT-IT: no fewer deaths, more VTE).",
        options: [
          { t: "Two cannulas, crossmatch, transfuse if Hb < 8 (cardiovascular disease), no tranexamic acid", ok: true, why: "Evidence-based thresholds and no TXA.", ref: "HALT-IT; BSG" },
          { t: "Tranexamic acid 1 g IV", ok: false, harm: 20, pit: "txa-lgib", why: "HALT-IT: no benefit, more clots." },
          { t: "Transfuse to Hb 12", ok: false, harm: 15, pit: "over-transfuse", why: "Restrictive thresholds are safer." },
          { t: "No IV access yet", ok: false, harm: 20, why: "He may rebleed heavily at any time." }
        ] },
      { type: "choose", tag: "Aspirin", q: "His aspirin for secondary stroke prevention?", sec: "manage",
        teach: "Aspirin for primary prevention: stop and don't restart. For secondary prevention (stroke, MI, PAD): continue if possible; stop briefly only for life-threatening bleeding; restart as soon as haemostasis is achieved.",
        options: [
          { t: "Continue it if possible — it's secondary prevention; restart promptly if paused", ok: true, why: "Stopping raises stroke risk.", ref: "BSG; chapter" },
          { t: "Stop permanently", ok: false, harm: 20, pit: "stop-secondary", why: "He had a stroke — secondary prevention." },
          { t: "Add clopidogrel", ok: false, harm: 20, why: "Adding clopidogrel increases bleeding." },
          { t: "Give platelets routinely", ok: false, harm: 10, why: "Routine platelets are not indicated." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does maroon blood with shock make you think upward?", sec: "patho",
        teach: "About 1 in 10–15 with brisk haematochezia and shock bleed from the stomach or duodenum — blood moves fast enough not to turn black; a high urea supports an upper source.",
        options: [
          { t: "A brisk upper GI bleed can rush through without turning black", ok: true, why: "So endoscopy first when unstable.", ref: "Chapter" },
          { t: "Colon bleeds are always black", ok: false, why: "Colon bleeds are red or maroon." },
          { t: "It never happens", ok: false, harm: 10, why: "About 1 in 10–15 such bleeds do." },
          { t: "Only in children", ok: false, why: "This applies to adults too." }
        ] },
      { type: "choose", tag: "Rebleed", scene: "<p><b>Night</b>: a large rebleed; pulse 126, BP 92/60 (shock index 1.4).</p>", vitals: { Pulse: "126", BP: "92/60" }, q: "Now?", sec: "manage",
        teach: "Unstable (shock index > 1) after resuscitation: CT angiography → embolisation where available; upper endoscopy first if an upper source is likely; surgery only for uncontrolled bleeding with a localised source. Transfer to a referral hospital.",
        options: [
          { t: "Resuscitate with blood, urgent transfer for CT angiography (and endoscopy to exclude an upper source)", ok: true, why: "Locates the bleed for targeted control.", ref: "BSG; chapter" },
          { t: "Blind colectomy here", ok: false, harm: 25, why: "Surgery needs a localised source." },
          { t: "Tranexamic acid", ok: false, harm: 20, pit: "txa-lgib", why: "No benefit in GI bleeding." },
          { t: "Colonoscopy tomorrow after prep", ok: false, harm: 20, why: "He is unstable — image now." }
        ] }
    ],
    debrief: `<ul><li><b>Shock index</b> &gt; 1 = unstable → CT angiography; consider an upper source.</li>
      <li><b>Stable:</b> Oakland ≤ 8 outpatient colonoscopy; &gt; 8 admit.</li>
      <li><b>Transfuse</b> at Hb &lt; 7 (&lt; 8 with cardiovascular disease); <b>no tranexamic acid</b> (HALT-IT).</li>
      <li><b>Aspirin:</b> stop primary prevention; continue secondary.</li></ul>`
  });

  /* ===================== 3. TB pericardial tamponade ===================== */
  add({
    id: "tb-pericarditis-samtse", chapter: "pericarditis-adult", chapterTitle: "Pericarditis & Pericardial Effusion",
    title: "A big globular heart", teaser: "Six weeks of fever, night sweats and worsening breathlessness. His neck veins are up, his heart sounds are quiet and his BP is falling. In Bhutan, think TB — and drain it now.", specialty: "Cardiology", hue: 345, level: 3, diff: 3, band: 3,
    badge: "Drain the Sac", diagnosis: "Tuberculous pericardial effusion with tamponade",
    patient: "Man, 38 years", setting: "District hospital, Samtse",
    vitals: { Pulse: "118", BP: "96/70", RR: "26", Temp: "37.9 °C" }, start: 45, target: 50,
    objectives: [
      { t: "Recognise tamponade", stages: [3] },
      { t: "Pericardiocentesis and support", stages: [4] },
      { t: "Treat TB and viral pericarditis correctly", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "diuretic-tamponade", t: "Diuretics or vasodilators in tamponade." },
      { id: "steroid-first", t: "Steroids before TB and pus are excluded." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 38-year-old has had <b>6 weeks of fever, night sweats and increasing breathlessness</b>. Today he can't lie flat.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "TB contacts, weight loss", a: "<b>Lost 6 kg; uncle had TB.</b>", k: "key", why: "TB is the leading cause of large effusions in Bhutan.", sec: "overview" },
        { t: "HIV test", a: "Never tested.", k: "key", why: "Test in TB pericarditis.", sec: "manage" },
        { t: "Chest pain pattern", a: "Dull ache.", k: "ok", why: "Pericarditis.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "JVP, heart sounds", a: "<b>JVP raised; quiet heart sounds.</b>", k: "key", why: "Effusion with tamponade.", sec: "glance" },
        { t: "Pulsus paradoxus", a: "<b>BP drops 18 mmHg on inspiration.</b>", k: "key", why: "Tamponade sign.", sec: "glance" },
        { t: "Chest", a: "Clear lungs.", k: "ok", why: "Distinguish from heart failure.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Large globular heart.</b>", k: "key", why: "Big effusion.", sec: "glance" },
        { t: "Bedside echo", tier: 2, tat: 15, a: "<b>Large effusion; right ventricular collapse.</b>", k: "key", why: "Confirms tamponade.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 5, a: "Low voltage, tachycardia.", k: "ok", why: "Effusion.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Low BP, raised JVP, quiet heart, pulsus paradoxus, RV collapse.", sec: "glance",
        teach: "Tamponade: low BP, raised JVP, pulsus paradoxus — pericardiocentesis now. In TB-endemic Bhutan, large effusions are possible TB.",
        options: [
          { t: "Pericardial tamponade, probably tuberculous", ok: true, why: "Classic signs with a TB history.", ref: "ESC 2015; chapter" },
          { t: "Heart failure — furosemide", ok: false, harm: 30, pit: "diuretic-tamponade", why: "Diuretics worsen tamponade." },
          { t: "Pneumonia", ok: false, harm: 15, why: "Clear lungs; globular heart." },
          { t: "Viral pericarditis — ibuprofen home", ok: false, harm: 25, why: "Tamponade is an emergency." }
        ] },
      { type: "choose", tag: "Drain", q: "BP 88/64 and falling. Now?", sec: "manage", heal: 15,
        teach: "Immediate pericardiocentesis (removing even a little fluid saves life) — echo-guided, subxiphoid, with ECG monitoring; catheter until drainage < 25–50 mL/day. While preparing, an IV fluid bolus may help briefly; avoid diuretics and vasodilators. Send fluid for Xpert Ultra.",
        options: [
          { t: "Echo-guided subxiphoid pericardiocentesis now with monitoring; brief fluid bolus while preparing; fluid for Xpert Ultra", ok: true, why: "Relieves tamponade and finds the cause.", ref: "ESC 2015; chapter" },
          { t: "Furosemide and nitrate", ok: false, harm: 30, pit: "diuretic-tamponade", why: "Drops filling pressure — collapse." },
          { t: "Prednisolone first", ok: false, harm: 20, pit: "steroid-first", why: "Drain first; exclude TB and pus." },
          { t: "Transfer 6 hours without draining", ok: false, harm: 25, why: "He may arrest en route undrained." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does fluid around the heart drop the BP?", sec: "patho",
        teach: "Pericardial pressure exceeds filling pressure → the right heart can't fill → falling output; inspiration worsens left filling (pulsus paradoxus).",
        options: [
          { t: "Pressure in the sac stops the heart filling, so output falls", ok: true, why: "Explains drainage and avoiding diuretics.", ref: "Chapter" },
          { t: "The heart muscle is weak", ok: false, why: "Cardiac filling is the problem." },
          { t: "Blood loss", ok: false, why: "It is compression, not blood loss." },
          { t: "Infection toxins", ok: false, why: "It is mechanical compression." }
        ] },
      { type: "choose", tag: "TB", q: "Xpert positive. Treatment?", sec: "manage",
        teach: "Tuberculous pericarditis: 2HRZE/4HR (national TB guideline); drain large effusions; HIV test.",
        options: [
          { t: "2HRZE/4HR per national TB guideline, HIV test, contact screening", ok: true, why: "Standard six-month regimen.", ref: "Bhutan NTP; chapter" },
          { t: "Ibuprofen and colchicine only", ok: false, harm: 25, why: "TB needs antituberculosis treatment." },
          { t: "Two weeks of antibiotics", ok: false, harm: 20, why: "Not a bacterial pericarditis." },
          { t: "No HIV test", ok: false, harm: 10, why: "HIV testing is recommended." }
        ] },
      { type: "choose", tag: "Viral", scene: "<p><b>Another patient</b>, 60 kg: sharp chest pain better sitting forward, rub, widespread concave ST elevation; no effusion, afebrile.</p>", q: "Treatment?", sec: "manage",
        teach: "Viral/idiopathic: ibuprofen 600–800 mg every 6–8 h (with omeprazole) until pain and CRP settle, then taper; plus colchicine 3 months — 0.5 mg once daily at ≤ 70 kg (twice daily over 70 kg) — halves recurrence (ICAP); avoid strenuous exercise.",
        options: [
          { t: "Ibuprofen 600–800 mg 6–8-hourly with omeprazole plus colchicine 0.5 mg once daily for 3 months; rest", ok: true, why: "Colchicine halves recurrence.", ref: "ESC 2015; ICAP" },
          { t: "Prednisolone 60 mg", ok: false, harm: 20, pit: "steroid-first", why: "Steroids raise recurrence; second line." },
          { t: "Colchicine 5 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.5 mg." },
          { t: "Thrombolysis for ST elevation", ok: false, harm: 30, why: "Concave widespread ST with PR depression is pericarditis." }
        ] }
    ],
    debrief: `<ul><li><b>Tamponade:</b> low BP, raised JVP, quiet heart, pulsus paradoxus → pericardiocentesis now; no diuretics.</li>
      <li><b>Large effusions in Bhutan:</b> think TB — Xpert Ultra, 2HRZE/4HR, HIV test.</li>
      <li><b>Viral:</b> ibuprofen + colchicine 3 months; steroids only if NSAIDs fail, after TB excluded.</li></ul>`
  });

  /* ===================== 4. Adolescent pneumothorax ===================== */
  add({
    id: "psp-paro-teen", chapter: "pneumothorax-child", chapterTitle: "Pneumothorax — children and newborns",
    title: "Chest pain at football", teaser: "A tall, thin 15-year-old felt sudden chest pain playing football. He's talking in full sentences with SpO₂ 98%. The X-ray rim is 2.5 cm. Does he need a tube?", specialty: "Paediatrics", hue: 195, level: 3, diff: 3, band: 3,
    badge: "Treat the Child, Not the Film", diagnosis: "Primary spontaneous pneumothorax (adolescent)",
    patient: "Boy, 15 years, 50 kg", setting: "District hospital, Paro",
    vitals: { HR: "92", RR: "18", SpO2: "98%", BP: "118/72" }, start: 55, target: 49,
    objectives: [
      { t: "Classify the pneumothorax", stages: [3] },
      { t: "Manage by symptoms", stages: [4] },
      { t: "Recognise tension and newborn air leak", stages: [6] }
    ],
    pitfalls: [
      { id: "xray-first-tension", t: "Waiting for an X-ray in tension pneumothorax." },
      { id: "over-treat", t: "Drain for a minimally symptomatic pneumothorax." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A <b>tall, thin 15-year-old</b> (50 kg) felt sudden left chest pain while playing football. He has no asthma.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Breathlessness", a: "<b>Mild; talks in full sentences.</b>", k: "key", why: "Symptoms guide treatment.", sec: "manage" },
        { t: "Asthma, lung disease, smoking", a: "None.", k: "key", why: "Primary vs secondary.", sec: "overview" },
        { t: "Previous episodes", a: "None.", k: "ok", why: "Recurrence.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>Reduced breath sounds left; trachea central.</b>", k: "key", why: "Not tension.", sec: "glance" },
        { t: "SpO₂, BP", a: "98%; 118/72.", k: "key", why: "Stable.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Left pneumothorax, 2.5 cm rim.</b>", k: "key", why: "Size and side.", sec: "glance" }
      ] },
      { type: "choose", tag: "Type", q: "Tall thin teen, no lung disease, stable.", sec: "overview",
        teach: "Adolescent primary spontaneous pneumothorax: ruptured apical blebs; tall, thin, male, smoking — managed much like young adults. Secondary (asthma, CF, TB) → lower threshold for drain.",
        options: [
          { t: "Primary spontaneous pneumothorax, stable", ok: true, why: "No lung disease, stable observations.", ref: "BTS 2023; chapter" },
          { t: "Tension pneumothorax", ok: false, harm: 15, why: "Trachea central, BP and SpO₂ normal." },
          { t: "Secondary pneumothorax", ok: false, why: "No underlying lung disease." },
          { t: "Muscle strain", ok: false, harm: 15, why: "X-ray shows a pneumothorax." }
        ] },
      { type: "choose", tag: "Manage", q: "Few symptoms, 2.5 cm rim.", sec: "manage", heal: 15,
        teach: "Minimal symptoms: observe with analgesia (paracetamol 15 mg/kg, max 4 g/day from 2 years — 50 kg → 750 mg); repeat film; clear return advice. Symptomatic: needle aspiration or small-bore drain.",
        options: [
          { t: "Observe with paracetamol 750 mg, repeat film, clear return advice", ok: true, why: "Few symptoms — conservative care is reasonable.", ref: "BTS 2023; chapter" },
          { t: "Large-bore chest drain now", ok: false, harm: 15, pit: "over-treat", why: "Not needed with minimal symptoms." },
          { t: "Paracetamol 7.5 g", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 750 mg." },
          { t: "Immediate VATS", ok: false, harm: 15, pit: "over-treat", why: "Surgery is for persistent leak or recurrence." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do tall thin teenagers get this?", sec: "patho",
        teach: "Apical blebs rupture — more stretch at the lung apex in tall people; smoking raises risk.",
        options: [
          { t: "Small apical blebs rupture, more likely with tall stature and smoking", ok: true, why: "Explains advice and recurrence.", ref: "Chapter" },
          { t: "Football tears the lung", ok: false, why: "Blebs rupture spontaneously." },
          { t: "Infection", ok: false, why: "Ruptured blebs, not infection." },
          { t: "Heart defect", ok: false, why: "Lung blebs, not a heart defect." }
        ] },
      { type: "choose", tag: "Tension", scene: "<p><b>A newborn on CPAP</b> suddenly desaturates and becomes bradycardic; chest movement is unequal.</p>", q: "Now?", sec: "manage",
        teach: "Newborn on CPAP/ventilator: sudden desaturation, bradycardia, unequal chest — think air leak; transilluminate (cold light or phone torch in a dark room) or scan; aspirate with a 23–25 G butterfly and three-way tap if unstable. Tension at any age: decompress first, X-ray later, then drain.",
        options: [
          { t: "Transilluminate, then needle-aspirate with a butterfly and three-way tap — don't wait for an X-ray", ok: true, why: "Unstable air leak needs decompression now.", ref: "Chapter" },
          { t: "Wait for X-ray", ok: false, harm: 25, pit: "xray-first-tension", why: "Decompress first if unstable." },
          { t: "Increase CPAP pressure", ok: false, harm: 20, why: "Higher pressure worsens the leak." },
          { t: "Stop CPAP and observe", ok: false, harm: 20, why: "The leak itself must be treated." }
        ] }
    ],
    debrief: `<ul><li><b>Adolescent PSP:</b> tall, thin, no lung disease — manage like young adults.</li>
      <li><b>Few symptoms:</b> observe, analgesia, repeat film; symptomatic → aspiration or small drain.</li>
      <li><b>Tension:</b> decompress first, X-ray later.</li>
      <li><b>Newborn on CPAP</b> with sudden deterioration: transilluminate and aspirate.</li></ul>`
  });

  /* ===================== 5. Beriberi outbreak ===================== */
  add({
    id: "beriberi-monks", chapter: "thiamine-adult", chapterTitle: "Thiamine Deficiency: Beriberi & Wernicke",
    title: "Swollen legs at the monastery", teaser: "Several teenage novice monks have swollen legs, breathlessness and numb, weak feet. Their diet is mostly polished rice. One is in heart failure. The fix costs almost nothing.", specialty: "Medicine", hue: 45, level: 3, diff: 3, band: 3,
    badge: "Thiamine Before Glucose", diagnosis: "Beriberi outbreak (wet and dry)",
    patient: "Novice monk, 15 years", setting: "District hospital",
    vitals: { Pulse: "122", BP: "104/50", RR: "28", SpO2: "93%" }, start: 45, target: 49,
    objectives: [
      { t: "Recognise beriberi forms", stages: [3] },
      { t: "Thiamine IV for heart failure; treat all", stages: [4, 5] },
      { t: "Wernicke and thiamine before glucose", stages: [7] }
    ],
    pitfalls: [
      { id: "glucose-first", t: "Glucose before thiamine in at-risk patients." },
      { id: "index-only", t: "Treating only the index case." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>Several <b>14–17-year-old novice monks</b> from one monastic school have <b>leg swelling, breathlessness and numb, weak legs</b>. Their diet is mostly <b>polished rice</b>. One boy is very breathless.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Diet", a: "<b>Polished white rice, little else.</b>", k: "key", why: "Thiamine-poor diet.", sec: "overview" },
        { t: "How many affected?", a: "<b>Eight boys in two months.</b>", k: "key", why: "Outbreak.", sec: "manage" },
        { t: "Alcohol", a: "None.", k: "ok", why: "Other risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine the sickest boy.", items: [
        { t: "Heart and circulation", a: "<b>Tachycardia, bounding pulses, warm hands, raised JVP, oedema.</b>", k: "key", why: "High-output (wet) beriberi.", sec: "glance" },
        { t: "Legs", a: "<b>Calf tenderness, absent ankle jerks, reduced sensation.</b>", k: "key", why: "Dry beriberi.", sec: "glance" },
        { t: "Eyes, gait, confusion", a: "Normal.", k: "ok", why: "Wernicke.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lactate", tier: 2, tat: 15, a: "3.6 mmol/L.", k: "ok", why: "Shoshin risk.", sec: "glance" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Large heart, congestion.</b>", k: "key", why: "Heart failure.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Polished-rice diet, high-output heart failure, neuropathy, several cases.", sec: "glance",
        teach: "Wet beriberi: high-output heart failure, oedema, warm peripheries, bounding pulses; shoshin = acute collapse with lactic acidosis. Dry: symmetrical neuropathy, calf tenderness, absent ankle jerks. Outbreaks reported among young monks and nuns in Bhutan on polished rice.",
        options: [
          { t: "Beriberi outbreak — wet and dry forms", ok: true, why: "Diet, features and clustering fit.", ref: "Chapter" },
          { t: "Rheumatic heart disease in one boy", ok: false, harm: 15, pit: "index-only", why: "Many boys with neuropathy too." },
          { t: "Viral myocarditis", ok: false, harm: 10, why: "Diet and neuropathy point to thiamine." },
          { t: "Kidney disease", ok: false, why: "High-output failure and neuropathy." }
        ] },
      { type: "choose", tag: "Treat", q: "The breathless boy?", sec: "manage", heal: 15,
        teach: "Thiamine immediately on suspicion; 100 mg IV/IM for heart failure (wet beriberi, shoshin, Wernicke IV) — dramatic recovery within hours; heart-failure support with cautious diuretics.",
        options: [
          { t: "Thiamine 100 mg IV now, oxygen, cautious diuretic, monitor", ok: true, why: "Recovery often within hours.", ref: "Chapter" },
          { t: "Thiamine 10 g IV", ok: false, harm: 30, pit: "dose-error", why: "A hundredfold error — 100 mg." },
          { t: "Furosemide alone", ok: false, harm: 20, why: "Thiamine treats the cause." },
          { t: "IV glucose first", ok: false, harm: 20, pit: "glucose-first", why: "Glucose load can precipitate crisis." }
        ] },
      { type: "choose", tag: "Outbreak", q: "And the rest of the school?", sec: "manage",
        teach: "Outbreak: oral thiamine for all at risk; diet diversification (parboiled/red rice, pulses, eggs, meat); notify and inform the monastic body.",
        options: [
          { t: "Oral thiamine for all residents, change the diet (red/parboiled rice, pulses, eggs), notify", ok: true, why: "This prevents further cases.", ref: "Chapter" },
          { t: "Treat only the sick boy", ok: false, harm: 20, pit: "index-only", why: "Everyone eats the same diet." },
          { t: "Wait for more cases", ok: false, harm: 20, pit: "index-only", why: "Prevent the next cases now." },
          { t: "Vitamin C for all", ok: false, harm: 10, why: "It is thiamine that is deficient." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does lack of thiamine cause heart failure and neuropathy?", sec: "patho",
        teach: "Thiamine is a co-factor for glucose metabolism (pyruvate dehydrogenase); stores last 2–3 weeks; energy failure in heart and nerves; a glucose load can precipitate crisis.",
        options: [
          { t: "Heart and nerves can't burn glucose without thiamine, and stores last only weeks", ok: true, why: "Explains thiamine before glucose.", ref: "Chapter" },
          { t: "Rice is toxic", ok: false, why: "Polished rice lacks thiamine." },
          { t: "Infection", ok: false, why: "It is a deficiency, not infection." },
          { t: "Low protein", ok: false, why: "It is thiamine, not protein, deficiency." }
        ] },
      { type: "choose", tag: "Wernicke", scene: "<p><b>Another patient</b>: a heavy drinker, confused and unsteady, with nystagmus; glucose 3.0 mmol/L.</p>", q: "Order?", sec: "manage",
        teach: "Wernicke: confusion, ataxia, eye signs — any one is enough to treat; thiamine IV now, before glucose in alcohol/malnutrition/hyperemesis. Hyperemesis: thiamine 100 mg daily.",
        options: [
          { t: "IV thiamine immediately, with or before glucose", ok: true, why: "Prevents Wernicke–Korsakoff.", ref: "Chapter" },
          { t: "Glucose now, thiamine tomorrow", ok: false, harm: 25, pit: "glucose-first", why: "Glucose first can worsen Wernicke." },
          { t: "Wait for all three signs", ok: false, harm: 20, why: "Any one sign is enough to treat." },
          { t: "Sedate and observe", ok: false, harm: 20, why: "Treat now with IV thiamine." }
        ] }
    ],
    debrief: `<ul><li><b>Wet beriberi:</b> high-output heart failure, warm peripheries; <b>dry:</b> neuropathy; shoshin = collapse.</li>
      <li><b>Thiamine</b> immediately — 100 mg IV/IM in heart failure; oral for all at risk.</li>
      <li><b>Outbreaks</b> in monastic schools on polished rice — change the diet.</li>
      <li><b>Wernicke:</b> any one sign; thiamine before glucose.</li></ul>`
  });
})();
