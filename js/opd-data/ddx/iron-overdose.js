OPD_DATA.add("ddx", {
 "iron-overdose": {
  "name": "Iron poisoning",
  "page": "iron-poisoning",
  "ask": [
   "How many? One 200 mg ferrous sulphate tablet holds 60 to 65 mg of iron. Over 20 mg/kg harms, over 60 mg/kg can kill.",
   "Vomiting, black or bloody stools in the first 6 hours?",
   "Better, then worse on day 1 to 2?",
   "Pregnant? The mother is treated as anyone else."
  ],
  "exam": ["general", "abdomen", "hydration", "cns"],
  "tests": [
   {
    "test": "xray-abdomen",
    "supports": "Tablets still in the stomach",
    "against": "None seen does not exclude it"
   },
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "lft", "supports": "Day 2 to 5", "against": ""},
   {"test": "inr", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "SODIUM CHLORIDE",
    "formulation": "Sodium chloride 0.9% solution for injection (500mL) plastic bottle",
    "classes": [],
    "role": "severe",
    "dose": {"text": "Vomiting or shock: 500 mL at a time", "calc": null},
    "note": "",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide"]
   },
   {
    "formulary": "CHARCOAL",
    "formulation": "Charcoal activated powder (450g) packet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No charcoal", "calc": null},
    "note": "It does not bind it, and it can be breathed in.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025", "guide"]
   }
  ],
  "noFirstLineVerdict": "No symptoms after 6 hours: severe poisoning is unlikely. Vomiting, drowsy, or 40 mg/kg or more: IV fluids and refer now. 20 to 40 mg/kg: X-ray and watch. The antidote is not on the national list: ask JDWNRH.",
  "sources": ["guide", "msd-poisons"],
  "short": "Iron poisoning",
  "weights": {"poison": 1.2},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Tender; black or bloody stool"},
   {"sys": "general", "text": "Shock"}
  ],
  "first": [
   {"test": "xray-abdomen", "when": null}
  ],
  "avoid": null,
  "act": {
   "text": "Iron tablets swallowed: count them, 60 mg of iron in each. Vomiting, drowsy, or 40 mg per kg or more: IV fluids and refer now, also when better after some hours",
   "words": [
    "iron tablet",
    "iron tablets",
    "iron pills",
    "iron",
    "ferrous",
    "ferrous sulphate",
    "ferrous sulfate",
    "ifa tablets",
    "iron folate",
    "iron syrup"
   ],
   "only": {
    "complaints": ["poison"]
   }
  },
  "finds": [
   ["black-stool", 3],
   ["epi-tender", 2],
   ["weak-fast", 2],
   ["drowsy", 1]
  ]
 }
});
