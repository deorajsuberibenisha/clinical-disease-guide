OPD_DATA.add("ddx", {
 "enteric-fever": {
  "name": "Enteric fever (typhoid, paratyphoid)",
  "page": "enteric-adult",
  "ask": [
   "Fever climbing step by step over several days?",
   "Headache, abdominal pain, constipation or diarrhoea?",
   "Dry cough?",
   "Unsafe water or outside food; a contact with typhoid?"
  ],
  "exam": ["general", "abdomen", "skin", "chest"],
  "tests": [
   {
    "test": "blood-culture",
    "supports": "Salmonella Typhi or Paratyphi grown (best in the first week); sensitivities guide the antibiotic",
    "against": "A negative culture does not exclude it, especially after antibiotics"
   },
   {
    "test": "cbc",
    "supports": "Normal or low WBC, sometimes low platelets",
    "against": "Marked neutrophilia points elsewhere"
   },
   {"test": "lft", "supports": "Mildly raised ALT and AST", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "CIPROFLOXACIN",
    "formulation": "Ciprofloxacin 500mg tablet",
    "classes": ["fluoroquinolone"],
    "role": "first-line",
    "dose": {"text": "500 mg twice daily for 7 to 14 days", "calc": null},
    "note": "STG 2024 first-line. Ciprofloxacin resistance in Salmonella Typhi is high in South Asia, and this guide's enteric chapter advises it only when the isolate is sensitive: if there is no improvement in 3 to 5 days, change to cefixime or ceftriaxone.",
    "link": "#/drug/ciprofloxacin",
    "avoidIn": {
     "pregnancy": {
      "action": "warn",
      "text": "Fluoroquinolones are avoided in pregnancy (this guide's enteric chapter; NEMF category C): prefer cefixime or ceftriaxone."
     },
     "breastfeeding": {"action": "warn", "text": "Ciprofloxacin: the NEMF advises avoiding it in breastfeeding."},
     "minAgeY": null
    },
    "renal": [
     {
      "belowCrcl": 50,
      "action": "warn",
      "text": "NEMF: CrCl 30 to 50, 250 to 500 mg 12-hourly; CrCl 5 to 29, 250 to 500 mg 18-hourly."
     }
    ],
    "sources": ["stg2024", "neml2025", "guide", "who-aware2022"]
   },
   {
    "formulary": "CEFIXIME",
    "formulation": "Cefixime 200mg tablet",
    "classes": ["cephalosporin"],
    "role": "alternative",
    "dose": {"text": "200 to 400 mg twice daily for 14 days", "calc": null},
    "note": "Preferred where ciprofloxacin resistance is likely. Oral azithromycin, which WHO AWaRe and Murtagh also list, is not on the NEML 2025.",
    "link": "#/drug/cefixime",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [
     {
      "belowCrcl": 60,
      "action": "warn",
      "text": "NEMF: CrCl 21 to 60, 260 mg a day; CrCl 20 or less, 200 mg a day."
     }
    ],
    "sources": ["guide", "who-aware2022"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 1g powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g IV once daily (severe or complicated disease, or unable to take tablets)", "calc": null},
    "note": "Complications to watch for in the second and third weeks: gut bleeding and perforation.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
   },
   {
    "formulary": "CEFTRIAXONE",
    "formulation": "Ceftriaxone 250mg powder for injection vial",
    "classes": ["cephalosporin"],
    "role": "severe",
    "dose": {"text": "2 g (8 vials of 250 mg) IV once daily; or give the first dose and refer", "calc": null},
    "note": "Where only 250 mg vials are stocked.",
    "link": "#/drug/ceftriaxone",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["guide", "who-aware2022"]
   }
  ],
  "noFirstLineVerdict": null,
  "sources": ["stg2024", "guide", "who-aware2022", "murtagh-ch128"],
  "short": "Enteric fever",
  "weights": {"fever": 2, "headache": 1, "abdominal-pain": 1.5, "diarrhoea-vomiting": 1.3},
  "signs": [],
  "look": [
   {"sys": "general", "text": "Pulse slow for the fever"},
   {"sys": "abdomen", "text": "Tender abdomen, large liver or spleen"},
   {"sys": "skin", "text": "Rose spots"}
  ],
  "first": [
   {
    "test": "blood-culture",
    "when": null,
    "needs": ["fever", "febrile", "fvr", "temp", "high temp", "pyrexia", "puo", "fuo"]
   },
   {"test": "cbc", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["slow-for-fever", 3],
   ["rose-spots", 3],
   ["spleen", 2],
   ["liver-big", 2],
   ["all-over", 1],
   ["toxic", 1]
  ],
  "often": "blood culture before antibiotics"
 }
});
