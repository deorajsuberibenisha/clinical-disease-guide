/* Clinical Quest cases, set 469 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: squeezed hearts, blood and brains.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "pulse-that-fades-36m",
   "chapter": "cardiac-tamponade",
   "chapterTitle": "Cardiac tamponade",
   "title": "The pulse that fades when he breathes in",
   "teaser": "A 36-year-old porter has been breathless for three weeks. Someone gave him water tablets for swollen neck veins. Now he can hardly stand.",
   "specialty": "Cardiology / Emergency",
   "hue": 345,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Room to Beat",
   "diagnosis": "Cardiac tamponade from tuberculous pericarditis",
   "patient": "Man, 36 years, 54 kg",
   "setting": "Regional hospital emergency room",
   "vitals": {
    "BP": "84/62",
    "Pulse": "128",
    "Temp": "37.8 °C",
    "RR": "30"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His heart has no room to fill."
   },
   "objectives": [
    {
     "t": "Recognise a squeezed heart",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Drain it safely",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Find and treat the cause",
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
   "intro": "<p>Three weeks of fever, sweats and <b>growing breathlessness</b>. After water tablets he is <b>much worse</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Fever, weight, cough, TB contact, chest pain, injury, cancer, kidney disease, medicines",
       "a": "<b>Night sweats; lost 6 kg; brother had TB; dull chest pain, better when sitting forward; no injury or kidney disease; furosemide 40 mg twice daily for three days.</b>",
       "k": "key",
       "min": 1,
       "why": "Weeks of sweats and a contact suggest TB. The water tablets emptied a heart that was already short of blood.",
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
       "t": "Neck veins, heart sounds, lungs, pulse during breathing, limbs, lymph nodes",
       "a": "<b>Neck veins to the jaw; heart sounds faint; lungs clear; systolic falls by 22 mmHg when he breathes in; hands cold; nodes in the neck.</b>",
       "k": "key",
       "min": 1,
       "why": "A fall of more than 10 mmHg is abnormal, and points to a squeezed heart.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Bedside echo",
       "tier": 1,
       "tat": 5,
       "a": "<b>A large black ring of fluid; the right side of the heart folds inwards with every beat; the big vein does not collapse.</b>",
       "k": "key",
       "why": "It confirms the diagnosis in one minute.",
       "sec": "invest"
      },
      {
       "t": "ECG and chest X-ray",
       "tier": 1,
       "tat": 15,
       "a": "<b>Small waves that change height from beat to beat; heart shadow like a flask.</b>",
       "k": "key",
       "why": "The heart is swinging in the fluid.",
       "sec": "invest"
      },
      {
       "t": "HIV test, creatinine, blood count",
       "tier": 1,
       "tat": 20,
       "a": "<b>HIV negative; creatinine 1.5 mg/dL; haemoglobin 11 g/dL.</b>",
       "k": "key",
       "why": "Always test for HIV in TB. The kidneys feel the poor flow.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why shock",
     "q": "High neck veins, faint heart sounds, clear lungs, low pressure. What is the cause?",
     "sec": "presentation",
     "teach": "Low pressure + high neck veins + faint sounds, with clear lungs. Look-alikes: tension pneumothorax, big lung clot, right heart infarct.",
     "options": [
      {
       "t": "Fluid around the heart is stopping it from filling",
       "ok": true,
       "why": "The echo shows the right side being squeezed.",
       "ref": "Tamponade chapter, presentation"
      },
      {
       "t": "Heart failure: more furosemide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The tablets made him worse, as his heart needs filling."
      },
      {
       "t": "Blood loss",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "His neck veins would be flat."
      },
      {
       "t": "Asthma",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It does not cause low pressure with full neck veins."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Bridge",
     "q": "The team needs 15 minutes to prepare. What helps in the meantime?",
     "sec": "manage",
     "teach": "A fluid bolus keeps the heart filled (250–500 mL, STANDARD). No diuretics or GTN. Avoid intubation before drainage: pressure in the chest stops the filling.",
     "options": [
      {
       "t": "A bolus of saline, and let him sit as he likes",
       "ok": true,
       "why": "More filling pressure holds the heart open for a while.",
       "ref": "Tamponade chapter, manage; volume STANDARD"
      },
      {
       "t": "GTN under the tongue",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would empty his heart."
      },
      {
       "t": "Intubate him first, to be safe",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The ventilator's pressure can stop his heart."
      },
      {
       "t": "Another furosemide injection",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would remove what little filling he has."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain",
     "q": "What is the treatment that saves him?",
     "sec": "manage",
     "teach": "Drain the fluid with echo guidance, and leave a drain until it gives less than 25–50 mL a day. Surgery for injury, aortic tear or clotted blood.",
     "options": [
      {
       "t": "Drain the sac with a needle and tube, guided by echo",
       "ok": true,
       "why": "Taking out even 50 mL can bring back the pressure. STANDARD.",
       "ref": "Tamponade chapter, manage"
      },
      {
       "t": "TB tablets first, and drain next week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He will be dead within hours."
      },
      {
       "t": "A chest tube in the right lung space",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "The fluid is around the heart, not the lung."
      },
      {
       "t": "Steroids alone",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "They do not remove the fluid."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The fluid",
     "q": "600 mL of straw-coloured fluid drains, and he can speak again. What do you do with the fluid?",
     "sec": "invest",
     "teach": "Send it for cells, protein, LDH, ADA, Gram and TB stains, Xpert, culture and cancer cells. TB is a leading cause here.",
     "options": [
      {
       "t": "Send it for TB tests (ADA, Xpert, culture), cells and cancer cells",
       "ok": true,
       "why": "It will name the cause and the cure.",
       "ref": "Tamponade chapter, investigations and Bhutan note"
      },
      {
       "t": "Throw it away: he is better",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Without a cause, it will return."
      },
      {
       "t": "Only measure its colour",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Colour does not prove a cause."
      },
      {
       "t": "Put it back slowly",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is the poison, not the medicine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "After",
     "multi": true,
     "q": "ADA is high and Xpert finds TB. What belongs in his plan? Select all.",
     "sec": "complications",
     "teach": "TB treatment for 6 months (STANDARD), contact tracing, repeat echo. Late danger: a thick stiff sac (constriction), with swollen belly and legs.",
     "options": [
      {
       "t": "Full TB treatment, and testing of his family",
       "ok": true,
       "why": "It cures him and protects them.",
       "ref": "Tamponade chapter, manage; length STANDARD"
      },
      {
       "t": "Repeat echo in the coming weeks",
       "ok": true,
       "why": "The fluid can return without warning.",
       "ref": "Tamponade chapter, complications"
      },
      {
       "t": "Watch for swelling of the belly and legs in later months",
       "ok": true,
       "why": "The sac can become a stiff shell.",
       "ref": "Tamponade chapter, complications"
      },
      {
       "t": "Furosemide every day to prevent it",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It harmed him before, by emptying his heart."
      },
      {
       "t": "No follow-up, once the drain is out",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Return and stiffening would be missed."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Low pressure + high neck veins + clear lungs: put an echo on the heart.</b></li><li>No diuretics, no GTN, no early intubation.</li><li>Fluid as a bridge, and the drain is the treatment.</li><li>Test the fluid for TB.</li></ul>"
  });

  add({
   "id": "the-blood-is-not-clotting-28m",
   "chapter": "major-haemorrhage",
   "chapterTitle": "Major haemorrhage and massive transfusion (adults)",
   "title": "The blood on the floor does not clot",
   "teaser": "A 28-year-old man was crushed when his vehicle rolled. One hour later he is grey and cold, and the blood on the trolley stays liquid.",
   "specialty": "Trauma / Critical care",
   "hue": 0,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Blood for Blood",
   "diagnosis": "Major haemorrhage after trauma",
   "patient": "Man, 28 years, 65 kg",
   "setting": "Regional referral hospital",
   "vitals": {
    "BP": "74/40",
    "Pulse": "146",
    "Temp": "34.6 °C",
    "RR": "32"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Cold, acid blood cannot clot."
   },
   "objectives": [
    {
     "t": "Stop the leak first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Replace blood with blood",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Break the deadly circle",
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
   "intro": "<p>One hour after a vehicle rolled over him, he is <b>grey, cold and bleeding</b> from the thigh and pelvis.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time of injury, where he bled, medicines, allergies, fluids given on the way, last meal",
       "a": "<b>70 minutes ago; soaked trousers and a pool at the scene; no blood thinners; three litres of cold saline in the ambulance.</b>",
       "k": "key",
       "min": 1,
       "why": "Three litres of cold saline thinned and cooled his blood.",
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
       "t": "Open bleeding, chest, belly, pelvis, long bones, back, mind, skin",
       "a": "<b>Spurting wound in the left thigh; chest equal; belly soft; pelvis painful and unstable; confused; hands white.</b>",
       "k": "key",
       "min": 1,
       "why": "Look on the floor and in four places: chest, belly, pelvis, thighs.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Blood group and match, haemoglobin, clotting, fibrinogen",
       "tier": 1,
       "tat": 20,
       "a": "<b>Haemoglobin 7.2 g/dL; INR 1.9; fibrinogen 0.9 g/L; platelets 84,000.</b>",
       "k": "key",
       "why": "The clotting has already failed. Repeat every 30–60 minutes.",
       "sec": "invest"
      },
      {
       "t": "Blood gas, lactate, ionised calcium",
       "tier": 1,
       "tat": 5,
       "a": "<b>pH 7.12; lactate 9; ionised calcium 0.86 mmol/L.</b>",
       "k": "key",
       "why": "Stored blood contains citrate, which binds calcium.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of chest and belly",
       "tier": 1,
       "tat": 5,
       "a": "<b>No fluid in the belly or around the heart.</b>",
       "k": "key",
       "why": "It steers you to the pelvis and thigh.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "multi": true,
     "q": "What do you do in the first two minutes? Select all.",
     "sec": "manage",
     "teach": "Press, tourniquet, pelvic binder. Call the major haemorrhage protocol. Blood comes early. Warm everything.",
     "options": [
      {
       "t": "Tourniquet or firm pressure on the thigh",
       "ok": true,
       "why": "A spurting artery kills in minutes.",
       "ref": "Major haemorrhage chapter, manage; tourniquet STANDARD"
      },
      {
       "t": "A binder around the hips",
       "ok": true,
       "why": "It closes the pelvis and slows hidden bleeding. STANDARD.",
       "ref": "Major haemorrhage chapter, manage; binder STANDARD"
      },
      {
       "t": "Call the major haemorrhage protocol",
       "ok": true,
       "why": "The blood bank, surgeon and donors all need the time.",
       "ref": "Major haemorrhage chapter, manage"
      },
      {
       "t": "Send him for a full-body CT first",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could die in the scanner."
      },
      {
       "t": "Wait for the haemoglobin before calling",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It falls late, and the clock does not stop."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tranexamic acid",
     "q": "It is 70 minutes since the injury. Which dose of tranexamic acid?",
     "sec": "manage",
     "teach": "Within 3 hours of injury: 1 g IV over 10 minutes (time STANDARD), then 1 g over 8 hours. After 3 hours the benefit is lost.",
     "options": [
      {
       "t": "1 g IV now, then 1 g over 8 hours",
       "ok": true,
       "why": "He is well inside three hours.",
       "ref": "Major haemorrhage chapter, manage"
      },
      {
       "t": "10 g IV now",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times the dose can cause fits."
      },
      {
       "t": "None: it only works in childbirth",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It lowers deaths in trauma, if given early."
      },
      {
       "t": "Wait until tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Each hour of delay lowers the benefit, and after three it is lost."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What to pour in",
     "q": "BP is 74/40. What do you run into him?",
     "sec": "glance",
     "teach": "Red cells and plasma about 1:1, then guided by tests. Fibrinogen above 1.5 g/L, platelets above 50. No cryoprecipitate: plasma contains fibrinogen.",
     "options": [
      {
       "t": "Warm red cells and plasma, one to one",
       "ok": true,
       "why": "He is losing whole blood, and needs its parts back.",
       "ref": "Major haemorrhage chapter, glance"
      },
      {
       "t": "Three more litres of saline",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It thins what clotting he has left."
      },
      {
       "t": "Noradrenaline alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It only squeezes pipes that are empty."
      },
      {
       "t": "Red cells only, ten units",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "Without plasma he will not clot."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hidden thief",
     "q": "After six units he still oozes, and his heart weakens. Ionised calcium is 0.86. What do you give?",
     "sec": "manage",
     "teach": "Citrate in stored blood binds calcium. Low calcium weakens the heart and clotting. Give calcium IV, and check it again and again.",
     "options": [
      {
       "t": "Calcium IV, and repeat the measurement",
       "ok": true,
       "why": "Clotting and heartbeat both need calcium.",
       "ref": "Major haemorrhage chapter, manage and pearls"
      },
      {
       "t": "Potassium IV",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Stored blood already raises potassium."
      },
      {
       "t": "Vitamin C",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It does not help the clotting here."
      },
      {
       "t": "Heparin",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It stops clotting, and he is bleeding to death."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another patient",
     "q": "A man with cirrhosis vomits bright blood. A colleague reaches for tranexamic acid. What do you say?",
     "sec": "scenarios",
     "teach": "Not for bleeding from the gut: no benefit and more clots. Varices: terlipressin (or octreotide), antibiotic (STANDARD), endoscopy.",
     "options": [
      {
       "t": "Not for gut bleeding: give terlipressin, and arrange endoscopy",
       "ok": true,
       "why": "It does not help there, and can cause clots.",
       "ref": "Major haemorrhage chapter, scenarios and pearls"
      },
      {
       "t": "Yes, double the dose",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "More risk, and still no benefit."
      },
      {
       "t": "Yes, and skip the endoscopy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The bleeding vein must be banded."
      },
      {
       "t": "Give nothing and wait",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He could bleed to death while you wait."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Stop the leak, call the protocol, and give blood for blood.</b></li><li>Tranexamic acid within 3 hours: 1 g, then 1 g over 8 hours.</li><li>Keep him warm, and correct calcium.</li><li>Litres of saline make bleeding worse.</li></ul>"
  });

  add({
   "id": "green-water-silent-baby",
   "chapter": "meconium-aspiration-syndrome",
   "chapterTitle": "Meconium aspiration syndrome (MAS)",
   "title": "Green water, silent baby",
   "teaser": "The waters are thick and green. The baby is born limp and does not cry. Someone holds a suction tube, and someone else calls for a camera.",
   "specialty": "Neonatology",
   "hue": 110,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Breath in the First Minute",
   "diagnosis": "Meconium aspiration syndrome with high pressure in the lung vessels",
   "patient": "Girl, newborn, 3.4 kg",
   "setting": "Regional hospital birth room",
   "vitals": {
    "Pulse": "82",
    "RR": "0",
    "SpO2": "58%",
    "Temp": "36.4 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Every second without air harms her brain."
   },
   "objectives": [
    {
     "t": "Do the right thing in the first minute",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Support her lungs gently",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise the hidden shunt",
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
   "intro": "<p>Born at 41 weeks through <b>thick green water</b>. She is <b>limp and not breathing</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks, waters, baby's heart in labour, fever, sugar, medicines, bleeding",
       "a": "<b>41 weeks and 4 days; green for six hours; slow heartbeats in the last 20 minutes; no fever, diabetes or bleeding.</b>",
       "k": "key",
       "min": 1,
       "why": "Babies who are late and short of oxygen pass stool before birth.",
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
       "t": "Breathing, heart rate, tone; then skin, cord, chest",
       "a": "<b>No breaths; heart 82; limp; nails and cord stained green.</b>",
       "k": "key",
       "min": 1,
       "why": "Only three things count now: breathing, heart rate and tone.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Later: chest X-ray, blood gas, glucose",
       "tier": 1,
       "tat": 20,
       "a": "<b>Patchy shadows with overfilled lungs, no leak; pH 7.18; glucose 62 mg/dL.</b>",
       "k": "key",
       "why": "These come after she is breathing, never before.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "She is limp and not breathing. What do you do now?",
     "sec": "glance",
     "teach": "Dry, warm, stimulate, and start bag-and-mask breaths within one minute. No routine suction of the windpipe, even if she is limp.",
     "options": [
      {
       "t": "Dry her, and give breaths with a bag and mask",
       "ok": true,
       "why": "Air is the medicine. Suction would delay it.",
       "ref": "MAS chapter, glance and scenarios"
      },
      {
       "t": "Intubate and suck out the windpipe first",
       "ok": false,
       "harm": 70,
       "pit": "delay",
       "why": "This is no longer advised as a routine, because it delays the first breath."
      },
      {
       "t": "Hold her upside down and slap her",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It injures, and does not open the lungs."
      },
      {
       "t": "Suction the nose and mouth for two minutes",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Two minutes without air is far too long."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If the chest does not move",
     "q": "You give breaths, but the chest does not rise. What next?",
     "sec": "manage",
     "teach": "Correct the mask and head position, open the mouth, raise the pressure. If it is still blocked: look and suck out the windpipe. Suction is for a block only.",
     "options": [
      {
       "t": "Fix the mask and head position, and suck out the windpipe only if it is truly blocked",
       "ok": true,
       "why": "Most failures are due to a leak or a bent neck.",
       "ref": "MAS chapter, manage; steps STANDARD"
      },
      {
       "t": "Start chest compressions at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Without air in the lungs they do not help her."
      },
      {
       "t": "Adrenaline first",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Air comes before any drug in a newborn. STANDARD."
      },
      {
       "t": "Stop, and declare her dead",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Her heart is beating at 82."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the ward",
     "multi": true,
     "q": "She now breathes fast, and grunts. What does she need? Select all.",
     "sec": "manage",
     "teach": "Oxygen to 92–97%, CPAP, warmth, glucose, antibiotics until cultures are known, gentle ventilation. Transfer early if she needs more.",
     "options": [
      {
       "t": "Oxygen or CPAP, aiming for 92–97%",
       "ok": true,
       "why": "Too little feeds the shunt, and too much injures.",
       "ref": "MAS chapter, manage"
      },
      {
       "t": "Ampicillin and gentamicin until the cultures are back",
       "ok": true,
       "why": "Infection looks the same on the first day.",
       "ref": "MAS chapter, manage"
      },
      {
       "t": "Warmth and glucose checks",
       "ok": true,
       "why": "Cold and low sugar raise the pressure in her lungs.",
       "ref": "MAS chapter, manage"
      },
      {
       "t": "Fast, hard breaths to wash out carbon dioxide",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The overfilled lungs could burst."
      },
      {
       "t": "A bath, to remove the green colour",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It would cool her at the worst time."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two numbers",
     "q": "The right hand shows 94% and the foot 79%. What does the gap mean?",
     "sec": "scenarios",
     "teach": "94 − 79 = 15%. Blood is bypassing the lungs, because the lung vessels stay closed (PPHN). Echo, good oxygen and pressure, inhaled nitric oxide, sildenafil.",
     "options": [
      {
       "t": "The lung vessels are still closed, and blue blood is slipping past the lungs",
       "ok": true,
       "why": "It needs an echo, and early transfer to a unit with nitric oxide.",
       "ref": "MAS chapter, scenarios"
      },
      {
       "t": "The foot is cold: ignore it",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A steady gap of 15% is a danger sign."
      },
      {
       "t": "The machine is broken",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Check it once, and then believe it."
      },
      {
       "t": "She needs less oxygen",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Low oxygen closes the lung vessels still more."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sudden fall",
     "q": "On the ventilator she suddenly drops to 52%. The right side of the chest is still, and glows when you hold a light against it. What do you do?",
     "sec": "scenarios",
     "teach": "Air leak (pneumothorax): glow with a cold light. Drain it with a needle, then a tube. Do not wait for an X-ray if she is dying.",
     "options": [
      {
       "t": "Let the trapped air out with a needle, and then put in a chest drain",
       "ok": true,
       "why": "Meconium traps air, and lungs burst easily.",
       "ref": "MAS chapter, scenarios"
      },
      {
       "t": "Raise the ventilator pressure",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "More pressure means more leak."
      },
      {
       "t": "Wait 40 minutes for an X-ray",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "She does not have 40 minutes."
      },
      {
       "t": "Give surfactant",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It does not remove trapped air."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Limp baby in green water: breaths first, no routine suction.</b></li><li>One golden minute.</li><li>Oxygen 92–97%, gentle pressures, antibiotics, warmth.</li><li>Compare the right hand with the foot.</li></ul>"
  });

  add({
   "id": "melting-jaw-lump-9m",
   "chapter": "tumour-lysis-syndrome",
   "chapterTitle": "Tumour lysis syndrome",
   "title": "The lump is melting too fast",
   "teaser": "A nine-year-old boy's huge jaw lump is shrinking one day after treatment began. Everyone is happy, except that he has not passed urine and his fingers cramp.",
   "specialty": "Paediatric oncology",
   "hue": 300,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Watch the Four Numbers",
   "diagnosis": "Tumour lysis syndrome after starting treatment for Burkitt lymphoma",
   "patient": "Boy, 9 years, 28 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "104",
    "BP": "126/84",
    "RR": "24",
    "SpO2": "97%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Potassium from dying cancer cells can stop his heart."
   },
   "objectives": [
    {
     "t": "Predict it before it happens",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Treat the deadliest number first",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the kidneys",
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
   "intro": "<p><b>24 hours after his first chemotherapy</b>, the lump is smaller. But he is sleepy, cramping, and has <b>passed no urine for eight hours</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Diagnosis, size, drug and time, fluids given, urine, cramps, vomiting, G6PD, kidneys",
       "a": "<b>Burkitt lymphoma, very large; first drugs yesterday at 9 am; fluid drip stopped overnight for lack of a cannula; no urine since 1 am; G6PD never tested.</b>",
       "k": "key",
       "min": 1,
       "why": "A big, fast tumour and a missed drip: the perfect setting.",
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
       "t": "Awareness, lump, hands when the cuff is up, heart rhythm, swelling, bladder",
       "a": "<b>Sleepy; lump half its size; hand cramps when the cuff is inflated; a few extra beats; ankles slightly swollen; bladder empty.</b>",
       "k": "key",
       "min": 1,
       "why": "Hand cramp under the cuff means low calcium. An empty bladder means that the kidneys have stopped.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, phosphate, calcium, uric acid, creatinine",
       "tier": 1,
       "tat": 20,
       "a": "<b>Potassium 6.9 mmol/L; phosphate 9.4 mg/dL; calcium 6.6 mg/dL; uric acid 16 mg/dL; creatinine 2.3 mg/dL.</b>",
       "k": "key",
       "why": "Three go up and one goes down. He has all four, with kidney injury.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 5,
       "a": "<b>Tall, pointed T waves; QRS slightly wide.</b>",
       "k": "key",
       "why": "The heart is already feeling the potassium.",
       "sec": "invest"
      },
      {
       "t": "G6PD test",
       "tier": 2,
       "tat": 60,
       "a": "<b>Pending.</b>",
       "k": "key",
       "why": "Rasburicase can destroy the red cells if G6PD is low.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Name",
     "q": "The tumour is melting, and he has got worse. What is happening?",
     "sec": "glance",
     "teach": "Dying cells spill potassium, phosphate and uric acid, and phosphate pulls calcium down. Usually 12–72 hours after treatment starts. Two or more changes = diagnosis.",
     "options": [
      {
       "t": "Dying cancer cells are flooding his blood",
       "ok": true,
       "why": "Three numbers up, calcium down, and kidneys failing.",
       "ref": "Tumour lysis chapter, glance"
      },
      {
       "t": "An allergy to chemotherapy",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It would bring rash or wheeze, not these numbers."
      },
      {
       "t": "The cancer is growing in the kidneys",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "The lump is shrinking, and it began within a day."
      },
      {
       "t": "He is only tired",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "No urine for eight hours is never tiredness."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First",
     "q": "Potassium is 6.9, with pointed T waves. What do you give first?",
     "sec": "scenarios",
     "teach": "Calcium gluconate to protect the heart (10%, 0.5 mL/kg × 28 = 14 mL slowly: dose STANDARD). Then insulin with glucose, and dialysis if it stays high.",
     "options": [
      {
       "t": "10% calcium gluconate, 14 mL slowly IV, then insulin with glucose",
       "ok": true,
       "why": "It steadies the heart within minutes, and buys time.",
       "ref": "Tumour lysis chapter, scenarios; dose STANDARD"
      },
      {
       "t": "Potassium in the drip, as he is not eating",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His potassium is already high enough to stop his heart."
      },
      {
       "t": "Sodium bicarbonate to make the urine alkaline",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It is no longer advised: calcium phosphate settles in the kidneys."
      },
      {
       "t": "Only repeat the test tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could die tonight of a stopped heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calcium rule",
     "q": "In another child calcium is 6.6 mg/dL, with no cramps and a normal ECG. Do you give calcium?",
     "sec": "scenarios",
     "teach": "No symptoms: no calcium. It joins the high phosphate and forms stones in kidneys and tissues. Give it only for cramps, fits or heart changes.",
     "options": [
      {
       "t": "No: treat the phosphate, and give calcium only if there are symptoms",
       "ok": true,
       "why": "Calcium and phosphate would turn to stone in the kidneys.",
       "ref": "Tumour lysis chapter, glance and scenarios"
      },
      {
       "t": "Yes, until the number is normal",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "The kidneys would pay for it."
      },
      {
       "t": "Yes, and vitamin D for a month",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It adds still more calcium and phosphate."
      },
      {
       "t": "Give phosphate",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is already far too high."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Kidneys",
     "multi": true,
     "q": "What helps his kidneys now? Select all.",
     "sec": "manage",
     "teach": "Fluids guided by urine and swelling, uric acid drug, no potassium or kidney-harming drugs, blood tests every 6 hours, early call for dialysis.",
     "options": [
      {
       "t": "Early call to the dialysis team",
       "ok": true,
       "why": "No urine, potassium 6.9 and creatinine 2.3 may not wait.",
       "ref": "Tumour lysis chapter, glance"
      },
      {
       "t": "Rasburicase for uric acid, once G6PD is known to be normal",
       "ok": true,
       "why": "It removes uric acid within hours, but is dangerous in G6PD deficiency.",
       "ref": "Tumour lysis chapter, glance and populations"
      },
      {
       "t": "Blood tests every 6 hours",
       "ok": true,
       "why": "The numbers change fast and without symptoms.",
       "ref": "Tumour lysis chapter, investigations"
      },
      {
       "t": "Ibuprofen for the cramps",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It can shut the kidneys down completely."
      },
      {
       "t": "Banana and orange juice for strength",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "They are full of potassium."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent",
     "q": "Next week another boy with the same huge tumour starts treatment. What should be done before the first dose?",
     "sec": "scenarios",
     "teach": "High risk: IV fluid from the day before (about 3 L/m² a day, STANDARD), rasburicase or allopurinol, G6PD test, tests every 6 hours, dialysis within reach.",
     "options": [
      {
       "t": "Fluids, a uric acid drug, G6PD test, and blood tests every 6 hours",
       "ok": true,
       "why": "It is far easier to prevent than to treat.",
       "ref": "Tumour lysis chapter, scenarios and Bhutan note"
      },
      {
       "t": "Begin first, and treat problems as they come",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The first problem may be a stopped heart."
      },
      {
       "t": "Restrict fluids to avoid swelling",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Dry kidneys fail faster under this load."
      },
      {
       "t": "Avoid chemotherapy for ever",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "This tumour is often curable."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>A big tumour that melts fast can kill through the blood.</b></li><li>Up: potassium, phosphate, uric acid. Down: calcium.</li><li>Treat potassium first. No calcium without symptoms.</li><li>Prevent: fluids, uric acid drug, G6PD test, tests every 6 hours.</li></ul>"
  });

  add({
   "id": "walks-like-a-sailor-7f",
   "chapter": "acute-ataxia-child",
   "chapterTitle": "Acute ataxia in children",
   "title": "She walks like a sailor",
   "teaser": "A seven-year-old girl has walked unsteadily for three weeks. She vomits every morning, then feels better and goes to school. She has been treated for worms and for 'stomach'.",
   "specialty": "Paediatric neurology",
   "hue": 250,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Morning Vomit",
   "diagnosis": "Tumour at the back of the brain with blocked fluid",
   "patient": "Girl, 7 years, 21 kg",
   "setting": "Regional hospital child clinic",
   "vitals": {
    "Pulse": "64",
    "BP": "124/80",
    "RR": "16",
    "Temp": "36.7 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Pressure is building inside her skull."
   },
   "objectives": [
    {
     "t": "Separate harmless from dangerous wobbling",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Act on raised pressure",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Ask what else could cause it",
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
   "intro": "<p>Three weeks of <b>unsteady walking</b> and <b>vomiting every morning</b>. She holds her head to one side.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Start, getting worse or better, time of vomiting, headache, recent illness, medicines at home, injury, school",
       "a": "<b>Slowly worse; vomits on waking, without nausea; headache wakes her; no chickenpox or fever; no medicines at home; handwriting has become bad.</b>",
       "k": "key",
       "min": 1,
       "why": "Worse on waking, and worse each week, means pressure. Harmless wobbling begins suddenly, and improves.",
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
       "t": "Walk, finger to nose, eyes, back of the eye, head position, reflexes, power, awareness",
       "a": "<b>Wide steps, falls to the right; misses her nose; eyes jerk; discs swollen; head tilted; reflexes present; a little sleepy.</b>",
       "k": "key",
       "min": 1,
       "why": "Swollen discs, a slow pulse and high pressure are warnings of a dangerous squeeze.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Urgent brain scan (MRI, or CT if faster)",
       "tier": 2,
       "tat": 45,
       "a": "<b>A 4 cm mass at the back of the brain; the fluid spaces above it are large.</b>",
       "k": "key",
       "why": "It explains everything, and shows blocked fluid.",
       "sec": "invest"
      },
      {
       "t": "Glucose and sodium",
       "tier": 1,
       "tat": 10,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "They are quick, and can also cause unsteadiness.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Danger or not",
     "q": "Which part of her story makes harmless post-viral wobbling unlikely?",
     "sec": "glance",
     "teach": "Post-viral: sudden, 1–3 weeks after chickenpox or a virus, alert, improving. Danger: getting worse, morning vomiting, headache, swollen discs, drowsy, one-sided.",
     "options": [
      {
       "t": "It is getting worse, with morning vomiting and headache",
       "ok": true,
       "why": "Any of these calls for an urgent scan.",
       "ref": "Acute ataxia chapter, glance and pearls"
      },
      {
       "t": "She is a girl",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "It does not separate the two."
      },
      {
       "t": "She has no fever",
       "ok": false,
       "harm": 40,
       "pit": "miss",
       "why": "Neither has fever as a rule."
      },
      {
       "t": "She still goes to school",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Children hide much. It is no reassurance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Signs of squeeze",
     "q": "Pulse 64, BP 124/80 and slow breathing in a sleepy 7-year-old. What do they mean?",
     "sec": "complications",
     "teach": "Slow pulse + high pressure + irregular or slow breathing = the brain is being squeezed (Cushing, STANDARD). Act within minutes.",
     "options": [
      {
       "t": "The brainstem is under pressure",
       "ok": true,
       "why": "It can be the last warning before breathing stops.",
       "ref": "Acute ataxia chapter, complications; pattern STANDARD"
      },
      {
       "t": "She is a fit child",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "A fit child is not sleepy with high pressure."
      },
      {
       "t": "She is anxious",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Anxiety makes the pulse fast."
      },
      {
       "t": "She is dehydrated",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Dehydration makes the pulse fast and the pressure low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now",
     "multi": true,
     "q": "What do you do now? Select all.",
     "sec": "scenarios",
     "teach": "Head up 30°, straight neck, oxygen; mannitol or 3% saline if she worsens (doses STANDARD: 3% saline 3 mL/kg × 21 = 63 mL); neurosurgeon; dexamethasone on their advice. No lumbar puncture.",
     "options": [
      {
       "t": "Call the neurosurgeon, and arrange transfer with someone who can manage her airway",
       "ok": true,
       "why": "She needs the pressure relieved soon.",
       "ref": "Acute ataxia chapter, scenarios"
      },
      {
       "t": "Raise the head of the bed, and keep the neck straight",
       "ok": true,
       "why": "It helps blood leave the head. STANDARD.",
       "ref": "Acute ataxia chapter; STANDARD"
      },
      {
       "t": "Have 3% saline ready: 63 mL for 21 kg",
       "ok": true,
       "why": "3 mL × 21 kg = 63 mL, if she becomes unresponsive or a pupil widens.",
       "ref": "Acute ataxia chapter; dose STANDARD"
      },
      {
       "t": "Lumbar puncture, to look for infection",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "With this mass, the brain could be forced downwards."
      },
      {
       "t": "A sedative, so that she rests",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It would hide the warning signs and slow her breathing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another child",
     "q": "A boy of 3 is suddenly drowsy and staggering. He was playing in his grandmother's room, and she takes tablets for epilepsy. What do you think of first?",
     "sec": "scenarios",
     "teach": "Sudden + drowsy + tablets in the house = poisoning. Glucose, drug level, count the tablets, watch breathing. Ask about ara too.",
     "options": [
      {
       "t": "He has swallowed her tablets: check his breathing, glucose and the tablet box",
       "ok": true,
       "why": "It is one of the commonest causes at this age.",
       "ref": "Acute ataxia chapter, scenarios and pearls"
      },
      {
       "t": "Chickenpox wobbling",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "He has had none, and is drowsy."
      },
      {
       "t": "Tiredness",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Tired children do not suddenly stagger."
      },
      {
       "t": "Wait until morning",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The level may still be rising."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Look at the eyes",
     "q": "A girl of 18 months has been unsteady for two weeks. Her eyes dance in all directions, and her limbs jerk. What must you look for?",
     "sec": "glance",
     "teach": "Dancing eyes and jerking limbs (opsoclonus–myoclonus): search for a neuroblastoma, with urine tests (VMA/HVA) and scans of chest and belly.",
     "options": [
      {
       "t": "A hidden tumour in the belly or chest (neuroblastoma)",
       "ok": true,
       "why": "The eyes can be the only sign of it.",
       "ref": "Acute ataxia chapter, glance and pearls"
      },
      {
       "t": "Nothing: some children do this",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Dancing eyes are never normal in a child."
      },
      {
       "t": "New glasses",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Glasses do not treat this."
      },
      {
       "t": "Worms",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Worms do not make the eyes dance."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Unsteady and getting worse, with morning vomiting: scan today.</b></li><li>Unsteady after chickenpox, alert and improving: watch.</li><li>Sudden and drowsy: think of tablets at home.</li><li>Dancing eyes: look for neuroblastoma.</li></ul>"
  });
})();
