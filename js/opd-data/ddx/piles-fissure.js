OPD_DATA.add("ddx", {
 "piles-fissure": {
  "name": "Haemorrhoids or anal fissure",
  "page": "haemorrhoids-adult",
  "ask": [
   "Bright red blood on the paper or dripping after the stool, not mixed in?",
   "Sharp pain on passing stool, lasting an hour or more? Then a fissure.",
   "Hard stools, straining, pregnancy, long sitting?",
   "Over 40, a change in bowel habit, weight loss, anaemia, or blood mixed in the stool? Refer for colonoscopy, even if haemorrhoids are seen."
  ],
  "exam": ["general", "abdomen", "rectal"],
  "tests": [
   {"test": "cbc", "supports": "Anaemia, if bleeding is heavy or long", "against": ""},
   {"test": "colonoscopy", "supports": "From 40, or with any alarm feature", "against": ""}
  ],
  "treatment": [
   {
    "formulary": "LACTULOSE",
    "formulation": "Lactulose 10g/15mL solution (100mL) bottle",
    "classes": [],
    "role": "first-line",
    "dose": {"text": "15 mL twice daily, adjusted to a soft stool", "calc": null},
    "note": "With fibre, fluids and warm sitz baths (STG 2024). It takes up to 2 days to work.",
    "link": "#/drug/lactulose",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025", "guide"]
   },
   {
    "formulary": "ANTI-HAEMORRHOIDAL",
    "formulation": "Anti-haemorrhoidal ointment with applicator (15g) tube (beclomethasone 0.025% W/W, Phenylephrine 0.1% w/w & Lidocaine 2.5% W/W)",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Haemorrhoids: apply twice daily and after each stool, for up to 7 days", "calc": null},
    "note": "Stocked from PHC.",
    "link": null,
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "neml2025"]
   },
   {
    "formulary": "LIGNOCAINE",
    "formulation": "Lignocaine 2% gel (30g) tube",
    "classes": [],
    "role": "alternative",
    "dose": {"text": "Fissure: apply just before passing stool, for a short time", "calc": null},
    "note": "Not better after 8 weeks: refer to a surgeon.",
    "link": "#/drug/lignocaine_gel",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["stg2024", "guide", "neml2025"]
   },
   {
    "formulary": "SENNA",
    "formulation": "Senna 15mg tablet",
    "classes": [],
    "role": "avoid",
    "dose": {"text": "Not while there is bleeding from the rectum", "calc": null},
    "note": "The NEMF lists rectal bleeding as a contraindication, although STG 2024 suggests it for a fissure.",
    "link": "#/drug/senna",
    "avoidIn": {"pregnancy": null, "breastfeeding": null, "minAgeY": null},
    "renal": [],
    "sources": ["neml2025"]
   }
  ],
  "noFirstLineVerdict": "Fibre, plenty of fluids and warm sitz baths come first; most settle with these.",
  "sources": ["stg2024", "guide"],
  "short": "Haemorrhoids or anal fissure",
  "weights": {"diarrhoea-vomiting": 0.3, "abdominal-pain": 0.2, "fever": -1, "rash-itch": 0.2},
  "signs": [],
  "look": [
   {"sys": "abdomen", "text": "Part the buttocks: split, haemorrhoids, lump"}
  ],
  "first": [],
  "avoid": null,
  "against": [
   "melaena",
   "melena",
   "malena",
   "black stool",
   "black stools",
   "black motion",
   "black motions",
   "tarry stool",
   "tarry stools",
   "black tarry"
  ],
  "finds": [
   ["fissure", 3],
   ["piles", 3],
   ["red-blood", 2]
  ]
 }
});
