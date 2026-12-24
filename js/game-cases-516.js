/* Clinical Quest cases, set 516 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: when to act, when to wait.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "a-heart-worn-out-by-evenings-39m",
   "chapter": "dilated-cardiomyopathy",
   "chapterTitle": "Dilated cardiomyopathy",
   "title": "A device, or a decision?",
   "teaser": "The heart of a 39-year-old driver pumps only 22%. 'He needs a defibrillator, or a new heart,' they say. For twelve years he has drunk every evening. There is a cheaper treatment, which only he can start.",
   "specialty": "Cardiology",
   "hue": 356,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Heart That Can Come Back",
   "diagnosis": "Dilated cardiomyopathy from alcohol",
   "patient": "Man, 39 years, 64 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "104/68",
    "Pulse": "112",
    "SpO2": "91%",
    "RR": "28"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "If he goes on drinking, half his chances are gone. If he stops, his heart can recover almost fully."
   },
   "objectives": [
    {
     "t": "Name the cause without shame",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Bring the four drugs in safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not decide on a device too soon",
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
   "intro": "<p>He <b>can no longer lie flat</b>, and <b>his legs are swollen</b>. He <b>gets breathless putting on his boots</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Breath, sleeping, legs; chest pain; alcohol: what, how much, how long, last drink; food; fever, cold before; family: heart, sudden death; drugs, cancer treatment; palpitations, fainting; thyroid; snoring",
       "a": "<b>A bottle of spirits a day for twelve years, last one yesterday evening; eats little; no chest pain; no family illness; hands tremble in the morning.</b>",
       "k": "key",
       "min": 1,
       "why": "Last drink yesterday: withdrawal begins today. And he lacks thiamine.",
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
       "t": "Lungs, neck veins, heart: third sound, murmur; legs, liver, belly; tremor, eyes, walk; warm or cold hands",
       "a": "<b>Crackles half way up, neck veins full, third heart sound, legs swollen to the knees; hands warm; trembles a little; eyes move normally.</b>",
       "k": "key",
       "min": 1,
       "why": "Warm hands: wet, but supplied with blood. So drugs can be begun.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound",
       "tier": 1,
       "tat": 15,
       "a": "<b>All chambers wide, pumping 22%, valves healthy, no clot.</b>",
       "k": "key",
       "why": "One must look for a clot at the tip.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin, coronary CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>Sinus 112, narrow beats; troponin normal; arteries free.</b>",
       "k": "key",
       "why": "Narrow arteries are the most common cause, and must be excluded.",
       "sec": "invest"
      },
      {
       "t": "TSH, ferritin, HIV, potassium, magnesium, creatinine, liver",
       "tier": 1,
       "tat": 15,
       "a": "<b>TSH, ferritin normal, HIV negative; potassium 3.3; magnesium 0.6; creatinine 1.0.</b>",
       "k": "key",
       "why": "Low magnesium makes the rhythm dangerous.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The first hours",
     "q": "SpO₂ 91%, crackles, swollen, pressure 104/68. And his last drink was yesterday. What does he need first?",
     "sec": "manage",
     "teach": "Sit up, oxygen, furosemide 40 mg IV, urine goal. Thiamine 200–500 mg IV × 3/day BEFORE glucose. Potassium + magnesium. Withdrawal scale; diazepam/lorazepam by signs. No beta-blocker while wet.",
     "options": [
      {
       "t": "Sit him up, oxygen, furosemide by vein, thiamine, potassium and magnesium, and watch for withdrawal",
       "ok": true,
       "why": "Two illnesses come at once tonight.",
       "ref": "Dilated cardiomyopathy chapter, Bhutan note and manage; acute doses STANDARD"
      },
      {
       "t": "Two litres of saline, as his pressure is low",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His lungs are full already: he would drown."
      },
      {
       "t": "Metoprolol 100 mg because of the pulse",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The fast pulse is just holding him up."
      },
      {
       "t": "Glucose drip alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without thiamine it can harm his brain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The conversation",
     "q": "How do you tell him the cause?",
     "sec": "glance",
     "teach": "Open, no blame: 'Alcohol has weakened your heart. The good news: this form can recover.' Total stop, not less. Offer: withdrawal in hospital, group, naltrexone/acamprosate, family.",
     "options": [
      {
       "t": "'Alcohol has weakened your heart, and that is good news in a way: if you stop completely, it can recover'",
       "ok": true,
       "why": "Few treatments in the heart clinic are as strong as this one.",
       "ref": "Dilated cardiomyopathy chapter, Bhutan note, manage and scenarios"
      },
      {
       "t": "'You have only yourself to blame'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Shame makes people drink more."
      },
      {
       "t": "'A little less would be good'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A little less does not let this heart recover."
      },
      {
       "t": "Say nothing, and write it in the file",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He would lose his only chance to heal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four drugs",
     "multi": true,
     "q": "After four days he is dry and lies flat. Which drugs carry his heart now? Select all.",
     "sec": "drugs",
     "teach": "Small and stepwise: enalapril 2.5 mg × 2, bisoprolol 1.25 mg (only when dry), spironolactone 25 mg (potassium!), dapagliflozin 10 mg. Pressure, potassium, creatinine after 1–2 weeks. NOT: ibuprofen, diltiazem/verapamil.",
     "options": [
      {
       "t": "Enalapril and bisoprolol in small doses, slowly raised",
       "ok": true,
       "why": "Together they let the heart shrink back.",
       "ref": "Dilated cardiomyopathy chapter, glance, manage and drugs; doses STANDARD"
      },
      {
       "t": "Spironolactone and dapagliflozin",
       "ok": true,
       "why": "All four together save more lives than one in full dose.",
       "ref": "Dilated cardiomyopathy chapter, manage and drugs"
      },
      {
       "t": "Verapamil for the pulse",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It weakens the pump even more."
      },
      {
       "t": "Ibuprofen for the aching legs",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It holds water back, and undoes everything."
      },
      {
       "t": "Bisoprolol 10 mg from the first day",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could throw him back into failure."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The device",
     "q": "Pumping 22%. 'He must get a defibrillator tomorrow!' What do you say?",
     "sec": "pearls",
     "teach": "First at least 3 months of full drugs + no alcohol, then measure again. Still 35% or less: device. Earlier: survived arrest, dangerous rhythm, LMNA gene.",
     "options": [
      {
       "t": "First three months without alcohol and with all the drugs, then measure again",
       "ok": true,
       "why": "Many no longer need it by then.",
       "ref": "Dilated cardiomyopathy chapter, manage, scenarios and pearls"
      },
      {
       "t": "Yes, tomorrow",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It could be a device for a heart that heals."
      },
      {
       "t": "Never",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If it stays under 35%, he needs it."
      },
      {
       "t": "Yes, and then he may drink again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The device does not stop the poison."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One year later",
     "q": "A year without alcohol: 52%. 'I am healed! May I stop the tablets, and drink a beer on Losar?' What do you say?",
     "sec": "manage",
     "teach": "Recovered ≠ healed: tablets go on; without them often relapse. No alcohol for life. Echo yearly. Warmest praise. Brothers/sisters: echo offered.",
     "options": [
      {
       "t": "'You did this. The heart is recovered, but not invulnerable: go on with the tablets, and not a single drink'",
       "ok": true,
       "why": "In many the weakness comes back when they stop.",
       "ref": "Dilated cardiomyopathy chapter, manage; long-term plan STANDARD"
      },
      {
       "t": "'Yes, you have earned it'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "One beer can open the door again."
      },
      {
       "t": "'Stop the tablets, but do not drink'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Without them it can sink again within months."
      },
      {
       "t": "'52% must be a mistake'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is what can happen, and he deserves the praise."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A weak, wide heart: always ask about alcohol. This form can recover.</b></li><li>First dry him, with thiamine, and watch for withdrawal.</li><li>Four drugs, small and stepwise.</li><li>Device only after three months. No alcohol for life.</li></ul>"
  });

  add({
   "id": "pain-that-comes-every-month-14f",
   "chapter": "imperforate-hymen",
   "chapterTitle": "Imperforate Hymen and Haematocolpos",
   "title": "She has the pain, but not the bleeding",
   "teaser": "Every month for half a year a 14-year-old has had belly pain for five days. Today she can no longer pass urine. Three antibiotics 'for the bladder'. She has never had a period, and nobody has told anyone.",
   "specialty": "Gynaecology / Adolescent health",
   "hue": 314,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Five Days Every Month",
   "diagnosis": "Closed hymen with old blood dammed up behind it",
   "patient": "Girl, 14 years, 46 kg",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.9 °C",
    "Pulse": "104",
    "BP": "116/72",
    "Pain": "8 of 10"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Month after month more blood is dammed up. It presses on bladder and kidneys."
   },
   "objectives": [
    {
     "t": "Ask the question everybody avoids",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look, with respect",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat properly, and take away the shame",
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
   "intro": "<p>She <b>has not passed urine for ten hours</b>. She <b>whispers, and looks at the floor</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ALONE with a woman she trusts: pain when, how long, how often; first period?; breasts since when; urine, stool; fever; ever been with somebody, or hurt by somebody; what is she afraid of",
       "a": "<b>Pain for five days every four weeks; never any bleeding; breasts since she was 11; no contact, nobody has hurt her; afraid that she is 'not a real woman'.</b>",
       "k": "key",
       "min": 1,
       "why": "Pain like a clock, breasts, but no bleeding: the blood is there, it cannot get out.",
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
       "t": "With consent, a female chaperone, a blanket: belly; then only LOOK at the outside, no finger, no instrument",
       "a": "<b>Bladder up to the navel, a round mass behind it; below, a tight, bluish bulging skin.</b>",
       "k": "key",
       "min": 1,
       "why": "It takes ten seconds, and needs no internal examination.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound through the belly",
       "tier": 1,
       "tat": 10,
       "a": "<b>Vagina filled with 450 mL of old blood; womb present; ovaries good; kidneys slightly dammed.</b>",
       "k": "key",
       "why": "Womb present: excludes a missing vagina and womb.",
       "sec": "invest"
      },
      {
       "t": "Urine strip, pregnancy test (always, explained kindly)",
       "tier": 1,
       "tat": 5,
       "a": "<b>Clean; negative.</b>",
       "k": "key",
       "why": "So it is no bladder infection.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, blood count",
       "tier": 2,
       "tat": 10,
       "a": "<b>Normal; Hb 11.8.</b>",
       "k": "key",
       "why": "The kidneys have not been harmed yet.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "14 years, breasts for three years, pain each month. Which question was never asked?",
     "sec": "presentation",
     "teach": "'Have you had your first period?' Pain in cycles + breasts + no period = blocked exit. No breasts at 13 or no period at 15: always look for a reason.",
     "options": [
      {
       "t": "'Have you ever had your period?'",
       "ok": true,
       "why": "The answer leads straight to the diagnosis.",
       "ref": "Imperforate hymen chapter, glance and presentation"
      },
      {
       "t": "'Do you drink enough?'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It has been asked three times."
      },
      {
       "t": "'Do you have trouble at school?'",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It may be asked too, but it does not explain the clock."
      },
      {
       "t": "'Why did you not say so before?'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It makes her feel guilty."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "She has had no urine for ten hours, and great pain. What do you do first?",
     "sec": "manage",
     "teach": "Explain, cover, privacy: thin catheter by a woman, drain. Ibuprofen 400 mg + paracetamol. Then ultrasound. Blue bulge: gynaecology today/tomorrow.",
     "options": [
      {
       "t": "Bladder catheter with calm and privacy, pain relief, and then an ultrasound",
       "ok": true,
       "why": "First relieve, then explain, then heal.",
       "ref": "Imperforate hymen chapter, manage and scenarios; doses STANDARD"
      },
      {
       "t": "A fourth antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No germ has been found in the urine."
      },
      {
       "t": "A litre of water, so that it flows",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The bladder is already up to the navel."
      },
      {
       "t": "A laxative",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not open the way."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Quickly with a needle?",
     "q": "'I will just draw it off with a needle.' What do you say?",
     "sec": "pearls",
     "teach": "NEEDLE = germs into old blood = womb and tubes full of pus. Proper cut (cross/X) in theatre, short anaesthesia, old dark blood runs off; edges kept open. One dose cefazolin by local rule.",
     "options": [
      {
       "t": "No: a clean small cut in the operating theatre, under anaesthesia",
       "ok": true,
       "why": "A needle hole closes, and leaves germs behind.",
       "ref": "Imperforate hymen chapter, glance, manage, drugs and pearls"
      },
      {
       "t": "Yes, it is faster",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "An infection could cost her the tubes."
      },
      {
       "t": "No: wait until she is 18",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It would back up into the tubes and kidneys."
      },
      {
       "t": "No: she needs a large belly operation",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The way is only closed by a thin skin."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The family",
     "q": "Her grandmother cries: 'Then she will no longer be a virgin! Who will marry her?' How do you answer?",
     "sec": "scenarios",
     "teach": "Respect: 'It is only a skin that should have opened before birth. A technique exists that keeps a ring. It has nothing to do with being with a man.' Letter if they wish. She is asked first.",
     "options": [
      {
       "t": "Calmly: it was closed since birth, the operation opens only what should be open, and a ring can be kept",
       "ok": true,
       "why": "Take the worry seriously, and it loses its power.",
       "ref": "Imperforate hymen chapter, Bhutan note and scenarios"
      },
      {
       "t": "'That is superstition'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "They would go home without treatment."
      },
      {
       "t": "Operate secretly, and tell nobody",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Trust and the law would be broken."
      },
      {
       "t": "Let the grandmother decide alone",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The girl herself must be heard first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Afterwards",
     "multi": true,
     "q": "The operation went well. What do you tell her? Select all.",
     "sec": "manage",
     "teach": "Dark blood for days: normal. Next period normal. Pads, wash. Fever, smell, pain: come. Return of monthly pain without bleeding = closed again. Children: yes. Checks at 6 weeks, 3 months. Sisters: ask about periods.",
     "options": [
      {
       "t": "'You are a completely healthy young woman, and you can have children'",
       "ok": true,
       "why": "It is the sentence she has been waiting for.",
       "ref": "Imperforate hymen chapter, manage; outlook STANDARD"
      },
      {
       "t": "'If the pain comes back each month without bleeding, come at once'",
       "ok": true,
       "why": "The opening can close again.",
       "ref": "Imperforate hymen chapter, manage and scenarios"
      },
      {
       "t": "'Fever, foul smell or strong pain: the same day'",
       "ok": true,
       "why": "Old blood is a good home for germs.",
       "ref": "Imperforate hymen chapter, pearls; STANDARD"
      },
      {
       "t": "'Do not speak of it to anyone'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Silence has already cost her half a year."
      },
      {
       "t": "'You need this operation every year'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Usually one operation is enough."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain every month, breasts, but never a period: the way out is closed.</b></li><li>Look with consent: a bluish bulge says it all.</li><li>Catheter, pain relief, clean cut in theatre. No needle.</li><li>Tell her that she is healthy.</li></ul>"
  });

  add({
   "id": "ninety-percent-of-one-cell-67m",
   "chapter": "chronic-lymphocytic-leukaemia",
   "chapterTitle": "Chronic lymphocytic leukaemia (CLL)",
   "title": "Leukaemia, and no treatment?",
   "teaser": "A 67-year-old farmer hears the word leukaemia. White cells 38,000. The son wants to sell the land for treatment abroad 'at once'. The best treatment now is something that is very hard to explain: nothing.",
   "specialty": "Haematology / Primary care",
   "hue": 126,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch and Wait",
   "diagnosis": "Chronic lymphocytic leukaemia, early stage",
   "patient": "Man, 67 years, 61 kg",
   "setting": "National referral hospital, then district",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "74",
    "BP": "132/78",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wrong hurry costs a family its land, and him his health."
   },
   "objectives": [
    {
     "t": "Make the diagnosis without a marrow needle",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know when to treat, and when not",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Notice the four turning points",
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
   "intro": "<p>He <b>feels well and works in his fields</b>. The count was found <b>by chance before a cataract operation</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weight, night sweat, fever, tiredness; infections this year; lumps; bleeding; family; earlier counts; vaccines; medicines; skin",
       "a": "<b>Nothing at all; weight steady; one shingles last year; four years ago the white cells were already 19,000.</b>",
       "k": "key",
       "min": 1,
       "why": "Doubled in four years: slow. A quick one doubles in half a year.",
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
       "t": "All nodes: neck, armpits, groins; spleen, liver; skin; lids for paleness; tonsils",
       "a": "<b>Small, soft nodes at the neck on both sides; spleen not felt; not pale; no bruises.</b>",
       "k": "key",
       "min": 1,
       "why": "One region of nodes: early stage (Binet A).",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood count and smear",
       "tier": 1,
       "tat": 10,
       "a": "<b>Lymphocytes 33,000, ripe, small, some smudged; Hb 13.6; platelets 208,000.</b>",
       "k": "key",
       "why": "Hb and platelets are good: the marrow has room.",
       "sec": "invest"
      },
      {
       "t": "Flow cytometry of the BLOOD",
       "tier": 1,
       "tat": 20,
       "a": "<b>CD5, CD19, CD23, CD20 weak, only one light chain.</b>",
       "k": "key",
       "why": "It proves it. A marrow needle is not needed for the diagnosis.",
       "sec": "invest"
      },
      {
       "t": "Hepatitis B, Coombs, immunoglobulins",
       "tier": 2,
       "tat": 15,
       "a": "<b>Negative; negative; IgG a little low.</b>",
       "k": "key",
       "why": "Needed before a treatment, and it explains infections.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At once?",
     "q": "The son asks: 'Which hospital abroad, and when does it start?' What do you say?",
     "sec": "glance",
     "teach": "Early + no complaints: treating now does NOT prolong life, only harms. Many die WITH it, not OF it. Blood every 3–12 months. Not neglect: a plan.",
     "options": [
      {
       "t": "'Now nothing is the best. Early treatment does not make him live longer. We watch, and treat when it is needed'",
       "ok": true,
       "why": "Large studies have shown this again and again.",
       "ref": "CLL chapter, glance, manage, scenarios and pearls"
      },
      {
       "t": "'Sell the land, every day counts'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The family would lose everything for nothing."
      },
      {
       "t": "'It is nothing, forget it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He needs checks for life."
      },
      {
       "t": "'He has six months'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "With this early stage he may live for decades."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When then",
     "multi": true,
     "q": "Which signs mean: now treatment is needed? Select all.",
     "sec": "presentation",
     "teach": "Hb under 10 or platelets under 100 from the marrow, big/painful nodes or spleen, doubling in under 6 months, weight −10% in 6 months, night sweat over a month, fever, severe tiredness. NOT: high number alone.",
     "options": [
      {
       "t": "Hb or platelets fall because the marrow is full",
       "ok": true,
       "why": "It is losing its room to work.",
       "ref": "CLL chapter, ddx and manage; limits STANDARD"
      },
      {
       "t": "Weight loss, drenching night sweats, very large nodes",
       "ok": true,
       "why": "These signs show that the illness is awake.",
       "ref": "CLL chapter, presentation; criteria STANDARD"
      },
      {
       "t": "The number of lymphocytes doubles in less than half a year",
       "ok": true,
       "why": "The speed counts, not the height.",
       "ref": "CLL chapter, manage; criterion STANDARD"
      },
      {
       "t": "The lymphocytes are over 50,000",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The number alone does not make it."
      },
      {
       "t": "The son is worried",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Worry needs a talk, not chemotherapy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In the district",
     "q": "He lives seven hours from the capital. How do you organise the watching?",
     "sec": "glance",
     "teach": "Blood count + weight + nodes every 3–6, later 12 months in the district; phone list. Vaccines: flu yearly, pneumococcus; NO live vaccines. Fever over 38: same day. Skin once a year. Eye operation: yes.",
     "options": [
      {
       "t": "Blood count, weight and nodes in his own district hospital, with clear limits for a call",
       "ok": true,
       "why": "So he can stay with his fields.",
       "ref": "CLL chapter, glance, Bhutan note and manage; intervals STANDARD"
      },
      {
       "t": "He must come to the capital every week",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It would take his life away without need."
      },
      {
       "t": "Only when he feels ill",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Then Hb may have been falling for months."
      },
      {
       "t": "No eye operation because of the leukaemia",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "He can have it safely, and should see."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Suddenly pale",
     "q": "Two years later: in a week Hb falls from 13 to 6.8, eyes yellow, Coombs positive. 'Now the leukaemia breaks out: chemotherapy!' Right?",
     "sec": "scenarios",
     "teach": "Autoimmune: destroyed, not displaced: prednisolone 1 mg/kg = 60 mg, folic acid, warm blood if needed. This alone is no reason for leukaemia treatment. Hepatitis B, sugar.",
     "options": [
      {
       "t": "No: his defence is destroying his red cells. Prednisolone 60 mg a day, and folic acid",
       "ok": true,
       "why": "The leukaemia has confused his defence.",
       "ref": "CLL chapter, presentation, manage and scenarios; dose STANDARD"
      },
      {
       "t": "Yes, chemotherapy today",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It could make the destruction even worse."
      },
      {
       "t": "Iron tablets",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "His cells are being destroyed, he is not lacking iron."
      },
      {
       "t": "Wait for the next yearly check",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "At 6.8 and falling it can kill him."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One hard lump",
     "q": "A year later one node on the left of the neck grows to plum size in three weeks, with fever and high LDH. All others stay small. What do you do?",
     "sec": "pearls",
     "teach": "Richter: turns into a fast lymphoma. Take out/biopsy THE fast node (PET if possible). Do not wait. TB can look the same: Xpert from the sample.",
     "options": [
      {
       "t": "Take a sample from exactly this node, this week",
       "ok": true,
       "why": "The quiet illness can turn into a fast lymphoma, and TB must be excluded too.",
       "ref": "CLL chapter, scenarios and pearls; TB test STANDARD"
      },
      {
       "t": "It is the old illness: watch",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Here watching would be the mistake."
      },
      {
       "t": "Antibiotic for a month",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A month is an age with a fast lymphoma."
      },
      {
       "t": "Sample from the smallest node",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It would show only the quiet part."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Early CLL without complaints: watch, do not treat.</b></li><li>Blood from the arm makes the diagnosis.</li><li>Treat when marrow, weight, sweat or speed call for it.</li><li>Turning points: infection, sudden paleness, one fast node.</li></ul>"
  });

  add({
   "id": "a-heave-and-then-no-words-33m",
   "chapter": "patent-foramen-ovale",
   "chapterTitle": "Patent foramen ovale (PFO) and PFO-associated stroke",
   "title": "He lifted the gas cylinder",
   "teaser": "A 33-year-old cook heaves a gas cylinder. That moment his words go. No high pressure, no smoking, clear arteries. 'Cause unknown.' The clue was a long bus journey and a small door in his heart.",
   "specialty": "Neurology / Cardiology",
   "hue": 232,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "A Door in the Heart",
   "diagnosis": "Stroke through a hole in the heart (PFO) with a leg clot",
   "patient": "Man, 33 years, 66 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "124/78",
    "Pulse": "76, regular",
    "Glucose": "101 mg/dL",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A clot that belongs in the lung took the shortcut to the brain. More of it lies in his leg."
   },
   "objectives": [
    {
     "t": "Treat the stroke first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search for the cause to the end",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the door only if it was the door",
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
   "intro": "<p>It happened <b>50 minutes ago</b>. He <b>understands you, but cannot find words, and his right hand is clumsy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Exact time; what he was doing; neck pain, jolt, massage; palpitations; long journey, bed, operation; calf; migraine, drugs; earlier stroke, clots in the family; fever, heart illness; diving",
       "a": "<b>50 minutes ago WHILE lifting; no neck pain; 17-hour bus journey four days ago, calf pulling since; no drugs; mother had a leg clot.</b>",
       "k": "key",
       "min": 1,
       "why": "Straining presses blood from right to left. Bus and calf: this is where the clot comes from.",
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
       "t": "Speech, face, arm, leg; neck; heart, pulse; BOTH calves; skin, eyes, fever",
       "a": "<b>Words missing, right hand weak, face slightly crooked; pulse regular, no murmur; left calf 3 cm thicker.</b>",
       "k": "key",
       "min": 1,
       "why": "Nobody looks at the calves in a stroke. Do it.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the head with vessels",
       "tier": 1,
       "tat": 15,
       "a": "<b>No bleeding; a small branch in the left brain blocked; neck arteries healthy.</b>",
       "k": "key",
       "why": "No tear in the neck artery: the most frequent cause at his age is excluded.",
       "sec": "invest"
      },
      {
       "t": "ECG, rhythm for several days",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm throughout.</b>",
       "k": "key",
       "why": "Atrial fibrillation must be excluded before one blames the door.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound with shaken saline (bubbles), while he presses",
       "tier": 1,
       "tat": 20,
       "a": "<b>A shower of bubbles crosses to the left within two beats; the wall between the chambers flaps.</b>",
       "k": "key",
       "why": "A large passage and a flapping wall: a high-risk door.",
       "sec": "invest"
      },
      {
       "t": "Doppler of the legs",
       "tier": 1,
       "tat": 15,
       "a": "<b>Clot in the left knee vein.</b>",
       "k": "key",
       "why": "It is the missing link, and changes the treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The clock",
     "q": "50 minutes, words missing, hand weak, CT without bleeding. What now?",
     "sec": "manage",
     "teach": "Disabling stroke under 4.5 h: alteplase 0.9 mg/kg = 59 mg (10% = 6 mg as a push, 53 mg in 1 h) or tenecteplase 0.25 mg/kg. The cause can wait, the brain cannot.",
     "options": [
      {
       "t": "Dissolve the clot: alteplase 0.9 mg per kg, about 59 mg, a tenth at once and the rest over an hour",
       "ok": true,
       "why": "The search for the cause comes after.",
       "ref": "Patent foramen ovale chapter, invest; thrombolysis STANDARD"
      },
      {
       "t": "First find the cause, then treat",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Two million nerve cells die each minute."
      },
      {
       "t": "He is too young for a stroke: rest",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Every age can have a stroke."
      },
      {
       "t": "Alteplase 590 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the dose: he would bleed to death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "To the end",
     "q": "The young man's bubble test is positive. 'Found: the hole.' What do you say?",
     "sec": "ddx",
     "teach": "1 in 4 healthy people has it! First exclude: rhythm, neck artery tear, arteries, infection, clotting illness, drugs. Points FOR it: young, straining, leg clot, large passage, flapping wall.",
     "options": [
      {
       "t": "Every fourth healthy person has one. First exclude the other causes, then ask whether this door fits",
       "ok": true,
       "why": "Otherwise one closes a hole, and misses the reason.",
       "ref": "Patent foramen ovale chapter, glance, ddx, invest and pearls"
      },
      {
       "t": "Yes, close it tomorrow",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The heart rhythm has not even been watched."
      },
      {
       "t": "The hole never matters",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "In him everything speaks for it."
      },
      {
       "t": "No test needed any more",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His leg vein would never be found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The leg",
     "q": "A clot sits in the knee vein. Which treatment does he need after the first day?",
     "sec": "scenarios",
     "teach": "After control CT at 24 h without bleeding, small stroke: apixaban 10 mg × 2 for 7 days, then 5 mg × 2, at least 3 months (start day by stroke size). NOT with aspirin as well. Without leg clot: aspirin/clopidogrel.",
     "options": [
      {
       "t": "A full blood thinner such as apixaban for at least three months, once a new CT shows no bleeding",
       "ok": true,
       "why": "It is the leg clot that decides here.",
       "ref": "Patent foramen ovale chapter, manage, drugs and scenarios; start and dose STANDARD"
      },
      {
       "t": "Aspirin only",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is too weak for a leg clot."
      },
      {
       "t": "Apixaban, aspirin and clopidogrel for life",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Three together above all make him bleed."
      },
      {
       "t": "Nothing, as the stroke has been dissolved",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The next piece is waiting in his leg."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Close it?",
     "q": "He is 33, everything else is excluded. What do you recommend about the hole?",
     "sec": "glance",
     "teach": "18–60 years + fitting stroke: closing + blood thinner reduces the next stroke. Abroad, by a vein, an hour. Afterwards two, then one antiplatelet drug (after the thinner is planned). Over 60/other cause/chance finding: NOT.",
     "options": [
      {
       "t": "Offer closing by a small umbrella at a centre abroad: at 18 to 60 with a fitting stroke it protects",
       "ok": true,
       "why": "The door fits the stroke, the age and the leg.",
       "ref": "Patent foramen ovale chapter, glance, Bhutan note, manage and scenarios"
      },
      {
       "t": "Open heart surgery",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It goes through a vein from the groin."
      },
      {
       "t": "Close it in all his brothers and sisters too",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "A hole without a stroke is left alone."
      },
      {
       "t": "He may never work again",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Many go back to work after weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next journey",
     "multi": true,
     "q": "What do you advise him for his daily life? Select all.",
     "sec": "manage",
     "teach": "Speech therapy early. Long bus: every 2 h up, drink, calves, stockings. Lift: breathe out, no holding of breath. Diving: not before closing. Family clots: discuss test. Warning signs + time.",
     "options": [
      {
       "t": "On long journeys get up every two hours, drink, and move the calves",
       "ok": true,
       "why": "The clot began on the bus.",
       "ref": "Patent foramen ovale chapter; prevention STANDARD"
      },
      {
       "t": "Speech exercises from the first days",
       "ok": true,
       "why": "The young brain learns quickly now.",
       "ref": "Patent foramen ovale chapter; rehabilitation STANDARD"
      },
      {
       "t": "No diving as long as the door is open",
       "ok": true,
       "why": "Bubbles would take the same shortcut.",
       "ref": "Patent foramen ovale chapter, populations"
      },
      {
       "t": "Hold his breath when lifting, for strength",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Just this presses blood through the door."
      },
      {
       "t": "Stop the thinner as soon as he speaks well",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The leg clot needs three months."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Young stroke while straining, thick calf: a clot through a door in the heart.</b></li><li>First dissolve, then search.</li><li>Every fourth has the hole: exclude everything else.</li><li>Leg clot: thinner. Fitting stroke at 18–60: close it.</li></ul>"
  });

  add({
   "id": "red-dots-and-yellow-eyes-42f",
   "chapter": "evans-syndrome",
   "chapterTitle": "Evans syndrome",
   "title": "Red dots AND yellow eyes",
   "teaser": "A 42-year-old woman has red dots on her legs and yellow eyes. Platelets 6,000 and Hb 6.4. Two illnesses, or one? One look through the microscope decides between a drug that saves and a bag that harms.",
   "specialty": "Haematology / Emergency",
   "hue": 12,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "One Look Through the Lens",
   "diagnosis": "Evans syndrome",
   "patient": "Woman, 42 years, 56 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "122",
    "BP": "104/60",
    "SpO2": "98%",
    "Temp": "36.8 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "She can bleed into her brain, or her heart can fail from too little blood."
   },
   "objectives": [
    {
     "t": "Exclude the deadly double",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Stop two attacks with one treatment",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for what lies behind",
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
   "intro": "<p>For a week she has been <b>weaker each day, with nosebleeds and dark urine</b>. Her periods <b>are very heavy</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Since when; bleeding where, headache; urine colour; fever, confusion, fits; joints, rash, hair, mouth sores; nodes, weight, sweat; infections; drugs: quinine, cephalosporin, heparin; pregnancy; earlier episodes; HIV, hepatitis",
       "a": "<b>Platelets were low once before, eight years ago, and 'healed'; no fever, clear; finger joints ache, hair falls out; no new drugs; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "First platelets, years later red cells: this is typical. Joints and hair: think of lupus.",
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
       "t": "Awareness, back of the eye, mouth (blood blisters), skin, eyes, spleen, nodes, joints, heart, rectum",
       "a": "<b>Clear; blood blisters in the mouth; red dots; yellow; spleen just felt; no nodes.</b>",
       "k": "key",
       "min": 1,
       "why": "Blood blisters in the mouth: the risk of serious bleeding is high.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "SMEAR, looked at yourself, within the hour",
       "tier": 1,
       "tat": 10,
       "a": "<b>Round small red cells; NO fragments; platelets few, large.</b>",
       "k": "key",
       "why": "Fragments would mean TTP: plasma exchange within hours.",
       "sec": "invest"
      },
      {
       "t": "Coombs, reticulocytes, LDH, bilirubin, haptoglobin",
       "tier": 1,
       "tat": 15,
       "a": "<b>Coombs strongly positive (IgG); reticulocytes 16%; LDH three times; haptoglobin zero.</b>",
       "k": "key",
       "why": "Antibodies eat up her red cells.",
       "sec": "invest"
      },
      {
       "t": "Clotting, creatinine, blood group (tell the bank early)",
       "tier": 1,
       "tat": 15,
       "a": "<b>Normal; normal; matching blood hard to find.</b>",
       "k": "key",
       "why": "Normal clotting excludes DIC.",
       "sec": "invest"
      },
      {
       "t": "ANA, complement, HIV, hepatitis B/C, immunoglobulins, CT",
       "tier": 1,
       "tat": 20,
       "a": "<b>ANA 1:1,280, complement low; others negative; no nodes.</b>",
       "k": "key",
       "why": "Lupus is behind it. In older people: lymphoma, CLL.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The smear",
     "q": "Low platelets AND destroyed red cells. Which illness must you exclude in the next hour?",
     "sec": "pearls",
     "teach": "TTP: fragments, Coombs NEGATIVE, often confused: plasma exchange, platelets only at danger to life. Evans: no fragments, Coombs POSITIVE.",
     "options": [
      {
       "t": "TTP: look for fragments in the smear",
       "ok": true,
       "why": "The two look the same at the bedside, and need opposite treatment.",
       "ref": "Evans syndrome chapter, ddx and pearls"
      },
      {
       "t": "Iron deficiency",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not turn the eyes yellow."
      },
      {
       "t": "Hepatitis, because of the yellow eyes",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not explain platelets of 6,000 and a Coombs like this."
      },
      {
       "t": "None: give platelets first, then think",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "If it is TTP, platelets can do harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Platelets 6,000, blood blisters, heavy bleeding, Hb 6.4. 56 kg. What do you start tonight?",
     "sec": "manage",
     "teach": "Methylprednisolone 1 g IV or prednisolone 1 mg/kg = 56 → 60 mg; immunoglobulin 1 g/kg = 56 g for 1–2 days (fast, for bleeding); tranexamic acid not with red urine/clots in the bladder; progestogen for the period; folic acid 5 mg.",
     "options": [
      {
       "t": "High-dose steroid plus immunoglobulin, and stop her period",
       "ok": true,
       "why": "Immunoglobulin works in one to two days, steroid lasts.",
       "ref": "Evans syndrome chapter, glance, manage, drugs and scenarios; doses STANDARD"
      },
      {
       "t": "Prednisolone 5 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is far too little to stop two attacks."
      },
      {
       "t": "Take out the spleen tonight",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "At platelets of 6,000 she would bleed to death."
      },
      {
       "t": "Vitamin K",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Her clotting factors are healthy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The bag",
     "q": "The bank says: 'No blood fits completely.' Hb falls to 4.8, she has chest pain. What do you do?",
     "sec": "scenarios",
     "teach": "Do NOT wait: her antibodies clump ALL blood. Exclude hidden other antibodies as far as possible, take the best match, first 50 mL slowly, watch, 1 bag at a time, warm. Platelets only in deadly bleeding.",
     "options": [
      {
       "t": "Give the best-matching blood slowly, under watch: not giving it would be deadlier",
       "ok": true,
       "why": "The cells live shorter, but carry her over the days.",
       "ref": "Evans syndrome chapter, scenarios; transfusion steps STANDARD"
      },
      {
       "t": "No blood, as nothing fits",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "She would die with an empty heart."
      },
      {
       "t": "Four bags at once",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They would be destroyed at once, and overload her."
      },
      {
       "t": "Iron by drip",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Iron helps in weeks, she has hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What lies behind",
     "q": "ANA 1:1,280, complement low, joints, hair. What does this change?",
     "sec": "glance",
     "teach": "Lupus: urine + kidneys NOW, antiphospholipid antibodies (clots!), hydroxychloroquine 200–300 mg/day (max 5 mg/kg = 280). Child: immune defect/ALPS. Over 60: CLL/lymphoma.",
     "options": [
      {
       "t": "Lupus is behind it: check the kidneys, test for clotting antibodies, and add hydroxychloroquine",
       "ok": true,
       "why": "If one treats only the blood, the source goes on.",
       "ref": "Evans syndrome chapter, glance, invest and pearls; lupus plan STANDARD"
      },
      {
       "t": "Nothing: the treatment is the same",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The kidneys could fail quietly."
      },
      {
       "t": "It is contagious: isolate her",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Lupus does not pass to anyone."
      },
      {
       "t": "Chemotherapy for leukaemia",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "No sign of leukaemia was found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The long road",
     "multi": true,
     "q": "After three weeks platelets 140,000, Hb 10.8. What do you prepare her for? Select all.",
     "sec": "glance",
     "teach": "Relapse frequent: steroid slowly down over months; rituximab (hepatitis B!) or mycophenolate as second step. Infections: vaccines, cotrimoxazole. Clots possible in spite of low platelets. Bones, sugar. Contraception without oestrogen.",
     "options": [
      {
       "t": "It can come back: red dots, dark urine or paleness mean a blood count the same day",
       "ok": true,
       "why": "Those who know it come before the bleeding.",
       "ref": "Evans syndrome chapter, glance"
      },
      {
       "t": "Fever is an emergency with these drugs",
       "ok": true,
       "why": "Infections are a frequent cause of death here.",
       "ref": "Evans syndrome chapter, glance; STANDARD"
      },
      {
       "t": "Lower steroid slowly, and have a second drug ready",
       "ok": true,
       "why": "Long high steroid would harm her bones, sugar and eyes.",
       "ref": "Evans syndrome chapter, manage and scenarios"
      },
      {
       "t": "Aspirin every day to prevent clots, whatever the platelets",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "At low platelets it can cause bleeding."
      },
      {
       "t": "Stop everything as soon as the numbers are good",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The antibodies are only asleep."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Red dots and yellow eyes: look at the smear within the hour.</b></li><li>Fragments: TTP. None, and Coombs positive: Evans syndrome.</li><li>Steroid and immunoglobulin. Do not withhold blood in danger.</li><li>Look for lupus, lymphoma, immune defects. Expect relapses.</li></ul>"
  });
})();
