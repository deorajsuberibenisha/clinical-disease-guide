OPD_DATA.add("ddx", {
 "burning-mouth": {
  "name": "Burning mouth syndrome",
  "page": "burning-mouth-syndrome",
  "ask": [
   "Burns daily for months, tongue looks normal?",
   "Woman after the menopause?",
   "Low mood, fear of cancer?",
   "Dry mouth, diabetes, an ACE inhibitor?"
  ],
  "exam": ["mouth-ears"],
  "tests": [
   {"test": "rbs", "supports": "", "against": ""},
   {"test": "cbc", "supports": "", "against": ""},
   {"test": "ferritin", "supports": "", "against": ""},
   {"test": "tsh", "supports": "", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "A diagnosis only once candidiasis, iron, B12, diabetes and a dry mouth are excluded. Explain: real, common, no cancer. No spicy food, sips of water.",
  "sources": ["guide", "murtagh-ch60"],
  "short": "Burning mouth syndrome",
  "weights": {"mouth": 0.3},
  "signs": [],
  "look": [
   {"sys": "ent", "text": "Looks normal"}
  ],
  "first": [
   {"test": "cbc", "when": null},
   {"test": "rbs", "when": null}
  ],
  "avoid": null,
  "finds": [
   ["pallor", 1]
  ],
  "often": "the mouth looks normal; look for a pale tongue, Candida and hyperglycaemia"
 }
});
