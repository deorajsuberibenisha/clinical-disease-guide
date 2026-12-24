/* Clinical Quest cases, set 465 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: everyday emergencies 2.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "wheeze-on-one-side-2m",
   "chapter": "foreign-body-aspiration",
   "chapterTitle": "Foreign body aspiration (airway foreign body)",
   "title": "The wheeze on one side",
   "teaser": "A two-year-old boy has wheezed for five days. Three inhalers did not help. His sister mentions that he was eating peanuts when it began.",
   "specialty": "Paediatrics / ENT",
   "hue": 40,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Sister Knew",
   "diagnosis": "Peanut in the right main airway",
   "patient": "Boy, 2 years, 12 kg",
   "setting": "District hospital children's ward",
   "vitals": {
    "RR": "38",
    "SpO2": "94%",
    "Pulse": "128",
    "Temp": "37.3 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "It can move and block the main windpipe."
   },
   "objectives": [
    {
     "t": "Ask about choking",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not trust a normal X-ray",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know what to do in a full block",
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
   "intro": "<p>Five days of <b>cough and wheeze</b>. He was well before, and has never wheezed.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "The exact moment, food or toys, colour, cough since, fever, past wheeze, family asthma, vaccines",
       "a": "<b>He was laughing with peanuts in his mouth; coughed hard and went red for a minute; then 'better', but wheezing since; no fever; no asthma in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "A choking spell followed by silence, and then wheeze, is the most important sentence of the story.",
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
       "t": "Both lungs compared, windpipe, ribs, voice, colour, mouth",
       "a": "<b>Less air entry on the right, with wheeze only there; left clear; windpipe central; voice normal; pink; mouth empty.</b>",
       "k": "key",
       "min": 1,
       "why": "Asthma wheezes on both sides. One side means one blocked tube.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Read as normal.</b>",
       "k": "key",
       "why": "It is normal in 35–40%, because a peanut does not show.",
       "sec": "invest"
      },
      {
       "t": "X-ray breathing out",
       "tier": 1,
       "tat": 15,
       "a": "<b>The right lung stays full of air.</b>",
       "k": "key",
       "why": "Air gets in past the peanut, but cannot get out.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "q": "Three inhalers failed, and only the right side wheezes. What do you suspect?",
     "sec": "presentation",
     "teach": "Sudden choking + wheeze on one side + no benefit from an inhaler = foreign body, most often at age 1–3.",
     "options": [
      {
       "t": "A piece of peanut in the right airway",
       "ok": true,
       "why": "The story, the age and the one-sided signs point there.",
       "ref": "Foreign body chapter, presentation"
      },
      {
       "t": "Asthma: add a stronger inhaler",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Asthma affects both sides, and he has never wheezed before."
      },
      {
       "t": "Croup",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Croup causes a barking cough and noisy breathing in, not a one-sided wheeze."
      },
      {
       "t": "Pneumonia: start antibiotics",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He has no fever. Pneumonia may come later, if the peanut stays."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next",
     "q": "The first X-ray was normal, and he is playing. The father asks to go home. What do you say?",
     "sec": "glance",
     "teach": "Witnessed choking = bronchoscopy, even if the examination and the X-ray are normal. Rigid bronchoscopy under anaesthesia finds and removes it.",
     "options": [
      {
       "t": "He needs a rigid bronchoscopy: send him to the referral hospital today, with oxygen",
       "ok": true,
       "why": "The choking story alone is reason enough, and his signs agree.",
       "ref": "Foreign body chapter, glance"
      },
      {
       "t": "Go home: a normal X-ray excludes it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It is normal in more than one third of cases."
      },
      {
       "t": "Steroid tablets for two weeks",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They may hide the signs while the lung becomes infected."
      },
      {
       "t": "Repeat the X-ray in a month",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "By then he may have lost part of the lung."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Journey",
     "multi": true,
     "q": "The journey takes four hours. What keeps him safe? Select all.",
     "sec": "manage",
     "teach": "Keep him calm, in his mother's arms, sitting; oxygen; nothing to eat; someone who can manage a blocked airway goes along.",
     "options": [
      {
       "t": "Let him sit in his mother's lap",
       "ok": true,
       "why": "Crying and struggling can shift the peanut.",
       "ref": "Foreign body chapter, Bhutan note"
      },
      {
       "t": "Oxygen, and staff who can manage choking",
       "ok": true,
       "why": "If it moves, minutes count.",
       "ref": "Foreign body chapter, manage"
      },
      {
       "t": "Nothing to eat or drink",
       "ok": true,
       "why": "He will need an anaesthetic. STANDARD.",
       "ref": "Foreign body chapter, manage; fasting STANDARD"
      },
      {
       "t": "Slap his back every ten minutes to loosen it",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "He is breathing. This could turn a partial block into a full one."
      },
      {
       "t": "Sweep his throat with a finger",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It can push the peanut deeper."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden",
     "q": "On the road he suddenly makes no sound, cannot cough and turns blue. He is awake. What do you do?",
     "sec": "scenarios",
     "teach": "Full block over 1 year: 5 back blows, then 5 belly thrusts, and repeat (numbers STANDARD). Under 1 year: chest thrusts, never the belly. Unconscious: CPR.",
     "options": [
      {
       "t": "Five back blows, then five belly thrusts, and repeat",
       "ok": true,
       "why": "He cannot move air, so you must make the cough for him.",
       "ref": "Foreign body chapter, manage; numbers STANDARD"
      },
      {
       "t": "Encourage him to cough",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He cannot. That advice is for a child who still coughs well."
      },
      {
       "t": "Give a nebuliser",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "No medicine passes a full block."
      },
      {
       "t": "Give him water",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could enter the lungs, and nothing can pass."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "The peanut is out, and he is well. What advice protects his baby sister?",
     "sec": "glance",
     "teach": "No whole nuts or hard round foods under 5 years. Sit to eat, and no laughing or running with food. Keep small toys and batteries away.",
     "options": [
      {
       "t": "No whole nuts or hard foods before age 5, and always sit to eat",
       "ok": true,
       "why": "Small children lack back teeth to grind them.",
       "ref": "Foreign body chapter, glance and Bhutan note"
      },
      {
       "t": "Nuts are safe from the age of one",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Age 1–3 is the most dangerous time."
      },
      {
       "t": "Cut nuts in half, and it is safe",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Half a peanut blocks a small airway even better."
      },
      {
       "t": "Teach her to swallow quickly",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Eating quickly raises the risk of choking."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Wheeze on one side after choking: a foreign body until proved otherwise.</b></li><li>A normal X-ray is found in more than one third.</li><li>Still coughing: keep calm and transfer. Silent and blue: back blows and thrusts.</li><li>No whole nuts under 5 years.</li></ul>"
  });

  add({
   "id": "ten-minutes-into-unit-38f",
   "chapter": "transfusion-reactions",
   "chapterTitle": "Acute transfusion reactions",
   "title": "Ten minutes into the second bag",
   "teaser": "A 38-year-old woman receives blood after surgery. Ten minutes into the second bag she shivers and says, 'Something terrible is happening.'",
   "specialty": "Haematology / Emergency",
   "hue": 355,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Stop and Read the Label",
   "diagnosis": "ABO-incompatible blood transfusion",
   "patient": "Woman, 38 years, 50 kg",
   "setting": "Regional hospital surgical ward",
   "vitals": {
    "Temp": "39.0 °C",
    "Pulse": "128",
    "BP": "84/50",
    "SpO2": "96%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every extra millilitre destroys more red cells."
   },
   "objectives": [
    {
     "t": "Stop first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the error, and protect the other patient",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Tell reactions apart",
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
   "intro": "<p>She has <b>shaking chills, back pain and a feeling of doom</b>, ten minutes into a bag of blood.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Which bag, start time, first symptom, past transfusions, allergies, who checked the label, other patients",
       "a": "<b>Second bag, started at 14:10, ill at 14:20; burning along the arm; first bag was fine; the label was checked at the desk and not at the bedside; another patient with the same surname is being transfused.</b>",
       "k": "key",
       "min": 1,
       "why": "Most fatal errors happen at the bedside. The same surname is a loud alarm.",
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
       "t": "Skin, breathing, lungs, neck veins, drip site, urine",
       "a": "<b>Flushed; no hives or swelling; lungs clear; neck veins flat; oozing at the drip site; urine dark red.</b>",
       "k": "key",
       "min": 1,
       "why": "Dark urine and oozing mean broken red cells and a failing clotting system.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Compare the wristband with the bag",
       "tier": 1,
       "tat": 1,
       "a": "<b>Patient group O; the bag is group A, for another woman.</b>",
       "k": "key",
       "why": "It takes ten seconds, and it is the most important test.",
       "sec": "invest"
      },
      {
       "t": "Repeat blood group, direct antiglobulin test, blood count, clotting, creatinine, potassium",
       "tier": 1,
       "tat": 30,
       "a": "<b>Antiglobulin test positive; plasma pink; fibrinogen low; potassium 5.4; creatinine 1.1 mg/dL.</b>",
       "k": "key",
       "why": "They prove the reaction, and show its first damage.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First act",
     "q": "What is the very first thing your hand does?",
     "sec": "glance",
     "teach": "Stop the transfusion. Keep the line open with saline through new tubing (STANDARD). Check identity against the bag. Then airway, breathing, circulation.",
     "options": [
      {
       "t": "Clamp the blood and stop it",
       "ok": true,
       "why": "The severity depends on how much goes in.",
       "ref": "Transfusion reactions chapter, glance"
      },
      {
       "t": "Slow it down and call the doctor",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Slow poison is still poison."
      },
      {
       "t": "Give paracetamol and continue",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That is only for a mild fever in a well patient."
      },
      {
       "t": "Take blood samples first",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "Two minutes of sampling means more of the wrong blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Then",
     "multi": true,
     "q": "The bag belongs to another woman. What next? Select all.",
     "sec": "glance",
     "teach": "Saline, high urine flow, treat shock, watch clotting and potassium. Phone the laboratory at once: a second patient may be receiving the other wrong bag.",
     "options": [
      {
       "t": "Phone the blood bank now, and stop the other woman's transfusion",
       "ok": true,
       "why": "If the bags were swapped, she is in the same danger.",
       "ref": "Transfusion reactions chapter, pearls"
      },
      {
       "t": "Saline, aiming for a good urine flow",
       "ok": true,
       "why": "It supports the pressure and protects the kidneys.",
       "ref": "Transfusion reactions chapter, glance"
      },
      {
       "t": "Send the bag and new samples to the laboratory",
       "ok": true,
       "why": "They will prove what happened, and look for bacteria too.",
       "ref": "Transfusion reactions chapter, investigations"
      },
      {
       "t": "Throw the bag away quietly",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It destroys the evidence and endangers others."
      },
      {
       "t": "Furosemide at once",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Her pressure is 84/50 and her neck veins are flat."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Watch",
     "q": "The next hours are dangerous. Which two complications do you look for most?",
     "sec": "complications",
     "teach": "Kidney injury from free haemoglobin, and clotting failure (DIC). Measure urine each hour; repeat clotting, potassium and creatinine.",
     "options": [
      {
       "t": "Kidney failure and clotting failure",
       "ok": true,
       "why": "Free haemoglobin harms the kidney, and broken cells set off clotting everywhere.",
       "ref": "Transfusion reactions chapter, complications"
      },
      {
       "t": "Liver cancer and gallstones",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "These are not dangers of the next hours."
      },
      {
       "t": "Stroke and glaucoma",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "They are not the usual result of this reaction."
      },
      {
       "t": "None, now that the bag is off",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The damage continues for hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A frail man of 80 has had three bags. Now SpO₂ is 84%, BP 180/100, with high neck veins and wet lungs. What is this, and what do you do?",
     "sec": "scenarios",
     "teach": "Overload (TACO): high pressure, high neck veins. TRALI: within 6 hours, low or normal pressure, no overload, and diuretics may harm.",
     "options": [
      {
       "t": "Too much volume: stop, sit him up, oxygen, furosemide",
       "ok": true,
       "why": "High pressure and full neck veins mean that he is overloaded.",
       "ref": "Transfusion reactions chapter, scenarios"
      },
      {
       "t": "Anaphylaxis: adrenaline into the muscle",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "His pressure is high, and he has no hives or wheeze."
      },
      {
       "t": "Give the fourth bag faster",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His lungs are already flooded, and it would drown him."
      },
      {
       "t": "Lung injury from antibodies: more saline",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Saline would worsen the overload shown by his neck veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Mild",
     "q": "A young man has a temperature of 38.3 °C during a transfusion. He feels well, his pressure is normal, and the label matches. What now?",
     "sec": "scenarios",
     "teach": "Mild fever, otherwise well, identity correct: paracetamol, observe, and restart slowly. Anything more: do not restart.",
     "options": [
      {
       "t": "Pause, check the label again, give paracetamol, then restart slowly under watch",
       "ok": true,
       "why": "This is the common, harmless fever reaction, once the rest is excluded.",
       "ref": "Transfusion reactions chapter, scenarios"
      },
      {
       "t": "Continue without looking",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Every fever deserves a pause and a label check."
      },
      {
       "t": "Destroy the bag and never transfuse him again",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "This would deny him blood he needs."
      },
      {
       "t": "Adrenaline into the muscle",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "He has no signs of anaphylaxis."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Any reaction: stop, saline, read the wristband and the bag.</b></li><li>Chills, back pain and dark urine = wrong blood until proved otherwise.</li><li>Call the laboratory: there may be a second victim.</li><li>Two people check at the bedside, for every bag.</li></ul>"
  });

  add({
   "id": "lime-in-the-eye-5f",
   "chapter": "chemical-eye-injury",
   "chapterTitle": "Chemical eye injury (acid and alkali burns)",
   "title": "White paste from the doma box",
   "teaser": "A five-year-old girl squeezed a tube of lime paste kept for doma, and it burst into her eye. The family wants to drive her straight to the eye hospital.",
   "specialty": "Eye / Emergency",
   "hue": 185,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Water Before Wheels",
   "diagnosis": "Alkali burn of the eye from lime",
   "patient": "Girl, 5 years, 17 kg",
   "setting": "Primary health centre",
   "vitals": {
    "Pulse": "132",
    "RR": "26",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Alkali keeps sinking into the eye until it is washed out."
   },
   "objectives": [
    {
     "t": "Wash before anything else",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Find the hidden lime",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Judge the damage and refer",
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
   "intro": "<p><b>White paste burst into her right eye</b> ten minutes ago. She screams and will not open it.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "What, when, which eye, washing so far, glasses, other injuries, vaccines",
       "a": "<b>Lime paste (alkali); ten minutes ago; right eye; wiped with a dry cloth only; no other injury; vaccines complete.</b>",
       "k": "key",
       "min": 1,
       "why": "Alkali is worse than acid because it melts its way inwards. Nobody has washed it yet.",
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
       "t": "Quick look, not delaying the wash: lids, white specks, colour of the eye",
       "a": "<b>Lids shut tight; white specks on the lashes and under the upper lid; eye red, with one pale patch beside the cornea.</b>",
       "k": "key",
       "min": 1,
       "why": "A pale patch means that blood vessels are burnt. It looks calmer, but it is worse.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "pH paper in the lower lid",
       "tier": 1,
       "tat": 1,
       "a": "<b>pH 9.5.</b>",
       "k": "key",
       "why": "A normal eye is about 7. This is strongly alkaline.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "The eye hospital is three hours away. What comes first?",
     "sec": "glance",
     "teach": "Wash now, where you stand, with saline or clean tap water, at least 1 litre, with the lids held open. Everything else waits.",
     "options": [
      {
       "t": "Wash the eye here and now with at least 1 litre of saline or clean water",
       "ok": true,
       "why": "Minutes of washing save more sight than any later operation.",
       "ref": "Chemical eye injury chapter, glance"
      },
      {
       "t": "Drive at once, and let the specialist wash it",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Three hours of alkali would destroy the eye."
      },
      {
       "t": "Neutralise it with lemon juice",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The reaction makes heat, and adds a second burn. STANDARD."
      },
      {
       "t": "Test her vision first",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "It can wait. The lime cannot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How",
     "multi": true,
     "q": "How do you wash well? Select all.",
     "sec": "manage",
     "teach": "Numbing drops, hold the lids open, turn the upper lid out twice, sweep out particles with a wet cotton bud, and let the water run from nose to ear side.",
     "options": [
      {
       "t": "Turn out the upper lid and sweep away every white speck",
       "ok": true,
       "why": "A hidden grain of lime goes on burning for hours.",
       "ref": "Chemical eye injury chapter, pearls"
      },
      {
       "t": "Use numbing drops, and someone to hold her gently",
       "ok": true,
       "why": "She cannot open the eye against the pain. STANDARD.",
       "ref": "Chemical eye injury chapter, populations; drops STANDARD"
      },
      {
       "t": "Hold the lids open while the water runs",
       "ok": true,
       "why": "Water on closed lids does not reach the burn.",
       "ref": "Chemical eye injury chapter, glance"
      },
      {
       "t": "Cover the eye with a tight pad straight away",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It traps the lime against the eye."
      },
      {
       "t": "Use a few drops from an eye-drop bottle",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Drops are not a wash. It takes at least a litre."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "When to stop",
     "q": "After one litre the pH is 7.0. What now?",
     "sec": "scenarios",
     "teach": "Target 7.0. Check again every 15 minutes for an hour or more. If it climbs, wash again and search for particles.",
     "options": [
      {
       "t": "Wait and test again every 15 minutes, and wash again if it rises",
       "ok": true,
       "why": "Alkali leaks back out of the tissues, or from a hidden grain.",
       "ref": "Chemical eye injury chapter, glance and scenarios"
      },
      {
       "t": "Stop: one normal value is enough",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The pH often climbs again."
      },
      {
       "t": "Wash all night, whatever the pH",
       "ok": false,
       "harm": 35,
       "pit": "delay",
       "why": "Once it stays at 7.0, she needs the specialist."
      },
      {
       "t": "Aim for a pH of 5",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "An acid eye is also a burnt eye."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Severity",
     "q": "Part of the white of the eye stays pale and bloodless. What does it mean?",
     "sec": "scenarios",
     "teach": "Pale edge around the cornea (limbal ischaemia) = the stem cells that repair the cornea are dying. The more of the edge is pale, the worse the outlook.",
     "options": [
      {
       "t": "A severe burn: same-day eye specialist",
       "ok": true,
       "why": "The pale edge is the best guide to the final sight.",
       "ref": "Chemical eye injury chapter, scenarios and glance"
      },
      {
       "t": "A good sign, because it is not red",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "White is worse than red here."
      },
      {
       "t": "An old scar",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She was well this morning."
      },
      {
       "t": "Lime that will dissolve by itself",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It is burnt tissue without blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the journey",
     "q": "The pH stays at 7.0. What do you give for the journey?",
     "sec": "pearls",
     "teach": "Antibiotic drops or ointment, pain relief, a loose shield and a phone call ahead. Steroid drops only on the specialist's advice. Later: vitamin C and others, by the specialist.",
     "options": [
      {
       "t": "Chloramphenicol eye drops, pain relief and a phone call to the eye team",
       "ok": true,
       "why": "They protect the raw surface, and the team will be ready.",
       "ref": "Chemical eye injury chapter, drugs"
      },
      {
       "t": "Steroid drops for a month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without a specialist's review they can let the cornea melt."
      },
      {
       "t": "Numbing drops to take home",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Repeated use stops healing and damages the cornea. STANDARD."
      },
      {
       "t": "Honey in the eye",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It is not clean, and it does not help this burn."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Chemical in the eye: wash first, and travel later.</b></li><li>At least 1 litre, lids open, upper lid turned out.</li><li>Stop at pH 7.0, but test again every 15 minutes.</li><li>A white, bloodless eye is a severe burn. Keep doma lime away from children.</li></ul>"
  });

  add({
   "id": "cyst-and-sudden-vomit-22f",
   "chapter": "ovarian-torsion",
   "chapterTitle": "Ovarian (adnexal) torsion",
   "title": "The scan shows blood flow",
   "teaser": "A 22-year-old woman doubled over with one-sided pelvic pain and vomiting. The scan shows a cyst. 'Blood flow is present,' says the report, 'so she can go home.'",
   "specialty": "Gynaecology / Surgery",
   "hue": 310,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Untwist and Keep",
   "diagnosis": "Ovarian torsion",
   "patient": "Woman, 22 years, 49 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "Pulse": "110",
    "BP": "118/72",
    "Temp": "37.4 °C",
    "RR": "22"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The ovary is losing its blood supply."
   },
   "objectives": [
    {
     "t": "Suspect a twist from the story",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not be calmed by the scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save the ovary",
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
   "intro": "<p><b>Sudden, severe pain</b> low on the right, with repeated <b>vomiting</b>, since four hours ago.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, earlier short attacks, periods, pregnancy, discharge, fever, bowels, urine, past cyst",
       "a": "<b>Began while turning in bed; two shorter attacks last week; last period two weeks ago; no discharge or fever; a cyst was seen three months ago; wants children.</b>",
       "k": "key",
       "min": 1,
       "why": "Attacks that come and go suggest twisting and untwisting. The cyst is the weight that swings.",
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
       "t": "Belly, right lower side, pelvic examination, back, groin",
       "a": "<b>Tender low on the right without rigidity; a tender lump beside the womb; no pain on moving the cervix; back not tender.</b>",
       "k": "key",
       "min": 1,
       "why": "A tender lump on one side, with no fever, points to the ovary.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Pregnancy test",
       "tier": 1,
       "tat": 3,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It is the first test for every woman with this pain. A pregnancy outside the womb kills.",
       "sec": "invest"
      },
      {
       "t": "Pelvic ultrasound with Doppler",
       "tier": 2,
       "tat": 30,
       "a": "<b>Right ovary 8 cm and swollen, with a 6 cm cyst; blood flow present; left ovary 3 cm.</b>",
       "k": "key",
       "why": "Flow can still be present in a twisted ovary, because it has two blood supplies.",
       "sec": "invest"
      },
      {
       "t": "Blood count and CRP",
       "tier": 1,
       "tat": 30,
       "a": "<b>White cells 11,800; CRP 6 mg/L.</b>",
       "k": "key",
       "why": "Nearly normal tests do not exclude a twist.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Think",
     "q": "Which story makes you think of a twisted ovary first?",
     "sec": "glance",
     "teach": "Sudden one-sided pain + vomiting + a cyst of 5 cm or more = torsion until proven otherwise. Pregnancy and fertility treatment also raise the risk.",
     "options": [
      {
       "t": "Sudden one-sided pain with vomiting, and a cyst of 5 cm or more",
       "ok": true,
       "why": "Her cyst is 6 cm, and the pain began in a second.",
       "ref": "Ovarian torsion chapter, glance"
      },
      {
       "t": "Slow pain over months",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That suggests other illnesses, such as endometriosis."
      },
      {
       "t": "Pain with fever and discharge on both sides",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That suggests pelvic infection."
      },
      {
       "t": "Burning when passing urine",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "That suggests a bladder infection."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The report",
     "q": "The report says 'blood flow present, torsion excluded'. What do you answer?",
     "sec": "pearls",
     "teach": "Normal Doppler flow does not exclude torsion. No scan sign can. The decision is clinical.",
     "options": [
      {
       "t": "Flow does not exclude a twist. She needs an urgent operation",
       "ok": true,
       "why": "The ovary has two arteries, and flow stops late.",
       "ref": "Ovarian torsion chapter, glance and pearls"
      },
      {
       "t": "Good: send her home with painkillers",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She could lose the ovary by tonight."
      },
      {
       "t": "Repeat the scan tomorrow",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Tomorrow may be too late."
      },
      {
       "t": "Start antibiotics for pelvic infection",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She has no fever, discharge or cervical pain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before theatre",
     "multi": true,
     "q": "What do you do while theatre prepares? Select all.",
     "sec": "manage",
     "teach": "Pain relief, a drug for vomiting, IV fluid, nothing by mouth, consent that says the aim is to save the ovary. Refer fast if laparoscopy is not available.",
     "options": [
      {
       "t": "Morphine and a medicine for vomiting",
       "ok": true,
       "why": "She is suffering, and pain relief does not hide the diagnosis.",
       "ref": "Ovarian torsion chapter, drugs"
      },
      {
       "t": "Explain that the aim is to untwist and keep the ovary",
       "ok": true,
       "why": "She wants children. Consent should say so clearly.",
       "ref": "Ovarian torsion chapter, glance"
      },
      {
       "t": "Nothing by mouth, with IV fluid",
       "ok": true,
       "why": "She has vomited, and needs an anaesthetic. STANDARD.",
       "ref": "Ovarian torsion chapter, manage; STANDARD"
      },
      {
       "t": "Wait for a tumour marker result",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "It takes days, and the ovary has hours."
      },
      {
       "t": "Puncture the cyst through the skin in the ward",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It does not untwist the ovary, and can spill what is inside."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Black ovary",
     "q": "The surgeon untwists it, but the ovary is still black. Should it be removed?",
     "sec": "scenarios",
     "teach": "No. Colour is a poor guide. Most dark ovaries recover their function. Keep it, and scan again at 6–12 weeks.",
     "options": [
      {
       "t": "No: leave it in, and scan again in 6–12 weeks",
       "ok": true,
       "why": "Most dark ovaries recover, and she wants children.",
       "ref": "Ovarian torsion chapter, glance, scenarios and followup"
      },
      {
       "t": "Yes: black means dead",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The colour is from trapped blood, and often fades."
      },
      {
       "t": "Yes, and take the other one to be safe",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "She would go into menopause at 22."
      },
      {
       "t": "Twist it back and close",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "That would finish the damage."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A girl of 9 has sudden right-sided belly pain and vomiting. Appendix scan is normal. The team says, 'She is too young for ovary trouble.' What do you say?",
     "sec": "populations",
     "teach": "Children's ovaries can twist, even without a cyst. Ask for a pelvic scan, and involve a surgeon early.",
     "options": [
      {
       "t": "Ovaries can twist at any age: scan the pelvis and call the surgeon",
       "ok": true,
       "why": "In children even a normal ovary can twist.",
       "ref": "Ovarian torsion chapter, populations"
      },
      {
       "t": "Agree, and give a laxative",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Constipation does not start in one second with vomiting."
      },
      {
       "t": "Wait for her first period",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Her ovary cannot wait years, or even hours."
      },
      {
       "t": "Give antibiotics for a week",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "They do not untwist anything."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sudden one-sided pelvic pain with vomiting = a twisted ovary until proved otherwise.</b></li><li>A pregnancy test comes first, always.</li><li>Blood flow on Doppler does not exclude it.</li><li>Untwist and keep the ovary, even when it is black.</li></ul>"
  });

  add({
   "id": "pulse-thirty-four-71m",
   "chapter": "bradycardia-heart-block",
   "chapterTitle": "Bradycardia and heart block (AV block, sinus node dysfunction)",
   "title": "He faints between two heartbeats",
   "teaser": "A 71-year-old monk has fallen three times this week without warning. His pulse is so slow that the machine gives an alarm.",
   "specialty": "Cardiology / Emergency",
   "hue": 225,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Check the Pill Bag",
   "diagnosis": "Complete heart block",
   "patient": "Man, 71 years, 57 kg",
   "setting": "District hospital emergency room",
   "vitals": {
    "Pulse": "34",
    "BP": "82/48",
    "SpO2": "94%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next pause may not end."
   },
   "objectives": [
    {
     "t": "Decide whether the slow pulse is dangerous",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Keep the heart beating",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find a cause you can reverse",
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
   "intro": "<p>Three sudden faints in a week. Now he is <b>grey, sweating, with a pulse of 34</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Warning before fainting, chest pain, medicines, kidney disease, thyroid, pesticide, fever, injuries",
       "a": "<b>No warning at all; no chest pain; takes amlodipine only; no heart or eye drops; no pesticide contact; no kidney or thyroid disease; bruised cheek.</b>",
       "k": "key",
       "min": 1,
       "why": "A faint without warning suggests the heart. No pill or poison explains it.",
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
       "t": "Skin, neck veins, heart sounds, lungs, head, ankles",
       "a": "<b>Cold and grey; now and then a giant wave in the neck; first heart sound changes in loudness; few crackles; no head wound.</b>",
       "k": "key",
       "min": 1,
       "why": "Giant neck waves happen when the top and bottom of the heart beat out of step.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "12-lead ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>P waves at 80 and wide beats at 34, with no link between them.</b>",
       "k": "key",
       "why": "The upper and lower chambers have lost contact. Wide beats mean that the backup is weak.",
       "sec": "invest"
      },
      {
       "t": "Potassium, creatinine, TSH, troponin",
       "tier": 1,
       "tat": 30,
       "a": "<b>Potassium 4.4; creatinine 1.1 mg/dL; TSH normal; troponin negative.</b>",
       "k": "key",
       "why": "High potassium, a slow thyroid and a heart attack can all block the wiring.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Read",
     "q": "The upper and lower chambers beat on their own. Which block is it?",
     "sec": "glance",
     "teach": "First degree and Mobitz I: usually harmless. Mobitz II, 2:1, high-grade and complete block: dangerous. No link at all = complete.",
     "options": [
      {
       "t": "Complete (third-degree) heart block",
       "ok": true,
       "why": "No upper beat reaches the lower chambers.",
       "ref": "Bradycardia chapter, glance"
      },
      {
       "t": "First-degree block",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "There, every beat still gets through, only late."
      },
      {
       "t": "A fit athlete's heart",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is 71, grey and fainting."
      },
      {
       "t": "Mobitz I",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "There, the delay grows until one beat drops, and the link is still visible."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "q": "BP is 82/48. What do you give first?",
     "sec": "manage",
     "teach": "Adverse signs: shock, faint, chest pain, heart failure. Atropine 500 micrograms IV, repeated to a total of 3 mg: 3 mg ÷ 0.5 mg = 6 doses.",
     "options": [
      {
       "t": "Atropine 500 micrograms IV, while the pacing pads go on",
       "ok": true,
       "why": "It is quick and may help, but prepare the next step now.",
       "ref": "Bradycardia chapter, manage"
      },
      {
       "t": "Atropine 5 mg IV",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Ten times the dose brings confusion and a racing heart."
      },
      {
       "t": "Bisoprolol 5 mg",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It slows the heart further."
      },
      {
       "t": "Observe, because he is awake",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Shock and fainting mean that he is in danger."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No response",
     "q": "Atropine does nothing. The nearest cardiologist is five hours away. What now?",
     "sec": "pearls",
     "teach": "Atropine often fails in complete block with wide beats. Pace through the skin with sedation, or run adrenaline 2–10 micrograms a minute as a bridge.",
     "options": [
      {
       "t": "Pace through the chest pads, with an adrenaline drip as a bridge",
       "ok": true,
       "why": "Pads and drip can carry him to a pacing wire.",
       "ref": "Bradycardia chapter, manage and pearls"
      },
      {
       "t": "More atropine, up to 10 mg",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The limit is 3 mg, and it acts above the block."
      },
      {
       "t": "A shock from the defibrillator",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "A shock is for certain fast rhythms, not for slow ones."
      },
      {
       "t": "Send him by car without a monitor",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "He could stop on the road, with nobody to act."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cause",
     "multi": true,
     "q": "Before a permanent pacemaker, which causes must be excluded? Select all.",
     "sec": "manage",
     "teach": "Reversible: beta-blocker, calcium blocker or digoxin; high potassium; slow thyroid; heart attack; organophosphate poisoning.",
     "options": [
      {
       "t": "Beta-blockers, diltiazem, verapamil or digoxin",
       "ok": true,
       "why": "Stopping a drug can cure the block.",
       "ref": "Bradycardia chapter, manage and Bhutan note"
      },
      {
       "t": "High potassium",
       "ok": true,
       "why": "It is treated in minutes, not with a pacemaker.",
       "ref": "Bradycardia chapter, Bhutan note"
      },
      {
       "t": "A slow thyroid gland",
       "ok": true,
       "why": "Thyroid tablets can bring the pulse back.",
       "ref": "Bradycardia chapter, Bhutan note"
      },
      {
       "t": "Low vitamin C",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It does not cause heart block."
      },
      {
       "t": "Baldness",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "It has no link with this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Final step",
     "q": "All those causes are excluded. He feels better on the temporary wire. What is the lasting treatment?",
     "sec": "manage",
     "teach": "Complete block, Mobitz II and high-grade block without a reversible cause: permanent pacemaker, even if symptoms ease.",
     "options": [
      {
       "t": "A permanent pacemaker",
       "ok": true,
       "why": "It prevents both faints and sudden death.",
       "ref": "Bradycardia chapter, manage"
      },
      {
       "t": "Atropine tablets for life",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "They do not protect him, and cause confusion."
      },
      {
       "t": "Go home, as he feels well",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The block can stop the heart without warning."
      },
      {
       "t": "Strong tea every morning",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not repair the wiring."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A slow pulse with shock, faint, chest pain or wet lungs is an emergency.</b></li><li>Atropine 500 micrograms, up to 3 mg. Do not wait if it fails: pace.</li><li>Check the tablets, potassium and thyroid first.</li><li>Complete block or Mobitz II without a cause: permanent pacemaker.</li></ul>"
  });
})();
