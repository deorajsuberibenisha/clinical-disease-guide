/* Clinical Quest cases, set 280 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — child health in the clinic.
   A 5-year-old with vulval soreness (soap/hygiene vs bloody foul discharge from a foreign body vs STI = child
   protection), toilet training with withholding constipation, an infant who can't resettle (sleep associations,
   safe sleep when bed-sharing), a 3-year-old's tantrums beaten at home, and a 9-month-old whose weight curve went
   flat on watery porridge. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Vulvovaginitis ===================== */
  add({
    id: "vulvo-5y-bubblebath-vs-bloody-fb", chapter: "vulvovaginitis-child", chapterTitle: "Vulvovaginitis in young girls",
    title: "A sore, red vulva in a 5-year-old", teaser: "A 5-year-old girl has vulval soreness, redness and a little discharge for 2 weeks, with stinging on passing urine. Her mother washes her with scented soap and bubble bath. A second girl, 6, has a persistent bloody, foul-smelling discharge.", specialty: "Paediatrics", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Plain Water", diagnosis: "Non-specific (irritant) vulvovaginitis (second girl: vaginal foreign body)",
    patient: "Girl, 5 (and girl, 6)", setting: "Paediatric OPD, district hospital",
    vitals: { Temp: "36.8 °C", Vulva: "red, mild discharge", Skin: "no whitening", Injuries: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Irritants continue; a foreign body or abuse is missed." },
    objectives: [
      { t: "Cause", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Specific causes", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Unneeded antibiotics/antifungals." },
      { id: "miss", t: "Missing a foreign body or abuse." }
    ],
    intro: "<p>Vulval soreness and mild discharge; <b>scented soap and bubble bath</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hygiene, soaps, clothing, infections, worms, behaviour, carers", a: "<b>Scented soap and bubble bath daily; wipes back to front; tight nylon tights; no night itch; no recent sore throat or diarrhoea; no behaviour change; cared for by mother and grandmother.</b>", k: "key", min: 1, why: "Ask hygiene, soaps, clothing, infections, worms, behaviour change, who cares for the child.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (frog-leg, parent present).", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin colour/texture, discharge, perianal, injuries", a: "<b>Red vulva, scant non-purulent discharge; no white crinkly skin; perianal normal; no injuries.</b>", k: "key", min: 1, why: "Frog-leg or knee-chest with parent present; look for lichen sclerosus, pus, injuries.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick (dysuria)", tier: 1, tat: 10, a: "<b>Negative.</b>", k: "key", why: "UTI is in the differential (urine culture if fever, frequency).", sec: "ddx" }
      ] },
      { type: "choose", tag: "Cause", q: "Likely cause?", sec: "glance",
        teach: "Most vulvovaginitis in young girls is non-specific — irritants (soaps, bubble baths), poor hygiene, wiping back to front. Pinworm: night itch. Pus: strep/Shigella. Bloody foul: foreign body. White skin: lichen sclerosus. STI: child protection.",
        options: [
          { t: "Non-specific irritant vulvovaginitis", ok: true, why: "Soaps, bubble bath, wiping back to front, no specific signs.", ref: "Vulvovaginitis chapter (Merck)" },
          { t: "Candida — antifungal", ok: false, harm: 15, pit: "abx", why: "Candida is a nappy-age problem; this is irritant." },
          { t: "Group A strep", ok: false, harm: 10, why: "No purulent discharge or sore throat." },
          { t: "Lichen sclerosus", ok: false, harm: 10, why: "No white, thin, crinkly skin." }
        ] },
      { type: "choose", tag: "Why girls", q: "Why are prepubertal girls prone?", sec: "patho",
        teach: "No oestrogen: thin mucosa, neutral pH, no protective lactobacilli; close to anus; small labia; irritants and faecal bacteria cause inflammation.",
        options: [
          { t: "Thin, unoestrogenised mucosa with neutral pH, close to the anus", ok: true, why: "This is the mechanism the chapter gives.", ref: "Vulvovaginitis chapter (Merck)" },
          { t: "Too much oestrogen", ok: false, harm: 10, why: "It's the lack of oestrogen." },
          { t: "Always a sexually transmitted infection", ok: false, harm: 15, why: "Most cases are non-specific irritation." },
          { t: "Poor immunity", ok: false, harm: 10, why: "Local anatomy and hormones explain it." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Wash with plain warm water; no soap, bubble bath or antiseptics; wipe front to back; cotton underwear, loose clothing; sitz baths; barrier cream (zinc/petroleum).",
        options: [
          { t: "Plain warm water; stop soap and bubble bath", ok: true, why: "This removes the irritants causing it.", ref: "Vulvovaginitis chapter (Merck)" },
          { t: "Wipe front to back; cotton underwear, loose clothes", ok: true, why: "These are the listed hygiene measures.", ref: "Vulvovaginitis chapter (Merck)" },
          { t: "Sitz baths and zinc or petroleum barrier", ok: true, why: "This soothes and protects the skin.", ref: "Vulvovaginitis chapter (expert opinion)" },
          { t: "Antiseptic washes daily", ok: false, harm: 15, pit: "abx", why: "Antiseptics irritate further." }
        ] },
      { type: "choose", tag: "Pinworm", scene: "<p>Her <b>brother, 4,</b> scratches his bottom at night.</p>", q: "Treatment for pinworm in the family?", sec: "drugs",
        teach: "Albendazole 400 mg once, repeat in 2 weeks (≥ 2 y; 200 mg 1–2 y) for child and family; hand hygiene, short nails.",
        options: [
          { t: "Albendazole 400 mg once for the family, repeated in 2 weeks; hand hygiene", ok: true, why: "The chapter's pinworm regimen.", ref: "Vulvovaginitis chapter (expert opinion)" },
          { t: "Albendazole 4 g once", ok: false, harm: 30, why: "This is tenfold the 400 mg dose." },
          { t: "Treat only the boy", ok: false, harm: 15, why: "The whole family must be treated." },
          { t: "Amoxicillin", ok: false, harm: 15, pit: "abx", why: "Antibiotics don't treat worms." }
        ] },
      { type: "choose", tag: "Second girl", q: "The 6-year-old with bloody, foul discharge?", sec: "populations",
        teach: "Foreign body (toilet paper): persistent bloody foul discharge — warm saline irrigation or removal under anaesthesia. STI (gonorrhoea, chlamydia, trichomonas, warts): treat and refer for child protection.",
        options: [
          { t: "Suspect a vaginal foreign body — saline irrigation or removal under anaesthesia; consider abuse", ok: true, why: "Bloody foul discharge suggests a foreign body; stay alert to abuse.", ref: "Vulvovaginitis chapter (Merck)" },
          { t: "Plain water washing only", ok: false, harm: 20, pit: "miss", why: "A foreign body won't settle with hygiene." },
          { t: "Antifungal cream", ok: false, harm: 15, pit: "abx", why: "This discharge is not candida." },
          { t: "Reassure — physiological", ok: false, harm: 20, pit: "miss", why: "Bloody foul discharge isn't physiological." }
        ] }
    ],
    debrief: `<ul><li>Most vulvovaginitis in girls is <b>non-specific</b>: soaps, bubble bath, hygiene, wiping back to front.</li>
      <li>Plain water, front-to-back, cotton, sitz baths, barrier cream; no antiseptics.</li>
      <li>Night itch = pinworm (albendazole for family, repeat 2 weeks); pus = strep; white skin = lichen sclerosus.</li>
      <li><b>Bloody foul discharge = foreign body</b>; <b>STI = child protection</b>.</li></ul>`
  });

  /* ===================== 2. Toilet training ===================== */
  add({
    id: "toilet-2y-withholding-hard-stool-pause", chapter: "toilet-training", chapterTitle: "Toilet training",
    title: "She refuses the potty and holds on", teaser: "A 2½-year-old girl's grandmother started potty training firmly after her first birthday. Now she screams at the potty, hides to hold her stool, and passes hard painful stools every 4 days. Her mother asks how to get her trained before a new baby arrives.", specialty: "Paediatrics", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Constipation First", diagnosis: "Toilet-training refusal with withholding constipation",
    patient: "Girl, 2½", setting: "Child clinic, BHU",
    vitals: { Stools: "hard, every 4 days", Abdomen: "palpable stool", Spine: "normal", Urine: "clear" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pressure and pain deepen withholding and resistance." },
    objectives: [
      { t: "Readiness and problems", stages: [3, 4] },
      { t: "Plan", stages: [5, 6] },
      { t: "When to look further", stages: [7] }
    ],
    pitfalls: [
      { id: "force", t: "Pressure or punishment." },
      { id: "miss", t: "Missing a cause." }
    ],
    intro: "<p>Potty refusal, <b>withholding and hard painful stools</b> after early, firm training.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Training history, stools, readiness signs, family stress", a: "<b>Firm training from 13 months; scolding for accidents; hard painful stools every 4 days; dry 2 hours; says 'wee'; can walk to potty; new baby due.</b>", k: "key", min: 1, why: "Readiness signs; withholding; pressure; transitions.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, anus, spine, legs", a: "<b>Palpable stool in left abdomen; small anal fissure; normal spine and lower limbs.</b>", k: "key", min: 1, why: "Painful hard stools = constipation; check spine.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick (regression/wetting)", tier: 1, tat: 10, a: "<b>Negative.</b>", k: "key", why: "Urine dipstick if wetting or regression.", sec: "invest" }
      ] },
      { type: "choose", tag: "Readiness", multi: true, q: "Signs she is ready — select all.", sec: "glance",
        teach: "Most children ready between 18 and 30 months. Signs: dry 2 hours/after naps; discomfort with wet nappy; follows simple instructions; can walk to and sit on potty.",
        options: [
          { t: "Dry for 2 hours or after naps", ok: true, why: "This is a listed readiness sign.", ref: "Toilet training chapter (AAFP)" },
          { t: "Notices or dislikes a wet nappy", ok: true, why: "This is a listed readiness sign.", ref: "Toilet training chapter (AAFP)" },
          { t: "Follows simple instructions and can walk to the potty", ok: true, why: "These are listed readiness signs.", ref: "Toilet training chapter (AAFP)" },
          { t: "Reaching her first birthday", ok: false, harm: 10, pit: "force", why: "Most are ready at 18–30 months, not 12." }
        ] },
      { type: "choose", tag: "First", q: "First step?", sec: "manage",
        teach: "Constipation: treat first (lactulose). If the child resists, pause. Painful hard stools → constipation.",
        options: [
          { t: "Treat the constipation first (lactulose) and pause training", ok: true, why: "Pain drives withholding; treat it and pause.", ref: "Toilet training chapter (expert opinion)" },
          { t: "Train harder before the baby arrives", ok: false, harm: 20, pit: "force", why: "Pressure worsens resistance." },
          { t: "Punish accidents", ok: false, harm: 25, pit: "force", why: "No punishment (AAFP/AAP)." },
          { t: "Suppositories daily for months", ok: false, harm: 15, why: "Lactulose is the listed treatment." }
        ] },
      { type: "choose", tag: "Restart", multi: true, q: "Restarting training — select all.", sec: "populations",
        teach: "Potty in a familiar place; sit after meals; praise; no punishment; keep approach consistent across family (grandparents); child-oriented approach.",
        options: [
          { t: "Potty in a familiar place; sit after meals", ok: true, why: "Uses the gastrocolic reflex and routine.", ref: "Toilet training chapter (AAFP/AAP)" },
          { t: "Praise attempts; no scolding", ok: true, why: "This is the child-oriented approach.", ref: "Toilet training chapter (AAFP/AAP)" },
          { t: "Mother and grandmother agree the same approach", ok: true, why: "Consistency across carers.", ref: "Toilet training chapter (local adaptation)" },
          { t: "Keep her on the potty until she goes, however long", ok: false, harm: 15, pit: "force", why: "Forcing the child causes refusal." }
        ] },
      { type: "choose", tag: "Nights", q: "When will she be dry at night?", sec: "patho",
        teach: "Bladder and bowel control mature with age; daytime before night.",
        options: [
          { t: "Later — night control matures after daytime control", ok: true, why: "Daytime control comes before night.", ref: "Toilet training chapter (expert opinion)" },
          { t: "At the same time as daytime", ok: false, harm: 10, why: "Night dryness comes later." },
          { t: "Only with medicine", ok: false, harm: 10, why: "Night control matures with age." },
          { t: "Never if not trained by 2", ok: false, harm: 10, why: "Control matures over years." }
        ] },
      { type: "choose", tag: "Look further", scene: "<p>Another child, <b>4 years</b>, has <b>never been dry</b> — a constant dribble despite normal voiding.</p>", q: "Think of?", sec: "ddx",
        teach: "Never dry, constant dribble → anatomical (ectopic ureter). Daytime wetting > 5 years → UTI, bladder dysfunction. Painful hard stools → constipation.",
        options: [
          { t: "An anatomical cause such as an ectopic ureter — refer", ok: true, why: "Constant dribble with normal voiding suggests ectopic ureter.", ref: "Toilet training chapter (expert opinion)" },
          { t: "Laziness", ok: false, harm: 20, pit: "miss", why: "A constant dribble is anatomical." },
          { t: "Stricter training", ok: false, harm: 20, pit: "force", why: "It's structural, not behavioural." },
          { t: "Normal — wait to 10 years", ok: false, harm: 20, pit: "miss", why: "A constant dribble needs investigation." }
        ] }
    ],
    debrief: `<ul><li>Readiness usually <b>18–30 months</b>: dry 2 h, dislikes wet nappy, follows instructions, walks to potty.</li>
      <li>Child-oriented: familiar potty, sit after meals, praise, <b>no punishment</b>; consistent carers.</li>
      <li><b>Treat constipation first</b> (lactulose); if she resists, pause.</li>
      <li>Never dry with constant dribble → ectopic ureter; daytime wetting &gt; 5 y → UTI/bladder.</li></ul>`
  });

  /* ===================== 3. Sleep ===================== */
  add({
    id: "sleep-10m-fed-to-sleep-drowsy-awake", chapter: "sleep-problems-child", chapterTitle: "Sleep problems in infants and children",
    title: "He wakes every 2 hours", teaser: "A 10-month-old boy is breastfed to sleep every night and wakes every 2 hours, settling only with another feed. The parents are exhausted. A neighbour suggested promethazine syrup. He shares the parents' bed in their cold one-room house; his father smokes.", specialty: "Paediatrics", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Drowsy But Awake", diagnosis: "Sleep-onset association disorder (night waking)",
    patient: "Boy, 10 months", setting: "Well-child clinic, district hospital",
    vitals: { Growth: "normal", Snoring: "none", Eczema: "none", Development: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Exhaustion continues; sedatives or unsafe sleep risk harm." },
    objectives: [
      { t: "Why he wakes", stages: [3, 4] },
      { t: "Plan", stages: [5, 6] },
      { t: "Safe sleep", stages: [7] }
    ],
    pitfalls: [
      { id: "sedate", t: "Sedating an infant." },
      { id: "unsafe", t: "Unsafe sleep." }
    ],
    intro: "<p>A 10-month-old <b>fed to sleep</b>, waking every 2 hours; neighbour suggests <b>promethazine</b>.</p>",
    stages: [
      { type: "history", q: "Ask (sleep diary).", hint: "Each step takes about 1 minute.", items: [
        { t: "How he falls asleep, wakings, naps, snoring, itch, illness, screens", a: "<b>Always fed to sleep; wakes every 2 hours, settles only with a feed; naps well; no snoring, itch, reflux or illness; TV on in the room at bedtime.</b>", k: "key", min: 1, why: "How the child falls asleep and parental responses; exclude snoring, itch, illness.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, tonsils, skin, development", a: "<b>Normal growth and development; no eczema; normal tonsils.</b>", k: "key", min: 1, why: "Exclude medical causes (OSA, eczema, illness).", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sleep diary 1–2 weeks", tier: 1, tat: 60, a: "<b>Bedtime 9 pm after feed; 5 wakings; each settled by feeding.</b>", k: "key", why: "A sleep diary for 1–2 weeks.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Why", q: "Why does he keep waking?", sec: "patho",
        teach: "Child falls asleep while fed/rocked/held; normal brief arousals at night; needs same conditions to fall back asleep → cries; parent responds → pattern reinforced. Infants settle into day–night pattern at 4–6 months.",
        options: [
          { t: "Sleep-onset association: he needs a feed to resettle after normal night arousals", ok: true, why: "The chapter's sleep-onset association cycle.", ref: "Sleep chapter (Merck)" },
          { t: "He's hungry — he needs more feeds", ok: false, harm: 10, why: "Normal growth; it's an association." },
          { t: "Normal for 10 months", ok: false, harm: 10, why: "Day–night pattern settles at 4–6 months." },
          { t: "Teething", ok: false, harm: 10, why: "The pattern fits sleep associations." }
        ] },
      { type: "choose", tag: "Sedative", q: "The promethazine suggestion?", sec: "drugs",
        teach: "Avoid sedating drugs for infants; antihistamines (chlorphenamine, promethazine) avoid for sleep in young children — paradoxical excitation. Melatonin specialist only, not NEML.",
        options: [
          { t: "Avoid — sedating antihistamines aren't used for sleep in young children", ok: true, why: "The chapter warns against sedatives and paradoxical excitation.", ref: "Sleep chapter (expert opinion)" },
          { t: "Give promethazine nightly", ok: false, harm: 30, pit: "sedate", why: "Avoid sedating drugs in infants." },
          { t: "Chlorphenamine instead", ok: false, harm: 25, pit: "sedate", why: "Also an antihistamine to avoid." },
          { t: "Melatonin from the shop", ok: false, harm: 20, pit: "sedate", why: "Specialist only, for specific conditions." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Bedtime routine (bath, story, cuddle, comfort object, dim light, same time); put down drowsy but awake; gradually reduce contact; calm brief responses; avoid lights, play, food after 6–9 months; screens off before bed.",
        options: [
          { t: "Same bedtime routine each night; screens off", ok: true, why: "A routine and no screens help settling.", ref: "Sleep chapter (Merck)" },
          { t: "Put him down drowsy but awake", ok: true, why: "So he learns to fall asleep alone.", ref: "Sleep chapter (Merck)" },
          { t: "Calm, brief responses to wakings without night feeds (after 6–9 months)", ok: true, why: "Avoid reinforcing the association.", ref: "Sleep chapter (expert opinion)" },
          { t: "Turn on lights and play when he wakes", ok: false, harm: 15, why: "Avoid lights and play at night." }
        ] },
      { type: "choose", tag: "Withdraw", q: "How to reduce contact?", sec: "presentation",
        teach: "Gradually reduce contact: holding → hand → sitting nearby → leaving.",
        options: [
          { t: "Step by step: holding → hand on him → sitting nearby → leaving", ok: true, why: "The chapter's gradual withdrawal.", ref: "Sleep chapter (Merck)" },
          { t: "Leave him crying all night from tonight", ok: false, harm: 15, why: "The chapter advises gradual withdrawal." },
          { t: "Hold him all night", ok: false, harm: 10, why: "Reinforces the association." },
          { t: "Move him to another house", ok: false, harm: 10, why: "That is not part of the sleep plan." }
        ] },
      { type: "choose", tag: "Safe sleep", q: "They will keep bed-sharing. Advice?", sec: "populations",
        teach: "Bed-sharing traditional in Bhutan; advise at least: baby on the back, firm surface, no smoking, no alcohol or sedating drugs in parents; room-share, not bed-share, ideal. STANDARD (not in chapter): no heavy quilts over the baby's face.",
        options: [
          { t: "On his back, firm surface, no smoking and no alcohol or sedatives in parents; room-sharing is ideal", ok: true, why: "The chapter's minimum safe-sleep advice.", ref: "Sleep chapter (Bhutan note)" },
          { t: "Prone sleeping is fine", ok: false, harm: 25, pit: "unsafe", why: "Babies sleep on their backs." },
          { t: "Smoking in the room is harmless", ok: false, harm: 25, pit: "unsafe", why: "Smoking raises infant risk." },
          { t: "Pillows around the face for warmth", ok: false, harm: 25, pit: "unsafe", why: "Soft bedding near the face is unsafe." }
        ] }
    ],
    debrief: `<ul><li>Day–night pattern by 4–6 months; night waking often a <b>sleep-onset association</b>.</li>
      <li>Routine, <b>drowsy but awake</b>, gradual withdrawal, brief calm responses; screens off.</li>
      <li><b>No sedating antihistamines</b> (paradoxical excitation); melatonin specialist only.</li>
      <li>Safe sleep: back, firm surface, no smoking/alcohol; room-share rather than bed-share.</li></ul>`
  });

  /* ===================== 4. Behaviour ===================== */
  add({
    id: "tantrum-3y-beaten-special-time-timeout", chapter: "behaviour-problems-child", chapterTitle: "Behaviour problems in young children",
    title: "Tantrums and a beating", teaser: "A 3-year-old boy has daily tantrums, throwing himself on the floor when told 'no'. His father beats him, and his grandmother gives him sweets to stop. Since a new sibling arrived it has got worse. He snores loudly and speaks only a few words.", specialty: "Paediatrics / Child development", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Catch Them Being Good", diagnosis: "Normal-range tantrums worsened by inconsistent responses (check speech, hearing and snoring)",
    patient: "Boy, 3", setting: "Child development clinic, JDWNRH",
    vitals: { Speech: "few words", Hearing: "to test", Snoring: "loud", Injuries: "bruise on thigh" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Beating and giving in feed the cycle; speech and hearing problems go unnoticed." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Parenting plan", stages: [5, 6] },
      { t: "Refer when", stages: [7] }
    ],
    pitfalls: [
      { id: "beat", t: "Accepting physical punishment." },
      { id: "miss", t: "Missing a cause." }
    ],
    intro: "<p>Daily tantrums, <b>father beats</b> him, <b>grandmother gives sweets</b>; few words and loud snoring.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "What, when, triggers, responses, development, sleep, family", a: "<b>Daily tantrums when refused, tired or hungry; father beats, grandmother gives sweets; new sibling; few words; snores with pauses; no violence between adults reported.</b>", k: "key", min: 1, why: "Triggers, parental responses, development, speech, sleep, family stress.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Development, hearing, tonsils, injuries", a: "<b>Speech delay; large tonsils; a bruise on the thigh from beating; otherwise well.</b>", k: "key", min: 1, why: "Check development, hearing, sleep-disordered breathing, injuries.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hearing test; development screen", tier: 2, tat: 240, a: "<b>Mild conductive hearing loss bilaterally; speech delay.</b>", k: "key", why: "Hearing loss and speech delay are differentials.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Normal?", q: "Are tantrums at 3 normal?", sec: "glance",
        teach: "Tantrums from end of first year; most common 2–4; infrequent after 5. ODD: ≥ 6 months pattern of anger/defiance (3–5%).",
        options: [
          { t: "Yes — tantrums peak at 2–4, but his speech, hearing and snoring need attention", ok: true, why: "Normal age, but contributors must be addressed.", ref: "Behaviour chapter (Merck)" },
          { t: "Oppositional defiant disorder — medicate", ok: false, harm: 20, why: "Tantrums are normal at 3; no medicines." },
          { t: "Autism, definitely", ok: false, harm: 15, why: "Speech delay has a hearing explanation; assess first." },
          { t: "He's naughty — beating will fix it", ok: false, harm: 30, pit: "beat", why: "Beating worsens behaviour." }
        ] },
      { type: "choose", tag: "Cycle", q: "Why are the tantrums getting worse?", sec: "patho",
        teach: "Vicious circle: child misbehaves → parent gives attention (shouting, giving in) → behaviour rewarded and repeats → less positive time → more misbehaviour.",
        options: [
          { t: "Attention and giving in (sweets) reward tantrums; less positive time with a new baby", ok: true, why: "The chapter's vicious circle.", ref: "Behaviour chapter (Merck)" },
          { t: "Not beaten enough", ok: false, harm: 30, pit: "beat", why: "Physical punishment worsens behaviour." },
          { t: "Sugar causes tantrums", ok: false, harm: 10, why: "The reward, not sugar, reinforces it." },
          { t: "He is just a bad child", ok: false, harm: 15, why: "Behaviour responds to consistent parenting." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Parenting plan — select all.", sec: "manage",
        teach: "Routine; special time 10–15 min daily child-led play; praise specific good behaviour immediately; ignore minor behaviour, redirect; during tantrum keep safe, stay calm, don't give in; all carers agree same rules; no beating.",
        options: [
          { t: "10–15 minutes of child-led special time daily", ok: true, why: "Restores positive attention.", ref: "Behaviour chapter (expert opinion)" },
          { t: "Praise specific good behaviour immediately", ok: true, why: "Catch him being good and say so.", ref: "Behaviour chapter (Merck)" },
          { t: "During tantrums stay calm, keep him safe, don't give in; all carers agree", ok: true, why: "Consistency breaks the cycle.", ref: "Behaviour chapter (Merck)" },
          { t: "Continue beating for serious tantrums", ok: false, harm: 30, pit: "beat", why: "Beating worsens behaviour and is harmful." }
        ] },
      { type: "choose", tag: "Time-out", q: "Time-out for a 3-year-old?", sec: "drugs",
        teach: "Time-out about 1 minute per year of age in a dull, safe place; restart if child leaves; praise afterwards. No medicines for normal behaviour problems.",
        options: [
          { t: "About 3 minutes in a dull safe place, then praise", ok: true, why: "1 minute per year of age.", ref: "Behaviour chapter (Merck)" },
          { t: "30 minutes locked in a room", ok: false, harm: 25, why: "Tenfold the guide and unsafe." },
          { t: "A sedative syrup", ok: false, harm: 25, why: "No medicines for normal behaviour." },
          { t: "Time-out in a dark store-room", ok: false, harm: 20, why: "The time-out place must be safe." }
        ] },
      { type: "choose", tag: "Refer", q: "What else must be done?", sec: "populations",
        teach: "Refer: harm, ODD/ADHD, developmental concerns, family violence. Consider hearing loss, sleep-disordered breathing (adenoid-snoring), speech delay.",
        options: [
          { t: "Refer for hearing, ENT (snoring) and speech; address the beating as harm", ok: true, why: "Developmental concerns and harm need referral.", ref: "Behaviour chapter" },
          { t: "Nothing more — tantrums are normal", ok: false, harm: 20, pit: "miss", why: "Hearing loss, snoring and harm need action." },
          { t: "Risperidone", ok: false, harm: 30, why: "Specialist only for severe aggression with autism." },
          { t: "Ignore the bruise", ok: false, harm: 25, pit: "beat", why: "Physical harm must be addressed." }
        ] }
    ],
    debrief: `<ul><li>Tantrums peak <b>2–4 years</b>, infrequent after 5; check speech, hearing, sleep, family stress.</li>
      <li>Vicious circle: attention and giving in reward tantrums.</li>
      <li><b>Special time, immediate praise, ignore minor behaviour, calm and consistent</b>; time-out ~1 min/year.</li>
      <li><b>No beating</b>; no medicines; refer for harm, developmental concerns, ODD/ADHD.</li></ul>`
  });

  /* ===================== 5. Growth monitoring ===================== */
  add({
    id: "growth-9m-flat-line-rice-porridge", chapter: "growth-monitoring", chapterTitle: "Growth Monitoring in Children",
    title: "Her line went flat", teaser: "A 9-month-old girl weighed 3.0 kg at birth and now weighs 6.4 kg. Her weight line has been flat since 6 months, when she started watery rice porridge. She is still breastfed. MUAC 122 mm, no oedema.", specialty: "Paediatrics / Nutrition", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Plot the Line", diagnosis: "Growth faltering from poor complementary feeding",
    patient: "Girl, 9 months", setting: "MCH clinic, BHU",
    vitals: { Weight: "6.4 kg (birth 3.0)", MUAC: "122 mm", Oedema: "none", Development: "sits" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Faltering left uncorrected progresses toward malnutrition." },
    objectives: [
      { t: "Recognise faltering", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "SAM criteria", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing faltering." },
      { id: "wrong", t: "Wrong classification or action." }
    ],
    intro: "<p>Birth 3.0 kg, now <b>6.4 kg at 9 months</b>; line <b>flat since 6 months</b> on watery porridge.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding, illness, diarrhoea, worms, family situation", a: "<b>Breastfed; watery rice porridge twice daily since 6 months; no egg, meat or dal; no diarrhoea, cough or fever; mother well.</b>", k: "key", min: 1, why: "Intake (complementary food), illness, social causes.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Accurate weight, length (average 3), head, MUAC, oedema", a: "<b>Weight 6.4 kg; length average of 3 readings; head normal; MUAC 122 mm; no oedema; no visible wasting.</b>", k: "key", min: 1, why: "Accurate weight, length averaged from 3 readings, MUAC, oedema.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Plot on WHO chart", tier: 1, tat: 10, a: "<b>Weight line flat for 3 visits, crossing down through z-score lines.</b>", k: "key", why: "Line crossing downward or flat for 2+ visits = faltering.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Expected", q: "Expected weight at 9–12 months?", sec: "glance",
        teach: "Weight: regain birth weight by 2 weeks; 25–30 g/day to 3 months; ×2 by 5 months; ×3 by 12 months. 3.0 kg × 3 = 9 kg by 12 months; at 6.4 kg she is well below the trajectory.",
        options: [
          { t: "About 9 kg (×3 birth weight) by 12 months — she is well below", ok: true, why: "Tripling 3.0 kg gives 9 kg; 6.4 kg is far short.", ref: "Growth monitoring chapter [1]" },
          { t: "6 kg is normal for any baby", ok: false, harm: 15, pit: "miss", why: "Her trajectory, not a fixed number, matters." },
          { t: "×2 birth weight by 12 months", ok: false, harm: 10, why: "×2 by 5 months, ×3 by 12." },
          { t: "×10 birth weight", ok: false, harm: 10, why: "Tenfold birth weight is grossly wrong." }
        ] },
      { type: "choose", tag: "Faltering", q: "Is this growth faltering?", sec: "presentation",
        teach: "Faltering: line crossing downward through centile/z-score lines, or flat for 2+ visits; not back to birth weight by 2 weeks.",
        options: [
          { t: "Yes — flat for 2+ visits and crossing down", ok: true, why: "The chapter's definition.", ref: "Growth monitoring chapter [1]" },
          { t: "No — she is still gaining a little", ok: false, harm: 15, pit: "miss", why: "A flat line for 2+ visits is faltering." },
          { t: "Only if below −3 Z", ok: false, harm: 15, pit: "wrong", why: "That's SAM; faltering is detected earlier." },
          { t: "Only at 2 years", ok: false, harm: 15, pit: "miss", why: "Early detection is the purpose." }
        ] },
      { type: "choose", tag: "Action", multi: true, q: "Action — select all.", sec: "manage",
        teach: "Faltering: counsel on breastfeeding/complementary feeding, treat illness, review in 2 weeks; development screening at same visit (C4CD Plus, BCDST); vitamin A, deworming, iron per schedule.",
        options: [
          { t: "Counsel on thick, energy-rich complementary food (egg, dal, meat) and continued breastfeeding", ok: true, why: "Watery porridge is the cause.", ref: "Growth monitoring chapter [2]" },
          { t: "Review in 2 weeks", ok: true, why: "The chapter's review interval.", ref: "Growth monitoring chapter" },
          { t: "Development screening (C4CD Plus, BCDST) at this visit", ok: true, why: "IMNCI asks for it at every growth visit.", ref: "Growth monitoring chapter (IMNCI 2024)" },
          { t: "Stop breastfeeding to increase porridge", ok: false, harm: 20, pit: "wrong", why: "Breastfeeding should continue alongside food." }
        ] },
      { type: "choose", tag: "Why", q: "Why plot rather than just weigh?", sec: "patho",
        teach: "Regular weighing plotted on WHO charts detects faltering early — when feeding, illness or neglect can still be corrected.",
        options: [
          { t: "The line's direction shows faltering early, while it can be corrected", ok: true, why: "The purpose of growth monitoring.", ref: "Growth monitoring chapter" },
          { t: "Plotting is only for research", ok: false, harm: 10, pit: "miss", why: "It's for early detection." },
          { t: "One weight is enough", ok: false, harm: 10, pit: "miss", why: "The trend over visits is what matters." },
          { t: "Charts are only for preterm babies", ok: false, harm: 10, why: "WHO charts are for all children." }
        ] },
      { type: "choose", tag: "SAM", scene: "<p>Another child, <b>14 months</b>: MUAC 110 mm, no oedema.</p>", q: "Classify and act?", sec: "populations",
        teach: "SAM: weight-for-height < −3 Z, MUAC < 115 mm, or bilateral oedema → appetite test and complications → inpatient or outpatient therapeutic care. MUAC used 6–59 months.",
        options: [
          { t: "SAM (MUAC < 115 mm) — appetite test, check complications, therapeutic care", ok: true, why: "MUAC 110 mm meets SAM criteria.", ref: "Growth monitoring chapter [2]" },
          { t: "Normal — MUAC over 100", ok: false, harm: 25, pit: "wrong", why: "The SAM cut-off is 115 mm." },
          { t: "Feeding advice and review in 3 months", ok: false, harm: 25, pit: "wrong", why: "SAM needs therapeutic care now." },
          { t: "SAM only if oedema", ok: false, harm: 20, pit: "wrong", why: "MUAC alone can define SAM." }
        ] }
    ],
    debrief: `<ul><li>Weight: back to birth weight by 2 weeks; 25–30 g/day to 3 months; <b>×2 by 5 months, ×3 by 12</b>.</li>
      <li><b>Faltering</b>: line crossing down or flat for 2+ visits.</li>
      <li>Counsel on feeding, treat illness, review in 2 weeks; development screen (C4CD Plus, BCDST).</li>
      <li><b>SAM</b>: WHZ &lt; −3, <b>MUAC &lt; 115 mm</b> or bilateral oedema → therapeutic care.</li></ul>`
  });
})();
