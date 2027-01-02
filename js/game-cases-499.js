/* Clinical Quest cases, set 499 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the test nobody sent.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "sleepier-after-the-new-dose-36f",
   "chapter": "hyperammonaemia",
   "chapterTitle": "Hyperammonaemia (raised ammonia) in adults",
   "title": "No fits, but no words either",
   "teaser": "Since her epilepsy tablet was raised two weeks ago, a 36-year-old woman has had no fits. But she sleeps all day, and her sentences have holes. Her liver tests are normal. 'All in order.'",
   "specialty": "Neurology / Toxicology",
   "hue": 270,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Send It on Ice",
   "diagnosis": "High ammonia from valproate",
   "patient": "Woman, 36 years, 58 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "84",
    "BP": "114/72",
    "Glucose": "96 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The brain swells quietly. If ammonia goes on rising, she falls into a coma."
   },
   "objectives": [
    {
     "t": "Ask for the test that nobody asked for",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Take the sample properly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop the cause, and keep her free of fits",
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
   "intro": "<p>Her family says, <b>'She is not herself.'</b> She is <b>slow, vomits, and falls asleep while eating</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Tablets, dose and changes, second epilepsy drug, missed doses, fits, alcohol, liver, food, weight loss, infection, urine, pregnancy, similar illness or infant deaths in the family",
       "a": "<b>Valproate from 1,000 to 2,000 mg two weeks ago, topiramate as well; no fits; no alcohol; eats little; no infection; not pregnant, uses no contraception.</b>",
       "k": "key",
       "min": 1,
       "why": "Valproate + topiramate: this pair raises ammonia most. And no contraception on valproate: a second danger.",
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
       "t": "Awareness, hands stretched out (flapping), eyes, walk, liver signs, neck, skin, breathing",
       "a": "<b>Answers after a pause; both hands flap; sways; no spider veins, no yellow eyes; neck free.</b>",
       "k": "key",
       "min": 1,
       "why": "Flapping hands without liver disease: think of ammonia and CO₂.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ammonia: no tight band, on ICE, in the laboratory within 30 minutes",
       "tier": 1,
       "tat": 20,
       "a": "<b>168 µmol/L (normal under 50).</b>",
       "k": "key",
       "why": "Warm or late it rises by itself, and deceives.",
       "sec": "invest"
      },
      {
       "t": "Liver tests, INR, glucose, sodium, blood gas",
       "tier": 1,
       "tat": 20,
       "a": "<b>All normal; slightly low CO₂.</b>",
       "k": "key",
       "why": "Normal liver tests do NOT exclude it.",
       "sec": "invest"
      },
      {
       "t": "Valproate level",
       "tier": 2,
       "tat": 30,
       "a": "<b>118 mg/L (50–100).</b>",
       "k": "key",
       "why": "Even with a normal level ammonia can be high.",
       "sec": "invest"
      },
      {
       "t": "EEG",
       "tier": 2,
       "tat": 40,
       "a": "<b>Slow waves, no fits.</b>",
       "k": "key",
       "why": "It excludes silent fits: they look just like this.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "q": "Drowsy, flapping hands, liver tests normal. Which test must you add?",
     "sec": "glance",
     "teach": "Confused without a clear cause: glucose, sodium, CO₂, AMMONIA. Causes: liver, valproate, urea cycle, germs splitting urine, high-protein feeding.",
     "options": [
      {
       "t": "Ammonia",
       "ok": true,
       "why": "It is also raised without liver disease.",
       "ref": "Hyperammonaemia chapter, glance and pearls"
      },
      {
       "t": "Cholesterol",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It does not make anyone sleepy."
      },
      {
       "t": "None: the liver is normal",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "This is the most common error."
      },
      {
       "t": "Another CT every day",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The brain looks normal at first."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The sample",
     "q": "The sample stood in the sun for two hours. The value is 240. What do you do?",
     "sec": "invest",
     "teach": "No tight band, no fist, on ice, under 30 minutes. False high is common. She is ill: act and repeat at the same time.",
     "options": [
      {
       "t": "Take a new one, on ice and quickly, and stop valproate meanwhile",
       "ok": true,
       "why": "The number is worthless, but her state is clear.",
       "ref": "Hyperammonaemia chapter, glance, Bhutan note and pearls"
      },
      {
       "t": "Dialysis at once because of 240",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "First a true value. She is still awake."
      },
      {
       "t": "Ignore it, because it is false",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A false number does not make her awake."
      },
      {
       "t": "Warm it, and test again",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In warmth the value would rise further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Treat",
     "multi": true,
     "q": "168, confirmed. What do you do today? Select all.",
     "sec": "manage",
     "teach": "Stop valproate (and topiramate, with a neurologist). Levetiracetam instead (e.g. 1,000 mg load, then 500–1,000 mg × 2; STANDARD). Levocarnitine 50 mg/kg/day (STANDARD). Glucose drip. No lactulose: she has no cirrhosis. Coma, very high or rising: dialysis.",
     "options": [
      {
       "t": "Stop valproate",
       "ok": true,
       "why": "As long as she takes it, ammonia rises.",
       "ref": "Hyperammonaemia chapter, manage and scenarios"
      },
      {
       "t": "Another epilepsy drug at the same time, such as levetiracetam",
       "ok": true,
       "why": "Without protection the fits would return.",
       "ref": "Hyperammonaemia chapter, scenarios; choice STANDARD"
      },
      {
       "t": "Levocarnitine, if available",
       "ok": true,
       "why": "It is used up by valproate.",
       "ref": "Hyperammonaemia chapter, manage and scenarios"
      },
      {
       "t": "A sleeping tablet for the night",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It hides whether she gets worse."
      },
      {
       "t": "No protein for months",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The body would then burn its own muscle, and ammonia rises."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Other causes",
     "q": "In another patient, after surgery on the bladder, with a catheter: confusion, ammonia 150, liver normal, urine smells sharp. What is behind it?",
     "sec": "populations",
     "teach": "Germs such as Proteus split urea in standing urine into ammonia: empty the bladder, antibiotic. After birth/high protein/steroid: urea cycle disorder: no protein 24–48 h, glucose drip.",
     "options": [
      {
       "t": "Germs in blocked urine that make ammonia: drain it, and treat them",
       "ok": true,
       "why": "Without an empty bladder no drug helps enough.",
       "ref": "Hyperammonaemia chapter, presentation and populations"
      },
      {
       "t": "Valproate",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "This patient does not take valproate."
      },
      {
       "t": "Old age",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is a reversible illness."
      },
      {
       "t": "Hidden drinking",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The liver tests are normal, and she denies it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before she goes",
     "q": "She is clear after two days. What must also be discussed?",
     "sec": "drugs",
     "teach": "Valproate and women who can have children: malformations, lower intelligence: never without contraception, better another drug. Folic acid. Card: 'high ammonia on valproate'. Never again.",
     "options": [
      {
       "t": "Never valproate again, a card for it, and talk about contraception and a safer drug",
       "ok": true,
       "why": "It would also be dangerous for a child in the womb.",
       "ref": "Hyperammonaemia chapter, scenarios; pregnancy STANDARD"
      },
      {
       "t": "Valproate again in half the dose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It could begin all over again."
      },
      {
       "t": "Never treat epilepsy again",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Fits would endanger her life."
      },
      {
       "t": "Nothing: she is well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The next doctor would prescribe it again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Drowsy or confused on valproate: measure ammonia, even with a normal liver.</b></li><li>On ice, without a tight band, within 30 minutes.</li><li>Stop it, another epilepsy drug at once, levocarnitine.</li><li>Coma or rising: dialysis. A card for life.</li></ul>"
  });

  add({
   "id": "her-hand-burns-under-the-red-drip-51f",
   "chapter": "extravasation-injury",
   "chapterTitle": "Extravasation injury (chemotherapy and other vesicant infusions)",
   "title": "The red drip burns",
   "teaser": "During her chemotherapy a 51-year-old woman says softly, 'It burns.' The hand is a little swollen. The nurse wants to flush the needle, to see whether it is still in the vein.",
   "specialty": "Oncology / Nursing",
   "hue": 352,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop, Suck, Mark",
   "diagnosis": "Doxorubicin leaked beside the vein",
   "patient": "Woman, 51 years, 56 kg",
   "setting": "National referral hospital day ward",
   "vitals": {
    "Pulse": "92",
    "BP": "124/78",
    "Temp": "36.7 °C",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "This drug can eat skin and tendons down to the bone, for weeks."
   },
   "objectives": [
    {
     "t": "Do the right things in the first minute",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Know which drug wants cold, and which warmth",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look again for three weeks",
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
   "intro": "<p>The <b>red drug has been running into the back of her hand</b> for ten minutes. Now it <b>burns and swells</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Drug, strength, how much ran in, minute, pain, needle: age and place, blood coming back, earlier leaks",
       "a": "<b>Doxorubicin; about 5 mL beside the vein; began eight minutes ago; needle from this morning on the back of the hand; no blood coming back.</b>",
       "k": "key",
       "min": 1,
       "why": "Write down the time: the antidote works within six hours.",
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
       "t": "Hand: edge of the swelling, colour, warmth, fingers: movement, feeling, blood flow",
       "a": "<b>4 × 3 cm swollen, red; fingers move, warm, feel everything.</b>",
       "k": "key",
       "min": 1,
       "why": "It looks harmless. The damage often shows only after days.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Photo with a ruler and the time",
       "tier": 1,
       "tat": 3,
       "a": "<b>Taken, edge drawn with a pen.</b>",
       "k": "key",
       "why": "Tomorrow you must be able to compare.",
       "sec": "invest"
      },
      {
       "t": "Is the drug a blistering one? Look at the list in the kit",
       "tier": 1,
       "tat": 2,
       "a": "<b>Doxorubicin: yes, strongest class.</b>",
       "k": "key",
       "why": "Each group has its own treatment.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "'It burns.' What is the first action?",
     "sec": "glance",
     "teach": "1) STOP. 2) Leave the needle. 3) Suck back with a small syringe. 4) Take it out. 5) Mark, photo, raise. NEVER flush.",
     "options": [
      {
       "t": "Stop the drip, leave the needle, and suck back as much as possible",
       "ok": true,
       "why": "What is out can do no harm.",
       "ref": "Extravasation chapter, glance and manage"
      },
      {
       "t": "Flush with saline, to test it",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It pushes the drug deeper."
      },
      {
       "t": "Slow it down",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Each further drop eats tissue."
      },
      {
       "t": "Pull the needle at once",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The way for sucking it back would be lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cold or warm",
     "q": "It is doxorubicin. Cold or warm?",
     "sec": "glance",
     "teach": "Doxorubicin, epirubicin: COLD 20 min, 4 × daily (STANDARD). Vincristine, taxanes: WARM + hyaluronidase. Noradrenaline: phentolamine.",
     "options": [
      {
       "t": "Cold: it keeps the drug in place, and narrows the vessels",
       "ok": true,
       "why": "Warmth would make the damage larger.",
       "ref": "Extravasation chapter, glance and pearls; times STANDARD"
      },
      {
       "t": "Warm, as with vincristine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "For this drug it is exactly wrong."
      },
      {
       "t": "First warm, then cold",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The first step would already do harm."
      },
      {
       "t": "Neither: a tight bandage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It presses the drug into the depth."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antidote",
     "q": "Which antidote for doxorubicin, and until when?",
     "sec": "glance",
     "teach": "Dexrazoxane IV in the OTHER arm: 1,000 mg/m² day 1 and 2, 500 mg/m² day 3 (STANDARD), start within 6 h; stop cooling 15 minutes before. None: DMSO on the skin every 6–8 h for 7–14 days (not both).",
     "options": [
      {
       "t": "Dexrazoxane into the other arm within six hours. If there is none, DMSO on the skin",
       "ok": true,
       "why": "It catches what destroys the tissue.",
       "ref": "Extravasation chapter, glance, drugs and scenarios; dose STANDARD"
      },
      {
       "t": "Dexrazoxane next week",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It works only in the first hours."
      },
      {
       "t": "Hyaluronidase",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It spreads the drug: right for vincristine, wrong here."
      },
      {
       "t": "Hydrocortisone into the swelling",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It does not help, and the needles harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Others",
     "multi": true,
     "q": "Which pairs are right for other drugs? Select all.",
     "sec": "scenarios",
     "teach": "Newborn: calcium, strong glucose, feeding: hyaluronidase/washing out. Port not in place: picture + surgeon at once.",
     "options": [
      {
       "t": "Noradrenaline, white cold skin: phentolamine around it",
       "ok": true,
       "why": "It opens the narrowed vessels.",
       "ref": "Extravasation chapter, glance and scenarios"
      },
      {
       "t": "Vincristine: hyaluronidase and warmth",
       "ok": true,
       "why": "It spreads and thins the drug.",
       "ref": "Extravasation chapter, glance and scenarios"
      },
      {
       "t": "Calcium in a newborn: stop, and wash out or hyaluronidase",
       "ok": true,
       "why": "The thin skin of a newborn dies quickly.",
       "ref": "Extravasation chapter, populations and Bhutan note"
      },
      {
       "t": "Saline 0.9%: dexrazoxane",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "Saline only swells. Raise the arm."
      },
      {
       "t": "Every leak: cut open at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Most heal with the right first aid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The days after",
     "q": "Next morning the hand looks almost normal. What do you agree on?",
     "sec": "pearls",
     "teach": "Look daily for a week, then weekly up to 3 weeks and longer. Blister, dark skin, pain, stiff fingers: surgeon the same day. Next cycles: central line. Report openly.",
     "options": [
      {
       "t": "Look again regularly for at least three weeks, and call the surgeon at the first blister or dark spot",
       "ok": true,
       "why": "Dead tissue may show only after one or two weeks.",
       "ref": "Extravasation chapter, glance and pearls"
      },
      {
       "t": "Discharge: it has healed",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is only the quiet before."
      },
      {
       "t": "Put the next cycle into the same hand",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The damage in this hand would add up."
      },
      {
       "t": "Tell nobody, so that nobody is blamed",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Without the report the next hand is in danger."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>It burns or swells: stop, leave the needle, suck back, mark. Never flush.</b></li><li>Doxorubicin: cold, and dexrazoxane within six hours.</li><li>Vincristine: warmth and hyaluronidase. Noradrenaline: phentolamine.</li><li>Look again for three weeks.</li></ul>"
  });

  add({
   "id": "lump-in-the-armpit-after-the-birth-vaccine-5m",
   "chapter": "bcg-complications",
   "chapterTitle": "BCG vaccine complications",
   "title": "The lump on the vaccine side",
   "teaser": "A healthy baby has a lump in his left armpit. In town someone wants to cut it open. His grandmother wants no more vaccines. Both would be a mistake.",
   "specialty": "Paediatrics",
   "hue": 134,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Needle, Never Knife",
   "diagnosis": "Lymph node after BCG vaccine",
   "patient": "Boy, 5 months, 7.0 kg",
   "setting": "BHU, and then district hospital",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "124",
    "RR": "34",
    "SpO2": "98%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A wrong cut can weep for a year. An overlooked weak defence can cost his life."
   },
   "objectives": [
    {
     "t": "Know what is normal",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the right lump in the right way",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the rare dangerous baby",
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
   "intro": "<p>For six weeks he has had a <b>lump in the left armpit</b>. It is <b>growing softer</b>. He drinks, laughs and gains weight.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "BCG when and where, scar, growth, fever, cough, TB at home, thrush, diarrhoea, many infections, mother's HIV test, brothers or cousins who died as babies",
       "a": "<b>BCG at birth in the left upper arm, small ulcer in week 5, now a scar; gains weight; no TB at home; no thrush; mother HIV negative; no infant deaths.</b>",
       "k": "key",
       "min": 1,
       "why": "Infant deaths among the boys of the mother's family would be an alarm.",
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
       "t": "Lump: size, soft or firm, skin, warmth; other nodes; mouth, lungs, liver, spleen, bones, arm",
       "a": "<b>3 cm, left armpit, SOFT in the middle, skin thin and a bit red, not hot; no others; liver and spleen normal; moves the arm.</b>",
       "k": "key",
       "min": 1,
       "why": "Left side = vaccine side. Soft and thin skin: it will soon open.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Fluid from the needle: bacteria, TB bacilli",
       "tier": 2,
       "tat": 20,
       "a": "<b>Few acid-fast rods.</b>",
       "k": "key",
       "why": "With BCG this is to be expected. It does not mean TB at home.",
       "sec": "invest"
      },
      {
       "t": "HIV test: needed?",
       "tier": 3,
       "tat": 20,
       "a": "<b>The mother is negative, the baby is well: no.</b>",
       "k": "key",
       "why": "If he were ill or failed to grow, it would be a must.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Normal?",
     "q": "Which of these is normal after BCG?",
     "sec": "glance",
     "teach": "Lump at 2–3 weeks, small ulcer at 6–8 weeks, scar by 3 months. Dry, clean, no ointment. No scar: usually no second vaccine (STANDARD).",
     "options": [
      {
       "t": "A small lump, then a small ulcer, then a scar",
       "ok": true,
       "why": "Whoever knows this frightens no parents.",
       "ref": "BCG chapter, glance and Bhutan note; weeks STANDARD"
      },
      {
       "t": "High fever for two weeks",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Such a fever is not from BCG, and needs a doctor."
      },
      {
       "t": "An arm that he does not move",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The bone may be affected."
      },
      {
       "t": "A swollen belly",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Think of spread in the whole body."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "This lump",
     "q": "3 cm, soft, thin skin. What do you do?",
     "sec": "manage",
     "teach": "FIRM: wait, it goes in weeks to months. SOFT: needle through healthy skin from the side (once or twice). Sinus or needle fails: cut OUT whole. Never cut OPEN.",
     "options": [
      {
       "t": "Suck it out with a needle",
       "ok": true,
       "why": "It heals faster, and does not open by itself.",
       "ref": "BCG chapter, glance, manage and scenarios"
      },
      {
       "t": "Cut it open and drain it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A channel that weeps for months would be left."
      },
      {
       "t": "Amoxicillin for ten days",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Amoxicillin does not act on BCG bacteria."
      },
      {
       "t": "Press it out by hand",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It bursts under the skin, and spreads."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "TB drugs",
     "q": "Someone wants to start TB treatment for six months. Does he need it?",
     "sec": "glance",
     "teach": "Only local + well: no TB drugs. BCG is always resistant to pyrazinamide. Treatment (HRE) only if spread/bone.",
     "options": [
      {
       "t": "No: a local lump in a healthy baby heals without them",
       "ok": true,
       "why": "The drugs would hardly speed it up, and can harm.",
       "ref": "BCG chapter, glance, manage and pearls"
      },
      {
       "t": "Yes, all four, for sure",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "One of them never works against BCG."
      },
      {
       "t": "Yes, for the whole family",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Nobody in the family has TB."
      },
      {
       "t": "Only pyrazinamide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "This is the very one BCG is resistant to."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other baby",
     "multi": true,
     "q": "Another baby of 4 months: fever, thrush, no weight gain, large liver, nodes everywhere, the BCG ulcer is growing. What is right? Select all.",
     "sec": "scenarios",
     "teach": "Spread BCG = weak defence (SCID, CGD, HIV) until proved otherwise. Lymphocyte count today! HRE (no Z), cotrimoxazole, no live vaccines, only filtered/irradiated blood (STANDARD), referral.",
     "options": [
      {
       "t": "Refer today, and look for HIV and an inborn weak defence",
       "ok": true,
       "why": "Without a cause found he will die.",
       "ref": "BCG chapter, glance, scenarios and pearls"
      },
      {
       "t": "Isoniazid, rifampicin and ethambutol",
       "ok": true,
       "why": "They act on BCG. Pyrazinamide does not.",
       "ref": "BCG chapter, glance and scenarios"
      },
      {
       "t": "No more live vaccines",
       "ok": true,
       "why": "They could spread in the same way.",
       "ref": "BCG chapter; STANDARD"
      },
      {
       "t": "Suck out the nodes, and wait",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The danger lies in his blood, not in the nodes."
      },
      {
       "t": "Feed him more, and look in a month",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He may not live that long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Grandmother",
     "q": "The grandmother says, 'The vaccine has made him ill. No more of them.' What do you answer?",
     "sec": "glance",
     "teach": "'I understand. The lump shows that his body has learned. It protects him from TB of the brain. The other vaccines do not cause such lumps.' Report the side effect.",
     "options": [
      {
       "t": "'I see your worry. His body has learned to fight TB, and the lump will go. The other vaccines are different, and protect him'",
       "ok": true,
       "why": "Respect first, then clear facts.",
       "ref": "BCG chapter, Bhutan note and glance; wording STANDARD"
      },
      {
       "t": "'That is superstition'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "She would not come again, and nor would the baby."
      },
      {
       "t": "'Then leave the others out'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Measles and whooping cough would find him."
      },
      {
       "t": "'It has nothing to do with the vaccine'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is untrue, and she knows it."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>After BCG: lump, small ulcer, scar. Normal.</b></li><li>Firm node: wait. Soft node: needle. Never cut it open.</li><li>Baby ill, not growing, nodes everywhere: weak defence, refer today.</li><li>Go on with all other vaccines.</li></ul>"
  });

  add({
   "id": "yeast-in-one-bottle-61m",
   "chapter": "invasive-candidiasis",
   "chapterTitle": "Candidaemia and invasive candidiasis",
   "title": "'Only a yeast'",
   "teaser": "A blood culture grows a yeast. 'Probably dirt,' says the call. A 61-year-old man has had fever for ten days, despite three antibiotics. This morning he said the clock looked blurred.",
   "specialty": "Intensive care / Infectious disease",
   "hue": 74,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Into His Eyes",
   "diagnosis": "Candida fungus in the blood",
   "patient": "Man, 61 years, 60 kg",
   "setting": "National referral hospital intensive care",
   "vitals": {
    "Temp": "38.9 °C",
    "Pulse": "116",
    "BP": "96/58",
    "Glucose": "210 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every day without the right drug costs lives. Later the eyes, too."
   },
   "objectives": [
    {
     "t": "Believe the yeast",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right drug, and remove the line",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Search eyes and heart, and count the days",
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
   "intro": "<p>After two bowel operations he <b>is fed by vein</b>. The fever <b>does not yield to any antibiotic</b>. He <b>sees blurred spots</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Line: which, how long; feeding; antibiotics, bowel surgery, leak, steroid, dialysis, eyes, kidneys, other tablets, allergy",
       "a": "<b>Neck line for 16 days; fed by vein for 14; meropenem, vancomycin, metronidazole; bowel leak a week ago; floating spots since yesterday; no steroid.</b>",
       "k": "key",
       "min": 1,
       "why": "Line, feeding by vein, broad antibiotics, open bowel: four gates for the fungus.",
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
       "t": "Line site, belly, skin, heart, eyes: movement, sight, red; mouth",
       "a": "<b>Line clean; belly soft, drain dry; three small red knots on the leg; no new murmur; reads only large letters on the right.</b>",
       "k": "key",
       "min": 1,
       "why": "Knots on the skin and blurred sight: the fungus has travelled.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood cultures again, every day or every other day until negative",
       "tier": 1,
       "tat": 20,
       "a": "<b>Again Candida albicans.</b>",
       "k": "key",
       "why": "From the first negative one the 14 days are counted.",
       "sec": "invest"
      },
      {
       "t": "Eye doctor: pupils wide, back of the eye",
       "tier": 1,
       "tat": 20,
       "a": "<b>Two white fluffy spots on the right.</b>",
       "k": "key",
       "why": "Within the first week, in EVERY patient. Here today.",
       "sec": "invest"
      },
      {
       "t": "Kidney and liver values, ECG",
       "tier": 1,
       "tat": 20,
       "a": "<b>Creatinine 1.4; liver normal; QT 440 ms.</b>",
       "k": "key",
       "why": "Fluconazole lengthens QT, amphotericin harms kidneys.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound",
       "tier": 2,
       "tat": 30,
       "a": "<b>Valves clean.</b>",
       "k": "key",
       "why": "A must if cultures stay positive.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Dirt?",
     "q": "Yeast in one of four bottles. How do you judge it?",
     "sec": "glance",
     "teach": "Candida in BLOOD: always real. In urine with a catheter or in sputum: mostly only a lodger.",
     "options": [
      {
       "t": "It is always real: treat today",
       "ok": true,
       "why": "Whoever waits for the second bottle loses a day, and many patients.",
       "ref": "Invasive candidiasis chapter, glance and pearls"
      },
      {
       "t": "Dirt from the skin",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With yeast this never holds."
      },
      {
       "t": "Repeat it, and wait for three days",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The risk of death rises each day."
      },
      {
       "t": "A fourth antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Antibiotics feed the fungus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which drug",
     "q": "He is very ill. There is no echinocandin. Fluconazole and amphotericin B are on the shelf. What do you give?",
     "sec": "drugs",
     "teach": "Best: caspofungin 70 mg, then 50 mg. None: liposomal amphotericin 3–5 mg/kg = 180–300 mg. Stable + sensitive: fluconazole 800 mg (12 mg/kg), then 400 mg. EYE: echinocandin gets in badly: amphotericin/fluconazole + eye doctor (STANDARD).",
     "options": [
      {
       "t": "Amphotericin B, best in the liposomal form, 3–5 mg/kg, and order an echinocandin",
       "ok": true,
       "why": "He is too ill for fluconazole alone. It also reaches the eye better.",
       "ref": "Invasive candidiasis chapter, glance, Bhutan note and drugs; eye STANDARD"
      },
      {
       "t": "Fluconazole 100 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is far too little: 800 mg is the first dose."
      },
      {
       "t": "Nystatin by mouth",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It never reaches the blood."
      },
      {
       "t": "ORDINARY amphotericin at 5 mg/kg, as with the liposomal one",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would be a deadly mix-up: the ordinary kind gets at most about 1 mg/kg."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The line",
     "q": "The line looks clean. What about it?",
     "sec": "manage",
     "teach": "Out as soon as safe, new one elsewhere, best after a day or two without. Feed through the gut as soon as possible.",
     "options": [
      {
       "t": "Take it out as early as possible, and start feeding through the gut",
       "ok": true,
       "why": "The fungus lives in the film inside the tube.",
       "ref": "Invasive candidiasis chapter, glance, manage and pearls"
      },
      {
       "t": "Leave it, as the skin is clean",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The blood would stay full of fungus."
      },
      {
       "t": "Change it over a wire into the same place",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The film would go in with it."
      },
      {
       "t": "Rinse it with antibiotic",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It does nothing to a fungus."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long",
     "q": "The fever is gone on day six, and he is better. How long do you go on?",
     "sec": "glance",
     "teach": "At least 14 days FROM THE FIRST NEGATIVE CULTURE. After 5–7 days change to fluconazole if stable + sensitive + negative. Eye: 4–6 weeks. Valve: surgery, months (STANDARD).",
     "options": [
      {
       "t": "At least 14 days from the first negative culture, and because of the eye four to six weeks",
       "ok": true,
       "why": "The calendar begins with the clean blood, not with the first dose.",
       "ref": "Invasive candidiasis chapter, glance and manage; eye duration STANDARD"
      },
      {
       "t": "Until the fever is gone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would come back, and perhaps in the other eye."
      },
      {
       "t": "Seven days in all",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It is half of the minimum."
      },
      {
       "t": "A year for everyone",
       "ok": false,
       "harm": 55,
       "pit": "drug",
       "why": "A year is not needed when the blood is clean."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Lodger or enemy",
     "multi": true,
     "q": "Which of these people do NOT need a drug against fungus? Select all.",
     "sec": "scenarios",
     "teach": "Urine + catheter + well: change or remove it. Exceptions: few white cells, before urinary surgery, tiny newborns (STANDARD). Sputum: almost never.",
     "options": [
      {
       "t": "A well woman with Candida in the urine from a catheter",
       "ok": true,
       "why": "Change or remove the catheter: it is enough.",
       "ref": "Invasive candidiasis chapter, scenarios"
      },
      {
       "t": "A man on the ventilator with Candida in his sputum, and no other sign",
       "ok": true,
       "why": "It lives in the mouth, and hardly ever harms the lung.",
       "ref": "Invasive candidiasis chapter, ddx; STANDARD"
      },
      {
       "t": "A tiny preterm baby with yeast in the blood",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The baby needs it at once, and a look at brain and eyes."
      },
      {
       "t": "A woman with yeast in the blood, but no fever",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The blood counts, not the fever."
      },
      {
       "t": "A man with yeast in the fluid of an abscess after a bowel leak, in shock",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In pus from the belly, in shock, it is an enemy."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Yeast in the blood is never dirt.</b></li><li>Drug today, line out, eyes checked within a week.</li><li>14 days from the first NEGATIVE culture.</li><li>In urine or sputum it is mostly only a lodger.</li></ul>"
  });

  add({
   "id": "only-one-letter-left-on-the-report-59f",
   "chapter": "mdr-gram-negative-infections",
   "chapterTitle": "Multidrug-resistant Gram-negative infections (ESBL, CRE, DTR-Pseudomonas, CRAB)",
   "title": "R, R, R, R, S",
   "teaser": "The report of a 59-year-old woman is full of the letter R. The piperacillin she is getting has an S. 'So it is fine,' says the round. Her pressure says something else.",
   "specialty": "Infectious disease",
   "hue": 156,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "S Is Not Always S",
   "diagnosis": "Resistant bowel germ (ESBL) in the blood",
   "patient": "Woman, 59 years, 55 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "122",
    "BP": "88/50",
    "Lactate": "3.4 mmol/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The antibiotics are running out, for her and for the whole hospital."
   },
   "objectives": [
    {
     "t": "Read the report with your head",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give the right drug, and remove the source",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Do not breed the next resistant germ",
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
   "intro": "<p>Three days ago she came with a <b>kidney infection</b>. <b>In spite of piperacillin-tazobactam</b> she is getting worse.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Antibiotics in the last 3 months, hospital stays, travel, catheter, stones, urine passing, kidneys, allergy, neighbours in the ward",
       "a": "<b>Ciprofloxacin twice and ceftriaxone in autumn; two weeks in hospital in October; catheter for three days; kidney stone; passes urine through the catheter; no allergy.</b>",
       "k": "key",
       "min": 1,
       "why": "Antibiotics + hospital + catheter: the classic way to a resistant germ.",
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
       "t": "Side, belly, lungs, line sites, catheter, skin, awareness",
       "a": "<b>Right side very tender; lines clean; urine cloudy; awake, but slow.</b>",
       "k": "key",
       "min": 1,
       "why": "A side so tender: is urine dammed up behind a stone?",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Culture report",
       "tier": 1,
       "tat": 15,
       "a": "<b>E. coli, ESBL positive. R: ceftriaxone, ciprofloxacin, cotrimoxazole. S: piperacillin-tazobactam, meropenem, amikacin.</b>",
       "k": "key",
       "why": "'ESBL' weighs more than the S for piperacillin.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the kidneys",
       "tier": 1,
       "tat": 10,
       "a": "<b>Right kidney dammed, stone in the ureter.</b>",
       "k": "key",
       "why": "Without drainage no antibiotic wins.",
       "sec": "invest"
      },
      {
       "t": "Creatinine, lactate",
       "tier": 1,
       "tat": 15,
       "a": "<b>1.7; 3.4.</b>",
       "k": "key",
       "why": "The first dose is always full. Later adapt it.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The S",
     "q": "ESBL in the blood, piperacillin-tazobactam 'S'. Do you go on?",
     "sec": "pearls",
     "teach": "ESBL + blood/severe: carbapenem. In a large trial more people died with piperacillin-tazobactam. Simple bladder infection: other drugs are possible.",
     "options": [
      {
       "t": "No: change to meropenem today",
       "ok": true,
       "why": "With ESBL in the blood the S deceives.",
       "ref": "Resistant germs chapter, glance and pearls"
      },
      {
       "t": "Yes, S means it works",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She has got worse under it for three days."
      },
      {
       "t": "Ceftriaxone in double dose",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "The germ destroys ceftriaxone at any dose."
      },
      {
       "t": "Wait for a second report",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "In shock each hour counts."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The dose",
     "q": "Meropenem: creatinine 1.7, 55 kg. What is the first dose?",
     "sec": "populations",
     "teach": "First 24–48 h full: 1 g every 8 h, best over 3 hours after a first short dose (STANDARD). Then by kidney function. Valproate? Meropenem makes it useless.",
     "options": [
      {
       "t": "1 g at once, in full, and adapt it to the kidneys later",
       "ok": true,
       "why": "In blood poisoning too little is more dangerous than too much.",
       "ref": "Resistant germs chapter, glance and populations; dose STANDARD"
      },
      {
       "t": "100 mg, because of the kidneys",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is a tenth of what she needs."
      },
      {
       "t": "Only after dialysis",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She does not need dialysis, and time is short."
      },
      {
       "t": "10 g at once",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose could cause fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The source",
     "q": "The right kidney is dammed by a stone. What must happen tonight?",
     "sec": "manage",
     "teach": "Dammed + infected = emergency: tube through the back (nephrostomy) or stent within hours. The stone itself later. Remove the old catheter.",
     "options": [
      {
       "t": "Drain the kidney tonight, by a tube through the back or a stent",
       "ok": true,
       "why": "Pus under pressure flows into the blood.",
       "ref": "Resistant germs chapter, glance and manage; obstructed kidney STANDARD"
      },
      {
       "t": "Break up the stone tonight",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It would press germs into the blood. First drain."
      },
      {
       "t": "Drink much, and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Nothing can pass the stone, however much she drinks."
      },
      {
       "t": "Colistin as well, in place of drainage",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "No drug replaces drainage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Worse still",
     "q": "In the next bed: Klebsiella with NDM, resistant to meropenem, in the blood. What do you do?",
     "sec": "scenarios",
     "teach": "Ceftazidime-avibactam + aztreonam together (if obtainable) or colistin combined; infectious disease specialist. Single room, gown, gloves, own stethoscope.",
     "options": [
      {
       "t": "Call the specialist at once, a combination such as ceftazidime-avibactam with aztreonam or colistin with a partner, and isolate the patient",
       "ok": true,
       "why": "No single drug is enough, and the germ must not travel.",
       "ref": "Resistant germs chapter, glance, Bhutan note, scenarios and manage"
      },
      {
       "t": "Meropenem in a higher dose, alone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "NDM destroys meropenem at any dose."
      },
      {
       "t": "Nothing works, so stop",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Combinations still save people."
      },
      {
       "t": "Move the patient to an eight-bed room",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Within a week eight would have it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "For the hospital",
     "multi": true,
     "q": "What keeps antibiotics alive in your hospital? Select all.",
     "sec": "pearls",
     "teach": "Do not treat lodgers (urine, sputum, wound without illness). Culture first. Narrow after 48 h. Short: 7 days for E. coli in the blood with source cleared (STANDARD). Hands! Each catheter: needed today?",
     "options": [
      {
       "t": "Do not treat germs in urine or sputum when nobody is ill",
       "ok": true,
       "why": "It heals nobody, and breeds resistance.",
       "ref": "Resistant germs chapter, scenarios and pearls"
      },
      {
       "t": "Clean hands before and after each patient",
       "ok": true,
       "why": "The hands of staff are the bus of the germs.",
       "ref": "Resistant germs chapter, manage"
      },
      {
       "t": "Once the report is there, choose the narrowest drug and the shortest course",
       "ok": true,
       "why": "Meropenem must still work in ten years.",
       "ref": "Resistant germs chapter, Bhutan note and manage"
      },
      {
       "t": "Meropenem for each fever, to be safe",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "In a few years it would be useless."
      },
      {
       "t": "Ciprofloxacin for colds",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It breeds exactly this germ."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>ESBL in the blood: meropenem, even if piperacillin shows an S.</b></li><li>Full first dose. Drain the dammed kidney tonight.</li><li>NDM: a combination and isolation.</li><li>Do not treat lodgers. Clean hands, narrow, short.</li></ul>"
  });
})();
