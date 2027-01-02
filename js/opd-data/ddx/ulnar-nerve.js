OPD_DATA.add("ddx", {
 "ulnar-nerve": {
  "name": "Ulnar neuropathy (cubital tunnel)",
  "page": "ulnar-neuropathy-cubital",
  "ask": [
   "Little finger and half of the ring finger numb?",
   "Worse with the elbow bent, on the phone, at night, leaning on it?",
   "Weak pinch, wasted first web space, claw hand?",
   "Thick nerve at the elbow, numb patch? Leprosy."
  ],
  "exam": ["sensory", "motor", "skin-nerves", "limb"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "xray-joint", "supports": "Old fracture of the elbow", "against": ""},
   {"test": "nerve-conduction", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "alternative",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   }
  ],
  "noFirstLineVerdict": "A towel round the elbow at night to keep it straight; do not lean on it. See again in 6 weeks. Weakness or wasting: refer now, before the hand muscles are lost.",
  "sources": ["guide", "murtagh-ch22"],
  "short": "Ulnar neuropathy",
  "weights": {"limb-weakness": 0.9},
  "signs": ["cubital tunnel", "ulnar neuropathy", "ulnar nerve palsy", "froment sign", "froment positive", "ulnar claw"],
  "look": [
   {"sys": "cns", "text": "Little finger, web of the thumb; hold paper between thumb and finger"},
   {"sys": "msk", "text": "Bend the elbow for a minute; tap behind it"}
  ],
  "first": [],
  "avoid": null,
  "finds": [
   ["numb-ulnar", 3],
   ["froment", 3],
   ["wasting-limb", 2],
   ["nerve-thick", 1]
  ]
 }
});
