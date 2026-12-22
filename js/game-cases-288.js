/* Clinical Quest cases, set 288 (22 Dec 2026, session fac334e4): the last uncovered chapters, part 2.
   Shingles on the forehead and nose tip (aciclovir 800 mg five times daily, urgent eye review, no topical
   aciclovir), a herald patch then a 'Christmas tree' rash (RPR to exclude syphilis, reassure), a socket bleeding
   4 hours after extraction in a man who keeps spitting (bite on gauze for an hour, don't stop warfarin), a futsal
   player's Achilles rupture on ciprofloxacin (Thompson test, equinus, orthopaedics) and a diarrhoea cluster from a
   shared spring after rain (ORS and zinc, NEWARS, boil and cover water, 20-second handwashing). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Ophthalmic zoster ===================== */
  add({
    id: "zoster-v1-nose-tip-65-aciclovir-eye", chapter: "viral-skin", chapterTitle: "Viral skin infections — herpes simplex, shingles, warts and molluscum",
    title: "Blisters on the forehead and the tip of the nose", teaser: "A 65-year-old farmer from Trongsa has had burning pain over his right forehead for 4 days, and blisters for 2 days on the forehead, upper eyelid and tip of his nose. A neighbour told him to put toothpaste on them. His right eye is a little red.", specialty: "Dermatology / Ophthalmology", hue: 280, level: 2, diff: 2, band: 2,
    badge: "Watch the Nose Tip", diagnosis: "Herpes zoster ophthalmicus (V1) with Hutchinson sign",
    patient: "Man, 65", setting: "BHU Grade I, Trongsa",
    vitals: { Temp: "37.4 °C", Pain: "8/10 burning", Eye: "mildly red", Rash: "right forehead, lid, nose tip" }, start: 55, target: 13,
    decay: { grace: 10, every: 5, drop: 4, why: "Antivirals work best early; ophthalmic zoster threatens the eye." },
    objectives: [
      { t: "Recognise ophthalmic zoster", stages: [3] },
      { t: "Treat with the right antiviral", stages: [4, 5] },
      { t: "Refer and counsel", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "topical", t: "Topical aciclovir or antibiotic instead of oral aciclovir." },
      { id: "eye", t: "Not sending ophthalmic zoster for urgent eye review." }
    ],
    intro: "<p><b>Painful one-sided blisters on the forehead, eyelid and nose tip</b> in a 65-year-old.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain before the rash, duration, chickenpox in the past", a: "<b>Burning pain 4 days ago, blisters 2 days ago; chickenpox as a child.</b>", k: "key", min: 1, why: "Pain before a dermatomal rash is typical of zoster, a reactivation of chickenpox virus.", sec: "presentation" },
        { t: "Vision, eye pain, photophobia", a: "<b>Gritty right eye, mild blur, dislikes bright light.</b>", k: "key", min: 1, why: "Eye symptoms in V1 zoster mean the eye may be involved.", sec: "staging" },
        { t: "Diabetes, steroids, HIV risk, cancer", a: "<b>None known.</b>", k: "key", min: 1, why: "Immunocompromise changes urgency and route of treatment.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rash distribution", a: "<b>Grouped vesicles on a red base, right forehead, upper lid and nose tip; stops at the midline.</b>", k: "key", min: 1, why: "One dermatome, not crossing the midline; the nose tip means the nasociliary branch, linked to eye involvement.", sec: "presentation" },
        { t: "Eye: redness, visual acuity", a: "<b>Right eye injected; acuity 6/12 right, 6/6 left.</b>", k: "key", min: 1, why: "Reduced acuity in a red eye with V1 zoster is an emergency.", sec: "staging" },
        { t: "Burst the blisters with a needle to drain them", a: "Raw, weeping skin.", k: "harm", harm: 5, min: 1, why: "Bursting blisters adds infection risk; keep lesions dry.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "None — clinical diagnosis", tier: 1, tat: 0, a: "<b>Typical dermatomal zoster.</b>", k: "key", why: "Zoster is a clinical diagnosis; a Tzanck smear only if doubtful and a pathologist is available.", sec: "invest" },
        { t: "Skin biopsy before treating", tier: 3, tat: 120, a: "Would delay treatment by days.", k: "harm", harm: 10, why: "Waiting for a biopsy delays antivirals, which work early.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "staging",
        teach: "Zoster near the eye (V1: forehead, eyelid, tip of the nose) needs ophthalmology. Ear zoster with facial palsy needs ENT. Disseminated lesions in the immunocompromised need IV aciclovir.",
        options: [
          { t: "Herpes zoster ophthalmicus — V1 shingles with nose-tip involvement", ok: true, why: "The forehead, eyelid and nose tip are the ophthalmic division; the eye is at risk.", ref: "Merck; viral-skin chapter" },
          { t: "Impetigo", ok: false, harm: 10, why: "Impetigo has honey crusts and is not dermatomal or painful before the rash." },
          { t: "Chickenpox", ok: false, harm: 10, why: "Chickenpox is generalised crops, not one painful dermatome." },
          { t: "Contact dermatitis from toothpaste", ok: false, harm: 10, why: "The pain came before the rash and it follows a nerve." }
        ] },
      { type: "choose", tag: "Antiviral", q: "Which antiviral treatment?", sec: "manage",
        teach: "STG: oral aciclovir 800 mg five times daily for 10–14 days, started within 5 days; no topical antibiotic or aciclovir on zoster lesions. Merck: best within 72 hours, still treat with new lesions.",
        options: [
          { t: "Oral aciclovir 800 mg five times daily for 10–14 days, starting today", ok: true, why: "He is on day 2 of rash, inside the 5-day window, and V1 zoster always needs treatment.", ref: "STG 2024 §16.1.3" },
          { t: "Aciclovir cream on the blisters", ok: false, harm: 20, pit: "topical", why: "Topical aciclovir does not work for zoster; oral treatment is needed." },
          { t: "Aciclovir 400 mg three times daily for 5 days", ok: false, harm: 15, why: "That is the recurrent genital herpes dose, far too low for zoster." },
          { t: "Aciclovir 8,000 mg five times daily", ok: false, harm: 25, why: "That is a tenfold overdose; it risks kidney injury and neurotoxicity." }
        ] },
      { type: "choose", tag: "Skin care", multi: true, q: "Supportive care — select all.", sec: "manage",
        teach: "Analgesia; wet compresses; keep lesions dry; no topical antibiotic or aciclovir on zoster; no traditional pastes.",
        options: [
          { t: "Analgesia for the burning pain", ok: true, why: "Zoster pain is severe and needs treating from the start.", ref: "viral-skin chapter" },
          { t: "Cool wet compresses and keep the lesions clean and dry", ok: true, why: "Simple care eases pain and reduces infection.", ref: "STG 2024" },
          { t: "No toothpaste, herbal pastes or topical antibiotics", ok: true, why: "Topical agents add irritation and infection risk without benefit.", ref: "STG 2024" },
          { t: "Neomycin ointment on every blister", ok: false, harm: 15, pit: "topical", why: "The STG says no topical antibiotics on zoster." }
        ] },
      { type: "choose", tag: "Eye", q: "His acuity is reduced and the eye is red. What next?", sec: "staging",
        teach: "Ophthalmic zoster (forehead, eyelid, tip of the nose): urgent eye review. Aciclovir 3% eye ointment is on the NEML for hospitals with an ophthalmologist.",
        options: [
          { t: "Start oral aciclovir now and refer the same day for urgent eye review", ok: true, why: "Keratitis and uveitis can cause permanent visual loss without specialist care.", ref: "Merck; viral-skin chapter" },
          { t: "Review in 2 weeks if the eye is still red", ok: false, harm: 20, pit: "eye", why: "Waiting risks permanent damage to the eye." },
          { t: "Steroid eye drops from the BHU", ok: false, harm: 20, pit: "eye", why: "Steroid drops without specialist assessment can worsen herpetic eye disease." },
          { t: "Antibiotic eye drops and reassure", ok: false, harm: 15, pit: "eye", why: "This is viral and needs eye review, not reassurance." }
        ] },
      { type: "choose", tag: "Counsel", q: "What do you tell him about the pain?", sec: "followup",
        teach: "Counsel about zoster pain duration; postherpetic neuralgia is commoner in older adults and can last months.",
        options: [
          { t: "Pain can persist for months (postherpetic neuralgia), especially at his age; come back for treatment if it does", ok: true, why: "Older adults are at higher risk of long-lasting nerve pain, which can be treated.", ref: "viral-skin chapter" },
          { t: "The pain always stops when the blisters crust", ok: false, harm: 10, why: "Postherpetic neuralgia can last months after healing." },
          { t: "He is now contagious for life", ok: false, harm: 10, why: "He is contagious only while blisters are open, not for life." },
          { t: "Shingles never comes with eye problems", ok: false, harm: 10, why: "Ophthalmic zoster is exactly the eye risk." }
        ] }
    ],
    debrief: `<ul><li>Zoster: pain then grouped vesicles in <b>one dermatome</b>, not crossing the midline.</li>
      <li>STG: <b>aciclovir 800 mg five times daily for 10–14 days</b>, within 5 days; no topical aciclovir or antibiotic.</li>
      <li><b>Forehead, eyelid, tip of nose = ophthalmic</b>: urgent eye review.</li>
      <li>Older adults: postherpetic neuralgia common; immunocompromised or disseminated: IV aciclovir.</li></ul>`
  });

  /* ===================== 2. Pityriasis rosea ===================== */
  add({
    id: "pr-herald-christmas-tree-rpr-reassure", chapter: "pr-papular-fde", chapterTitle: "Pityriasis rosea, papular urticaria and fixed drug eruption",
    title: "One patch, then dozens", teaser: "A 20-year-old trainee in Thimphu had one pink, scaly oval patch on his chest 10 days ago. A pharmacist sold him an antifungal cream. Now he has dozens of smaller oval patches across his back and is worried about a sexual encounter two months ago.", specialty: "Dermatology", hue: 330, level: 2, diff: 2, band: 2,
    badge: "Herald Then Christmas Tree", diagnosis: "Pityriasis rosea (secondary syphilis excluded by RPR)",
    patient: "Man, 20", setting: "Dermatology OPD, district hospital",
    vitals: { Temp: "36.8 °C", Itch: "mild", Palms: "clear", Nodes: "none" }, start: 55, target: 70,
    decay: { grace: 65, every: 5, drop: 3, why: "Unnecessary drugs continue; a syphilis diagnosis could be missed." },
    objectives: [
      { t: "Recognise pityriasis rosea", stages: [3] },
      { t: "Exclude syphilis", stages: [4] },
      { t: "Treat and advise", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "tinea", t: "Treating pityriasis rosea as tinea for weeks." },
      { id: "syph", t: "Missing secondary syphilis." }
    ],
    intro: "<p><b>A herald patch followed 10 days later by many oval patches on the back</b>, with a recent sexual exposure.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "First lesion, spread, itch", a: "<b>One large patch first; many smaller ones a week later; mild itch.</b>", k: "key", min: 1, why: "A single herald patch then a crop on the trunk is typical of pityriasis rosea.", sec: "presentation" },
        { t: "Sexual history, genital ulcer, sore throat, new drugs", a: "<b>Unprotected sex 2 months ago; no ulcer; no sore throat; no new medicines.</b>", k: "key", min: 1, why: "Secondary syphilis mimics PR; a recent sore throat suggests guttate psoriasis; drugs can cause PR-like rashes.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern on the back", a: "<b>Oval pink patches with collarette scale along the skin lines, 'Christmas tree' pattern; a larger herald patch on the chest.</b>", k: "key", min: 1, why: "Lesions following skin lines on the back are characteristic.", sec: "patho" },
        { t: "Palms, soles, mouth, genitals, nodes", a: "<b>Palms and soles clear; no mucosal lesions; no nodes.</b>", k: "key", min: 1, why: "Palms, soles and nodes would point to secondary syphilis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Investigations.", items: [
        { t: "RPR (syphilis serology)", tier: 1, tat: 60, a: "<b>Non-reactive.</b>", k: "key", why: "Adults with suspected PR need syphilis serology to exclude secondary syphilis.", sec: "invest" },
        { t: "Skin scraping for fungus (KOH)", tier: 2, tat: 30, a: "Negative.", k: "ok", why: "A KOH test can help if tinea is a real concern, as tinea has an active edge.", sec: "ddx" },
        { t: "Skin biopsy", tier: 3, tat: 120, a: "Not needed.", k: "low", why: "The diagnosis is clinical; a biopsy adds cost and a scar.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "Pityriasis rosea: adolescents and young adults; single herald patch with collarette scale, then many oval patches on the trunk; mild itch; clears in 6–8 weeks (Merck: about 5 weeks). Possibly HHV-6/7.",
        options: [
          { t: "Pityriasis rosea", ok: true, why: "A herald patch followed by oval trunk patches in a Christmas-tree pattern is classic.", ref: "STG 2024 §16.2.5; Merck" },
          { t: "Tinea corporis — continue the antifungal", ok: false, harm: 15, pit: "tinea", why: "Tinea has an active edge and does not erupt in crops; weeks of antifungal are wasted." },
          { t: "Guttate psoriasis", ok: false, harm: 10, why: "Guttate psoriasis has thicker scale and follows a sore throat." },
          { t: "Scabies", ok: false, harm: 10, why: "Scabies has burrows in the finger webs and very itchy family members." }
        ] },
      { type: "choose", tag: "Syphilis", q: "Why test for syphilis, and what does the result mean?", sec: "ddx",
        teach: "Secondary syphilis can look like PR: palms and soles, nodes; RPR. PR in adults: syphilis serology to exclude secondary syphilis.",
        options: [
          { t: "Secondary syphilis mimics PR; a non-reactive RPR with clear palms and soles excludes it here", ok: true, why: "The test and examination together safely rule out the main dangerous mimic.", ref: "pr-papular-fde chapter" },
          { t: "Treat him with benzathine penicillin anyway", ok: false, harm: 15, pit: "syph", why: "The RPR is non-reactive and the picture is PR; treatment is not indicated." },
          { t: "Testing is pointless because syphilis never causes a rash", ok: false, harm: 15, pit: "syph", why: "Secondary syphilis classically causes a widespread rash." },
          { t: "Only test if he has a genital ulcer now", ok: false, harm: 10, pit: "syph", why: "The chancre may have healed; secondary syphilis can appear without an ulcer." }
        ] },
      { type: "choose", tag: "Treat", q: "Management?", sec: "manage",
        teach: "Explain it clears on its own in 6–8 weeks; cetirizine once daily if itchy; triamcinolone 0.1% twice daily for symptoms; sunlight may hasten resolution.",
        options: [
          { t: "Reassure it clears in 6–8 weeks; cetirizine once daily for itch; triamcinolone 0.1% twice daily if needed", ok: true, why: "PR is self-limiting; treatment is only for symptoms.", ref: "STG 2024 §16.2.5" },
          { t: "Oral griseofulvin for 6 weeks", ok: false, harm: 15, pit: "tinea", why: "Antifungals do nothing for PR." },
          { t: "Oral prednisolone 60 mg daily for a month", ok: false, harm: 20, why: "High-dose steroids are not needed for a mild, self-limiting rash." },
          { t: "IV antibiotics", ok: false, harm: 20, why: "PR is not a bacterial infection, so antibiotics cannot help." }
        ] },
      { type: "choose", tag: "Advice", q: "When should he come back, and who needs special care?", sec: "staging",
        teach: "Refer persistent PR. PR in the first 15 weeks of pregnancy is linked to preterm birth or fetal loss — refer; aciclovir may be offered.",
        options: [
          { t: "Return if it persists beyond about 8 weeks; pregnant women with PR, especially before 15 weeks, need referral", ok: true, why: "Persistent rash needs review, and PR in early pregnancy carries fetal risks.", ref: "Merck; pr-papular-fde chapter" },
          { t: "He must stay off work for 2 months", ok: false, harm: 10, why: "PR does not need isolation." },
          { t: "It will recur every year", ok: false, harm: 10, why: "Recurrence of pityriasis rosea is rare, so this is untrue." },
          { t: "PR in pregnancy is always harmless", ok: false, harm: 15, why: "Early pregnancy PR is linked to preterm birth and fetal loss." }
        ] }
    ],
    debrief: `<ul><li>PR: <b>herald patch</b> with collarette scale, then oval trunk patches along skin lines; clears in <b>6–8 weeks</b>.</li>
      <li>Adults: <b>RPR</b> to exclude secondary syphilis (palms, soles, nodes).</li>
      <li>Reassure; cetirizine; triamcinolone 0.1% twice daily for itch; no antifungals.</li>
      <li>PR before 15 weeks of pregnancy: refer (preterm birth, fetal loss).</li></ul>`
  });

  /* ===================== 3. Bleeding socket ===================== */
  add({
    id: "socket-bleed-4h-spitting-warfarin-gauze-hour", chapter: "oral-health", chapterTitle: "Oral health — teething, tooth care, bleeding after extraction and jaw joint pain",
    title: "Still bleeding 4 hours after the extraction", teaser: "A 58-year-old man had a lower molar pulled this morning. Four hours later he comes back with a cup of bloody saliva. He has been spitting every few minutes and checking the gauze. He takes warfarin for a heart valve and wants to stop it.", specialty: "Dental / General practice", hue: 15, level: 1, diff: 1, band: 1,
    badge: "Bite and Leave It", diagnosis: "Post-extraction socket bleeding in a patient on warfarin",
    patient: "Man, 58", setting: "Emergency room, district hospital (evening)",
    vitals: { BP: "158/90", HR: "88", Bleeding: "oozing from socket", Saliva: "blood-stained" }, start: 60, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each spit and check pulls off the clot and restarts the bleeding." },
    objectives: [
      { t: "Assess the bleeding", stages: [3] },
      { t: "First aid that works", stages: [4, 5] },
      { t: "Warfarin and escalation", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "check", t: "Checking the gauze or rinsing, so the clot keeps breaking." },
      { id: "stopwarf", t: "Stopping warfarin without the prescriber." }
    ],
    intro: "<p><b>Oozing from a tooth socket 4 hours after extraction</b> in a man on warfarin who keeps spitting.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "How much blood, spitting, rinsing, smoking", a: "<b>Spitting every few minutes, rinsed twice with salt water, smoked one cigarette.</b>", k: "key", min: 1, why: "A little blood in saliva looks like a lot; spitting, rinsing and smoking dislodge the clot.", sec: "patho" },
        { t: "Anticoagulants, liver disease, bleeding disorders", a: "<b>Warfarin for a mechanical mitral valve; last INR 2.8 two weeks ago; no liver disease.</b>", k: "key", min: 1, why: "Anticoagulants, liver disease and bleeding disorders explain bleeding that won't stop.", sec: "presentation" }
      ] },
      { type: "exam", q: "Look.", hint: "Each step takes about 1 minute.", items: [
        { t: "Socket and pulse", a: "<b>Loose clot over the socket with steady ooze; pulse 88, BP 158/90.</b>", k: "key", min: 1, why: "A loose clot must be removed before pressure; raised BP also dislodges clots.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "INR and FBC", tier: 2, tat: 60, a: "<b>INR 3.0; Hb 13.6 g/dL.</b>", k: "key", why: "Persistent post-extraction bleeding: FBC and clotting (INR if on warfarin).", sec: "invest" },
        { t: "Dental X-ray", tier: 2, tat: 30, a: "Empty socket.", k: "low", why: "An X-ray does not stop bleeding.", sec: "invest" }
      ] },
      { type: "choose", tag: "Assess", q: "How serious is this?", sec: "presentation",
        teach: "Bleeding after extraction usually comes from small vessels and stops with local measures; the amount in saliva looks worse than it is. The clot is fragile in the first day.",
        options: [
          { t: "Local socket bleeding from a dislodged clot, made worse by spitting and smoking; usually controlled by local pressure", ok: true, why: "His Hb is normal and the INR is in range; the clot keeps breaking.", ref: "STG 2024 §17.3; Merck" },
          { t: "Life-threatening haemorrhage: transfuse now", ok: false, harm: 20, why: "His Hb is 13.6 and observations are stable; transfusion is not needed." },
          { t: "Warfarin overdose: give vitamin K 10 mg IV", ok: false, harm: 20, pit: "stopwarf", why: "His INR of 3.0 suits a mechanical valve; reversing it risks valve thrombosis." },
          { t: "It is normal; send him home with no advice", ok: false, harm: 15, why: "Without the right technique the bleeding will continue." }
        ] },
      { type: "choose", tag: "Pressure", q: "What first aid?", sec: "manage",
        teach: "Remove loose clot; fold clean gauze (or a damp tea bag) over the socket; bite firmly for up to an hour without checking; repeat 2–3 times. Ice pack outside the cheek, wrapped.",
        options: [
          { t: "Remove the loose clot, fold clean gauze over the socket and bite firmly for up to an hour without checking", ok: true, why: "Continuous pressure lets a stable clot form; checking breaks it.", ref: "Merck; STG 2024 §17.3" },
          { t: "Bite on gauze for 2 minutes, then check", ok: false, harm: 15, pit: "check", why: "Checking every few minutes keeps breaking the clot." },
          { t: "Rinse the mouth with warm salt water every 10 minutes", ok: false, harm: 15, pit: "check", why: "Rinsing dislodges the clot in the first 24 hours." },
          { t: "Pack the socket with cotton wool soaked in kerosene", ok: false, harm: 25, why: "Kerosene is toxic and irritant." }
        ] },
      { type: "choose", tag: "Home care", multi: true, q: "Advice for the next 24 hours — select all.", sec: "manage",
        teach: "Head elevated; no spitting, rinsing, heavy lifting or bending; no smoking or alcohol for 24 hours; ice outside the cheek.",
        options: [
          { t: "No spitting or rinsing; swallow the saliva", ok: true, why: "Spitting creates suction that pulls the clot out.", ref: "STG 2024 §17.3" },
          { t: "No smoking or alcohol for 24 hours", ok: true, why: "Both dislodge the clot and delay healing.", ref: "STG 2024 §17.3" },
          { t: "Keep the head raised and use a wrapped ice pack on the cheek", ok: true, why: "Elevation and cold reduce bleeding.", ref: "STG 2024 §17.3" },
          { t: "Drink through a straw to rest the socket", ok: false, harm: 10, why: "Sucking through a straw also dislodges the clot." }
        ] },
      { type: "choose", tag: "Warfarin", q: "He wants to stop his warfarin. What do you say?", sec: "conflicts",
        teach: "Anticoagulants before minor dental work: usually continue; individualise for invasive procedures; do not stop without the prescriber.",
        options: [
          { t: "Don't stop it — his valve needs it; his INR is in range and local measures should work; discuss with his prescriber if bleeding persists", ok: true, why: "Stopping warfarin with a mechanical valve risks valve thrombosis and stroke.", ref: "Merck; oral-health chapter" },
          { t: "Stop warfarin for a week", ok: false, harm: 25, pit: "stopwarf", why: "A week off warfarin with a mechanical valve is dangerous." },
          { t: "Double his warfarin to thin the blood evenly", ok: false, harm: 25, why: "That would increase bleeding." },
          { t: "Swap to aspirin", ok: false, harm: 20, pit: "stopwarf", why: "Aspirin does not protect a mechanical valve." }
        ] },
      { type: "choose", tag: "Escalate", q: "After 3 rounds of firm pressure it still oozes. Next?", sec: "staging",
        teach: "Bleeding not controlled after 2–3 rounds of pressure → dental team (local anaesthetic, curettage, suture, haemostatic agent).",
        options: [
          { t: "Call the dental team for local anaesthetic, suture and a haemostatic agent", ok: true, why: "Persistent bleeding after proper pressure needs dental procedures.", ref: "oral-health chapter (staging)" },
          { t: "Keep biting gauze all night at home", ok: false, harm: 15, why: "Pressure has failed three times; he needs the dental team." },
          { t: "Give IV vitamin K and FFP", ok: false, harm: 20, pit: "stopwarf", why: "Reversal is not indicated for a local ooze with a therapeutic INR." },
          { t: "Cauterise the gum with a hot spoon", ok: false, harm: 25, why: "A hot metal spoon causes burns and does not seal the socket." }
        ] }
    ],
    debrief: `<ul><li>Remove loose clot; <b>bite firmly on gauze or a tea bag for up to an hour without checking</b>; repeat 2–3 times.</li>
      <li>No spitting, rinsing, straws, smoking or alcohol for 24 h; head up; ice outside.</li>
      <li><b>Do not stop warfarin</b> without the prescriber; check INR and FBC if persistent.</li>
      <li>Not controlled after 2–3 rounds → dental team (suture, haemostatic). Dry socket = pain from day 2–3.</li></ul>`
  });

  /* ===================== 4. Achilles rupture ===================== */
  add({
    id: "achilles-futsal-cipro-thompson-equinus", chapter: "achilles-ganglion", chapterTitle: "Achilles Tendon Problems and Ganglion Cysts",
    title: "Someone kicked my heel", teaser: "A 42-year-old man playing futsal felt 'someone kick my heel' and fell. Nobody was behind him. He can still move his foot down a little and walks flat-footed. He finished a course of ciprofloxacin for a urine infection last week.", specialty: "Orthopaedics / Emergency", hue: 50, level: 2, diff: 2, band: 2,
    badge: "No Plantarflexion, No Tendon", diagnosis: "Complete Achilles tendon rupture (after fluoroquinolone)",
    patient: "Man, 42", setting: "Emergency room, district hospital",
    vitals: { Pain: "moderate", Gait: "flat-footed", Tiptoe: "cannot", Swelling: "back of ankle" }, start: 55, target: 13,
    decay: { grace: 10, every: 5, drop: 3, why: "A missed rupture heals long and weak; delayed repair is harder." },
    objectives: [
      { t: "Diagnose the rupture", stages: [3, 4] },
      { t: "Immobilise and refer", stages: [5, 6] },
      { t: "Drug safety", stages: [7] }
    ],
    pitfalls: [
      { id: "sprain", t: "Calling a rupture a sprain." },
      { id: "fq", t: "Missing the fluoroquinolone link." }
    ],
    intro: "<p><b>A sudden 'kick' to the back of the ankle during futsal</b>; he cannot stand on tiptoe.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, pop, ability to push off", a: "<b>Sudden push-off, felt a kick and a pop, fell, cannot push off.</b>", k: "key", min: 1, why: "A sudden 'struck in the back of the ankle' with a pop is classic rupture.", sec: "presentation" },
        { t: "Recent medicines", a: "<b>Ciprofloxacin 500 mg twice daily for 7 days, finished last week.</b>", k: "key", min: 1, why: "Fluoroquinolones cause tendinopathy and rupture, even with minimal effort.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Palpate the tendon", a: "<b>Palpable gap 4 cm above the heel.</b>", k: "key", min: 1, why: "A gap in the watershed area is a strong sign of rupture.", sec: "presentation" },
        { t: "Thompson test (prone, squeeze the calf)", a: "<b>No foot movement on squeezing the right calf; the left plantarflexes normally.</b>", k: "key", min: 1, why: "No plantarflexion on calf squeeze means complete rupture.", sec: "qbank" },
        { t: "Ask him to hop on the injured leg", a: "He falls.", k: "harm", harm: 5, min: 1, why: "Testing by hopping risks further injury.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed — clinical diagnosis", tier: 1, tat: 0, a: "<b>Gap and positive Thompson test.</b>", k: "key", why: "Achilles rupture is a clinical diagnosis.", sec: "invest" },
        { t: "Ultrasound of the tendon", tier: 2, tat: 60, a: "Full-thickness tear.", k: "ok", why: "Ultrasound helps when the picture is unclear but must not delay splinting.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "presentation",
        teach: "Rupture: pop, can't push off or stand on tiptoe, palpable gap, weak plantarflexion, positive Thompson. Patients can still plantarflex weakly with other muscles.",
        options: [
          { t: "Complete Achilles tendon rupture", ok: true, why: "A pop, a gap and a positive Thompson test confirm complete rupture.", ref: "Merck; achilles-ganglion chapter" },
          { t: "Ankle sprain, because he can still point his foot", ok: false, harm: 20, pit: "sprain", why: "Other muscles flex the ankle weakly; this is the classic mistake." },
          { t: "Calf muscle tear only", ok: false, harm: 10, pit: "sprain", why: "In a calf tear the Thompson test is normal." },
          { t: "Plantar fasciitis", ok: false, harm: 10, why: "Plantar fasciitis is pain under the heel on first steps, not a sudden pop." }
        ] },
      { type: "choose", tag: "Thompson", q: "What does a positive Thompson test mean?", sec: "qbank",
        teach: "Patient prone, foot over the edge; squeezing the calf normally plantarflexes the foot — no movement = complete rupture.",
        options: [
          { t: "No plantarflexion on calf squeeze = the tendon is completely torn", ok: true, why: "The calf can no longer pull the heel through a torn tendon.", ref: "Merck" },
          { t: "Pain on squeezing = tendinopathy", ok: false, harm: 10, why: "Pain alone is not the test; the foot's movement is." },
          { t: "Plantarflexion means rupture", ok: false, harm: 15, pit: "sprain", why: "That is the normal response; no movement means rupture." },
          { t: "It tests for DVT", ok: false, harm: 10, why: "Thompson tests tendon continuity, not veins." }
        ] },
      { type: "choose", tag: "Immediate", q: "Immediate management?", sec: "manage",
        teach: "Immobilise in plantarflexion (equinus splint or boot), crutches, analgesia, VTE risk assessment; orthopaedic review to choose surgical repair or functional treatment.",
        options: [
          { t: "Equinus (toes-down) splint or boot, crutches, analgesia, VTE risk assessment", ok: true, why: "Plantarflexion brings the torn ends together while treatment is decided.", ref: "Merck; achilles-ganglion chapter" },
          { t: "Splint the foot at 90 degrees", ok: false, harm: 15, why: "Neutral position pulls the ends apart." },
          { t: "Encourage normal walking and calf stretches", ok: false, harm: 20, pit: "sprain", why: "Stretching a torn tendon widens the gap." },
          { t: "Steroid injection into the tendon", ok: false, harm: 25, why: "Steroid injection into the Achilles is avoided because of rupture risk." }
        ] },
      { type: "choose", tag: "Refer", q: "Which definitive plan?", sec: "conflicts",
        teach: "Most clinicians repair; several trials show functional nonoperative care (plantarflexed immobilisation + structured rehab) gives similar strength, re-rupture and return to activity. Late presentation (3 weeks) makes repair harder.",
        options: [
          { t: "Orthopaedic review within days to choose surgical repair or functional nonoperative treatment", ok: true, why: "Both give similar long-term outcomes; the choice is individualised early.", ref: "Merck; achilles-ganglion chapter" },
          { t: "No follow-up — it heals by itself", ok: false, harm: 20, why: "Without proper immobilisation it heals long and weak." },
          { t: "Refer in 3 months if still weak", ok: false, harm: 15, why: "Delayed management makes repair harder." },
          { t: "Physiotherapy only, no immobilisation", ok: false, harm: 15, why: "Functional treatment still starts with plantarflexed immobilisation." }
        ] },
      { type: "choose", tag: "Drug safety", q: "What do you record about ciprofloxacin?", sec: "drugs",
        teach: "Fluoroquinolones (ciprofloxacin, levofloxacin) cause tendinopathy and rupture. Stop at the first sign of heel-cord pain; choose another antibiotic in future.",
        options: [
          { t: "Record the fluoroquinolone-associated rupture and advise him to avoid ciprofloxacin and levofloxacin in future", ok: true, why: "The link is well known; avoiding re-exposure protects his other tendons.", ref: "Merck; achilles-ganglion chapter" },
          { t: "Ciprofloxacin has nothing to do with tendons", ok: false, harm: 15, pit: "fq", why: "Fluoroquinolones are directly toxic to tendons." },
          { t: "Give levofloxacin next time instead", ok: false, harm: 15, pit: "fq", why: "Levofloxacin is also a fluoroquinolone with the same risk." },
          { t: "Start ciprofloxacin again to prevent infection after the injury", ok: false, harm: 20, pit: "fq", why: "There is no infection, and it would worsen the tendon risk." }
        ] }
    ],
    debrief: `<ul><li>Rupture: sudden 'kick', pop, can't push off, gap, <b>positive Thompson test</b> (no plantarflexion on calf squeeze).</li>
      <li>Patients can still plantarflex weakly — don't call it a sprain.</li>
      <li><b>Equinus splint</b>, crutches, analgesia, VTE assessment; orthopaedics to choose repair or functional rehab.</li>
      <li><b>Fluoroquinolones</b> cause tendinopathy and rupture; no steroid injections into the Achilles.</li></ul>`
  });

  /* ===================== 5. WASH cluster ===================== */
  add({
    id: "wash-spring-after-rain-three-children-newars", chapter: "wash-hygiene", chapterTitle: "Water, Sanitation and Hygiene (WASH)",
    title: "Three children, one spring", teaser: "A village health worker brings three children with watery diarrhoea from houses that share one spring source. There was heavy rain and a small landslide above the spring last week. Water is stored in open drums, and the school latrine is broken.", specialty: "Public health / Paediatrics", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Follow the Spring", diagnosis: "Diarrhoea cluster from a contaminated shared water source",
    patient: "Three children (2, 5 and 7 years) and a village", setting: "BHU Grade I and the village",
    vitals: { Children: "3", Dehydration: "some (2-year-old)", Source: "shared spring", Storage: "open drums" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "More families drink the contaminated water every day the cluster goes unreported." },
    objectives: [
      { t: "Treat the children", stages: [3] },
      { t: "Report and find the source", stages: [4, 5] },
      { t: "Prevent more cases", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "noreport", t: "Treating the cases but not reporting the cluster." },
      { id: "badwash", t: "Wrong hygiene or water advice." }
    ],
    intro: "<p><b>A cluster of watery diarrhoea in children sharing one spring</b> after a landslide.</p>",
    stages: [
      { type: "history", q: "Ask the health worker and families.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, stool type, blood, vomiting, other ill people", a: "<b>Watery diarrhoea from 2 days; no blood; two adults in the same houses also ill.</b>", k: "key", min: 1, why: "More cases from one source suggest an outbreak to report.", sec: "presentation" },
        { t: "Water source, storage, treatment, latrines", a: "<b>One spring; landslide above it after rain; open drums; water not boiled; school latrine broken, some open defecation.</b>", k: "key", min: 1, why: "Landslides contaminate springs and pipes; open storage and open defecation keep the faecal–oral cycle going.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine the children.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration of each child", a: "<b>2-year-old: restless, sunken eyes, drinks eagerly (some dehydration); others no dehydration.</b>", k: "key", min: 1, why: "Hydration status decides each child's ORS plan.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool samples to the lab and notify for water testing", tier: 2, tat: 60, a: "<b>Sent; water testing requested from local authorities.</b>", k: "key", why: "Samples help identify the pathogen; water testing finds the source.", sec: "followup" },
        { t: "Blood culture for every child", tier: 2, tat: 30, a: "Not indicated.", k: "low", why: "Simple watery diarrhoea does not need blood cultures.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Treat", q: "Treatment for the children?", sec: "presentation",
        teach: "Typical scenario: ORS and zinc; report via NEWARS; advise boiling water, cleaning and covering storage containers, handwashing with soap and using latrines.",
        options: [
          { t: "ORS and zinc for all three, with the 2-year-old rehydrated under observation", ok: true, why: "ORS and zinc treat watery diarrhoea; the child with some dehydration needs supervised rehydration.", ref: "wash-hygiene chapter (typical scenario)" },
          { t: "Ciprofloxacin for all three children", ok: false, harm: 15, why: "Watery diarrhoea in children needs ORS and zinc, not routine antibiotics." },
          { t: "Loperamide syrup", ok: false, harm: 20, why: "Antidiarrhoeals are dangerous in young children." },
          { t: "Stop fluids to rest the gut", ok: false, harm: 25, why: "Withholding fluids worsens dehydration." }
        ] },
      { type: "choose", tag: "Report", q: "What do you do about the cluster?", sec: "glance",
        teach: "Report clusters of diarrhoea or jaundice through NEWARS. The STG stresses safe water and hand hygiene.",
        options: [
          { t: "Report the cluster through NEWARS today and inform the dzongkhag health team", ok: true, why: "Reporting triggers source investigation and protects the rest of the village.", ref: "wash-hygiene chapter (Bhutan note)" },
          { t: "Treat and send them home; no need to report", ok: false, harm: 20, pit: "noreport", why: "Without reporting, the source keeps infecting people." },
          { t: "Wait for 10 cases before reporting", ok: false, harm: 15, pit: "noreport", why: "Clusters should be reported early." },
          { t: "Tell the families not to tell anyone", ok: false, harm: 20, pit: "noreport", why: "Hiding an outbreak harms the community." }
        ] },
      { type: "choose", tag: "Source", q: "What is the most likely route?", sec: "patho",
        teach: "Faecal–oral route: faeces in the environment (open defecation, broken latrines) reach people through fluids, fields, flies, fingers and food. Springs and pipe schemes can be contaminated after monsoon landslides.",
        options: [
          { t: "Faecal contamination of the shared spring after the landslide, spread by untreated, uncovered stored water", ok: true, why: "One shared source, a landslide and open drums fit the faecal–oral route.", ref: "WHO 2026; wash-hygiene chapter" },
          { t: "Mosquito bites", ok: false, harm: 10, why: "Mosquitoes spread malaria and dengue, not watery diarrhoea." },
          { t: "Cold weather", ok: false, harm: 10, why: "Cold does not cause diarrhoeal outbreaks." },
          { t: "Spirits angered by the landslide", ok: false, harm: 10, why: "The cause is contamination of the water source." }
        ] },
      { type: "choose", tag: "Water", multi: true, q: "Advice for every household — select all.", sec: "manage",
        teach: "Use the safest source; treat at home if doubtful (boil, chlorinate, filter); store covered; clean containers. A toilet for every household; safe disposal of child faeces; no open defecation; latrines away from water sources.",
        options: [
          { t: "Boil or treat drinking water until the spring is cleared", ok: true, why: "Household treatment makes doubtful water safe.", ref: "WHO 2026" },
          { t: "Clean the drums and keep them covered", ok: true, why: "Covered storage reduces contamination and mosquito breeding.", ref: "WHO 2026" },
          { t: "Use latrines, repair the school latrine and dispose of child faeces safely", ok: true, why: "Stopping open defecation breaks the faecal–oral cycle.", ref: "WHO sanitation 2026" },
          { t: "Keep drinking the spring water but add sugar", ok: false, harm: 15, pit: "badwash", why: "Sugar does nothing to make contaminated water safe." }
        ] },
      { type: "choose", tag: "Hands", q: "What handwashing advice?", sec: "manage",
        teach: "Wet hands with clean running water; apply soap; lather backs, between fingers and under nails; scrub at least 20 seconds; rinse; dry. Sanitiser ≥60% alcohol only if soap and water are not available. Key times: after the toilet, after cleaning a child, before food.",
        options: [
          { t: "Soap and running water, scrub at least 20 seconds, especially after the toilet, after cleaning a child and before food", ok: true, why: "Proper handwashing with soap at key times prevents faecal–oral spread.", ref: "CDC 2024" },
          { t: "A quick rinse with water is enough", ok: false, harm: 15, pit: "badwash", why: "Germs remain without soap and a 20-second scrub." },
          { t: "Sanitiser of 20% alcohol instead of soap", ok: false, harm: 15, pit: "badwash", why: "Sanitiser needs at least 60% alcohol and is second choice to soap." },
          { t: "Wash hands only once a day", ok: false, harm: 15, pit: "badwash", why: "Hands must be washed at each key time." }
        ] }
    ],
    debrief: `<ul><li>Cluster from one source: treat (<b>ORS + zinc</b>), <b>report via NEWARS</b>, check the water source and latrines.</li>
      <li>Water: safest source, <b>boil or treat</b>, store covered, clean containers; springs contaminated after landslides.</li>
      <li>Sanitation: a toilet for every household, no open defecation, safe disposal of child faeces.</li>
      <li>Hands: soap, <b>≥20-second scrub</b>; sanitiser ≥60% alcohol if no water.</li></ul>`
  });
})();
