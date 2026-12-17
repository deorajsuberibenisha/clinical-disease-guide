/* Clinical Quest cases, set 219 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — vascular emergencies of brain and liver.
   PRES on tacrolimus, postpartum RCVS, childhood moyamoya, a ruptured brain AVM, acute Budd-Chiari syndrome.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. PRES ===================== */
  add({
    id: "pres-tacrolimus-blind-seizure", chapter: "pres", chapterTitle: "Posterior reversible encephalopathy syndrome (PRES)",
    title: "Blind after a seizure", teaser: "A 38-year-old man with a kidney transplant from India, on tacrolimus, has a seizure, then can't see. BP 200/120. Lower it — but not too fast — and deal with the trigger.", specialty: "Neurology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Twenty-Five Percent", diagnosis: "PRES triggered by hypertension and tacrolimus",
    patient: "Man, 38, kidney transplant", setting: "Medical ICU, JDWNRH",
    vitals: { BP: "200/120", HR: "96", T: "37.2 °C", GCS: "13" }, start: 50, target: 8,
    decay: { grace: 8, every: 4, drop: 3, why: "Uncontrolled BP and seizures risk haemorrhage and permanent damage." },
    objectives: [
      { t: "Recognise PRES", stages: [3] },
      { t: "Lower BP safely", stages: [4] },
      { t: "Trigger, seizures, special cases", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "fast-bp", t: "Dropping BP too fast." },
      { id: "keep-trigger", t: "Continuing the trigger unchanged." }
    ],
    intro: "<p>A 38-year-old man with a <b>kidney transplant</b>, on <b>tacrolimus</b>, had a <b>seizure</b> and now says he <b>can't see</b>. BP 200/120.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs, recent changes", a: "<b>Tacrolimus dose increased last month; missed BP tablets.</b>", k: "key", min: 1, why: "BP surges and calcineurin inhibitors trigger PRES.", sec: "glance" },
        { t: "Headache, vision", a: "Headache 2 days; now sees only light.", k: "ok", min: 1, why: "Visual loss and headache are features.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology", a: "<b>Drowsy; cortical blindness (pupils react); no focal weakness.</b>", k: "key", min: 1, why: "Encephalopathy, seizures and visual loss.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI (FLAIR, DWI, SWI)", tier: 3, tat: 1440, a: "<b>Bilateral parieto-occipital vasogenic oedema; no restricted diffusion.</b>", k: "key", why: "Typical PRES imaging.", sec: "invest" },
        { t: "Tacrolimus level, creatinine, EEG", tier: 2, tat: 120, a: "Tacrolimus high; creatinine stable; EEG no status.", k: "ok", why: "Drug levels and EEG if drowsy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "PRES: encephalopathy, seizures, visual loss, headache; triggers BP surges, eclampsia, renal failure, immunosuppressants. Posterior stroke shows restricted diffusion in an arterial territory.",
        options: [
          { t: "PRES (hypertension + tacrolimus)", ok: true, why: "Seizure, cortical blindness, posterior vasogenic oedema.", ref: "PRES chapter [1]" },
          { t: "Bilateral posterior circulation stroke", ok: false, harm: 20, why: "No restricted diffusion; vasogenic oedema fits PRES." },
          { t: "Functional blindness", ok: false, harm: 25, why: "MRI shows vasogenic oedema, an organic cause." },
          { t: "Transplant rejection only", ok: false, harm: 15, why: "Creatinine is stable; this is neurological." }
        ] },
      { type: "choose", tag: "BP", q: "BP 200/120 (MAP ≈ 147). Target?", sec: "manage",
        teach: "Lower BP gradually: ≤ 20–25% in the first hours; MAP 105–125; IV labetalol. MAP 147 × 0.75 ≈ 110; × 0.8 ≈ 117.",
        options: [
          { t: "IV labetalol to lower MAP by ≤ 20–25% (to about 110–117) over the first hours", ok: true, why: "147 × 0.75–0.8 ≈ 110–117, within MAP 105–125.", ref: "PRES chapter [1]" },
          { t: "Drop to 120/80 within 30 minutes", ok: false, harm: 30, pit: "fast-bp", why: "Too fast; risk of ischaemia." },
          { t: "No BP treatment", ok: false, harm: 30, why: "The BP surge drives PRES; treat it." },
          { t: "Sublingual nifedipine repeatedly", ok: false, harm: 25, pit: "fast-bp", why: "Uncontrolled falls; use IV labetalol titrated." }
        ] },
      { type: "choose", tag: "Trigger", q: "Tacrolimus is high.", sec: "manage",
        teach: "Remove trigger: stop/reduce chemotherapy or calcineurin inhibitor (with the transplant team).",
        options: [
          { t: "Reduce or switch tacrolimus with the transplant team", ok: true, why: "Removing the trigger helps PRES reverse.", ref: "PRES chapter [1]" },
          { t: "Increase tacrolimus to protect the kidney", ok: false, harm: 30, pit: "keep-trigger", why: "High tacrolimus is the trigger." },
          { t: "Stop all immunosuppression yourself permanently", ok: false, harm: 25, why: "Adjust with the transplant team." },
          { t: "Leave unchanged", ok: false, harm: 25, pit: "keep-trigger", why: "Remove or reduce the trigger." }
        ] },
      { type: "choose", tag: "Seizure", q: "Seizure management?", sec: "manage",
        teach: "Seizures: levetiracetam or other; taper after resolution; EEG if drowsy; ICU for encephalopathy/status. Haemorrhage 10–30%; ~70% need ICU.",
        options: [
          { t: "Levetiracetam; ICU monitoring; taper after resolution", ok: true, why: "Seizures usually settle as PRES resolves.", ref: "PRES chapter [1]" },
          { t: "Lifelong antiepileptics", ok: false, harm: 15, why: "Taper antiepileptics after resolution." },
          { t: "No monitoring — PRES is benign", ok: false, harm: 25, why: "Haemorrhage 10–30%; often needs ICU." },
          { t: "Phenytoin loading with tacrolimus unchecked", ok: false, harm: 15, why: "Levetiracetam suits; watch interactions." }
        ] },
      { type: "choose", tag: "Postpartum", scene: "<p>A <b>woman 2 days postpartum</b> has BP 170/110, seizures and blurred vision; MRI shows posterior oedema.</p>", q: "Key drug?", sec: "populations",
        teach: "Pregnancy/postpartum: eclampsia is the commonest trigger in Bhutan — magnesium sulfate and BP control per obstetric protocol.",
        options: [
          { t: "Magnesium sulfate per obstetric protocol plus BP control", ok: true, why: "Eclampsia-related PRES needs magnesium.", ref: "PRES chapter [1]; Bhutan note" },
          { t: "Levetiracetam alone", ok: false, harm: 25, why: "Magnesium is the eclampsia treatment." },
          { t: "Diazepam infusion only", ok: false, harm: 25, why: "Magnesium sulfate is needed." },
          { t: "Observe — postpartum BP settles", ok: false, harm: 30, why: "Eclampsia is an emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Seizure + visual loss + encephalopathy + BP surge</b> → PRES; MRI posterior vasogenic oedema.</li>
      <li><b>Lower MAP ≤ 20–25%</b> (147 → 110–117) with IV labetalol.</li>
      <li><b>Remove the trigger</b> (tacrolimus with transplant team); levetiracetam; ICU.</li>
      <li><b>Postpartum</b> → magnesium sulfate.</li></ul>`
  });

  /* ===================== 2. RCVS ===================== */
  add({
    id: "rcvs-postpartum-thunderclap-bath", chapter: "rcvs", chapterTitle: "Reversible cerebral vasoconstriction syndrome (RCVS)",
    title: "Thunderclaps in the bath", teaser: "A 32-year-old woman, 10 days postpartum, has had four 'worst-ever' headaches in a week, each coming on in seconds while bathing or straining. She took a cold remedy with pseudoephedrine. Exclude SAH first — then don't give steroids.", specialty: "Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "No Steroids", diagnosis: "Postpartum reversible cerebral vasoconstriction syndrome",
    patient: "Woman, 32, 10 days postpartum", setting: "Emergency room, JDWNRH",
    vitals: { BP: "158/96", HR: "88", T: "36.8 °C", GCS: "15" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed SAH or untreated RCVS can bleed or infarct." },
    objectives: [
      { t: "Exclude aneurysmal SAH", stages: [3] },
      { t: "Diagnose RCVS", stages: [4] },
      { t: "Treat and monitor", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Giving glucocorticoids." },
      { id: "skip-ct", t: "Skipping SAH exclusion." }
    ],
    intro: "<p>A 32-year-old, <b>10 days postpartum</b>, has had <b>four thunderclap headaches</b> in a week, each peaking in seconds.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Triggers", a: "<b>Each while bathing or straining; took a pseudoephedrine cold remedy.</b>", k: "key", min: 1, why: "Straining, bathing, postpartum and vasoactive drugs trigger RCVS.", sec: "glance" },
        { t: "Seizures, weakness, vision", a: "None.", k: "ok", min: 1, why: "Complications include seizures and deficits.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology, BP", a: "<b>Normal neurology; BP 158/96 during the headache.</b>", k: "key", min: 1, why: "BP surges with attacks; think eclampsia, PRES and RCVS together postpartum.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Non-contrast CT head", tier: 3, tat: 60, a: "<b>No basal blood.</b>", k: "key", why: "Thunderclap headache needs CT to exclude aneurysmal SAH.", sec: "invest" },
        { t: "Urine protein, platelets, LFTs", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Check for postpartum pre-eclampsia.", sec: "glance" }
      ] },
      { type: "choose", tag: "SAH first", q: "CT shows no basal blood. Next?", sec: "invest",
        teach: "CT ± LP to exclude aneurysmal SAH; MRI and CTA/MRA; DSA if unclear; CSF normal or near-normal in RCVS.",
        options: [
          { t: "Complete SAH exclusion (LP if needed) and CTA/MRA of the brain vessels", ok: true, why: "Exclude aneurysm, then look for segmental constriction.", ref: "RCVS chapter [2]" },
          { t: "Discharge — CT normal", ok: false, harm: 30, pit: "skip-ct", why: "Recurrent thunderclaps need vessel imaging." },
          { t: "Diagnose migraine", ok: false, harm: 25, why: "Thunderclap headaches are not migraine." },
          { t: "Start prednisolone for vasculitis", ok: false, harm: 30, pit: "steroid", why: "Glucocorticoids worsen RCVS outcome." }
        ] },
      { type: "choose", tag: "Diagnose", q: "CTA: segmental narrowing of several arteries; CSF normal.", sec: "glance",
        teach: "Hallmark: recurrent thunderclap headaches + segmental arterial constriction. Primary CNS vasculitis: gradual headache, abnormal CSF. Constriction resolves within ~3 months.",
        options: [
          { t: "RCVS (postpartum, pseudoephedrine)", ok: true, why: "Recurrent thunderclaps with segmental constriction and normal CSF.", ref: "RCVS chapter [1][2]" },
          { t: "Primary CNS vasculitis", ok: false, harm: 20, pit: "steroid", why: "Vasculitis has gradual headache and abnormal CSF." },
          { t: "Aneurysmal SAH", ok: false, harm: 15, why: "No basal blood or aneurysm." },
          { t: "Tension headache", ok: false, harm: 20, why: "Thunderclap onset with arterial changes." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Stop vasoactive triggers; avoid straining; nimodipine may abort headaches; analgesia, BP control, seizure treatment; avoid glucocorticoids and intra-arterial vasodilators.",
        options: [
          { t: "Stop pseudoephedrine and other vasoactive drugs", ok: true, why: "Removing vasoactive triggers helps.", ref: "RCVS chapter [1]" },
          { t: "Avoid straining (stool softener)", ok: true, why: "Straining triggers attacks." },
          { t: "Nimodipine may abort headaches", ok: true, why: "Nimodipine is suggested for headaches." },
          { t: "Glucocorticoids", ok: false, harm: 30, pit: "steroid", why: "Glucocorticoids are linked to poor outcome." }
        ] },
      { type: "choose", tag: "Monitor", q: "What to watch for in the coming weeks?", sec: "manage",
        teach: "~1/3: cSAH, ICH, PRES, seizure (early); stroke (later). Monitor first weeks for haemorrhage then ischaemia. Early angiogram may be normal — repeat. Postpartum may be fulminant.",
        options: [
          { t: "Haemorrhage early, ischaemic stroke later; admit and observe; repeat imaging", ok: true, why: "Complications follow this time course.", ref: "RCVS chapter [1][2]" },
          { t: "Nothing — always benign", ok: false, harm: 25, why: "A third have complications; postpartum can be fulminant." },
          { t: "Only watch for infection", ok: false, harm: 20, why: "Watch for bleeding then stroke." },
          { t: "Discharge today", ok: false, harm: 25, why: "Monitor during the first weeks." }
        ] },
      { type: "choose", tag: "Prognosis", q: "She asks if her arteries will recover.", sec: "overview",
        teach: "Constriction resolves within ~3 months; > 90% excellent outcome; mortality 1–5%, mainly postpartum.",
        options: [
          { t: "Usually resolves within about 3 months; most recover fully; repeat imaging to confirm", ok: true, why: "Honest prognosis with follow-up.", ref: "RCVS chapter [1][2]" },
          { t: "Permanent narrowing", ok: false, harm: 15, why: "Constriction usually resolves." },
          { t: "She needs lifelong steroids", ok: false, harm: 25, pit: "steroid", why: "Avoid steroids; they worsen RCVS." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "Repeat vessel imaging confirms resolution." }
        ] }
    ],
    debrief: `<ul><li><b>Thunderclap</b> → CT (± LP) to exclude aneurysmal SAH first.</li>
      <li><b>Recurrent thunderclaps + segmental constriction</b> = RCVS.</li>
      <li><b>Stop vasoactive drugs, avoid straining, nimodipine;</b> no glucocorticoids.</li>
      <li><b>Watch</b> haemorrhage early, stroke later; resolves in ~3 months.</li></ul>`
  });

  /* ===================== 3. Moyamoya ===================== */
  add({
    id: "moyamoya-girl-flute-tia", chapter: "moyamoya", chapterTitle: "Moyamoya Disease",
    title: "Weak after blowing the flute", teaser: "A 7-year-old girl, 20 kg, has had brief episodes of right arm weakness and slurred speech — once after crying, once while blowing her flute — and once on the left side. A child with repeated TIAs needs MRI and MRA.", specialty: "Paediatric neurology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Puff of Smoke", diagnosis: "Moyamoya disease, ischaemic type",
    patient: "Girl, 7, 20 kg", setting: "Paediatric ward, JDWNRH",
    vitals: { HR: "96", BP: "100/64", RR: "20", T: "36.7 °C" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Each TIA risks a completed stroke." },
    objectives: [
      { t: "Suspect moyamoya", stages: [3] },
      { t: "Protect perfusion and treat", stages: [4, 5] },
      { t: "Surgery and the adult bleed", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "hyperventilate", t: "Hyperventilation or dehydration." },
      { id: "asp-bleed", t: "Antiplatelet in haemorrhagic moyamoya." }
    ],
    intro: "<p>A 7-year-old girl has had <b>brief episodes of weakness and slurred speech</b> — after <b>crying</b> and while <b>blowing her flute</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern", a: "<b>Five episodes in 2 months; right side three times, left once; each after crying or blowing.</b>", k: "key", min: 1, why: "TIAs with crying/overbreathing, sometimes alternating sides.", sec: "presentation" },
        { t: "Sickle cell, NF1, Down, radiotherapy", a: "None.", k: "ok", min: 1, why: "These cause moyamoya syndrome.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology now", a: "<b>Normal between episodes.</b>", k: "key", min: 1, why: "TIAs resolve fully.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI + MRA", tier: 3, tat: 1440, a: "<b>Bilateral terminal ICA stenosis with basal collaterals; small old infarct.</b>", k: "key", why: "MRI/MRA diagnoses moyamoya.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "A child with repeated TIAs or stroke → MRI + MRA. Moyamoya: progressive terminal ICA stenosis with abnormal basal collaterals; children 5–9; 6–10% of childhood ischaemic strokes.",
        options: [
          { t: "Moyamoya disease (ischaemic type)", ok: true, why: "TIAs with crying/blowing; terminal ICA stenosis with collaterals.", ref: "Moyamoya chapter [1] (consensus 2024)" },
          { t: "Focal epilepsy", ok: false, harm: 15, why: "MRA shows arterial disease." },
          { t: "Hemiplegic migraine", ok: false, harm: 15, why: "MRA confirms moyamoya, not migraine." },
          { t: "Breath-holding spells", ok: false, harm: 20, why: "Focal deficits with arterial stenosis." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Protect brain perfusion — select all.", sec: "manage",
        teach: "Keep well hydrated, normal BP and CO₂; avoid hyperventilation, dehydration, low BP.",
        options: [
          { t: "Keep well hydrated", ok: true, why: "Dehydration lowers perfusion.", ref: "Moyamoya chapter (EXPERT OPINION)" },
          { t: "Avoid hyperventilation (crying, blowing)", ok: true, why: "Low CO₂ constricts vessels." },
          { t: "Keep BP normal; avoid hypotension", ok: true, why: "Low BP causes brain ischaemia here." },
          { t: "Encourage deep fast breathing to calm her", ok: false, harm: 25, pit: "hyperventilate", why: "Hyperventilation triggers ischaemia." }
        ] },
      { type: "choose", tag: "Aspirin", q: "Haemorrhage excluded; 20 kg. Antiplatelet?", sec: "drugs",
        teach: "Ischaemic type: aspirin after haemorrhage excluded — child 3–5 mg/kg/day (20 kg → 60–100 mg); NEML aspirin 75 mg.",
        options: [
          { t: "Aspirin 75 mg daily (≈ 3.75 mg/kg, within 3–5 mg/kg)", ok: true, why: "20 × 3–5 = 60–100 mg; 75 mg fits.", ref: "Moyamoya chapter [1][2]; NEML" },
          { t: "Aspirin 750 mg daily", ok: false, harm: 35, why: "Tenfold error: the dose is 75 mg." },
          { t: "Warfarin", ok: false, harm: 20, why: "Antiplatelet is used for ischaemic moyamoya." },
          { t: "No antiplatelet despite TIAs", ok: false, harm: 15, why: "Antiplatelet suits the ischaemic type." }
        ] },
      { type: "choose", tag: "Surgery", q: "She keeps having TIAs.", sec: "manage",
        teach: "Revascularisation for ischaemic symptoms, cognitive decline or perfusion deficit: indirect (EDAS) first in children; combined direct + indirect in adults. Angiography and surgery via referral to India.",
        options: [
          { t: "Refer abroad for angiography and indirect revascularisation (EDAS)", ok: true, why: "Indirect bypass is first choice in children.", ref: "Moyamoya chapter (consensus 2024); Bhutan note" },
          { t: "Increase aspirin to 300 mg", ok: false, harm: 20, why: "Recurrent TIAs need revascularisation." },
          { t: "Carotid endarterectomy", ok: false, harm: 25, why: "Not a moyamoya treatment." },
          { t: "Wait for a stroke first", ok: false, harm: 30, why: "Revascularise for ischaemic symptoms." }
        ] },
      { type: "choose", tag: "Adult bleed", scene: "<p>A <b>40-year-old</b> with moyamoya presents with an <b>intraventricular haemorrhage</b>.</p>", q: "Antiplatelet?", sec: "manage",
        teach: "Haemorrhagic type: no antiplatelet; neurosurgery; revascularise after the clot absorbs (1–3 months); treat circle-of-Willis aneurysms.",
        options: [
          { t: "No antiplatelet; neurosurgery; revascularise after 1–3 months", ok: true, why: "Haemorrhagic moyamoya avoids antiplatelets.", ref: "Moyamoya chapter (consensus 2024)" },
          { t: "Aspirin 75 mg", ok: false, harm: 30, pit: "asp-bleed", why: "No antiplatelet in haemorrhagic type." },
          { t: "Clopidogrel", ok: false, harm: 30, pit: "asp-bleed", why: "No antiplatelet in haemorrhagic type." },
          { t: "Immediate bypass during the bleed", ok: false, harm: 20, why: "Wait for the clot to absorb." }
        ] }
    ],
    debrief: `<ul><li><b>Child with repeated TIAs</b> (after crying/blowing) → MRI + MRA.</li>
      <li><b>Hydrate, normal BP and CO₂;</b> avoid hyperventilation.</li>
      <li><b>Aspirin 3–5 mg/kg</b> (20 kg → 75 mg) if ischaemic; EDAS in children.</li>
      <li><b>Haemorrhagic type:</b> no antiplatelet.</li></ul>`
  });

  /* ===================== 4. Ruptured AVM ===================== */
  add({
    id: "avm-young-lobar-bleed-seizure", chapter: "cerebral-avm", chapterTitle: "Brain arteriovenous malformation (AVM)",
    title: "A bleed at twenty-four", teaser: "A 24-year-old non-smoker with normal BP had a seizure and sudden headache. CT shows a right parietal haemorrhage. Young, lobar, no hypertension — look for the cause, stabilise, and plan referral.", specialty: "Neurosurgery", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Young Lobar Bleed", diagnosis: "Ruptured brain arteriovenous malformation",
    patient: "Man, 24", setting: "Emergency room, JDWNRH",
    vitals: { BP: "172/96", HR: "64", GCS: "14", T: "36.8 °C" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 3, why: "Rebleeding risk is highest early after rupture." },
    objectives: [
      { t: "Find the cause", stages: [3] },
      { t: "Stabilise", stages: [4] },
      { t: "Definitive plan and counselling", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "label-htn", t: "Calling it hypertensive ICH." },
      { id: "partial", t: "Believing partial embolisation removes risk." }
    ],
    intro: "<p>A 24-year-old man had a <b>seizure and sudden headache</b>. CT: <b>right parietal haemorrhage</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, drugs, past seizures", a: "<b>Normal BP before; no drugs; two brief left-arm jerking episodes last year.</b>", k: "key", min: 1, why: "Young, normotensive, prior focal seizures suggest AVM.", sec: "presentation" },
        { t: "Anticoagulants, trauma", a: "None.", k: "ok", min: 1, why: "Exclude other causes.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology, bruit", a: "<b>Mild left arm weakness; cranial bruit.</b>", k: "key", min: 1, why: "Cranial bruit suggests AVM.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CTA", tier: 3, tat: 60, a: "<b>3 cm right parietal nidus with superficial venous drainage.</b>", k: "key", why: "CTA shows the AVM.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause?", sec: "ddx",
        teach: "Hypertensive ICH: older, deep. AVM: haemorrhage (38–71%), seizures (18–40%); arteries flow directly into veins. DSA gold standard.",
        options: [
          { t: "Ruptured brain AVM", ok: true, why: "Young, lobar, bruit, CTA nidus.", ref: "AVM chapter [1][2]" },
          { t: "Hypertensive ICH", ok: false, harm: 20, pit: "label-htn", why: "Hypertensive bleeds are older and deep." },
          { t: "Cavernoma", ok: false, harm: 15, why: "Cavernomas are angiographically occult." },
          { t: "Haemorrhagic tumour", ok: false, harm: 15, why: "CTA shows an AVM nidus, not tumour." }
        ] },
      { type: "choose", tag: "Stabilise", multi: true, q: "Stabilise locally — select all.", sec: "manage",
        teach: "Stabilise bleeds and seizures locally; levetiracetam or other for seizures; control BP (labetalol in acute ICH).",
        options: [
          { t: "Levetiracetam for seizures", ok: true, why: "Levetiracetam gives seizure control.", ref: "AVM chapter [2]" },
          { t: "Control BP with IV labetalol", ok: true, why: "Labetalol gives BP control in acute ICH." },
          { t: "Neurosurgical opinion and plan referral for DSA", ok: true, why: "DSA confirms and plans treatment." },
          { t: "Aspirin for stroke prevention", ok: false, harm: 30, why: "This is a haemorrhage; no antiplatelets." }
        ] },
      { type: "choose", tag: "Grade", q: "How is surgical risk estimated?", sec: "overview",
        teach: "Spetzler-Martin: size, eloquence, deep drainage; higher grade = higher surgical risk.",
        options: [
          { t: "Spetzler-Martin: size, eloquence of nearby brain, deep venous drainage", ok: true, why: "Spetzler-Martin grades surgical risk.", ref: "AVM chapter [3]" },
          { t: "GCS alone", ok: false, harm: 15, why: "Spetzler-Martin grades the AVM." },
          { t: "Age alone", ok: false, harm: 15, why: "Size, eloquence and drainage matter." },
          { t: "Hunt and Hess", ok: false, harm: 15, why: "That grades aneurysmal SAH." }
        ] },
      { type: "choose", tag: "Options", q: "He asks about treatment abroad.", sec: "manage",
        teach: "Ruptured: usually treated. Microsurgery gold standard for cure. Radiosurgery < 3.5 cm: obliteration ~68% at ~3 years; bleed risk until then. Embolisation mostly adjunct; partial doesn't remove risk.",
        options: [
          { t: "Usually treated: microsurgery for cure; radiosurgery leaves risk until obliteration; partial embolisation doesn't remove risk", ok: true, why: "Accurate options for a ruptured AVM.", ref: "AVM chapter [2][5]" },
          { t: "Partial embolisation is enough", ok: false, harm: 25, pit: "partial", why: "Partial embolisation doesn't remove risk." },
          { t: "Radiosurgery cures immediately", ok: false, harm: 20, why: "Obliteration takes years; risk persists." },
          { t: "No treatment needed after a bleed", ok: false, harm: 25, why: "Ruptured AVMs are usually treated." }
        ] },
      { type: "choose", tag: "Incidental", scene: "<p>His <b>sister</b>, 30, has an <b>unruptured</b> AVM found on a scan for headache.</p>", q: "Risk?", sec: "glance",
        teach: "Rupture risk 2–4%/year unruptured; much higher first year after a bleed. Surveillance MRI annually/biennially if conservative.",
        options: [
          { t: "About 2–4% per year; specialist discussion; surveillance if conservative", ok: true, why: "Annual rupture risk for unruptured AVM.", ref: "AVM chapter [2]" },
          { t: "Zero risk", ok: false, harm: 20, why: "Unruptured AVMs bleed 2–4% per year." },
          { t: "50% per year", ok: false, harm: 15, why: "The risk is 2–4% per year." },
          { t: "Emergency surgery tonight", ok: false, harm: 20, why: "Unruptured: specialist planning." }
        ] }
    ],
    debrief: `<ul><li><b>Young, lobar ICH, seizures, bruit</b> → AVM; CTA, then DSA.</li>
      <li><b>Stabilise:</b> levetiracetam, labetalol; no antiplatelets.</li>
      <li><b>Spetzler-Martin:</b> size, eloquence, deep drainage.</li>
      <li><b>Ruptured usually treated;</b> partial embolisation doesn't remove risk; unruptured 2–4%/yr.</li></ul>`
  });

  /* ===================== 5. Budd-Chiari ===================== */
  add({
    id: "budd-chiari-pill-ascites-hb18", chapter: "budd-chiari-syndrome", chapterTitle: "Budd-Chiari Syndrome",
    title: "Ascites on the pill", teaser: "A 28-year-old woman on the combined pill has 3 weeks of RUQ pain, a tender big liver and new ascites. Her Hb is 18. Unexplained ascites with a clotting tendency — Doppler the hepatic veins.", specialty: "Hepatology", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Doppler the Veins", diagnosis: "Acute Budd-Chiari syndrome (hepatic vein thrombosis, possible MPN)",
    patient: "Woman, 28", setting: "Medical ward, JDWNRH",
    vitals: { HR: "98", BP: "112/70", T: "37.2 °C", RR: "18" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated outflow obstruction progresses to liver necrosis." },
    objectives: [
      { t: "Suspect Budd-Chiari", stages: [3] },
      { t: "Anticoagulate and open outflow", stages: [4, 5] },
      { t: "Cause and variants", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-anticoag", t: "Not anticoagulating." },
      { id: "keep-ocp", t: "Continuing the combined pill." }
    ],
    intro: "<p>A 28-year-old woman on the <b>combined pill</b> has <b>3 weeks of RUQ pain</b>, a <b>tender big liver</b> and <b>new ascites</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs, clots, alcohol", a: "<b>Combined pill 5 years; no alcohol; itchy after hot baths.</b>", k: "key", min: 1, why: "OCP and myeloproliferative disease cause hepatic vein thrombosis.", sec: "overview" },
        { t: "Hepatitis risk", a: "None; vaccinated.", k: "ok", min: 1, why: "Exclude viral cirrhosis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Tender hepatomegaly; shifting dullness; spleen tip.</b>", k: "key", min: 1, why: "Acute Budd-Chiari: RUQ pain, tender hepatomegaly, ascites.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Doppler of hepatic veins and IVC", tier: 3, tat: 120, a: "<b>Thrombosed hepatic veins; IVC patent.</b>", k: "key", why: "Doppler is the first test.", sec: "glance" },
        { t: "FBC, LFTs, INR", tier: 2, tat: 60, a: "Hb 18 g/dL; ALT 640; INR 1.3.", k: "ok", why: "High Hb suggests polycythaemia; high transaminases in acute disease.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Suspect: unexplained ascites, tender big liver, RUQ pain, especially with a clotting tendency. Causes: MPN, APS, thrombophilia, OCP, pregnancy, PNH; IVC web in Asia.",
        options: [
          { t: "Acute Budd-Chiari (hepatic vein thrombosis) — OCP and possible MPN", ok: true, why: "Doppler confirms; Hb 18 and itch suggest polycythaemia.", ref: "Budd-Chiari chapter (Merck)" },
          { t: "Alcoholic cirrhosis", ok: false, harm: 15, why: "No alcohol; hepatic veins thrombosed." },
          { t: "Acute viral hepatitis", ok: false, harm: 15, why: "Doppler shows outflow obstruction." },
          { t: "Ovarian cancer ascites", ok: false, harm: 15, why: "Hepatic vein thrombosis explains the picture." }
        ] },
      { type: "choose", tag: "Anticoagulate", q: "First treatment?", sec: "manage",
        teach: "Stop clot propagation: anticoagulate — heparin (UFH) or enoxaparin then warfarin; long-term. Support ascites (salt restriction, spironolactone, furosemide, paracentesis).",
        options: [
          { t: "Anticoagulate: heparin or enoxaparin, then long-term warfarin; treat ascites", ok: true, why: "Anticoagulation stops clot propagation.", ref: "Budd-Chiari chapter (Merck)" },
          { t: "Diuretics alone", ok: false, harm: 25, pit: "no-anticoag", why: "Anticoagulation is a cornerstone." },
          { t: "Avoid anticoagulation because INR is 1.3", ok: false, harm: 25, pit: "no-anticoag", why: "Mild INR rise doesn't prevent anticoagulation." },
          { t: "Aspirin only", ok: false, harm: 20, pit: "no-anticoag", why: "Use heparin, then warfarin, not aspirin." }
        ] },
      { type: "choose", tag: "Outflow", q: "Acute (3 weeks), no cirrhosis. Restore outflow?", sec: "manage",
        teach: "Acute (within ~4 weeks, no cirrhosis): thrombolysis ± stent. IVC web/short stenosis: angioplasty with stent. Not dilatable: TIPS. Fulminant/decompensated cirrhosis: transplant. Referral abroad.",
        options: [
          { t: "Refer for thrombolysis ± stent (acute, no cirrhosis)", ok: true, why: "Within 4 weeks without cirrhosis, thrombolysis is considered.", ref: "Budd-Chiari chapter (Merck); Bhutan note" },
          { t: "Liver transplant first", ok: false, harm: 20, why: "Transplant is for fulminant failure or decompensated cirrhosis." },
          { t: "No intervention ever", ok: false, harm: 20, why: "Untreated complete obstruction is usually fatal in 3–5 years." },
          { t: "Surgical shunt tonight", ok: false, harm: 15, why: "Thrombolysis or angioplasty first." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Address the cause — select all.", sec: "manage",
        teach: "Stop the combined pill; haematology for MPN or PNH; pregnancy — LMWH.",
        options: [
          { t: "Stop the combined pill", ok: true, why: "OCP is a thrombotic cause.", ref: "Budd-Chiari chapter (Merck)" },
          { t: "Haematology for MPN (Hb 18) and PNH", ok: true, why: "MPN is a key cause; Hb 18 suggests it." },
          { t: "Non-oestrogen contraception", ok: true, why: "Avoid oestrogen after thrombosis." },
          { t: "Continue the pill with warfarin", ok: false, harm: 25, pit: "keep-ocp", why: "Stop the combined pill; it is a cause." }
        ] },
      { type: "choose", tag: "Web", scene: "<p>A <b>50-year-old man</b> has leg oedema and <b>dilated abdominal wall veins running upward</b>; imaging shows a <b>membranous IVC web</b>.</p>", q: "Treatment?", sec: "manage",
        teach: "Asia: membranous web of suprahepatic IVC. IVC web or short hepatic vein stenosis: balloon angioplasty with stent.",
        options: [
          { t: "Balloon angioplasty with stent", ok: true, why: "Angioplasty with stent treats an IVC web.", ref: "Budd-Chiari chapter (Merck)" },
          { t: "Diuretics only", ok: false, harm: 20, why: "Open the outflow; diuretics alone fail." },
          { t: "Varicose vein stripping", ok: false, harm: 20, why: "Veins are collaterals from IVC obstruction." },
          { t: "Transplant first", ok: false, harm: 15, why: "Angioplasty first for a web." }
        ] }
    ],
    debrief: `<ul><li><b>Ascites + tender big liver + RUQ pain + clotting tendency</b> → Doppler hepatic veins.</li>
      <li><b>Anticoagulate</b> (heparin/enoxaparin → warfarin) and treat ascites.</li>
      <li><b>Acute, no cirrhosis:</b> thrombolysis ± stent; web → angioplasty + stent.</li>
      <li><b>Stop the pill;</b> haematology for MPN/PNH.</li></ul>`
  });
})();
