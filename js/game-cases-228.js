/* Clinical Quest cases, set 228 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — neurology that mimics the common.
   NMOSD vs MS, Lambert–Eaton vs myasthenia, multiple system atrophy and PSP vs Parkinson disease, stiff-person syndrome vs tetanus.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. NMOSD ===================== */
  add({
    id: "nmosd-hiccups-blind-letm", chapter: "nmosd", chapterTitle: "Neuromyelitis optica spectrum disorder (NMOSD) and MOG-antibody disease",
    title: "Hiccups for a week, then blind", teaser: "A 29-year-old woman had a week of intractable hiccups and vomiting. Now she can barely see from both eyes and her legs are going weak. MRI shows a cord lesion over six segments. This is not MS — and MS drugs would harm her.", specialty: "Neurology", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Not MS", diagnosis: "AQP4-positive NMOSD",
    patient: "Woman, 29", setting: "Neurology ward, JDWNRH",
    vitals: { HR: "88", BP: "118/74", Acuity: "6/60 both eyes", T: "36.8 °C" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Each attack causes stepwise permanent disability." },
    objectives: [
      { t: "Recognise NMOSD", stages: [3] },
      { t: "Treat the attack", stages: [4, 5] },
      { t: "Prevent relapse safely", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ms-drug", t: "Using MS drugs." },
      { id: "late-sample", t: "Sending antibodies after plasma exchange." }
    ],
    intro: "<p>A 29-year-old had <b>a week of hiccups and vomiting</b>, now <b>bilateral severe visual loss</b> and leg weakness.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hiccups, eye pain, legs", a: "<b>Intractable hiccups and vomiting last week; painful loss of vision in both eyes; legs numb and weak.</b>", k: "key", min: 1, why: "Area postrema syndrome, bilateral optic neuritis and myelitis — the core NMOSD attacks.", sec: "presentation" },
        { t: "Joint pains, dry eyes", a: "Dry eyes for a year.", k: "ok", min: 1, why: "Associations with Sjögren and SLE.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity, legs, sensory level", a: "<b>Acuity 6/60 both eyes; paraparesis; sensory level T6; painful tonic spasms.</b>", k: "key", min: 1, why: "Severe bilateral optic neuritis and a complete cord syndrome.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI brain, orbits, whole spine", tier: 3, tat: 120, a: "<b>Cord lesion over 6 segments (LETM); brain without typical MS plaques.</b>", k: "key", why: "LETM ≥ 3 segments is typical of NMOSD.", sec: "invest" },
        { t: "Serum AQP4-IgG, MOG-IgG (send to India)", tier: 3, tat: 1440, a: "AQP4-IgG positive (later).", k: "ok", why: "Cell-based assay confirms the type.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "ddx",
        teach: "NMOSD core attacks: optic neuritis (often bilateral, severe), LETM ≥ 3 segments, area postrema (hiccups/vomiting). MS: short cord lesions, periventricular plaques, oligoclonal bands.",
        options: [
          { t: "NMOSD (likely AQP4-positive)", ok: true, why: "Area postrema, bilateral optic neuritis and LETM.", ref: "NMOSD chapter [1][2]" },
          { t: "Multiple sclerosis", ok: false, harm: 20, pit: "ms-drug", why: "MS gives short cord lesions and periventricular plaques." },
          { t: "Ischaemic optic neuropathy", ok: false, harm: 15, why: "Painful, bilateral, young, with myelitis." },
          { t: "Functional disorder", ok: false, harm: 25, why: "Objective signs and MRI lesion." }
        ] },
      { type: "choose", tag: "Sample", q: "Before treatment?", sec: "invest",
        teach: "AQP4/MOG antibody tests need to be sent to India — send before giving plasma exchange. Exclude mimics: ANA, ENA, B12, HIV, syphilis.",
        options: [
          { t: "Send AQP4/MOG serum now, before plasma exchange; ANA, ENA, B12, HIV, syphilis", ok: true, why: "Plasma exchange removes the antibody and spoils the test.", ref: "NMOSD chapter; Bhutan note (LOCAL ADAPTATION)" },
          { t: "Send antibodies after plasma exchange", ok: false, harm: 20, pit: "late-sample", why: "Exchange removes the antibodies." },
          { t: "Wait for antibody results before any treatment", ok: false, harm: 30, why: "Treat the attack now; don't wait for results." },
          { t: "No mimic screen", ok: false, harm: 15, why: "Exclude SLE, B12, HIV, syphilis." }
        ] },
      { type: "choose", tag: "Attack", q: "Treat the attack?", sec: "manage",
        teach: "Attack: high-dose IV methylprednisolone (e.g. 5 days); plasma exchange if not improving.",
        options: [
          { t: "High-dose IV methylprednisolone; plasma exchange if not improving", ok: true, why: "Standard attack treatment.", ref: "NMOSD chapter [1]" },
          { t: "Oral prednisolone 5 mg", ok: false, harm: 25, why: "Severe attacks need high-dose IV steroid." },
          { t: "Observe — it may recover alone", ok: false, harm: 30, why: "Attacks leave permanent disability." },
          { t: "Start fingolimod", ok: false, harm: 30, pit: "ms-drug", why: "MS drugs are avoided in NMOSD." }
        ] },
      { type: "choose", tag: "Prevent", q: "AQP4-positive. Long-term in Bhutan?", sec: "drugs",
        teach: "Prevention: eculizumab/ravulizumab, satralizumab, tocilizumab, inebilizumab, rituximab; else azathioprine or mycophenolate ± prednisolone. Azathioprine with low-dose prednisolone is the realistic option where biologics are unavailable. ~60% relapse within 1 year.",
        options: [
          { t: "Azathioprine with low-dose prednisolone (rituximab if available)", ok: true, why: "Relapse prevention is essential; realistic local option.", ref: "NMOSD chapter [1]; Bhutan note" },
          { t: "Interferon beta or natalizumab", ok: false, harm: 30, pit: "ms-drug", why: "MS drugs can worsen NMOSD." },
          { t: "No prevention after one attack", ok: false, harm: 25, why: "~60% relapse within a year." },
          { t: "Steroids only during attacks", ok: false, harm: 20, why: "Needs maintenance immunosuppression." }
        ] },
      { type: "choose", tag: "Symptoms", multi: true, q: "Supportive care — select all.", sec: "manage",
        teach: "Spasms: baclofen, tizanidine. Eculizumab requires meningococcal vaccination.",
        options: [
          { t: "Baclofen or tizanidine for tonic spasms", ok: true, why: "Painful tonic spasms respond.", ref: "NMOSD chapter [1]" },
          { t: "Meningococcal vaccination if eculizumab is used", ok: true, why: "Complement blockade risks meningococcal disease." },
          { t: "Rehabilitation for vision and mobility", ok: true, why: "Attacks leave disability." },
          { t: "Stop azathioprine once she walks", ok: false, harm: 20, why: "The relapse risk persists long term." }
        ] }
    ],
    debrief: `<ul><li><b>Hiccups/vomiting + bilateral optic neuritis + LETM ≥ 3 segments</b> → NMOSD.</li>
      <li><b>Send AQP4/MOG before plasma exchange.</b></li>
      <li><b>IV methylprednisolone;</b> plasma exchange if poor response.</li>
      <li><b>Prevent</b> with azathioprine/rituximab — <b>never MS drugs</b>.</li></ul>`
  });

  /* ===================== 2. Lambert–Eaton ===================== */
  add({
    id: "lems-smoker-legs-dry-mouth", chapter: "lambert-eaton", chapterTitle: "Lambert-Eaton myasthenic syndrome (LEMS)",
    title: "Weak legs, dry mouth, a smoker", teaser: "A 62-year-old man, 70 kg, a heavy smoker, struggles to climb stairs and rise from chairs. His mouth is dry. Reflexes are absent — until he squeezes your hand for 10 seconds. Look for the lung.", specialty: "Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Find the Tumour", diagnosis: "Paraneoplastic Lambert–Eaton syndrome",
    patient: "Man, 62, 70 kg", setting: "Medical OPD, JDWNRH",
    vitals: { HR: "78", BP: "126/80", SpO2: "95%", Weight: "70 kg (lost 5 kg)" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "The underlying small-cell cancer grows while diagnosis is delayed." },
    objectives: [
      { t: "Recognise LEMS", stages: [3] },
      { t: "Hunt the cancer", stages: [4] },
      { t: "Treat and avoid harm", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "mg-label", t: "Labelling it myasthenia." },
      { id: "bad-drug", t: "Aminoglycosides or magnesium." }
    ],
    intro: "<p>A 62-year-old smoker has <b>proximal leg weakness</b>, a <b>dry mouth</b> and <b>weight loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, autonomic symptoms", a: "<b>Can't rise from chair or climb stairs; dry mouth, constipation, impotence; mild ptosis late in the day.</b>", k: "key", min: 1, why: "Proximal legs first plus autonomic symptoms — ask directly.", sec: "presentation" },
        { t: "Smoking, cough", a: "40 pack-years; cough.", k: "ok", min: 1, why: "SCLC risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reflexes before and after 10 s contraction", a: "<b>Reflexes absent at rest, return after 10 s of contraction; proximal leg weakness.</b>", k: "key", min: 1, why: "Post-exercise facilitation is characteristic.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT chest", tier: 3, tat: 120, a: "<b>Hilar mass with mediastinal nodes.</b>", k: "key", why: "Don't wait for antibodies — CT chest at JDWNRH.", sec: "invest" },
        { t: "VGCC antibodies, nerve stimulation (referral)", tier: 3, tat: 1440, a: "VGCC positive; CMAP increment > 100% after exercise (later).", k: "ok", why: "Confirms LEMS.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "ddx",
        teach: "LEMS triad: proximal leg weakness, areflexia, autonomic symptoms; reflexes return after 10 s contraction. MG: ocular first, normal reflexes, AChR antibodies. 58% first misdiagnosed.",
        options: [
          { t: "Lambert–Eaton myasthenic syndrome", ok: true, why: "Legs first, areflexia with facilitation, dry mouth.", ref: "LEMS chapter [1][2]" },
          { t: "Myasthenia gravis", ok: false, harm: 20, pit: "mg-label", why: "MG starts ocular with normal reflexes." },
          { t: "Polymyositis", ok: false, harm: 15, why: "No autonomic features; reflex facilitation." },
          { t: "Old age deconditioning", ok: false, harm: 25, why: "Areflexia and autonomic symptoms are pathological." }
        ] },
      { type: "choose", tag: "Cancer", q: "Why does the CT matter?", sec: "invest",
        teach: "> 50% have SCLC; CT chest → FDG-PET if non-diagnostic; repeat at 3–6 months; treating SCLC improves LEMS.",
        options: [
          { t: "> 50% have small-cell lung cancer; biopsy the mass; repeat imaging if negative", ok: true, why: "Treating SCLC improves LEMS.", ref: "LEMS chapter [2]" },
          { t: "CT only if antibodies are positive", ok: false, harm: 20, why: "Don't wait for antibodies." },
          { t: "One negative CT ends the search", ok: false, harm: 20, why: "Repeat the imaging at 3–6 months." },
          { t: "Cancer is unrelated", ok: false, harm: 25, why: "Majority are paraneoplastic." }
        ] },
      { type: "choose", tag: "Treat", q: "Symptomatic treatment?", sec: "drugs",
        teach: "Treat SCLC; 3,4-diaminopyridine first-line symptomatic (may need special import); pyridostigmine add-on only.",
        options: [
          { t: "Oncology for SCLC plus 3,4-diaminopyridine (special import)", ok: true, why: "Tumour treatment and first-line symptomatic drug.", ref: "LEMS chapter [2]" },
          { t: "Pyridostigmine alone as first-line", ok: false, harm: 15, pit: "mg-label", why: "Pyridostigmine is add-on only." },
          { t: "Thymectomy", ok: false, harm: 20, pit: "mg-label", why: "Thymectomy is for myasthenia, not LEMS." },
          { t: "No treatment", ok: false, harm: 25, why: "Treat tumour and symptoms." }
        ] },
      { type: "choose", tag: "IVIG", q: "Still weak; IVIG planned. 70 kg.", sec: "manage",
        teach: "IVIG 2 g/kg over 2–5 days; prednisolone ± azathioprine; rituximab/plasma exchange refractory. 70 kg → 140 g.",
        options: [
          { t: "IVIG 140 g total (2 g/kg) over 2–5 days", ok: true, why: "2 g/kg × 70 kg = 140 g in total.", ref: "LEMS chapter [2]" },
          { t: "IVIG 14 g", ok: false, harm: 25, why: "Tenfold under-dose: 140 g." },
          { t: "IVIG 1400 g", ok: false, harm: 35, why: "Tenfold over-dose: 140 g." },
          { t: "IVIG 140 g as one rapid push", ok: false, harm: 20, why: "IVIG is given over 2–5 days." }
        ] },
      { type: "choose", tag: "Avoid", multi: true, q: "He develops pneumonia. Which drugs to avoid? Select all.", sec: "drugs",
        teach: "Avoid aminoglycosides and magnesium excess.",
        options: [
          { t: "Gentamicin (aminoglycosides)", ok: true, why: "Worsen neuromuscular transmission.", ref: "LEMS chapter [1]" },
          { t: "IV magnesium", ok: true, why: "Magnesium blocks ACh release." },
          { t: "Magnesium-containing antacids in excess", ok: true, why: "Magnesium excess worsens weakness." },
          { t: "Amoxicillin", ok: false, harm: 10, why: "Amoxicillin is not a listed risk." }
        ] }
    ],
    debrief: `<ul><li><b>Proximal legs + areflexia (returns after 10 s) + dry mouth</b> → LEMS.</li>
      <li><b>&gt; 50% SCLC:</b> CT chest now; repeat at 3–6 months.</li>
      <li><b>Treat tumour + 3,4-DAP;</b> IVIG 2 g/kg (70 kg = 140 g) over 2–5 days.</li>
      <li><b>Avoid aminoglycosides and magnesium.</b></li></ul>`
  });

  /* ===================== 3. MSA ===================== */
  add({
    id: "msa-fainting-retention-levodopa-fail", chapter: "multiple-system-atrophy", chapterTitle: "Multiple system atrophy (MSA)",
    title: "Parkinson's that doesn't respond", teaser: "A 58-year-old man was diagnosed with Parkinson's two years ago. Levodopa barely helps; he faints on standing, can't empty his bladder, snores with a strange stridor and his voice is strained. Measure the BP lying and standing.", specialty: "Neurology", hue: 290, level: 3, diff: 5, band: 6,
    badge: "Lying and Standing", diagnosis: "Multiple system atrophy (MSA-P)",
    patient: "Man, 58", setting: "Neurology OPD, JDWNRH",
    vitals: { "BP lying": "148/88", "BP standing": "102/64", HR: "76", Residual: "220 mL" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Falls, retention and stridor carry serious risks." },
    objectives: [
      { t: "Recognise MSA", stages: [3] },
      { t: "Treat autonomic failure", stages: [4, 5] },
      { t: "Plan ahead", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "worsen-oh", t: "Drugs that worsen orthostatic hypotension." },
      { id: "no-plan", t: "No advance care planning." }
    ],
    intro: "<p>A 58-year-old with '<b>Parkinson's</b>' has <b>poor levodopa response</b>, <b>fainting on standing</b> and <b>urinary retention</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fainting, bladder, sleep", a: "<b>Faints on standing; incomplete emptying; acts out dreams; wife hears stridor at night.</b>", k: "key", min: 1, why: "Autonomic failure, RBD and stridor point to MSA.", sec: "presentation" },
        { t: "Levodopa response, tremor", a: "Little benefit from levodopa 1000 mg/day; no rest tremor.", k: "ok", min: 1, why: "Poor levodopa response, no rest tremor.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lying/standing BP, speech, hands", a: "<b>BP drop 46/24 at 3 min; strained high-pitched voice; cold hands; antecollis.</b>", k: "key", min: 1, why: "Orthostatic drop ≥ 20/10 and MSA clues.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Post-void residual, MRI brain", tier: 3, tat: 120, a: "<b>Residual 220 mL; putaminal atrophy and 'hot cross bun' sign.</b>", k: "key", why: "Residual > 100 mL; MRI support.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "MSA: autonomic failure + poorly levodopa-responsive parkinsonism and/or ataxia; stridor, early severe dysarthria, antecollis, cold hands, no rest tremor. PD: rest tremor, good levodopa response. PSP: vertical gaze palsy, early falls.",
        options: [
          { t: "Multiple system atrophy (parkinsonian type)", ok: true, why: "Autonomic failure, poor levodopa response, stridor, MRI signs.", ref: "MSA chapter [1][2]" },
          { t: "Parkinson disease — increase levodopa further", ok: false, harm: 20, why: "Poor levodopa response and autonomic failure argue against PD." },
          { t: "PSP", ok: false, harm: 15, why: "No vertical gaze palsy; prominent autonomic failure." },
          { t: "Drug-induced orthostatic hypotension only", ok: false, harm: 15, why: "Stridor, retention, MRI changes." }
        ] },
      { type: "choose", tag: "OH", multi: true, q: "Orthostatic hypotension — select all.", sec: "manage",
        teach: "OH: fluids/salt, compression, head-up bed ~10 cm; fludrocortisone, midodrine (watch supine hypertension).",
        options: [
          { t: "Fluids, salt, compression stockings", ok: true, why: "These are the first-line measures.", ref: "MSA chapter [1]" },
          { t: "Head-up tilt of the bed ~10 cm", ok: true, why: "Reduces nocturnal pressure natriuresis." },
          { t: "Midodrine, watching for supine hypertension", ok: true, why: "Midodrine raises BP; check lying BP." },
          { t: "Add tamsulosin for the bladder", ok: false, harm: 20, pit: "worsen-oh", why: "Tamsulosin worsens orthostatic hypotension." }
        ] },
      { type: "choose", tag: "Bladder", q: "Residual 220 mL with urgency.", sec: "drugs",
        teach: "Bladder: mirabegron (spares BP); self-catheterisation for retention. Oxybutynin, tamsulosin, sildenafil worsen OH — caution.",
        options: [
          { t: "Clean intermittent self-catheterisation; mirabegron for urgency", ok: true, why: "Treats retention and spares BP.", ref: "MSA chapter [1]" },
          { t: "Oxybutynin", ok: false, harm: 15, pit: "worsen-oh", why: "Worsens OH and retention." },
          { t: "Sildenafil for impotence now", ok: false, harm: 15, pit: "worsen-oh", why: "It worsens orthostatic hypotension." },
          { t: "Prostatectomy", ok: false, harm: 20, why: "Neurogenic bladder; surgery worsens incontinence." }
        ] },
      { type: "choose", tag: "Stridor", q: "Night-time stridor?", sec: "presentation",
        teach: "Stridor, sleep apnoea and RBD are features; stridor is a serious sign.",
        options: [
          { t: "Treat as serious — ENT/sleep assessment for airway support", ok: true, why: "Stridor can be life-threatening in MSA.", ref: "MSA chapter [1]" },
          { t: "Ordinary snoring — ignore", ok: false, harm: 25, why: "Stridor is not ordinary snoring." },
          { t: "Sedate at night", ok: false, harm: 25, why: "Sedation worsens airway obstruction." },
          { t: "Antibiotics", ok: false, harm: 15, why: "The stridor is not infective." }
        ] },
      { type: "choose", tag: "Plan", q: "Prognosis talk?", sec: "glance",
        teach: "Prognosis: wheelchair ~5 years, death ~10 years — plan early; PT/OT/speech, swallow; palliative care, advance directives; involve family early.",
        options: [
          { t: "Honest prognosis, therapy team, swallow review, advance care planning with family", ok: true, why: "Plan early while he can decide.", ref: "MSA chapter [1]; Bhutan note" },
          { t: "Tell him it's just Parkinson's", ok: false, harm: 20, pit: "no-plan", why: "Diagnosis and prognosis differ." },
          { t: "Avoid discussing the future", ok: false, harm: 20, pit: "no-plan", why: "Plan early while he can take part." },
          { t: "Stop all therapy", ok: false, harm: 20, why: "Symptomatic care still helps." }
        ] }
    ],
    debrief: `<ul><li><b>Parkinsonism + poor levodopa response + autonomic failure + stridor</b> → MSA.</li>
      <li><b>Lying/standing BP</b> (≥ 20/10) and <b>residual</b> (&gt; 100 mL).</li>
      <li><b>OH:</b> salt, stockings, head-up bed, midodrine; avoid tamsulosin, oxybutynin, sildenafil.</li>
      <li><b>Self-catheterisation, stridor review,</b> early advance care planning.</li></ul>`
  });

  /* ===================== 4. PSP ===================== */
  add({
    id: "psp-backward-falls-downgaze", chapter: "progressive-supranuclear-palsy", chapterTitle: "Progressive supranuclear palsy (PSP)",
    title: "Falls backwards, can't look down", teaser: "A 66-year-old monk falls backwards repeatedly and spills tea because he can't look down at the cup. His face stares, he rarely blinks, and levodopa did nothing. A bedside eye exam makes the diagnosis.", specialty: "Neurology", hue: 130, level: 3, diff: 5, band: 6,
    badge: "Test Downgaze", diagnosis: "Progressive supranuclear palsy (Richardson syndrome)",
    patient: "Man, 66 (monk)", setting: "Medical OPD, Punakha",
    vitals: { HR: "72", BP: "136/82", "BP standing": "132/80", SpO2: "97%" }, start: 60, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Falls and aspiration risk rise without planning." },
    objectives: [
      { t: "Recognise PSP", stages: [3] },
      { t: "Confirm and manage", stages: [4, 5] },
      { t: "Safety and planning", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "pd-label", t: "Labelling it Parkinson disease." },
      { id: "aspiration", t: "Ignoring swallow safety." }
    ],
    intro: "<p>A 66-year-old monk has <b>repeated backward falls</b> and difficulty <b>looking down</b>; levodopa didn't help.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Falls, stairs, reading", a: "<b>Falls backwards; trouble going downstairs; spills tea.</b>", k: "key", min: 1, why: "Early backward falls and downgaze difficulty.", sec: "presentation" },
        { t: "Swallowing, speech", a: "Coughs on drinks; slurred speech.", k: "ok", min: 1, why: "Dysphagia and aspiration risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine the eyes.", hint: "Each step takes about 1 minute.", items: [
        { t: "Saccades, downgaze, doll's head", a: "<b>Slow vertical saccades; limited downgaze that improves with doll's head; square wave jerks; staring face.</b>", k: "key", min: 1, why: "Supranuclear vertical gaze palsy.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI brain", tier: 3, tat: 120, a: "<b>Midbrain atrophy ('hummingbird' sign).</b>", k: "key", why: "Supports PSP and excludes others.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "PSP classic: early backward falls + vertical gaze palsy, axial rigidity; parkinsonism not responding to levodopa. PD: asymmetric, levodopa response. MSA: autonomic, cerebellar.",
        options: [
          { t: "Progressive supranuclear palsy", ok: true, why: "Backward falls, vertical gaze palsy, levodopa failure, midbrain atrophy.", ref: "PSP chapter [1][2]" },
          { t: "Parkinson disease", ok: false, harm: 20, pit: "pd-label", why: "No levodopa response; vertical gaze palsy." },
          { t: "MSA", ok: false, harm: 15, why: "There is no autonomic failure." },
          { t: "Normal pressure hydrocephalus", ok: false, harm: 15, why: "Gaze palsy and midbrain atrophy." }
        ] },
      { type: "choose", tag: "Levodopa", q: "Levodopa?", sec: "manage",
        teach: "Levodopa trial; benefit small and transient.",
        options: [
          { t: "A proper levodopa trial is reasonable, but expect little benefit", ok: true, why: "Benefit small and transient.", ref: "PSP chapter [1]" },
          { t: "Very high doses until he improves", ok: false, harm: 20, why: "The levodopa response is limited." },
          { t: "Levodopa will stop the disease", ok: false, harm: 20, why: "No disease-modifying effect." },
          { t: "Add anticholinergics", ok: false, harm: 20, why: "Anticholinergics worsen cognition." }
        ] },
      { type: "choose", tag: "Team", multi: true, q: "Care plan — select all.", sec: "manage",
        teach: "Physio/OT for falls; speech and swallow therapy (aspiration risk); depression and sleep treatment; early advance care planning.",
        options: [
          { t: "Physio and OT for falls", ok: true, why: "Falls are early and frequent.", ref: "PSP chapter [1]" },
          { t: "Swallow assessment and speech therapy", ok: true, why: "He is at risk of aspiration." },
          { t: "Screen and treat depression and sleep problems", ok: true, why: "Depression and poor sleep are common in PSP." },
          { t: "No swallow review until he chokes", ok: false, harm: 25, pit: "aspiration", why: "Assess swallowing early, before pneumonia." }
        ] },
      { type: "choose", tag: "Aspiration", q: "He coughs with every drink and had pneumonia.", sec: "populations",
        teach: "Death ~10 years, often aspiration; speech and swallow therapy; early planning.",
        options: [
          { t: "Swallow assessment, modified textures, discuss feeding choices within advance care plan", ok: true, why: "Aspiration is a common cause of death.", ref: "PSP chapter [1]" },
          { t: "Continue thin fluids", ok: false, harm: 25, pit: "aspiration", why: "He is at risk of aspiration." },
          { t: "Antibiotics only", ok: false, harm: 20, pit: "aspiration", why: "Prevent recurrence, not just treat it." },
          { t: "Sedate at night", ok: false, harm: 20, why: "Sedation worsens aspiration." }
        ] },
      { type: "choose", tag: "Plan", q: "His monastery asks about the future.", sec: "glance",
        teach: "Disabled ~5 years, death ~10 years; involve family early in advance care planning; refer to JDWNRH neurology to confirm.",
        options: [
          { t: "Explain the course; plan care, carers and wishes early; neurology confirmation", ok: true, why: "Early planning while he can participate.", ref: "PSP chapter [1]; Bhutan note" },
          { t: "Reassure it's mild Parkinson's", ok: false, harm: 20, pit: "pd-label", why: "That misleads him and his carers." },
          { t: "Avoid discussion", ok: false, harm: 20, why: "Plan early while he can take part." },
          { t: "Promise recovery with physiotherapy", ok: false, harm: 20, why: "PSP is relentlessly progressive." }
        ] }
    ],
    debrief: `<ul><li><b>Early backward falls + vertical gaze palsy + levodopa failure</b> → PSP.</li>
      <li><b>Bedside eyes:</b> slow vertical saccades, downgaze, doll's head; MRI hummingbird.</li>
      <li><b>Levodopa trial</b> — small, transient benefit.</li>
      <li><b>Falls, swallow, mood;</b> early advance care planning.</li></ul>`
  });

  /* ===================== 5. Stiff-person ===================== */
  add({
    id: "sps-board-stiff-gad-diabetic", chapter: "stiff-person-syndrome", chapterTitle: "Stiff-person syndrome (SPS)",
    title: "Stiff as a board, startles into spasms", teaser: "A 45-year-old woman with type 1 diabetes and vitiligo has months of progressive back and abdominal stiffness. A door slamming throws her into painful spasms and she falls. No wound, fully vaccinated. Diazepam is both test and treatment.", specialty: "Neurology", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Not Tetanus", diagnosis: "Anti-GAD stiff-person syndrome",
    patient: "Woman, 45", setting: "Neurology OPD, JDWNRH",
    vitals: { HR: "90", BP: "130/82", T: "36.8 °C", Glucose: "9 mmol/L" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Spasms cause falls and fractures." },
    objectives: [
      { t: "Recognise SPS", stages: [3] },
      { t: "Exclude tetanus and cancer", stages: [4] },
      { t: "Treat", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "functional", t: "Labelling it functional." },
      { id: "ritux", t: "Choosing rituximab over IVIG." }
    ],
    intro: "<p>A 45-year-old with <b>type 1 diabetes and vitiligo</b> has <b>progressive trunk stiffness</b> and <b>startle-triggered spasms</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stiffness, triggers, falls", a: "<b>Back and abdomen stiff for 6 months; noise and touch trigger spasms; falls like a log.</b>", k: "key", min: 1, why: "Progressive trunk stiffness and spasms with falls.", sec: "glance" },
        { t: "Wounds, tetanus vaccination", a: "No wound; fully vaccinated.", k: "ok", min: 1, why: "Rule out tetanus.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Posture, muscles", a: "<b>Rigid paraspinal and abdominal muscles; exaggerated lumbar lordosis; no trismus.</b>", k: "key", min: 1, why: "Axial rigidity; no trismus argues against tetanus.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Anti-GAD65, amphiphysin (referral lab)", tier: 3, tat: 1440, a: "<b>Anti-GAD65 very high; amphiphysin negative.</b>", k: "key", why: "Anti-GAD65 in most; amphiphysin = paraneoplastic.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "SPS: progressive trunk/abdominal stiffness, spasms, falls; anti-GAD65 most; associated type 1 DM, thyroiditis, vitiligo, pernicious anaemia.",
        options: [
          { t: "Anti-GAD stiff-person syndrome", ok: true, why: "Trunk stiffness, spasms, autoimmune associations, anti-GAD.", ref: "SPS chapter [1][2]" },
          { t: "Functional movement disorder", ok: false, harm: 25, pit: "functional", why: "SPS is often misdiagnosed as functional." },
          { t: "Tetanus", ok: false, harm: 15, why: "No wound, vaccinated, no trismus." },
          { t: "Parkinson disease", ok: false, harm: 15, why: "Axial rigidity with spasms, not bradykinesia." }
        ] },
      { type: "choose", tag: "Exclude", q: "Amphiphysin positive would mean?", sec: "overview",
        teach: "Amphiphysin = paraneoplastic (look for cancer). Rule out tetanus in unvaccinated patients with wounds.",
        options: [
          { t: "Paraneoplastic SPS — search for cancer", ok: true, why: "Amphiphysin antibodies are paraneoplastic.", ref: "SPS chapter [1]" },
          { t: "Nothing different", ok: false, harm: 15, why: "It changes the work-up to a cancer search." },
          { t: "Tetanus", ok: false, harm: 15, why: "Antibody unrelated to tetanus." },
          { t: "Diabetes-related", ok: false, harm: 15, why: "Anti-GAD relates to diabetes; amphiphysin to cancer." }
        ] },
      { type: "choose", tag: "First line", q: "First drug?", sec: "drugs",
        teach: "First line diazepam; then baclofen, gabapentin. A clear response to diazepam supports the diagnosis.",
        options: [
          { t: "Diazepam, titrated; then add baclofen or gabapentin", ok: true, why: "First-line symptomatic and diagnostic.", ref: "SPS chapter [1]" },
          { t: "Haloperidol", ok: false, harm: 20, why: "Haloperidol is not a treatment for SPS." },
          { t: "Tetanus immunoglobulin", ok: false, harm: 15, why: "This is not tetanus: no wound, vaccinated." },
          { t: "Reassurance only", ok: false, harm: 20, pit: "functional", why: "SPS needs active treatment." }
        ] },
      { type: "choose", tag: "Immune", q: "Still disabling despite diazepam and baclofen.", sec: "manage",
        teach: "Immunotherapy: IVIG has the best evidence; rituximab = placebo in trial.",
        options: [
          { t: "IVIG (best evidence)", ok: true, why: "IVIG has the best evidence.", ref: "SPS chapter [2]" },
          { t: "Rituximab first", ok: false, harm: 15, pit: "ritux", why: "Rituximab was no better than placebo." },
          { t: "Stop diazepam", ok: false, harm: 20, why: "Withdrawal worsens spasms." },
          { t: "Deep brain stimulation", ok: false, harm: 15, why: "DBS is not a treatment for SPS." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Safety — select all.", sec: "manage",
        teach: "Falls; benzodiazepines must not be stopped abruptly; associated autoimmune disease.",
        options: [
          { t: "Falls prevention", ok: true, why: "Spasms cause log-like falls.", ref: "SPS chapter" },
          { t: "Never stop diazepam abruptly", ok: true, why: "Withdrawal can trigger severe spasms." },
          { t: "Check thyroid and B12 (autoimmune associations)", ok: true, why: "Thyroiditis and pernicious anaemia." },
          { t: "Physiotherapy is harmful", ok: false, harm: 10, why: "Supportive therapy helps." }
        ] }
    ],
    debrief: `<ul><li><b>Progressive trunk stiffness + startle spasms + T1DM/vitiligo</b> → anti-GAD SPS.</li>
      <li><b>Exclude tetanus;</b> amphiphysin = paraneoplastic.</li>
      <li><b>Diazepam first,</b> then baclofen/gabapentin; <b>IVIG</b> best evidence (rituximab = placebo).</li>
      <li><b>Never stop diazepam abruptly.</b></li></ul>`
  });
})();
