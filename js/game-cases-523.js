/* Clinical Quest cases, set 523 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: genes, glands and hidden causes.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "blood-on-a-small-dress-4f",
   "chapter": "fibrous-dysplasia",
   "chapterTitle": "Fibrous dysplasia and McCune–Albright syndrome",
   "title": "Blood on a small dress",
   "teaser": "A four-year-old girl has blood in her underwear. Everyone thinks of the worst, and rightly checks for it. Then the nurse sees a large brown patch with a ragged edge, and that she limps.",
   "specialty": "Paediatrics / Hormones",
   "hue": 28,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Coast of Maine",
   "diagnosis": "McCune–Albright syndrome (fibrous dysplasia)",
   "patient": "Girl, 4 years, 19 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Temp": "36.7 °C",
    "Pulse": "122",
    "BP": "102/62",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "One small error in some of her cells turns glands on and softens bones. Whoever treats only the bleeding misses four other dangers."
   },
   "objectives": [
    {
     "t": "Protect the child, and still think of illness",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Join skin, bone and hormones",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Search for the silent companions",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>She has <b>bled for two days, like a period</b>. Her <b>breasts have been growing for months, and she limps</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Calmly, first with the mother, then a trained person with the child: bleeding, pain, somebody hurt her?, object put in; breasts, growth, clothes and shoes; tablets or creams in the house (pill, oestrogen); limping, broken bones; sweating, sleep, restless; sight, hearing",
       "a": "<b>No hint of abuse; no hormone creams; grew 9 cm in a year; broke her thigh at three 'by jumping'; sweats, never sits still.</b>",
       "k": "key",
       "min": 1,
       "why": "Growth, broken bone, restless: three threads which belong together.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "With mother present, gently, outside only: injury?; breasts; whole skin; legs, gait, face symmetrical; neck, pulse, height",
       "a": "<b>No injury; breasts stage 3; a brown patch on the back, stops at the midline, ragged like a coastline; right leg shorter; left cheek fuller; pulse 122 in sleep, too.</b>",
       "k": "key",
       "min": 1,
       "why": "Neurofibromatosis: many patches with SMOOTH edges. Here: large, ragged, on one side.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Oestradiol; LH, FSH",
       "tier": 1,
       "tat": 15,
       "a": "<b>Oestradiol high; LH and FSH almost zero.</b>",
       "k": "key",
       "why": "The ovary works by ITSELF, without an order from the brain.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the belly",
       "tier": 1,
       "tat": 20,
       "a": "<b>Cyst of 3.5 cm on one ovary; womb grown.</b>",
       "k": "key",
       "why": "It makes the hormone in bursts. It usually goes by itself: do NOT cut the ovary out.",
       "sec": "invest"
      },
      {
       "t": "TSH, fT4, phosphate, ALP, IGF-1",
       "tier": 1,
       "tat": 15,
       "a": "<b>TSH under 0.01, fT4 high; phosphate 0.8 mmol/L (low for her age); ALP high; IGF-1 normal.</b>",
       "k": "key",
       "why": "Two more silent companions: thyroid and loss of phosphate.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the thigh; bone scan",
       "tier": 2,
       "tat": 30,
       "a": "<b>Bone like frosted glass, bent; several places, also cheek bone.</b>",
       "k": "key",
       "why": "The place where it broke is no healthy bone.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First thought",
     "q": "A four-year-old bleeds from below. What do you think of first, and how do you act?",
     "sec": "scenarios",
     "teach": "Always: injury/abuse (trained team, protection), foreign body, infection, tumour, bladder/urethra, early puberty. Look OUTSIDE only; inside only under anaesthesia. Both can be true.",
     "options": [
      {
       "t": "Consider abuse seriously and gently with a trained team, and at the same time look for an illness: breasts, growth, skin",
       "ok": true,
       "why": "One does not exclude the other, and neither may be missed.",
       "ref": "Fibrous dysplasia chapter, scenarios; child protection STANDARD"
      },
      {
       "t": "She has her period, that happens",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At four it is never normal."
      },
      {
       "t": "Accuse the father in the corridor",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It destroys a family, and proves nothing."
      },
      {
       "t": "Examine her inside, held down by three people",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It would be a second injury."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Put together",
     "q": "Ragged brown patch, bone like frosted glass, puberty at four. What connects these three?",
     "sec": "glance",
     "teach": "Mosaic change (GNAS) after conception: some cells are 'always on': skin pigment, bone, glands. Not inherited. Triad = McCune–Albright.",
     "options": [
      {
       "t": "One change in some of her cells, which leaves skin, bone and glands 'switched on'",
       "ok": true,
       "why": "It arose in the womb by chance: nobody is to blame.",
       "ref": "Fibrous dysplasia chapter, glance and scenarios; mechanism STANDARD"
      },
      {
       "t": "Three misfortunes by chance",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "One disease is likelier than three."
      },
      {
       "t": "Too much meat in the diet",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It makes no ragged patches."
      },
      {
       "t": "Neurofibromatosis",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Its patches are smooth and many."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The companions",
     "q": "Which silent companions must you actively look for?",
     "sec": "invest",
     "teach": "Thyroid (over-active), phosphate loss (rickets, breaks), growth hormone (face grows, sight at risk), cortisol (babies). All treatable. Eyes + ears if the skull is involved.",
     "options": [
      {
       "t": "Thyroid, phosphate, growth hormone, and with babies cortisol. If the skull is involved, eyes and ears too",
       "ok": true,
       "why": "Each of them makes bones and life harder, and each can be treated.",
       "ref": "Fibrous dysplasia chapter, glance, invest and pearls; cortisol STANDARD"
      },
      {
       "t": "None: the bleeding is the problem",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It will be over in a week, the thyroid will not."
      },
      {
       "t": "Only vitamin C",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Vitamin C plays no part here."
      },
      {
       "t": "Biopsy of all bones",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The picture is typical, and each hole weakens the bone."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The puberty",
     "q": "Which treatment slows her early puberty?",
     "sec": "manage",
     "teach": "The ovary acts alone: the usual brain-hormone injection (GnRH analogue) does NOT work here (only later, if the brain joins in). Letrozole (aromatase blocker) by specialist. Cyst: wait.",
     "options": [
      {
       "t": "Letrozole from a specialist, as it blocks the making of oestrogen. The usual monthly injection does not help here",
       "ok": true,
       "why": "The injection silences the brain, but it is not the brain that is calling.",
       "ref": "Fibrous dysplasia chapter, manage; why GnRH fails STANDARD"
      },
      {
       "t": "Remove the ovary with the cyst",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The cyst goes, and she needs the ovary."
      },
      {
       "t": "The pill, to regulate it",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It gives her even more oestrogen."
      },
      {
       "t": "Nothing, she will be tall",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She stops growing too early, and stays small."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bones and life",
     "multi": true,
     "q": "What do you plan for bones, head and daily life? Select all.",
     "sec": "manage",
     "teach": "Phosphate + calcitriol. Break/bent: rod INSIDE the bone, not plates. Pain: bisphosphonate (does not stop progress). Skull: check sight, NO preventive nerve operation. Swimming yes, jumping sports no. No radiation: cancer risk.",
     "options": [
      {
       "t": "Phosphate and calcitriol for the losses, with checks",
       "ok": true,
       "why": "Bone without phosphate stays soft.",
       "ref": "Fibrous dysplasia chapter, manage and pearls"
      },
      {
       "t": "If a bone breaks or bends: a rod inside the bone, by an experienced surgeon",
       "ok": true,
       "why": "It carries from within, all along the bone.",
       "ref": "Fibrous dysplasia chapter, manage"
      },
      {
       "t": "Test sight regularly, but no preventive operation on the optic nerve",
       "ok": true,
       "why": "The operation itself can blind her.",
       "ref": "Fibrous dysplasia chapter, manage, scenarios and pearls"
      },
      {
       "t": "Radiate the bones",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It can turn them into cancer."
      },
      {
       "t": "Keep her in bed so that nothing breaks",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Bones and child need movement."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Early puberty + ragged brown patch + weak bone: one disease.</b></li><li>Protect the child, and look for illness: both.</li><li>Look for thyroid, phosphate, growth hormone.</li><li>No ovary operation, no radiation, no preventive nerve surgery.</li></ul>"
  });

  add({
   "id": "his-father-went-silent-at-55-45m",
   "chapter": "cadasil",
   "chapterTitle": "CADASIL (hereditary small-vessel disease of the brain)",
   "title": "His father grew silent at 55",
   "teaser": "A stroke at 45, without high pressure, sugar or smoke. 'Bad luck.' Then his wife says: 'His father was just the same, and his grandmother.' On the MRI white spots are where they are rarely found.",
   "specialty": "Neurology / Genetics",
   "hue": 246,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The White Temples",
   "diagnosis": "CADASIL (NOTCH3)",
   "patient": "Man, 45 years, 69 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "124/78",
    "Pulse": "70",
    "SpO2": "98%",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The usual reflex, ever stronger blood thinners, can lead to bleeding in this brain."
   },
   "objectives": [
    {
     "t": "Read a stroke through the family",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise the picture that gives it away",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the treatment that does not harm",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>Since waking up <b>his right arm and leg have been weak, speech slurred</b>. Since he was thirty he has had <b>migraines with zigzag lines</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Family tree: stroke, dementia, migraine, depression, age; migraine: aura, since when; mood, drive, memory, work; pressure, smoking, drugs; earlier small strokes; skin, kidney, pain in the hands, hearing, sugar",
       "a": "<b>Father: strokes from 47, silent and lost at 55, dead at 62; grandmother alike; one sister with migraine aura; for two years without drive.</b>",
       "k": "key",
       "min": 1,
       "why": "Each generation, men and women: dominant.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Arm, leg, face, sensation, speech, gait; memory, planning; skin, eyes; pressure in both arms; heart",
       "a": "<b>Weakness of the right face, arm and leg alike, sensation normal; slow in planning tasks; otherwise healthy.</b>",
       "k": "key",
       "min": 1,
       "why": "Pure weakness: a tiny stroke in the depth.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of the brain",
       "tier": 1,
       "tat": 30,
       "a": "<b>Fresh small stroke in the depth. White changes ALSO at the front tips of both temples and in the outer capsule; seven microbleeds.</b>",
       "k": "key",
       "why": "With high pressure the temple tips usually stay free.",
       "sec": "invest"
      },
      {
       "t": "Glucose, fats, ECG, neck vessels, heart ultrasound",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "The common causes must be looked for all the same.",
       "sec": "invest"
      },
      {
       "t": "Gene NOTCH3, after counselling",
       "tier": 2,
       "tat": 20,
       "a": "<b>Typical change.</b>",
       "k": "key",
       "why": "It proves it. If unclear: skin sample with an electron microscope.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family",
     "q": "Stroke at 45 with no risk factors, father and grandmother alike, migraine with aura. What do you think of?",
     "sec": "glance",
     "teach": "CADASIL: migraine aura ~30 → small strokes 40–60 → mood, slowness, dementia. Inherited, 50%. Others: Fabry, vasculitis, MELAS, clotting, dissection.",
     "options": [
      {
       "t": "An inherited disease of the smallest brain vessels",
       "ok": true,
       "why": "The family has been telling the diagnosis for three generations.",
       "ref": "CADASIL chapter, glance, presentation and scenarios"
      },
      {
       "t": "Coincidence",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Three generations are no coincidence."
      },
      {
       "t": "Multiple sclerosis",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "A frequent error, because of the white spots."
      },
      {
       "t": "Too much stress",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Stress does not make small strokes at the temple tips."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The picture",
     "q": "Which place on the MRI points to it most clearly?",
     "sec": "invest",
     "teach": "Front tips of the TEMPLES + outer capsule. MS: around the ventricles, bar (corpus callosum), spinal cord, takes up contrast. High pressure: depth, pons.",
     "options": [
      {
       "t": "White changes at the front tips of both temples and in the outer capsule",
       "ok": true,
       "why": "Whoever knows this place sees it at a glance.",
       "ref": "CADASIL chapter, glance, invest and pearls"
      },
      {
       "t": "A single large area in the territory of one great artery",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would be a clot from the heart or neck."
      },
      {
       "t": "Spots in the spinal cord",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "They would speak for multiple sclerosis."
      },
      {
       "t": "The size of the skull",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It tells you nothing here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "Seven microbleeds, fresh small stroke, too late for clot-dissolving. What do you give long-term?",
     "sec": "manage",
     "teach": "ONE platelet drug: aspirin 75–100 mg OR clopidogrel 75 mg. No long double therapy, no warfarin without a strong reason (e.g. AF: decide singly). Pressure well controlled, no smoke, statin if indicated.",
     "options": [
      {
       "t": "One platelet drug alone, strict control of pressure, no smoking",
       "ok": true,
       "why": "In a brain that leaks, more is not better.",
       "ref": "CADASIL chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Warfarin for life",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "With microbleeds the danger of a large bleed grows."
      },
      {
       "t": "Aspirin, clopidogrel and apixaban together",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would invite the bleeding."
      },
      {
       "t": "Prednisolone, against the white spots",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is not an inflammation."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No drive",
     "q": "His wife: 'He sits there and doesn't talk. He is lazy.' What do you answer?",
     "sec": "manage",
     "teach": "Loss of drive (apathy) and depression are PART of the disease, treatable: ask about suicide; fluoxetine/talk therapy, day plan, movement. No cure exists for the disease itself: say so honestly.",
     "options": [
      {
       "t": "'It is part of the illness, not laziness.' Look for depression, treat it, and structure the day",
       "ok": true,
       "why": "She breathes out: for two years she had been angry.",
       "ref": "CADASIL chapter, glance, manage and drugs; screening STANDARD"
      },
      {
       "t": "'You must push him harder'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He would like to, but he can't."
      },
      {
       "t": "Diazepam",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It makes him slower, and he could fall."
      },
      {
       "t": "A marriage adviser is enough",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The cause lies in the white matter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The children",
     "multi": true,
     "q": "He has a son of 11 and a sister of 38. What is right? Select all.",
     "sec": "scenarios",
     "teach": "Each child 50%. Test healthy people only as ADULTS, voluntary, counselling before + after. NEVER test healthy children. Everyone may live healthily: pressure, no smoke. Sister, migraine: counselling; pregnancy: watch.",
     "options": [
      {
       "t": "Offer his sister genetic counselling. She decides whether she wants to know",
       "ok": true,
       "why": "There is also a right not to know.",
       "ref": "CADASIL chapter, Bhutan note, populations and scenarios"
      },
      {
       "t": "Do not test the son now: he can decide for himself as an adult",
       "ok": true,
       "why": "Today it would bring him only fear.",
       "ref": "CADASIL chapter, populations and pearls"
      },
      {
       "t": "For all: no smoking, watch the blood pressure",
       "ok": true,
       "why": "Even with the gene it can come later and milder.",
       "ref": "CADASIL chapter, manage; effect STANDARD"
      },
      {
       "t": "Test the son in secret",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He would carry this burden without having asked for it."
      },
      {
       "t": "Tell the school",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is nobody's business but the family's."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young stroke, no risk factors, family with stroke and dementia: think of the genes.</b></li><li>White temple tips on the MRI, migraine aura since thirty.</li><li>One platelet drug, good pressure, no routine warfarin.</li><li>Do not test healthy children.</li></ul>"
  });

  add({
   "id": "first-one-eye-then-the-other-22m",
   "chapter": "leber-hereditary-optic-neuropathy",
   "chapterTitle": "Leber hereditary optic neuropathy (LHON)",
   "title": "First one eye, then the other",
   "teaser": "A 22-year-old driver sees a grey hole in the middle of every face. No pain. 'Inflammation: steroids.' After seven weeks the second eye goes the same way. Nobody has asked about his mother's brothers.",
   "specialty": "Eye medicine / Genetics",
   "hue": 268,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Mother's Line",
   "diagnosis": "Leber hereditary optic neuropathy",
   "patient": "Man, 22 years, 60 kg",
   "setting": "National referral hospital eye clinic",
   "vitals": {
    "BP": "118/72",
    "Pulse": "74",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "There is a short window for treatment, and every cigarette may cost him more nerve fibres, and his healthy brothers as well."
   },
   "objectives": [
    {
     "t": "Separate the painless from the painful",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask along the mother's line",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Use the window, and stay honest",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>His <b>right eye went grey in the middle nine weeks ago, his left two weeks ago</b>. <b>It never hurt.</b> He smokes and drinks at the weekend.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Pain on moving the eye?; pace; colours; one after the other?; ethambutol, methanol, home-brewed spirits; vitamin B12, food; smoking, alcohol; MOTHER'S side: blind uncles, brothers; numbness, weakness; heart stumbling",
       "a": "<b>Never pain; red looks brown; no TB drugs; home-brewed at weekends; two of his mother's brothers 'went blind as young men'.</b>",
       "k": "key",
       "min": 1,
       "why": "This disease comes only through mothers, and mostly hits sons.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vision each eye, colour plates, pupils (swinging light), field, back of the eye",
       "a": "<b>Right 1/60, left 6/36; colour plates almost none; pupils still react astonishingly well; hole in the centre; disc a little red and swollen, fine curly vessels.</b>",
       "k": "key",
       "min": 1,
       "why": "So blind, and yet a good pupil: a rare and valuable clue.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "MRI of brain and eye nerves with contrast",
       "tier": 1,
       "tat": 30,
       "a": "<b>No inflammation, nothing pressing.</b>",
       "k": "key",
       "why": "Tumour and optic neuritis must be excluded.",
       "sec": "invest"
      },
      {
       "t": "Vitamin B12, folate, kidney, syphilis, HIV",
       "tier": 1,
       "tat": 15,
       "a": "<b>All normal.</b>",
       "k": "key",
       "why": "Treatable look-alikes first.",
       "sec": "invest"
      },
      {
       "t": "Gene test from blood: the three common changes",
       "tier": 2,
       "tat": 20,
       "a": "<b>m.11778G>A.</b>",
       "k": "key",
       "why": "The most common of the three; sight rarely returns with it by itself.",
       "sec": "invest"
      },
      {
       "t": "Layer picture of the nerve (OCT)",
       "tier": 1,
       "tat": 10,
       "a": "<b>Swollen right and left; thinning begins on the right.</b>",
       "k": "key",
       "why": "The baseline for all that follows.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Rhythm disorders may occur with it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Painless",
     "q": "What speaks against an ordinary optic nerve inflammation?",
     "sec": "ddx",
     "teach": "Optic neuritis: PAIN on moving, one eye, mostly women, MRI lights up, recovers in weeks. LHON: no pain, 2nd eye after weeks–months, mostly young men, does not recover.",
     "options": [
      {
       "t": "No pain, the second eye follows after weeks, a young man, MRI without inflammation",
       "ok": true,
       "why": "The missing pain is the loudest sign.",
       "ref": "LHON chapter, glance, presentation and pearls"
      },
      {
       "t": "That he is a driver",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "The job does not decide it."
      },
      {
       "t": "That the disc is red",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "A red disc can be seen in both."
      },
      {
       "t": "Nothing: give steroids for months",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They do nothing here, and cost time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look-alikes",
     "q": "Home-brewed alcohol, tobacco, poor food. Which treatable causes do you exclude at once?",
     "sec": "ddx",
     "teach": "Methanol (within hours, acid blood!), B12/folate/copper/thiamine lack, ETHAMBUTOL, tumour. Give B12 if in doubt. LHON can be triggered by alcohol/smoke: both can be true.",
     "options": [
      {
       "t": "Methanol, lack of B12 and folate, ethambutol, and pressure from a tumour",
       "ok": true,
       "why": "For these there is a cure, if one thinks of them.",
       "ref": "LHON chapter, ddx and invest; list STANDARD"
      },
      {
       "t": "None: a family with blind uncles proves it",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "An uncle does not protect from a lack of B12."
      },
      {
       "t": "Only need of glasses",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Glasses do not fill a hole in the centre."
      },
      {
       "t": "Cataract",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "His lens is perfectly clear."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The window",
     "q": "The test is positive. What can be done, and when?",
     "sec": "manage",
     "teach": "Idebenone 900 mg/day (300 × 3), as EARLY as possible, benefit mostly within the first year; at least 24 weeks to judge. Expensive, from abroad. Honest: helps some, not all.",
     "options": [
      {
       "t": "Start idebenone as early as possible, and say honestly that it helps some and not all",
       "ok": true,
       "why": "The left eye has been ill for only two weeks.",
       "ref": "LHON chapter, glance, manage, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Wait for a year, perhaps it returns by itself",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Then the window is closed."
      },
      {
       "t": "Methylprednisolone a second time",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It has not worked the first time."
      },
      {
       "t": "Operate on the nerve",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "No operation can help a cell without power."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cigarettes",
     "q": "He says: 'I can't see any more anyway, so let me smoke.' What do you say?",
     "sec": "glance",
     "teach": "Smoke + binge drinking = most important triggers one can change: for the rest of his nerve fibres, and for carriers among relatives. Also avoid ethambutol; tell doctors.",
     "options": [
      {
       "t": "'What is left is worth protecting. And your brothers will see whether you stop'",
       "ok": true,
       "why": "He puts the packet on the table.",
       "ref": "LHON chapter, glance, Bhutan note and manage; wording STANDARD"
      },
      {
       "t": "'You are right, it does not matter'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It takes away the last thing he can influence."
      },
      {
       "t": "'It is your own fault'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is a change that he was born with."
      },
      {
       "t": "Say nothing",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Nobody else will say it to him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Family and life",
     "multi": true,
     "q": "What do you explain, and what do you organise? Select all.",
     "sec": "populations",
     "teach": "Mothers pass it to ALL children; only a part fall ill (more sons). A MAN never passes it on: his children are safe. Relatives: no smoke, little alcohol. Low-vision aids, phone with voice, new training, no driving, ask about mood.",
     "options": [
      {
       "t": "His own children will not get it: only mothers pass it on",
       "ok": true,
       "why": "It is the first good news in nine weeks.",
       "ref": "LHON chapter, glance (maternal); STANDARD"
      },
      {
       "t": "Brothers, sisters and his mother's relatives: do not smoke, drink little, and come at once if sight goes grey",
       "ok": true,
       "why": "For them it is still in time.",
       "ref": "LHON chapter, manage, populations and scenarios"
      },
      {
       "t": "Low-vision aids, a talking phone, retraining. Ask how he is coping",
       "ok": true,
       "why": "He keeps side vision: he can walk, work and love.",
       "ref": "LHON chapter, Bhutan note and manage; mood STANDARD"
      },
      {
       "t": "He can go on driving, slowly",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He does not see the child in the middle of the road."
      },
      {
       "t": "Tell his sister that she must not have children",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is her decision, after good advice."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Painless loss of the centre, first one eye, weeks later the other: ask about the mother's line.</b></li><li>Exclude methanol, lack of B12, ethambutol and tumour.</li><li>Idebenone early; no smoke, little alcohol, relatives too.</li><li>A man does not pass it on.</li></ul>"
  });

  add({
   "id": "the-spray-against-hay-fever-38m",
   "chapter": "central-serous-chorioretinopathy",
   "chapterTitle": "Central serous chorioretinopathy (CSCR)",
   "title": "A bubble behind the retina",
   "teaser": "For ten days straight lines have been bending, and with his right eye everything is smaller. 'Inflammation: we'll inject cortisone.' It would be exactly the wrong thing. Ask him about his nose.",
   "specialty": "Eye medicine",
   "hue": 44,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Hidden Steroid",
   "diagnosis": "Central serous chorioretinopathy from hidden steroid",
   "patient": "Man, 38 years, 72 kg",
   "setting": "Regional hospital eye clinic",
   "vitals": {
    "BP": "142/88",
    "Pulse": "82",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Most heal by themselves, if one leaves out ONE thing. If one gives it, sight can be lost for good."
   },
   "objectives": [
    {
     "t": "Ask about steroid in every form",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the bubble",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Have the courage to wait, and know when not to",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>A tax officer before the year's end, sleeping four hours. <b>With his right eye, a grey coin lies over the middle, and door frames are bent.</b></p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablets, spray in the NOSE, inhaler, skin cream, joint injection, herbal powder, 'strength' injections; sleep, stress, snoring; pain, flashes, injury; earlier; age; pregnancy; stomach",
       "a": "<b>Steroid nose spray twice daily for six months, a 'whitening cream' for the face, and a joint injection four weeks ago; snores.</b>",
       "k": "key",
       "min": 1,
       "why": "Three sources. He mentioned none: 'You asked about TABLETS.'",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Vision, also with a weak plus lens; Amsler grid; pupils; back of the eye with a wide pupil",
       "a": "<b>6/12, with +1 lens 6/7.5; lines bulge; pupils normal; round, clear blister over the centre, no blood.</b>",
       "k": "key",
       "min": 1,
       "why": "A plus lens helps: the retina has moved forward.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Layer picture (OCT) of both eyes",
       "tier": 1,
       "tat": 10,
       "a": "<b>Clear fluid under the retina, thick vessel layer beneath. Left: thick too.</b>",
       "k": "key",
       "why": "It shows the bubble in seconds, and later that it is shrinking.",
       "sec": "invest"
      },
      {
       "t": "Dye picture, if unclear or lasting",
       "tier": 2,
       "tat": 20,
       "a": "<b>One leaking point, like smoke from a chimney.</b>",
       "k": "key",
       "why": "In people over 50 it also finds new vessels which need injections.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Which question decides here?",
     "sec": "pearls",
     "teach": "'Do you use ANYTHING with cortisone: nose spray, inhaler, cream, injection into joint/back, herbal or fitness product?' ALL forms can trigger it.",
     "options": [
      {
       "t": "'Do you use anything with cortisone: nose spray, inhaler, cream, an injection, a powder?'",
       "ok": true,
       "why": "Hardly anybody counts a nose spray as a drug.",
       "ref": "CSCR chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "'Do you eat carrots?'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "They do not dry up a bubble."
      },
      {
       "t": "'Do you look at the phone too much?'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It tires the eyes, but makes no blister."
      },
      {
       "t": "None: the picture is enough",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Then the spray goes on, and so does the bubble."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The injection",
     "q": "A colleague has the cortisone injection ready, 'against the inflammation'. What do you say?",
     "sec": "pearls",
     "teach": "NOT an inflammation: fluid leaks from the thick vessel layer. Steroid = worse, can last for months and scar. Vogt–Koyanagi–Harada (both eyes, headache, ears) does need steroid: tell apart!",
     "options": [
      {
       "t": "Stop. It is no inflammation, and cortisone is what feeds it",
       "ok": true,
       "why": "One raised hand saves an eye.",
       "ref": "CSCR chapter, glance, manage and pearls; VKH contrast STANDARD"
      },
      {
       "t": "Yes, better too early than too late",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With cortisone the bubble would grow."
      },
      {
       "t": "Tablets instead of the injection",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is the same poison by another way."
      },
      {
       "t": "Half the dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Half of a wrong thing is still wrong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What do you do",
     "q": "First time, 6/12, since ten days. What is the plan?",
     "sec": "manage",
     "teach": "Leave out spray + cream (allergy: antihistamine/salt water instead). If steroid is vital (transplant, asthma): NEVER stop alone, talk to the prescriber. Wait 3–4 months, OCT every 4–6 weeks, sleep, snoring check.",
     "options": [
      {
       "t": "Leave out spray and cream, sleep, and check with a new picture in some weeks. Most heal within three to four months",
       "ok": true,
       "why": "Waiting is a treatment here, if one explains it.",
       "ref": "CSCR chapter, glance, manage and scenarios; intervals STANDARD"
      },
      {
       "t": "Laser today into the centre",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would burn the place he reads with."
      },
      {
       "t": "Injections into the eye every month",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "There are no new vessels for them to act on."
      },
      {
       "t": "He need not come again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "If it stays, there comes a moment to act."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Five months",
     "q": "Another patient: the fluid is still there after five months. What now?",
     "sec": "manage",
     "teach": "Over 3–4 months, or coming back: half-dose photodynamic therapy (light + verteporfin): best evidence. Leak away from the centre: gentle laser. New vessels: anti-VEGF.",
     "options": [
      {
       "t": "Refer for half-dose light treatment (photodynamic therapy)",
       "ok": true,
       "why": "Now the retina is starving over the bubble.",
       "ref": "CSCR chapter, glance, manage and scenarios"
      },
      {
       "t": "Wait for five more months",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Sight cells die off meanwhile."
      },
      {
       "t": "Eplerenone for years",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "A large trial found no benefit from it."
      },
      {
       "t": "Prednisolone 60 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would double the bubble."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who else",
     "multi": true,
     "q": "Which statements are correct? Select all.",
     "sec": "populations",
     "teach": "Over 50–60: first exclude wet macular degeneration (needs injections soon). Pregnancy: mostly gone after birth. Need steroid for transplant etc.: lowest dose. Warn: comes back in up to about half: Amsler grid at home.",
     "options": [
      {
       "t": "At 62 with such fluid: first look for new vessels, since these need injections soon",
       "ok": true,
       "why": "The same bubble, another disease.",
       "ref": "CSCR chapter, ddx, scenarios and pearls"
      },
      {
       "t": "A pregnant woman: usually it goes away after the birth",
       "ok": true,
       "why": "So one can watch and wait calmly.",
       "ref": "CSCR chapter, populations"
      },
      {
       "t": "A man with a new kidney must not stop his steroid by himself: talk to the transplant team",
       "ok": true,
       "why": "The eye is important, the kidney too.",
       "ref": "CSCR chapter, manage and populations"
      },
      {
       "t": "After healing he may use the spray again",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It would be an invitation for the next one."
      },
      {
       "t": "Whitening creams are harmless",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Many contain strong cortisone, without saying so."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Bent lines in a tired man of forty: ask about cortisone in EVERY form.</b></li><li>It is not an inflammation: no steroid.</li><li>Leave out the trigger, wait 3–4 months with checks.</li><li>After that light treatment. Over 50: exclude new vessels.</li></ul>"
  });

  add({
   "id": "the-needle-that-found-nothing-44m",
   "chapter": "castleman-disease",
   "chapterTitle": "Castleman disease",
   "title": "'Reactive', said the needle, three times",
   "teaser": "Fever, night sweats, lumps in every corner. Three times a thin needle was put in, three times: 'reactive lymph node'. For five months he has had TB tablets on trial. What the needle cannot see is the architecture.",
   "specialty": "Medicine / Haematology",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Take the Whole Node",
   "diagnosis": "Multicentric Castleman disease with HHV-8 and HIV",
   "patient": "Man, 44 years, 52 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.1 °C",
    "Pulse": "114",
    "BP": "98/60",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In a strong wave his organs can fail within days. And a second disease lies beneath, which nobody has tested him for."
   },
   "objectives": [
    {
     "t": "Ask for the right piece of tissue",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do the test that belongs to every such lump",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat by type, not by guess",
     "stages": [
      7
     ]
    }
   ],
   "pitfalls": [
    {
     "id": "miss",
     "t": "Missing the diagnosis or danger sign."
    },
    {
     "id": "drug",
     "t": "Unsafe drug or dose."
    },
    {
     "id": "delay",
     "t": "Delaying essential care."
    }
   ],
   "intro": "<p>The <b>fever comes in waves of a week</b>. In between he is almost well. He has <b>lost twelve kilos and his legs are swollen</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever: in waves?; sweat, weight; lumps since when; TB contact, what have the tablets changed; HIV test ever?; skin: purple spots; numb feet; swelling, breath; cats, rash, joints; drugs",
       "a": "<b>Waves of 5–8 days, every three weeks; TB tablets: no effect; 'nobody has asked me about HIV'; two purple spots on the sole.</b>",
       "k": "key",
       "min": 1,
       "why": "Purple spots: a second disease through the same virus.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "exam",
     "q": "Examine.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "All node regions, size, spleen, liver; skin, palate, soles; water in belly and legs; nerves; joints",
       "a": "<b>Neck, armpits, groin up to 3 cm; spleen 5 cm; ankles swollen; purple spots on the sole and palate.</b>",
       "k": "key",
       "min": 1,
       "why": "Look into the mouth: the palate often speaks first.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count, CRP, albumin, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>Hb 7.4; platelets 88,000; CRP 210; albumin 21; creatinine 1.5.</b>",
       "k": "key",
       "why": "The signal IL-6 drives it all: fever, anaemia, swelling.",
       "sec": "invest"
      },
      {
       "t": "HIV test, with his consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>Positive; CD4 260.</b>",
       "k": "key",
       "why": "It belongs to EVERY unclear lump, in every person.",
       "sec": "invest"
      },
      {
       "t": "Remove a WHOLE node, stain for HHV-8 (LANA-1)",
       "tier": 2,
       "tat": 40,
       "a": "<b>Castleman, HHV-8 positive; no lymphoma, no TB.</b>",
       "k": "key",
       "why": "Only the whole node shows the onion-skin pattern.",
       "sec": "invest"
      },
      {
       "t": "HHV-8 amount in the blood; Xpert from the node",
       "tier": 2,
       "tat": 20,
       "a": "<b>Very high; negative.</b>",
       "k": "key",
       "why": "The amount rises and falls with the waves.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The needle",
     "q": "'Reactive' three times. What do you ask the surgeon for?",
     "sec": "pearls",
     "teach": "A WHOLE node (the largest, best neck/armpit rather than groin), fresh half for Xpert/culture, half in formalin: 'lymphoma? Castleman? HHV-8? TB?' A thin needle sees cells, not architecture.",
     "options": [
      {
       "t": "Take out a whole node, one half for TB tests, one half for the pathologist with clear questions",
       "ok": true,
       "why": "One cannot judge a house from a brick.",
       "ref": "Castleman chapter, Bhutan note, invest and pearls; splitting STANDARD"
      },
      {
       "t": "A fourth needle",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It will say 'reactive' for the fourth time."
      },
      {
       "t": "Prednisolone on trial",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can hide a lymphoma and wake up TB."
      },
      {
       "t": "Four more months of TB tablets",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They did not help him for five months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Which test should he have had on the first day?",
     "sec": "glance",
     "teach": "HIV for every lump/fever/weight loss without a clear cause. Ask normally: 'I test everyone with such lumps.' HHV-8 causes about half of the multicentric forms.",
     "options": [
      {
       "t": "The HIV test, with a sentence such as: 'I recommend it to everyone with such lumps'",
       "ok": true,
       "why": "It would have shortened five months to five days.",
       "ref": "Castleman chapter, Bhutan note, invest and pearls; wording STANDARD"
      },
      {
       "t": "None: he has not said that he is at risk",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He was simply never asked."
      },
      {
       "t": "Allergy test",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It explains neither fever nor lumps."
      },
      {
       "t": "Test him secretly",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is his right to know and to agree."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "q": "HHV-8 positive, HIV positive, waves getting stronger. What helps?",
     "sec": "manage",
     "teach": "RITUXIMAB (weekly × 4) + with severe illness/Kaposi: liposomal doxorubicin (Kaposi can flare under rituximab alone). + HIV drugs at once. Hepatitis B test before rituximab! TB tablets: stop if no TB.",
     "options": [
      {
       "t": "Rituximab with a specialist, because of the Kaposi spots with liposomal doxorubicin, and HIV drugs. First test for hepatitis B",
       "ok": true,
       "why": "Formerly most died within two years, today most live.",
       "ref": "Castleman chapter, glance, manage; Kaposi flare and hepatitis B check STANDARD"
      },
      {
       "t": "HIV drugs alone",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They are not enough to stop the waves."
      },
      {
       "t": "Cut out all lumps",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It is everywhere in his body."
      },
      {
       "t": "Siltuximab",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It is meant for the form WITHOUT HIV and HHV-8."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One lump alone",
     "q": "Another person: a single lump of 5 cm behind the breast bone, feels well, Castleman, no virus. What do you do?",
     "sec": "scenarios",
     "teach": "UNICENTRIC = one place: take it out completely = cured. Not possible: radiation/embolise. Multicentric without a virus: siltuximab/tocilizumab ± steroid.",
     "options": [
      {
       "t": "Take it out completely: this usually heals it",
       "ok": true,
       "why": "The same name, but a harmless sister.",
       "ref": "Castleman chapter, glance, manage and scenarios"
      },
      {
       "t": "Rituximab for a year",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It is not needed for one lump."
      },
      {
       "t": "HIV drugs without HIV",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "HIV drugs do not heal this lump."
      },
      {
       "t": "Leave it, and never look again",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It could press on the windpipe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next wave",
     "multi": true,
     "q": "What do you plan for the coming time? Select all.",
     "sec": "populations",
     "teach": "Fever again: ALSO look for infection. Later lymphoma: new big lump = whole node again. Rapid: platelets low + water everywhere + kidney = emergency. Co-trimoxazole by CD4 (under 200; local rule). Partner test, in confidence.",
     "options": [
      {
       "t": "With new fever look for infection AND for the next wave",
       "ok": true,
       "why": "He can have both at the same time.",
       "ref": "Castleman chapter, ddx and populations; STANDARD"
      },
      {
       "t": "A new fast-growing lump: a new sample, as lymphoma is more frequent",
       "ok": true,
       "why": "Never assume it is the old story.",
       "ref": "Castleman chapter, populations and pearls"
      },
      {
       "t": "Offer his partner a test, with respect and in confidence",
       "ok": true,
       "why": "One test protects two people.",
       "ref": "Castleman chapter, Bhutan note (HIV testing); partner testing STANDARD"
      },
      {
       "t": "Tell his employer",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is forbidden, and it is cruel."
      },
      {
       "t": "Stop the HIV drugs as soon as the lumps are gone",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "HIV drugs are taken for life."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Lumps, fever in waves, needle 'reactive': take out a whole node.</b></li><li>HIV test for every unclear lump, HHV-8 stain in the tissue.</li><li>With HHV-8: rituximab. One lump alone: cut it out, cured.</li><li>Never start steroid on trial without tissue.</li></ul>"
  });
})();
