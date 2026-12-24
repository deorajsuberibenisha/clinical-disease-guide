/* Clinical Quest cases, set 497 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: minutes, hours, days.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "fourth-night-after-the-infarct-63m",
   "chapter": "mitral-regurgitation",
   "chapterTitle": "Mitral regurgitation",
   "title": "The fourth night",
   "teaser": "A 63-year-old man was recovering well from a heart attack. In the fourth night he suddenly sits up, grey, with foam at his mouth. The murmur is so soft that nobody writes it down.",
   "specialty": "Cardiology / Heart surgery",
   "hue": 2,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Soft Murmur",
   "diagnosis": "Torn muscle of the heart valve after a heart attack",
   "patient": "Man, 63 years, 68 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "84/58",
    "Pulse": "128",
    "SpO2": "79%",
    "RR": "38"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Without surgery most die within a day."
   },
   "objectives": [
    {
     "t": "Think of the torn valve",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Hold him up without making it worse",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get him to a surgeon",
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
   "intro": "<p>At two at night <b>he suddenly could not breathe</b>. His <b>infarct was four days ago</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Second it began, chest pain, which infarct, was the artery opened, fluids and tablets, earlier valve disease, fever",
       "a": "<b>From one second to the next; hardly any pain; infarct of the lower wall; came after 14 hours, artery not opened; no valve disease; no fever.</b>",
       "k": "key",
       "min": 1,
       "why": "Lower wall, late, not opened: exactly these tear between day 2 and 7.",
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
       "t": "Lungs, heart sounds, murmur, neck veins, skin, hands, legs, urine",
       "a": "<b>Bubbling up to the top; soft short murmur at the tip; gallop; cold, wet hands; neck veins a little full; legs dry.</b>",
       "k": "key",
       "min": 1,
       "why": "A soft murmur because the pressures become equal: the worst leak may be nearly silent.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Heart ultrasound at the bed, NOW",
       "tier": 1,
       "tat": 10,
       "a": "<b>One valve leaf flaps freely; huge leak; heart squeezes strongly.</b>",
       "k": "key",
       "why": "A strong heart in shock: a mechanical cause.",
       "sec": "invest"
      },
      {
       "t": "ECG, troponin",
       "tier": 1,
       "tat": 10,
       "a": "<b>No new infarct.</b>",
       "k": "key",
       "why": "It could have been a new blockage.",
       "sec": "invest"
      },
      {
       "t": "Lactate, creatinine",
       "tier": 1,
       "tat": 10,
       "a": "<b>5.2; 1.8 mg/dL.</b>",
       "k": "key",
       "why": "The organs are already starving.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Think of it",
     "q": "Shock and foam on day four after an infarct. Which three do you look for by ultrasound?",
     "sec": "scenarios",
     "teach": "Day 2–7: 1) valve muscle torn, 2) hole in the wall between the chambers (loud murmur, STANDARD), 3) outer wall torn (fluid around the heart). And: new infarct, lung clot.",
     "options": [
      {
       "t": "Torn valve muscle, a hole in the dividing wall, and blood around the heart",
       "ok": true,
       "why": "All three need a surgeon, and none a new tablet.",
       "ref": "Mitral regurgitation chapter, scenarios and pearls; the other two STANDARD"
      },
      {
       "t": "Pneumonia",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not come from one second to the next."
      },
      {
       "t": "Panic",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "79% oxygen and lactate of 5 are not fear."
      },
      {
       "t": "A weak heart, as expected",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It squeezes strongly on the screen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hold him up",
     "q": "BP 84/58, lungs full. What helps until surgery?",
     "sec": "manage",
     "teach": "Breathing support, furosemide IV carefully, dobutamine/noradrenaline for pressure, balloon pump. If pressure recovers over 100: nitroprusside/nitrate lowers the resistance.",
     "options": [
      {
       "t": "Breathing support, a drug that supports the heart, balloon pump if there is one, and vessel-widening drugs only when pressure allows",
       "ok": true,
       "why": "The blood must find it easier to go forwards than backwards.",
       "ref": "Mitral regurgitation chapter, manage; pressure limit STANDARD"
      },
      {
       "t": "Two litres of saline",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "His lungs are full already. It would drown him."
      },
      {
       "t": "A beta-blocker",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It takes away the last strength."
      },
      {
       "t": "Only oxygen, and wait until morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He will not live to see it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Surgeon",
     "q": "The heart surgeon is abroad. He is on breathing support, BP 98. What do you decide?",
     "sec": "glance",
     "teach": "Emergency: valve surgery within hours, whatever the hour. Phone directly, consultant to consultant. Send CT/echo pictures. Honest talk with the family about the risk.",
     "options": [
      {
       "t": "Call at once, tonight, and arrange the transfer as an emergency",
       "ok": true,
       "why": "Surgery is the only cure, and its result worsens by the hour.",
       "ref": "Mitral regurgitation chapter, glance and manage"
      },
      {
       "t": "First let him recover for a week",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He will not recover without a valve."
      },
      {
       "t": "Send a letter in the morning",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The letter would arrive too late."
      },
      {
       "t": "He is too ill for surgery",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is too ill for NO surgery."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The slow one",
     "q": "In the clinic: a woman of 40, no complaints, severe leak for years. Heart size at end of beat 42 mm, pump function 58%. What do you say?",
     "sec": "glance",
     "teach": "Primary severe leak: repair with signs, OR 40 mm or more, OR 60% or less, even if she feels well. (With a leak, 58% is already weak.)",
     "options": [
      {
       "t": "She needs a repair now, although she feels well",
       "ok": true,
       "why": "If one waits for signs, the muscle does not recover.",
       "ref": "Mitral regurgitation chapter, glance, scenarios and pearls"
      },
      {
       "t": "Come back when you are breathless",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Then it is too late for full recovery."
      },
      {
       "t": "58% is normal, all is well",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With such a leak a healthy heart has far more."
      },
      {
       "t": "Water tablets for life",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Water tablets do not repair a valve."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Weak heart, leaky valve",
     "multi": true,
     "q": "A man with a weak, wide heart (30%) leaks because the ring is stretched. What comes first? Select all.",
     "sec": "manage",
     "teach": "Secondary: treat the heart failure first, 3 months at full dose, then look again. Then clip or surgery. Fibrillation: blood thinner.",
     "options": [
      {
       "t": "The four drugs for heart failure, up to full dose",
       "ok": true,
       "why": "The heart shrinks, and the leak often does too.",
       "ref": "Mitral regurgitation chapter, glance, manage and scenarios"
      },
      {
       "t": "A special pacemaker, if the ECG is wide",
       "ok": true,
       "why": "Both walls beat together again.",
       "ref": "Mitral regurgitation chapter, manage"
      },
      {
       "t": "Only then a clip or surgery, if it is still severe",
       "ok": true,
       "why": "For some it then helps very much.",
       "ref": "Mitral regurgitation chapter, manage and scenarios"
      },
      {
       "t": "A new valve tomorrow, without tablets",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The weak muscle would remain."
      },
      {
       "t": "Stop all tablets, as pressure is 100",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is just the pressure that suits him."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Shock and wet lungs on day 2–7 after an infarct: ultrasound now.</b></li><li>The worst leak may be nearly silent.</li><li>Support and surgery the same day.</li><li>Slow severe leak: repair at 40 mm or 60%, before signs come.</li></ul>"
  });

  add({
   "id": "fever-in-the-sleeping-patient-45m",
   "chapter": "acalculous-cholecystitis",
   "chapterTitle": "Acute acalculous cholecystitis (AAC)",
   "title": "The patient who cannot say where it hurts",
   "teaser": "Eleven days after a bad burn a 45-year-old man lies on the ventilator. Fever for three days. Lungs, lines, wounds, urine: all searched. Nobody has looked under his right ribs.",
   "specialty": "Intensive care / Surgery",
   "hue": 128,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Look Under the Ribs",
   "diagnosis": "Inflamed gallbladder without stones",
   "patient": "Man, 45 years, 70 kg",
   "setting": "National referral hospital intensive care",
   "vitals": {
    "Temp": "39.3 °C",
    "Pulse": "124",
    "BP": "92/54 with noradrenaline",
    "Lactate": "3.8 mmol/L"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The wall of the gallbladder can die within a day, and burst."
   },
   "objectives": [
    {
     "t": "Search where nobody looks",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Judge the picture together with the patient",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the smallest safe step",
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
   "intro": "<p>He is <b>asleep on the ventilator after burns</b>. The fever <b>has no source</b>, and he needs more and more pressure drug.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Day, fed by gut or vein, transfusions, low pressure, pressure drugs, morphine, antibiotics, earlier gallstones, jaundice",
       "a": "<b>Day 11; by vein only for nine days; shock in the first two days; morphine drip; no gallstones known; on ceftriaxone.</b>",
       "k": "key",
       "min": 1,
       "why": "No food through the gut, shock, morphine: bile stands still and thickens.",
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
       "t": "Press under the right ribs with sedation lightened, belly, skin, eyes, lines, lungs, wounds",
       "a": "<b>He pulls a face on pressing on the right; bowel quiet; eyes slightly yellow; wounds clean; lines new.</b>",
       "k": "key",
       "min": 1,
       "why": "The face speaks for him. But in deep sleep even this sign is missing.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound at the bed",
       "tier": 1,
       "tat": 10,
       "a": "<b>Large gallbladder, wall 7 mm, fluid around it, sludge, NO stones; pain when the probe presses on it.</b>",
       "k": "key",
       "why": "Over 3–3.5 mm is thick (limit STANDARD). Fluid overload and liver disease thicken it too.",
       "sec": "invest"
      },
      {
       "t": "Bilirubin, ALP, ALT, lipase",
       "tier": 1,
       "tat": 20,
       "a": "<b>Bilirubin 3.4; ALP 240; lipase normal.</b>",
       "k": "key",
       "why": "It fits, and proves nothing alone.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures",
       "tier": 1,
       "tat": 20,
       "a": "<b>E. coli.</b>",
       "k": "key",
       "why": "A bowel germ: its source lies in the belly.",
       "sec": "invest"
      },
      {
       "t": "CT, if unclear",
       "tier": 2,
       "tat": 30,
       "a": "<b>No gas in the wall, no hole.</b>",
       "k": "key",
       "why": "Gas or a hole changes everything.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "No stones",
     "q": "There are no stones. Does this exclude an inflamed gallbladder?",
     "sec": "glance",
     "teach": "No: in the very ill bile stands still, the wall gets too little blood. Risk: burns, injury, shock, surgery, feeding by vein.",
     "options": [
      {
       "t": "No: in very ill people it inflames without stones",
       "ok": true,
       "why": "And it is more dangerous than with them.",
       "ref": "Acalculous cholecystitis chapter, glance"
      },
      {
       "t": "Yes, look in the lungs again",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Three days have been lost there already."
      },
      {
       "t": "Yes, it is burn fever",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "E. coli in the blood does not come from the skin burn alone."
      },
      {
       "t": "Yes, he would complain of pain",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "He is asleep, and cannot complain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Thick wall",
     "q": "A colleague says, 'Every wall is thick here, they are all full of water.' How do you judge it?",
     "sec": "pearls",
     "teach": "Thick wall ALONE: not enough. Thick + large + fluid around + pain at the probe + sepsis without other source: yes.",
     "options": [
      {
       "t": "Alone it would not count, but together with size, fluid, pain and E. coli it does",
       "ok": true,
       "why": "A picture counts only with its patient.",
       "ref": "Acalculous cholecystitis chapter, invest and pearls"
      },
      {
       "t": "Then no treatment",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He would lose the only chance."
      },
      {
       "t": "Every thick wall needs a drain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Many would be drained for nothing."
      },
      {
       "t": "The germ decides alone",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It does not tell the place."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Drain or cut",
     "q": "He is on pressure drugs, and too ill for surgery. What do you choose?",
     "sec": "glance",
     "teach": "Unstable: drain through the skin and liver, at the bed, with ultrasound (works in 85–90%). Fit, or gas/hole/dead wall: surgery at once.",
     "options": [
      {
       "t": "A drain through the skin into the gallbladder, today, guided by ultrasound",
       "ok": true,
       "why": "A small step that takes away the pus.",
       "ref": "Acalculous cholecystitis chapter, glance and manage"
      },
      {
       "t": "Only antibiotics, and wait for a week",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "The gallbladder wall would die in that time."
      },
      {
       "t": "Open surgery as a first step",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "He might die on the table."
      },
      {
       "t": "Look for a stone through the stomach",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "There is no stone that could be found."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Antibiotic",
     "q": "He already has ceftriaxone. What do you change?",
     "sec": "manage",
     "teach": "Hospital-acquired, shock: piperacillin-tazobactam 4.5 g every 6 h, or meropenem 1 g every 8 h if resistant germs (doses STANDARD). Narrow it by culture.",
     "options": [
      {
       "t": "Piperacillin-tazobactam, or meropenem if resistant germs are likely, and adjust by culture",
       "ok": true,
       "why": "He got ill despite ceftriaxone.",
       "ref": "Acalculous cholecystitis chapter, manage and drugs; doses STANDARD"
      },
      {
       "t": "Go on with ceftriaxone alone",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The germ grew although he was getting it."
      },
      {
       "t": "Vancomycin alone",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It does not act on E. coli."
      },
      {
       "t": "Stop all, because there is a drain",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The germs are already in the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Prevent, and others",
     "multi": true,
     "q": "What else is right about this disease? Select all.",
     "sec": "manage",
     "teach": "Feed early through the gut. Drain: after recovery picture with contrast, then remove. Not only in intensive care: leptospirosis (doxycycline/ceftriaxone), typhoid, dengue, children with hepatitis A.",
     "options": [
      {
       "t": "Feeding early through the gut helps to prevent it",
       "ok": true,
       "why": "Food makes the gallbladder move.",
       "ref": "Acalculous cholecystitis chapter, manage"
      },
      {
       "t": "In a farmer with fever and yellow eyes think of leptospirosis",
       "ok": true,
       "why": "There an antibiotic heals, without a drain.",
       "ref": "Acalculous cholecystitis chapter, Bhutan note and drugs"
      },
      {
       "t": "Gas in the wall means surgery at once",
       "ok": true,
       "why": "Gas means that the wall is dying.",
       "ref": "Acalculous cholecystitis chapter, manage and scenarios"
      },
      {
       "t": "Every such gallbladder must be removed later",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "Without stones many can keep it."
      },
      {
       "t": "The drain is pulled on the second day",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The channel needs weeks to become firm."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Very ill, fever without a source: ultrasound under the right ribs.</b></li><li>No stones does not mean no inflammation.</li><li>Too ill for surgery: a drain through the skin.</li><li>Gas or a hole: surgery at once. Feed early through the gut.</li></ul>"
  });

  add({
   "id": "afraid-of-his-dinner-70m",
   "chapter": "chronic-mesenteric-ischaemia",
   "chapterTitle": "Chronic mesenteric ischaemia (intestinal angina)",
   "title": "Afraid of his dinner",
   "teaser": "A 70-year-old smoker has lost 14 kilograms. The camera of the stomach is normal, CT 'shows no cancer'. 'Nerves,' says the letter. He has begun to be afraid of eating.",
   "specialty": "Gastroenterology / Vascular",
   "hue": 30,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Ask About the Plate",
   "diagnosis": "Bowel with too little blood (chronic mesenteric ischaemia)",
   "patient": "Man, 70 years, 46 kg",
   "setting": "National referral hospital",
   "vitals": {
    "BP": "156/84",
    "Pulse": "78",
    "Temp": "36.5 °C",
    "Glucose": "104 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "His bowel is living on its last reserve. One small clot is enough."
   },
   "objectives": [
    {
     "t": "Hear the pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Order the right scan",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Open the vessel before the bowel dies",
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
   "intro": "<p><b>Half an hour after each meal</b> he gets a <b>deep pain around the navel, for two hours</b>. So he eats less and less.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When after food, size of the meal, how long, why weight falls, stool, blood, legs when walking, chest, stroke, smoking, sugar, alcohol, mood",
       "a": "<b>30 minutes after food; big meals worse; weight falls because he is AFRAID to eat, not without appetite; calves hurt after 150 m; heart attack in 2019; 50 years of smoking; mood fine.</b>",
       "k": "key",
       "min": 1,
       "why": "'I am hungry, but afraid' – this sentence is the diagnosis.",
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
       "t": "Belly before and after a meal, a sound over the belly, leg pulses, weight, nodes, back",
       "a": "<b>Soft, hardly tender, although he is bent with pain after food; a blowing sound above the navel; no foot pulses.</b>",
       "k": "key",
       "min": 1,
       "why": "Much pain, little finding: vessels.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the ARTERIES (CTA)",
       "tier": 1,
       "tat": 30,
       "a": "<b>Upper bowel artery (SMA) 90% narrow, its neighbour closed.</b>",
       "k": "key",
       "why": "The ordinary CT had not looked at the arteries.",
       "sec": "invest"
      },
      {
       "t": "Lactate, white cells",
       "tier": 1,
       "tat": 10,
       "a": "<b>1.2; normal.</b>",
       "k": "key",
       "why": "If they rise with constant pain, the bowel is dying.",
       "sec": "invest"
      },
      {
       "t": "Albumin, weight, electrolytes, phosphate",
       "tier": 2,
       "tat": 20,
       "a": "<b>Albumin 2.8; phosphate low-normal.</b>",
       "k": "key",
       "why": "He starves. Feeding too fast can harm him.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "Pain after each meal, fear of food, 14 kg lost, no pulses in the feet. What is it?",
     "sec": "glance",
     "teach": "Triad: pain after food + fear of food + weight loss, in someone with ill vessels. Like calf pain on walking, but in the bowel.",
     "options": [
      {
       "t": "Too little blood for the bowel when it has to work",
       "ok": true,
       "why": "Digesting needs three times the blood.",
       "ref": "Mesenteric ischaemia chapter, glance and presentation"
      },
      {
       "t": "Nerves",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Nerves do not take away 14 kg and pulses."
      },
      {
       "t": "An ulcer not seen",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "The stomach was normal in the camera test."
      },
      {
       "t": "Cancer, certainly",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It must be excluded, but the CT found none."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The right scan",
     "q": "'CT was normal.' What do you ask for?",
     "sec": "invest",
     "teach": "CTA with the question 'SMA, coeliac artery'. Ultrasound can search, not exclude.",
     "options": [
      {
       "t": "A CT of the arteries, with the question on the form",
       "ok": true,
       "why": "One finds only what one has looked for.",
       "ref": "Mesenteric ischaemia chapter, glance, invest and pearls"
      },
      {
       "t": "The same CT again in six months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "He may have died of a bowel infarct by then."
      },
      {
       "t": "A third camera of the stomach",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "The stomach is not the problem."
      },
      {
       "t": "A plain X-ray",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A plain X-ray does not show arteries."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Open it",
     "q": "SMA 90%, 14 kg lost. What is the treatment?",
     "sec": "manage",
     "teach": "Stent in the SMA first (surgery if it is not possible). Soon: within days to a few weeks. Until then small meals, no long feeding by vein as a delay.",
     "options": [
      {
       "t": "Open the artery with a stent, soon, and refer him now",
       "ok": true,
       "why": "Tablets alone do not feed the bowel.",
       "ref": "Mesenteric ischaemia chapter, glance, Bhutan note and manage"
      },
      {
       "t": "First feed him up for six months",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "He cannot gain weight before the artery is open."
      },
      {
       "t": "Remove part of the bowel",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The bowel is still alive, and can recover."
      },
      {
       "t": "Drugs against depression",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He is hungry, and his mood is fine."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "While waiting he suddenly has CONSTANT pain, without having eaten. Lactate 4.6. What now?",
     "sec": "scenarios",
     "teach": "Acute on chronic: hours. Heparin, fluid, antibiotics, nothing by mouth, vessel surgeon/catheter + belly surgeon tonight. No vessel-narrowing drugs if avoidable (STANDARD).",
     "options": [
      {
       "t": "The artery has closed: heparin, fluid, antibiotics, and opening it tonight",
       "ok": true,
       "why": "Bowel dies within about six hours.",
       "ref": "Mesenteric ischaemia chapter, scenarios; details STANDARD"
      },
      {
       "t": "Painkillers, and see tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Tomorrow the bowel would be dead."
      },
      {
       "t": "A meal, to test it",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "With a closed artery a meal could kill him."
      },
      {
       "t": "A laxative",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It could burst the dying bowel."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "All his vessels",
     "multi": true,
     "q": "The stent is in, and he is eating. What protects him from now on? Select all.",
     "sec": "manage",
     "teach": "Aspirin or clopidogrel, atorvastatin 40–80 mg, no smoking, pressure, sugar, walking, ultrasound of the stent after 1, 6, 12 months (STANDARD). Pain after meals again: come at once.",
     "options": [
      {
       "t": "Aspirin or clopidogrel, and a strong statin",
       "ok": true,
       "why": "They protect stent, heart and legs.",
       "ref": "Mesenteric ischaemia chapter, glance, drugs and pearls"
      },
      {
       "t": "Help to stop smoking",
       "ok": true,
       "why": "It is the strongest protection.",
       "ref": "Mesenteric ischaemia chapter, glance and drugs"
      },
      {
       "t": "Come at once if the pain after meals returns",
       "ok": true,
       "why": "The stent may be getting narrow.",
       "ref": "Mesenteric ischaemia chapter, pearls; follow-up STANDARD"
      },
      {
       "t": "Stents in every narrow artery that gives no trouble",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Without signs tablets are enough."
      },
      {
       "t": "Fat-rich large meals at once",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "His body must get used to food slowly."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Pain after each meal + fear of food + weight loss = think of the bowel arteries.</b></li><li>CT of the ARTERIES, not only of the belly.</li><li>Open it soon. Constant pain: tonight.</li><li>Statin, aspirin, no smoking.</li></ul>"
  });

  add({
   "id": "splash-in-the-eye-at-night-28f",
   "chapter": "hiv-pep-prep",
   "chapterTitle": "HIV post-exposure (PEP) and pre-exposure prophylaxis (PrEP)",
   "title": "Blood in the eye at 2 a.m.",
   "teaser": "At two at night blood splashes into a young midwife's eye. The mother's HIV status is unknown. 'I will ask in the morning,' she says. By morning her best chance would be gone.",
   "specialty": "Infectious disease / Staff health",
   "hue": 152,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "First Dose Tonight",
   "diagnosis": "Contact with blood that may carry HIV",
   "patient": "Woman, 28 years, 53 kg, midwife",
   "setting": "District hospital",
   "vitals": {
    "Temp": "36.6 °C",
    "Pulse": "92",
    "BP": "112/70",
    "SpO2": "99%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "What is swallowed tonight can prevent an infection. In four days it can do nothing."
   },
   "objectives": [
    {
     "t": "First aid within minutes",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "First tablet without waiting",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of the other viruses, and of the person",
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
   "intro": "<p><b>40 minutes ago</b> blood from a birth <b>splashed into her left eye</b>. She wears contact lenses.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Time, how much, eye washed, mother's tests, treatment, her own hepatitis B vaccine and titre, last period, tablets, fear, whom to tell",
       "a": "<b>40 minutes; eye not rinsed yet, 'there was no time'; mother never came to antenatal care; vaccinated against hepatitis B, titre never checked; period three weeks late; no tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "A late period: do a pregnancy test. But no reason to wait with tablets.",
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
       "t": "Eye, skin of the hands, wounds",
       "a": "<b>Eye red, no injury; small crack on the thumb, covered by a glove.</b>",
       "k": "key",
       "min": 1,
       "why": "Mucous membrane counts as a way in, less than a needle.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Her: HIV, HBsAg, anti-HBs, hepatitis C, creatinine, pregnancy test",
       "tier": 1,
       "tat": 20,
       "a": "<b>HIV negative; anti-HBs 4 (too low, protection from 10); others negative; pregnancy test POSITIVE.</b>",
       "k": "key",
       "why": "The starting point. Also proof for her that it came from work.",
       "sec": "invest"
      },
      {
       "t": "The mother: HIV, HBsAg, hepatitis C, syphilis, with her consent",
       "tier": 1,
       "tat": 20,
       "a": "<b>HIV reactive; HBsAg positive.</b>",
       "k": "key",
       "why": "It is also important for the mother and her baby: treatment today.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "What does she do first?",
     "sec": "manage",
     "teach": "Lenses: rinse with them in, then take out, rinse again, 10–15 minutes water/saline (STANDARD). Wound: soap and water, do not squeeze, no bleach.",
     "options": [
      {
       "t": "Rinse the eye with plenty of water or saline, remove the lens, and rinse again",
       "ok": true,
       "why": "It washes away the virus. Every minute counts.",
       "ref": "HIV PEP chapter, manage; duration STANDARD"
      },
      {
       "t": "Alcohol drops into the eye",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They burn the eye, and open the way in."
      },
      {
       "t": "Rub it dry",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Rubbing presses the virus into the tissue."
      },
      {
       "t": "Fill in the form first",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "The form has time, and the eye has not."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First tablet",
     "q": "The mother's test takes an hour. When does she take the first tablet?",
     "sec": "glance",
     "teach": "NOW: tenofovir + lamivudine + dolutegravir (TLD) 1 tablet. Best within hours, under 24 h, never after 72 h. Source negative: stop.",
     "options": [
      {
       "t": "Now, without waiting for any result",
       "ok": true,
       "why": "If the result is negative, she simply stops.",
       "ref": "HIV PEP chapter, glance, manage and pearls"
      },
      {
       "t": "When the result is there",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "Every hour lets the virus reach the nodes."
      },
      {
       "t": "In four days, after thinking about it",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "After 72 hours it no longer helps."
      },
      {
       "t": "Not at all: only needles are dangerous",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The eye is a way in for the virus too."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pregnant",
     "q": "Her pregnancy test is positive. May she take TLD?",
     "sec": "populations",
     "teach": "Yes: TLD is the first choice in pregnancy too. A fresh HIV infection would be far more dangerous for the baby.",
     "options": [
      {
       "t": "Yes, the same tablet, for 28 days",
       "ok": true,
       "why": "It is tried in pregnancy, and protects both.",
       "ref": "HIV PEP chapter, populations"
      },
      {
       "t": "No, stop at once",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Fresh HIV in pregnancy passes to the baby very easily."
      },
      {
       "t": "Half the dose",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It protects less, and breeds resistance."
      },
      {
       "t": "Only after 12 weeks",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "After 72 hours it is far too late."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Hepatitis B",
     "q": "The mother is HBsAg-positive, and her own protection is 4. What does she need as well?",
     "sec": "manage",
     "teach": "Immunoglobulin 0.06 mL/kg = 3.2 mL IM, best within 24 h, at most 7 days, plus vaccine in the other arm, series completed (doses STANDARD). Titre 1–2 months later (longer after immunoglobulin).",
     "options": [
      {
       "t": "Hepatitis B immunoglobulin and a vaccine dose, today",
       "ok": true,
       "why": "Hepatitis B passes much more easily than HIV.",
       "ref": "HIV PEP chapter, manage and pearls; doses STANDARD"
      },
      {
       "t": "Nothing: she was vaccinated",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A value of 4 is not protection. It takes 10."
      },
      {
       "t": "Only a titre in a year",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "By then she may already be ill."
      },
      {
       "t": "Interferon for safety",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It is not prevention, and is harmful in pregnancy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "28 days",
     "multi": true,
     "q": "What belongs to the next weeks? Select all.",
     "sec": "invest",
     "teach": "28 days without a gap. HIV test after 6 weeks and 3 months. Condoms until then. Side effects, sleep, fear: someone to call. Report the accident, goggles for all births. No blame.",
     "options": [
      {
       "t": "HIV tests after 6 weeks and after 3 months",
       "ok": true,
       "why": "Only then can she really be calm.",
       "ref": "HIV PEP chapter, invest"
      },
      {
       "t": "Condoms until the last test",
       "ok": true,
       "why": "It protects her partner in case.",
       "ref": "HIV PEP chapter; STANDARD"
      },
      {
       "t": "A talk after a few days: side effects, fear, sleep",
       "ok": true,
       "why": "Most who stop do so out of worry or nausea.",
       "ref": "HIV PEP chapter, manage"
      },
      {
       "t": "Stop when she feels well",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "She never was ill. 28 days protect."
      },
      {
       "t": "Forbid her to work with patients",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She is no danger to them."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blood contact: rinse, then the first tablet at once, not after the result.</b></li><li>28 days TLD, also in pregnancy. After 72 hours no longer.</li><li>Think of hepatitis B: check protection, immunoglobulin plus vaccine.</li><li>Tests after 6 weeks and 3 months. Goggles at births.</li></ul>"
  });

  add({
   "id": "four-days-after-the-festival-22f",
   "chapter": "emergency-contraception",
   "chapterTitle": "Emergency contraception",
   "title": "Is it already too late?",
   "teaser": "Four days after a festival a 22-year-old woman asks in a very low voice for 'the tablet'. She takes medicine for TB. 'It works only for three days,' says the pharmacy. There is something better.",
   "specialty": "Gynaecology / Family planning",
   "hue": 334,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Better Option",
   "diagnosis": "Unprotected sex four days ago, with rifampicin",
   "patient": "Woman, 22 years, 74 kg",
   "setting": "District hospital",
   "vitals": {
    "Pulse": "82",
    "BP": "112/70",
    "Temp": "36.7 °C",
    "Weight": "74 kg"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "The next ten minutes decide whether she gets real help, or only a packet."
   },
   "objectives": [
    {
     "t": "Ask what is needed, without judging",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Choose by time, weight and drugs",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Think of infection, safety and tomorrow",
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
   "intro": "<p>She had <b>unprotected sex 96 hours ago</b>. She is being <b>treated for TB</b>, and does not want to be pregnant now.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Alone: time, last period, other times since then, was it her will, age of the man, medicines, weight, earlier pregnancies, discharge, what she wants later",
       "a": "<b>96 hours; day 15 of the cycle; only once; it was her will, condom tore; rifampicin for two months; wants no children for three years; no discharge.</b>",
       "k": "key",
       "min": 1,
       "why": "'Was it what you wanted?' must be asked every time, calmly.",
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
       "t": "Pressure; pelvic examination only if a coil is chosen, with consent",
       "a": "<b>No pain, no discharge; womb normal size.</b>",
       "k": "key",
       "min": 1,
       "why": "No examination is needed for tablets.",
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
       "tat": 5,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "It cannot show anything about four days ago. It excludes an earlier pregnancy.",
       "sec": "invest"
      },
      {
       "t": "HIV, syphilis, chlamydia and gonorrhoea swab",
       "tier": 1,
       "tat": 15,
       "a": "<b>HIV and syphilis negative; swab sent.</b>",
       "k": "key",
       "why": "The coil need not wait for the result.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Too late?",
     "q": "96 hours have passed. What do you tell her?",
     "sec": "glance",
     "teach": "Levonorgestrel: up to 72 h. Ulipristal: up to 120 h. Copper coil: up to 5 days, and the most effective (over 99%, STANDARD).",
     "options": [
      {
       "t": "'It is not too late: up to five days there is a very safe way'",
       "ok": true,
       "why": "Relief first. Then she can listen.",
       "ref": "Emergency contraception chapter, glance"
      },
      {
       "t": "'You should have come earlier'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It helps nobody, and shames her."
      },
      {
       "t": "'Too late. Come back if you are pregnant'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is untrue, and could change her life."
      },
      {
       "t": "'Bring your parents'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She is an adult, and has a right to privacy."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Which one",
     "q": "96 hours, 74 kg, rifampicin. What is best?",
     "sec": "populations",
     "teach": "Copper coil: not affected by weight, drugs, time up to 5 days. Rifampicin weakens levonorgestrel AND ulipristal. Refuses coil: levonorgestrel 3 mg, and say honestly that it is weaker after 72 h.",
     "options": [
      {
       "t": "The copper coil, today",
       "ok": true,
       "why": "Neither rifampicin nor her weight weakens it, and it goes on protecting.",
       "ref": "Emergency contraception chapter, glance, populations and scenarios"
      },
      {
       "t": "Ulipristal 30 mg",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Rifampicin breaks it down."
      },
      {
       "t": "Levonorgestrel 1.5 mg",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Too late, too little for her weight, and weakened."
      },
      {
       "t": "Stop rifampicin, and take the tablet",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It would endanger the TB cure, and the effect stays for weeks."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another woman",
     "q": "Another woman, no medicines, 58 kg, 30 hours ago, does not want a coil. What do you give?",
     "sec": "glance",
     "teach": "Levonorgestrel 1.5 mg once (or ulipristal 30 mg). Vomits within 3 h (STANDARD): repeat. Over 70 kg: 3 mg. After ulipristal wait 5 days with the pill.",
     "options": [
      {
       "t": "Levonorgestrel 1.5 mg once, now, and again if she vomits within three hours",
       "ok": true,
       "why": "The earlier the better, so she takes it in front of you.",
       "ref": "Emergency contraception chapter, glance; vomiting rule STANDARD"
      },
      {
       "t": "Four packets of the pill at once",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It mostly makes her sick, and works less well."
      },
      {
       "t": "Wait for the period",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It wastes the good hours."
      },
      {
       "t": "A coil against her will",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is her body, and her decision."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Think further",
     "multi": true,
     "q": "What else belongs to this talk? Select all.",
     "sec": "pearls",
     "teach": "Pregnancy test 3 weeks later if no normal period. HIV tablets only within 72 h. STI test. Forced: care for violence. Rifampicin also weakens the pill and implant; the coil and the injection (DMPA) are fine (STANDARD).",
     "options": [
      {
       "t": "A pregnancy test in three weeks",
       "ok": true,
       "why": "No method is a hundred percent.",
       "ref": "Emergency contraception chapter, glance and invest"
      },
      {
       "t": "'With your TB medicine the pill is not safe. The coil is'",
       "ok": true,
       "why": "Otherwise she would be pregnant in two months.",
       "ref": "Emergency contraception chapter, populations; STANDARD"
      },
      {
       "t": "Tests for infections, and condoms",
       "ok": true,
       "why": "The condom tore, so germs could pass as well.",
       "ref": "Emergency contraception chapter, invest"
      },
      {
       "t": "HIV tablets, 96 hours later",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "After 72 hours they no longer help."
      },
      {
       "t": "A letter to her family",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It breaks confidence, and could endanger her."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "What makes it easier for the next young woman to come in time?",
     "sec": "presentation",
     "teach": "Free, private, without 'why'. Poster: 'up to 5 days'. Every nurse knows the coil. Under 18: confidential, and ask about force.",
     "options": [
      {
       "t": "Private, free, without reproach, and a poster saying 'help up to five days'",
       "ok": true,
       "why": "She waited four days out of shame.",
       "ref": "Emergency contraception chapter, Bhutan note and populations; poster STANDARD"
      },
      {
       "t": "Ask loudly at the counter",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "She would turn round at the door."
      },
      {
       "t": "Only with a marriage certificate",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It excludes those who need it most."
      },
      {
       "t": "Do not mention it, so as not to encourage",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Silence prevents help, not sex."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Emergency contraception works up to five days. The copper coil works best.</b></li><li>Rifampicin or carbamazepine: coil, or levonorgestrel 3 mg.</li><li>Over 70 kg: coil, ulipristal, or 3 mg.</li><li>Ask about force. Test after three weeks. No reproach.</li></ul>"
  });
})();
