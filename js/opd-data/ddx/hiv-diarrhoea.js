OPD_DATA.add("ddx", {
 "hiv-diarrhoea": {
  "name": "HIV-related diarrhoea",
  "page": "hiv-adult",
  "ask": [
   "Loose stools for a month, with weight loss, fever or mouth thrush?",
   "Ever tested for HIV? A partner with HIV? On treatment, and not missing doses?",
   "TB, shingles or repeated pneumonia?"
  ],
  "exam": ["general", "hydration", "mouth-ears", "nodes", "skin", "abdomen"],
  "tests": [
   {
    "test": "hiv-rapid",
    "supports": "Offer it to everyone with diarrhoea for over 2 weeks, TB or weight loss",
    "against": "Repeat in 3 months if there was a recent risk"
   },
   {"test": "stool-re", "supports": "On 3 days: Giardia, amoebae, worms; ask for Cryptosporidium", "against": ""},
   {"test": "cbc", "supports": "Anaemia, low lymphocytes", "against": ""},
   {"test": "cxr", "supports": "TB", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Test today. If positive: treat dehydration, look for TB, and start HIV treatment through the national programme.",
  "sources": ["guide", "murtagh-ch34"],
  "short": "HIV-related diarrhoea",
  "weights": {"diarrhoea-vomiting": 0.4, "abdominal-pain": 0.2, "fever": 0.8},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Thrush"},
   {"sys": "nodes", "text": "Swollen nodes"},
   {"sys": "skin", "text": "Shingles scars, itchy rash"},
   {"sys": "general", "text": "Weight loss"}
  ],
  "first": [
   {"test": "hiv-rapid", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["white-patches", 3],
   ["wasted", 2],
   ["all-nodes", 2],
   ["vesicles-band", 1]
  ]
 }
});
