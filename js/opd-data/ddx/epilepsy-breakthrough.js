OPD_DATA.add("ddx", {
 "epilepsy-breakthrough": {
  "name": "Epilepsy, with a new seizure",
  "page": "epilepsy-adult",
  "ask": [
   "Which medicine, how much, when was the last one taken? Look at the packet.",
   "Ran out, side effects, pregnancy, or told to stop?",
   "Poor sleep, fever, loose stools, alcohol, or a new medicine?",
   "How often do they come? Is this one like the others?"
  ],
  "exam": ["general", "cns", "balance", "skin", "mouth-ears"],
  "tests": [
   {"test": "rbs", "supports": "In every seizure", "against": ""},
   {"test": "pregnancy-test", "supports": "Changes the medicine and the plan", "against": ""},
   {"test": "rft", "supports": "A low sodium from carbamazepine", "against": ""},
   {"test": "eeg", "supports": "If the diagnosis is in doubt", "against": "Normal does not exclude it"}
  ],
  "treatment": [
   {
    "formulary": "LEVETIRACETAM",
    "formulation": "Levetiracetam 500mg tablet",
    "classes": [],
    "role": "first-line",
    "dose": {
     "text": "Two or more seizures, the diagnosis sure, no medicine yet: 250 mg (half a tablet) twice daily for 2 weeks, then 500 mg twice daily",
     "calc": null
    },
    "note": "Started at the district hospital or above. Ask about low mood and anger. Wait 6 weeks on a good dose before a change.",
    "link": "#/drug/levetiracetam",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {
      "action": "warn",
      "text": "Levetiracetam: WHO (2023): go on breastfeeding, and watch the baby for sleepiness. The NEMF says avoid."
     },
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "Levetiracetam: smaller daily doses in renal impairment (this guide's card)."
     }
    ],
    "sources": ["neml2025", "guide", "who-mhgap-epi"]
   },
   {
    "formulary": "PHENYTOIN",
    "formulation": "Phenytoin 100mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Takes it already and missed it: start the same dose again today", "calc": null},
    "note": "Do not start it new at a PHC. Unsteady, double vision, eyes that jerk: too much. Leave out the next dose and refer today for a level and a lower dose; do not stop it for good. Isoniazid raises it, rifampicin lowers it.",
    "link": "#/drug/phenytoin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Phenytoin: NEMF pregnancy category D. Do not stop it suddenly; refer this week."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "PHENOBARBITAL",
    "formulation": "Phenobarbital 30mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {
     "text": "Takes it already and missed it: start the same dose again today (usual: 60 to 180 mg, 2 to 6 tablets, at night)",
     "calc": null
    },
    "note": "Never stop it suddenly. It makes them sleepy.",
    "link": "#/drug/phenobarbital",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Phenobarbital in pregnancy: do not stop it suddenly; refer this week."
     },
     "breastfeeding": {
      "action": "warn",
      "text": "Phenobarbital: WHO (2023): go on breastfeeding, and watch the baby for sleepiness. The NEMF says avoid."
     },
     "minAgeY": null
    },
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "CARBAMAZEPINE",
    "formulation": "Carbamazepine 200mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Takes it already and missed it: start the same dose again today", "calc": null},
    "note": "Missed for weeks: the hospital builds it up again. A rash: stop it and refer. Worse in absence and jerking epilepsy.",
    "link": "#/drug/carbamazepine",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Carbamazepine in pregnancy: do not stop it suddenly; refer this week."
     },
     "breastfeeding": null,
     "minAgeY": null
    },
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "FOLIC ACID",
    "formulation": "Folic acid 5mg tablet",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Woman on epilepsy medicine who could become pregnant: 1 tablet once a day", "calc": null},
    "note": "Carbamazepine, phenytoin and phenobarbital can make the pill and the implant fail.",
    "link": "#/drug/folic_acid",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "neml2025", "who-mhgap-epi"]
   },
   {
    "formulary": "SODIUM VALPROATE",
    "formulation": "Sodium valproate 200mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Not in a woman or girl who could become pregnant", "calc": null},
    "note": "It harms the unborn baby. Already on it: do not stop it suddenly; refer this week.",
    "link": "#/drug/valproate",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "who-mhgap-epi"]
   }
  ],
  "noFirstLineVerdict": "Start the same medicine again at the same dose, find out why it was missed, and refer if the seizures go on.",
  "sources": ["stg2024", "neml2025", "guide", "who-mhgap-epi"],
  "short": "Epilepsy, new seizure",
  "weights": {"fits": 1.2},
  "signs": ["known epileptic", "known epilepsy", "known case of epilepsy", "known seizure disorder"],
  "look": [
   {"sys": "cns", "text": "Unsteady, eyes that jerk: too much medicine"},
   {"sys": "skin", "text": "A rash from the medicine; burns and scars"}
  ],
  "first": [
   {"test": "rbs", "when": null},
   {"test": "pregnancy-test", "when": null}
  ],
  "avoid": "In someone on daily epilepsy tablets: adding or changing one before 6 weeks on a good dose; stopping any of them suddenly",
  "avoidOnly": {
   "sites": ["known"]
  },
  "finds": [
   ["tongue-bite", 1]
  ],
  "often": "the examination is normal between seizures"
 }
});
