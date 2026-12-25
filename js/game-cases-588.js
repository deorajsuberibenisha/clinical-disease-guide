/* Clinical Quest cases, set 588 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "one-hole-in-one-bone-52m",
   "chapter": "solitary-plasmacytoma",
   "chapterTitle": "Solitary plasmacytoma (bone and extramedullary)",
   "title": "One hole in one bone",
   "teaser": "He lifted a sack of cement, and something in his back gave way. The X-ray shows one vertebra with a window in it. Just one. All the others are perfect. 'Osteoporosis,' says the report. In a mason of 52 who's carried cement for thirty years? 'Or a metastasis,' says the houseman, 'then it's too late anyway.' Two sentences, both wrong.",
   "specialty": "Bone and blood",
   "hue": 226,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Doesn't Give Up on One Bone",
   "diagnosis": "Single plasma cell tumour of bone (solitary plasmacytoma)",
   "patient": "Man, 52 years, 70 kg",
   "setting": "Orthopaedic ward, JDWNRH",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "82",
    "BP": "132/80",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Plasma cells make our antibodies. Sometimes one of them goes wrong and builds a nest: one lump, in one bone. If there are many nests, it's called myeloma, and it can be held back but hardly healed. If it's really only one, radiation can clear it away, and in some it never comes back. That's why the word 'one' has to be proved here. It's worth more than any tablet."
   },
   "objectives": [
    {
     "t": "Never call a hole in a bone 'osteoporosis' or 'too late' without a sample",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove that there's really only one nest",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Radiate it, protect the spine, and stay watchful for life",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Back pain at night for four months, sharp since lifting cement.</b> <b>X-ray and CT: a single hole in the 8th chest vertebra.</b> No cancer known. Kidney and calcium normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "PAIN: night, lying, movement; LEGS weak, tingling, walking unsteady, URINE/bowel, numb seat (EMERGENCY!); weight, fever, sweat (TB!); infections often; thirst, tired, foamy urine, bones elsewhere; CANCER signs: lung, prostate, kidney, thyroid, breast; smoker; TB contact, raw milk (brucella); painkillers; nose blocked/bleeds (nest in the nose); family; job",
       "a": "<b>Worst at night; legs strong, since yesterday 'like ants' below the ribs; urine fine; no weight loss, no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Ants below the ribs: the cord's reporting. MRI today, not next week.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "LEGS: strength, reflexes, toe sign, feeling: where's the LINE?; squeeze reflex; pressing pain; pale; thyroid, nodes, breast, belly, PROSTATE; lungs; nose/throat; tongue thick, bruises round the eyes (amyloid); roll him, don't bend",
       "a": "<b>Strength full; reflexes at the legs brisk; pinprick duller from the lower edge of the ribs; pressing pain T8; the rest normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Brisk + a line = early pressure on the cord. Strength's still full: just the right time.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the WHOLE spine",
       "tier": 2,
       "tat": 60,
       "a": "<b>Lump in T8, pushing against the cord; no other lesion.</b>",
       "k": "key",
       "why": "Two questions, one picture: how close is the cord, and is there really only one?",
       "sec": "invest"
      },
      {
       "t": "Sample from the bone, with a stain",
       "tier": 2,
       "tat": 4320,
       "a": "<b>Sheets of plasma cells, all of one kind (kappa).</b>",
       "k": "key",
       "why": "Not metastasis, not TB. Without this needle the treatment would've been guessing.",
       "sec": "invest"
      },
      {
       "t": "Protein electrophoresis, light chains, blood count, calcium, creatinine",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Small spike 6 g/L; kappa slightly raised; Hb 14.1; the rest normal.</b>",
       "k": "key",
       "why": "No anaemia, no kidney, no calcium: none of the signs of myeloma.",
       "sec": "invest"
      },
      {
       "t": "Bone marrow from the hip",
       "tier": 2,
       "tat": 2880,
       "a": "<b>2% plasma cells, normal.</b>",
       "k": "key",
       "why": "Under 10% with no other damage. With 10% or more it'd be called myeloma.",
       "sec": "invest"
      },
      {
       "t": "PET-CT (abroad) or MRI of the whole body",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Only T8 lights up.</b>",
       "k": "key",
       "why": "In one in three to five a second nest's found here. Then the plan's a different one.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Osteoporosis?",
     "q": "One vertebra with a hole, 52, mason, pain at night. The report says osteoporosis. What do you say?",
     "sec": "glance",
     "teach": "HOLE in ONE bone > 40: MYELOMA/plasmacytoma, METASTASIS (breast, prostate, lung, kidney, thyroid), TB (disc eaten too, abscess), brucella, bone tumour. OSTEOPOROSIS doesn't make a HOLE. NIGHT pain, < 55, man: suspicious. BASICS: blood count, calcium, creatinine, ESR, ELECTROPHORESIS, PSA, chest, MRI whole spine; THEN a SAMPLE. Never cement without a sample.",
     "options": [
      {
       "t": "Osteoporosis doesn't make windows: MRI of the whole spine and a sample",
       "ok": true,
       "why": "'And if it's a metastasis?' 'Then we'd like to know that, too.'",
       "ref": "Solitary plasmacytoma chapter, glance (single lytic lesion), ddx (myeloma, metastasis, lymphoma)"
      },
      {
       "t": "Calcium and vitamin D, X-ray in six months",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "In six months he'd be coming in a wheelchair."
      },
      {
       "t": "Cement into the hole at once",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Closed, painted, and nobody knows what's behind it."
      },
      {
       "t": "Metastasis, too late: painkillers",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A sentence that could've cost thirty years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Ants",
     "q": "Reflexes brisk, duller from the ribs down, the lump pushes against the cord. What do you do today?",
     "sec": "complications",
     "teach": "CORD PRESSURE = HOURS: DEXAMETHASONE 16 mg i.v./by mouth, then 8 mg × 2 + omeprazole (NOTE: if LYMPHOMA's suspected and he's stable, sample first); lie flat, roll; spine surgeon + radiation doctor TODAY; catheter? WALKS now = walks later; already paralysed > 24–48 h rarely comes back. OPERATION: unstable/bone presses. PLASMA cells melt quickly with radiation. SUGAR.",
     "options": [
      {
       "t": "Dexamethasone 16 mg, spine surgeon and radiation doctor today, and check the legs every few hours",
       "ok": true,
       "why": "He came walking. He's to leave walking.",
       "ref": "Solitary plasmacytoma chapter, drugs (dexamethasone for cord compression), scenarios (cord compression pathway); dose STANDARD (NICE NG234)"
      },
      {
       "t": "Wait for the sample result, then decide",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In three days he may no longer feel anything below the ribs."
      },
      {
       "t": "Physiotherapy: strengthen the back",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With a hollow vertebra next to the cord."
      },
      {
       "t": "Diclofenac and a corset",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It doesn't hold back a tumour. And his kidneys are precious."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Really only one?",
     "multi": true,
     "q": "What has to be proved before you may say 'just one'? Select all that apply.",
     "sec": "invest",
     "teach": "SOLITARY: 1. SAMPLE: one kind of plasma cells. 2. MARROW < 10% (0% best; 1–9%: more often becomes myeloma). 3. PICTURE of the whole body (PET-CT/MRI): NO other hole. 4. NO damage: CRAB = Calcium, Renal, Anaemia, Bones. SECOND lesion or ≥ 10% + event = MYELOMA: tablets/injections instead of only radiation. X-RAY alone misses until 30–50% of the bone's gone.",
     "options": [
      {
       "t": "Bone marrow without a crowd of plasma cells",
       "ok": true,
       "why": "Two percent. Everybody has that.",
       "ref": "Solitary plasmacytoma chapter, subtitle (IMWG criteria: normal marrow), glance"
      },
      {
       "t": "Pictures of the whole body without a second nest",
       "ok": true,
       "why": "The X-ray had said 'perfect' too.",
       "ref": "Solitary plasmacytoma chapter, glance (no other lesions on MRI/PET), scenarios (second lesion: myeloma)"
      },
      {
       "t": "Calcium, kidney and haemoglobin normal",
       "ok": true,
       "why": "Four letters that all have to be missing.",
       "ref": "Solitary plasmacytoma chapter, glance (no CRAB features)"
      },
      {
       "t": "The protein spike has to be zero",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "About half have a small one. It's even useful: as a tracking signal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Heal it",
     "q": "It's really only one. What's the treatment?",
     "sec": "manage",
     "teach": "RADIATION 40–50 Gy in ~20–25 sessions (4–5 weeks): in > 80–90% the nest never comes back in the same place. SURGERY only: cord, unstable (rods; radiation AFTERWARDS). NO chemo as a routine. BONE medicine: discuss. TEETH before zoledronate. PAIN: paracetamol, morphine short-term. SKIN, gullet (T8: swallowing sore): advice. ABROAD: letter + sample + pictures along.",
     "options": [
      {
       "t": "Radiation with the aim of healing, about 40 to 50 gray, and rods if the vertebra doesn't hold",
       "ok": true,
       "why": "Not 'too late'. Just in time.",
       "ref": "Solitary plasmacytoma chapter, glance (radiotherapy about 40–50 Gy; stabilise or decompress the spine if needed)"
      },
      {
       "t": "Strong chemotherapy as for myeloma",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "One nest doesn't need a flood."
      },
      {
       "t": "Take the vertebra out, no radiation",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Single cells stay behind."
      },
      {
       "t": "A single radiation session for the pain",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's for the last weeks of life. He's got decades."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And afterwards?",
     "q": "A year later: no pain, spike 6 → 0. 'So I'm healed?' What do you answer?",
     "sec": "followup",
     "teach": "BONE nest: ~half become MYELOMA within 10 years, mostly in the first 2–4; NOSE/throat nest: only ~10–15%. SPIKE stays > 1 year: risk higher. CHECK: spike, light chains, blood count, calcium, creatinine every 3–6 months, later yearly, for LIFE; pictures with symptoms/yearly at first. COME: new bone pain, tired, thirsty, infections, legs. NO NSAIDs long-term. MYELOMA today: many good years.",
     "options": [
      {
       "t": "'The nest's gone, that's splendid. In about half another one comes at some time, so we look at your blood every few months, and then we'll catch it early'",
       "ok": true,
       "why": "'Half stay without,' he said. He'd heard the right half.",
       "ref": "Solitary plasmacytoma chapter, glance (monitor paraprotein lifelong for progression to myeloma), followup"
      },
      {
       "t": "'Yes, goodbye'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then nobody sees the second nest."
      },
      {
       "t": "'No, it always comes back'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Not always. And that word counts."
      },
      {
       "t": "'Come when it hurts'",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Blood's quicker than bone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Doesn't give up on one bone.</b></li><li>A hole in one bone isn't osteoporosis. Whole-spine MRI and a sample, and never cement beforehand.</li><li>Brisk reflexes and a line on the skin: dexamethasone, surgeon and radiation today.</li><li>Prove 'only one': marrow, whole body, calcium, kidney, haemoglobin.</li><li>Radiation can heal it. About half later get myeloma: check the blood for life.</li></ul>"
  });

  add({
   "id": "every-summer-under-the-arms-36f",
   "chapter": "hailey-hailey-disease",
   "chapterTitle": "Hailey-Hailey disease (familial benign chronic pemphigus)",
   "title": "Every summer under the arms",
   "teaser": "In winter she's another person. In May it starts: raw cracks under the arms, in the groins, at the neck where the kira rubs. It burns, it smells, she washes four times a day. 'Fungus,' say eleven prescriptions. 'Dirty,' said her mother-in-law. Her mother had it as well. She called it 'the family sweat'.",
   "specialty": "Skin",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Whether the Mother Had It",
   "diagnosis": "Hailey–Hailey disease",
   "patient": "Woman, 36 years, 71 kg",
   "setting": "Dermatology clinic, Phuentsholing",
   "vitals": {
    "Temp": "37.1 °C",
    "Pulse": "82",
    "BP": "122/76",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Skin cells hold on to each other with little hooks. If the hooks are weak, it's no matter on the back of the hand. But where skin rubs against skin and sweats, the wall crumbles like one whose mortar's been washed out. It isn't dirt: washing even makes it worse. And it's not a fungus, but the fungus likes to move in. So one treats the lodger and the wall. One without the other only helps for a week."
   },
   "objectives": [
    {
     "t": "Recognise a familial illness behind 'chronic fungus'",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Calm the flare: drive out the lodger and the inflammation together",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Make sweat and friction less, and recognise the one emergency",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Raw, cracked, smelly places in both armpits and groins, every summer for ten years.</b> <b>Antifungal cream helps for a week, never for good.</b> Mother and one brother have the same.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when (20s–30s), summer/winter; WHERE; pain or itch; smell; FAMILY (dominant, but 1 in 3 without!); what makes it worse: sweat, rubbing, shaving, plasters, weight, nickel, washing; treatments: how long effective; SUGAR, weight; blisters elsewhere, mouth; partner itches at night (scabies)?; SUDDEN fever + punched-out painful spots (HERPES!); work; shame, marriage; deodorant",
       "a": "<b>From 26; tea-garden work; bra and kira edge; shaving worse; sugar never measured; no mouth sores; no longer goes to the hot spring baths.</b>",
       "k": "key",
       "min": 1,
       "why": "Began at 26, mother and brother: a fungus isn't inherited.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "With companion, screen: ARMPITS, groins, under the breasts, neck, anus: raw with parallel CRACKS ('dry mud'), slack blisters, crusts; edge; SATELLITE spots (yeast)?; honey crusts/pus; punched-out holes of equal size (herpes)?; NAILS: white lengthwise lines; mouth; hands: pits; nodes, temperature",
       "a": "<b>Parallel cracks on both sides like dried mud, small satellites; fine white lines in the nails; mouth clear; no punched-out holes.</b>",
       "k": "key",
       "min": 1,
       "why": "White lines in the nails: a signature that no fungus writes.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Scrape for fungus, swab for bacteria",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Yeast +, staphylococcus sensitive to cloxacillin.</b>",
       "k": "key",
       "why": "Lodgers. That's why the cream helped for a week.",
       "sec": "invest"
      },
      {
       "t": "Skin sample, one piece also for antibody stain",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Upper skin crumbling like a dilapidated brick wall; no antibodies.</b>",
       "k": "key",
       "why": "Without antibodies: not pemphigus. Same crumbling, quite another treatment.",
       "sec": "invest"
      },
      {
       "t": "Sugar, HIV",
       "tier": 1,
       "tat": 1440,
       "a": "<b>HbA1c 6.1%; negative.</b>",
       "k": "key",
       "why": "Sugar feeds lodgers. 6.1: a pre-stage, one more reason for less weight.",
       "sec": "invest"
      },
      {
       "t": "Herpes swab",
       "tier": 2,
       "tat": 2880,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "With every sudden bad flare: herpes hides in raw skin.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The twelfth prescription",
     "q": "Ten years of 'fungus', mother and brother the same, cracks like dry mud. What do you do differently?",
     "sec": "glance",
     "teach": "FOLDS raw: YEAST (satellites, sugar), INVERSE PSORIASIS (sharp, smooth red), CONTACT (deodorant), ERYTHRASMA (red under the lamp), HIDRADENITIS (lumps, tunnels), PEMPHIGUS vegetans, SCABIES. CLUE for HAILEY–HAILEY: 20s–30s, FAMILY, SUMMER, CRACKS + burning, white nail lines, always back. SAMPLE once. 'It isn't dirt, isn't contagious.'",
     "options": [
      {
       "t": "Think of the inherited one, Hailey–Hailey: one skin sample, and say aloud that it isn't dirt",
       "ok": true,
       "why": "She asked you to write that down. For the mother-in-law.",
       "ref": "Hailey-Hailey chapter, glance (recurrent erosions in flexures with family history, worse in summer; confirm by biopsy)"
      },
      {
       "t": "The twelfth antifungal cream",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "The lodger moves out, the wall goes on crumbling."
      },
      {
       "t": "Wash more often, with stronger soap",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It washes the last mortar out of the wall."
      },
      {
       "t": "Fluconazole for a whole year",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "One year of tablets against a guest."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The flare",
     "multi": true,
     "q": "It's burning, weeping, smelling. What does she get for the next two weeks? Select all that apply.",
     "sec": "manage",
     "teach": "1. LODGERS: antiseptic wash (chlorhexidine; or bleach bath 0.005%) 2–3 ×/week; CLOTRIMAZOLE; bacteria: CLOXACILLIN 500 mg × 4 or DOXYCYCLINE 100 mg × 1–2 (also calms; not pregnant). 2. FIRE: CORTISONE cream medium strength × 1–2 for 1–2 weeks, then TACROLIMUS 0.1%/2 ×/week. 3. DRY: compresses 10 min, soft gauze between, hairdryer COLD. PAIN: lidocaine gel.",
     "options": [
      {
       "t": "Medium-strength cortisone cream for one to two weeks",
       "ok": true,
       "why": "For the wall. Not for ever: the skin in the folds gets thin.",
       "ref": "Hailey-Hailey chapter, glance (topical steroids for flares), subtitle"
      },
      {
       "t": "Doxycycline 100 mg and clotrimazole against the lodgers, by the swab",
       "ok": true,
       "why": "Both leave, bacteria and yeast.",
       "ref": "Hailey-Hailey chapter, subtitle (culture to guide antimicrobials; oral tetracyclines), bt note"
      },
      {
       "t": "Cool compresses, dry well, soft gauze between the folds",
       "ok": true,
       "why": "Skin that doesn't touch skin doesn't crumble.",
       "ref": "Hailey-Hailey chapter, subtitle (keep cool and dry)"
      },
      {
       "t": "Prednisolone tablets, 40 mg, all summer",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "When stopped it comes back worse, and the sugar goes to 9."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next summer",
     "q": "It's quiet. What do you do so that May isn't as bad again?",
     "sec": "drugs",
     "teach": "SWEAT less: BOTULINUM per armpit (abroad/clinic) in April: 3–6 months; aluminium chloride burns on raw skin; FRICTION: loose COTTON, seamless bra, kira edge padded, zinc paste before work; no shaving. WEIGHT −5–10%: 71 kg → 65. EARLY cream at the first burning. NALTREXONE low-dose 3–4.5 mg: small studies. LASER/dermabrasion: long quiet. NEW: dupilumab: single cases. SUNBURN no.",
     "options": [
      {
       "t": "Less sweat and less friction: loose cotton, botulinum in April if available, lose some weight, and the cream at the first burning",
       "ok": true,
       "why": "This year it began in July. And it was small.",
       "ref": "Hailey-Hailey chapter, glance (reduce sweat and friction: botulinum toxin, weight loss, loose clothing), subtitle"
      },
      {
       "t": "Talc and tight bandages",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Tight + powder = sandpaper."
      },
      {
       "t": "Antibiotics from April to October",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Resistant lodgers at the expense of the bowel."
      },
      {
       "t": "Move to Bumthang",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "It'd help. But so does an armpit without sweat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suddenly different",
     "q": "In August: fever 39 °C, terribly painful, many equal-sized punched-out little holes in the raw areas. She's on her cortisone cream. What's happening?",
     "sec": "complications",
     "teach": "HERPES spreading in raw skin (Kaposi): EMERGENCY: ACICLOVIR TODAY: 400 mg × 5 by mouth; with fever/widespread/eye: 5–10 mg/kg i.v. × 3 (71 kg: 355–710 mg), fluids, kidney. DON'T wait for the swab. CORTISONE cream pause. BACTERIA too: cloxacillin. EYE: eye doctor. SOURCE: cold sore in the family. 2nd time: prevention aciclovir 400 mg × 2.",
     "options": [
      {
       "t": "Herpes has moved into the raw skin: aciclovir today, into the vein because of the fever, take a swab but don't wait for it",
       "ok": true,
       "why": "Small holes, all the same size, as if made with a punch.",
       "ref": "Hailey-Hailey chapter, subtitle (treat HSV superinfection urgently), glance (swab; consider HSV)"
      },
      {
       "t": "A strong flare: more cortisone cream",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The cortisone cream feeds the virus."
      },
      {
       "t": "Another fungus cream",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With 39 degrees of fever?"
      },
      {
       "t": "See how it is on Monday",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By Monday it can be in the eye or in the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daughter",
     "q": "'My daughter's nine. Will she get it too?' What do you say?",
     "sec": "populations",
     "teach": "50% per child, GIRLS + BOYS; begins only at ~20–30, very different severity; NO test needed as a child, no prevention. NOT contagious: bathe, sleep, marry, breastfeed (creams: wipe the nipple). LIFE expectancy normal. PREGNANCY: possible; NO doxycycline, no methotrexate; birth normal. CANCER rare in old areas: not healing = sample. WORK: cool job? MARRIAGE: invite her husband.",
     "options": [
      {
       "t": "'Perhaps, one in two, but hardly before she's grown up. There's nothing to do now. And if it comes she'll know what it's called, and won't need eleven prescriptions'",
       "ok": true,
       "why": "'And no one will say she's dirty,' she said.",
       "ref": "Hailey-Hailey chapter, subtitle (autosomal dominant; onset in the 20s–30s), overview"
      },
      {
       "t": "'Yes, certainly'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It isn't certain, it's one in two."
      },
      {
       "t": "'Test her today'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "What for? At nine it'd only be a worry with a number."
      },
      {
       "t": "'You'd better not have any more children'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Nobody asked you for that advice."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks whether the mother had it.</b></li><li>'Fungus' in the folds that comes back every summer, with cracks like dry mud, and in the family: Hailey–Hailey.</li><li>It isn't dirt and isn't contagious. One skin sample ends the guessing.</li><li>Flare: remove yeast and bacteria, short cortisone cream, keep dry. Prevent: less sweat, less rubbing.</li><li>Fever and little punched-out holes: herpes. Aciclovir the same day.</li></ul>"
  });

  add({
   "id": "he-gets-lost-on-his-own-stairs-51m",
   "chapter": "primary-angiitis-cns",
   "chapterTitle": "Primary angiitis of the central nervous system (PACNS)",
   "title": "Lost on his own stairs",
   "teaser": "A headache for three months, dull, every day. Then he forgot the way to the office. Then his left hand. Two weeks later his speech. Three small strokes in three places, three blood thinners, and the clots keep on coming. 'It's strange,' says his wife, 'the blood's perfect, the heart's perfect, the neck arteries are perfect.' She's just made half the diagnosis.",
   "specialty": "Nerves and vessels",
   "hue": 246,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks Why They Keep Coming",
   "diagnosis": "Inflamed brain arteries (primary CNS vasculitis)",
   "patient": "Man, 51 years, 68 kg",
   "setting": "Neurology ward, JDWNRH",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "78",
    "BP": "134/82",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "An ordinary stroke is a blocked pipe: the cause sits in the pipe, in the heart or in the blood. Now and then the wall of the pipe itself is inflamed, only in the brain and nowhere else. Then thinning the blood helps nothing. This illness is so rare that everything else must be ruled out beforehand, above all three things that get worse from cortisone. But anyone who never thinks of it goes on counting strokes."
   },
   "objectives": [
    {
     "t": "Recognise a pattern that doesn't fit an ordinary stroke",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Rule out the imitators, above all infection and spasm",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat strongly and long enough, with protection",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Three small strokes in six weeks in different places, despite aspirin and clopidogrel.</b> <b>Before that three months of dull headache and forgetfulness.</b> Heart, neck arteries, fats, sugar: normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "HEADACHE: creeping (weeks) or THUNDERCLAP in seconds (= SPASM: RCVS!)?; strokes: when, where, one vessel or several?; thinking, character; FITS; FEVER, sweat, weight, TB, sore on the genitals, HIV, SHINGLES on the face recently!; skin, joints, nose, kidney, ulcers (body-wide illness); MEDICINES/drugs: cold tablets, triptan, SSRI, cannabis, amphetamine; lung/leg clots; family with early strokes (CADASIL); how he was half a year ago",
       "a": "<b>Creeping; three areas; slower for four months; one fit; no fever, no shingles, no weight loss; no drugs.</b>",
       "k": "key",
       "min": 1,
       "why": "Creeping + many places + slower thinking: that isn't a heart that throws clots.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Whole nerve examination; memory test; walking; back of the eye; TEMPLES (> 50!): artery hard, tender; skin: net pattern (Sneddon), rash, nail folds; mouth, genitals; heart murmur, irregular; pulses, pressure both arms; nodes; neck stiff",
       "a": "<b>Memory test 19 of 30; left hand weak; finds words with difficulty; temples soft; skin, pulses, heart normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Outside the head everything's quiet. That belongs to the definition.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI with vessels and contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Eight small strokes, old and new, both sides; brain covering lights up; arteries like strings of beads.</b>",
       "k": "key",
       "why": "Different ages + both sides + covering lights up: three things, one suspicion.",
       "sec": "invest"
      },
      {
       "t": "Nerve water with TB, syphilis, zoster, cryptococcus, cell typing",
       "tier": 2,
       "tat": 2880,
       "a": "<b>38 cells, protein 1.1; all germ tests negative; no lymphoma.</b>",
       "k": "key",
       "why": "Inflamed in 8–9 of 10. If it's quite clean: reconsider, think of spasm!",
       "sec": "invest"
      },
      {
       "t": "Blood: ANCA, ANA, complement, HIV, syphilis, hepatitis B/C, clotting (antiphospholipid), ESR",
       "tier": 1,
       "tat": 2880,
       "a": "<b>All normal, ESR 22.</b>",
       "k": "key",
       "why": "A normal ESR belongs here: the fire's only burning behind the blood–brain barrier.",
       "sec": "invest"
      },
      {
       "t": "Catheter X-ray (abroad)",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Narrow–wide–narrow in several small arteries.</b>",
       "k": "key",
       "why": "Suspicious, but no proof: spasm and hardening look alike.",
       "sec": "invest"
      },
      {
       "t": "Sample from the brain covering and cortex (abroad)",
       "tier": 3,
       "tat": 14400,
       "a": "<b>Inflammation right through the artery wall; no germs, no lymphoma.</b>",
       "k": "key",
       "why": "The only proof. Hits in 1 of 2–4, but finds something else that's treatable in a third.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "A third blood thinner?",
     "q": "Three strokes in six weeks despite two blood thinners. The ward suggests warfarin as well. What do you say?",
     "sec": "glance",
     "teach": "STROKES again + again: STOP, think: 1. HEART (long ECG, echo: vegetations = ENDOCARDITIS!). 2. NECK/brain arteries. 3. BLOOD: antiphospholipid, CANCER, polycythaemia. 4. WALL: vasculitis, temple artery, zoster, syphilis, TB. 5. INHERITED. CLUES for wall: headache for weeks, thinking slower, several areas + ages, < 55, nerve water inflamed. THREE thinners together = bleed.",
     "options": [
      {
       "t": "'No, first the question why. MRI with vessels, nerve water, and the rare list'",
       "ok": true,
       "why": "The blood was never the culprit.",
       "ref": "Primary CNS angiitis chapter, glance (subacute headache, cognitive decline, infarcts of different ages, inflammatory CSF)"
      },
      {
       "t": "'Yes, warfarin on top'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Three thinners on inflamed walls: next comes a bleed."
      },
      {
       "t": "'High-dose statin and discharge'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The fats are normal, and number four's on its way."
      },
      {
       "t": "'Dementia, at 51 that's sad'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's sad because it was treatable."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The great imitator",
     "q": "Woman, 34, two weeks after giving birth: headache like a clap of thunder four times in a week; arteries like a string of beads; nerve water normal. The houseman wants to start cortisone and cyclophosphamide. And you?",
     "sec": "ddx",
     "teach": "RCVS = SPASM: THUNDERCLAP repeatedly, trigger (birth, SSRI, triptan, cold tablets, cannabis, straining), nerve water NORMAL, beads GONE after ≤ 3 months. CORTISONE makes it worse. DO: trigger away, rest, stool soft, pressure, NIMODIPINE 60 mg × 6 (or verapamil), picture again at 3 months. FIRST rule out bleed (CT!), vein CLOT, torn artery. INFLAMED: creeping, cells in the water.",
     "options": [
      {
       "t": "'Stop. That's a spasm, not an inflammation: no cortisone, take away the trigger, nimodipine, and a new picture in three months'",
       "ok": true,
       "why": "In June the beads were gone. All by themselves.",
       "ref": "Primary CNS angiitis chapter, subtitle (RCVS: thunderclap headache, near-normal CSF, reversible; steroids may worsen it), glance"
      },
      {
       "t": "'Yes, quickly, before a stroke comes'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The cortisone might bring it."
      },
      {
       "t": "'Migraine: sumatriptan'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It pulls the arteries even tighter."
      },
      {
       "t": "'That's from the drip in the back at the birth'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "That one hurts when standing, and doesn't clap."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the match",
     "q": "Everything points to an inflamed wall. What must you be certain of before you strongly suppress the defences?",
     "sec": "invest",
     "teach": "EXCLUDE: TB meningitis (Bhutan!: GeneXpert Ultra, sugar low, chest), SYPHILIS, HIV, ZOSTER (antibody in the water!), cryptococcus, ENDOCARDITIS (blood cultures × 3), LYMPHOMA (big volume, cells; cortisone hides it for weeks!), hepatitis B. SAMPLE BEFORE cortisone where possible. TOO ill to wait: begin + zoster/TB cover after consultation. EGGS/sperm before cyclophosphamide.",
     "options": [
      {
       "t": "TB, syphilis, zoster, HIV, an infected heart valve and lymphoma, and if possible a sample before the cortisone",
       "ok": true,
       "why": "Six imitators, each of which would've got worse.",
       "ref": "Primary CNS angiitis chapter, bt note (exclude TB and syphilis carefully before immunosuppression), glance, subtitle (mimics)"
      },
      {
       "t": "Nothing, the picture's clear",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A string of beads has six manufacturers."
      },
      {
       "t": "Only the ESR",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Normal in most, therefore worthless here."
      },
      {
       "t": "Give cortisone for a week and see what happens",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "TB would grow, lymphoma would hide."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fire",
     "multi": true,
     "q": "Sample confirms it. 68 kg, kidney normal. What belongs to the treatment? Select all that apply.",
     "sec": "manage",
     "teach": "START: METHYLPREDNISOLONE 1 g × 3–5 days, then PREDNISOLONE 1 mg/kg (60–70 mg), down over months. + CYCLOPHOSPHAMIDE infusion 15 mg/kg ≈ 1,000 mg every 2–4 weeks × 6 (drink, mesna, blood count day 10). THEN AZATHIOPRINE 2 mg/kg ≈ 125–150 mg for ≥ 2–3 years. PROTECT: CO-TRIMOXAZOLE 480 daily, stomach, bones, worms, hepatitis. ASPIRIN 75. FITS: levetiracetam.",
     "options": [
      {
       "t": "Methylprednisolone 1 g for three days, then prednisolone 60 mg, slowly down",
       "ok": true,
       "why": "First the water on the fire.",
       "ref": "Primary CNS angiitis chapter, glance (glucocorticoids plus cyclophosphamide); dosing STANDARD (ESO 2023)"
      },
      {
       "t": "Cyclophosphamide about 1,000 mg every few weeks, six times, then azathioprine for years",
       "ok": true,
       "why": "Then the watchman, for years.",
       "ref": "Primary CNS angiitis chapter, subtitle (cyclophosphamide induction, azathioprine maintenance)"
      },
      {
       "t": "Co-trimoxazole, protect stomach and bones, blood count after ten days",
       "ok": true,
       "why": "Those who take away the guard have to lock the door.",
       "ref": "Pneumocystis and bone protection STANDARD (EULAR); Primary CNS angiitis chapter, manage"
      },
      {
       "t": "Prednisolone 20 mg for two weeks",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The fire would've laughed at it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Half a year later",
     "q": "No new stroke, memory test 25. The wife: 'He's nearly the old one. Can we stop?' What do you say?",
     "sec": "followup",
     "teach": "RELAPSE 1 in 3–4, mostly within 2 years: MRI 3 months, 6 months, then 6–12-monthly + at each new sign; nerve water if unclear. AZATHIOPRINE ≥ 2–3 years; cortisone ≤ 5–7.5 mg. NEW: rituximab. BLOOD monthly. BLADDER: blood in the urine for LIFE (cyclophosphamide). FEVER = hospital. REHAB: speech, hand, thinking; driving? work step by step; MOOD. SHE: how's she doing?",
     "options": [
      {
       "t": "'Not yet: tablets for at least two to three years, MRI every few months, and any new sign the same day. But the way he's going, he can start in the office for two hours'",
       "ok": true,
       "why": "He found the way there on his own. She walked behind him, twenty metres away.",
       "ref": "Primary CNS angiitis chapter, followup, glance (azathioprine maintenance); relapse data STANDARD (ESO 2023)"
      },
      {
       "t": "'Yes, he's healed'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three of the next ten patients would be back."
      },
      {
       "t": "'Cyclophosphamide for five more years'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The bladder and the marrow would pay for it."
      },
      {
       "t": "'No more MRI, he's doing well'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Small strokes don't ring the bell."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks why they keep coming.</b></li><li>Strokes again and again in several places, with weeks of headache and slower thinking: think of the wall, not only the blood.</li><li>Nerve water inflamed, normal ESR. Rule out TB, syphilis, zoster, heart valve, lymphoma first.</li><li>Thunderclap headache with normal nerve water is spasm: no cortisone.</li><li>Cortisone with cyclophosphamide, then azathioprine for years, with protection.</li></ul>"
  });

  add({
   "id": "half-of-class-eight-is-coughing-13f",
   "chapter": "mycoplasma-pneumoniae-infection",
   "chapterTitle": "Mycoplasma pneumoniae infection (atypical pneumonia)",
   "title": "Half of class eight is coughing",
   "teaser": "She walks into the room, reads a magazine and coughs. She's been to school. Listening to the chest: next to nothing. The X-ray looks as if it belonged to somebody else, somebody far more ill. Amoxicillin for six days: nothing. Azithromycin for four days: nothing. 'Then something stronger,' says the father, 'into the vein.' Not stronger. Different.",
   "specialty": "Infection and lung",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Knows the Germ Without a Wall",
   "diagnosis": "Mycoplasma pneumonia, resistant to azithromycin",
   "patient": "Girl, 13 years, 42 kg",
   "setting": "District hospital, Punakha",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "108",
    "BP": "108/66",
    "SpO2": "95%",
    "RR": "24"
   },
   "start": 55,
   "target": 129,
   "decay": {
    "grace": 129,
    "every": 5,
    "drop": 3,
    "why": "Most of the well-known antibiotics tear down the wall of a germ. This germ hasn't got one. So one could give them by the bucket. What works has to go inside, into its workshop. The usual key was azithromycin; but in East Asia the lock's been changed in most of them. Then it isn't a question of strength. You take another key, and in two days the fever's down."
   },
   "objectives": [
    {
     "t": "Recognise the pneumonia that looks better than its X-ray",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know why amoxicillin can't work, and what to do when azithromycin doesn't",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "See the rare things that happen outside the lung",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Cough and fever for twelve days, headache, sore throat.</b> <b>Six days of amoxicillin, then four days of azithromycin: still 39 °C.</b> Eleven classmates are coughing.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "COURSE: creeping over a week; dry cough, night; HEADACHE, throat, ear; how many in CLASS/family (incubation 2–3 weeks!); breathless, chest pain on breathing (water); antibiotics: which, dose, days, swallowed?; MOUTH/eyes/genitals sore, rash; pale, dark urine (blood breaks up); confused, unsteady, weak legs; asthma; TB: contact, > 2–3 weeks, weight, sweat; vaccinated; pregnant? (13: ask kindly, alone)",
       "a": "<b>Azithromycin in the right dose, taken; younger brother has begun coughing; no sores, no rash; no TB contact, weight steady.</b>",
       "k": "key",
       "min": 1,
       "why": "Right dose, right days, still a fever: not taken wrongly, but the lock's been changed.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "General: walks, talks (walking pneumonia); breathing, oxygen; lungs: OFTEN almost nothing; one side dull (water)?; eardrum blisters; MOUTH, lips, EYES, genitals (ask); skin: target spots; pale, yellow; neck stiff, reflexes, walk; heart rhythm; nodes",
       "a": "<b>Fine crackles bottom left, not dull; mouth and eyes clear; no rash; not pale; reflexes normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Small crackles, large X-ray: the gap between the two is the signature.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 20,
       "a": "<b>Patchy shadow bottom left, more than one would've thought; no water.</b>",
       "k": "key",
       "why": "'X-ray worse than the examination.'",
       "sec": "invest"
      },
      {
       "t": "Throat swab PCR",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Mycoplasma; with the change that makes azithromycin blunt.</b>",
       "k": "key",
       "why": "If available. In the class: one or two tested children are enough for the rest.",
       "sec": "invest"
      },
      {
       "t": "GeneXpert for TB from phlegm",
       "tier": 1,
       "tat": 120,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Twelve days of coughing in Bhutan: once, always.",
       "sec": "invest"
      },
      {
       "t": "Blood count, CRP, reticulocytes, liver",
       "tier": 1,
       "tat": 60,
       "a": "<b>White cells 8.1, CRP 46; Hb 12.6; normal.</b>",
       "k": "key",
       "why": "White cells normal in spite of the fever: speaks against ordinary bacteria.",
       "sec": "invest"
      },
      {
       "t": "ECG (before another medicine)",
       "tier": 1,
       "tat": 5,
       "a": "<b>Sinus rhythm 108, normal.</b>",
       "k": "key",
       "why": "Azithromycin and fluoroquinolones lengthen the QT. A minute's look.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why not amoxicillin?",
     "q": "'Six days of amoxicillin, and nothing! Is it a super-germ?' What's going on here?",
     "sec": "glance",
     "teach": "MYCOPLASMA has NO WALL: AMOXICILLIN, ceftriaxone, penicillin: ZERO effect. WORK: azithromycin (workshop), DOXYCYCLINE, levofloxacin. WHEN to think of it: 5–25 years, creeping, class/family, headache, walks about, X-ray > listening, white cells normal. PNEUMOCOCCUS: sudden, 40 °C, shivers, one lobe, ill. BOTH possible: very ill: amoxicillin + azithromycin.",
     "options": [
      {
       "t": "A germ without a wall: amoxicillin has nothing to tear down",
       "ok": true,
       "why": "Not a super-germ. Just a naked one.",
       "ref": "Mycoplasma chapter, patho (no cell wall: beta-lactams ineffective), glance"
      },
      {
       "t": "The dose was too small: double it",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Twice zero is still zero."
      },
      {
       "t": "Ceftriaxone into the vein",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The same tool, only more expensive."
      },
      {
       "t": "It's a virus, no medicine will do",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "With that X-ray, twelve days, and a treatable germ."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And azithromycin?",
     "q": "Azithromycin for four days, 39 °C all the same. 42 kg, 13 years. What do you do now?",
     "sec": "drugs",
     "teach": "FEVER > 72 h under azithromycin: check: right diagnosis? WATER round the lung? TB? then RESISTANCE (China up to 96%, Korea 64–74%): DOXYCYCLINE 2 mg/kg × 2 = 84 → 100 mg × 2, 7 (–14) days, with a full glass of water, sitting, NO milk/iron within 2 h, sun protection. ≥ 8 years without hesitation; younger: short course when serious. ALTERNATIVE: levofloxacin. DON'T extend azithromycin.",
     "options": [
      {
       "t": "New X-ray, no water: change to doxycycline 100 mg twice daily for a week",
       "ok": true,
       "why": "36 hours later: 37.1. She asked for noodles.",
       "ref": "Mycoplasma chapter, glance (doxycycline if fever persists after 72 hours), bt note, subtitle (resistance figures); dose STANDARD (PIDS/IDSA)"
      },
      {
       "t": "Azithromycin for ten more days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "A changed lock doesn't open for patience."
      },
      {
       "t": "Meropenem",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The strongest hammer against a wall that isn't there."
      },
      {
       "t": "Prednisolone alone",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without the right key first?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The brother",
     "q": "Her brother, 9: coughs and has had raw lips for three days, both eyes red and sticky, hurts when passing water. A few blisters on the skin. No new medicine. What's that?",
     "sec": "complications",
     "teach": "MIRM: mycoplasma + MUCOUS membranes: MOUTH, EYES, GENITALS raw, little skin; boys ~12. HOSPITAL: EYE doctor TODAY (scars!), drinks/drip, pain (paracetamol, morphine), mouth care, catheter?, azithromycin/doxycycline, often CORTISONE. NEW medicine 4–28 days before? = STEVENS–JOHNSON: STOP it. SKIN > 10% peels: intensive care. FEVER 5 days + red eyes DRY + lips + hands: KAWASAKI!",
     "options": [
      {
       "t": "Mycoplasma attacking the mucous membranes: hospital, eye doctor today, fluids, painkillers and treatment",
       "ok": true,
       "why": "The eyes would've been the price of a delay.",
       "ref": "Mycoplasma chapter, subtitle (mucositis, MIRM; erythema multiforme or SJS), glance (watch for mouth and eye ulceration)"
      },
      {
       "t": "Hand, foot and mouth disease: wait",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Not with raw eyes and genitals."
      },
      {
       "t": "Antibiotic eye drops and home",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Three raw mucous membranes don't go home."
      },
      {
       "t": "Conjunctivitis from school",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His lips aren't at school."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else it can do",
     "multi": true,
     "q": "Which signs should bring a child from this class to hospital at once? Select all that apply.",
     "sec": "presentation",
     "teach": "OUTSIDE the lung (up to 1 in 4 of those in hospital): BLOOD breaks up: pale, yellow, dark urine (cold antibodies: WARM the blood/child). BRAIN: confused, fit, unsteady. NERVES: legs weak from below (GUILLAIN–BARRÉ). HEART: chest pain, faint. LUNG: < 92%, water, breathless at rest. CLOT. JOINTS harmless. DON'T: whole school on antibiotics. MASK, windows, coughing into the elbow.",
     "options": [
      {
       "t": "Suddenly pale and yellow with dark urine",
       "ok": true,
       "why": "Its antibodies are tearing up the red cells.",
       "ref": "Mycoplasma chapter, subtitle (haemolysis, cold agglutinins), glance"
      },
      {
       "t": "Confused, a fit, or legs getting weaker and weaker",
       "ok": true,
       "why": "The lung was only the entrance.",
       "ref": "Mycoplasma chapter, subtitle (encephalitis, GBS)"
      },
      {
       "t": "Breathless at rest or oxygen under 92%",
       "ok": true,
       "why": "Then nobody's walking about with it any more.",
       "ref": "Severity criteria STANDARD (WHO/BTS); Mycoplasma chapter, scenarios"
      },
      {
       "t": "Dry cough in the third week without fever",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It goes on coughing for up to four to six weeks. Honey."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The whole class",
     "q": "The headmaster rings: 'Eleven are coughing. Shall we give everyone azithromycin?' What do you say?",
     "sec": "scenarios",
     "teach": "NO medicine for HEALTHY contacts (resistance!); ill + fever/> 1 week: examine. SCHOOL: windows, distance, mask for coughers, elbow, hands; fever = home; back after 24 h without fever. MOST children: heals BY ITSELF. REPORT cluster (RCDC): PCR from 3–5 children. RISK: sickle cell, asthma, weak defences: early. TB: anyone coughing > 2 weeks: GeneXpert. LASTS 2–3 weeks per round = whole term.",
     "options": [
      {
       "t": "'No. Open the windows, those with a fever stay at home, I'll examine the ill ones, and we'll report it'",
       "ok": true,
       "why": "He opened the windows. In December. The children wore their hats.",
       "ref": "Mycoplasma chapter, overview (epidemics), followup; outbreak control STANDARD (WHO/CDC)"
      },
      {
       "t": "'Yes, all 400 pupils'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "That's how one breeds locks that no key fits."
      },
      {
       "t": "'Close the school for a month'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It goes round for longer than a month."
      },
      {
       "t": "'That's just the weather'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Weather doesn't grow in a throat swab."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knows the germ without a wall.</b></li><li>School child, creeping cough, headache, walks about, X-ray worse than the chest sounds, others ill as well: mycoplasma.</li><li>No wall: amoxicillin and ceftriaxone can't work.</li><li>Fever after 72 hours of azithromycin: check for water and TB, then doxycycline.</li><li>Raw mouth and eyes, pale and yellow, confused or weak legs: hospital at once.</li></ul>"
  });

  add({
   "id": "nine-laxatives-no-exit-41f",
   "chapter": "dyssynergic-defecation",
   "chapterTitle": "Dyssynergic defecation (pelvic floor dyssynergia)",
   "title": "Nine laxatives, no exit",
   "teaser": "She lays the packets on the table, nine of them, like a hand of cards. 'None of them works.' She sits for forty minutes every morning and presses until she sees stars. Sometimes she has to help with a finger. She's never told anyone that. She's looking at the table while she says it. You ask: 'When you press, what does your bottom do?'",
   "specialty": "Gut",
   "hue": 64,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks What the Door Does",
   "diagnosis": "Pelvic floor that closes instead of opening (dyssynergic defecation)",
   "patient": "Woman, 41 years, 57 kg",
   "setting": "Medical outpatient, JDWNRH",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "72",
    "BP": "116/74",
    "SpO2": "99%",
    "RR": "14"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Two things have to happen at the same time: the belly presses, the door opens. With some people the door's learned to close as soon as it's pressed against. Then one pushes against one's own muscle, harder and harder, and pours laxatives into a bowel that was never slow. It's no weakness and no anatomical fault. It's a movement that's been learned wrongly. And what's been learned can be relearned."
   },
   "objectives": [
    {
     "t": "Tell a slow bowel from a door that won't open",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the examination nobody's done in eleven years",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Teach the door to open again, and stop feeding it laxatives",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p><b>Constipated for eleven years, 40 minutes on the toilet daily.</b> <b>Even soft stool doesn't come out; feels like a stopper.</b> Nine different laxatives. Camera two years ago normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Say thank you: 'It helps a lot that you're telling me'; HOW LONG pressing; SOFT stool difficult too (= door!)?; stopper feeling, finger, pressing from the vagina; how often; BLOOD, weight, new > 45–50, iron low, family bowel cancer (ALARM); births, tears, operations; MEDICINES: codeine, iron, amlodipine, amitriptyline, calcium; thyroid; urine, sex painful; toilet at work, held back as a child; ONLY if she wants, alone: has anybody ever hurt or forced you?",
       "a": "<b>Soft stool sticks as well; every day finger; two births, one tear; codeine tablets for headaches; school toilets were locked; no violence.</b>",
       "k": "key",
       "min": 1,
       "why": "Soft stool gets stuck too: then it isn't too hard. Then the door's shut.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Explain, ask, companion, left side; look: split, haemorrhoids; 'press as on the toilet': does the bottom come DOWN 1–4 cm?; FINGER: 'squeeze' (strong?), 'now PRESS': does it OPEN, or does it squeeze?; belly hand: pressing?; bulge forwards; stool; feeling; lumps; belly, thyroid",
       "a": "<b>Bottom doesn't come down; on 'press' it clamps round the finger like a fist; belly presses well; soft stool in the bowel; no lump.</b>",
       "k": "key",
       "min": 1,
       "why": "'Press' and it closes. Eleven years, nine laxatives, one finger.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, TSH, calcium, sugar",
       "tier": 1,
       "tat": 1440,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Three illnesses that make a bowel slow, for one tube of blood.",
       "sec": "invest"
      },
      {
       "t": "Balloon test: push out 50 ml of water",
       "tier": 2,
       "tat": 10,
       "a": "<b>Not after three minutes (normal: under one).</b>",
       "k": "key",
       "why": "A balloon on a tube: simple, and it proves the closed door.",
       "sec": "invest"
      },
      {
       "t": "Pressure measurement of the bowel's end (abroad)",
       "tier": 3,
       "tat": 30,
       "a": "<b>On pressing the pressure at the exit goes up instead of down.</b>",
       "k": "key",
       "why": "The second test. Two abnormal ones make it certain.",
       "sec": "invest"
      },
      {
       "t": "Another camera",
       "tier": 3,
       "tat": 30,
       "a": "<b>Not needed.</b>",
       "k": "key",
       "why": "Normal two years ago, no alarm sign. Fear doesn't need an endoscope.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The tenth?",
     "q": "Nine laxatives without success, and soft stool gets stuck as well. What do you do?",
     "sec": "glance",
     "teach": "THREE kinds: 1. ORDINARY (too little fibre, medicines). 2. SLOW bowel (1 ×/week, no urge). 3. DOOR (urge, long pressing, stopper, finger, SOFT stool stuck). Up to HALF of 'nothing helps' = DOOR. FINGER examination WITH PRESSING in everyone before the third laxative. ALARM: blood, weight, > 45 new, anaemia: camera. MEDICINES away: codeine!",
     "options": [
      {
       "t": "No tenth one: examine with a finger and have her press while you do so",
       "ok": true,
       "why": "The most important examination costs a glove.",
       "ref": "Dyssynergic defecation chapter, glance (digital rectal exam while bearing down: paradoxical squeeze)"
      },
      {
       "t": "The tenth, a new one from India",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Even more pressure against a closed door."
      },
      {
       "t": "Another camera",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It looks at the pipe, not at the door."
      },
      {
       "t": "Cut the bowel shorter",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The door would stay shut. With a scar."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How do you explain it?",
     "q": "'So it's in my head?' she asks. What do you answer?",
     "sec": "patho",
     "teach": "'NO. It's in a MUSCLE that's got into the habit of closing at the wrong moment. You've done nothing wrong; nobody can feel that themselves.' DRAW: tube, sling, door. COMMON: 1 in 3 of the severely constipated. REASONS: held back (locked toilets), pain (split), birth, fear, violence. 'LEARNED: so can be relearned: 7 of 10 get better.' SHOW with your hand: fist opens.",
     "options": [
      {
       "t": "'No, in a muscle that closes when it should open. It's learned it wrongly, and it can learn it anew'",
       "ok": true,
       "why": "She opened and closed her fist. 'Like this?' 'Exactly like that.'",
       "ref": "Dyssynergic defecation chapter, patho (paradoxical sphincter/puborectalis contraction), subtitle (biofeedback effective)"
      },
      {
       "t": "'Yes, you must relax'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If she could she wouldn't be here."
      },
      {
       "t": "'You just have to press harder'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Harder against her own muscle."
      },
      {
       "t": "'That's normal for women'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's how one loses eleven years."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Relearning",
     "q": "What's the treatment that really helps?",
     "sec": "manage",
     "teach": "BIOFEEDBACK: sensor/balloon/finger shows her what the muscle does: 4–6 × ~1 h over 3 months + 10 min at home daily: ~70–80%, lasting; better than laxatives. BHUTAN: PHYSIOTHERAPIST + finger/balloon: 1. belly BREATHING, 2. belly wide 'like a barrel', 3. door OPENS (say 'ooo'), 4. push the balloon out. LAXATIVE only to keep soft: macrogol/lactulose. BOTULINUM/operation: rarely.",
     "options": [
      {
       "t": "Training with a specially trained physiotherapist: learn to feel, let go and push with a balloon, several times over three months",
       "ok": true,
       "why": "In the sixth week the balloon flew out. They both laughed.",
       "ref": "Dyssynergic defecation chapter, glance (biofeedback first-line and most effective), bt note (physiotherapy-guided pelvic floor retraining)"
      },
      {
       "t": "Cut the sphincter muscle",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Then the door never closes any more."
      },
      {
       "t": "Squeeze the pelvic floor 200 times a day",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It can already do that far too well."
      },
      {
       "t": "Enemas every day for ever",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "They empty it. They don't teach anything."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Every morning",
     "multi": true,
     "q": "What does she change tomorrow at home? Select all that apply.",
     "sec": "followup",
     "teach": "AFTER breakfast + warm drink (bowel wakes up), 5–10 MIN at most, no telephone. FOOTSTOOL 20–25 cm: knees above hips, lean forward (squat toilet = just right). BREATHE out, belly wide, don't hold your breath. CODEINE stop slowly; headache otherwise. FIBRE slowly 25 g, 1.5–2 L. STOOL soft: MACROGOL 1–2 bags; other 8 away. URGE: go AT ONCE, at work too. DIARY.",
     "options": [
      {
       "t": "A footstool under the feet, lean forwards, breathe out",
       "ok": true,
       "why": "A beer crate would do. The angle's what counts.",
       "ref": "Dyssynergic defecation chapter, subtitle (footstool), bt note"
      },
      {
       "t": "Ten minutes at most, after breakfast, then get up",
       "ok": true,
       "why": "Forty minutes only trained the wrong thing.",
       "ref": "Toilet habit training STANDARD (ACG 2021); Dyssynergic defecation chapter, manage"
      },
      {
       "t": "Stop the codeine, one stool softener instead of nine",
       "ok": true,
       "why": "It had been brewing the glue all the time.",
       "ref": "Dyssynergic defecation chapter, drugs (lactulose or macrogol), ddx (medication)"
      },
      {
       "t": "Press hard three times a day until it works",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "That's exactly how it got like this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This one isn't it",
     "q": "Next one, man, 58: constipated for THREE MONTHS, stool as thin as a pencil, tired, haemoglobin 9.4. 'Footstool too?' What do you say?",
     "sec": "ddx",
     "teach": "NEW > 45–50 + THIN + ANAEMIA/blood/weight = BOWEL CANCER until disproved: finger TODAY (1 in 4–5 within reach!), CAMERA within 2 weeks, CEA, CT. NO strong laxative if narrow: blockage. IRON not without searching. ALSO urgent: back pain + numb seat + constipated: CAUDA. VOMITING + no wind: ileus. CHILD never since birth: Hirschsprung. DRUGS: opioids.",
     "options": [
      {
       "t": "'No: finger today, and a camera of the bowel within two weeks'",
       "ok": true,
       "why": "The finger felt it. Six centimetres in. Still small.",
       "ref": "Dyssynergic defecation chapter, invest, ddx; urgent referral criteria STANDARD (NICE NG12)"
      },
      {
       "t": "'Yes, everyone gets a footstool'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "For him it'd be a tragedy with good posture."
      },
      {
       "t": "'Iron tablets, see you in three months'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Anaemia in a man of 58 is a question, not a shortage."
      },
      {
       "t": "'Haemorrhoids'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "They don't make you tired and don't make pencils."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks what the door does.</b></li><li>If soft stool gets stuck too, with long pressing and a stopper feeling: the door closes instead of opening.</li><li>A finger, and 'please press': if it squeezes, you have the diagnosis. Before the third laxative.</li><li>Relearn it with a physiotherapist and balloon. Footstool, ten minutes, after breakfast.</li><li>New constipation over 45, thin stool, anaemia: camera within two weeks.</li></ul>"
  });
})();
