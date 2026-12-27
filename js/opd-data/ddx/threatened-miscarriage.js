OPD_DATA.add("ddx", {
 "threatened-miscarriage": {
  "name": "Threatened miscarriage",
  "page": "miscarriage-preg",
  "ask": [
   "Weeks since the LMP? Pregnancy test positive?",
   "Spots, or like a period? Clots or tissue?",
   "Pain in the middle or on one side? Faint? Then ectopic until the scan shows the uterus holds it.",
   "A fall, a blow, or violence at home?",
   "Miscarriages before? Blood group known?"
  ],
  "exam": ["general", "abdomen", "speculum", "bimanual"],
  "tests": [
   {"test": "pregnancy-test", "supports": "Positive", "against": "Clear: look for another cause"},
   {
    "test": "ultrasound-abdomen",
    "supports": "Shows that the pregnancy is in the uterus, and the heartbeat",
    "against": "Before 6 weeks it may show nothing: again in 7 to 14 days"
   },
   {"test": "blood-group", "supports": "Everyone", "against": ""},
   {"test": "hb", "supports": "Everyone", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "FERROUS SULPHATE + FOLIC ACID",
    "formulation": "Ferrous sulphate 200mg + Folic acid 0.40mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "1 tablet once a day through the pregnancy", "calc": null},
    "note": "It holds 0.4 mg of folic acid (NEMF).",
    "link": "#/drug/ferrous",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "For cramps.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "avoid",
    "dose": {"text": "No ibuprofen, mefenamic acid or diclofenac", "calc": null},
    "note": "Paracetamol for the pain.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide"]
   }
  ],
  "noFirstLineVerdict": "Half or more of these pregnancies go on. Rest does not change that: normal life, less heavy work if she wishes. The STG advises full bed rest; newer studies found no gain. Come back at once with more blood, clots, pain, fever or a faint.",
  "sources": ["stg2024", "guide", "murtagh-ch94"],
  "short": "Threatened miscarriage",
  "weights": {"heavy-irregular-periods": 1.8},
  "signs": [
   "threatened abortion",
   "threatened miscarriage",
   "threatening abortion",
   "threatening miscarriage",
   "threaten abortion",
   "threaten miscarriage"
  ],
  "look": [
   {"sys": "abdomen", "text": "The opening closed; uterus fits the dates"}
  ],
  "first": [
   {"test": "blood-group", "when": "pregnant"}
  ],
  "avoid": null,
  "against": [
   "tissue passed",
   "passed tissue",
   "passing tissue",
   "tissue coming",
   "tissue seen",
   "tissue at the os",
   "tissue at os",
   "tissue in the os",
   "products passed",
   "products seen",
   "products at the os",
   "products at os",
   "passed products",
   "passed flesh",
   "flesh like tissue",
   "fleshy tissue",
   "fleshy mass passed",
   "fetus passed",
   "passed fetus",
   "os open",
   "open os",
   "cervix open",
   "os is open",
   "internal os open",
   "open cervix"
  ],
  "who": "fertile",
  "test": ["pregnancy test", "urine pregnancy test", "upt", "hcg", "beta hcg", "urine hcg"],
  "finds": [
   ["os-closed", 3],
   ["womb-fits", 2],
   ["bleeding-os", 1]
  ]
 }
});
