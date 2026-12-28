OPD_DATA.add("ddx", {
 "paracetamol-overdose": {
  "name": "Paracetamol overdose",
  "page": "paracetamol-poisoning",
  "ask": [
   "How many tablets, of what strength? Weight? 150 mg/kg or more harms (50 kg: 15 tablets).",
   "All at once, or over hours or days? When?",
   "Heavy alcohol, thin, on TB or seizure medicines? Less is enough.",
   "Other tablets too?",
   "Alone and kindly: was it meant? Any thoughts of ending life?"
  ],
  "exam": ["general", "abdomen", "eyes", "cns"],
  "tests": [
   {"test": "lft", "supports": "Rises from day 2", "against": "Normal on day 1 does not exclude it"},
   {"test": "inr", "supports": "The best sign of a failing liver", "against": ""},
   {"test": "rft", "supports": "", "against": ""},
   {"test": "rbs", "supports": "Low when the liver fails", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "ACETYLCYSTEINE",
    "formulation": "Acetylcysteine 200mg/mL injection (2ml) Vial",
    "classes": [],
    "role": "severe",
    "dose": {
     "text": "In 5% dextrose IV: 150 mg/kg in 200 mL over 1 hour, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1 L over 16 hours",
     "calc": {
      "parts": [
       {"say": "first bag", "mgPerKg": 150, "maxMg": 16500, "roundTo": 50},
       {"say": "second", "mgPerKg": 50, "maxMg": 5500, "roundTo": 50},
       {"say": "third", "mgPerKg": 100, "maxMg": 11000, "roundTo": 50}
      ]
     }
    },
    "note": "Weight counted up to 110 kg. Flushing, itch or wheeze: stop, give an antihistamine, restart slower. Care in asthma. The STG gives the last bag in 500 mL.",
    "link": "#/drug/acetylcysteine",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "50 g mixed in a glass of water, orally, once, and only within 1 hour of swallowing", "calc": null},
    "note": "Awake, sitting up and swallowing well. Never into a drowsy or fitting patient.",
    "link": "#/drug/activated_charcoal",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "Well on day 1, liver failure on day 2 to 4. 150 mg/kg or more, amount or time not known, taken over hours, or over 8 hours ago: start the antidote now, without a level. No antidote here: refer today; it works best within 8 hours.",
  "sources": ["stg2024", "neml2025", "guide"],
  "short": "Paracetamol overdose",
  "weights": {"poison": 2.2},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Mostly nothing on day 1; weight"},
   {"sys": "abdomen", "text": "Tender liver"}
  ],
  "first": [
   {"test": "lft", "when": null},
   {"test": "inr", "when": null}
  ],
  "avoid": "Waiting for symptoms or liver tests before the antidote",
  "act": {
   "text": "Paracetamol overdose: well today, liver failure in 2 to 4 days. 150 mg/kg or more, or amount or time not known: start the antidote now (see Treatment), or refer today where there is none",
   "words": ["paracetamol", "pcm", "acetaminophen", "panadol", "crocin", "calpol"],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["liver-tender", 2],
   ["jaundice", 2],
   ["flap", 2],
   ["drowsy", 1]
  ]
 }
});
