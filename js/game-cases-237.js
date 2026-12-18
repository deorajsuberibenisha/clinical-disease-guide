/* Clinical Quest cases, set 237 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — slow neurology judgement.
   Cerebral amyloid angiopathy, Charcot-Marie-Tooth, hereditary spastic paraplegia (exclude treatable causes first),
   post-polio syndrome, hemifacial spasm. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js) and its references; points not in the chapter are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Cerebral amyloid angiopathy ===================== */
  add({
    id: "caa-lobar-bleed-aspirin-tingling", chapter: "cerebral-amyloid-angiopathy", chapterTitle: "Cerebral amyloid angiopathy (CAA)",
    title: "A lobar bleed and old 'TIAs'", teaser: "A 74-year-old retired teacher has a right parietal lobar haemorrhage. For a year she has had brief spreading tingling down one arm, labelled TIA, and was put on aspirin and then warfarin for AF. Deep bleeds mean blood pressure; lobar bleeds in the elderly mean something else.", specialty: "Neurology", hue: 275, level: 3, diff: 5, band: 6,
    badge: "Lobar Means Amyloid", diagnosis: "Cerebral amyloid angiopathy with lobar ICH and transient focal neurological episodes",
    patient: "Woman, 74", setting: "Neuro ICU, JDWNRH",
    vitals: { BP: "176/94", GCS: "14", INR: "2.8", HR: "92 AF" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "An anticoagulated lobar bleed can expand within hours." },
    objectives: [
      { t: "Recognise CAA", stages: [3, 4] },
      { t: "Acute bleed care", stages: [5] },
      { t: "Long-term plan", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "anticoag", t: "Continuing anticoagulation after a CAA bleed." },
      { id: "tia", t: "Treating amyloid spells as TIA with antithrombotics." }
    ],
    intro: "<p>A 74-year-old on <b>warfarin</b> with a <b>right parietal lobar haemorrhage</b> and a year of <b>brief spreading tingling spells</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "The spells, memory, drugs, BP history", a: "<b>Spells: tingling spreading from fingers to shoulder over a minute, stereotyped, last a few minutes. Some memory decline. Warfarin for AF; aspirin added after the 'TIAs'. Treated hypertension.</b>", k: "key", min: 1, why: "Stereotyped spreading tingling is a transient focal neurological episode (amyloid spell), a CAA clue.", sec: "presentation" },
        { t: "Family history", a: "No family history of early stroke or dementia.", k: "ok", min: 1, why: "Hereditary CAA (APP, cystatin C) presents younger with family history.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS, focal signs, fields", a: "<b>GCS 14; left inferior quadrantanopia; mild left sensory inattention.</b>", k: "key", min: 1, why: "Parietal lobar bleed signs; hourly neuro checks track expansion.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head, INR, then MRI with SWI/GRE", tier: 3, tat: 120, a: "<b>CT: right parietal lobar ICH. INR 2.8. MRI SWI: multiple strictly lobar microbleeds and cortical superficial siderosis; no deep bleeds.</b>", k: "key", why: "SWI/GRE shows strictly lobar microbleeds and siderosis; must be requested specifically.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What explains the picture?", sec: "ddx",
        teach: "Boston 2.0: age ≥ 55 with strictly lobar bleeds on MRI. Hypertensive ICH is deep (basal ganglia, thalamus, pons). Amyloid spells mimic TIA — check SWI.",
        options: [
          { t: "Cerebral amyloid angiopathy — age ≥ 55, strictly lobar bleeds and siderosis", ok: true, why: "Meets Boston 2.0; the spells were transient focal neurological episodes.", ref: "CAA chapter [1]" },
          { t: "Hypertensive ICH", ok: false, harm: 15, why: "Hypertensive bleeds are deep, not strictly lobar." },
          { t: "Recurrent TIAs needing more antiplatelet", ok: false, harm: 25, pit: "tia", why: "The spells are amyloid spells, and antithrombotics raise bleed risk." },
          { t: "AVM", ok: false, harm: 10, why: "AVM bleeds occur in the younger patient." }
        ] },
      { type: "choose", tag: "Acute", q: "Acute ICH on warfarin — first actions?", sec: "manage",
        teach: "Acute ICH: reverse anticoagulant, ICU, hourly neuro checks; SBP target 140 (MAP > 65).",
        options: [
          { t: "Reverse the warfarin, ICU care, hourly neuro checks, SBP to 140 keeping MAP > 65", ok: true, why: "The chapter's acute ICH bundle.", ref: "CAA chapter [1]" },
          { t: "Continue warfarin for AF stroke prevention", ok: false, harm: 30, pit: "anticoag", why: "Anticoagulation expands the haemorrhage." },
          { t: "Drop SBP to 90", ok: false, harm: 20, why: "Target 140 with MAP above 65, not hypotension." },
          { t: "Give aspirin for the 'TIAs'", ok: false, harm: 25, pit: "tia", why: "Antiplatelet in an acute bleed is harmful." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Long-term plan — select all.", sec: "manage",
        teach: "Strict BP control (~77% fewer bleeds). Avoid anticoagulants where possible; mechanical valves still need them. Elderly lobar bleeds prompt review of any anticoagulant or antiplatelet.",
        options: [
          { t: "Strict long-term BP control", ok: true, why: "Strict BP control gives about 77% fewer bleeds.", ref: "CAA chapter [1]" },
          { t: "Avoid anticoagulants where possible; review the antiplatelet", ok: true, why: "Anticoagulants in CAA carry high rebleed risk.", ref: "CAA chapter [1]" },
          { t: "Record CAA so future teams do not anticoagulate casually", ok: true, why: "STANDARD (not in chapter): documenting the diagnosis prevents repeat harm." },
          { t: "Restart warfarin at discharge as usual", ok: false, harm: 30, pit: "anticoag", why: "Routine restart ignores the CAA bleed risk." }
        ] },
      { type: "choose", tag: "CAA-ri", scene: "<p>A <b>68-year-old man</b> with known CAA develops <b>subacute confusion, headache and seizures</b>; MRI shows <b>patchy white-matter oedema</b> around microbleeds.</p>", q: "Treatment?", sec: "drugs",
        teach: "CAA-related inflammation: methylprednisolone 1 g/day for 3–5 days, then prednisolone 60 mg tapering over 6 months. Alternatives: cyclophosphamide, mycophenolate, rituximab. Seizures: levetiracetam.",
        options: [
          { t: "Methylprednisolone 1 g/day for 3–5 days, then prednisolone 60 mg tapered over 6 months", ok: true, why: "The chapter's CAA-ri regimen.", ref: "CAA chapter [1]" },
          { t: "Methylprednisolone 100 mg/day for 3–5 days", ok: false, harm: 20, why: "Tenfold under-dose of the 1 g pulse." },
          { t: "Treat as a tumour — biopsy and radiotherapy", ok: false, harm: 25, why: "CAA-ri is mass-like on MRI but steroid-responsive." },
          { t: "Start anticoagulation for 'venous infarction'", ok: false, harm: 30, pit: "anticoag", why: "Anticoagulation in CAA risks lobar bleeding." }
        ] },
      { type: "choose", tag: "Valve", scene: "<p>A colleague asks about a CAA patient with a <b>mechanical mitral valve</b>.</p>", q: "Anticoagulation?", sec: "manage",
        teach: "Avoid anticoagulants if possible; mechanical valves still need them.",
        options: [
          { t: "Mechanical valves still need anticoagulation despite CAA", ok: true, why: "Valve thrombosis risk outweighs; chapter states valves still need it.", ref: "CAA chapter [1]" },
          { t: "Stop anticoagulation permanently", ok: false, harm: 30, why: "A mechanical valve without anticoagulation risks valve thrombosis." },
          { t: "Swap to aspirin alone", ok: false, harm: 25, why: "Aspirin alone does not protect a mechanical valve." },
          { t: "Double the INR target", ok: false, harm: 25, why: "Higher INR increases CAA bleed risk." }
        ] }
    ],
    debrief: `<ul><li><b>Lobar bleed in age ≥ 55</b> + strictly lobar microbleeds on SWI = CAA (Boston 2.0).</li>
      <li><b>Amyloid spells</b> mimic TIA — antithrombotics harm.</li>
      <li><b>Acute:</b> reverse, ICU, SBP 140 (MAP &gt; 65). <b>Long-term:</b> strict BP; avoid anticoagulants unless mechanical valve.</li>
      <li><b>CAA-ri:</b> methylprednisolone 1 g/day 3–5 days → prednisolone 60 mg tapered over 6 months.</li></ul>`
  });

  /* ===================== 2. Charcot-Marie-Tooth ===================== */
  add({
    id: "cmt-high-arches-vincristine-lymphoma", chapter: "charcot-marie-tooth", chapterTitle: "Charcot-Marie-Tooth disease and hereditary neuropathies (incl. HNPP)",
    title: "High arches before chemotherapy", teaser: "A 29-year-old with newly diagnosed lymphoma is due to start a vincristine-containing regimen tomorrow. You notice high arches, hammertoes and thin calves; his mother 'walks funny'. One question now may save his legs.", specialty: "Neurology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Look at the Feet", diagnosis: "Charcot-Marie-Tooth disease (CMT1) before planned vincristine",
    patient: "Man, 29", setting: "Haematology ward, JDWNRH",
    vitals: { HR: "84", BP: "118/74", Temp: "37.1", Weight: "61 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Chemotherapy is waiting; the decision must be made before the first dose." },
    objectives: [
      { t: "Recognise CMT", stages: [3, 4] },
      { t: "Protect from harm", stages: [5, 6] },
      { t: "Long-term care", stages: [7] }
    ],
    pitfalls: [
      { id: "vinc", t: "Giving vincristine to a patient with CMT without discussion." },
      { id: "cidp", t: "Mislabelling CMT as CIDP and giving immunotherapy." }
    ],
    intro: "<p>A 29-year-old about to start <b>vincristine</b> has <b>pes cavus, hammertoes and thin calves</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Childhood walking, sprains, family", a: "<b>Tripped often as a child, frequent ankle sprains, never good at running. Mother and uncle have the same feet and use sticks.</b>", k: "key", min: 1, why: "Childhood footdrop, sprains and family history are the CMT picture.", sec: "presentation" },
        { t: "Pain, cramps", a: "Calf cramps most nights; burning feet sometimes.", k: "ok", min: 1, why: "Cramps (~85%) and pain (23–85%) are common in CMT.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feet, calves, reflexes, sensation, gait", a: "<b>Pes cavus, hammertoes, 'stork legs', absent ankle reflexes, stocking sensory loss, bilateral footdrop gait.</b>", k: "key", min: 1, why: "Length-dependent neuropathy with foot deformity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nerve conduction studies", tier: 3, tat: 60, a: "<b>Uniformly slow conduction velocities in all nerves — demyelinating.</b>", k: "key", why: "Slow NCS = CMT1; near-normal with low amplitude = CMT2.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Interpretation?", sec: "glance",
        teach: "NCS slow = CMT1 (demyelinating); near-normal, low amplitude = CMT2 (axonal). CMT1A, PMP22 duplication, is commonest (70–80%), autosomal dominant. CMT is often misdiagnosed as CIDP — CIDP is subacute/relapsing with proximal weakness and high CSF protein.",
        options: [
          { t: "CMT1 — demyelinating, likely PMP22 duplication, autosomal dominant", ok: true, why: "Slow NCS plus dominant family history.", ref: "CMT chapter [1] [2]" },
          { t: "CIDP — start IVIG", ok: false, harm: 20, pit: "cidp", why: "Lifelong, length-dependent and familial: not CIDP." },
          { t: "CMT2 axonal", ok: false, harm: 10, why: "CMT2 has near-normal velocities with low amplitude." },
          { t: "Muscular dystrophy", ok: false, harm: 10, why: "Dystrophy is proximal with high CK." }
        ] },
      { type: "choose", tag: "Vincristine", q: "Chemotherapy tomorrow contains vincristine. What now?", sec: "drugs",
        teach: "Avoid neurotoxic drugs, especially vincristine — it can cause severe acute neuropathy in CMT.",
        options: [
          { t: "Tell haematology today: CMT is a reason to avoid vincristine; discuss the regimen", ok: true, why: "Vincristine can cause severe acute neuropathy in CMT.", ref: "CMT chapter [2]" },
          { t: "Give vincristine at half dose without telling anyone", ok: false, harm: 25, pit: "vinc", why: "Any dose risks severe neuropathy; it needs a team decision." },
          { t: "Proceed — inherited neuropathy is irrelevant to chemo", ok: false, harm: 30, pit: "vinc", why: "Vincristine is the key drug to avoid in CMT." },
          { t: "Delay all lymphoma treatment for genetic testing", ok: false, harm: 20, why: "Diagnosis can rest on family history, feet and NCS." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Cramps and pain — select all that are right.", sec: "drugs",
        teach: "Neuropathic pain: amitriptyline, gabapentin, carbamazepine; avoid opioids. Quinine is not for cramps — harms outweigh benefit.",
        options: [
          { t: "Amitriptyline or gabapentin for neuropathic pain", ok: true, why: "Both are listed for neuropathic pain in CMT.", ref: "CMT chapter [2]" },
          { t: "Avoid opioids", ok: true, why: "The chapter advises avoiding opioids.", ref: "CMT chapter [2]" },
          { t: "Quinine for cramps", ok: false, harm: 15, why: "Quinine harms outweigh benefit for cramps." },
          { t: "Regular morphine", ok: false, harm: 20, why: "Opioids are to be avoided in CMT pain." }
        ] },
      { type: "choose", tag: "Family", scene: "<p>His <b>23-year-old sister</b> has had <b>three painless episodes</b> of foot drop or hand numbness after kneeling or leaning on her elbows, each recovering over weeks.</p>", q: "Most likely?", sec: "ddx",
        teach: "HNPP: autosomal dominant PMP22 deletion; recurrent painless focal palsies. CMT1A is the PMP22 duplication. Leprosy: thick nerves and patches.",
        options: [
          { t: "HNPP — PMP22 deletion, recurrent painless pressure palsies", ok: true, why: "Recurrent painless focal palsies are the HNPP picture.", ref: "CMT chapter [2]" },
          { t: "Recurrent strokes", ok: false, harm: 15, why: "Peripheral nerve territories after pressure are not strokes." },
          { t: "Leprosy without checking for thick nerves or patches", ok: false, harm: 10, why: "Leprosy has thick nerves and skin patches." },
          { t: "Functional symptoms", ok: false, harm: 15, why: "Pressure palsies with recovery are a known genetic pattern." }
        ] },
      { type: "choose", tag: "Rehab", q: "Long-term plan?", sec: "manage",
        teach: "AFOs, insoles, orthopaedic shoes; moderate strengthening and aerobic exercise, stretching, balance; foot surgery (~20%), scoliosis care. Local orthotic workshops can make AFOs.",
        options: [
          { t: "AFOs and insoles, moderate exercise and stretching, foot surgery if needed", ok: true, why: "The chapter's rehabilitation mainstay.", ref: "CMT chapter [1] [2]" },
          { t: "Strict rest to save the nerves", ok: false, harm: 15, why: "Moderate exercise is recommended." },
          { t: "Long-term steroids", ok: false, harm: 20, why: "There is no inflammatory process to treat." },
          { t: "Nothing helps", ok: false, harm: 15, why: "Orthoses and exercise improve function." }
        ] }
    ],
    debrief: `<ul><li><b>Pes cavus, stork legs, absent reflexes, family</b> → CMT; slow NCS = CMT1.</li>
      <li><b>Vincristine</b> can cause severe acute neuropathy — raise it before chemo.</li>
      <li>Pain: amitriptyline/gabapentin; no opioids; <b>no quinine</b> for cramps.</li>
      <li>AFOs, insoles, moderate exercise; don't mislabel as CIDP.</li></ul>`
  });

  /* ===================== 3. Hereditary spastic paraplegia ===================== */
  add({
    id: "hsp-monk-stiff-legs-b12-first", chapter: "hereditary-spastic-paraplegia", chapterTitle: "Hereditary spastic paraplegia and slowly progressive spastic paraparesis",
    title: "Stiff legs — label it hereditary?", teaser: "A 41-year-old vegetarian man has five years of slowly stiffening legs and urinary urgency. His cousin has 'the same'. A colleague wants to label it hereditary spastic paraplegia and discharge. First exclude what can be treated.", specialty: "Neurology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Exclude First", diagnosis: "Slowly progressive spastic paraparesis — treatable causes to exclude before HSP",
    patient: "Man, 41", setting: "Neurology clinic, JDWNRH",
    vitals: { BP: "122/78", Hb: "13.2", MCV: "99", Gait: "scissoring" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated compression or B12 deficiency leaves permanent deficit." },
    objectives: [
      { t: "Exclude mimics", stages: [3, 4] },
      { t: "Treat spasticity", stages: [5, 6] },
      { t: "Bladder", stages: [7] }
    ],
    pitfalls: [
      { id: "label", t: "Labelling HSP without excluding treatable causes." },
      { id: "dose", t: "Baclofen dosing error." }
    ],
    intro: "<p>A 41-year-old <b>vegetarian</b> with <b>slowly stiff legs</b>, <b>urgency</b> and a cousin 'the same'.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pace, arms, neck, sensory, relapses", a: "<b>Gradual over 5 years; arms normal; no neck pain; no numbness; no relapses or visual loss. Urinary urgency for 2 years.</b>", k: "key", min: 1, why: "Pure HSP: spastic legs, early urgency, arms and sensation spared; ask about compression and MS features.", sec: "presentation" },
        { t: "Diet, transfusions, sexual history", a: "Strict vegetarian since childhood; no transfusions; one partner.", k: "ok", min: 1, why: "B12 deficiency is common in vegetarian diets; HTLV-1 and HIV risks matter.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tone, reflexes, plantars, sensory level, arms", a: "<b>Spastic legs, brisk reflexes, ankle clonus, up-going toes; mild vibration loss at toes; no sensory level; arms normal.</b>", k: "key", min: 1, why: "No sensory level and normal arms fit HSP, but B12 also causes vibration loss.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI whole spine and brain; B12, copper, HIV, syphilis, HTLV-1", tier: 3, tat: 120, a: "<b>MRI spine and brain normal. B12 low-normal; copper, HIV, syphilis and HTLV-1 negative.</b>", k: "key", why: "The chapter's exclusion screen before a hereditary label.", sec: "invest" }
      ] },
      { type: "choose", tag: "Exclude", multi: true, q: "Before calling it HSP, what must be excluded? Select all.", sec: "ddx",
        teach: "First exclude cord compression, cervical myelopathy, B12/copper deficiency, HTLV-1 and MS. MRI spine is the first step. B12 deficiency is common in vegetarian diets and should be treated before labelling a hereditary cause.",
        options: [
          { t: "Cord compression and cervical myelopathy (MRI)", ok: true, why: "Compression is treatable and must be excluded first.", ref: "HSP chapter [1] [2]" },
          { t: "B12 and copper deficiency — treat B12 in a vegetarian before labelling", ok: true, why: "Common in vegetarian diets and reversible.", ref: "HSP chapter (Bhutan note)" },
          { t: "HTLV-1 and MS", ok: true, why: "Both cause progressive spastic paraparesis.", ref: "HSP chapter [2]" },
          { t: "Nothing — family history proves it", ok: false, harm: 25, pit: "label", why: "Family history doesn't exclude treatable causes." }
        ] },
      { type: "choose", tag: "Spasticity", q: "Screen negative. Spasticity limits walking. First drug?", sec: "drugs",
        teach: "Baclofen or tizanidine; alternatives diazepam, clonazepam, dantrolene. Botulinum toxin for calf spasticity; intrathecal baclofen pump if severe.",
        options: [
          { t: "Oral baclofen (or tizanidine), with physiotherapy and stretching", ok: true, why: "First-line oral antispastic per chapter.", ref: "HSP chapter [1]" },
          { t: "Intrathecal baclofen pump first", ok: false, harm: 15, why: "The pump is for severe spasticity after oral failure." },
          { t: "Levodopa", ok: false, harm: 10, why: "Levodopa is not an antispastic." },
          { t: "Nothing helps HSP", ok: false, harm: 15, why: "Drugs and physiotherapy reduce spasticity." }
        ] },
      { type: "choose", tag: "Baclofen", scene: "<p>The prescription is written as <b>baclofen 5 mg three times daily</b>, to titrate slowly.</p>", q: "Which is the dangerous error?", sec: "drugs",
        teach: "STANDARD (not in chapter): oral baclofen starts at 5 mg three times daily and is titrated slowly; abrupt withdrawal can cause seizures and hallucinations.",
        options: [
          { t: "Dispensing 50 mg three times daily from a misread '5.0'", ok: true, why: "Tenfold overdose causes sedation, weakness and respiratory depression. STANDARD (not in chapter)." },
          { t: "Starting 5 mg three times daily", ok: false, harm: 10, why: "That is the standard cautious start." },
          { t: "Titrating slowly over weeks", ok: false, harm: 10, why: "Slow titration limits sedation and weakness." },
          { t: "Warning not to stop it suddenly", ok: false, harm: 10, why: "Abrupt withdrawal is dangerous; the warning is right." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>Two years later, <b>calf spasticity</b> causes painful toe-walking despite oral baclofen and physiotherapy.</p>", q: "Next step for focal calf spasticity?", sec: "manage",
        teach: "Botulinum toxin for calf spasticity; intrathecal baclofen pump if severe. Physiotherapy, stretching, splints, cane/crutches continue.",
        options: [
          { t: "Botulinum toxin to the calves, with continued stretching and splints", ok: true, why: "The chapter lists botulinum toxin for calf spasticity.", ref: "HSP chapter [3]" },
          { t: "Stop physiotherapy now that drugs are used", ok: false, harm: 15, why: "Physiotherapy and stretching remain essential." },
          { t: "Tendon lengthening before any toxin trial", ok: false, harm: 10, why: "STANDARD (not in chapter): less invasive steps come first." },
          { t: "Stop baclofen abruptly", ok: false, harm: 20, pit: "dose", why: "STANDARD (not in chapter): abrupt baclofen withdrawal can cause seizures." }
        ] },
      { type: "choose", tag: "Bladder", q: "Urgency is distressing. Option?", sec: "drugs",
        teach: "Oxybutynin for bladder urgency. Botulinum toxin for focal calf spasticity.",
        options: [
          { t: "Oxybutynin", ok: true, why: "The chapter lists oxybutynin for urgency in HSP.", ref: "HSP chapter [1]" },
          { t: "Long-term indwelling catheter at once", ok: false, harm: 15, why: "Treat urgency with medicine first." },
          { t: "Tamsulosin for presumed prostate", ok: false, harm: 10, why: "Urgency here is neurogenic." },
          { t: "Fluid restriction to 500 mL a day", ok: false, harm: 15, why: "Severe fluid restriction risks dehydration and stones." }
        ] }
    ],
    debrief: `<ul><li><b>Exclude first:</b> compression/myelopathy (MRI spine), B12/copper, HTLV-1, MS.</li>
      <li><b>Vegetarian:</b> treat B12 before labelling hereditary.</li>
      <li><b>Spasticity:</b> baclofen or tizanidine + physio; botulinum for calves; pump if severe.</li>
      <li><b>Bladder:</b> oxybutynin.</li></ul>`
  });

  /* ===================== 4. Post-polio syndrome ===================== */
  add({
    id: "postpolio-thin-leg-new-weakness-surgery", chapter: "post-polio-syndrome", chapterTitle: "Post-polio syndrome",
    title: "The thin leg is weakening again", teaser: "A 63-year-old shopkeeper had a 'thin left leg' since childhood paralysis and walked well for 50 years. Over two years both legs are weaker, he is exhausted and snores loudly. He is listed for a hernia repair next week.", specialty: "Neurology", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Pace, Don't Push", diagnosis: "Post-polio syndrome with probable sleep-disordered breathing, before elective surgery",
    patient: "Man, 63", setting: "Neurology clinic, JDWNRH",
    vitals: { SpO2: "93%", BMI: "31", BP: "134/82", "Vital capacity": "68% predicted" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Undetected respiratory weakness becomes dangerous under anaesthesia." },
    objectives: [
      { t: "Make the diagnosis", stages: [3, 6] },
      { t: "Plan rehab", stages: [4, 5] },
      { t: "Operate safely", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "push", t: "Telling him to push through with intensive exercise." },
      { id: "anaes", t: "Ignoring anaesthetic sensitivity." }
    ],
    intro: "<p>A 63-year-old with childhood polio has <b>new weakness and fatigue</b> and <b>loud snoring</b>, listed for <b>hernia surgery</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Polio story, stability, new symptoms, sleep", a: "<b>Paralysis at age 4, recovered to walk; stable for 50 years. 2 years of gradual new leg weakness, fatigue, aching muscles, cold feet. Loud snoring, wakes unrefreshed.</b>", k: "key", min: 1, why: "Prior paralytic polio, ≥ 15 years stability, then gradual new weakness ≥ 1 year: March of Dimes criteria.", sec: "presentation" },
        { t: "Swallow, breath", a: "Occasional choking on rice; breathless lying flat.", k: "ok", min: 1, why: "Dysphagia and respiratory weakness need assessment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wasting, fasciculations, reflexes, UMN signs", a: "<b>Wasting and fasciculations in both legs, left worse; reflexes reduced; no upper motor neuron signs; sensation normal.</b>", k: "key", min: 1, why: "No UMN signs argues against MND; sensation normal argues against radiculopathy.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "EMG, TFT, FBC, PFTs with MIP/MEP, sleep study", tier: 3, tat: 120, a: "<b>EMG: chronic denervation with giant units. TFT and FBC normal. VC 68%, MIP reduced. Sleep study: moderate obstructive sleep apnoea with nocturnal desaturation.</b>", k: "key", why: "EMG supports; others exclude mimics and find treatable sleep and breathing problems.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "March of Dimes: prior paralytic polio; recovery then ≥ 15 years stability; gradual new weakness/fatigability; persisting ≥ 1 year; other causes excluded. MND has UMN signs and is rapid.",
        options: [
          { t: "Post-polio syndrome — criteria met, mimics excluded", ok: true, why: "All five March of Dimes criteria fit.", ref: "Post-polio chapter [1]" },
          { t: "Motor neurone disease", ok: false, harm: 15, why: "No UMN signs and slow course." },
          { t: "Polio reinfection", ok: false, harm: 10, why: "PPS is late failure of surviving motor units, not new infection." },
          { t: "Just ageing", ok: false, harm: 15, why: "PPS is a recognised syndrome with treatable parts." }
        ] },
      { type: "choose", tag: "Rehab", q: "Exercise advice?", sec: "manage",
        teach: "Multidisciplinary rehab; interval training alternating activity and rest; water exercise for joint pain.",
        options: [
          { t: "Paced interval training alternating activity and rest; water exercise", ok: true, why: "The chapter's rehabilitation approach.", ref: "Post-polio chapter [1]" },
          { t: "Push through fatigue with daily intensive training", ok: false, harm: 20, pit: "push", why: "Overuse worsens failing motor units; pacing is advised." },
          { t: "Complete bed rest", ok: false, harm: 15, why: "Deconditioning worsens function." },
          { t: "Orthoses are pointless now", ok: false, harm: 10, why: "Orthotics are part of the rehab team." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Medicine questions — select all that are correct.", sec: "drugs",
        teach: "Prednisone, amantadine and modafinil are not better than placebo; lamotrigine had a small RCT benefit for pain/fatigue; IVIG evidence variable. Treat OSA, RLS, weight, respiratory failure.",
        options: [
          { t: "Treat his OSA (e.g. CPAP) and address weight", ok: true, why: "Treating OSA and weight is part of the chapter plan.", ref: "Post-polio chapter [1]" },
          { t: "Modafinil and amantadine are not better than placebo", ok: true, why: "The chapter lists them as ineffective.", ref: "Post-polio chapter [1]" },
          { t: "Prednisone is ineffective", ok: true, why: "Steroids did not beat placebo.", ref: "Post-polio chapter [1]" },
          { t: "Start prednisolone for 'inflammation'", ok: false, harm: 15, why: "Steroids are not better than placebo here." }
        ] },
      { type: "choose", tag: "Mimics", multi: true, q: "Which conditions must be excluded before calling it post-polio? Select all.", sec: "ddx",
        teach: "Exclude MND/ALS (UMN signs, rapid), radiculopathy/entrapment (dermatomal, nerve territory), OSA/RLS, thyroid, anaemia, depression. EMG supports; polysomnography and PFTs assess sleep and breathing.",
        options: [
          { t: "MND — look for UMN signs and rapid course", ok: true, why: "MND is the key serious mimic.", ref: "Post-polio chapter [1]" },
          { t: "Radiculopathy or nerve entrapment", ok: true, why: "Dermatomal or nerve-territory weakness has other causes.", ref: "Post-polio chapter [1]" },
          { t: "Thyroid disease, anaemia, depression", ok: true, why: "These cause fatigue and are checked with labs.", ref: "Post-polio chapter" },
          { t: "Nothing — childhood polio explains everything", ok: false, harm: 20, why: "Criterion 5 requires other causes to be excluded." }
        ] },
      { type: "choose", tag: "Surgery", q: "Hernia repair next week — what do you tell anaesthesia?", sec: "populations",
        teach: "Anaesthetic sensitivity — prolonged weakness and respiratory arrest reported. Bulbar survivors need swallow and breathing review.",
        options: [
          { t: "Flag post-polio: anaesthetic sensitivity, reduced VC, OSA — plan monitoring and recovery", ok: true, why: "Prolonged weakness and respiratory arrest are reported.", ref: "Post-polio chapter [1]" },
          { t: "Nothing special; routine day case", ok: false, harm: 25, pit: "anaes", why: "Ignores reported anaesthetic risk and OSA." },
          { t: "Cancel surgery forever", ok: false, harm: 10, why: "Surgery can proceed with planning." },
          { t: "Double the sedative to help him sleep after", ok: false, harm: 25, pit: "anaes", why: "Sedatives worsen OSA and weak breathing." }
        ] }
    ],
    debrief: `<ul><li><b>PPS:</b> prior paralytic polio, ≥ 15 years stable, new weakness ≥ 1 year, mimics excluded.</li>
      <li><b>Pace:</b> interval training, water exercise; no 'push through'.</li>
      <li><b>Drugs</b> mostly ineffective; treat OSA, weight, breathing.</li>
      <li><b>Anaesthesia:</b> warn — prolonged weakness, respiratory arrest reported.</li></ul>`
  });

  /* ===================== 5. Hemifacial spasm ===================== */
  add({
    id: "hfs-young-twitch-hearing-loss-mri", chapter: "hemifacial-spasm", chapterTitle: "Hemifacial spasm",
    title: "A twitch with deafness", teaser: "A 34-year-old teacher has 8 months of left eye twitching spreading to the mouth, even in sleep. She has also noticed she hears less on the left phone side. Botulinum toxin is tempting, but first image the young.", specialty: "Neurology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Image the Young", diagnosis: "Secondary hemifacial spasm — left cerebellopontine angle tumour suspected",
    patient: "Woman, 34", setting: "Neurology clinic, JDWNRH",
    vitals: { BP: "118/76", HR: "72", Weber: "lateralises right", Rinne: "positive both" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A growing posterior fossa tumour must not be masked by symptomatic treatment." },
    objectives: [
      { t: "Recognise HFS", stages: [3] },
      { t: "Find the cause", stages: [4, 5] },
      { t: "Treat", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "noimage", t: "Treating without MRI in a young patient with hearing loss." },
      { id: "mix", t: "Confusing botulinum toxin product units." }
    ],
    intro: "<p>A 34-year-old with <b>one-sided facial twitching</b> persisting <b>in sleep</b> and <b>left hearing loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, sleep, both eyes, previous Bell palsy", a: "<b>Started at the left lower eyelid, spread to cheek and mouth; painless; continues in sleep (husband noticed). Right side never. No previous facial palsy.</b>", k: "key", min: 1, why: "One-sided, synchronous, persists in sleep, eyelid first: hemifacial spasm; no Bell palsy history excludes synkinesis.", sec: "presentation" },
        { t: "Hearing, balance, tinnitus", a: "Left hearing duller for 6 months; mild left tinnitus.", k: "ok", min: 1, why: "Hearing loss suggests a tumour.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Facial movements, facial strength, tuning fork", a: "<b>Synchronous left eye and mouth twitching; mild left lower facial weakness; Weber lateralises right, Rinne positive both — left sensorineural loss.</b>", k: "key", min: 1, why: "Facial weakness and hearing loss with spasm point to a secondary cause.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI with high-resolution posterior fossa sequences; audiogram", tier: 3, tat: 120, a: "<b>MRI: 14 mm enhancing left cerebellopontine angle mass along the VII/VIII complex. Audiogram: left sensorineural loss.</b>", k: "key", why: "MRI shows neurovascular conflict or excludes tumour.", sec: "invest" }
      ] },
      { type: "choose", tag: "Which", q: "Which pattern is this?", sec: "ddx",
        teach: "Hemifacial spasm: one-sided, painless, synchronous, eyelid first, persists in sleep. Blepharospasm: both eyes, forced closure. Tics: suppressible, varied. Focal seizure: clonic with impaired awareness.",
        options: [
          { t: "Hemifacial spasm — unilateral, synchronous, persists in sleep", ok: true, why: "These are the classic features of HFS.", ref: "Hemifacial spasm chapter [1]" },
          { t: "Blepharospasm", ok: false, harm: 10, why: "Blepharospasm affects both eyes with forced closure." },
          { t: "Tic disorder", ok: false, harm: 10, why: "Tics are suppressible and varied." },
          { t: "Focal seizures", ok: false, harm: 15, why: "No impaired awareness; spasm persists in sleep." }
        ] },
      { type: "choose", tag: "Cause", q: "MRI shows a CPA mass. Meaning?", sec: "patho",
        teach: "Primary 79% (vascular: PICA, vertebral, AICA compressing the facial nerve root exit zone); secondary 21%. Facial weakness and hearing loss suggest tumour. Young patient: MRI essential.",
        options: [
          { t: "Secondary HFS from a CPA tumour — neurosurgical referral", ok: true, why: "Hearing loss and facial weakness signal a secondary cause; refer.", ref: "Hemifacial spasm chapter [1] [3]" },
          { t: "Primary vascular HFS — botulinum only", ok: false, harm: 25, pit: "noimage", why: "A mass needs neurosurgery, not just toxin." },
          { t: "Ignore — incidental", ok: false, harm: 30, pit: "noimage", why: "It explains both spasm and hearing loss." },
          { t: "Bell palsy synkinesis", ok: false, harm: 10, why: "There was no preceding Bell palsy." }
        ] },
      { type: "choose", tag: "Units", multi: true, scene: "<p>An older patient with <b>primary vascular HFS</b> (normal MRI apart from PICA contact) chooses botulinum toxin.</p>", q: "Botulinum facts — select all that are right.", sec: "drugs",
        teach: "Botulinum toxin: onset 3–6 days, lasts ~12 weeks, repeat 3-monthly; 73–98% respond. Per session: onabotulinumtoxinA 10–34 U total; abobotulinumtoxinA 53–160 U total. Products are not interchangeable unit for unit.",
        options: [
          { t: "Effect starts in 3–6 days and lasts about 12 weeks", ok: true, why: "Chapter onset and duration.", ref: "Hemifacial spasm chapter [2]" },
          { t: "OnabotulinumtoxinA 10–34 U total per session", ok: true, why: "The chapter's dose range for onabotulinumtoxinA.", ref: "Hemifacial spasm chapter [2]" },
          { t: "Abobotulinum units differ (53–160 U) — never swap unit for unit", ok: true, why: "Different products have different unit potencies." },
          { t: "Give 160 U of onabotulinumtoxinA because abobotulinum uses that", ok: false, harm: 25, pit: "mix", why: "That confuses products and risks severe facial weakness." }
        ] },
      { type: "choose", tag: "Oral", scene: "<p>Botulinum toxin is not yet available locally for a patient with <b>primary HFS</b>; referral abroad will take months.</p>", q: "Temporary option?", sec: "drugs",
        teach: "Oral: carbamazepine, baclofen, amitriptyline — modest benefit; temporary alternatives when botulinum toxin is unavailable.",
        options: [
          { t: "Carbamazepine or baclofen as a temporary measure — modest benefit", ok: true, why: "The chapter names them as temporary alternatives.", ref: "Hemifacial spasm chapter [1]" },
          { t: "Long-term benzodiazepine at high dose", ok: false, harm: 20, why: "Not a listed option, and dependence risk is high." },
          { t: "Antibiotics for 'nerve infection'", ok: false, harm: 15, why: "HFS is vascular compression, not infection." },
          { t: "Steroids as for Bell palsy", ok: false, harm: 15, why: "Steroids do not treat neurovascular compression." }
        ] },
      { type: "choose", tag: "Cure", q: "A fit 50-year-old with primary HFS wants cure. Option?", sec: "manage",
        teach: "Microvascular decompression — spasm freedom ~90%; consider in fit patients wanting cure. Elderly/unfit: botulinum rather than surgery. Audiogram before surgery.",
        options: [
          { t: "Microvascular decompression (~90% spasm freedom), audiogram first", ok: true, why: "MVD is for fit patients wanting cure.", ref: "Hemifacial spasm chapter [2] [3]" },
          { t: "Carbamazepine lifelong as cure", ok: false, harm: 10, why: "Oral drugs give only modest benefit." },
          { t: "Facial nerve section", ok: false, harm: 25, why: "That causes permanent facial palsy." },
          { t: "Nothing cures it", ok: false, harm: 10, why: "MVD gives about 90% spasm freedom." }
        ] }
    ],
    debrief: `<ul><li><b>HFS:</b> unilateral, synchronous, eyelid first, persists in sleep.</li>
      <li><b>Image the young</b>, and anyone with hearing loss or facial weakness — secondary in 21%.</li>
      <li><b>Botulinum:</b> 3–6 days onset, ~12 weeks; products are not unit-for-unit.</li>
      <li><b>MVD</b> ~90% cure for fit patients.</li></ul>`
  });
})();
