OPD_DATA.add("ddx", {
 "tooth-avulsion": {
  "name": "Tooth avulsion or luxation",
  "page": "dental-trauma",
  "ask": [
   "How many minutes ago? Best back within 30, up to 60.",
   "Where is the tooth, in what was it kept?",
   "Not found? Swallowed, or in the lung: X-ray the chest.",
   "Knocked out, vomiting? Who did it?",
   "Tetanus vaccine?"
  ],
  "exam": ["teeth", "face", "general"],
  "tests": [
   {"test": "cxr", "supports": "Tooth not found, or cough", "against": ""},
   {"test": "xray-jaw", "supports": "", "against": ""}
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
   },
   {
    "formulary": "IBUPROFEN",
    "formulation": "Ibuprofen 400mg tablet",
    "classes": ["nsaid"],
    "role": "alternative",
    "dose": {"text": "400 mg every 8 hours with food, for 3 to 5 days", "calc": null},
    "note": "Works best for tooth pain, with paracetamol. Not with dengue, bleeding, an ulcer, heart failure, renal disease, or asthma made worse by NSAIDs.",
    "link": "#/drug/ibuprofen",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Ibuprofen: not in the third trimester (this guide's card; NEMF category C). Paracetamol is the safer choice in pregnancy."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "Ibuprofen: avoid in moderate renal disease (this guide's ibuprofen card)."
     },
     {
      "belowCrcl": 30,
      "action": "hide",
      "text": "Ibuprofen: contraindicated if eGFR is under 30 (this guide's ibuprofen card)."
     }
    ],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "AMOXICILLIN",
    "formulation": "Amoxicillin 250mg capsule",
    "classes": ["penicillin"],
    "role": "alternative",
    "dose": {"text": "500 mg (2 capsules) every 8 hours for 5 days", "calc": null},
    "note": "After a tooth was put back (STG).",
    "link": "#/drug/amoxicillin",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 30,
      "action": "warn",
      "text": "NEMF: CrCl 10 to 30, 250 to 500 mg 12-hourly; under 10, 250 to 500 mg once a day."
     }
    ],
    "sources": ["stg2024"]
   },
   {
    "formulary": "TETANUS DIPHTHERIA (Td)",
    "formulation": "Tetanus Diphtheria (Td) vaccine injection (5mL) vial",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "0.5 mL IM once", "calc": null},
    "note": "If the last one was over 5 years ago, or it is not known. Under 3 doses ever: finish the course.",
    "link": "#/drug/td_vaccine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Hold it by the crown, rinse for 10 seconds in saline, do not scrub, push it back, bite on gauze. Cannot? In cold milk or saline, not water. Dentist within the hour, to splint it. Soft food 2 weeks.",
  "sources": ["stg2024", "guide", "murtagh-ch41"],
  "short": "Tooth avulsion or luxation",
  "weights": {"mouth": 0.7, "injury": 0.1},
  "signs": ["avulsed tooth", "tooth avulsion", "luxated tooth", "luxation of tooth"],
  "look": [
   {"sys": "ent", "text": "Socket, other teeth, lip; which tooth, adult or milk"}
  ],
  "first": [
   {
    "test": "cxr",
    "when": "tooth not found",
    "needs": [
     "tooth not found",
     "tooth missing",
     "swallowed tooth",
     "swallowed the tooth",
     "cannot find the tooth",
     "cough",
     "coughing"
    ]
   }
  ],
  "avoid": null,
  "act": {
   "text": "Adult tooth knocked out: every minute counts. Hold it by the crown, rinse 10 seconds in saline, back into the socket, bite on gauze; or carry it in cold milk or saline. Dentist within the hour",
   "words": [
    "avulsed tooth",
    "tooth avulsion",
    "luxated tooth",
    "luxation of tooth",
    "tooth was knocked out",
    "teeth were knocked out",
    "knocked out tooth",
    "knocked out teeth",
    "tooth knocked out",
    "teeth knocked out",
    "avulsed",
    "avulsed tooth",
    "tooth avulsion",
    "tooth has come out",
    "lost front tooth",
    "lost his tooth",
    "lost her tooth",
    "tooth in hand",
    "tooth in his hand",
    "tooth in milk",
    "brought the tooth",
    "brought tooth",
    "tooth pushed in",
    "tooth displaced",
    "displaced tooth"
   ],
   "all": [
    ["tooth", "teeth", "incisor"],
    ["knocked out", "came out", "fell out", "avulsed", "tooth came out", "teeth came out", "tooth fell out"],
    [
     "fall",
     "fell",
     "fell down",
     "fall down",
     "a fall",
     "slipped",
     "slipped and fell",
     "tripped",
     "hit",
     "hit by",
     "hit on",
     "punched",
     "punch",
     "kicked",
     "injury",
     "injured",
     "trauma",
     "blow",
     "ball",
     "football",
     "hit by ball",
     "fight",
     "accident",
     "fell from bicycle",
     "fell from cycle",
     "fell at school",
     "stairs",
     "stone",
     "elbow",
     "rta",
     "assault",
     "assaulted",
     "beaten"
    ]
   ],
   "only": {
    "complaints": ["mouth", "injury"]
   },
   "unless": [
    "years ago",
    "last year",
    "months ago",
    "since childhood",
    "2 days",
    "3 days",
    "4 days",
    "5 days",
    "6 days",
    "7 days",
    "8 days",
    "9 days",
    "10 days",
    "11 days",
    "12 days",
    "13 days",
    "14 days",
    "15 days",
    "16 days",
    "17 days",
    "18 days",
    "19 days",
    "20 days",
    "21 days",
    "22 days",
    "23 days",
    "24 days",
    "25 days",
    "26 days",
    "27 days",
    "28 days",
    "29 days",
    "30 days",
    "1 week",
    "2 weeks",
    "3 weeks",
    "4 weeks",
    "5 weeks",
    "6 weeks",
    "7 weeks",
    "8 weeks",
    "9 weeks",
    "10 weeks",
    "11 weeks",
    "12 weeks",
    "1 month",
    "2 months",
    "3 months",
    "4 months",
    "5 months",
    "6 months",
    "7 months",
    "8 months",
    "9 months",
    "10 months",
    "11 months",
    "12 months",
    "13 months",
    "14 months",
    "15 months",
    "16 months",
    "17 months",
    "18 months",
    "19 months",
    "20 months",
    "21 months",
    "22 months",
    "23 months",
    "24 months",
    "1 year",
    "2 years",
    "3 years",
    "4 years",
    "5 years",
    "6 years",
    "7 years",
    "8 years",
    "9 years",
    "10 years",
    "days ago",
    "week ago",
    "weeks ago",
    "gum disease",
    "milk tooth"
   ]
  },
  "finds": [
   ["tooth-gone", 3],
   ["tooth-moved", 3]
  ]
 }
});
