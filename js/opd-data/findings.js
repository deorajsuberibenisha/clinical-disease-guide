OPD_DATA.add("findings", {
 "toxic": {
  "line": "general",
  "text": "looks toxic",
  "off": ["comfortable at rest", "not toxic", "plays or is easily consoled", "alert and active"]
 },
 "very-ill": {
  "line": "general",
  "text": "looks very ill",
  "off": ["comfortable at rest", "not toxic", "plays or is easily consoled", "alert and active"]
 },
 "drowsy": {
  "line": "general",
  "text": "drowsy",
  "off": ["alert", "alert and active", "plays or is easily consoled", "drinks well", "sucks well"],
  "also": {
   "cns": ["GCS 15", "alert", "wakes easily"]
  }
 },
 "confused": {
  "line": "general",
  "text": "confused",
  "off": ["alert", "alert and active"],
  "also": {
   "cns": ["GCS 15", "orientated", "alert", "wakes easily"]
  }
 },
 "restless": {
  "line": "general",
  "text": "restless and cannot find a comfortable position",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "lies-still": {
  "line": "general",
  "text": "lies very still",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "leans-forward": {
  "line": "general",
  "text": "leans forward for relief",
  "plain": "sits leaning forward for relief",
  "off": ["comfortable at rest", "plays or is easily consoled"],
  "fromM": 12
 },
 "clammy": {
  "line": "general",
  "text": "cold and diaphoretic",
  "plain": "cold and sweating",
  "off": ["comfortable at rest", "no diaphoresis", "plays or is easily consoled"],
  "also": {
   "hands": ["warm and well perfused"]
  }
 },
 "wasted": {
  "line": "general",
  "text": "cachectic",
  "plain": "wasted",
  "off": ["well nourished"],
  "also": {
   "growth": ["no visible wasting"],
   "motor": ["no wasting"]
  }
 },
 "overweight": {
  "line": "general",
  "text": "overweight",
  "off": ["well nourished"]
 },
 "anxious": {
  "line": "general",
  "text": "anxious and trembling",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "drools": {
  "line": "general",
  "text": "sitting forward and drooling",
  "off": ["comfortable at rest", "plays or is easily consoled"],
  "fromM": 6
 },
 "sweat-drool": {
  "line": "general",
  "text": "sweating and drooling",
  "off": ["comfortable at rest", "no diaphoresis", "plays or is easily consoled"]
 },
 "no-sentences": {
  "line": "general",
  "text": "cannot finish a sentence",
  "off": ["comfortable at rest", "plays or is easily consoled"],
  "also": {
   "resp-look": ["breathing quiet and easy"]
  }
 },
 "washerwoman": {
  "line": "general",
  "text": "washerwoman fingers and muscle cramps",
  "plain": "wrinkled fingers and cramps",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "odd": {
  "line": "general",
  "text": "altered behaviour or dysarthria",
  "plain": "odd behaviour or slurred speech",
  "off": ["alert", "alert and active"],
  "also": {
   "cns": ["orientated", "speech normal", "alert", "speech normal for the age"]
  }
 },
 "clear-between": {
  "line": "general",
  "text": "terrified and restless with clear spells between",
  "off": ["alert", "comfortable at rest", "alert and active", "plays or is easily consoled"]
 },
 "walks-bent": {
  "line": "general",
  "text": "walks bent over and slowly",
  "off": ["comfortable at rest", "plays or is easily consoled"],
  "fromM": 18,
  "also": {
   "gait": ["gait normal", "walks and reaches normally for the age", "steady"]
  }
 },
 "well-moves": {"line": "general", "text": "moves freely when not watched"},
 "hot-dry": {
  "line": "general",
  "text": "very hot with dry skin",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "pale-child": {
  "line": "general",
  "text": "listless",
  "off": ["alert", "comfortable at rest", "alert and active", "plays or is easily consoled"]
 },
 "ill-no-drink": {
  "line": "general",
  "text": "refuses oral fluids",
  "plain": "refuses to drink",
  "off": ["comfortable at rest", "no diaphoresis", "plays or is easily consoled", "drinks well"]
 },
 "draws-knees": {
  "line": "general",
  "text": "bouts of screaming with the knees drawn up",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "irritable": {
  "line": "general",
  "text": "irritable and cannot be consoled",
  "off": ["comfortable at rest", "plays or is easily consoled"]
 },
 "weak-cry": {
  "line": "general",
  "text": "weak or high-pitched cry",
  "off": ["comfortable at rest", "plays or is easily consoled", "strong cry"]
 },
 "sucks-badly": {
  "line": "general",
  "text": "sucks poorly or stops sucking",
  "off": ["well nourished", "no diaphoresis", "sucks well"]
 },
 "low-temp": {"line": "general", "text": "cold to touch"},
 "well-between": {"line": "general", "text": "well and smiling between the bouts"},
 "injuries-odd": {"line": "general", "text": "injuries that do not fit the story"},
 "cold-hands": {
  "line": "hands",
  "text": "cold and clammy",
  "off": ["warm and well perfused"],
  "also": {
   "general": ["no diaphoresis"]
  }
 },
 "clubbing": {
  "line": "hands",
  "text": "finger clubbing",
  "off": ["no clubbing"]
 },
 "blue-nails": {
  "line": "hands",
  "text": "peripheral cyanosis",
  "plain": "blue nails",
  "off": ["no cyanosis"]
 },
 "flap": {
  "line": "hands",
  "text": "asterixis (flapping tremor)",
  "plain": "flapping tremor",
  "off": ["no asterixis"]
 },
 "fine-tremor": {"line": "hands", "text": "fine tremor"},
 "warm-sweaty": {
  "line": "hands",
  "text": "warm and sweaty",
  "also": {
   "general": ["no diaphoresis"]
  }
 },
 "pale-palms": {
  "line": "hands",
  "text": "palmar pallor",
  "plain": "pale palms",
  "also": {
   "face": ["no pallor"]
  }
 },
 "spoon-nails": {"line": "hands", "text": "koilonychia", "plain": "spoon-shaped nails"},
 "palmar-red": {"line": "hands", "text": "palmar erythema", "plain": "red palms"},
 "tar": {"line": "hands", "text": "nicotine staining", "plain": "nicotine stains"},
 "splinters": {"line": "hands", "text": "splinter haemorrhages"},
 "crt-slow": {
  "line": "hands",
  "text": "capillary refill over 3 seconds",
  "off": ["warm and well perfused"]
 },
 "pallor": {
  "line": "face",
  "text": "conjunctival pallor",
  "plain": "pale conjunctivae",
  "off": ["no pallor"]
 },
 "jaundice": {
  "line": "face",
  "text": "jaundiced",
  "off": ["no icterus"]
 },
 "blue-lips": {
  "line": "face",
  "text": "central cyanosis",
  "plain": "blue lips and tongue",
  "off": ["no central cyanosis"],
  "also": {
   "hands": ["no cyanosis"]
  }
 },
 "dry-tongue": {
  "line": "face",
  "text": "dry tongue",
  "off": ["tongue moist"],
  "also": {
   "hydration": ["mouth moist"]
  }
 },
 "puffy": {
  "line": "face",
  "text": "facial puffiness",
  "plain": "puffy face",
  "off": ["no facial oedema"]
 },
 "swollen-lips": {
  "line": "face",
  "text": "angioedema of the face or lips",
  "plain": "swollen face or lips",
  "off": ["no facial oedema"],
  "also": {
   "mouth-genitals": ["lips and tongue not swollen"]
  }
 },
 "plethora": {"line": "face", "text": "plethoric face", "plain": "dark red face"},
 "smooth-tongue": {"line": "face", "text": "glossitis", "plain": "sore smooth tongue"},
 "fruity": {"line": "face", "text": "ketotic breath", "plain": "fruity smell on the breath"},
 "alcohol-breath": {"line": "face", "text": "smell of alcohol"},
 "garlic": {"line": "face", "text": "smell of pesticide or garlic"},
 "moon": {
  "line": "face",
  "text": "Cushingoid face with limb wasting",
  "plain": "round face with wasting of the limbs",
  "off": ["no facial oedema"]
 },
 "strawberry": {
  "line": "face",
  "text": "fissured red lips and strawberry tongue",
  "plain": "red cracked lips and strawberry tongue",
  "off": ["tongue moist"]
 },
 "sunken": {
  "line": "hydration",
  "text": "eyes sunken",
  "off": ["eyes not sunken"]
 },
 "mouth-dry": {
  "line": "hydration",
  "text": "mouth dry",
  "off": ["mouth moist"],
  "also": {
   "face": ["tongue moist"]
  }
 },
 "pinch-slow": {
  "line": "hydration",
  "text": "skin pinch goes back slowly",
  "off": ["skin turgor normal"]
 },
 "pinch-very-slow": {
  "line": "hydration",
  "text": "skin pinch takes over 2 seconds",
  "off": ["skin turgor normal"]
 },
 "little-urine": {
  "line": "hydration",
  "text": "oliguria",
  "plain": "little urine",
  "off": ["urine output normal"]
 },
 "no-tears": {"line": "hydration", "text": "no tears on crying"},
 "thirsty": {"line": "hydration", "text": "drinks eagerly"},
 "falling": {
  "line": "growth",
  "text": "weight crossing centiles downward",
  "plain": "weight falling across the lines",
  "off": ["weight and height on their centiles", "gaining weight as expected"]
 },
 "wasting": {
  "line": "growth",
  "text": "visible severe wasting",
  "off": ["no visible wasting"],
  "also": {
   "general": ["well nourished"]
  }
 },
 "both-feet": {
  "line": "growth",
  "text": "bilateral pedal oedema",
  "plain": "swelling of both feet",
  "off": ["no bilateral pedal oedema"],
  "also": {
   "jvp-legs": ["no ankle or sacral oedema", "no pedal oedema"]
  }
 },
 "short": {
  "line": "growth",
  "text": "stunted",
  "plain": "short for the age",
  "off": ["weight and height on their centiles"]
 },
 "gaining": {"line": "growth", "text": "gaining weight well"},
 "no-gain": {
  "line": "growth",
  "text": "not gaining weight",
  "off": ["weight and height on their centiles", "gaining weight as expected", "birth weight regained by two weeks"]
 },
 "fast": {
  "line": "pulse",
  "text": "tachycardia",
  "plain": "fast",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "weak-fast": {
  "line": "pulse",
  "text": "rapid and thready",
  "plain": "weak and fast",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "slow": {
  "line": "pulse",
  "text": "bradycardia",
  "plain": "slow",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "very-slow": {
  "line": "pulse",
  "text": "below 40 a minute",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "irregular": {
  "line": "pulse",
  "text": "irregularly irregular",
  "off": ["regular"]
 },
 "regular-150": {
  "line": "pulse",
  "text": "regular and over 150 a minute",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "slow-for-fever": {
  "line": "pulse",
  "text": "relative bradycardia",
  "plain": "slow for the height of the fever",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "slow-rising": {
  "line": "pulse",
  "text": "slow-rising and small",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "collapsing": {
  "line": "pulse",
  "text": "collapsing",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "rf-delay": {
  "line": "pulse",
  "text": "radio-femoral delay",
  "plain": "femoral pulse late or weak",
  "off": ["no radio-femoral delay"],
  "also": {
   "arms-bp": ["radial and femoral pulses equal"],
   "jvp-legs": ["femoral pulses felt and equal"]
  }
 },
 "paradox": {
  "line": "pulse",
  "text": "pulsus paradoxus",
  "plain": "weaker on breathing in",
  "off": ["normal rate and volume", "normal rate for the age", "normal volume"]
 },
 "arm-diff": {
  "line": "arms-bp",
  "text": "BP differs by over 20 mmHg between the arms",
  "off": ["BP the same in both arms"]
 },
 "pulses-unequal": {
  "line": "arms-bp",
  "text": "radial or femoral pulses unequal",
  "off": ["radial and femoral pulses equal"],
  "also": {
   "pulse": ["no radio-femoral delay"],
   "jvp-legs": ["femoral pulses felt and equal"]
  }
 },
 "bp-drop": {
  "line": "standing-bp",
  "text": "postural drop of 20/10 or more",
  "plain": "BP falls by 20/10 or more on standing",
  "off": ["no postural drop"]
 },
 "pulse-jump": {
  "line": "standing-bp",
  "text": "postural tachycardia of 30 or more",
  "plain": "pulse rises by 30 or more on standing"
 },
 "dizzy-stand": {
  "line": "standing-bp",
  "text": "postural dizziness",
  "plain": "dizzy on standing",
  "off": ["no postural dizziness"]
 },
 "raised": {
  "line": "jvp",
  "text": "raised",
  "off": ["not raised"]
 },
 "kussmaul": {
  "line": "jvp",
  "text": "Kussmaul sign positive",
  "plain": "rises on breathing in",
  "off": ["not raised"]
 },
 "cannon": {
  "line": "jvp",
  "text": "cannon waves",
  "plain": "large irregular waves",
  "off": ["not raised"]
 },
 "flat": {
  "line": "jvp",
  "text": "neck veins flat",
  "plain": "flat neck veins",
  "off": ["not raised"]
 },
 "chest-scar": {
  "line": "cvs-look",
  "text": "median sternotomy scar",
  "plain": "midline chest scar",
  "off": ["no scars"]
 },
 "pulsation": {
  "line": "cvs-look",
  "text": "visible pulsation",
  "off": ["no visible pulsation"]
 },
 "apex-out": {
  "line": "cvs-feel",
  "text": "apex beat displaced laterally",
  "plain": "apex beat displaced outward",
  "off": ["apex beat in the 5th left space", "apex beat in the normal place for the age", "apex beat on the left"]
 },
 "apex-heave": {
  "line": "cvs-feel",
  "text": "heaving apex beat",
  "off": ["no heave"]
 },
 "rv-heave": {
  "line": "cvs-feel",
  "text": "left parasternal heave",
  "plain": "heave at the left sternal edge",
  "off": ["no heave"]
 },
 "thrill": {
  "line": "cvs-feel",
  "text": "thrill",
  "off": ["no thrill"]
 },
 "s3": {
  "line": "heart",
  "text": "third heart sound (S3)",
  "plain": "third heart sound",
  "off": ["no added sounds"]
 },
 "loud-p2": {
  "line": "heart",
  "text": "loud P2",
  "plain": "loud second sound in the pulmonary area",
  "off": ["S1 and S2 normal"]
 },
 "muffled": {
  "line": "heart",
  "text": "muffled heart sounds",
  "plain": "quiet heart sounds",
  "off": ["S1 and S2 normal"]
 },
 "murmur-as": {
  "line": "heart",
  "text": "ejection systolic murmur radiating to the neck",
  "plain": "ejection systolic murmur that goes to the neck",
  "off": ["no murmur"]
 },
 "murmur-mr": {
  "line": "heart",
  "text": "pansystolic murmur at the apex",
  "off": ["no murmur"]
 },
 "murmur-ms": {
  "line": "heart",
  "text": "rumbling mid-diastolic murmur at the apex",
  "off": ["no murmur"]
 },
 "murmur-ar": {
  "line": "heart",
  "text": "early diastolic murmur at the left sternal edge",
  "off": ["no murmur"]
 },
 "murmur-new": {
  "line": "heart",
  "text": "new murmur",
  "off": ["no murmur"]
 },
 "murmur-flow": {
  "line": "heart",
  "text": "soft flow murmur",
  "off": ["no murmur"]
 },
 "rub": {
  "line": "heart",
  "text": "pericardial rub",
  "plain": "rub on sitting forward",
  "off": ["no rub"]
 },
 "gallop": {
  "line": "heart",
  "text": "gallop rhythm",
  "off": ["no added sounds"]
 },
 "oedema": {
  "line": "jvp-legs",
  "text": "bilateral pitting pedal oedema",
  "plain": "pitting oedema of both legs",
  "off": ["no ankle or sacral oedema", "no pedal oedema"],
  "also": {
   "growth": ["no bilateral pedal oedema"]
  }
 },
 "one-calf": {
  "line": "jvp-legs",
  "text": "unilateral calf swelling and tenderness",
  "plain": "one calf swollen and tender",
  "off": ["calves soft and not tender"],
  "also": {
   "calves": ["no calf tenderness", "muscles not swollen"]
  }
 },
 "no-foot-pulses": {
  "line": "jvp-legs",
  "text": "pedal pulses absent",
  "plain": "foot pulses not felt",
  "off": ["pedal pulses felt"],
  "also": {
   "limb": ["pulses felt"]
  }
 },
 "weak-femorals": {
  "line": "jvp-legs",
  "text": "femoral pulses weak or unequal",
  "off": ["pedal pulses felt", "femoral pulses felt and equal"],
  "also": {
   "pulse": ["no radio-femoral delay"],
   "arms-bp": ["radial and femoral pulses equal"]
  }
 },
 "cold-leg": {
  "line": "jvp-legs",
  "text": "cold pale leg (ischaemia)",
  "plain": "cold pale leg",
  "off": ["pedal pulses felt"],
  "also": {
   "limb": ["skin warm"],
   "skin-feel": ["normal temperature"]
  }
 },
 "varicose": {"line": "jvp-legs", "text": "varicose veins"},
 "fast-breathing": {
  "line": "resp-look",
  "text": "tachypnoea",
  "plain": "fast breathing",
  "off": ["breathing quiet and easy"]
 },
 "deep-breathing": {
  "line": "resp-look",
  "text": "Kussmaul breathing",
  "plain": "deep sighing breathing",
  "off": ["breathing quiet and easy"]
 },
 "rest-breathless": {
  "line": "resp-look",
  "text": "dyspnoea at rest",
  "plain": "breathless at rest",
  "off": ["breathing quiet and easy"],
  "also": {
   "general": ["comfortable at rest", "plays or is easily consoled"]
  }
 },
 "neck-muscles": {
  "line": "resp-look",
  "text": "accessory muscle use",
  "plain": "using the neck muscles",
  "off": ["breathing quiet and easy"]
 },
 "indrawing": {
  "line": "resp-look",
  "text": "chest indrawing",
  "off": ["no indrawing"]
 },
 "severe-indrawing": {
  "line": "resp-look",
  "text": "severe indrawing",
  "off": ["both sides move equally", "no indrawing", "no severe indrawing"]
 },
 "flaring": {
  "line": "resp-look",
  "text": "nasal flaring",
  "off": ["breathing quiet and easy", "no nasal flaring"]
 },
 "grunting": {
  "line": "resp-look",
  "text": "grunting",
  "off": ["breathing quiet and easy", "no grunting"]
 },
 "stridor": {
  "line": "resp-look",
  "text": "stridor",
  "off": ["breathing quiet and easy"]
 },
 "shallow": {
  "line": "resp-look",
  "text": "shallow breathing and weak cough",
  "off": ["breathing quiet and easy"]
 },
 "barrel": {
  "line": "resp-look",
  "text": "barrel-shaped chest",
  "off": ["chest shape normal"]
 },
 "one-side-less": {
  "line": "resp-look",
  "text": "reduced chest movement on one side",
  "plain": "one side moves less",
  "off": ["both sides move equally"],
  "also": {
   "resp-feel": ["expansion equal"]
  }
 },
 "flail": {
  "line": "resp-look",
  "text": "flail segment",
  "plain": "a segment moves inward on breathing in",
  "off": ["both sides move equally"],
  "also": {
   "resp-feel": ["expansion equal"]
  }
 },
 "chest-hole": {"line": "resp-look", "text": "open wound of the chest wall"},
 "pain-breath": {
  "line": "resp-look",
  "text": "inspiration limited by pain",
  "plain": "pain stops a deep breath",
  "off": ["breathing quiet and easy"]
 },
 "whoop": {
  "line": "resp-look",
  "text": "paroxysmal cough with whoop or vomiting",
  "plain": "bouts of coughing that end in a whoop or vomiting",
  "off": ["breathing quiet and easy"]
 },
 "sighs": {"line": "resp-look", "text": "sighs often but breathes easily when distracted"},
 "pursed": {
  "line": "resp-look",
  "text": "pursed-lip breathing",
  "plain": "breathes out through pursed lips",
  "off": ["breathing quiet and easy"]
 },
 "trachea-away": {
  "line": "resp-feel",
  "text": "trachea deviated to the opposite side",
  "plain": "trachea pushed to the other side",
  "off": ["trachea central"]
 },
 "trachea-to": {
  "line": "resp-feel",
  "text": "trachea deviated to the affected side",
  "plain": "trachea pulled to the affected side",
  "off": ["trachea central"]
 },
 "exp-less": {
  "line": "resp-feel",
  "text": "expansion reduced on one side",
  "plain": "expansion less on one side",
  "off": ["expansion equal"],
  "also": {
   "resp-look": ["both sides move equally"]
  }
 },
 "stony": {
  "line": "resp-tap",
  "text": "stony dull at one base",
  "off": ["resonant on both sides"]
 },
 "dull": {
  "line": "resp-tap",
  "text": "focal dullness",
  "plain": "dull over one area",
  "off": ["resonant on both sides"]
 },
 "dull-right": {
  "line": "resp-tap",
  "text": "dull at the right base",
  "off": ["resonant on both sides"]
 },
 "hyper": {
  "line": "resp-tap",
  "text": "hyperresonant on one side",
  "plain": "drum-like on one side",
  "off": ["resonant on both sides"]
 },
 "hyper-both": {
  "line": "resp-tap",
  "text": "hyperresonant on both sides",
  "plain": "drum-like on both sides",
  "off": ["resonant on both sides"]
 },
 "crackles-one": {
  "line": "chest",
  "text": "focal crackles",
  "plain": "crackles over one area",
  "off": ["no crackles"]
 },
 "crackles-bases": {
  "line": "chest",
  "text": "fine bibasal crackles",
  "plain": "fine crackles at both bases",
  "off": ["no crackles"]
 },
 "crackles-late": {
  "line": "chest",
  "text": "fine late inspiratory bibasal crackles",
  "plain": "fine late crackles at both bases that do not clear on coughing",
  "off": ["no crackles"]
 },
 "crackles-coarse": {
  "line": "chest",
  "text": "coarse crackles that change on coughing",
  "off": ["no crackles"]
 },
 "crackles-upper": {
  "line": "chest",
  "text": "apical crackles",
  "plain": "crackles at the top of one lung",
  "off": ["no crackles"]
 },
 "bronchial": {
  "line": "chest",
  "text": "bronchial breathing",
  "off": ["breath sounds vesicular and equal", "air entry equal on both sides"]
 },
 "wheeze": {
  "line": "chest",
  "text": "bilateral wheeze",
  "plain": "wheeze on both sides",
  "off": ["no wheeze"]
 },
 "wheeze-one": {
  "line": "chest",
  "text": "unilateral wheeze",
  "plain": "wheeze on one side only",
  "off": ["no wheeze"]
 },
 "quiet-chest": {
  "line": "chest",
  "text": "silent chest",
  "plain": "very quiet chest",
  "off": ["breath sounds vesicular and equal", "air entry equal on both sides"]
 },
 "less-one": {
  "line": "chest",
  "text": "breath sounds reduced on one side",
  "off": ["breath sounds vesicular and equal", "air entry equal on both sides"]
 },
 "none-base": {
  "line": "chest",
  "text": "absent breath sounds at one base",
  "plain": "no breath sounds at one base",
  "off": ["breath sounds vesicular and equal", "air entry equal on both sides"]
 },
 "pleural-rub": {
  "line": "chest",
  "text": "pleural rub",
  "off": ["no rub"]
 },
 "vr-up": {
  "line": "chest",
  "text": "vocal resonance increased over one area",
  "off": ["vocal resonance equal"]
 },
 "vr-down": {
  "line": "chest",
  "text": "vocal resonance reduced over one area",
  "off": ["vocal resonance equal"]
 },
 "poor-entry": {
  "line": "chest",
  "text": "poor air entry bilaterally",
  "plain": "poor air entry on both sides",
  "off": ["breath sounds vesicular and equal", "air entry equal on both sides"]
 },
 "clear-breathless": {"line": "chest", "text": "clear in spite of breathlessness"},
 "pef-75": {
  "line": "pef",
  "text": "50 to 75% of best or expected",
  "off": ["normal for age and height"]
 },
 "pef-50": {
  "line": "pef",
  "text": "below 50% of best or expected",
  "off": ["normal for age and height"]
 },
 "pef-better": {"line": "pef", "text": "rises by a fifth or more after salbutamol"},
 "gcs-low": {
  "line": "cns",
  "text": "GCS below 15",
  "off": ["GCS 15", "alert", "wakes easily"],
  "also": {
   "general": ["alert", "alert and active"]
  }
 },
 "disorientated": {
  "line": "cns",
  "text": "disorientated",
  "off": ["orientated", "alert"]
 },
 "dysphasia": {
  "line": "cns",
  "text": "dysphasia",
  "plain": "cannot find words or understand",
  "off": ["speech normal", "speech normal for the age"]
 },
 "slurred": {
  "line": "cns",
  "text": "dysarthria",
  "plain": "slurred speech",
  "off": ["speech normal", "speech normal for the age"]
 },
 "no-voice": {
  "line": "cns",
  "text": "hoarse or nasal voice",
  "off": ["speech normal", "speech normal for the age"]
 },
 "moves-touched": {
  "line": "cns",
  "text": "moves only when touched or not at all",
  "off": ["GCS 15", "orientated", "alert", "wakes easily", "moves all limbs"],
  "also": {
   "general": ["alert", "alert and active"]
  }
 },
 "fits-now": {
  "line": "cns",
  "text": "seizures",
  "plain": "fits",
  "off": ["speech normal", "speech normal for the age", "no seizures"]
 },
 "stiff-neck": {
  "line": "neck-stiff",
  "text": "neck stiffness",
  "plain": "neck stiff",
  "off": ["neck supple", "Kernig sign negative"],
  "also": {
   "neck": ["moves freely"]
  }
 },
 "kernig": {
  "line": "neck-stiff",
  "text": "Kernig sign positive",
  "off": ["Kernig sign negative"]
 },
 "brudzinski": {
  "line": "neck-stiff",
  "text": "Brudzinski sign positive",
  "off": ["Brudzinski sign negative"]
 },
 "weak-neck": {"line": "neck-stiff", "text": "neck flexion weakness", "plain": "cannot lift the head off the pillow"},
 "font-bulge": {
  "line": "neck-stiff",
  "text": "bulging fontanelle",
  "plain": "fontanelle bulging",
  "off": ["neck supple", "fontanelle flat"],
  "also": {
   "fontanelle": ["flat and soft"]
  }
 },
 "ptosis": {
  "line": "cranial",
  "text": "bilateral ptosis",
  "plain": "both eyelids droop",
  "off": ["no ptosis"]
 },
 "ptosis-one": {
  "line": "cranial",
  "text": "unilateral ptosis",
  "plain": "one eyelid droops",
  "off": ["no ptosis"]
 },
 "lids-sink": {
  "line": "cranial",
  "text": "eyelids sink on looking up for a minute",
  "off": ["no ptosis"]
 },
 "chvostek": {"line": "cranial", "text": "face twitches on a tap in front of the ear (Chvostek sign)"},
 "third": {
  "line": "cranial",
  "text": "ptosis with a dilated pupil",
  "plain": "drooping lid with a large pupil",
  "off": ["pupils equal and reacting", "no ptosis"],
  "also": {
   "eyes": ["pupils equal and reacting"]
  }
 },
 "horner": {
  "line": "cranial",
  "text": "ptosis with miosis (Horner)",
  "plain": "drooping lid with a small pupil",
  "off": ["pupils equal and reacting", "no ptosis"],
  "also": {
   "eyes": ["pupils equal and reacting"]
  }
 },
 "pupils-pin": {
  "line": "cranial",
  "text": "pinpoint pupils",
  "off": ["pupils equal and reacting"],
  "also": {
   "eyes": ["pupils equal and reacting"]
  }
 },
 "pupils-wide": {
  "line": "cranial",
  "text": "dilated pupils",
  "plain": "wide pupils",
  "off": ["pupils equal and reacting"],
  "also": {
   "eyes": ["pupils equal and reacting"]
  }
 },
 "pupil-one": {
  "line": "cranial",
  "text": "unilateral dilated sluggish pupil",
  "plain": "one pupil larger and slow",
  "off": ["pupils equal and reacting"],
  "also": {
   "eyes": ["pupils equal and reacting"]
  }
 },
 "sixth": {
  "line": "cranial",
  "text": "abducens (sixth nerve) palsy",
  "plain": "one eye does not turn outward",
  "off": ["eye movements full"]
 },
 "eyes-limited": {
  "line": "cranial",
  "text": "ophthalmoplegia",
  "plain": "eye movements limited",
  "off": ["eye movements full"]
 },
 "face-umn": {
  "line": "cranial",
  "text": "facial weakness with the forehead spared (UMN)",
  "plain": "facial weakness with the forehead spared",
  "off": ["face symmetrical"]
 },
 "face-lmn": {
  "line": "cranial",
  "text": "facial weakness including the forehead (LMN)",
  "plain": "facial weakness including the forehead",
  "off": ["face symmetrical"]
 },
 "bulbar": {
  "line": "cranial",
  "text": "dysphagia with pooled saliva",
  "plain": "trouble swallowing and pooled saliva",
  "off": ["palate and tongue move normally", "eyes follow a face"]
 },
 "face-numb": {
  "line": "cranial",
  "text": "facial numbness or absent corneal reflex",
  "plain": "numb face or lost blink on touching the cornea"
 },
 "hydrophobia": {
  "line": "cranial",
  "text": "hydrophobia or aerophobia",
  "plain": "throat spasm with water or a draught of air",
  "off": ["palate and tongue move normally"]
 },
 "hemiparesis": {
  "line": "motor",
  "text": "hemiparesis",
  "plain": "weak on one side",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "legs-weak": {
  "line": "motor",
  "text": "paraparesis",
  "plain": "both legs weak",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"],
  "also": {
   "leg-nerves": ["walks on heels and toes"]
  }
 },
 "arm-root": {
  "line": "motor",
  "text": "arm weakness in one myotome",
  "plain": "arm weak in one root pattern",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "climbing": {
  "line": "motor",
  "text": "ascending weakness",
  "plain": "weakness that climbs from the legs",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"],
  "also": {
   "leg-nerves": ["walks on heels and toes"]
  }
 },
 "wrist-drop": {
  "line": "motor",
  "text": "wrist drop",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "proximal": {
  "line": "motor",
  "text": "proximal muscle weakness",
  "plain": "weak thighs and shoulders",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "reflex-lost": {
  "line": "motor",
  "text": "areflexia",
  "plain": "reflexes lost",
  "off": ["reflexes equal"]
 },
 "reflex-brisk": {
  "line": "motor",
  "text": "hyperreflexia",
  "plain": "brisk reflexes",
  "off": ["reflexes equal"]
 },
 "plantar-up": {
  "line": "motor",
  "text": "plantar extensor",
  "off": ["plantars flexor"]
 },
 "thenar": {
  "line": "motor",
  "text": "thenar wasting with weak thumb abduction",
  "plain": "thin thumb pad with weak thumb lift",
  "off": ["no wasting", "power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "rigid-tone": {
  "line": "motor",
  "text": "muscle rigidity between spasms",
  "plain": "stiff muscles between spasms",
  "off": ["tone normal"]
 },
 "cogwheel": {
  "line": "motor",
  "text": "bradykinesia and rigidity with a rest tremor",
  "plain": "slow and stiff with a tremor at rest",
  "off": ["tone normal"]
 },
 "wasting-limb": {
  "line": "motor",
  "text": "muscle wasting",
  "off": ["no wasting"],
  "also": {
   "msk-look": ["no wasting"]
  }
 },
 "jerky": {
  "line": "motor",
  "text": "chorea with milkmaid grip",
  "plain": "jerky movements and milkmaid grip",
  "off": ["tone normal"]
 },
 "fasciculation": {"line": "motor", "text": "fasciculations", "plain": "muscle twitching"},
 "hoover": {"line": "motor", "text": "Hoover sign positive"},
 "sinks": {
  "line": "motor",
  "text": "arms sink within a minute when held out",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "trousseau": {"line": "motor", "text": "hand cramps with the BP cuff up (Trousseau sign)"},
 "froment": {
  "line": "motor",
  "text": "weak pinch between thumb and finger (Froment sign)",
  "off": ["power 5/5 in all limbs", "moves all limbs with full power"]
 },
 "fist-slow": {"line": "motor", "text": "under 20 grip-and-release cycles in 10 seconds"},
 "floppy": {
  "line": "motor",
  "text": "hypotonia",
  "plain": "floppy",
  "off": ["no wasting", "good suck and grasp"]
 },
 "glove": {
  "line": "sensory",
  "text": "glove and stocking loss",
  "plain": "reduced in the feet and hands",
  "off": ["light touch and pinprick normal"],
  "also": {
   "leg-nerves": ["sensation intact in the feet and perineum"]
  }
 },
 "numb-side": {
  "line": "sensory",
  "text": "hemisensory loss",
  "plain": "reduced on one side of the body",
  "off": ["light touch and pinprick normal"]
 },
 "numb-root": {
  "line": "sensory",
  "text": "reduced in one dermatome",
  "plain": "reduced in one root area",
  "off": ["light touch and pinprick normal"]
 },
 "numb-level": {
  "line": "sensory",
  "text": "sensory level on the trunk",
  "plain": "lost below a level on the trunk",
  "off": ["light touch and pinprick normal"],
  "also": {
   "leg-nerves": ["sensation intact in the feet and perineum"]
  }
 },
 "numb-seat": {
  "line": "sensory",
  "text": "saddle anaesthesia",
  "plain": "numb between the legs",
  "off": ["light touch and pinprick normal"],
  "also": {
   "leg-nerves": ["sensation intact in the feet and perineum"]
  }
 },
 "numb-median": {
  "line": "sensory",
  "text": "reduced in the median nerve distribution",
  "plain": "reduced in the thumb and next two fingers",
  "off": ["light touch and pinprick normal"]
 },
 "numb-ulnar": {
  "line": "sensory",
  "text": "reduced in the little finger and half the ring finger",
  "off": ["light touch and pinprick normal"]
 },
 "numb-thigh": {
  "line": "sensory",
  "text": "reduced over the outer thigh only",
  "off": ["light touch and pinprick normal"]
 },
 "no-vibration": {"line": "sensory", "text": "vibration sense lost at the big toe"},
 "unsteady": {
  "line": "gait",
  "text": "ataxic broad-based gait",
  "plain": "unsteady and broad-based",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"],
  "also": {
   "balance": ["tandem gait steady"]
  }
 },
 "heel-toe": {
  "line": "gait",
  "text": "impaired tandem gait",
  "plain": "cannot walk heel to toe",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"],
  "also": {
   "balance": ["tandem gait steady"]
  }
 },
 "past-point": {
  "line": "gait",
  "text": "unilateral dysmetria (finger-nose test)",
  "plain": "finger-nose test inaccurate on one side",
  "off": ["finger-nose test accurate", "walks and reaches normally for the age", "steady"]
 },
 "romberg": {
  "line": "gait",
  "text": "Romberg sign positive",
  "off": ["Romberg sign negative", "steady"],
  "also": {
   "balance": ["Romberg negative"]
  }
 },
 "shuffling": {
  "line": "gait",
  "text": "shuffling gait",
  "plain": "small shuffling steps",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"]
 },
 "waddling": {
  "line": "gait",
  "text": "waddling gait",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"]
 },
 "limp": {
  "line": "gait",
  "text": "antalgic gait (limp)",
  "plain": "limp",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"]
 },
 "foot-drop": {
  "line": "gait",
  "text": "foot drop",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"],
  "also": {
   "motor": ["power 5/5 in all limbs", "moves all limbs with full power"],
   "leg-nerves": ["walks on heels and toes"]
  }
 },
 "no-stand": {
  "line": "gait",
  "text": "cannot stand without help",
  "off": ["gait normal", "walks and reaches normally for the age", "steady"],
  "also": {
   "balance": ["Romberg negative"]
  }
 },
 "slr": {
  "line": "leg-nerves",
  "text": "straight leg raise positive on one side",
  "plain": "straight leg raise limited on one side by pain below the knee",
  "off": ["straight leg raise free on both sides"]
 },
 "slr-cross": {
  "line": "leg-nerves",
  "text": "crossed straight leg raise positive",
  "plain": "raising the good leg hurts the bad one",
  "off": ["straight leg raise free on both sides"]
 },
 "toe-weak": {
  "line": "leg-nerves",
  "text": "weak great toe extension (L5)",
  "plain": "big toe weak going up",
  "off": ["walks on heels and toes"],
  "also": {
   "motor": ["power 5/5 in all limbs", "moves all limbs with full power"]
  }
 },
 "heel-weak": {
  "line": "leg-nerves",
  "text": "weak plantar flexion (S1)",
  "plain": "cannot stand on the toes of one foot",
  "off": ["walks on heels and toes"],
  "also": {
   "motor": ["power 5/5 in all limbs", "moves all limbs with full power"]
  }
 },
 "ankle-jerk": {
  "line": "leg-nerves",
  "text": "ankle jerk absent on one side",
  "off": ["knee and ankle jerks equal"],
  "also": {
   "motor": ["reflexes equal"]
  }
 },
 "knee-jerk": {
  "line": "leg-nerves",
  "text": "knee jerk absent on one side",
  "off": ["knee and ankle jerks equal"],
  "also": {
   "motor": ["reflexes equal"]
  }
 },
 "saddle": {
  "line": "leg-nerves",
  "text": "saddle anaesthesia",
  "plain": "numb between the legs",
  "off": ["sensation intact in the feet and perineum"],
  "also": {
   "sensory": ["light touch and pinprick normal"]
  }
 },
 "both-weak": {
  "line": "leg-nerves",
  "text": "paraparesis",
  "plain": "both legs weak",
  "off": ["walks on heels and toes"],
  "also": {
   "motor": ["power 5/5 in all limbs", "moves all limbs with full power"]
  }
 },
 "dix": {
  "line": "balance",
  "text": "Dix-Hallpike positive with transient torsional nystagmus",
  "plain": "Dix-Hallpike: twisting nystagmus after a delay and gone within a minute",
  "off": ["Dix-Hallpike negative on both sides"]
 },
 "nyst-one": {
  "line": "balance",
  "text": "unidirectional nystagmus",
  "plain": "nystagmus that always beats to the same side",
  "off": ["no nystagmus"]
 },
 "nyst-central": {
  "line": "balance",
  "text": "direction-changing or vertical nystagmus",
  "plain": "nystagmus that changes direction or beats up or down",
  "off": ["no nystagmus"]
 },
 "head-thrust": {"line": "balance", "text": "head impulse test positive", "plain": "eyes lag when the head is turned fast"},
 "double": {
  "line": "balance",
  "text": "diplopia",
  "plain": "double vision",
  "off": ["no diplopia"]
 },
 "no-stand-b": {
  "line": "balance",
  "text": "cannot stand without help",
  "off": ["Romberg negative"],
  "also": {
   "gait": ["gait normal", "Romberg sign negative", "walks and reaches normally for the age", "steady"]
  }
 },
 "patch-numb": {
  "line": "skin-nerves",
  "text": "anaesthetic patch",
  "plain": "no feeling in the patch",
  "off": ["light touch intact in every patch"],
  "also": {
   "sensory": ["light touch and pinprick normal"]
  }
 },
 "nerve-thick": {
  "line": "skin-nerves",
  "text": "thickened or tender nerve",
  "plain": "thick or tender nerve",
  "off": ["ulnar and common peroneal and great auricular nerves not thickened or tender"]
 },
 "patch-feels": {"line": "skin-nerves", "text": "sensation intact in the patch", "plain": "feels normally in the patch"},
 "distended": {
  "line": "abd-look",
  "text": "distended",
  "off": ["not distended"]
 },
 "still": {
  "line": "abd-look",
  "text": "does not move with breathing",
  "off": ["moves with breathing"]
 },
 "op-scar": {
  "line": "abd-look",
  "text": "old surgical scar",
  "off": ["no scars"]
 },
 "veins": {
  "line": "abd-look",
  "text": "dilated veins",
  "off": ["no visible veins"]
 },
 "peristalsis": {
  "line": "abd-look",
  "text": "visible peristalsis",
  "off": ["no visible peristalsis", "no scars"]
 },
 "flanks-full": {
  "line": "abd-look",
  "text": "flank fullness",
  "plain": "full flanks",
  "off": ["not distended"]
 },
 "flank-bruise": {
  "line": "abd-look",
  "text": "periumbilical or flank ecchymosis",
  "plain": "bruising round the navel or in the flanks",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "band-blisters": {
  "line": "abd-look",
  "text": "unilateral dermatomal vesicles",
  "plain": "blisters in a band on one side",
  "also": {
   "skin": ["no rash"]
  }
 },
 "navel-red": {
  "line": "abd-look",
  "text": "umbilical erythema or discharge",
  "plain": "red or draining navel",
  "off": ["no visible veins", "umbilicus clean and dry"]
 },
 "shiny-red": {
  "line": "abd-look",
  "text": "shiny erythematous skin over a tense abdomen",
  "plain": "shiny red skin over a tight abdomen",
  "off": ["not distended"]
 },
 "belt-bruise": {
  "line": "abd-look",
  "text": "abdominal wall bruising",
  "plain": "bruise on the abdominal wall",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "epi-tender": {
  "line": "abdomen",
  "text": "epigastric tenderness",
  "plain": "tender in the epigastrium",
  "off": ["not tender"]
 },
 "ruq-tender": {
  "line": "abdomen",
  "text": "right hypochondrial tenderness",
  "plain": "tender below the right ribs",
  "off": ["not tender"]
 },
 "murphy": {
  "line": "abdomen",
  "text": "Murphy sign positive",
  "off": ["not tender"]
 },
 "gb-mass": {
  "line": "abdomen",
  "text": "palpable tender gallbladder",
  "plain": "tender round mass below the right ribs",
  "off": ["not tender", "no mass"]
 },
 "rif-tender": {
  "line": "abdomen",
  "text": "McBurney point tenderness",
  "plain": "tender at McBurney point",
  "off": ["not tender"]
 },
 "rif-guard": {
  "line": "abdomen",
  "text": "guarding in the right iliac fossa",
  "plain": "guarding in the right lower part",
  "off": ["no guarding or rigidity"]
 },
 "rovsing": {
  "line": "abdomen",
  "text": "Rovsing sign positive",
  "off": ["not tender"]
 },
 "psoas": {"line": "abdomen", "text": "positive psoas sign", "plain": "pain on stretching the right hip backward"},
 "rif-mass": {
  "line": "abdomen",
  "text": "right iliac fossa mass",
  "plain": "mass in the right lower part",
  "off": ["no mass"]
 },
 "lif-tender": {
  "line": "abdomen",
  "text": "left iliac fossa tenderness",
  "plain": "tender in the left lower part",
  "off": ["not tender"]
 },
 "one-side-low": {
  "line": "abdomen",
  "text": "unilateral lower abdominal tenderness",
  "plain": "tender low down on one side",
  "off": ["not tender"]
 },
 "both-sides-low": {
  "line": "abdomen",
  "text": "bilateral lower abdominal tenderness",
  "plain": "tender on both lower sides",
  "off": ["not tender"]
 },
 "low-mass": {
  "line": "abdomen",
  "text": "unilateral lower abdominal mass",
  "plain": "mass low down on one side",
  "off": ["no mass"]
 },
 "suprapubic": {
  "line": "abdomen",
  "text": "suprapubic tenderness",
  "plain": "tender above the pubis",
  "off": ["not tender"]
 },
 "all-over": {
  "line": "abdomen",
  "text": "generalised tenderness",
  "plain": "tender all over",
  "off": ["not tender"]
 },
 "no-point": {
  "line": "abdomen",
  "text": "mild diffuse tenderness",
  "plain": "mild tenderness with no single point",
  "off": ["not tender"]
 },
 "navel-tender": {
  "line": "abdomen",
  "text": "mild periumbilical tenderness",
  "plain": "mild tenderness round the navel",
  "off": ["not tender"]
 },
 "rigid": {
  "line": "abdomen",
  "text": "rigid",
  "off": ["soft", "no guarding or rigidity"]
 },
 "guarding": {
  "line": "abdomen",
  "text": "guarding",
  "off": ["no guarding or rigidity"]
 },
 "rebound": {
  "line": "abdomen",
  "text": "rebound tenderness",
  "off": ["no rebound tenderness"]
 },
 "epi-mass": {
  "line": "abdomen",
  "text": "hard epigastric mass",
  "plain": "hard mass in the epigastrium",
  "off": ["no mass"]
 },
 "pulsatile": {
  "line": "abdomen",
  "text": "pulsatile epigastric mass",
  "plain": "pulsating mass above the navel",
  "off": ["no mass"]
 },
 "liver-tender": {
  "line": "abdomen",
  "text": "tender hepatomegaly",
  "plain": "tender enlarged liver",
  "off": ["not tender", "liver and spleen not felt", "liver and spleen not enlarged"],
  "also": {
   "abd-tap": ["liver span normal"]
  }
 },
 "liver-big": {
  "line": "abdomen",
  "text": "hepatomegaly",
  "plain": "enlarged liver",
  "off": ["liver and spleen not felt", "liver and spleen not enlarged"],
  "also": {
   "abd-tap": ["liver span normal"]
  }
 },
 "liver-hard": {
  "line": "abdomen",
  "text": "hard irregular hepatomegaly",
  "plain": "hard irregular liver",
  "off": ["liver and spleen not felt", "liver and spleen not enlarged"]
 },
 "spleen": {
  "line": "abdomen",
  "text": "splenomegaly",
  "plain": "enlarged spleen",
  "off": ["liver and spleen not felt", "liver and spleen not enlarged"]
 },
 "ribs-right": {
  "line": "abdomen",
  "text": "right lower intercostal tenderness",
  "plain": "tender between the lower right ribs",
  "off": ["not tender"]
 },
 "doughy": {
  "line": "abdomen",
  "text": "doughy feel",
  "off": ["soft"]
 },
 "soft-severe": {
  "line": "abdomen",
  "text": "soft in spite of severe pain",
  "off": ["soft", "no guarding or rigidity"]
 },
 "stool-left": {
  "line": "abdomen",
  "text": "palpable faecal loading on the left",
  "plain": "hard stool felt on the left",
  "off": ["no mass"]
 },
 "worm-mass": {
  "line": "abdomen",
  "text": "palpable mass of worms",
  "plain": "mass like a bundle of cords",
  "off": ["no mass"]
 },
 "sausage": {
  "line": "abdomen",
  "text": "sausage-shaped mass",
  "off": ["no mass"]
 },
 "rif-empty": {"line": "abdomen", "text": "empty right iliac fossa", "plain": "right lower part feels empty"},
 "olive": {
  "line": "abdomen",
  "text": "olive-sized pyloric mass after a feed",
  "plain": "firm olive-sized lump to the right of the navel after a feed",
  "off": ["no mass"]
 },
 "big-mass": {
  "line": "abdomen",
  "text": "abdominal mass",
  "plain": "mass in the abdomen",
  "off": ["no mass"]
 },
 "bladder": {
  "line": "abdomen",
  "text": "palpable bladder",
  "plain": "bladder felt above the pubis",
  "off": ["no mass"]
 },
 "womb-up": {
  "line": "abdomen",
  "text": "uterus palpable above the pubis",
  "plain": "womb felt above the pubis",
  "off": ["no mass"]
 },
 "womb-uneven": {
  "line": "abdomen",
  "text": "firm irregular uterus palpable abdominally",
  "plain": "firm uneven womb felt from above",
  "off": ["no mass"]
 },
 "womb-tender": {
  "line": "abdomen",
  "text": "large soft tender uterus",
  "plain": "large soft tender womb",
  "off": ["not tender", "no mass"]
 },
 "womb-hard": {
  "line": "abdomen",
  "text": "uterus hard and tender",
  "plain": "womb hard and tender",
  "off": ["soft", "not tender"]
 },
 "wall-pain": {
  "line": "abdomen",
  "text": "positive Carnett sign",
  "plain": "pain worse on tensing the abdominal muscles",
  "off": ["not tender"]
 },
 "tight": {
  "line": "abdomen",
  "text": "tense and tender",
  "plain": "tight and tender",
  "off": ["soft", "not tender"]
 },
 "organ-tender": {
  "line": "abdomen",
  "text": "splenic or hepatic tenderness after trauma",
  "plain": "tender over the spleen or liver after an injury",
  "off": ["not tender"]
 },
 "shifting": {
  "line": "abd-tap",
  "text": "shifting dullness",
  "off": ["no shifting dullness"]
 },
 "drum": {
  "line": "abd-tap",
  "text": "tense and hyperresonant",
  "plain": "tight and drum-like",
  "off": ["tympanic"],
  "also": {
   "abd-look": ["not distended"],
   "abdomen": ["soft"]
  }
 },
 "liver-dull-lost": {
  "line": "abd-tap",
  "text": "loss of liver dullness",
  "plain": "liver dullness lost",
  "off": ["liver span normal"]
 },
 "liver-span": {
  "line": "abd-tap",
  "text": "liver span increased",
  "off": ["liver span normal"],
  "also": {
   "abdomen": ["liver and spleen not felt", "liver and spleen not enlarged"]
  }
 },
 "pubis-dull": {
  "line": "abd-tap",
  "text": "suprapubic dullness",
  "plain": "dull above the pubis",
  "off": ["tympanic"]
 },
 "tap-pain": {"line": "abd-tap", "text": "percussion tenderness", "plain": "pain on light tapping"},
 "tinkling": {
  "line": "abd-hear",
  "text": "high-pitched tinkling bowel sounds",
  "off": ["bowel sounds normal"]
 },
 "silent": {
  "line": "abd-hear",
  "text": "absent bowel sounds",
  "plain": "no bowel sounds",
  "off": ["bowel sounds normal"]
 },
 "loud": {
  "line": "abd-hear",
  "text": "hyperactive bowel sounds",
  "plain": "loud frequent bowel sounds",
  "off": ["bowel sounds normal"]
 },
 "bruit": {
  "line": "abd-hear",
  "text": "epigastric bruit",
  "plain": "bruit above the navel",
  "off": ["no bruit"]
 },
 "splash": {"line": "abd-hear", "text": "succussion splash", "plain": "splash on shaking the abdomen"},
 "hernia-stuck": {
  "line": "hernia-scars",
  "text": "tender irreducible hernia",
  "plain": "tender lump that does not go back",
  "off": ["no groin or umbilical hernia"]
 },
 "hernia-free": {
  "line": "hernia-scars",
  "text": "reducible hernia",
  "plain": "lump that goes back on lying down",
  "off": [
   "no groin or umbilical hernia",
   "none on coughing or standing",
   "none on coughing or crying",
   "none on crying"
  ]
 },
 "scar-lump": {
  "line": "hernia-scars",
  "text": "tender incisional hernia",
  "plain": "tender lump in a scar",
  "off": ["no groin or umbilical hernia"]
 },
 "loin-tender": {
  "line": "loin",
  "text": "renal angle tenderness",
  "plain": "renal angle tender",
  "off": ["no renal angle tenderness"]
 },
 "loin-mass": {
  "line": "loin",
  "text": "palpable loin mass",
  "plain": "mass in the loin",
  "off": ["kidneys not felt"]
 },
 "black-stool": {
  "line": "rectal",
  "text": "melaena on the glove",
  "plain": "black stool on the glove",
  "off": ["stool normal", "no blood or melaena"]
 },
 "red-blood": {
  "line": "rectal",
  "text": "fresh blood on the glove",
  "off": ["stool normal", "no blood or melaena", "no blood"]
 },
 "blood-mucus": {
  "line": "rectal",
  "text": "blood and mucus on the glove",
  "off": ["stool normal", "no blood or melaena", "no blood"]
 },
 "jelly": {
  "line": "rectal",
  "text": "redcurrant jelly stool",
  "plain": "blood and mucus like red jelly",
  "off": ["stool normal", "no blood or melaena", "no blood"]
 },
 "hard-stool": {
  "line": "rectal",
  "text": "hard faeces in the rectum",
  "plain": "hard stool in the rectum",
  "off": ["stool normal"]
 },
 "empty-rectum": {
  "line": "rectal",
  "text": "empty rectum",
  "off": ["stool normal"]
 },
 "tender-right": {
  "line": "rectal",
  "text": "tender on the right",
  "off": ["not tender"]
 },
 "rectal-mass": {
  "line": "rectal",
  "text": "rectal mass",
  "plain": "mass in the rectum",
  "off": ["no mass"]
 },
 "prostate-large": {
  "line": "rectal",
  "text": "smooth enlarged prostate",
  "plain": "prostate large and smooth",
  "off": ["no mass"]
 },
 "prostate-hard": {
  "line": "rectal",
  "text": "hard nodular prostate",
  "plain": "prostate hard and uneven",
  "off": ["no mass"]
 },
 "prostate-hot": {
  "line": "rectal",
  "text": "tender boggy prostate",
  "plain": "prostate hot and tender",
  "off": ["not tender"]
 },
 "fissure": {
  "line": "rectal",
  "text": "anal fissure",
  "plain": "split at the edge of the anus",
  "off": ["not tender"]
 },
 "piles": {"line": "rectal", "text": "haemorrhoids", "plain": "piles"},
 "anal-tone": {"line": "rectal", "text": "reduced anal tone", "plain": "anal tone weak"},
 "anal-sores": {"line": "rectal", "text": "perianal ulcers or fistulae", "plain": "sores or openings round the anus"},
 "threadworm": {"line": "rectal", "text": "perianal threadworms", "plain": "small white threads round the anus"},
 "gush": {
  "line": "rectal",
  "text": "explosive stool on withdrawing the finger",
  "plain": "gush of stool and air after the finger"
 },
 "anus-closed": {
  "line": "rectal",
  "text": "imperforate or ectopic anus",
  "plain": "anus closed or in the wrong place",
  "off": ["not tender", "anus open and in the right place"]
 },
 "pale-stool": {
  "line": "rectal",
  "text": "acholic (pale) stool",
  "plain": "pale or white stool",
  "off": ["stool normal", "no mass", "stool yellow or green or brown"]
 },
 "high-testis": {
  "line": "testes",
  "text": "high-riding transverse testis",
  "plain": "testis high and lying across",
  "off": ["both testes in the normal position", "both testes in the scrotum"]
 },
 "hot-testis": {
  "line": "testes",
  "text": "whole testis swollen and very tender",
  "off": ["not tender", "no scrotal swelling"]
 },
 "no-cremaster": {"line": "testes", "text": "absent cremasteric reflex", "plain": "no cremasteric reflex"},
 "behind-testis": {
  "line": "testes",
  "text": "tender epididymal swelling",
  "plain": "tender swelling behind the testis",
  "off": ["not tender", "no scrotal swelling"]
 },
 "eases-lifted": {"line": "testes", "text": "positive Prehn sign", "plain": "pain eases when the testis is lifted"},
 "testis-lump": {
  "line": "testes",
  "text": "hard painless lump in the testis",
  "off": ["no scrotal swelling"]
 },
 "behind-hard": {
  "line": "testes",
  "text": "hard epididymal nodule",
  "plain": "hard lump behind the testis",
  "off": ["no scrotal swelling"]
 },
 "scrotum-black": {
  "line": "testes",
  "text": "dusky or necrotic scrotal skin",
  "plain": "purple or black skin of the scrotum",
  "off": ["no scrotal swelling"]
 },
 "groin-lump": {
  "line": "testes",
  "text": "tender irreducible inguinal hernia",
  "plain": "tender lump in the groin that does not go back",
  "off": ["no scrotal swelling"],
  "also": {
   "hernia-scars": ["no groin or umbilical hernia"]
  }
 },
 "urethral-pus": {
  "line": "penis",
  "text": "urethral discharge",
  "plain": "discharge from the urethra",
  "off": ["no discharge"]
 },
 "sores-many": {
  "line": "penis",
  "text": "multiple painful shallow ulcers",
  "plain": "several painful shallow ulcers",
  "off": ["no ulcers"]
 },
 "sore-one": {
  "line": "penis",
  "text": "single painless indurated ulcer",
  "plain": "one painless firm ulcer",
  "off": ["no ulcers"]
 },
 "glans-red": {"line": "penis", "text": "balanitis with white plaques", "plain": "red glans with white patches"},
 "tight-foreskin": {
  "line": "penis",
  "text": "non-retractile foreskin",
  "plain": "foreskin does not go back",
  "off": ["foreskin retractile"]
 },
 "narrow": {
  "line": "penis",
  "text": "meatal stenosis",
  "plain": "opening narrow",
  "off": ["meatus not narrow", "meatus at the tip"]
 },
 "cord": {"line": "penis", "text": "indurated urethra", "plain": "hard cord along the urethra"},
 "warts-m": {"line": "penis", "text": "warts"},
 "vulva-red": {
  "line": "vulva",
  "text": "erythema with excoriation",
  "plain": "red and scratched",
  "off": ["no erythema or ulcers"]
 },
 "vulva-split": {
  "line": "vulva",
  "text": "erythema with fissures",
  "plain": "red with small splits",
  "off": ["no erythema or ulcers"]
 },
 "vulva-ulcers": {
  "line": "vulva",
  "text": "multiple painful shallow ulcers",
  "plain": "several painful shallow ulcers",
  "off": ["no erythema or ulcers"]
 },
 "vulva-ulcer": {
  "line": "vulva",
  "text": "single painless indurated ulcer",
  "plain": "one painless firm ulcer",
  "off": ["no erythema or ulcers"]
 },
 "vulva-warts": {"line": "vulva", "text": "warts"},
 "flat-lumps": {"line": "vulva", "text": "condylomata lata", "plain": "flat wet lumps"},
 "white-skin": {
  "line": "vulva",
  "text": "white atrophic skin",
  "plain": "white crinkled skin",
  "off": ["no erythema or ulcers"]
 },
 "bartholin-hot": {
  "line": "vulva",
  "text": "tender inflamed Bartholin swelling",
  "plain": "hot tender swelling at the side of the opening",
  "off": ["no swelling"]
 },
 "bartholin-soft": {
  "line": "vulva",
  "text": "soft Bartholin swelling",
  "plain": "soft swelling at the side of the opening",
  "off": ["no swelling"]
 },
 "comes-down": {
  "line": "vulva",
  "text": "prolapse on straining",
  "plain": "something comes down on straining",
  "off": ["no prolapse on straining"]
 },
 "urine-skin": {
  "line": "vulva",
  "text": "skin excoriated by urine or stool",
  "plain": "sore skin wet with urine or stool",
  "off": ["no erythema or ulcers"]
 },
 "pale-dry": {"line": "vulva", "text": "pale atrophic mucosa", "plain": "pale and dry"},
 "fbs-smell": {
  "line": "vulva",
  "text": "foul or blood-stained discharge",
  "off": ["no erythema or ulcers"]
 },
 "hymen-blue": {
  "line": "vulva",
  "text": "bulging blue membrane at the introitus",
  "plain": "bulging blue membrane at the opening",
  "off": ["no swelling"]
 },
 "vulva-injury": {
  "line": "vulva",
  "text": "bruise or laceration",
  "plain": "bruise or tear",
  "off": ["no erythema or ulcers"]
 },
 "curds": {
  "line": "speculum",
  "text": "curdy white adherent discharge",
  "plain": "white curds stuck to the walls",
  "off": ["discharge scanty and clear or white"]
 },
 "frothy": {
  "line": "speculum",
  "text": "frothy yellow-green discharge",
  "off": ["discharge scanty and clear or white"]
 },
 "grey-coat": {
  "line": "speculum",
  "text": "thin grey-white fishy discharge",
  "plain": "thin grey-white discharge that smells of fish",
  "off": ["discharge scanty and clear or white"]
 },
 "walls-red": {
  "line": "speculum",
  "text": "inflamed vaginal walls",
  "plain": "red sore walls",
  "off": ["vaginal walls not inflamed"]
 },
 "walls-pale": {"line": "speculum", "text": "atrophic vaginal walls", "plain": "pale dry walls"},
 "cervix-pus": {
  "line": "speculum",
  "text": "mucopurulent cervical discharge",
  "plain": "pus at the cervix",
  "off": ["no pus or bleeding on touch"]
 },
 "cervix-bleeds": {
  "line": "speculum",
  "text": "contact bleeding of the cervix",
  "plain": "cervix bleeds on touch",
  "off": ["no pus or bleeding on touch"]
 },
 "cervix-growth": {
  "line": "speculum",
  "text": "growth or ulcer of the cervix",
  "off": ["cervix smooth"]
 },
 "ectropion": {
  "line": "speculum",
  "text": "cervical ectropion",
  "plain": "smooth red ring round the opening of the cervix",
  "off": ["cervix smooth"]
 },
 "polyp": {
  "line": "speculum",
  "text": "cervical polyp",
  "plain": "red polyp at the cervix",
  "off": ["cervix smooth"]
 },
 "left-inside": {
  "line": "speculum",
  "text": "retained foreign body",
  "plain": "something left inside",
  "off": ["no foreign body"]
 },
 "os-open": {"line": "speculum", "text": "cervical os open", "plain": "opening of the cervix open"},
 "os-tissue": {
  "line": "speculum",
  "text": "products of conception at the os",
  "plain": "tissue in the opening of the cervix",
  "off": ["cervix smooth"]
 },
 "os-closed": {"line": "speculum", "text": "cervical os closed", "plain": "opening of the cervix closed"},
 "fluid-pool": {
  "line": "speculum",
  "text": "liquor pooling on coughing",
  "plain": "clear fluid pools on coughing",
  "off": ["discharge scanty and clear or white"]
 },
 "fistula": {
  "line": "speculum",
  "text": "urine or stool in the vagina",
  "off": ["discharge scanty and clear or white"]
 },
 "threads": {"line": "speculum", "text": "IUD threads seen"},
 "bleeding-os": {
  "line": "speculum",
  "text": "bleeding from the cervical os",
  "plain": "blood coming from the cervix",
  "off": ["discharge scanty and clear or white"]
 },
 "healthy": {"line": "speculum", "text": "healthy vagina and cervix", "plain": "healthy walls and cervix"},
 "cmt": {
  "line": "bimanual",
  "text": "cervical motion tenderness",
  "plain": "pain on moving the cervix",
  "off": ["no cervical motion tenderness"]
 },
 "sides-tender": {
  "line": "bimanual",
  "text": "bilateral adnexal tenderness",
  "plain": "tender on both sides",
  "off": ["no adnexal mass or tenderness"]
 },
 "side-tender": {
  "line": "bimanual",
  "text": "unilateral adnexal tenderness",
  "plain": "tender on one side",
  "off": ["no adnexal mass or tenderness"]
 },
 "side-mass": {
  "line": "bimanual",
  "text": "tender adnexal mass",
  "plain": "tender mass on one side",
  "off": ["no adnexal mass or tenderness"]
 },
 "womb-large": {
  "line": "bimanual",
  "text": "bulky uterus",
  "plain": "womb larger than normal",
  "off": ["uterus normal in size"]
 },
 "womb-dates": {
  "line": "bimanual",
  "text": "uterus larger than dates",
  "plain": "womb bigger than the dates",
  "off": ["uterus normal in size"]
 },
 "womb-fits": {"line": "bimanual", "text": "uterus corresponds to dates", "plain": "womb fits the dates"},
 "womb-even": {
  "line": "bimanual",
  "text": "uniformly enlarged soft uterus",
  "plain": "womb evenly large and soft",
  "off": ["uterus normal in size"]
 },
 "womb-irreg": {
  "line": "bimanual",
  "text": "irregularly enlarged uterus",
  "plain": "womb large and uneven",
  "off": ["uterus normal in size"]
 },
 "womb-sore": {
  "line": "bimanual",
  "text": "uterine tenderness",
  "plain": "womb tender",
  "off": ["uterus not tender"]
 },
 "lump-hard": {
  "line": "breasts",
  "text": "hard irregular breast lump",
  "plain": "hard uneven lump",
  "off": ["no lump"]
 },
 "breast-hot": {
  "line": "breasts",
  "text": "inflamed indurated area",
  "plain": "red hot hard area",
  "off": ["no redness"]
 },
 "nipple-crack": {"line": "breasts", "text": "nipple fissure", "plain": "cracked nipple"},
 "milk": {
  "line": "breasts",
  "text": "galactorrhoea",
  "plain": "milk from the nipples outside breastfeeding",
  "off": ["no nipple discharge"]
 },
 "armpit": {
  "line": "breasts",
  "text": "axillary lymphadenopathy",
  "plain": "enlarged armpit gland",
  "off": ["axillary nodes not palpable"],
  "also": {
   "nodes": ["no axillary or inguinal lymphadenopathy"]
  }
 },
 "breast-bud": {
  "line": "breasts",
  "text": "breast buds",
  "off": ["no lump"]
 },
 "swollen-one": {
  "line": "msk-look",
  "text": "monoarticular swelling",
  "plain": "one joint swollen",
  "off": ["no swelling"]
 },
 "swollen-many": {
  "line": "msk-look",
  "text": "polyarticular swelling",
  "plain": "several joints swollen",
  "off": ["no swelling"]
 },
 "swollen-small": {
  "line": "msk-look",
  "text": "symmetrical small joint swelling of the hands",
  "plain": "small joints of both hands swollen",
  "off": ["no swelling"]
 },
 "red-shiny": {
  "line": "msk-look",
  "text": "erythema over the joint",
  "plain": "red and shiny over the joint",
  "off": ["no redness"]
 },
 "deformity": {
  "line": "msk-look",
  "text": "limb deformity or shortening",
  "plain": "bent or short limb",
  "off": ["no deformity"]
 },
 "bony": {
  "line": "msk-look",
  "text": "bony enlargement",
  "off": ["no deformity"]
 },
 "bursa": {
  "line": "msk-look",
  "text": "soft swelling over the bone",
  "off": ["no swelling"]
 },
 "dactylitis": {
  "line": "msk-look",
  "text": "dactylitis",
  "plain": "sausage finger or toe",
  "off": ["no swelling"]
 },
 "wasted-muscle": {
  "line": "msk-look",
  "text": "periarticular muscle wasting",
  "plain": "thin muscles above the joint",
  "off": ["no wasting"],
  "also": {
   "motor": ["no wasting"]
  }
 },
 "foot-out": {
  "line": "msk-look",
  "text": "leg externally rotated",
  "plain": "leg lies turned out",
  "off": ["no deformity"]
 },
 "shin-lump": {
  "line": "msk-look",
  "text": "hard bony mass",
  "plain": "hard lump on a bone",
  "off": ["no swelling"]
 },
 "tophi": {
  "line": "msk-look",
  "text": "tophi at the ears or fingers or elbows",
  "plain": "chalky lumps at the ears or fingers or elbows"
 },
 "neck-tilt": {
  "line": "msk-look",
  "text": "torticollis",
  "plain": "head held to one side",
  "also": {
   "neck": ["moves freely"]
  }
 },
 "hot-joint": {
  "line": "msk-feel",
  "text": "hot",
  "off": ["not hot"]
 },
 "warm-joint": {
  "line": "msk-feel",
  "text": "warm but not hot",
  "off": ["not hot"]
 },
 "very-tender": {
  "line": "msk-feel",
  "text": "exquisitely tender",
  "plain": "too tender to touch",
  "off": ["not tender"]
 },
 "effusion": {
  "line": "msk-feel",
  "text": "joint effusion",
  "plain": "fluid in the joint",
  "off": ["no effusion"],
  "also": {
   "msk-look": ["no swelling"]
  }
 },
 "tense-blood": {
  "line": "msk-feel",
  "text": "tense effusion within hours",
  "plain": "tight swelling that came within hours",
  "off": ["no effusion"],
  "also": {
   "msk-look": ["no swelling"]
  }
 },
 "bone-tender": {
  "line": "msk-feel",
  "text": "point bony tenderness",
  "plain": "tender over one point of a bone",
  "off": ["not tender"]
 },
 "tendon-tender": {
  "line": "msk-feel",
  "text": "localised tendon tenderness",
  "plain": "tender at one spot over a tendon",
  "off": ["not tender"]
 },
 "squeeze": {
  "line": "msk-feel",
  "text": "MCP or MTP squeeze test positive",
  "plain": "squeezing the knuckles or toes hurts",
  "off": ["not tender"]
 },
 "muscle-hard": {
  "line": "msk-feel",
  "text": "tender indurated muscle",
  "plain": "hard sore muscle",
  "off": ["not tender"]
 },
 "heel-tender": {
  "line": "msk-feel",
  "text": "medial calcaneal tenderness",
  "plain": "tender under the inner heel",
  "off": ["not tender"]
 },
 "crepitus": {"line": "msk-feel", "text": "crepitus", "plain": "creaking"},
 "cannot-move": {
  "line": "msk",
  "text": "passive movement not tolerated",
  "plain": "cannot be moved even gently",
  "off": ["full active and passive movement", "movement painless", "moves all limbs freely"]
 },
 "passive-full": {
  "line": "msk",
  "text": "active range reduced and passive range full",
  "plain": "full when the examiner moves it but not by the patient",
  "off": ["full active and passive movement", "moves all limbs freely"]
 },
 "passive-less": {
  "line": "msk",
  "text": "active and passive range both reduced",
  "plain": "limited also when the examiner moves it",
  "off": ["full active and passive movement", "moves all limbs freely"]
 },
 "hip-in": {
  "line": "msk",
  "text": "hip internal rotation lost",
  "plain": "hip does not turn in",
  "off": ["full active and passive movement", "movement painless", "moves all limbs freely"]
 },
 "arms-lift": {
  "line": "msk",
  "text": "bilateral shoulder stiffness",
  "plain": "cannot lift both arms for stiffness",
  "off": ["full active and passive movement", "moves all limbs freely"]
 },
 "fist": {
  "line": "msk",
  "text": "cannot make a fist",
  "off": ["full active and passive movement", "moves all limbs freely"]
 },
 "still-bends": {"line": "msk", "text": "joint movement preserved", "plain": "joint still bends without much pain"},
 "moves-pain": {
  "line": "msk",
  "text": "pain at the end of range",
  "plain": "pain at the end of movement",
  "off": ["movement painless"]
 },
 "ligament": {
  "line": "joint",
  "text": "ligament laxity on stress",
  "plain": "loose on stressing the ligament",
  "off": ["ligaments stable"]
 },
 "locks": {
  "line": "joint",
  "text": "locking or giving way",
  "plain": "locks or gives way",
  "off": ["no locking"]
 },
 "painful-arc": {"line": "joint", "text": "painful arc 60 to 120°", "plain": "pain between 60 and 120° of lifting the arm"},
 "grip-pain": {"line": "joint", "text": "pain on resisted grip", "plain": "gripping brings on the pain"},
 "finkelstein": {
  "line": "joint",
  "text": "positive Finkelstein test",
  "plain": "fist round the thumb bent outward brings on the pain"
 },
 "phalen": {
  "line": "joint",
  "text": "Phalen test positive",
  "plain": "bending the wrist for a minute brings on tingling"
 },
 "kneecap": {
  "line": "joint",
  "text": "pain on patellar compression or squatting",
  "plain": "pressing the kneecap or squatting brings on the pain"
 },
 "hip-out": {
  "line": "joint",
  "text": "obligate external rotation on hip flexion",
  "plain": "hip turns outward as it bends"
 },
 "finger-tendon": {
  "line": "joint",
  "text": "resisted finger flexion or extension lost",
  "plain": "finger does not bend or straighten against a push"
 },
 "no-pulse": {
  "line": "limb",
  "text": "distal pulse absent",
  "plain": "pulse not felt beyond the injury",
  "off": ["pulses felt"]
 },
 "cold-limb": {
  "line": "limb",
  "text": "cold and pale",
  "off": ["skin warm", "capillary refill under 2 seconds"]
 },
 "numb-beyond": {
  "line": "limb",
  "text": "distal sensory loss",
  "plain": "numb beyond the injury",
  "off": ["light touch intact"],
  "also": {
   "sensory": ["light touch and pinprick normal"]
  }
 },
 "weak-beyond": {
  "line": "limb",
  "text": "distal weakness",
  "plain": "weak beyond the injury",
  "off": ["full power in the fingers and toes"]
 },
 "stretch-pain": {
  "line": "limb",
  "text": "pain on passive stretch",
  "plain": "stretching the fingers or toes gives far more pain",
  "off": ["full power in the fingers and toes"]
 },
 "tense-limb": {"line": "limb", "text": "tense compartment", "plain": "tight and hard"},
 "gibbus": {
  "line": "back",
  "text": "gibbus",
  "plain": "small sharp hump",
  "off": ["no gibbus or swelling"]
 },
 "one-vertebra": {
  "line": "back",
  "text": "vertebral percussion tenderness",
  "plain": "one vertebra very tender on tapping",
  "off": ["no spinal percussion tenderness"]
 },
 "stiff-back": {
  "line": "back",
  "text": "rigid back",
  "plain": "back held stiff",
  "off": ["full range of movement"]
 },
 "spasm": {
  "line": "back",
  "text": "paraspinal muscle spasm",
  "plain": "muscle spasm on one or both sides",
  "off": ["full range of movement"]
 },
 "bend-limited": {
  "line": "back",
  "text": "lumbar flexion limited",
  "plain": "bending forward limited",
  "off": ["full range of movement"]
 },
 "si-tender": {
  "line": "back",
  "text": "sacroiliac joint tenderness",
  "plain": "sacroiliac joints tender",
  "off": ["hips and sacroiliac joints not painful"]
 },
 "step": {
  "line": "back",
  "text": "palpable lumbar step",
  "plain": "step felt in the low spine",
  "off": ["no gibbus or swelling"]
 },
 "new-curve": {
  "line": "back",
  "text": "new kyphosis with height loss",
  "plain": "new curve and lost height",
  "off": ["no gibbus or swelling"]
 },
 "coccyx": {"line": "back", "text": "coccygeal tenderness", "plain": "tip of the tailbone tender"},
 "extension": {
  "line": "back",
  "text": "pain on extension and relief on flexion",
  "plain": "bending backward brings on the pain and forward eases it",
  "off": ["full range of movement"]
 },
 "pelvis-tender": {
  "line": "back",
  "text": "pubic symphysis tenderness",
  "plain": "pubic joint tender and leg raise hurts in front",
  "off": ["hips and sacroiliac joints not painful"]
 },
 "neck-move": {
  "line": "back",
  "text": "neck movement reproduces the arm pain",
  "plain": "neck movement brings on the arm pain"
 },
 "spine-bruise": {
  "line": "back",
  "text": "spinal bruising or swelling",
  "plain": "bruise or swelling over the spine",
  "off": ["no gibbus or swelling"],
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "ribs-spine": {"line": "back", "text": "rib and tibial tenderness", "plain": "tender ribs and shins"},
 "wall-spot": {
  "line": "chest-wall",
  "text": "reproducible point tenderness",
  "plain": "pressing one spot gives the same pain",
  "off": ["no rib or sternal tenderness"]
 },
 "rib-fracture": {
  "line": "chest-wall",
  "text": "rib tenderness with crepitus",
  "plain": "sore over a rib with grating",
  "off": ["no rib or sternal tenderness"]
 },
 "wall-bruise": {
  "line": "chest-wall",
  "text": "bruise",
  "off": ["no bruise"],
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "crackling": {
  "line": "chest-wall",
  "text": "subcutaneous crepitus",
  "plain": "crackling under the skin",
  "off": ["no subcutaneous crepitus"]
 },
 "calf-both": {
  "line": "calves",
  "text": "marked bilateral calf tenderness",
  "plain": "both calves very tender",
  "off": ["no calf tenderness"],
  "also": {
   "jvp-legs": ["calves soft and not tender"]
  }
 },
 "muscles-tense": {
  "line": "calves",
  "text": "muscles swollen and tense",
  "off": ["muscles not swollen"],
  "also": {
   "jvp-legs": ["calves soft and not tender"]
  }
 },
 "eschar": {
  "line": "skin",
  "text": "eschar (black scab)",
  "plain": "black scab like a cigarette burn",
  "off": ["no eschar in the axillae or groins or at the waist"],
  "also": {
   "rash": ["no eschar"]
  }
 },
 "petechiae": {
  "line": "skin",
  "text": "petechiae (non-blanching)",
  "plain": "small red spots that do not fade",
  "off": ["no petechiae or ecchymoses"],
  "also": {
   "rash": ["rash blanches on pressure"]
  }
 },
 "bruises": {
  "line": "skin",
  "text": "ecchymoses",
  "plain": "bruises",
  "off": ["no petechiae or ecchymoses"]
 },
 "rose-spots": {
  "line": "skin",
  "text": "rose spots on the trunk",
  "plain": "a few pink spots on the trunk",
  "off": ["no rash"]
 },
 "dengue-rash": {
  "line": "skin",
  "text": "erythema with islands of sparing",
  "plain": "red skin with pale islands",
  "off": ["no rash"]
 },
 "maculopap": {
  "line": "skin",
  "text": "maculopapular rash",
  "plain": "flat and raised red rash",
  "off": ["no rash"]
 },
 "scratch": {
  "line": "skin",
  "text": "excoriations",
  "plain": "scratch marks",
  "off": ["no excoriations"]
 },
 "spider": {"line": "skin", "text": "spider naevi"},
 "hives": {
  "line": "skin",
  "text": "urticaria",
  "plain": "hives",
  "off": ["no rash"]
 },
 "purpura": {
  "line": "skin",
  "text": "palpable purpura on the legs and buttocks",
  "plain": "raised purple spots on the legs and buttocks",
  "off": ["no rash", "no petechiae or ecchymoses"],
  "also": {
   "rash": ["rash blanches on pressure"]
  }
 },
 "dark-folds": {"line": "skin", "text": "hyperpigmented creases or folds", "plain": "dark creases or folds"},
 "striae": {"line": "skin", "text": "purple striae", "plain": "purple stretch marks"},
 "bite-mark": {"line": "skin", "text": "bite mark"},
 "tick": {"line": "skin", "text": "tick attached"},
 "boils": {
  "line": "skin",
  "text": "furuncle or pustules",
  "plain": "boil or pus spots",
  "also": {
   "rash": ["no pus"]
  }
 },
 "wound": {
  "line": "skin",
  "text": "portal of entry (wound or ulcer)",
  "plain": "wound or sore that could let infection in"
 },
 "dry-cold": {"line": "skin", "text": "dry cold skin"},
 "nodules-shin": {
  "line": "skin",
  "text": "erythema nodosum on the shins",
  "plain": "tender red lumps on the shins",
  "off": ["no rash"]
 },
 "pink-rings": {
  "line": "skin",
  "text": "erythema marginatum",
  "plain": "pink rings on the trunk",
  "off": ["no rash"]
 },
 "nodules-elbow": {"line": "skin", "text": "subcutaneous nodules at the elbows", "plain": "firm lumps at the elbows"},
 "butterfly": {
  "line": "skin",
  "text": "malar rash",
  "plain": "rash over both cheeks and the nose",
  "off": ["no rash"]
 },
 "acne": {"line": "skin", "text": "acne or hirsutism", "plain": "acne or hair on the chin and chest"},
 "hair-loss": {"line": "skin", "text": "patchy alopecia", "plain": "patchy hair loss"},
 "drip-site": {"line": "skin", "text": "phlebitis at the cannula or injection site", "plain": "red drip or injection site"},
 "burn-cig": {
  "line": "skin",
  "text": "burns or bruises of differing ages",
  "plain": "burns or bruises of different ages",
  "off": ["no petechiae or ecchymoses"]
 },
 "bcg": {"line": "skin", "text": "red BCG scar"},
 "hot-skin": {
  "line": "skin-feel",
  "text": "hot",
  "off": ["normal temperature"]
 },
 "tender-skin": {
  "line": "skin-feel",
  "text": "tender",
  "off": ["not tender"]
 },
 "crepitus-skin": {
  "line": "skin-feel",
  "text": "subcutaneous crepitus",
  "plain": "crackling under the skin",
  "off": ["no subcutaneous swelling"]
 },
 "numb-skin": {
  "line": "skin-feel",
  "text": "pain or numbness beyond the erythema",
  "plain": "numb or painful beyond the red edge",
  "off": ["not tender"]
 },
 "cold-skin": {
  "line": "skin-feel",
  "text": "cold",
  "off": ["normal temperature"]
 },
 "abscess": {
  "line": "skin-feel",
  "text": "fluctuant",
  "plain": "soft in the middle",
  "off": ["no subcutaneous swelling"]
 },
 "nodes-line": {"line": "skin-feel", "text": "lymphangitic streak", "plain": "red streak toward the groin or armpit"},
 "no-fade": {
  "line": "rash",
  "text": "non-blanching petechiae or purpura",
  "plain": "spots do not fade on pressing",
  "off": ["rash blanches on pressure"],
  "also": {
   "skin": ["no petechiae or ecchymoses", "no rash"]
  }
 },
 "raised-purple": {
  "line": "rash",
  "text": "palpable purpura",
  "plain": "raised purple spots",
  "off": ["rash blanches on pressure"],
  "also": {
   "skin": ["no petechiae or ecchymoses", "no rash"]
  }
 },
 "burrow": {
  "line": "rash",
  "text": "papules with burrows",
  "plain": "small bumps with burrows",
  "also": {
   "skin": ["no rash"]
  }
 },
 "wheals": {
  "line": "rash",
  "text": "wheals with central pallor",
  "plain": "raised itchy wheals with pale middles",
  "also": {
   "skin": ["no rash"]
  }
 },
 "ring": {
  "line": "rash",
  "text": "annular plaque with a scaly raised edge",
  "plain": "ring with a scaly raised edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "silver": {
  "line": "rash",
  "text": "erythematous plaques with silvery scale",
  "plain": "thick red patches with silver scale",
  "also": {
   "skin": ["no rash"]
  }
 },
 "greasy": {
  "line": "rash",
  "text": "greasy yellow scale",
  "also": {
   "skin": ["no rash"]
  }
 },
 "weepy": {
  "line": "rash",
  "text": "weeping crusted erythema",
  "plain": "red and wet with crusts",
  "also": {
   "skin": ["no rash"]
  }
 },
 "thick-dry": {
  "line": "rash",
  "text": "lichenified excoriated skin",
  "plain": "dry thick skin with scratch marks",
  "also": {
   "skin": ["no excoriations", "no rash"]
  }
 },
 "golden": {
  "line": "rash",
  "text": "honey-coloured crusts",
  "off": ["no pus"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "vesicles-group": {
  "line": "rash",
  "text": "grouped vesicles",
  "plain": "small blisters in a group",
  "off": ["no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "vesicles-band": {
  "line": "rash",
  "text": "unilateral dermatomal vesicles",
  "plain": "blisters in a band on one side",
  "off": ["no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "crops": {
  "line": "rash",
  "text": "papules and vesicles and crusts together",
  "plain": "spots and blisters and crusts together",
  "off": ["no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "tense-blisters": {
  "line": "rash",
  "text": "tense bullae",
  "plain": "large tight blisters",
  "off": ["no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "loose-blisters": {
  "line": "rash",
  "text": "flaccid bullae with erosions",
  "plain": "loose blisters and raw skin",
  "off": ["skin not painful", "no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "dusky": {
  "line": "rash",
  "text": "dusky painful skin",
  "off": ["skin not painful"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "peels": {
  "line": "rash",
  "text": "Nikolsky sign positive",
  "plain": "skin peels on rubbing",
  "off": ["skin not painful", "no blisters or desquamation"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "eschar-swelling": {
  "line": "rash",
  "text": "painless eschar with marked oedema",
  "plain": "painless black centre with much swelling",
  "off": ["no eschar"],
  "also": {
   "skin": ["no eschar in the axillae or groins or at the waist", "no rash"]
  }
 },
 "black-scab": {
  "line": "rash",
  "text": "eschar (black scab)",
  "plain": "black scab like a cigarette burn",
  "off": ["no eschar"],
  "also": {
   "skin": ["no eschar in the axillae or groins or at the waist", "no rash"]
  }
 },
 "morbilli": {
  "line": "rash",
  "text": "confluent erythematous macules",
  "plain": "flat red spots that run together",
  "also": {
   "skin": ["no rash"]
  }
 },
 "herald": {
  "line": "rash",
  "text": "herald patch",
  "plain": "one larger oval patch with a scaly edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "fine-scale": {
  "line": "rash",
  "text": "hypopigmented or brown patches with fine scale",
  "plain": "pale or brown patches with fine scale on stretching",
  "also": {
   "skin": ["no rash"]
  }
 },
 "milk-white": {
  "line": "rash",
  "text": "depigmented patch with a sharp edge",
  "plain": "milk-white patch with a sharp edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "brown-cheek": {
  "line": "rash",
  "text": "uniform hyperpigmented patches",
  "plain": "even brown patches",
  "also": {
   "skin": ["no rash"]
  }
 },
 "pale-numb": {
  "line": "rash",
  "text": "hypopigmented or coppery hairless patch",
  "plain": "pale or coppery dry patch without hair",
  "also": {
   "skin": ["no rash"]
  }
 },
 "coppery": {
  "line": "rash",
  "text": "coppery macules",
  "plain": "coppery spots",
  "also": {
   "skin": ["no rash"]
  }
 },
 "umbil-ulcer": {
  "line": "rash",
  "text": "painless ulcer with a raised edge",
  "plain": "painless sore with a raised edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "rolled": {
  "line": "rash",
  "text": "pearly or indurated edge",
  "plain": "pearly or hard edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "comedones": {
  "line": "rash",
  "text": "comedones and pustules",
  "plain": "blackheads and pus spots",
  "also": {
   "skin": ["no rash"]
  }
 },
 "flush": {
  "line": "rash",
  "text": "malar erythema and papules without comedones",
  "plain": "red cheeks and small bumps without blackheads",
  "also": {
   "skin": ["no rash"]
  }
 },
 "tiny-bumps": {
  "line": "rash",
  "text": "tiny clear or red papules",
  "plain": "tiny clear or red bumps",
  "also": {
   "skin": ["no rash"]
  }
 },
 "punctum": {
  "line": "rash",
  "text": "central punctum or linear lesions",
  "plain": "central point or marks in a line",
  "also": {
   "skin": ["no rash"]
  }
 },
 "drug-patch": {
  "line": "rash",
  "text": "recurrent fixed round dusky patch",
  "plain": "one round dark patch that comes back at the same place",
  "also": {
   "skin": ["no rash"]
  }
 },
 "pus-spots": {
  "line": "rash",
  "text": "pustules",
  "plain": "pus spots",
  "off": ["no pus"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "fluctuant": {
  "line": "rash",
  "text": "fluctuant abscess",
  "plain": "soft swelling full of pus",
  "off": ["no pus"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "spread-red": {
  "line": "rash",
  "text": "spreading erythema with a raised warm edge",
  "plain": "spreading redness with a raised hot edge",
  "off": ["skin not painful"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "flesh-pain": {
  "line": "rash",
  "text": "pain far beyond the erythema",
  "plain": "pain far beyond the red edge",
  "off": ["skin not painful"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "all-red": {
  "line": "rash",
  "text": "erythema and scaling of over 90% of the skin",
  "plain": "over nine tenths of the skin red and scaling",
  "also": {
   "skin": ["no rash"]
  }
 },
 "lines-scratch": {
  "line": "rash",
  "text": "excoriations only",
  "plain": "only scratch marks",
  "also": {
   "skin": ["no rash"]
  }
 },
 "shape": {
  "line": "rash",
  "text": "shape of the contactant",
  "plain": "shape of what touched the skin",
  "also": {
   "skin": ["no rash"]
  }
 },
 "sandpaper": {
  "line": "rash",
  "text": "sandpaper texture",
  "plain": "rough like sandpaper",
  "also": {
   "skin": ["no rash"]
  }
 },
 "white-in-mouth": {
  "line": "rash",
  "text": "rash after Koplik spots",
  "plain": "rash follows white grains inside the cheeks",
  "also": {
   "skin": ["no rash"]
  }
 },
 "tears-target": {
  "line": "rash",
  "text": "target lesions",
  "plain": "target-like rings",
  "also": {
   "skin": ["no rash"]
  }
 },
 "napkin": {
  "line": "rash",
  "text": "erythema with satellite lesions",
  "plain": "red with small spots at the edge",
  "also": {
   "skin": ["no rash"]
  }
 },
 "bruise-ages": {
  "line": "rash",
  "text": "bruises of differing ages",
  "plain": "bruises of different ages",
  "also": {
   "skin": ["no rash"]
  }
 },
 "webs": {
  "line": "rash-where",
  "text": "finger webs and wrists and waist and genitals",
  "also": {
   "skin": ["no rash"]
  }
 },
 "flexures": {
  "line": "rash-where",
  "text": "elbow and knee flexures",
  "plain": "elbow and knee folds",
  "also": {
   "skin": ["no rash"]
  }
 },
 "extensor": {
  "line": "rash-where",
  "text": "extensor surfaces and lower back",
  "plain": "elbows and knees and lower back",
  "also": {
   "skin": ["no rash"]
  }
 },
 "face-down": {
  "line": "rash-where",
  "text": "cephalocaudal from the ears and face",
  "plain": "from behind the ears and the face downward",
  "also": {
   "skin": ["no rash"]
  }
 },
 "trunk-out": {
  "line": "rash-where",
  "text": "trunk first then the limbs (centrifugal)",
  "plain": "trunk first and then the limbs",
  "also": {
   "skin": ["no rash"]
  }
 },
 "palms": {
  "line": "rash-where",
  "text": "palms and soles",
  "also": {
   "skin": ["no rash"]
  }
 },
 "light": {
  "line": "rash-where",
  "text": "photodistributed (face and neck and hands)",
  "plain": "face and neck and hands and stops at the collar and cuffs",
  "also": {
   "skin": ["no rash"]
  }
 },
 "covered": {
  "line": "rash-where",
  "text": "neck and back and covered flexures",
  "plain": "neck and back and folds under clothes",
  "also": {
   "skin": ["no rash"]
  }
 },
 "seb": {
  "line": "rash-where",
  "text": "eyebrows and nasolabial folds and behind the ears",
  "plain": "eyebrows and beside the nose and behind the ears",
  "also": {
   "skin": ["no rash"]
  }
 },
 "groin-toes": {
  "line": "rash-where",
  "text": "groin or toe webs",
  "plain": "groin or between the toes",
  "also": {
   "skin": ["no rash"]
  }
 },
 "ribs": {
  "line": "rash-where",
  "text": "Christmas-tree pattern on the trunk",
  "plain": "along the ribs like a fir tree",
  "also": {
   "skin": ["no rash"]
  }
 },
 "legs-buttocks": {
  "line": "rash-where",
  "text": "legs and buttocks",
  "also": {
   "skin": ["no rash"]
  }
 },
 "one-side-band": {
  "line": "rash-where",
  "text": "unilateral dermatomal",
  "plain": "one side in a band",
  "also": {
   "skin": ["no rash"]
  }
 },
 "cheeks": {
  "line": "rash-where",
  "text": "both cheeks",
  "also": {
   "skin": ["no rash"]
  }
 },
 "belly-marks": {
  "line": "rash-where",
  "text": "in the abdominal striae",
  "plain": "in the stretch marks of the belly",
  "also": {
   "skin": ["no rash"]
  }
 },
 "one-limb": {
  "line": "rash-where",
  "text": "one limb",
  "also": {
   "skin": ["no rash"]
  }
 },
 "over-10": {
  "line": "rash-where",
  "text": "over 10% of the body surface",
  "plain": "over a tenth of the skin",
  "also": {
   "skin": ["no rash"]
  }
 },
 "nappy": {
  "line": "rash-where",
  "text": "napkin area",
  "plain": "nappy area",
  "also": {
   "skin": ["no rash"]
  }
 },
 "nappy-folds": {
  "line": "rash-where",
  "text": "napkin area with the flexures",
  "plain": "nappy area with the folds",
  "also": {
   "skin": ["no rash"]
  }
 },
 "mouth-hands-feet": {
  "line": "rash-where",
  "text": "mouth and hands and feet",
  "also": {
   "skin": ["no rash"]
  }
 },
 "beard": {
  "line": "rash-where",
  "text": "scalp or beard",
  "also": {
   "skin": ["no rash"]
  }
 },
 "burrows": {
  "line": "scabies-places",
  "text": "burrows in the finger webs or wrists",
  "off": ["no burrows in the finger webs or wrists"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "waist-bumps": {
  "line": "scabies-places",
  "text": "papules at the waist or buttocks",
  "plain": "bumps at the waist or buttocks",
  "off": ["none at the waist or buttocks"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "genital-bumps": {
  "line": "scabies-places",
  "text": "papules on the genitals or nipples",
  "plain": "bumps on the genitals or nipples",
  "off": ["none on the genitals or nipples"],
  "also": {
   "skin": ["no rash"]
  }
 },
 "infant-soles": {
  "line": "scabies-places",
  "text": "papules on the palms and soles",
  "plain": "bumps on the palms and soles",
  "also": {
   "skin": ["no rash"]
  }
 },
 "tq-pos": {
  "line": "tourniquet",
  "text": "positive",
  "off": ["negative"]
 },
 "two-marks": {
  "line": "bite-limb",
  "text": "two puncture marks",
  "plain": "two marks",
  "off": ["marks seen and drawn"]
 },
 "no-marks": {
  "line": "bite-limb",
  "text": "no bite mark found",
  "plain": "no mark found",
  "off": ["marks seen and drawn"]
 },
 "swell-local": {
  "line": "bite-limb",
  "text": "local swelling only",
  "plain": "swelling round the bite only",
  "off": ["no swelling"]
 },
 "swell-spread": {
  "line": "bite-limb",
  "text": "swelling progressing up the limb",
  "plain": "swelling that spreads up the limb",
  "off": ["no swelling"]
 },
 "bite-black": {
  "line": "bite-limb",
  "text": "blisters or necrosis",
  "plain": "blisters or black skin",
  "off": ["no blisters or necrosis"]
 },
 "band": {
  "line": "bite-limb",
  "text": "tourniquet still on",
  "plain": "tight band still on",
  "off": ["no tourniquet"]
 },
 "tense": {
  "line": "bite-limb",
  "text": "limb tense and hard",
  "plain": "limb tight and hard",
  "off": ["limb soft"]
 },
 "no-pulse-bite": {
  "line": "bite-limb",
  "text": "distal pulse absent",
  "plain": "no pulse beyond the bite",
  "off": ["pulses felt"],
  "also": {
   "limb": ["pulses felt"]
  }
 },
 "node-bite": {
  "line": "bite-limb",
  "text": "tender regional lymph nodes",
  "plain": "tender nodes above the bite",
  "also": {
   "nodes": ["no axillary or inguinal lymphadenopathy"]
  }
 },
 "bruise-bite": {
  "line": "bite-limb",
  "text": "ecchymosis round the bite",
  "plain": "bruising round the bite",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "row-marks": {
  "line": "bite-limb",
  "text": "linear or multiple marks",
  "plain": "a line of marks or many",
  "off": ["marks seen and drawn"]
 },
 "scratch-only": {
  "line": "bite-wound",
  "text": "abrasion or scratch without bleeding",
  "plain": "graze or scratch without blood",
  "off": ["small clean wound not over a joint"]
 },
 "blood-bite": {
  "line": "bite-wound",
  "text": "blood drawn",
  "off": ["small clean wound not over a joint"]
 },
 "deep": {
  "line": "bite-wound",
  "text": "deep puncture or laceration",
  "plain": "deep puncture or torn flesh",
  "off": ["small clean wound not over a joint"]
 },
 "knuckle": {
  "line": "bite-wound",
  "text": "laceration over a knuckle",
  "plain": "cut over a knuckle",
  "off": ["small clean wound not over a joint"]
 },
 "head-bite": {
  "line": "bite-wound",
  "text": "bite on the head or face or neck or hands or genitals (high risk)",
  "plain": "bite on the head or face or neck or hands or genitals",
  "off": ["small clean wound not over a joint"]
 },
 "pus-bite": {
  "line": "bite-wound",
  "text": "purulent discharge",
  "plain": "pus",
  "off": ["no pus"]
 },
 "red-bite": {
  "line": "bite-wound",
  "text": "spreading erythema",
  "plain": "spreading redness",
  "off": ["no spreading erythema"]
 },
 "tendon-bite": {
  "line": "bite-wound",
  "text": "tendon function impaired",
  "plain": "finger or toe does not move fully against a push",
  "off": ["tendon function intact in every finger and toe"]
 },
 "nerve-bite": {
  "line": "bite-wound",
  "text": "distal neurovascular deficit",
  "plain": "numb or no pulse beyond the wound",
  "off": ["distal sensation and pulses normal"]
 },
 "tooth": {
  "line": "bite-wound",
  "text": "retained tooth or dirt",
  "plain": "tooth or dirt left inside",
  "off": ["small clean wound not over a joint"]
 },
 "whole-skin": {
  "line": "bite-wound",
  "text": "lick on intact skin only",
  "plain": "licked on whole skin only",
  "off": ["small clean wound not over a joint"]
 },
 "crush": {
  "line": "bite-wound",
  "text": "crushed or devitalised tissue",
  "plain": "crushed or dead flesh",
  "off": ["small clean wound not over a joint"]
 },
 "vesicle-bite": {"line": "bite-wound", "text": "blisters at the bite"},
 "wound-clean": {"line": "wound", "text": "clean incised wound", "plain": "clean cut with straight edges"},
 "wound-dirty": {
  "line": "wound",
  "text": "contaminated or devitalised tissue",
  "plain": "dirt or dead tissue in it",
  "off": ["clean edges"]
 },
 "wound-hole": {"line": "wound", "text": "puncture wound", "plain": "small deep hole"},
 "wound-object": {
  "line": "wound",
  "text": "retained foreign body",
  "plain": "foreign body seen or felt",
  "off": ["no exposed tendon or bone or foreign body"]
 },
 "wound-graze": {
  "line": "wound",
  "text": "abrasion with embedded grit",
  "plain": "skin scraped off with grit in it",
  "off": ["clean edges"]
 },
 "wound-bleeds": {
  "line": "wound",
  "text": "active or arterial bleeding",
  "plain": "still bleeding or spurting",
  "off": ["haemostasis secured"]
 },
 "wound-tendon": {
  "line": "wound",
  "text": "weak or incomplete movement against resistance distal to the wound",
  "plain": "a joint does not move fully against a push",
  "off": ["full power distal to the wound"]
 },
 "wound-numb": {
  "line": "wound",
  "text": "sensory loss distal to the wound",
  "plain": "numb beyond it",
  "off": ["distal sensation and pulses normal"]
 },
 "wound-bone": {
  "line": "wound",
  "text": "bone exposed",
  "plain": "bone seen in it",
  "off": ["no exposed tendon or bone or foreign body"]
 },
 "wound-pus": {
  "line": "wound",
  "text": "purulent or foul-smelling discharge",
  "plain": "pus or a bad smell",
  "off": ["no purulent discharge or spreading erythema"]
 },
 "wound-red": {
  "line": "wound",
  "text": "spreading erythema",
  "plain": "redness that spreads from it",
  "off": ["no purulent discharge or spreading erythema"]
 },
 "wound-black": {
  "line": "wound",
  "text": "skin necrosis or crepitus",
  "plain": "black or crackling skin",
  "off": ["no purulent discharge or spreading erythema"]
 },
 "wound-healing": {"line": "wound", "text": "wound edges apposed and dry", "plain": "edges joined and dry"},
 "nail-blood": {"line": "wound", "text": "subungual haematoma", "plain": "blood under the nail"},
 "nail-torn": {
  "line": "wound",
  "text": "nail avulsion or crushed fingertip",
  "plain": "nail torn off or fingertip crushed",
  "off": ["clean edges"]
 },
 "finger-droop": {
  "line": "wound",
  "text": "mallet deformity",
  "plain": "tip of the finger droops",
  "off": ["full power distal to the wound"]
 },
 "part-lost": {
  "line": "wound",
  "text": "partial amputation of a digit",
  "plain": "part of a finger or toe missing",
  "off": ["clean edges"]
 },
 "bruise-big": {
  "line": "wound",
  "text": "contusion or haematoma with intact skin",
  "plain": "bruise or haematoma without a wound",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "marks-hand": {
  "line": "wound",
  "text": "fingertip bruises or bruises of different ages",
  "plain": "finger marks or bruises of different ages",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "marks-neck": {
  "line": "wound",
  "text": "ligature or finger marks on the neck",
  "plain": "marks round the neck",
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "burn-shallow": {
  "line": "burn",
  "text": "superficial partial-thickness burn (blisters with a moist pink painful base)",
  "plain": "blisters that are pink and wet and painful"
 },
 "burn-deep": {
  "line": "burn",
  "text": "full-thickness burn (white or brown and dry and insensate)",
  "plain": "white or brown and dry and numb",
  "off": ["moist pink and painful (partial thickness)"]
 },
 "burn-place": {
  "line": "burn",
  "text": "burn of the face or hands or feet or genitals or a major joint",
  "plain": "on the face or hands or feet or genitals or a joint",
  "off": ["face and hands and feet and genitals and major joints spared"]
 },
 "burn-round": {
  "line": "burn",
  "text": "circumferential burn",
  "plain": "all round a limb or the chest",
  "off": ["not circumferential"]
 },
 "burn-15": {
  "line": "burn",
  "text": "burn over 15% TBSA",
  "plain": "over 15% of the body",
  "off": ["TBSA estimated without simple erythema"]
 },
 "burn-soot": {
  "line": "burn",
  "text": "soot in the airway or hoarseness",
  "plain": "soot in the nose or mouth or a hoarse voice"
 },
 "burn-chemical": {"line": "burn", "text": "residual chemical on the skin", "plain": "powder or fluid still on the skin"},
 "burn-entry": {"line": "burn", "text": "electrical entry and exit wounds", "plain": "entry and exit marks"},
 "burn-frost": {
  "line": "burn",
  "text": "frostbite (white and hard and insensate)",
  "plain": "white and hard and numb after cold"
 },
 "virchow": {
  "line": "nodes",
  "text": "hard left supraclavicular node",
  "plain": "hard node above the left collarbone",
  "off": ["no cervical lymphadenopathy"],
  "also": {
   "neck": ["no swelling"]
  }
 },
 "matted": {
  "line": "nodes",
  "text": "matted cervical nodes",
  "plain": "matted nodes in the neck",
  "off": ["no cervical lymphadenopathy"],
  "also": {
   "neck": ["no swelling"]
  }
 },
 "front-tender": {
  "line": "nodes",
  "text": "tender anterior cervical nodes",
  "plain": "tender nodes at the front of the neck",
  "off": ["no cervical lymphadenopathy"],
  "also": {
   "neck": ["no swelling", "not tender"]
  }
 },
 "back-neck": {
  "line": "nodes",
  "text": "posterior cervical nodes",
  "plain": "nodes at the back of the neck",
  "off": ["no cervical lymphadenopathy"],
  "also": {
   "neck": ["no swelling"]
  }
 },
 "behind-ears": {
  "line": "nodes",
  "text": "postauricular nodes",
  "plain": "nodes behind the ears",
  "off": ["no cervical lymphadenopathy"]
 },
 "all-nodes": {
  "line": "nodes",
  "text": "generalised lymphadenopathy",
  "plain": "nodes in the neck and armpits and groins",
  "off": ["no cervical lymphadenopathy", "no axillary or inguinal lymphadenopathy"],
  "also": {
   "neck": ["no swelling"],
   "breasts": ["axillary nodes not palpable"],
   "vulva": ["no inguinal lymphadenopathy"]
  }
 },
 "axilla-hard": {
  "line": "nodes",
  "text": "hard axillary node",
  "plain": "hard node in the armpit",
  "off": ["no axillary or inguinal lymphadenopathy"],
  "also": {
   "breasts": ["axillary nodes not palpable"]
  }
 },
 "groin-tender": {
  "line": "nodes",
  "text": "tender inguinal nodes",
  "plain": "tender nodes in the groin",
  "off": ["no axillary or inguinal lymphadenopathy"],
  "also": {
   "vulva": ["no inguinal lymphadenopathy"]
  }
 },
 "near-eschar": {
  "line": "nodes",
  "text": "tender nodes near an eschar",
  "plain": "tender nodes near a black scab",
  "off": ["no axillary or inguinal lymphadenopathy"],
  "also": {
   "skin": ["no eschar in the axillae or groins or at the waist"]
  }
 },
 "hard-neck": {
  "line": "nodes",
  "text": "hard cervical node",
  "plain": "hard node in the neck",
  "off": ["no cervical lymphadenopathy"],
  "also": {
   "neck": ["no swelling"]
  }
 },
 "big-hot": {"line": "nodes", "text": "large inflamed tender node", "plain": "large hot tender node"},
 "small-shotty": {
  "line": "nodes",
  "text": "small firm nodes under 1 cm",
  "off": ["no cervical lymphadenopathy"]
 },
 "goitre": {
  "line": "neck",
  "text": "goitre",
  "plain": "enlarged thyroid",
  "off": ["thyroid not enlarged"]
 },
 "bull": {
  "line": "neck",
  "text": "bull neck",
  "plain": "swollen bull neck",
  "off": ["no swelling"]
 },
 "neck-crackle": {
  "line": "neck",
  "text": "subcutaneous crepitus",
  "plain": "crackling under the skin",
  "off": ["no swelling"]
 },
 "neck-stiff-pain": {
  "line": "neck",
  "text": "upper cervical joint tenderness",
  "plain": "tender upper neck joints",
  "off": ["not tender"],
  "also": {
   "head-scalp": ["no upper cervical tenderness"]
  }
 },
 "neck-lump": {
  "line": "neck",
  "text": "neck mass",
  "plain": "lump in the neck",
  "off": ["no swelling"]
 },
 "airway-lump": {
  "line": "neck",
  "text": "neck swelling compressing the trachea",
  "plain": "swelling that presses on the windpipe",
  "off": ["no swelling"]
 },
 "wax": {
  "line": "ears",
  "text": "impacted cerumen",
  "plain": "wax filling the canal",
  "off": ["both ear canals clear"]
 },
 "pus-ear": {
  "line": "ears",
  "text": "perforated drum with otorrhoea",
  "plain": "pus from a hole in the drum",
  "off": ["both ear canals clear", "both tympanic membranes intact and not red"]
 },
 "drum-red": {
  "line": "ears",
  "text": "red bulging tympanic membrane",
  "plain": "red bulging drum",
  "off": ["both tympanic membranes intact and not red"]
 },
 "attic": {
  "line": "ears",
  "text": "attic cholesteatoma",
  "plain": "pearly lump high in the drum",
  "off": ["both tympanic membranes intact and not red"]
 },
 "mastoid": {
  "line": "ears",
  "text": "tender mastoid swelling",
  "plain": "tender swelling behind the ear",
  "off": ["no mastoid swelling"]
 },
 "hear-less": {
  "line": "ears",
  "text": "unilateral hearing loss",
  "plain": "hears less on one side",
  "off": ["hears a whisper on each side", "hears normally", "startles or turns to sound"]
 },
 "canal-sore": {
  "line": "ears",
  "text": "swollen canal with tragal tenderness",
  "plain": "swollen canal that hurts on moving the ear",
  "off": ["both ear canals clear"]
 },
 "ear-blisters": {
  "line": "ears",
  "text": "vesicles on the ear",
  "plain": "blisters on the ear",
  "off": ["both ear canals clear"]
 },
 "ear-normal": {"line": "ears", "text": "tympanic membranes and hearing normal", "plain": "drums and hearing normal"},
 "battle": {
  "line": "ears",
  "text": "mastoid bruising or haemotympanum",
  "plain": "bruise behind the ear or blood in the canal",
  "off": ["both ear canals clear", "no mastoid swelling"],
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "fungus": {
  "line": "ears",
  "text": "white or grey fluff with black dots in the canal",
  "off": ["both ear canals clear"]
 },
 "canal-boil": {
  "line": "ears",
  "text": "one red tender lump at the opening of the canal",
  "off": ["both ear canals clear"]
 },
 "canal-granulation": {
  "line": "ears",
  "text": "red granulation on the floor of the canal",
  "off": ["both ear canals clear"]
 },
 "ear-object": {
  "line": "ears",
  "text": "object seen in the canal",
  "off": ["both ear canals clear"]
 },
 "ear-live": {
  "line": "ears",
  "text": "insect or leech seen in the canal",
  "off": ["both ear canals clear"]
 },
 "drum-torn": {
  "line": "ears",
  "text": "ragged hole in the drum with blood",
  "off": ["both ear canals clear", "both tympanic membranes intact and not red"]
 },
 "drum-dull": {
  "line": "ears",
  "text": "dull drum with fluid or bubbles behind it",
  "off": ["both tympanic membranes intact and not red"]
 },
 "drum-in": {
  "line": "ears",
  "text": "drum drawn in",
  "off": ["both tympanic membranes intact and not red"]
 },
 "hole-dry": {
  "line": "ears",
  "text": "dry hole in the drum",
  "off": ["both tympanic membranes intact and not red"]
 },
 "ear-forward": {
  "line": "ears",
  "text": "ear pushed forward and down",
  "off": ["no mastoid swelling", "pinna not red or swollen"]
 },
 "pinna-red": {
  "line": "ears",
  "text": "red hot pinna with the lobe spared",
  "off": ["pinna not red or swollen"]
 },
 "pinna-soft": {
  "line": "ears",
  "text": "soft bluish swelling of the pinna",
  "off": ["pinna not red or swollen"]
 },
 "hear-both": {
  "line": "ears",
  "text": "whisper not heard on either side",
  "off": ["hears a whisper on each side", "hears normally", "startles or turns to sound"]
 },
 "fork-conductive": {
  "line": "hearing",
  "text": "Weber to the bad ear and bone louder than air there: conductive",
  "off": ["weber central", "rinne: air louder than bone on both sides"]
 },
 "fork-nerve": {
  "line": "hearing",
  "text": "Weber to the good ear and air louder than bone: sensorineural",
  "off": ["weber central"]
 },
 "clear-nose": {
  "line": "nose-sinuses",
  "text": "clear rhinorrhoea",
  "plain": "clear runny nose",
  "off": ["no discharge or polyps"]
 },
 "thick-nose": {
  "line": "nose-sinuses",
  "text": "mucopurulent nasal discharge",
  "plain": "thick yellow discharge on one or both sides",
  "off": ["no discharge or polyps"]
 },
 "turbinates": {
  "line": "nose-sinuses",
  "text": "pale swollen turbinates",
  "plain": "pale swollen lining",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "sinus-tender": {
  "line": "nose-sinuses",
  "text": "sinus tenderness",
  "plain": "cheek or forehead tender",
  "off": ["no sinus tenderness"]
 },
 "postnasal": {"line": "nose-sinuses", "text": "postnasal mucus", "plain": "mucus at the back of the throat"},
 "one-nostril": {
  "line": "nose-sinuses",
  "text": "unilateral foul nasal discharge",
  "plain": "foul discharge from one nostril",
  "off": ["no discharge or polyps"]
 },
 "nose-bleed": {
  "line": "nose-sinuses",
  "text": "epistaxis",
  "plain": "nose bleeding",
  "off": ["no discharge or polyps"],
  "also": {
   "bleeding-points": ["no bleeding from the gums or nose"]
  }
 },
 "little": {
  "line": "nose-sinuses",
  "text": "crusts or a visible vessel at the front of the septum",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "pharynx-blood": {
  "line": "nose-sinuses",
  "text": "blood running down the pharynx",
  "off": ["no discharge or polyps"]
 },
 "nose-polyp": {
  "line": "nose-sinuses",
  "text": "pale smooth polyps on both sides",
  "off": ["no discharge or polyps"]
 },
 "nose-mass": {
  "line": "nose-sinuses",
  "text": "mass that bleeds in one nostril",
  "off": ["no discharge or polyps"]
 },
 "red-mass": {
  "line": "nose-sinuses",
  "text": "red granular mass with pale dots in one nostril",
  "off": ["no discharge or polyps"]
 },
 "septum-bent": {
  "line": "nose-sinuses",
  "text": "septum deviated to one side",
  "off": ["septum midline with no haematoma", "septum not swollen"]
 },
 "septum-boggy": {
  "line": "nose-sinuses",
  "text": "soft dark red swelling of the septum",
  "off": ["septum midline with no haematoma", "septum not swollen"]
 },
 "one-blocked": {
  "line": "nose-sinuses",
  "text": "no airflow through one nostril",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "both-blocked": {
  "line": "nose-sinuses",
  "text": "no airflow through either nostril",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "nose-object": {
  "line": "nose-sinuses",
  "text": "object seen in one nostril",
  "off": ["no discharge or polyps"]
 },
 "nose-leech": {
  "line": "nose-sinuses",
  "text": "leech seen in one nostril",
  "off": ["no discharge or polyps"]
 },
 "nostril-crust": {
  "line": "nose-sinuses",
  "text": "crusts and redness inside the nostril",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "nose-furuncle": {
  "line": "nose-sinuses",
  "text": "tender red lump at the nostril or tip of the nose",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "bridge-bent": {"line": "nose-sinuses", "text": "nasal bridge deformed or tender with crepitus"},
 "clear-drip": {
  "line": "nose-sinuses",
  "text": "clear fluid from one nostril on leaning forward",
  "off": ["no discharge or polyps"]
 },
 "black-crust": {
  "line": "nose-sinuses",
  "text": "black crust in the nose or on the palate",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "red-lining": {
  "line": "nose-sinuses",
  "text": "red swollen lining",
  "off": ["mucosa normal", "both nostrils open"]
 },
 "nose-saddle": {"line": "nose-sinuses", "text": "sunken nasal bridge"},
 "cheek-swollen": {
  "line": "nose-sinuses",
  "text": "swollen cheek on one side",
  "off": ["no sinus tenderness"]
 },
 "throat-red": {
  "line": "mouth-ears",
  "text": "pharyngeal erythema without exudate",
  "plain": "red throat without pus",
  "off": ["no pharyngeal or tonsillar erythema"]
 },
 "tonsil-pus": {
  "line": "mouth-ears",
  "text": "swollen tonsils with exudate",
  "plain": "swollen tonsils with pus",
  "off": ["no pharyngeal or tonsillar erythema", "no exudate or membrane"]
 },
 "creamy": {
  "line": "mouth-ears",
  "text": "confluent creamy tonsillar exudate",
  "plain": "creamy coat over both tonsils",
  "off": ["no pharyngeal or tonsillar erythema", "no exudate or membrane"]
 },
 "membrane": {
  "line": "mouth-ears",
  "text": "adherent grey membrane",
  "plain": "grey membrane that bleeds when lifted",
  "off": ["no exudate or membrane"]
 },
 "trismus": {
  "line": "mouth-ears",
  "text": "trismus",
  "plain": "cannot open the mouth fully",
  "off": ["mouth opening normal"],
  "also": {
   "teeth": ["mouth opens three fingers"]
  }
 },
 "bulge": {
  "line": "mouth-ears",
  "text": "peritonsillar bulge with uvular deviation",
  "plain": "bulge beside one tonsil with the uvula pushed across",
  "off": ["uvula central"]
 },
 "white-patches": {
  "line": "mouth-ears",
  "text": "white plaques that wipe off",
  "plain": "white patches that wipe off to a raw surface",
  "off": ["no ulcers or white plaques"]
 },
 "mouth-ulcers": {
  "line": "mouth-ears",
  "text": "mouth ulcers",
  "off": ["no ulcers or white plaques"],
  "also": {
   "mouth-genitals": ["no ulcers or blisters"]
  }
 },
 "koplik": {
  "line": "mouth-ears",
  "text": "Koplik spots",
  "plain": "white grains inside the cheeks",
  "off": ["no ulcers or white plaques"]
 },
 "mouth-tumour": {
  "line": "mouth-ears",
  "text": "indurated non-healing ulcer or mass",
  "plain": "hard lump or ulcer that does not heal",
  "off": ["no ulcers or white plaques"]
 },
 "gum-bleed": {
  "line": "mouth-ears",
  "text": "bleeding gums",
  "off": ["teeth and gums healthy"],
  "also": {
   "teeth": ["no bleeding"],
   "bleeding-points": ["no bleeding from the gums or nose"]
  }
 },
 "tongue-bite": {"line": "mouth-ears", "text": "lateral tongue bite", "plain": "bite on the side of the tongue"},
 "gum-black": {"line": "mouth-ears", "text": "gum hyperpigmentation", "plain": "dark patches on the gums"},
 "tongue-swollen": {
  "line": "mouth-ears",
  "text": "swollen tongue",
  "also": {
   "mouth-genitals": ["lips and tongue not swollen"]
  }
 },
 "grey-patches": {
  "line": "mouth-ears",
  "text": "mucous patches",
  "plain": "grey patches",
  "off": ["no ulcers or white plaques"]
 },
 "hfmd": {
  "line": "mouth-ears",
  "text": "vesicles or ulcers of the posterior pharynx",
  "plain": "small blisters or ulcers at the back of the throat",
  "off": ["no ulcers or white plaques"],
  "also": {
   "mouth-genitals": ["no ulcers or blisters"]
  }
 },
 "palate-spots": {"line": "mouth-ears", "text": "palatal petechiae", "plain": "red spots on the palate"},
 "tooth-abscess": {
  "line": "mouth-ears",
  "text": "dental caries or gum abscess",
  "plain": "decayed tender tooth or swollen gum",
  "off": ["teeth and gums healthy"]
 },
 "caries": {
  "line": "teeth",
  "text": "deep dental caries",
  "plain": "deep cavity in a tooth",
  "off": ["dentition intact and firm"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "tooth-tap": {
  "line": "teeth",
  "text": "one tooth tender to percussion",
  "plain": "one tooth tender when tapped",
  "off": ["none tender to percussion"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "gum-abscess": {
  "line": "teeth",
  "text": "gingival swelling with pus beside a tooth",
  "plain": "swollen gum with pus beside a tooth",
  "off": ["gingivae pink without swelling or pus"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "cheek-abscess": {
  "line": "teeth",
  "text": "warm tender facial swelling over a carious tooth",
  "plain": "hot sore cheek swelling over a bad tooth",
  "off": ["gingivae pink without swelling or pus"],
  "also": {
   "face": ["no facial oedema"]
  }
 },
 "gum-red": {
  "line": "teeth",
  "text": "red swollen gingival margins that bleed on probing",
  "plain": "red swollen gum edges that bleed when touched",
  "off": ["gingivae pink without swelling or pus", "no bleeding"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"],
   "bleeding-points": ["no bleeding from the gums or nose"]
  }
 },
 "tartar": {
  "line": "teeth",
  "text": "calculus with periodontal pockets and mobile teeth",
  "plain": "tartar with pockets and loose teeth",
  "off": ["dentition intact and firm"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "gum-flap": {
  "line": "teeth",
  "text": "inflamed operculum over the lower third molar",
  "plain": "red flap of gum over the last lower molar",
  "off": ["gingivae pink without swelling or pus"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "gum-grey": {
  "line": "teeth",
  "text": "punched-out necrotic interdental papillae",
  "plain": "grey ulcers cut out between the teeth",
  "off": ["gingivae pink without swelling or pus"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "gum-grown": {
  "line": "teeth",
  "text": "gingival hyperplasia",
  "plain": "gums grown over the teeth",
  "off": ["gingivae pink without swelling or pus"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "tooth-gone": {
  "line": "teeth",
  "text": "avulsed tooth with a fresh socket",
  "plain": "tooth missing from a fresh socket",
  "off": ["dentition intact and firm"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "tooth-moved": {
  "line": "teeth",
  "text": "luxated or mobile tooth",
  "plain": "tooth loose or pushed out of place",
  "off": ["dentition intact and firm"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "tooth-broken": {
  "line": "teeth",
  "text": "crown fracture",
  "plain": "broken crown",
  "off": ["dentition intact and firm"],
  "also": {
   "mouth-ears": ["teeth and gums healthy"]
  }
 },
 "pulp-red": {
  "line": "teeth",
  "text": "exposed pulp",
  "plain": "pink or red spot in the broken tooth",
  "off": ["dentition intact and firm"]
 },
 "bite-off": {"line": "teeth", "text": "malocclusion after trauma", "plain": "teeth do not meet as before"},
 "socket-bleeds": {
  "line": "teeth",
  "text": "active bleeding from the socket",
  "plain": "blood welling from the socket",
  "off": ["no bleeding"]
 },
 "socket-empty": {"line": "teeth", "text": "empty socket with exposed bone", "plain": "empty socket with bare bone"},
 "opens-less": {
  "line": "teeth",
  "text": "trismus (under three fingers)",
  "plain": "opens less than three fingers",
  "off": ["mouth opens three fingers"],
  "also": {
   "mouth-ears": ["mouth opening normal"]
  }
 },
 "jaw-out": {
  "line": "teeth",
  "text": "mandible protruded and mouth locked open",
  "plain": "chin forward and mouth stuck open",
  "off": ["mouth opens three fingers"],
  "also": {
   "mouth-ears": ["mouth opening normal"]
  }
 },
 "bands": {
  "line": "teeth",
  "text": "blanched stiff buccal mucosa with fibrous bands",
  "plain": "pale stiff cheeks with bands",
  "off": ["mouth opens three fingers"]
 },
 "floor-hard": {
  "line": "teeth",
  "text": "tongue elevated with an indurated floor of the mouth",
  "plain": "tongue pushed up and floor of the mouth hard",
  "off": ["floor of the mouth soft"]
 },
 "jaw-hard": {
  "line": "teeth",
  "text": "indurated tender submandibular swelling",
  "plain": "hard sore swelling below the jaw",
  "off": ["no submandibular swelling"],
  "also": {
   "neck": ["no swelling"]
  }
 },
 "ulcer-round": {
  "line": "teeth",
  "text": "aphthous ulcer with a yellow base and a red halo",
  "plain": "small round ulcer with a yellow base and a red edge",
  "also": {
   "mouth-ears": ["no ulcers or white plaques"]
  }
 },
 "ulcer-sharp": {
  "line": "teeth",
  "text": "traumatic ulcer beside a sharp tooth or denture",
  "plain": "ulcer beside a sharp tooth or denture",
  "also": {
   "mouth-ears": ["no ulcers or white plaques"]
  }
 },
 "patch-stays": {
  "line": "teeth",
  "text": "leukoplakia or erythroplakia that does not wipe off",
  "plain": "white or red patch that does not wipe off",
  "also": {
   "mouth-ears": ["no ulcers or white plaques"]
  }
 },
 "lace": {
  "line": "teeth",
  "text": "bilateral reticular white striae on the buccal mucosa",
  "plain": "white lace on both cheeks"
 },
 "lump-soft": {"line": "teeth", "text": "soft smooth mucosal lump", "plain": "soft smooth lump"},
 "duct-pus": {
  "line": "teeth",
  "text": "pus from the salivary duct on pressing the gland",
  "plain": "pus from the salivary duct when the gland is pressed"
 },
 "parotid": {
  "line": "teeth",
  "text": "parotid swelling that lifts the earlobe",
  "plain": "swelling below the ear that pushes the earlobe up",
  "off": ["no submandibular swelling"]
 },
 "jaw-bony": {
  "line": "teeth",
  "text": "bony hard expansion of the jaw",
  "plain": "hard bony swelling of the jaw",
  "off": ["no submandibular swelling"]
 },
 "tongue-map": {
  "line": "teeth",
  "text": "migratory depapillated patches on the tongue",
  "plain": "red islands with a white edge on the tongue"
 },
 "tongue-fur": {"line": "teeth", "text": "black hairy tongue", "plain": "black fur on the tongue"},
 "corners": {"line": "teeth", "text": "angular cheilitis", "plain": "cracks at the corners of the mouth"},
 "cheek-black": {
  "line": "teeth",
  "text": "necrosis or perforation of the cheek",
  "plain": "black skin or a hole in the cheek"
 },
 "raw": {
  "line": "mouth-genitals",
  "text": "oral and genital mucosal erosions",
  "plain": "raw lips and mouth and genitals",
  "off": ["no ulcers or blisters"],
  "also": {
   "mouth-ears": ["no ulcers or white plaques"]
  }
 },
 "eyes-red-sore": {
  "line": "mouth-genitals",
  "text": "red painful eyes (conjunctivitis)",
  "plain": "red sore eyes",
  "off": ["eyes not red"],
  "also": {
   "eyes": ["not red"]
  }
 },
 "lips-swollen": {
  "line": "mouth-genitals",
  "text": "angioedema of the lips or tongue",
  "plain": "swollen lips or tongue",
  "off": ["lips and tongue not swollen"],
  "also": {
   "face": ["no facial oedema"]
  }
 },
 "sore-gen": {
  "line": "mouth-genitals",
  "text": "painless genital ulcer",
  "plain": "painless sore on the genitals",
  "off": ["no ulcers or blisters"]
 },
 "genital-lumps": {
  "line": "mouth-genitals",
  "text": "condylomata lata at the anus or genitals",
  "plain": "flat wet lumps at the anus or genitals",
  "off": ["no ulcers or blisters"]
 },
 "kd-lips": {
  "line": "mouth-genitals",
  "text": "fissured red lips",
  "plain": "red cracked lips",
  "off": ["no ulcers or blisters"]
 },
 "gums": {
  "line": "bleeding-points",
  "text": "gingival bleeding or epistaxis",
  "plain": "gums or nose ooze",
  "off": ["no bleeding from the gums or nose"]
 },
 "needle": {
  "line": "bleeding-points",
  "text": "persistent bleeding from the bite or needle site",
  "plain": "needle site or bite keeps bleeding",
  "off": ["none from the bite or needle sites"]
 },
 "urine-dark": {
  "line": "bleeding-points",
  "text": "haematuria or dark urine",
  "plain": "red or dark urine",
  "off": ["urine clear"]
 },
 "clot-20": {
  "line": "bleeding-points",
  "text": "20WBCT positive (blood unclotted)",
  "plain": "blood does not clot in 20 minutes"
 },
 "suffusion": {
  "line": "eyes",
  "text": "conjunctival suffusion without discharge",
  "plain": "red eyes without discharge",
  "off": ["not red", "no conjunctival suffusion"],
  "also": {
   "mouth-genitals": ["eyes not red"]
  }
 },
 "red-both": {
  "line": "eyes",
  "text": "bilateral red watering eyes",
  "plain": "both eyes red and watering",
  "off": ["not red"],
  "also": {
   "mouth-genitals": ["eyes not red"]
  }
 },
 "red-one": {
  "line": "eyes",
  "text": "one red painful eye",
  "off": ["not red"],
  "also": {
   "mouth-genitals": ["eyes not red"]
  }
 },
 "hazy": {
  "line": "eyes",
  "text": "hazy cornea with a mid-dilated pupil",
  "plain": "hazy cornea with a mid-sized slow pupil",
  "off": ["cornea clear", "pupils equal and reacting", "red reflex seen in both eyes"],
  "also": {
   "cranial": ["pupils equal and reacting"]
  }
 },
 "stain": {
  "line": "eyes",
  "text": "corneal ulcer or fluorescein staining",
  "plain": "grey or green-stained patch on the cornea",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "lid-swollen": {
  "line": "eyes",
  "text": "eyelid oedema",
  "plain": "swollen lid",
  "off": ["no eyelid oedema"]
 },
 "proptosis": {
  "line": "eyes",
  "text": "proptosis or painful eye movement",
  "plain": "eye pushed forward or painful to move",
  "off": ["no eyelid oedema"]
 },
 "stare": {"line": "eyes", "text": "lid retraction with lid lag", "plain": "staring eyes with lid lag"},
 "droop-water": {
  "line": "eyes",
  "text": "red watering eye with ptosis",
  "plain": "red watering eye with a drooping lid",
  "off": ["not red"],
  "also": {
   "cranial": ["no ptosis"]
  }
 },
 "tiny-pupils": {
  "line": "eyes",
  "text": "miosis",
  "plain": "small pupils",
  "off": ["pupils equal and reacting"],
  "also": {
   "cranial": ["pupils equal and reacting"]
  }
 },
 "raccoon": {
  "line": "eyes",
  "text": "bilateral periorbital ecchymosis",
  "plain": "bruising round both eyes",
  "off": ["no eyelid oedema"],
  "also": {
   "skin": ["no petechiae or ecchymoses"]
  }
 },
 "uveitis": {
  "line": "eyes",
  "text": "red eye with a small irregular pupil",
  "off": ["not red", "pupils equal and reacting"],
  "also": {
   "cranial": ["pupils equal and reacting"]
  }
 },
 "white-reflex": {
  "line": "eyes",
  "text": "leukocoria or absent red reflex",
  "plain": "white pupil or no red reflex",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "big-cornea": {
  "line": "eyes",
  "text": "enlarged hazy cornea with epiphora",
  "plain": "large hazy cornea with watering",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "eye-turned": {
  "line": "eyes",
  "text": "asymmetric corneal light reflex (Hirschberg)",
  "plain": "one eye turned when a light shines on both"
 },
 "pus-lid": {
  "line": "eyes",
  "text": "purulent discharge with a clear cornea",
  "plain": "pus in the lower lid with a clear cornea",
  "off": ["not red"]
 },
 "papillae": {
  "line": "eyes",
  "text": "tarsal papillae with stringy mucus",
  "plain": "bumps under the upper lid with strings of mucus",
  "off": ["not red"]
 },
 "blood-patch": {
  "line": "eyes",
  "text": "flat well-demarcated subconjunctival haemorrhage",
  "plain": "flat bright red patch with a sharp edge on the white of the eye",
  "off": ["not red"]
 },
 "violet": {
  "line": "eyes",
  "text": "deep scleral injection tender through the lid",
  "plain": "deep red patch tender through the lid",
  "off": ["not red"]
 },
 "white-spot": {
  "line": "eyes",
  "text": "corneal infiltrate that stains with fluorescein",
  "plain": "white spot on the cornea that stains",
  "off": ["not red", "cornea clear", "red reflex seen in both eyes"]
 },
 "pus-level": {
  "line": "eyes",
  "text": "hypopyon",
  "plain": "white level in front of the iris",
  "off": ["not red", "cornea clear", "pupils equal and reacting", "red reflex seen in both eyes"]
 },
 "branching": {
  "line": "eyes",
  "text": "dendritic corneal staining",
  "plain": "branching stain on the cornea",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "scratch-stain": {
  "line": "eyes",
  "text": "epithelial defect on fluorescein",
  "plain": "green patch on the cornea with fluorescein",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "fine-dots": {
  "line": "eyes",
  "text": "punctate epithelial staining",
  "plain": "fine green dots on the cornea with fluorescein",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "speck": {
  "line": "eyes",
  "text": "corneal or subtarsal foreign body",
  "plain": "speck on the cornea or under the upper lid",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "white-edge": {
  "line": "eyes",
  "text": "limbal ischaemia (white limbus)",
  "plain": "white edge of the cornea after a burn",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "blood-level": {
  "line": "eyes",
  "text": "hyphaema",
  "plain": "blood level in front of the iris",
  "off": ["cornea clear", "pupils equal and reacting", "red reflex seen in both eyes"]
 },
 "pupil-odd": {
  "line": "eyes",
  "text": "peaked pupil or uveal prolapse",
  "plain": "pupil not round or dark tissue in the wound",
  "off": ["pupils equal and reacting"]
 },
 "hard-eye": {
  "line": "eyes",
  "text": "globe hard on digital palpation",
  "plain": "eye hard to the finger through the closed lid"
 },
 "swinging": {
  "line": "eyes",
  "text": "relative afferent pupillary defect (RAPD)",
  "plain": "pupil widens when the torch swings to it",
  "off": ["pupils equal and reacting"]
 },
 "lens-grey": {"line": "eyes", "text": "lens opacity or dull red reflex", "plain": "grey lens or a dark red reflex"},
 "wing": {
  "line": "eyes",
  "text": "fibrovascular wing from the nasal conjunctiva onto the cornea",
  "plain": "wing of tissue from the nose side onto the cornea",
  "off": ["cornea clear", "red reflex seen in both eyes"]
 },
 "scales": {
  "line": "eyes",
  "text": "erythematous lid margins with scales on the lashes",
  "plain": "red lid margins with scales on the lashes"
 },
 "lid-lump": {
  "line": "eyes",
  "text": "hordeolum or firm lid nodule",
  "plain": "tender point at the lash line or a firm lump in the lid",
  "off": ["no eyelid oedema"]
 },
 "white-under": {
  "line": "eyes",
  "text": "eyelid oedema and erythema with a white eye and full movements",
  "plain": "red swollen lid over a white eye that moves fully",
  "off": ["no eyelid oedema"]
 },
 "sac": {
  "line": "eyes",
  "text": "swelling over the lacrimal sac or pus from the punctum",
  "plain": "swelling below the inner corner or pus from the punctum"
 },
 "lashes-in": {"line": "eyes", "text": "lashes touching the cornea", "plain": "lashes that touch the cornea"},
 "lid-cut": {"line": "eyes", "text": "full-thickness lid margin laceration", "plain": "cut through the lid margin"},
 "zoster-lid": {
  "line": "eyes",
  "text": "unilateral V1 vesicles or Hutchinson sign",
  "plain": "vesicles on one side of the forehead or on the tip of the nose"
 },
 "foamy": {
  "line": "eyes",
  "text": "conjunctival xerosis with a Bitot spot",
  "plain": "dry wrinkled white of the eye with a foamy patch"
 },
 "sunken-eye": {"line": "eyes", "text": "enophthalmos with limited upgaze", "plain": "sunken eye that does not look up"},
 "pinhole": {
  "line": "fundi",
  "text": "acuity improves through a pinhole",
  "plain": "sight better through a pinhole",
  "off": ["visual acuity normal"]
 },
 "centre-lost": {
  "line": "fundi",
  "text": "central scotoma or metamorphopsia",
  "plain": "centre of the sight lost or straight lines bent",
  "off": ["visual acuity normal"]
 },
 "colour-lost": {
  "line": "fundi",
  "text": "red desaturation",
  "plain": "red looks pale",
  "off": ["visual acuity normal"]
 },
 "curtain": {
  "line": "fundi",
  "text": "peripheral field loss or a grey folded retina",
  "plain": "side of the sight lost or a grey folded retina",
  "off": ["fields full"]
 },
 "half-lost": {
  "line": "fundi",
  "text": "homonymous hemianopia",
  "plain": "the same half of the sight lost in both eyes",
  "off": ["fields full"]
 },
 "cup": {"line": "fundi", "text": "enlarged cup-to-disc ratio", "plain": "large cup in the disc"},
 "pale-retina": {
  "line": "fundi",
  "text": "pale retina with a cherry-red spot",
  "plain": "pale retina with a red spot at the centre"
 },
 "no-reflex": {"line": "fundi", "text": "absent red reflex", "plain": "red reflex lost"},
 "papilloedema": {
  "line": "fundi",
  "text": "bilateral papilloedema",
  "plain": "both discs swollen",
  "off": ["disc margins sharp"]
 },
 "haemorrhage": {
  "line": "fundi",
  "text": "flame haemorrhages or exudates",
  "off": ["no haemorrhages or exudates"]
 },
 "acuity": {
  "line": "fundi",
  "text": "reduced acuity in one eye",
  "plain": "sight reduced in one eye",
  "off": ["visual acuity normal"]
 },
 "fields": {
  "line": "fundi",
  "text": "bitemporal hemianopia",
  "plain": "sight lost at both outer sides",
  "off": ["fields full"]
 },
 "artery": {
  "line": "head-scalp",
  "text": "thickened tender temporal artery",
  "plain": "temporal artery thick and tender with a weak pulse",
  "off": ["temporal arteries pulsate and are not tender"]
 },
 "scalp-sore": {
  "line": "head-scalp",
  "text": "scalp tender",
  "off": ["scalp and temporomandibular joints not tender", "scalp not tender"]
 },
 "wound-head": {
  "line": "head-scalp",
  "text": "scalp haematoma or laceration",
  "plain": "swelling or wound of the scalp",
  "off": ["no swelling or wound"]
 },
 "dent": {
  "line": "head-scalp",
  "text": "palpable skull fracture (step)",
  "plain": "dent or step in the skull",
  "off": ["no swelling or wound"]
 },
 "jaw-sore": {
  "line": "head-scalp",
  "text": "temporomandibular or dental tenderness",
  "plain": "jaw joint or teeth tender",
  "off": ["scalp and temporomandibular joints not tender", "scalp not tender"]
 },
 "neck-c2": {
  "line": "head-scalp",
  "text": "upper cervical tenderness",
  "plain": "upper neck tender",
  "off": ["no upper cervical tenderness"],
  "also": {
   "neck": ["not tender"]
  }
 },
 "nits": {
  "line": "scalp-nails",
  "text": "nits behind the ears or at the nape",
  "off": ["no nits or lice"]
 },
 "bald-scaly": {
  "line": "scalp-nails",
  "text": "scaly patch of alopecia",
  "plain": "bald scaly patch",
  "off": ["no scaling or alopecia"]
 },
 "scalp-scale": {
  "line": "scalp-nails",
  "text": "thick scale on the scalp",
  "off": ["no scaling or alopecia"]
 },
 "nails-thick": {
  "line": "scalp-nails",
  "text": "thickened yellow nails (onychomycosis)",
  "plain": "thick yellow nails",
  "off": ["nails smooth and not thick or pitted"]
 },
 "nails-pit": {
  "line": "scalp-nails",
  "text": "nail pitting",
  "plain": "pitted nails",
  "off": ["nails smooth and not thick or pitted"]
 },
 "font-sunken": {
  "line": "fontanelle",
  "text": "sunken fontanelle",
  "plain": "soft spot sunken",
  "off": ["flat and soft"],
  "also": {
   "neck-stiff": ["fontanelle flat"]
  }
 },
 "font-tense": {
  "line": "fontanelle",
  "text": "bulging tense fontanelle",
  "plain": "soft spot bulging and tense",
  "off": ["flat and soft"],
  "also": {
   "neck-stiff": ["fontanelle flat"]
  }
 },
 "head-large": {
  "line": "fontanelle",
  "text": "head circumference crossing centiles upward",
  "plain": "head size crossing the lines upward",
  "off": ["head circumference on its centile"]
 }
});
