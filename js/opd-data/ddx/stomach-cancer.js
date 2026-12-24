OPD_DATA.add("ddx", {
 "stomach-cancer": {
  "name": "Stomach cancer",
  "page": "gastric-cancer-adult",
  "ask": [
   "Weight loss, poor appetite, or full after a few mouthfuls?",
   "Vomiting food eaten hours before, or trouble swallowing?",
   "Black stool, tiredness or pallor?",
   "Over 40, a family history, H. pylori, smoked or salty food, smoking or alcohol?",
   "Pain that omeprazole or antacids no longer help?"
  ],
  "exam": ["general", "nodes", "abdomen", "rectal"],
  "tests": [
   {
    "test": "endoscopy",
    "supports": "Shows the cancer and gives a biopsy: ask for it early",
    "against": "A normal endoscopy with biopsies makes it very unlikely"
   },
   {"test": "cbc", "supports": "Iron-deficiency anaemia", "against": "A normal Hb does not exclude it"},
   {
    "test": "stool-occult-blood",
    "supports": "Hidden bleeding",
    "against": "A negative test does not exclude it"
   },
   {"test": "ultrasound-abdomen", "supports": "Liver secondaries or fluid", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "PARACETAMOL",
    "formulation": "Paracetamol 500mg tablet",
    "classes": ["analgesic"],
    "role": "first-line",
    "dose": {
     "text": "15 mg/kg (50 kg and over: 1 g, 2 tablets) every 6 hours when needed; maximum 4 g a day, or 60 mg/kg a day under 50 kg",
     "calc": {"mgPerKg": 15, "maxMg": 1000, "maxFromKg": 50, "per": "dose", "roundTo": 50}
    },
    "note": "Treat the pain and refer for endoscopy (STG 2024). Do not keep repeating courses of omeprazole.",
    "link": "#/drug/paracetamol",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "OMEPRAZOLE",
    "formulation": "Omeprazole 20mg capsule",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "No long trial of omeprazole before endoscopy when there is an alarm feature", "calc": null},
    "note": "It can ease the pain and delay the diagnosis. Alarm features: weight loss, vomiting, bleeding, anaemia, trouble swallowing, a mass, or new dyspepsia from about 40.",
    "link": "#/drug/omeprazole",
    "avoidIn": {
     "pregnancy": null,
     "breastfeeding": {"action": "warn", "text": "Omeprazole: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [],
    "sources": ["guide", "stg2024"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "murtagh-ch24"],
  "short": "Stomach cancer",
  "weights": {"abdominal-pain": 1, "diarrhoea-vomiting": 0.3},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Epigastric mass"},
   {"sys": "nodes", "text": "Node above the left collarbone"},
   {"sys": "general", "text": "Weight loss, pallor"}
  ],
  "first": [],
  "avoid": null,
  "fromAge": 40,
  "ageUp": {"from": 40, "add": 0.6},
  "finds": [
   ["axilla-hard", 1],
   ["epi-mass", 3],
   ["virchow", 3],
   ["wasted", 2],
   ["pallor", 1],
   ["splash", 2],
   ["liver-hard", 2],
   ["shifting", 1],
   ["black-stool", 2],
   ["epi-tender", 1]
  ],
  "often": "a mass or a node is a late sign; refer on alarm features"
 }
});
