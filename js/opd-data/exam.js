OPD_DATA.add("exam", {
 "general": {
  "label": "General appearance",
  "system": "general",
  "order": 10,
  "normal": "Alert, comfortable at rest, not toxic, well nourished, no diaphoresis",
  "placeholder": "e.g. toxic, drowsy, lies very still",
  "note": "General",
  "core": true,
  "child": {
   "normal": "Alert, plays or is easily consoled, not toxic, well nourished, drinks well",
   "placeholder": "e.g. toxic, drowsy, refuses to drink"
  },
  "infant": {
   "label": "General appearance and feeding",
   "normal": "Alert and active, strong cry, not toxic, sucks well, pink",
   "placeholder": "e.g. sleepy, weak cry, stops sucking"
  }
 },
 "hands": {
  "label": "Hands",
  "system": "general",
  "order": 15,
  "normal": "Warm and well perfused, no clubbing, no cyanosis, no asterixis",
  "placeholder": "e.g. cold and clammy, finger clubbing",
  "core": true,
  "child": {"normal": "Warm and well perfused, no clubbing, no cyanosis"},
  "infant": {"label": "Hands and feet", "note": "Hands and feet", "normal": "Warm and well perfused, no cyanosis"}
 },
 "face": {
  "label": "Face, eyes and tongue",
  "system": "general",
  "order": 16,
  "normal": "No pallor, no icterus, no central cyanosis, tongue moist, no facial oedema",
  "placeholder": "e.g. pale conjunctivae, jaundiced",
  "note": "Face and tongue",
  "core": true,
  "infant": {
   "label": "Face, eyes and mouth",
   "normal": "No pallor, no icterus, no central cyanosis, tongue moist, no facial oedema"
  }
 },
 "hydration": {
  "label": "Hydration",
  "system": "general",
  "order": 17,
  "normal": "Eyes not sunken, mouth moist, skin turgor normal, urine output normal",
  "placeholder": "e.g. eyes sunken, skin pinch goes back slowly, BP 100/60 lying and 80/50 standing",
  "child": {"core": true},
  "infant": {"core": true}
 },
 "growth": {
  "label": "Growth and nutrition",
  "system": "general",
  "order": 18,
  "normal": "Weight and height on their centiles, no visible wasting, no bilateral pedal oedema",
  "placeholder": "e.g. weight for height below -2 SD, MUAC 11.8 cm",
  "note": "Growth",
  "child": {"core": true},
  "infant": {
   "core": true,
   "label": "Weight gain",
   "note": "Weight",
   "normal": "Gaining weight as expected, birth weight regained by two weeks",
   "placeholder": "e.g. 3.1 kg at 5 weeks, birth weight 3.2 kg"
  }
 },
 "pulse": {
  "label": "Pulse",
  "system": "cvs",
  "order": 50,
  "normal": "Regular, normal rate and volume, no radio-femoral delay",
  "placeholder": "e.g. irregularly irregular, 110 a minute",
  "core": true,
  "child": {"normal": "Regular, normal rate for the age, normal volume", "placeholder": "e.g. 140 a minute, weak"},
  "infant": {"normal": "Regular, normal rate for the age, normal volume", "placeholder": "e.g. 190 a minute, weak"}
 },
 "arms-bp": {
  "label": "BP and pulses in both arms",
  "system": "cvs",
  "order": 58,
  "normal": "BP the same in both arms, radial and femoral pulses equal",
  "placeholder": "e.g. right arm 170/100, left arm 130/80; left radial pulse weak",
  "note": "BP both arms"
 },
 "standing-bp": {
  "label": "BP lying and standing",
  "system": "cvs",
  "order": 59,
  "normal": "No postural drop, no postural dizziness",
  "placeholder": "e.g. lying 130/80, pulse 78; standing 3 minutes 102/64, pulse 104"
 },
 "jvp": {
  "label": "JVP",
  "system": "cvs",
  "order": 51,
  "normal": "Not raised",
  "placeholder": "e.g. raised 5 cm",
  "core": true,
  "child": {"core": false},
  "infant": {"core": false}
 },
 "cvs-look": {
  "label": "Inspection",
  "system": "cvs",
  "order": 52,
  "normal": "No scars, no visible pulsation",
  "placeholder": "e.g. midline chest scar",
  "note": "Precordium, inspection",
  "core": true
 },
 "cvs-feel": {
  "label": "Palpation",
  "system": "cvs",
  "order": 53,
  "normal": "Apex beat in the 5th left space, no heave, no thrill",
  "placeholder": "e.g. apex beat displaced to the axillary line",
  "note": "Precordium, palpation",
  "core": true,
  "child": {"normal": "Apex beat in the normal place for the age, no heave, no thrill"},
  "infant": {"normal": "Apex beat on the left, no heave, no thrill"}
 },
 "heart": {
  "label": "Auscultation",
  "system": "cvs",
  "order": 54,
  "normal": "S1 and S2 normal, no added sounds, no murmur, no rub",
  "placeholder": "e.g. new pansystolic murmur at the apex",
  "note": "Heart sounds",
  "core": true
 },
 "jvp-legs": {
  "label": "Legs and peripheral pulses",
  "system": "cvs",
  "order": 55,
  "normal": "No ankle or sacral oedema, calves soft and not tender, pedal pulses felt",
  "placeholder": "e.g. pitting oedema to mid-shin",
  "note": "Legs",
  "core": true,
  "child": {
   "label": "Femoral pulses and legs",
   "note": "Femoral pulses and legs",
   "normal": "Femoral pulses felt and equal, no pedal oedema, calves soft and not tender",
   "placeholder": "e.g. femoral pulses weak, both legs swollen"
  },
  "infant": {
   "label": "Femoral pulses",
   "note": "Femoral pulses",
   "normal": "Femoral pulses felt and equal",
   "placeholder": "e.g. femoral pulses weak"
  }
 },
 "resp-look": {
  "label": "Inspection",
  "system": "resp",
  "order": 60,
  "normal": "Breathing quiet and easy, chest shape normal, both sides move equally, no indrawing",
  "placeholder": "e.g. tachypnoea, accessory muscle use",
  "note": "Chest, inspection",
  "core": true,
  "child": {
   "normal": "Breathing quiet and easy, chest shape normal, both sides move equally, no indrawing, no nasal flaring",
   "placeholder": "e.g. 52 a minute, chest indrawing"
  },
  "infant": {
   "normal": "Breathing quiet and easy, both sides move equally, no severe indrawing, no nasal flaring, no grunting",
   "placeholder": "e.g. 64 a minute (counted twice), severe indrawing, grunting"
  }
 },
 "resp-feel": {
  "label": "Palpation",
  "system": "resp",
  "order": 61,
  "normal": "Trachea central, expansion equal",
  "placeholder": "e.g. expansion less on the right",
  "note": "Chest, palpation",
  "core": true,
  "infant": {"core": false}
 },
 "resp-tap": {
  "label": "Percussion",
  "system": "resp",
  "order": 62,
  "normal": "Resonant on both sides",
  "placeholder": "e.g. stony dull at the right base",
  "note": "Chest, percussion",
  "core": true,
  "infant": {"core": false}
 },
 "chest": {
  "label": "Auscultation",
  "system": "resp",
  "order": 63,
  "normal": "Breath sounds vesicular and equal, no crackles, no wheeze, no rub, vocal resonance equal",
  "placeholder": "e.g. crackles at the right base",
  "note": "Chest, auscultation",
  "core": true,
  "child": {"normal": "Breath sounds vesicular and equal, no crackles, no wheeze, no rub"},
  "infant": {
   "normal": "Air entry equal on both sides, no crackles, no wheeze",
   "placeholder": "e.g. air entry poor on the left"
  }
 },
 "pef": {
  "label": "Peak expiratory flow",
  "system": "resp",
  "order": 64,
  "normal": "Normal for age and height",
  "placeholder": "e.g. 220 L/min (best 450, 49%)",
  "note": "Peak flow",
  "child": {"fromM": 60}
 },
 "cns": {
  "label": "Consciousness and speech",
  "system": "cns",
  "order": 70,
  "normal": "GCS 15, orientated, speech normal",
  "placeholder": "e.g. GCS 13 (E3V4M6)",
  "note": "Consciousness",
  "core": true,
  "child": {"normal": "Alert, GCS 15, speech normal for the age", "placeholder": "e.g. AVPU: responds to voice"},
  "infant": {
   "label": "Alertness and movement",
   "note": "Alertness",
   "normal": "Wakes easily, moves all limbs, no seizures",
   "placeholder": "e.g. moves only when touched"
  }
 },
 "neck-stiff": {
  "label": "Meningeal signs",
  "system": "cns",
  "order": 71,
  "normal": "Neck supple, Kernig sign negative, Brudzinski sign negative",
  "placeholder": "e.g. neck stiff",
  "core": true,
  "infant": {"normal": "Fontanelle flat, neck supple", "placeholder": "e.g. fontanelle bulging"}
 },
 "cranial": {
  "label": "Cranial nerves",
  "system": "cns",
  "order": 72,
  "normal": "Pupils equal and reacting, eye movements full, no ptosis, face symmetrical, palate and tongue move normally",
  "placeholder": "e.g. right facial weakness, forehead spared",
  "core": true,
  "infant": {"normal": "Pupils equal and reacting, eyes follow a face, face symmetrical"}
 },
 "motor": {
  "label": "Motor: tone, power, reflexes",
  "system": "cns",
  "order": 73,
  "normal": "No wasting, tone normal, power 5/5 in all limbs, reflexes equal, plantars flexor",
  "placeholder": "e.g. power 3/5 left arm and leg, left plantar extensor",
  "note": "Motor",
  "core": true,
  "child": {"normal": "No wasting, tone normal, moves all limbs with full power, reflexes equal, plantars flexor"},
  "infant": {
   "label": "Tone and reflexes of the newborn",
   "note": "Tone",
   "normal": "Tone normal, Moro reflex equal, good suck and grasp",
   "placeholder": "e.g. floppy, weak suck"
  }
 },
 "sensory": {
  "label": "Sensation",
  "system": "cns",
  "order": 74,
  "normal": "Light touch and pinprick normal",
  "placeholder": "e.g. sensory loss over the lateral foot",
  "core": true,
  "infant": {"core": false}
 },
 "gait": {
  "label": "Coordination and gait",
  "system": "cns",
  "order": 75,
  "normal": "Finger-nose test accurate, gait normal, Romberg sign negative",
  "placeholder": "e.g. ataxic broad-based gait",
  "core": true,
  "child": {
   "label": "Coordination and gait, for the age",
   "normal": "Walks and reaches normally for the age, steady",
   "placeholder": "e.g. ataxic wide-based gait, will not stand"
  },
  "infant": {"core": false}
 },
 "leg-nerves": {
  "label": "Straight leg raise and leg nerves",
  "system": "cns",
  "order": 76,
  "normal": "Straight leg raise free on both sides, walks on heels and toes, knee and ankle jerks equal, sensation intact in the feet and perineum",
  "placeholder": "e.g. leg raise 40° on the left, weak great toe extension, ankle jerk absent"
 },
 "balance": {
  "label": "Vestibular and eye movement tests",
  "system": "cns",
  "order": 77,
  "normal": "No nystagmus, no diplopia, Romberg negative, tandem gait steady, Dix-Hallpike negative on both sides",
  "placeholder": "e.g. Dix-Hallpike right: torsional nystagmus after 5 seconds, gone in 30",
  "note": "Balance"
 },
 "skin-nerves": {
  "label": "Sensation in the patch, and nerves",
  "system": "cns",
  "order": 78,
  "normal": "Light touch intact in every patch, ulnar and common peroneal and great auricular nerves not thickened or tender",
  "placeholder": "e.g. anaesthetic hypopigmented patch on the left forearm, right ulnar nerve thick",
  "note": "Patch sensation and nerves"
 },
 "abd-look": {
  "label": "Inspection",
  "system": "abdomen",
  "order": 80,
  "normal": "Not distended, moves with breathing, no scars, no visible veins, no visible peristalsis",
  "placeholder": "e.g. distended, midline scar",
  "note": "Abdomen, inspection",
  "core": true,
  "infant": {
   "normal": "Not distended, moves with breathing, no visible peristalsis, umbilicus clean and dry",
   "placeholder": "e.g. distended, shiny skin, bilious vomit on the cloth"
  }
 },
 "abdomen": {
  "label": "Palpation",
  "system": "abdomen",
  "order": 81,
  "normal": "Soft, not tender, no guarding or rigidity, no rebound tenderness, no mass, liver and spleen not felt",
  "placeholder": "e.g. McBurney point tenderness with guarding, liver 3 cm",
  "note": "Abdomen, palpation",
  "core": true,
  "child": {
   "normal": "Soft, not tender, no guarding or rigidity, no rebound tenderness, no mass, liver and spleen not enlarged"
  },
  "infant": {
   "normal": "Soft, not tender, no guarding or rigidity, no mass, liver and spleen not enlarged",
   "placeholder": "e.g. tense and tender (a liver edge 1 to 2 cm below the ribs is normal)"
  }
 },
 "abd-tap": {
  "label": "Percussion",
  "system": "abdomen",
  "order": 82,
  "normal": "Tympanic, no shifting dullness, liver span normal",
  "placeholder": "e.g. shifting dullness",
  "note": "Abdomen, percussion",
  "core": true,
  "infant": {"core": false}
 },
 "abd-hear": {
  "label": "Auscultation",
  "system": "abdomen",
  "order": 83,
  "normal": "Bowel sounds normal, no bruit",
  "placeholder": "e.g. high-pitched tinkling bowel sounds",
  "note": "Abdomen, auscultation",
  "core": true
 },
 "hernia-scars": {
  "label": "Hernial orifices",
  "system": "abdomen",
  "order": 84,
  "normal": "No groin or umbilical hernia, none on coughing or standing",
  "placeholder": "e.g. tender irreducible right inguinal hernia",
  "child": {"normal": "No groin or umbilical hernia, none on coughing or crying"},
  "infant": {"normal": "No groin or umbilical hernia, none on crying"}
 },
 "loin": {
  "label": "Kidneys and renal angles",
  "system": "abdomen",
  "order": 85,
  "normal": "No renal angle tenderness, kidneys not felt",
  "placeholder": "e.g. right renal angle tenderness",
  "note": "Loins",
  "infant": {"normal": "Kidneys not felt", "placeholder": "e.g. mass on the left"}
 },
 "rectal": {
  "label": "Rectal examination",
  "system": "abdomen",
  "order": 86,
  "normal": "Not tender, no mass, stool normal, no blood or melaena",
  "placeholder": "e.g. melaena, hard impacted stool, tender on the right",
  "infant": {
   "label": "Anus and stool",
   "note": "Anus and stool",
   "normal": "Anus open and in the right place, stool yellow or green or brown, no blood",
   "placeholder": "e.g. blood in the nappy; explosive stool on withdrawing the finger"
  }
 },
 "testes": {
  "label": "Testes and scrotum",
  "system": "repro",
  "order": 90,
  "normal": "Both testes in the normal position, not tender, no scrotal swelling",
  "placeholder": "e.g. left testis high, swollen and very tender",
  "note": "Testes",
  "who": "m",
  "infant": {"normal": "Both testes in the scrotum, not tender, no scrotal swelling"}
 },
 "penis": {
  "label": "Penis",
  "system": "repro",
  "order": 91,
  "normal": "No discharge, no ulcers, foreskin retractile, meatus not narrow",
  "placeholder": "e.g. thick yellow discharge on milking the urethra",
  "who": "m",
  "child": {
   "normal": "No discharge, no ulcers, no redness or swelling, meatus not narrow",
   "placeholder": "e.g. foreskin red and swollen (non-retractile is normal in a young boy)"
  },
  "infant": {
   "normal": "Meatus at the tip, no redness or swelling, no hair or thread wound round it",
   "placeholder": "e.g. hair round the penis, glans swollen (a non-retractile foreskin is normal)"
  }
 },
 "vulva": {
  "label": "Vulva and groin",
  "system": "repro",
  "order": 92,
  "normal": "No erythema or ulcers, no swelling, no prolapse on straining, no inguinal lymphadenopathy",
  "placeholder": "e.g. tender swelling on the left at 5 o'clock",
  "note": "Vulva",
  "who": "f",
  "child": {
   "label": "Vulva: inspection only",
   "note": "Vulva",
   "normal": "No erythema or ulcers, no swelling, no discharge, no injury",
   "placeholder": "e.g. red, excoriations, discharge"
  },
  "infant": {
   "label": "Vulva: inspection only",
   "note": "Vulva",
   "normal": "Normal shape, no erythema or ulcers, no swelling",
   "placeholder": "e.g. red, bulge at the opening (a little white or blood-stained mucus is normal in the first weeks)"
  }
 },
 "speculum": {
  "label": "Speculum: discharge, vaginal walls and cervix",
  "system": "repro",
  "order": 93,
  "normal": "Discharge scanty and clear or white, vaginal walls not inflamed, cervix smooth, no pus or bleeding on touch, no foreign body",
  "placeholder": "e.g. frothy yellow-green discharge, pus at the os; not done: has never had sex",
  "note": "Speculum",
  "who": "f"
 },
 "bimanual": {
  "label": "Bimanual examination",
  "system": "repro",
  "order": 94,
  "normal": "No cervical motion tenderness, uterus normal in size, uterus not tender, no adnexal mass or tenderness",
  "placeholder": "e.g. cervical motion tenderness, bilateral adnexal tenderness; not done: possible rupture of membranes",
  "who": "f"
 },
 "breasts": {
  "label": "Breasts",
  "system": "repro",
  "order": 95,
  "normal": "No lump, no redness, no dimpling, no nipple discharge, axillary nodes not palpable",
  "placeholder": "e.g. left breast red, hot and hard in the outer upper part",
  "who": "f"
 },
 "msk-look": {
  "label": "Inspection",
  "system": "msk",
  "order": 100,
  "normal": "No swelling, no redness, no deformity, no wasting",
  "placeholder": "e.g. right knee swollen",
  "note": "Joints and limbs, inspection",
  "core": true,
  "infant": {"normal": "No swelling, no redness, no deformity"}
 },
 "msk-feel": {
  "label": "Palpation",
  "system": "msk",
  "order": 101,
  "normal": "Not hot, not tender, no effusion",
  "placeholder": "e.g. hot and very tender",
  "note": "Joints and limbs, palpation",
  "core": true
 },
 "msk": {
  "label": "Range of movement",
  "system": "msk",
  "order": 102,
  "normal": "Full active and passive movement, movement painless",
  "placeholder": "e.g. right knee flexes to 30° only",
  "note": "Joints and limbs, range of movement",
  "core": true,
  "infant": {
   "normal": "Moves all limbs freely, hips stable on both sides",
   "placeholder": "e.g. does not move the left arm"
  }
 },
 "joint": {
  "label": "Special tests of the painful joint",
  "system": "msk",
  "order": 103,
  "normal": "Ligaments stable, no locking, joints above and below normal",
  "placeholder": "e.g. tender at the outer elbow on gripping",
  "note": "Special tests"
 },
 "limb": {
  "label": "Distal pulse, sensation and power",
  "system": "msk",
  "order": 104,
  "normal": "Pulses felt, skin warm, capillary refill under 2 seconds, light touch intact, full power in the fingers and toes",
  "placeholder": "e.g. foot cool, no pulse at the ankle; wrist drop",
  "note": "Distal neurovascular status",
  "infant": {
   "label": "Fingers and toes",
   "note": "Fingers and toes",
   "normal": "Pulses felt, skin warm, no hair or thread wound round a finger or toe",
   "placeholder": "e.g. hair round the third toe"
  }
 },
 "back": {
  "label": "Spine",
  "system": "msk",
  "order": 105,
  "normal": "No gibbus or swelling, no spinal percussion tenderness, full range of movement, hips and sacroiliac joints not painful",
  "placeholder": "e.g. tender over T10 with a gibbus",
  "infant": {
   "normal": "No gibbus or swelling, no dimple or tuft of hair over the spine",
   "placeholder": "e.g. deep sacral pit"
  }
 },
 "chest-wall": {
  "label": "Chest wall",
  "system": "msk",
  "order": 106,
  "normal": "No rib or sternal tenderness, no bruise, no subcutaneous crepitus",
  "placeholder": "e.g. reproducible tenderness of the 3rd left costochondral joint"
 },
 "calves": {
  "label": "Calves and muscles",
  "system": "msk",
  "order": 107,
  "normal": "No calf tenderness, muscles not swollen",
  "placeholder": "e.g. marked bilateral calf tenderness",
  "note": "Calves"
 },
 "skin": {
  "label": "Inspection",
  "system": "skin",
  "order": 110,
  "normal": "No rash, no petechiae or ecchymoses, no excoriations, no eschar in the axillae or groins or at the waist",
  "placeholder": "e.g. 6 mm eschar left groin",
  "note": "Skin",
  "core": true,
  "infant": {
   "normal": "No rash, no petechiae or ecchymoses, no furuncles or pustules",
   "placeholder": "e.g. more than 10 pus spots, bruise on the back"
  }
 },
 "skin-feel": {
  "label": "Palpation",
  "system": "skin",
  "order": 111,
  "normal": "Normal temperature, not tender, no subcutaneous swelling",
  "placeholder": "e.g. warm and tender over the left tibia",
  "note": "Skin, palpation",
  "core": true
 },
 "rash": {
  "label": "Rash: morphology",
  "system": "skin",
  "order": 112,
  "normal": "Rash blanches on pressure, skin not painful, no blisters or desquamation, no pus, no eschar",
  "placeholder": "e.g. annular plaque with a scaly edge, 6 cm",
  "note": "Rash morphology"
 },
 "rash-where": {
  "label": "Rash: distribution and extent",
  "system": "skin",
  "order": 113,
  "normal": "",
  "placeholder": "e.g. wrists and finger webs, 5% of the skin",
  "note": "Rash distribution"
 },
 "scabies-places": {
  "label": "Scabies sites",
  "system": "skin",
  "order": 114,
  "normal": "No burrows in the finger webs or wrists, none at the waist or buttocks, none on the genitals or nipples",
  "placeholder": "e.g. burrows in the webs of both hands"
 },
 "tourniquet": {
  "label": "Tourniquet test",
  "system": "skin",
  "order": 115,
  "normal": "Negative",
  "placeholder": "e.g. positive, 15 petechiae per square inch"
 },
 "bite-limb": {
  "label": "Bite and limb",
  "system": "skin",
  "order": 116,
  "normal": "Marks seen and drawn, no swelling, no blisters or necrosis, pulses felt, limb soft, no tourniquet",
  "placeholder": "e.g. two puncture marks on the left foot, swelling to the ankle, edge marked at 21:10"
 },
 "bite-wound": {
  "label": "Bite wound",
  "system": "skin",
  "order": 117,
  "normal": "Small clean wound not over a joint, no pus, no spreading erythema, tendon function intact in every finger and toe, distal sensation and pulses normal",
  "placeholder": "e.g. three punctures over the right knuckle, 1 cm deep"
 },
 "wound": {
  "label": "Wound",
  "system": "skin",
  "order": 118,
  "normal": "Clean edges, haemostasis secured, no exposed tendon or bone or foreign body, full power distal to the wound, distal sensation and pulses normal, no purulent discharge or spreading erythema",
  "placeholder": "e.g. 3 cm cut over the left index knuckle, clean, tendon seen and whole"
 },
 "burn": {
  "label": "Burn: TBSA, depth and site",
  "system": "skin",
  "order": 119,
  "normal": "TBSA estimated without simple erythema, moist pink and painful (partial thickness), face and hands and feet and genitals and major joints spared, not circumferential, pulses normal",
  "placeholder": "e.g. 6% scald of the right forearm, blisters, pink and wet",
  "note": "Burn"
 },
 "nodes": {
  "label": "Lymph nodes",
  "system": "nodes",
  "order": 120,
  "normal": "No cervical lymphadenopathy, no axillary or inguinal lymphadenopathy",
  "placeholder": "e.g. tender left groin nodes",
  "core": true,
  "infant": {"core": false}
 },
 "neck": {
  "label": "Neck and thyroid",
  "system": "nodes",
  "order": 121,
  "normal": "No swelling, not tender, moves freely, thyroid not enlarged",
  "placeholder": "e.g. tender swelling below the left jaw",
  "note": "Neck",
  "core": true,
  "infant": {"core": false, "label": "Neck", "note": "Neck", "normal": "No swelling, moves freely"}
 },
 "ears": {
  "label": "Ears and hearing",
  "system": "ent",
  "order": 129,
  "normal": "Both ear canals clear, both tympanic membranes intact and not red, hears a whisper on each side, no mastoid swelling, pinna not red or swollen",
  "placeholder": "e.g. foul discharge from an attic perforation of the right drum",
  "note": "Ears",
  "child": {
   "normal": "Both ear canals clear, both tympanic membranes intact and not red, hears normally, no mastoid swelling"
  },
  "infant": {
   "label": "Ears",
   "note": "Ears",
   "normal": "Both ear canals clear, both tympanic membranes intact and not red, startles or turns to sound, no mastoid swelling"
  }
 },
 "hearing": {
  "label": "Tuning fork (512 Hz)",
  "system": "ent",
  "order": 130,
  "normal": "Weber central, rinne: air louder than bone on both sides",
  "placeholder": "e.g. Weber to the right, right ear: bone louder than air (conductive)",
  "note": "Tuning fork"
 },
 "nose-sinuses": {
  "label": "Nose and sinuses",
  "system": "ent",
  "order": 131,
  "normal": "Mucosa normal, no discharge or polyps, no sinus tenderness, septum midline with no haematoma",
  "placeholder": "e.g. pale swollen turbinates, crusts on the left side of the septum",
  "note": "Nose",
  "infant": {"label": "Nose", "note": "Nose", "normal": "Both nostrils open, no discharge or polyps, septum not swollen"}
 },
 "mouth-ears": {
  "label": "Mouth and throat",
  "system": "ent",
  "order": 132,
  "normal": "Mouth opening normal, no pharyngeal or tonsillar erythema, no exudate or membrane, uvula central, no ulcers or white plaques, teeth and gums healthy",
  "placeholder": "e.g. both tonsils swollen with white exudate, uvula deviated to the left",
  "infant": {
   "label": "Mouth and palate",
   "note": "Mouth",
   "normal": "Palate whole, no ulcers or white plaques",
   "placeholder": "e.g. white patches that do not wipe off"
  }
 },
 "teeth": {
  "label": "Teeth, gums and jaw",
  "system": "ent",
  "order": 133,
  "normal": "Dentition intact and firm, none tender to percussion, gingivae pink without swelling or pus, no bleeding, mouth opens three fingers, floor of the mouth soft, no submandibular swelling",
  "placeholder": "e.g. lower left first molar with a deep cavity, tender when tapped, gum beside it swollen, opens 2 fingers",
  "note": "Teeth and gums"
 },
 "mouth-genitals": {
  "label": "Lips, mouth, eyes and genitals",
  "system": "ent",
  "order": 134,
  "normal": "No ulcers or blisters, eyes not red, lips and tongue not swollen",
  "placeholder": "e.g. eroded lips and red eyes, painless ulcer on the penis",
  "note": "Lips, mouth, eyes, genitals"
 },
 "bleeding-points": {
  "label": "Bleeding points",
  "system": "ent",
  "order": 135,
  "normal": "No bleeding from the gums or nose, none from the bite or needle sites, urine clear",
  "placeholder": "e.g. gums ooze, venepuncture site bled for 15 minutes"
 },
 "eyes": {
  "label": "Eyes and pupils",
  "system": "eyes",
  "order": 140,
  "normal": "Not red, no conjunctival suffusion, cornea clear, pupils equal and reacting, no eyelid oedema",
  "placeholder": "e.g. right eye red, cornea hazy, pupil mid-dilated and sluggish",
  "note": "Eyes",
  "infant": {
   "normal": "Not red, no pus, red reflex seen in both eyes, no eyelid oedema",
   "placeholder": "e.g. pus and swollen lids, white pupil"
  }
 },
 "fundi": {
  "label": "Vision and fundi",
  "system": "eyes",
  "order": 141,
  "normal": "Visual acuity normal, fields full, disc margins sharp, no haemorrhages or exudates",
  "placeholder": "e.g. acuity 6/18 right, 6/6 left; bilateral papilloedema"
 },
 "head-scalp": {
  "label": "Head, temporal arteries and TMJ",
  "system": "head",
  "order": 150,
  "normal": "No swelling or wound, temporal arteries pulsate and are not tender, scalp and temporomandibular joints not tender, no upper cervical tenderness",
  "placeholder": "e.g. left temporal artery thickened and tender",
  "note": "Head",
  "child": {
   "label": "Head and scalp",
   "note": "Head",
   "normal": "No swelling or wound, scalp not tender",
   "placeholder": "e.g. boggy scalp swelling over the left side"
  },
  "infant": {
   "label": "Head",
   "note": "Head",
   "normal": "No swelling or wound, shape normal",
   "placeholder": "e.g. boggy scalp swelling over the left side"
  }
 },
 "scalp-nails": {
  "label": "Scalp and nails",
  "system": "head",
  "order": 151,
  "normal": "No nits or lice, no scaling or alopecia, nails smooth and not thick or pitted",
  "placeholder": "e.g. nits behind the ears, pitted nails"
 },
 "fontanelle": {
  "label": "Fontanelle",
  "system": "head",
  "order": 152,
  "normal": "Flat and soft, head circumference on its centile",
  "placeholder": "e.g. sunken; or bulging and tense",
  "child": {"toM": 24}
 }
});
