OPD_DATA.add("ddx", {
 "leprosy": {
  "name": "Leprosy",
  "page": "leprosy",
  "ask": [
   "Can the patient feel cotton wool in the patch? Compare with normal skin.",
   "How long? Leprosy patches grow over months and do not itch.",
   "Numb or weak hands or feet, painless burns, dry cracked palms?",
   "Someone in the family or village treated for it?",
   "New red swollen patches, painful nerves, weakness in days? A reaction: refer today."
  ],
  "exam": ["rash", "skin-nerves", "hands", "eyes"],
  "tests": [
   {
    "test": "slit-skin-smear",
    "supports": "Ear lobes, forehead and two patches",
    "against": "A negative smear does not rule it out"
   },
   {"test": "skin-biopsy", "supports": "When not sure", "against": ""},
   {"test": "cbc", "supports": "Before treatment", "against": ""},
   {"test": "lft", "supports": "Before treatment", "against": ""}
  ],
  "treatment": [],
  "noFirstLineVerdict": "Refer to the leprosy programme, which starts MDT (6 months for up to 5 patches, 12 months for more). It is free. It can be cured, and it does not spread once treatment has begun. Look at everyone in the household. Protect numb hands and feet; no touching hot pots without a cloth.",
  "sources": ["stg2024", "guide"],
  "short": "Leprosy",
  "weights": {"rash-itch": 0.4, "nose": 0.1, "limb-weakness": 1.1},
  "signs": [
   "leprosy",
   "hansens disease",
   "hansen",
   "numb patch",
   "numb patches",
   "thick ulnar nerve",
   "thickened ulnar nerve",
   "thick nerve",
   "thick nerves",
   "thickened nerve",
   "thickened nerves",
   "nerve thickening",
   "no feeling in the patch",
   "loss of sensation in the patch",
   "no sensation in the patch"
  ],
  "look": [
   {"sys": "cns", "text": "Cotton wool in the patch; ulnar, peroneal and ear nerves thick or sore"},
   {"sys": "skin", "text": "Pale or coppery, dry, no sweat, hair lost"}
  ],
  "first": [
   {"test": "slit-skin-smear", "when": "suspected"}
  ],
  "avoid": null,
  "against": ["itchy", "itching"],
  "act": {
   "text": "Numb pale patch or a thick, painful nerve, with a weak hand, foot or eyelid: leprosy with the nerve in danger. Test power and feeling today, ring the leprosy programme, refer this week",
   "words": [],
   "all": [
    [
     "numb patch",
     "pale patch",
     "white patch",
     "patch without feeling",
     "patch with no feeling",
     "patch on skin",
     "skin patch",
     "patches on skin",
     "leprosy",
     "hansen",
     "hansens",
     "thick nerve",
     "thickened nerve",
     "painless burn",
     "painless burns"
    ]
   ],
   "sites": ["feet", "hand", "leg", "limb", "drop", "waste", "face"],
   "only": {
    "complaints": ["limb-weakness"]
   },
   "more": []
  },
  "finds": [
   ["patch-numb", 3],
   ["nerve-thick", 3],
   ["pale-numb", 3],
   ["glove", 1]
  ]
 }
});
