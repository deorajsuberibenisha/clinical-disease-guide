/* Clinical Quest cases, set 490 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: the first hours of life.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "pink-only-when-crying-2h",
   "chapter": "choanal-atresia",
   "chapterTitle": "Choanal atresia",
   "title": "Pink only when she cries",
   "teaser": "A two-hour-old girl turns blue when she is calm, and pink when she screams. At the breast she goes blue at once. The team is preparing for a heart defect.",
   "specialty": "Neonatology / ENT",
   "hue": 330,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Open Mouth",
   "diagnosis": "Both nasal passages closed at birth (bilateral choanal atresia)",
   "patient": "Girl, 2 hours, 3.0 kg",
   "setting": "Regional hospital",
   "vitals": {
    "SpO2": "72% calm, 97% crying",
    "RR": "64",
    "Pulse": "156",
    "Glucose": "62 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Newborns breathe through the nose. If it is closed, sleep is deadly."
   },
   "objectives": [
    {
     "t": "Read the strange pattern",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Open the mouth at once",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Look for what else belongs to it",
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
   "intro": "<p>She was born well. But <b>in sleep she turns blue</b>, draws in her chest, and then <b>cries herself pink</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "When blue, when pink, feeding, waters in pregnancy, birth, medicines in pregnancy, family, ear or eye shape",
       "a": "<b>Blue at rest and at the breast; pink when crying; too much water in pregnancy; birth easy; no medicines; ears look unusual.</b>",
       "k": "key",
       "min": 1,
       "why": "In heart defects crying makes the blue worse. Here it is the other way round.",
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
       "t": "Nose: mist on a cold mirror, thin 6 Fr tube through each side; chest, heart sounds, pulses, eyes, ears",
       "a": "<b>No mist on either side; the tube stops after 3 cm on both sides; pulses normal; soft murmur; small notch in the left iris; cup-shaped ears.</b>",
       "k": "key",
       "min": 1,
       "why": "The tube that will not pass is the best bedside test.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "CT of the nose, when she is safe",
       "tier": 2,
       "tat": 40,
       "a": "<b>Both passages closed by bone behind.</b>",
       "k": "key",
       "why": "It shows whether bone or skin closes it. The airway comes first.",
       "sec": "invest"
      },
      {
       "t": "Heart ultrasound, eyes, hearing, kidneys",
       "tier": 2,
       "tat": 40,
       "a": "<b>Small hole in the heart; iris notch; hearing still to be tested.</b>",
       "k": "key",
       "why": "Several signs together: CHARGE syndrome.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The pattern",
     "q": "Blue when calm, pink when screaming. Where is the problem?",
     "sec": "glance",
     "teach": "Nose closed: blue at rest and feeding, pink with crying (mouth open). Heart: crying does not help, or makes it worse.",
     "options": [
      {
       "t": "In the nose: she can only breathe while her mouth is open",
       "ok": true,
       "why": "Newborns do not think of opening it.",
       "ref": "Choanal atresia chapter, glance and pearls"
      },
      {
       "t": "In the heart",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then crying would not turn her pink."
      },
      {
       "t": "In the brain",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The rhythm of calm and crying points to the nose."
      },
      {
       "t": "Nowhere: newborns are often blue",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "72% is a danger to her life."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First minute",
     "q": "She is falling asleep, and turning blue again. What do you do now?",
     "sec": "glance",
     "teach": "Open the mouth: small oral airway (Guedel), or a nipple with a large hole tied in place; lying on her front under observation. Not enough: breathing tube.",
     "options": [
      {
       "t": "Put in a small oral airway, and fix it so that her mouth stays open",
       "ok": true,
       "why": "It works within seconds, as she can breathe again.",
       "ref": "Choanal atresia chapter, glance and Bhutan note"
      },
      {
       "t": "Oxygen through nose prongs",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The nose is closed: nothing arrives."
      },
      {
       "t": "Pinch her, so that she cries all night",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "She would tire, and then stop breathing."
      },
      {
       "t": "Push the tube through with force",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It can bleed, and injure the base of the skull."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Feeding",
     "q": "How does she get her milk?",
     "sec": "pearls",
     "teach": "Tube through the MOUTH into the stomach, mother's milk. Not by breast or bottle until the way is open.",
     "options": [
      {
       "t": "Mother's milk through a tube from the mouth to the stomach",
       "ok": true,
       "why": "She cannot drink and breathe at the same time.",
       "ref": "Choanal atresia chapter, glance and pearls"
      },
      {
       "t": "At the breast, as always",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She would turn blue, and choke."
      },
      {
       "t": "Through a tube in the nose",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "A tube cannot pass through a closed nose."
      },
      {
       "t": "Nothing for a week",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "She needs sugar and milk now."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What else",
     "multi": true,
     "q": "What else must be looked for? Select all.",
     "sec": "invest",
     "teach": "CHARGE: eyes (coloboma), heart, nose, growth, genitals, ears/hearing. Heart echo before the anaesthetic.",
     "options": [
      {
       "t": "A heart ultrasound before surgery",
       "ok": true,
       "why": "Heart defects are common with it.",
       "ref": "Choanal atresia chapter, invest and pearls"
      },
      {
       "t": "Eyes and hearing",
       "ok": true,
       "why": "If found early, she can learn to see and speak better.",
       "ref": "Choanal atresia chapter, invest and pearls"
      },
      {
       "t": "The kidneys, by ultrasound",
       "ok": true,
       "why": "They too can be formed differently.",
       "ref": "Choanal atresia chapter, invest"
      },
      {
       "t": "The mother's guilt",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "She did nothing wrong. Tell her so."
      },
      {
       "t": "Nothing: the nose is the only problem",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "A hidden heart defect could kill her under anaesthesia."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The road",
     "q": "Repair is only possible abroad. How does she travel?",
     "sec": "scenarios",
     "teach": "Oral airway fixed, a spare one, bag and mask, suction, someone trained who watches her all the time, warm skin-to-skin, tube feeding, papers. Danger: sleep.",
     "options": [
      {
       "t": "With a fixed oral airway and a spare, a bag and mask, and a trained person who never looks away",
       "ok": true,
       "why": "The danger comes with sleep, not with the road.",
       "ref": "Choanal atresia chapter, Bhutan note; escort STANDARD"
      },
      {
       "t": "In her mother's arms without an escort",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If the airway slips in sleep, she dies."
      },
      {
       "t": "In six months, when she is bigger",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "She cannot wait that long like this."
      },
      {
       "t": "After removing the oral airway, for comfort",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It is her only way to breathe."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Blue when calm, pink when crying: the nose is closed.</b></li><li>A thin tube does not pass. Put in an oral airway.</li><li>Tube feeding through the mouth.</li><li>Look at heart, eyes, ears and kidneys.</li></ul>"
  });

  add({
   "id": "dark-red-newborn-4h",
   "chapter": "neonatal-polycythaemia",
   "chapterTitle": "Neonatal Polycythaemia",
   "title": "Red as a chilli",
   "teaser": "A four-hour-old boy is dark red. The heel sample shows a haematocrit of 74%. 'Exchange his blood,' says someone, and reaches for the tray.",
   "specialty": "Neonatology",
   "hue": 4,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "From the Vein",
   "diagnosis": "Too thick blood in a newborn (polycythaemia)",
   "patient": "Boy, 4 hours, 2.5 kg",
   "setting": "Regional hospital newborn unit",
   "vitals": {
    "Glucose": "34 mg/dL",
    "RR": "58",
    "Pulse": "148",
    "Temp": "36.6 °C"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "A heel can lie. And a second problem hides behind the colour."
   },
   "objectives": [
    {
     "t": "Measure in the vein",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Do not forget the sugar",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Exchange only when needed, and calculate it",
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
   "intro": "<p>His mother has <b>diabetes</b>. He is <b>dark red, trembles a little</b>, and drinks weakly.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Mother's diabetes, size for dates, twin, cord clamping, feeding, urine, trembling, breath, fever risk",
       "a": "<b>Mother with poorly controlled diabetes; cord cut after five minutes; not a twin; has fed once; urine once; no fever, waters clear.</b>",
       "k": "key",
       "min": 1,
       "why": "Diabetes of the mother: thick blood AND low sugar.",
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
       "t": "Colour, breathing, tone, trembling, fits, belly, skin, jaundice",
       "a": "<b>Dark red, lips pink; breathes a bit fast; trembles; no fit; belly soft; not yellow.</b>",
       "k": "key",
       "min": 1,
       "why": "Pink lips: he is red, not blue.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Haematocrit from a VEIN",
       "tier": 1,
       "tat": 10,
       "a": "<b>68%.</b>",
       "k": "key",
       "why": "The heel showed 74%. The heel always reads too high.",
       "sec": "invest"
      },
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>34 mg/dL.</b>",
       "k": "key",
       "why": "Low. It explains the trembling just as well as thick blood.",
       "sec": "invest"
      },
      {
       "t": "Calcium, platelets, bilirubin",
       "tier": 2,
       "tat": 20,
       "a": "<b>Calcium normal; platelets 128,000; bilirubin 4 mg/dL.</b>",
       "k": "key",
       "why": "More red cells mean more jaundice in the next days.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The heel",
     "q": "The heel says 74%. What do you do before any decision?",
     "sec": "pearls",
     "teach": "Diagnosis: 65% or more from a freely flowing VEIN. A cold heel reads 5–10% too high.",
     "options": [
      {
       "t": "Repeat it from a vein",
       "ok": true,
       "why": "The heel would have led to an unnecessary exchange.",
       "ref": "Neonatal polycythaemia chapter, glance and pearls"
      },
      {
       "t": "Exchange at once",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At 74% from the heel nothing is proved."
      },
      {
       "t": "Another heel sample",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It repeats the same mistake."
      },
      {
       "t": "Nothing, as red babies are healthy",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "He trembles, and his sugar is low."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "First treatment",
     "q": "Glucose 34, trembling. What comes first?",
     "sec": "manage",
     "teach": "10% glucose 2 mL/kg = 5 mL IV, then a drip; or gel and milk if he is well. Look again after 30 minutes. If he stops trembling, it was the sugar.",
     "options": [
      {
       "t": "5 mL of 10% glucose IV, a drip, and another test after 30 minutes",
       "ok": true,
       "why": "Low sugar harms the brain fastest. 2 × 2.5.",
       "ref": "Neonatal polycythaemia chapter, manage and drugs"
      },
      {
       "t": "First the exchange, and sugar later",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "His brain starves in the meantime."
      },
      {
       "t": "50 mL of 10% glucose",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Ten times the dose harms him."
      },
      {
       "t": "Calcium",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "His calcium is normal, so it brings nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Exchange?",
     "q": "With glucose of 72 he is calm and drinks well. Venous haematocrit 68%. Does he need an exchange?",
     "sec": "scenarios",
     "teach": "65–74% and well: more fluid (a day ahead), again in 6 hours. Exchange: signs that remain, or 75% and more.",
     "options": [
      {
       "t": "No: more fluid, and measure again in six hours",
       "ok": true,
       "why": "His signs came from the sugar.",
       "ref": "Neonatal polycythaemia chapter, glance, manage and scenarios"
      },
      {
       "t": "Yes, at once",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "An exchange can harm his bowel, and brings nothing here."
      },
      {
       "t": "Yes, with blood from the blood bank",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would make it even thicker."
      },
      {
       "t": "Furosemide",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It thickens the blood further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another baby",
     "q": "A girl of 3.0 kg: venous 78%, breathing fast, fits, glucose normal. Goal 55%. How much salt water do you exchange?",
     "sec": "manage",
     "teach": "Blood volume 80–85 mL/kg (STANDARD) = 240 mL. 240 × (78 − 55) ÷ 78 = 71 mL. About 20 mL/kg. In small steps of 5–10 mL.",
     "options": [
      {
       "t": "About 70 mL of 0.9% saline, in small steps",
       "ok": true,
       "why": "240 × 23 ÷ 78 = 71 mL, given in small steps.",
       "ref": "Neonatal polycythaemia chapter, manage; blood volume STANDARD"
      },
      {
       "t": "7 mL",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It would change almost nothing."
      },
      {
       "t": "700 mL",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is three times her whole blood."
      },
      {
       "t": "70 mL of whole blood",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Whole blood does not thin it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next days",
     "multi": true,
     "q": "What do you watch in the next days? Select all.",
     "sec": "manage",
     "teach": "Sugar for 24 h and more, jaundice on day 2–4, feeding, belly (bowel damage after an exchange), blood in the urine (clot in the kidney vein).",
     "options": [
      {
       "t": "Glucose before each feed",
       "ok": true,
       "why": "The mother's diabetes keeps his insulin high for a day or two.",
       "ref": "Neonatal polycythaemia chapter, manage and invest"
      },
      {
       "t": "Jaundice",
       "ok": true,
       "why": "So many red cells turn into bilirubin.",
       "ref": "Neonatal polycythaemia chapter, manage"
      },
      {
       "t": "A swollen belly and blood in the stool",
       "ok": true,
       "why": "The bowel suffers from thick blood and exchange.",
       "ref": "Neonatal polycythaemia chapter, manage and pearls"
      },
      {
       "t": "Nothing: home today",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "His jaundice comes on the third day."
      },
      {
       "t": "Iron drops from day 1",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "He has far too much of it already."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Dark red baby: haematocrit from the VEIN, and glucose at once.</b></li><li>65–74% and well: fluid, and repeat after six hours.</li><li>Signs that stay, or 75%: exchange with salt water.</li><li>Volume = blood × (measured − goal) ÷ measured.</li></ul>"
  });

  add({
   "id": "fits-on-the-sixth-day-6d",
   "chapter": "neonatal-hypocalcaemia",
   "chapterTitle": "Neonatal hypocalcaemia",
   "title": "The mother who never sees the sun",
   "teaser": "On her sixth day a healthy girl has fit after fit. The medicine against fits does not help. Her mother works in a dark weaving room, from morning to night.",
   "specialty": "Neonatology / Endocrinology",
   "hue": 46,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Treat Two Patients",
   "diagnosis": "Low calcium in a newborn, because the mother lacks vitamin D",
   "patient": "Girl, 6 days, 3.1 kg",
   "setting": "Regional hospital",
   "vitals": {
    "Pulse": "162",
    "Glucose": "74 mg/dL",
    "Temp": "36.9 °C",
    "SpO2": "95%"
   },
   "start": 55,
   "target": 68,
   "decay": {
    "grace": 68,
    "every": 5,
    "drop": 3,
    "why": "The medicine against fits fails, as it does not touch the cause."
   },
   "objectives": [
    {
     "t": "Test the treatable causes first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Give calcium slowly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Treat the mother too",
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
   "intro": "<p>She drank well. Since this morning <b>her arms and face twitch every few minutes</b>. In between she is <b>quite awake</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, feeding, fever, cord, mother's fever, sun and clothing, diet, vitamin tablets, mother's cramps, cow's milk, family",
       "a": "<b>Easy birth, cried at once; breastfed; no fever; mother works indoors in winter, no vitamin tablets, has leg cramps herself; no cow's milk.</b>",
       "k": "key",
       "min": 1,
       "why": "The mother's cramps are part of the diagnosis.",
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
       "t": "Between the fits: awareness, soft spot, tone; heart, palate, face; skin, cord",
       "a": "<b>Awake, drinks; soft spot flat; arms jump at a touch; heart sounds normal; palate closed; face normal.</b>",
       "k": "key",
       "min": 1,
       "why": "Awake between fits: this fits salts and sugar, not a sick brain. Heart and palate look for the 22q11 syndrome.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose",
       "tier": 1,
       "tat": 1,
       "a": "<b>74 mg/dL.</b>",
       "k": "key",
       "why": "Always first, in every fit.",
       "sec": "invest"
      },
      {
       "t": "Ionised calcium, magnesium, phosphate",
       "tier": 1,
       "tat": 10,
       "a": "<b>Calcium 0.72 mmol/L (normal over 1.1); magnesium normal; phosphate high-normal.</b>",
       "k": "key",
       "why": "So low a calcium explains the fits.",
       "sec": "invest"
      },
      {
       "t": "PTH and vitamin D of the baby, vitamin D and calcium of the mother",
       "tier": 2,
       "tat": 60,
       "a": "<b>PTH high; vitamin D very low in both.</b>",
       "k": "key",
       "why": "The gland works. The vitamin is missing.",
       "sec": "invest"
      },
      {
       "t": "Blood culture, lumbar puncture",
       "tier": 1,
       "tat": 40,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "In newborns with fits infection must be excluded.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Order",
     "q": "A newborn with fits. Which causes do you test within ten minutes?",
     "sec": "glance",
     "teach": "Sugar, calcium, magnesium, sodium; infection. They are curable, and quickly.",
     "options": [
      {
       "t": "Glucose, calcium, magnesium and sodium, and think of infection",
       "ok": true,
       "why": "A simple drop of blood can end the fits.",
       "ref": "Neonatal hypocalcaemia chapter, glance and ddx"
      },
      {
       "t": "An MRI",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "It takes hours, and the salts take minutes."
      },
      {
       "t": "A gene test",
       "ok": false,
       "harm": 80,
       "pit": "delay",
       "why": "A gene test takes weeks, and she has fits now."
      },
      {
       "t": "Nothing: twitching is normal",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Every few minutes, with the face: these are fits."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Calcium",
     "q": "Ionised calcium is 0.72. How do you give calcium, at 3.1 kg?",
     "sec": "glance",
     "teach": "Calcium gluconate 10% 0.5 mL/kg = 1.5 mL (chapter), diluted, over 10 min or more, ECG. Pulse under 100: stop. Watch the vein. Then a drip or by mouth.",
     "options": [
      {
       "t": "1.5 mL of 10% calcium gluconate, diluted, over at least ten minutes, on a heart monitor",
       "ok": true,
       "why": "0.5 × 3.1. The fits usually stop during it.",
       "ref": "Neonatal hypocalcaemia chapter, glance and pearls"
      },
      {
       "t": "The same dose in ten seconds",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Given so fast, it could stop her heart."
      },
      {
       "t": "15 mL",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It is ten times the dose."
      },
      {
       "t": "Into the muscle",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Calcium in the muscle destroys the tissue."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The vein",
     "q": "During the drip her hand turns white and hard around the needle. What do you do?",
     "sec": "pearls",
     "teach": "Calcium outside the vein kills tissue: stop at once, suck back, arm up, hyaluronidase if available, surgeon if needed (STANDARD).",
     "options": [
      {
       "t": "Stop at once, suck out what you can, raise the arm, and call for help",
       "ok": true,
       "why": "Calcium in the tissue burns it.",
       "ref": "Neonatal hypocalcaemia chapter, glance and pearls; steps STANDARD"
      },
      {
       "t": "Run it faster to finish",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would destroy the hand."
      },
      {
       "t": "A warm compress, and go on",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The calcium goes on burning."
      },
      {
       "t": "Look again tomorrow",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Skin can die within hours."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "If it fails",
     "q": "In another baby calcium does not rise after three doses. What is probably missing?",
     "sec": "scenarios",
     "teach": "Magnesium: magnesium sulfate 25–50 mg/kg slowly (STANDARD). Without it the gland is silent. Heart defect + low calcium: 22q11.",
     "options": [
      {
       "t": "Magnesium",
       "ok": true,
       "why": "Without it calcium cannot stay.",
       "ref": "Neonatal hypocalcaemia chapter, scenarios and pearls; dose STANDARD"
      },
      {
       "t": "Potassium",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It does not hold calcium."
      },
      {
       "t": "Iron",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It has nothing to do with it."
      },
      {
       "t": "A higher speed of calcium",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "It is dangerous, and does not solve it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two patients",
     "multi": true,
     "q": "What do you order before they go home? Select all.",
     "sec": "scenarios",
     "teach": "Baby: vitamin D 1,000–2,000 IU daily for weeks, calcium by mouth for a while, then 400 IU (STANDARD). Mother: vitamin D, calcium, sun. Go on breastfeeding. Test brothers and sisters.",
     "options": [
      {
       "t": "Vitamin D for the baby every day, and a calcium check in a week",
       "ok": true,
       "why": "The stores must be filled, or it returns.",
       "ref": "Neonatal hypocalcaemia chapter, scenarios; dose STANDARD"
      },
      {
       "t": "Vitamin D and calcium for the mother",
       "ok": true,
       "why": "She is the source, and ill herself.",
       "ref": "Neonatal hypocalcaemia chapter, scenarios and Bhutan note"
      },
      {
       "t": "Go on breastfeeding",
       "ok": true,
       "why": "Milk is good. Only the vitamin was missing.",
       "ref": "Neonatal hypocalcaemia chapter; STANDARD"
      },
      {
       "t": "Cow's milk instead",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "It holds much phosphate, and lowers calcium further."
      },
      {
       "t": "A drug against fits for years",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Once calcium is normal, the cause is gone."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Newborn with fits, awake in between: glucose, calcium, magnesium, now.</b></li><li>Calcium gluconate 0.5 mL/kg, slowly, monitor, watch the vein.</li><li>It does not rise? Magnesium.</li><li>Give the mother vitamin D too.</li></ul>"
  });

  add({
   "id": "well-baby-tiny-dots-1d",
   "chapter": "neonatal-thrombocytopenia",
   "chapterTitle": "Neonatal thrombocytopenia (including NAIT)",
   "title": "A healthy baby, covered in dots",
   "teaser": "On his first day a strong boy has red dots all over. His platelets are 11 thousand. His mother's are normal. 'He looks fine, repeat it tomorrow,' says the note.",
   "specialty": "Neonatology / Haematology",
   "hue": 18,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "The Quiet Bleed",
   "diagnosis": "The mother's antibodies destroy the baby's platelets (NAIT)",
   "patient": "Boy, 20 hours, 3.4 kg",
   "setting": "National referral hospital",
   "vitals": {
    "Pulse": "142",
    "Temp": "36.8 °C",
    "RR": "46",
    "Glucose": "66 mg/dL"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "In one of several such babies the head bleeds, without any sign at first."
   },
   "objectives": [
    {
     "t": "Take the well baby seriously",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Look into the head",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Protect the next baby",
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
   "intro": "<p>He <b>drinks, cries and moves well</b>. But his skin is <b>full of tiny red dots</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Birth, forceps, mother's platelets, mother's illness and tablets, fever, earlier babies, bleeding, vitamin K given",
       "a": "<b>Easy birth; mother healthy, platelets 238,000; no fever; first child; vitamin K given; no bleeding in the family.</b>",
       "k": "key",
       "min": 1,
       "why": "If the mother's platelets are normal, it is not her ITP.",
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
       "t": "Skin, head, soft spot, belly, spleen, joints, arms and thumbs, infection signs",
       "a": "<b>Dots and small bruises; soft spot flat; liver and spleen normal; thumbs and arms normal; no sign of infection.</b>",
       "k": "key",
       "min": 1,
       "why": "A sick baby: infection. Large liver: virus in the womb. Missing forearm bone: a syndrome.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Platelets again, from a vein, and the film",
       "tier": 1,
       "tat": 10,
       "a": "<b>11,000, no clumps; everything else normal.</b>",
       "k": "key",
       "why": "It excludes a false alarm.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the head",
       "tier": 1,
       "tat": 15,
       "a": "<b>Small bleed on the left, without pressure.</b>",
       "k": "key",
       "why": "It must be done TODAY, although he looks healthy.",
       "sec": "invest"
      },
      {
       "t": "CRP, culture; mother's and father's platelet type, mother's antibodies",
       "tier": 2,
       "tat": 60,
       "a": "<b>No infection; the types do not match (HPA-1a).</b>",
       "k": "key",
       "why": "The father's sign on the platelets is foreign to the mother.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What is it",
     "q": "Healthy, full-term, first day, platelets 11 thousand, mother normal. What is it, until proved otherwise?",
     "sec": "glance",
     "teach": "Well + full-term + severe + mother normal = NAIT. Like a Rhesus problem, but against platelets, and already in the first child.",
     "options": [
      {
       "t": "The mother's antibodies against his platelets (NAIT)",
       "ok": true,
       "why": "He is well, as only his platelets are hit.",
       "ref": "Neonatal thrombocytopenia chapter, glance and scenarios"
      },
      {
       "t": "Blood poisoning, certainly",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He would look ill. Exclude it all the same."
      },
      {
       "t": "Dots from the birth",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They would sit on the face, with normal platelets."
      },
      {
       "t": "Vitamin K deficiency",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Then platelets are normal."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Today",
     "q": "What do you do today?",
     "sec": "manage",
     "teach": "Platelets 10–15 mL/kg = 34–51 mL (STANDARD): matched if there are any, otherwise random at once, plus immunoglobulin 1 g/kg = 3.4 g. Goal over 50, with a bleed over 100 (STANDARD). Head scan.",
     "options": [
      {
       "t": "Give platelets now, even unmatched, with immunoglobulin 3.4 g, and scan his head",
       "ok": true,
       "why": "Waiting for matched ones could cost his brain.",
       "ref": "Neonatal thrombocytopenia chapter, scenarios and Bhutan note; doses STANDARD"
      },
      {
       "t": "Repeat it tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "He could bleed into his head tonight."
      },
      {
       "t": "Wait for matched platelets from abroad",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It takes days that he does not have."
      },
      {
       "t": "Only steroid drops",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "They act too slowly here."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Avoid",
     "multi": true,
     "q": "What do you avoid until his platelets are safe? Select all.",
     "sec": "presentation",
     "teach": "No injection into muscle, no arteries pricked without need, no ibuprofen, no lumbar puncture, gentle handling.",
     "options": [
      {
       "t": "Injections into the muscle",
       "ok": true,
       "why": "They cause large bruises. Give vaccines later.",
       "ref": "Neonatal thrombocytopenia chapter; STANDARD"
      },
      {
       "t": "A lumbar puncture without strict need",
       "ok": true,
       "why": "It could bleed around the cord.",
       "ref": "Neonatal thrombocytopenia chapter; STANDARD"
      },
      {
       "t": "Ibuprofen",
       "ok": true,
       "why": "It paralyses the few that are left.",
       "ref": "Neonatal thrombocytopenia chapter; STANDARD"
      },
      {
       "t": "Breastfeeding",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "It is safe, and good for him."
      },
      {
       "t": "Skin-to-skin with his mother",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Gentle closeness does not harm."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Another baby",
     "q": "A stable preterm baby on day 10 has platelets of 40 thousand, and does not bleed. Transfuse?",
     "sec": "glance",
     "teach": "Stable preterm: only under 25. More transfusions harmed (PlaNeT-2). But search: day 10 + falling = blood poisoning or bowel disease (NEC).",
     "options": [
      {
       "t": "No transfusion yet, but search at once for blood poisoning and bowel inflammation",
       "ok": true,
       "why": "The number is a sign. The cause is what kills.",
       "ref": "Neonatal thrombocytopenia chapter, glance, scenarios and pearls"
      },
      {
       "t": "Yes, always under 50",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "In the great study it caused more bleeding and deaths."
      },
      {
       "t": "No, and nothing else",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The infection would be missed."
      },
      {
       "t": "Yes, up to 200",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "It adds volume and risk for nothing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next child",
     "q": "He goes home well on day 9. What must the parents know?",
     "sec": "manage",
     "teach": "The next baby is at risk, often more severely, even in the womb. Written letter; specialist before or early in the next pregnancy; immunoglobulin for the mother; mother's sisters too. Follow his development.",
     "options": [
      {
       "t": "'Before the next pregnancy, or right at its start, come with this letter: we can protect the baby'",
       "ok": true,
       "why": "Treatment in pregnancy can prevent a bleed in the womb.",
       "ref": "Neonatal thrombocytopenia chapter, manage; STANDARD"
      },
      {
       "t": "Nothing: it will not happen again",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It usually does, and often worse."
      },
      {
       "t": "No more children",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "There is a good way to protect them."
      },
      {
       "t": "The mother should take iron",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It does not change the antibodies."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Well baby + very few platelets + healthy mother = NAIT.</b></li><li>Head ultrasound today. Platelets now, even unmatched, and immunoglobulin.</li><li>Stable preterm: transfuse only under 25, but search for infection.</li><li>Protect the next pregnancy: letter and specialist.</li></ul>"
  });

  add({
   "id": "seven-hours-to-the-hospital-1d",
   "chapter": "neonatal-transport",
   "chapterTitle": "Neonatal Transport — Safe Referral of Sick Newborns",
   "title": "Seven hours of mountain road",
   "teaser": "At a BHU, a 1.4 kg boy was born nine weeks early. There is no incubator. The ambulance is ready, and a kind aunt has brought two hot water bottles.",
   "specialty": "Neonatology / Emergency",
   "hue": 182,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Warm, Sweet, Safe",
   "diagnosis": "Safe transfer of a small early baby",
   "patient": "Boy, 3 hours, 1.4 kg",
   "setting": "BHU, seven hours from the newborn unit",
   "vitals": {
    "Temp": "35.4 °C",
    "Glucose": "36 mg/dL",
    "RR": "62",
    "SpO2": "92%"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "More babies die from cold and low sugar on the road than from the road itself."
   },
   "objectives": [
    {
     "t": "Make him stable before the engine starts",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Use the best incubator there is",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Prepare for the worst bend",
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
   "intro": "<p>He is <b>tiny, cold, and breathes fast</b>. The road to the newborn unit takes <b>seven hours</b>.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Weeks, waters broken since when, mother's fever, steroid before birth, cry at birth, vitamin K, feeding, mother's health",
       "a": "<b>31 weeks; waters broken for 30 hours; mother 38.2 °C; no steroid before birth; cried after rubbing; no vitamin K yet; not fed; mother stable.</b>",
       "k": "key",
       "min": 1,
       "why": "Long broken waters + fever of the mother: he needs antibiotics before departure.",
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
       "t": "Feet, breathing, colour, tone, soft spot, cord, belly",
       "a": "<b>Feet cold; draws in between the ribs, no grunting; pink with a little oxygen; weak tone; cord dry.</b>",
       "k": "key",
       "min": 1,
       "why": "Cold feet with a warm belly: cold stress. Warm feet = he is warm enough.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Glucose, before leaving",
       "tier": 1,
       "tat": 1,
       "a": "<b>36 mg/dL.</b>",
       "k": "key",
       "why": "It must be raised before you leave, and checked on the way.",
       "sec": "invest"
      },
      {
       "t": "Temperature, again after 30 minutes on the skin",
       "tier": 1,
       "tat": 30,
       "a": "<b>36.6 °C.</b>",
       "k": "key",
       "why": "It works faster than the ambulance heater.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Incubator",
     "q": "There is no incubator. How do you keep him warm for seven hours?",
     "sec": "glance",
     "teach": "Skin to skin on mother, father or aunt: cap, nappy, socks, kabney over the back, face free, airway straight. A plastic wrap for the very small.",
     "options": [
      {
       "t": "Bare on his mother's chest, with cap and socks, covered by a kabney, face free",
       "ok": true,
       "why": "No device keeps him warmer or calmer.",
       "ref": "Newborn transport chapter, glance, Bhutan note and scenarios"
      },
      {
       "t": "The two hot water bottles",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "They burn thin skin within minutes."
      },
      {
       "t": "Three blankets in a basket",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "They keep a cold baby cold."
      },
      {
       "t": "The heater of the ambulance alone",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "It dries him, and fails on the pass."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the engine",
     "multi": true,
     "q": "What must be done before departure? Select all.",
     "sec": "presentation",
     "teach": "10% glucose 2 mL/kg = about 3 mL IV, then a drip. Ampicillin 50 mg/kg = 70 mg + gentamicin 4–5 mg/kg = 6–7 mg (doses STANDARD). Vitamin K. Letter. PHONE.",
     "options": [
      {
       "t": "Glucose about 3 mL of 10% IV, and check again",
       "ok": true,
       "why": "36 mg/dL harms his brain. 2 × 1.4 = 2.8.",
       "ref": "Newborn transport chapter, presentation and drugs; dose STANDARD"
      },
      {
       "t": "First dose of ampicillin and gentamicin",
       "ok": true,
       "why": "Mother's fever, and waters broken for 30 hours.",
       "ref": "Newborn transport chapter, glance and drugs"
      },
      {
       "t": "Phone the hospital, and write the letter",
       "ok": true,
       "why": "They can prepare the bed, and advise you on the way.",
       "ref": "Newborn transport chapter, glance and pearls"
      },
      {
       "t": "Leave at once, everything else on the way",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "In a shaking car nothing succeeds."
      },
      {
       "t": "A first bath",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It cools him dangerously."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who comes along",
     "q": "The driver says, 'The aunt can hold him.' Who must go with him?",
     "sec": "pearls",
     "teach": "A health worker who can use bag and mask, with bag, small mask, suction, enough oxygen (reckon 7 h + half as much again, STANDARD), glucose, spare battery. The mother too.",
     "options": [
      {
       "t": "A health worker who can ventilate him, with bag and mask, enough oxygen, and his mother",
       "ok": true,
       "why": "If he stops breathing, seconds count.",
       "ref": "Newborn transport chapter, glance, scenarios and pearls"
      },
      {
       "t": "The aunt alone",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She could not help him if he stops breathing."
      },
      {
       "t": "The driver looks after him",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The driver must watch the road, not a baby."
      },
      {
       "t": "Nobody, to save space",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "If he stops breathing, he would die unseen."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "On the pass",
     "q": "After three hours he stops breathing. What do you do?",
     "sec": "scenarios",
     "teach": "Stop the car. Rub his back or soles for seconds, straighten the head, clear mouth. No breath in 10 seconds: bag and mask 40–60 a minute. Then warm? sugar?",
     "options": [
      {
       "t": "Stop the car, rub his soles, straighten his head, and if he does not breathe, ventilate with the bag",
       "ok": true,
       "why": "Most begin again after a touch.",
       "ref": "Newborn transport chapter, scenarios; rate STANDARD"
      },
      {
       "t": "Drive faster",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "Four hours without breath cannot be driven."
      },
      {
       "t": "Slap him hard",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "It injures him, and does not start his breath."
      },
      {
       "t": "Give milk",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would run into his lungs."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Better still",
     "q": "What would have been even better for this baby?",
     "sec": "scenarios",
     "teach": "Transfer BEFORE birth: the mother is the best incubator. 24–34 weeks with labour: dexamethasone 6 mg every 12 h × 4, magnesium under 32, nifedipine for the road (STANDARD).",
     "options": [
      {
       "t": "To send his mother before the birth, with dexamethasone for his lungs",
       "ok": true,
       "why": "The womb is the safest ambulance.",
       "ref": "Preterm IVH chapter, scenarios and Bhutan note; drug doses STANDARD"
      },
      {
       "t": "A birth at home",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It takes away every help."
      },
      {
       "t": "A faster car",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It would not have warmed him or ripened his lungs."
      },
      {
       "t": "To wait with calling, so as not to disturb",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Early calls save babies, and late ones do not."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Before the engine starts: warm, sugar, antibiotic, phone, letter.</b></li><li>Skin to skin is the best incubator. Never hot water bottles.</li><li>A trained helper with bag and mask, and the mother.</li><li>Better: transfer before birth.</li></ul>"
  });
})();
