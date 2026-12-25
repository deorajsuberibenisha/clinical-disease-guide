/* Clinical Quest cases, set 579 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-lump-that-goes-for-walks-9f",
   "chapter": "wandering-spleen",
   "chapterTitle": "Wandering spleen and splenic torsion",
   "title": "The lump that goes for walks",
   "teaser": "On Monday the lump is at the navel. On Thursday it's in the pelvis. The third doctor writes 'no lump' because he looked on the wrong day. Today it's staying still, and the girl is lying curled up around it. You put the ultrasound probe on the upper left belly, where something should be. There's only gut.",
   "specialty": "Children's surgery",
   "hue": 266,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Notices What's Missing",
   "diagnosis": "Wandering spleen, twisted on its stalk but still alive",
   "patient": "Girl, 9 years, 26 kg",
   "setting": "Emergency room, JDWNRH",
   "vitals": {
    "Temp": "37.5 °C",
    "Pulse": "124",
    "BP": "102/62",
    "SpO2": "99%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The spleen hangs on two short bands. If they're missing, it hangs only on its vessels, like a lantern on its cable, and swings. If it turns, the cable twists. Then a child of nine has a few hours in which her spleen can still be saved, and with it, protection from germs for a lifetime."
   },
   "objectives": [
    {
     "t": "Look for the organ that isn't where it should be",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Decide with one picture whether the spleen is alive",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Save it if possible, and if not, protect her for life",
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
   "intro": "<p><b>Severe belly pain for seven hours, vomited three times.</b> <b>For a year, short attacks of pain that go away by themselves.</b> A lump that 'wanders', says her mother.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "ATTACKS: how often, how long, position that helps?; LUMP: where, moves?; today: since when, constant; vomiting GREEN?; stool, blood; urine; periods begun? (ovary!); fever; fall; twins' illness, loose joints; easy bruising (big spleen eats platelets); vaccines; last meal; allergy",
       "a": "<b>Six attacks this year, better when lying on her left; today constant for seven hours; vomit yellow; no period yet; all childhood vaccines.</b>",
       "k": "key",
       "min": 1,
       "why": "Attacks that go away by themselves: it has twisted and untwisted. Today it didn't untwist.",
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
       "t": "Belly: where hard?, LUMP: size, edge with NOTCH?, movable; upper LEFT: tap: hollow instead of dull?; groins; back; chest; skin; shock: hands, refill; loose joints",
       "a": "<b>Firm, very tender lump of 11 cm below the navel, a notch in its edge; upper left sounds hollow; hands warm.</b>",
       "k": "key",
       "min": 1,
       "why": "A notch in the edge: only one organ has that. And its room is empty.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Ultrasound with Doppler",
       "tier": 1,
       "tat": 20,
       "a": "<b>No spleen at the upper left; 11 cm organ in the lower belly; blood flows in, but hardly out; both ovaries normal.</b>",
       "k": "key",
       "why": "In still, out hardly: swollen but alive. Ovary ruled out in the same minute.",
       "sec": "invest"
      },
      {
       "t": "CT with contrast, only because the ultrasound leaves questions",
       "tier": 2,
       "tat": 45,
       "a": "<b>Vessels twisted like a rope; spleen takes up contrast, a small dark corner.</b>",
       "k": "key",
       "why": "Contrast goes in = it's alive. The twisted rope is the proof.",
       "sec": "invest"
      },
      {
       "t": "Blood count",
       "tier": 1,
       "tat": 30,
       "a": "<b>Hb 11.4; white cells 14,800; platelets 96,000.</b>",
       "k": "key",
       "why": "The dammed-up spleen is holding platelets back.",
       "sec": "invest"
      },
      {
       "t": "Lipase, potassium, urine",
       "tier": 1,
       "tat": 60,
       "a": "<b>Lipase 210 (up to 60); rest normal.</b>",
       "k": "key",
       "why": "The tail of the pancreas hangs on the same rope and is being pulled along.",
       "sec": "invest"
      },
      {
       "t": "Blood group and matching",
       "tier": 1,
       "tat": 45,
       "a": "<b>O positive, one bag ready.</b>",
       "k": "key",
       "why": "The spleen is a sponge full of blood.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What's missing?",
     "q": "Movable lump with a notch, and nothing in the upper left. What is it?",
     "sec": "glance",
     "teach": "CHILD or young WOMAN + movable lump + attacks = WANDERING spleen; ACUTE = twisted. SIGNS: NOTCH, upper left hollow/empty. CT: 'WHIRL' of the vessels. DIFFERS: ovary twisted (always look!), gut in gut (small child, blood), kidney, cyst, full bladder/hard stool. ALSO twists along: stomach, pancreas tail.",
     "options": [
      {
       "t": "A spleen on too long a stalk that has twisted",
       "ok": true,
       "why": "The empty room told you who was missing.",
       "ref": "Wandering spleen chapter, glance, ddx, presentation"
      },
      {
       "t": "Hard stool, an enema",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Stool has no notch and no pulse."
      },
      {
       "t": "A tumour: biopsy with a needle",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A needle into a dammed-up spleen: that would bleed without end."
      },
      {
       "t": "Appendicitis",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It isn't 11 cm big and hasn't gone for walks for a year."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "How long do we have?",
     "multi": true,
     "q": "Seven hours of pain, spleen still alive. What has to be done now, before theatre? Select all that apply.",
     "sec": "manage",
     "teach": "HOURS count: theatre NOW, not on the list for tomorrow. PAIN: MORPHINE 0.1 mg/kg = 2.6 mg i.v. slowly. FLUID: 26 kg: 1,500 + 6 × 20 = 1,620 ml/day ≈ 68 ml/h; shock: 10 ml/kg = 260 ml. NIL by mouth, stomach tube if vomiting. ANTIBIOTIC single dose: CEFAZOLIN 30 mg/kg = 780 mg. BLOOD ready. Don't press the lump.",
     "options": [
      {
       "t": "Ring the children's surgeon and theatre: this is an emergency now",
       "ok": true,
       "why": "Every hour the rope draws tighter.",
       "ref": "Wandering spleen chapter, glance, complications (infarction)"
      },
      {
       "t": "Morphine 2.6 mg slowly into the vein",
       "ok": true,
       "why": "Pain relief hides nothing. The picture's already been taken.",
       "ref": "Paediatric analgesia STANDARD (0.1 mg/kg); Wandering spleen chapter, presentation"
      },
      {
       "t": "A drip, nil by mouth, blood matched",
       "ok": true,
       "why": "Three things that otherwise cost half an hour in theatre.",
       "ref": "Emergency surgery preparation STANDARD"
      },
      {
       "t": "Turn the lump back from outside with your hands",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It would tear like a ripe fruit."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "In theatre",
     "q": "The surgeon untwists it, three turns. After ten minutes: rosy, except for one corner. What should he do?",
     "sec": "scenarios",
     "teach": "UNTWIST, warm, wait 10 MINUTES. ROSY: KEEP + FIX: pouch behind the peritoneum or a net round it (SPLENOPEXY). ONLY a corner dead: keep (> 25–30% protects). BLACK, clots in the vessels, burst: OUT. STOMACH also loose? fix. WITHOUT a spleen: fulminant blood poisoning, for life, most in children. PLATELETS come back by themselves.",
     "options": [
      {
       "t": "Keep it and fix it to the back wall in a pouch, so that it never swings again",
       "ok": true,
       "why": "Ten minutes of patience in return for eighty years of protection.",
       "ref": "Wandering spleen chapter, glance (viable: splenopexy), pearls (splenectomy in viable child spleen: OPSI risk)"
      },
      {
       "t": "Take it out, then she'll have peace",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "And for ever the fear of every fever."
      },
      {
       "t": "Untwist it, close up, done",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The lantern still hangs on its cable."
      },
      {
       "t": "Take it out because the platelets are low",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "They were low because it was dammed up."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other girl",
     "q": "In the next bed: 12 years, same illness, but come after three days. The spleen was black and had to go. What does she need?",
     "sec": "complications",
     "teach": "VACCINES 14 days after the operation (planned: 2 weeks BEFORE): PNEUMOCOCCUS, MENINGOCOCCUS, HIB, FLU yearly. PENICILLIN V 250 mg × 2 daily: at least 2–5 YEARS / to 16+, many for life. FEVER ≥ 38: AMOXICILLIN/co-amoxiclav from the travel bag AT ONCE + hospital within the hour: CEFTRIAXONE. DOG bite. MALARIA in the south. CARD/bracelet. PLATELETS high: check clots.",
     "options": [
      {
       "t": "Three vaccines plus flu, penicillin every day, and a card: 'No spleen. Fever: antibiotic at once and to hospital'",
       "ok": true,
       "why": "The first hour of a fever decides.",
       "ref": "Wandering spleen chapter, bt note (vaccination and penicillin prophylaxis), drugs, complications (OPSI)"
      },
      {
       "t": "Nothing, one can live without a spleen",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Until the first bad germ."
      },
      {
       "t": "Penicillin for ten days",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "The danger lasts for years."
      },
      {
       "t": "Don't vaccinate, her defence is too weak",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "These vaccines are dead. She needs them more than others."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Found by chance",
     "q": "A woman of 27, no complaints: in an ultrasound for another reason the spleen's lying in the pelvis. She's planning a child. What do you advise?",
     "sec": "conflicts",
     "teach": "EVEN without complaints: twists in up to 2 out of 3: FIX it as planned (keyhole), before the pregnancy (big womb pushes, bands go soft). REFUSES: warning signs: sudden pain, vomiting; card; no contact sport; NO needle into the 'lump'. WHY loose: births, big spleen (malaria, liver, blood illness): look for the cause.",
     "options": [
      {
       "t": "A small planned operation: fix the spleen in its place, before she gets pregnant",
       "ok": true,
       "why": "Planned it takes an hour. In the seventh month it's a drama.",
       "ref": "Wandering spleen chapter, subtitle (surgery even if asymptomatic; torsion up to 65%, recalled), populations (pregnancy)"
      },
      {
       "t": "'If it doesn't hurt, forget it'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Two out of three twist one day."
      },
      {
       "t": "Take it out as a precaution",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A healthy spleen is a guard."
      },
      {
       "t": "A tight belt round the belly",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "It won't hold a swinging lantern."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Notices what's missing.</b></li><li>Movable lump with a notch, attacks of pain and an empty upper left: wandering spleen.</li><li>Always look at the ovaries with ultrasound too, and never put a needle in.</li><li>Rosy after untwisting: keep and fix. Only a dead spleen goes out.</li><li>Without a spleen: vaccines, penicillin, and antibiotics at the first fever.</li></ul>"
  });

  add({
   "id": "the-party-dish-38m",
   "chapter": "clonorchiasis-opisthorchiasis",
   "chapterTitle": "Liver fluke infection: clonorchiasis and opisthorchiasis",
   "title": "The party dish",
   "teaser": "Eight years on building sites by the Mekong. In the evening there was fish, raw, pounded with lime, chilli and ants' eggs, and beer. 'The best thing I've ever eaten.' He fetches a photo from his phone: seven laughing men round a bowl. 'Two of them are dead now,' he says. 'Of the liver. Strange, isn't it? So young.'",
   "specialty": "Liver and travel",
   "hue": 32,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks About the Raw Fish",
   "diagnosis": "Liver fluke infection (opisthorchiasis) with infected bile ducts",
   "patient": "Man, 38 years, 60 kg",
   "setting": "Emergency room, Phuentsholing General Hospital",
   "vitals": {
    "Temp": "39.2 °C",
    "Pulse": "112",
    "BP": "104/64",
    "SpO2": "97%",
    "RR": "22"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "In raw river fish sits a larva too small to see. It crawls up into the bile duct, grows to the size of a sunflower seed, stays for up to twenty years and scratches at the wall every day. It hardly hurts. But a wall that's scratched and healed for twenty years sometimes begins to grow wrongly. That's why this isn't the story of a worm, but of a race against cancer."
   },
   "objectives": [
    {
     "t": "Treat the infected bile duct first, then the worm",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Prove the fluke, and dose praziquantel by weight",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Break the circle: fish, comrades, cancer",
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
   "intro": "<p><b>Fever with shaking chills, pain under the right ribs, yellow eyes for two days.</b> <b>Back from Thailand and Laos for four months.</b> Full and tired for years after eating.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE lived, what EATEN: RAW/fermented river fish (Mekong, China, Korea), raw crab (lung fluke), water plants (sheep's liver fluke); how long; COMRADES ill?; chills, yellow, dark urine, pale stool; earlier attacks; gallstones; WEIGHT (cancer!); ara, hepatitis B/C; medicines; itching; TB",
       "a": "<b>Koi pla twice a week for eight years; similar attacks twice, went away; weight steady; no ara; hepatitis B vaccinated.</b>",
       "k": "key",
       "min": 1,
       "why": "Twice a week, eight years: over 800 meals. The history makes the diagnosis.",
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
       "t": "Yellow; belly: right upper, GALLBLADDER felt without pain (cancer!)?; liver big, lumps; spleen; clear in the head?; pressure, refill, urine (blood poisoning); scratch marks; nodes; weight",
       "a": "<b>Eyes yellow; pressure pain on the right; liver 2 cm below the ribs, smooth; clear in the head; no lump.</b>",
       "k": "key",
       "min": 1,
       "why": "Fever + yellow + pain on the right: three signs of an infected bile duct.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Liver values, bilirubin, blood count",
       "tier": 1,
       "tat": 60,
       "a": "<b>Bilirubin 5.8, alkaline phosphatase 480, ALT 96; white cells 17,200, eosinophils 11%.</b>",
       "k": "key",
       "why": "Eosinophils 11% with a bacterial infection: they should have disappeared. So a worm.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound",
       "tier": 1,
       "tat": 30,
       "a": "<b>Many fine bile ducts wide right to the edge, walls bright; small stones in the main duct; no lump.</b>",
       "k": "key",
       "why": "Widened at the edge without a big blockage: that's the fluke's handwriting.",
       "sec": "invest"
      },
      {
       "t": "Blood cultures",
       "tier": 1,
       "tat": 1440,
       "a": "<b>E. coli.</b>",
       "k": "key",
       "why": "The worm opens the door, the gut germ walks in.",
       "sec": "invest"
      },
      {
       "t": "Stool for eggs, on 3 days, concentrated",
       "tier": 1,
       "tat": 4320,
       "a": "<b>1st empty; 2nd small eggs with a lid, like light bulbs.</b>",
       "k": "key",
       "why": "With the duct blocked, no eggs come through. One empty stool proves nothing.",
       "sec": "invest"
      },
      {
       "t": "MRI of the bile ducts, CA 19-9 after the fever has gone",
       "tier": 2,
       "tat": 4320,
       "a": "<b>No narrow place, no lump; 18.</b>",
       "k": "key",
       "why": "During the infection CA 19-9 is always high. Only afterwards does it say something.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What kills first?",
     "multi": true,
     "q": "Fever, yellow, pain; E. coli in the blood. What's needed today? Select all that apply.",
     "sec": "manage",
     "teach": "CHOLANGITIS: CULTURE, then CEFTRIAXONE 2 g/day + METRONIDAZOLE 500 mg × 3; FLUID; VITAMIN K if INR high. DRAIN by endoscope (ERCP): within 24–48 h; SHOCK/confused: at once; not possible: through the skin. WORM waits: PRAZIQUANTEL only when bile flows + fever gone: dead worms block. NO NSAID with sepsis kidney.",
     "options": [
      {
       "t": "Blood culture, then ceftriaxone 2 g and metronidazole 500 mg into the vein",
       "ok": true,
       "why": "The germ kills in hours, the worm in decades.",
       "ref": "Clonorchiasis chapter, drugs (ceftriaxone for cholangitis); cholangitis STANDARD (Tokyo Guidelines 2018)"
      },
      {
       "t": "Arrange for the bile to be drained within a day or two, through the endoscope",
       "ok": true,
       "why": "Pus behind a plug doesn't heal with drips.",
       "ref": "Clonorchiasis chapter, scenarios (praziquantel after drainage); STANDARD (TG18)"
      },
      {
       "t": "Watch pressure, urine, and head every hour",
       "ok": true,
       "why": "Confused or low pressure: then drain this very night.",
       "ref": "Cholangitis severity STANDARD (TG18)"
      },
      {
       "t": "Praziquantel straight away, before anything else",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "Dead worms would push the plug in further."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Now the worm",
     "q": "Bile flows, no fever for three days, 60 kg. How do you dose praziquantel?",
     "sec": "drugs",
     "teach": "PRAZIQUANTEL 25 mg/kg × 3 DAILY for 2 DAYS: 60 × 25 = 1,500 mg = 2½ tablets of 600 mg, morning, noon, evening; WITH food, swallow whole (bitter), 4–6 h apart. DIZZY: don't drive. NOT with RIFAMPICIN (no effect); BEFORE: fits/lumps in the head? (pork tapeworm: danger!). INSTEAD: ALBENDAZOLE 10 mg/kg × 7 days (Clonorchis). CHECK stool after 4 weeks.",
     "options": [
      {
       "t": "1,500 mg three times a day for two days with food, after asking about fits",
       "ok": true,
       "why": "Six portions against eight years.",
       "ref": "Clonorchiasis chapter, drugs (25 mg/kg three times daily for 2 days; 60 kg: 1,500 mg)"
      },
      {
       "t": "600 mg once",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "That's for a tapeworm. The fluke would yawn."
      },
      {
       "t": "Mebendazole 100 mg twice daily for 3 days",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It doesn't reach the bile duct."
      },
      {
       "t": "15,000 mg three times a day",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "One nought too many: ten times the dose."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Two dead comrades",
     "q": "'Two of them died of the liver.' What does that mean for him?",
     "sec": "patho",
     "teach": "FLUKE = proven cancer-causing (IARC group 1): BILE DUCT cancer, risk ~5–15 ×, decades later. WORM dead = risk smaller, NOT zero. SO: ULTRASOUND 6–12-monthly (custom in north-east Thailand, evidence limited). ALARM: YELLOW without pain, itching, weight, gallbladder felt: MRI/CT at once. REDUCE others: hepatitis B/C, ara, smoking, nitrite food.",
     "options": [
      {
       "t": "They may have had bile duct cancer from the same worm: he'll get an ultrasound regularly, and comes at once if he turns yellow without pain",
       "ok": true,
       "why": "The photo on the phone was a finding.",
       "ref": "Clonorchiasis chapter, glance (chronic infection causes cholangiocarcinoma), scenarios (painless jaundice), conflicts (screening)"
      },
      {
       "t": "Chance",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Two out of seven, under forty."
      },
      {
       "t": "Hepatitis is catching, he's got it too",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "He's vaccinated and healthy there. First look at the fish."
      },
      {
       "t": "The worm's dead, so everything's over",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The worm goes, but the scars remain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Goodbye to the dish?",
     "q": "'And if I put more lime on it? Or freeze it? Or beer with it?' What do you say?",
     "sec": "pearls",
     "teach": "KILLS: cooked through ≥ 70 °C; FREEZING −20 °C for 7 days (home fridges often too warm!). DOESN'T kill: LIME, chilli, ALCOHOL, salt for a short time, fermenting for a few days. REINFECTION is the rule in the region. BHUTAN: no fluke known in the rivers, but raw river fish remains a bad idea. TOILETS: eggs + snail + fish = circle.",
     "options": [
      {
       "t": "'Lime, chilli and beer don't kill it. Only heat does, or a week at −20 °C. Cook the same dish through: the spices stay'",
       "ok": true,
       "why": "He cooks it for his wife now. 'Almost as good,' he says.",
       "ref": "Clonorchiasis chapter, glance (prevent: cook fish), subtitle (treatment doesn't prevent reinfection); temperatures STANDARD (WHO/FDA)"
      },
      {
       "t": "'With lots of lime it's fine'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The fish turns white, and the worm doesn't care."
      },
      {
       "t": "'Just take praziquantel every year'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "And the wall gets scratched again every year."
      },
      {
       "t": "'Never fish again'",
       "ok": false,
       "harm": 30,
       "pit": "miss",
       "why": "Cooked fish is healthy and safe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The other five",
     "q": "Five from the photo are alive; two of them live in Bhutan. What do you do?",
     "sec": "followup",
     "teach": "PHONE today: 'Eaten the same? Come for a stool test + ultrasound.' RETURNING workers: 4 questions: raw fish, malaria, TB, hepatitis/HIV. LAB: ask for 'fluke eggs', 3 stools. PRAZIQUANTEL stock: ask the pharmacy beforehand. DIFFERENT flukes: SHEEP's (watercress; TRICLABENDAZOLE), LUNG (raw crab; coughs blood). REPORT unusual finds.",
     "options": [
      {
       "t": "Ask him to call them: stool test, ultrasound and treatment, before one of them turns yellow",
       "ok": true,
       "why": "One photo, five patients.",
       "ref": "Clonorchiasis chapter, populations (migrants: screen), scenarios (eosinophilia + raw fish: stool and serology)"
      },
      {
       "t": "Nothing, they're not my patients",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "Tomorrow perhaps they are, with cancer."
      },
      {
       "t": "Send them all albendazole 400 mg, one tablet",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "A single tablet isn't enough against flukes."
      },
      {
       "t": "Tell them to come only if they turn yellow",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Then it's usually too late."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks about the raw fish.</b></li><li>Fever, yellow eyes and pain on the right: antibiotics and drainage first, then the worm.</li><li>Eosinophils and fine wide bile ducts after years by the Mekong: liver fluke. Three stool samples.</li><li>Praziquantel 25 mg per kilo three times a day for two days.</li><li>The worm causes bile duct cancer. Lime and alcohol don't kill it. Look for the comrades.</li></ul>"
  });

  add({
   "id": "the-muscles-that-never-sleep-47m",
   "chapter": "neuromyotonia-isaacs",
   "chapterTitle": "Neuromyotonia (Isaacs syndrome) and cramp–fasciculation syndrome",
   "title": "The muscles that never sleep",
   "teaser": "Under the skin of his calves something's crawling, as if worms were living there, day and night, even when he sleeps. He's read on the internet what twitching muscles mean, and has written his will. It's in his jacket pocket, folded twice. You ask him to stand on his toes. He can do it. Thirty times.",
   "specialty": "Nerves",
   "hue": 146,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Tears Up the Will",
   "diagnosis": "Overactive nerves (Isaacs syndrome) with a thymus tumour",
   "patient": "Man, 47 years, 58 kg",
   "setting": "Neurology clinic, JDWNRH",
   "vitals": {
    "Temp": "37.2 °C",
    "Pulse": "98",
    "BP": "138/84",
    "SpO2": "98%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Twitching frightens everyone who has the internet. But twitching isn't the danger sign: weakness is. Muscles that twitch and are strong have nerves that say too much. Muscles that twitch and waste have nerves that are dying. A difference like night and day, and you can test it with thirty tiptoes. Afterwards one more question remains: who's stirring up the nerves?"
   },
   "objectives": [
    {
     "t": "Tell too much from too little: strength before twitching",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Search for what's behind it: chest, antibodies, metals, medicines",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Recognise when sleeplessness turns it into an emergency",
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
   "intro": "<p><b>Twitching and rippling in the calves, thighs and arms for eight months; cramps, stiffness, sweats a lot.</b> <b>6 kg lost.</b> Terrified of a deadly nerve illness.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WEAKNESS: stairs, buttons, jar, speaking, swallowing (motor neurone)?; stays when ASLEEP?; fist: opens SLOWLY?; sweats; tingling; SLEEP, seeing things, confused, memory (Morvan!); bowel, heartbeat; double vision, tired in the evening (myasthenia); CHEMO (oxaliplatin); village remedies with METALS; coffee, salbutamol; weight; smoking; family",
       "a": "<b>No weakness; the wife sees it in his sleep too; fist opens slowly; sleeps badly out of fear, thinking clear; two ayurvedic powders from abroad for three months, stopped.</b>",
       "k": "key",
       "min": 1,
       "why": "'Even while asleep' and 'fist opens slowly': nerves that don't switch off.",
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
       "t": "STRENGTH of every group, 30 × on tiptoe each side; wasting: hand, tongue; REFLEXES; look at the muscles at rest for 2 minutes: ripples like WORMS?; fist 10 s, open: how long?; tongue; feeling; sweat; eyelids after 1 minute looking up; chest, nodes; pulse",
       "a": "<b>Full strength everywhere, no wasting; tongue still; reflexes weak; waves under the skin of both calves; fist opens in six seconds, faster after several times.</b>",
       "k": "key",
       "min": 1,
       "why": "Full strength, no wasting, reflexes not brisk: three arguments against the deadly illness.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Calcium, magnesium, potassium, thyroid, CK",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal; CK 410.</b>",
       "k": "key",
       "why": "Low calcium and low magnesium cramp as well. CK is raised from the constant work.",
       "sec": "invest"
      },
      {
       "t": "Nerve and muscle test (EMG)",
       "tier": 2,
       "tat": 60,
       "a": "<b>Bursts of doubles and multiples up to 200 a second; no signs of dying nerves.</b>",
       "k": "key",
       "why": "Machine-gun fire from the nerve. In motor neurone disease the picture would be quite different.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest with contrast",
       "tier": 2,
       "tat": 60,
       "a": "<b>Lump of 4 cm behind the breastbone, smooth.</b>",
       "k": "key",
       "why": "A thymus tumour: the school in which the defence has learnt something wrong.",
       "sec": "invest"
      },
      {
       "t": "Antibodies: CASPR2, LGI1, acetylcholine receptor (abroad)",
       "tier": 3,
       "tat": 14400,
       "a": "<b>CASPR2 positive; receptor positive, low.</b>",
       "k": "key",
       "why": "The second one means: myasthenia is waiting in the wings. Important for the anaesthetist!",
       "sec": "invest"
      },
      {
       "t": "Lead, arsenic, mercury in the urine",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Mercury raised.</b>",
       "k": "key",
       "why": "Metal powders, too, can trigger this illness. Never again.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The will",
     "q": "Muscles twitch, 30 tiptoes, no wasting. What do you say to him first?",
     "sec": "ddx",
     "teach": "TWITCHING + STRONG + no wasting + normal reflexes = NOT motor neurone disease (it starts with WEAKNESS: foot drop, clumsy hand, slurred speech). HARMLESS twitching: calves/eyelid, tired, coffee: normal strength + EMG. ISAACS: + RIPPLING, stiff, SWEAT, slow letting go, in SLEEP too. STIFF PERSON: back/belly stiff, startles. TETANUS: jaw.",
     "options": [
      {
       "t": "'Your nerves are too loud, but they're alive. This isn't the illness from the internet. It can be treated'",
       "ok": true,
       "why": "He took the paper out of his jacket and tore it up twice.",
       "ref": "Neuromyotonia chapter, scenarios (worried about MND: normal strength, EMG no denervation), ddx"
      },
      {
       "t": "'We must fear the worst'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "With thirty tiptoes on each side?"
      },
      {
       "t": "'It's only nerves, take a holiday'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It's truly the nerves. But with a tumour behind them."
      },
      {
       "t": "'Magnesium, and come back in a year'",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Magnesium's normal, and in the chest something's growing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Who's stirring?",
     "q": "EMG proves it. Which search must now follow in any case?",
     "sec": "glance",
     "teach": "BEHIND it: THYMUS tumour (~15–20%) → CT CHEST for everybody; + MYASTHENIA; LUNG cancer (smoker), lymphoma. ANTIBODIES: CASPR2 > LGI1. MEDICINES: oxaliplatin, gold; METALS: mercury (powders!). SUGAR, thyroid. CT empty + antibody positive: repeat 6-monthly for 2–4 years. HEREDITARY: since childhood.",
     "options": [
      {
       "t": "CT of the chest: the thymus could be hiding behind it",
       "ok": true,
       "why": "Four centimetres, smooth, without a single complaint.",
       "ref": "Neuromyotonia chapter, glance (image the chest for thymoma), pearls (no thymoma search: missed tumour)"
      },
      {
       "t": "MRI of the spine",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "Reflexes weak, no level, both arms and legs."
      },
      {
       "t": "Muscle sample",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "The muscle's only obeying."
      },
      {
       "t": "No search, only treat the cramps",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Then the reason keeps growing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Quiet, please",
     "q": "What calms the nerves until the operation? He weighs 58 kg.",
     "sec": "drugs",
     "teach": "CARBAMAZEPINE slowly: 100 mg × 2, + 200 every week up to 400–800 mg/day: BLOOD count, SODIUM; before: HLA-B*15:02 (Asians: severe skin reaction!) if available; FEVER/rash/mouth: STOP. OR GABAPENTIN 300 mg up to × 3. STRONG: IMMUNOGLOBULIN 2 g/kg = 116 g over 5 days, or plasma exchange; CORTISONE low, slowly if myasthenia. NOT: opioids as habit.",
     "options": [
      {
       "t": "Carbamazepine 100 mg twice daily, increase slowly, look at skin, blood and sodium",
       "ok": true,
       "why": "And explain the rash: 'If you get one, stop it and come the same day.'",
       "ref": "Neuromyotonia chapter, glance (carbamazepine), drugs; HLA-B*15:02 caution STANDARD"
      },
      {
       "t": "Carbamazepine 800 mg twice daily straight away",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Double vision, falls, and more danger for the skin."
      },
      {
       "t": "Neostigmine",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "It would whip up the overexcited muscles."
      },
      {
       "t": "Salbutamol",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "It makes twitching worse."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Before the anaesthetic",
     "multi": true,
     "q": "The thymus is to come out. He has antibodies against the acetylcholine receptor, but is strong. What does the anaesthetist have to know? Select all that apply.",
     "sec": "populations",
     "teach": "HIDDEN MYASTHENIA: after the operation breathing muscles can fail. BEFORE: FVC (> 2 L), swallowing, eyelid test; when weak: IMMUNOGLOBULIN first. MUSCLE relaxants: tiny doses + measure; SUGAMMADEX. AVOID: AMINOGLYCOSIDES, quinolones, macrolides, MAGNESIUM. BED in intensive care for one night. TUMOUR out COMPLETELY, capsule whole; NO needle beforehand if operable.",
     "options": [
      {
       "t": "'He may have hidden myasthenia: measure his breathing first, tiny doses of muscle relaxant, no gentamicin or magnesium, intensive bed for the night'",
       "ok": true,
       "why": "A sentence on the phone that can save a breathing tube.",
       "ref": "Neuromyotonia chapter, populations (myasthenia + thymoma); perioperative myasthenia STANDARD"
      },
      {
       "t": "'Nothing special, he's strong'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Until the first full dose of relaxant."
      },
      {
       "t": "'He needs double the relaxant because he's so stiff'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Exactly the wrong way round."
      },
      {
       "t": "'The tumour should come out whole, with its capsule, without a needle beforehand'",
       "ok": true,
       "why": "A pierced capsule can spread cells into the chest.",
       "ref": "Neuromyotonia chapter, subtitle (treat thymoma); thymoma surgery STANDARD (ESMO)"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "He's stopped sleeping",
     "q": "Two weeks before the operation his wife rings: 'He hasn't slept for six nights, talks to his dead father, is dripping with sweat, his heart's racing.' What do you say?",
     "sec": "scenarios",
     "teach": "MORVAN: Isaacs + SLEEPLESSNESS (days!) + seeing things + confused + HEART rhythm/pressure: DEADLY: hospital + MONITOR TODAY. METHYLPREDNISOLONE 1 g × 3–5 days + IMMUNOGLOBULIN 0.4 g/kg = 23 g/day × 5 or plasma exchange; RITUXIMAB. SODIUM. DON'T: only sleeping tablets, psychiatry alone. DIFFERS: alcohol withdrawal, infection, thyroid storm.",
     "options": [
      {
       "t": "'Come now, by ambulance. That's no longer fear, that's the same illness in the brain': monitor, cortisone and immunoglobulin",
       "ok": true,
       "why": "Six nights without sleep is a cry for help from the brain.",
       "ref": "Neuromyotonia chapter, glance and scenarios (Morvan: emergency; urgent immunotherapy)"
      },
      {
       "t": "'Give him a sleeping tablet'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The antibody doesn't care about it."
      },
      {
       "t": "'He's afraid of the operation'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Fear doesn't talk to the dead."
      },
      {
       "t": "'Come to the appointment in two weeks'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The heart could stumble before then."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Tears up the will.</b></li><li>Twitching with full strength isn't motor neurone disease. Test strength before you frighten anyone.</li><li>Rippling under the skin, sweating, slow letting go, even in sleep: overexcited nerves. EMG proves it.</li><li>Always do a CT of the chest: thymus tumour, and think of hidden myasthenia at the operation.</li><li>If sleeplessness and confusion are added: emergency today.</li></ul>"
  });

  add({
   "id": "the-calendar-on-the-x-ray-34f",
   "chapter": "thoracic-endometriosis-syndrome",
   "chapterTitle": "Thoracic endometriosis syndrome (catamenial pneumothorax)",
   "title": "The calendar on the X-ray",
   "teaser": "The third collapsed lung in a year, always on the right. She's slim, doesn't smoke, and knows the procedure better than the houseman. 'You'll be putting the drain in there,' she says, and shows him. You ask for the three dates, and then something nobody's asked yet. She looks at the ceiling, counts on her fingers, and goes quiet.",
   "specialty": "Lung and women",
   "hue": 334,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Compares Two Calendars",
   "diagnosis": "Collapsed lung with the period (thoracic endometriosis)",
   "patient": "Woman, 34 years, 51 kg, 168 cm",
   "setting": "Emergency room, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "96",
    "BP": "116/70",
    "SpO2": "93%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "The lining of the womb sometimes travels. In the belly many people know about it; it's less well known that it can climb up to the diaphragm, always to the right, with the current, and eat small holes there. Each month it bleeds, each month a door opens, and air gets in. A radiologist can't see that. A calendar can."
   },
   "objectives": [
    {
     "t": "Treat the collapsed lung today in the usual way",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask every woman with it one question about time",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Close the hole and quieten the tissue, both, not just one",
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
   "intro": "<p><b>Stabbing on the right on breathing and in the shoulder since yesterday morning, short of breath.</b> <b>Third time in eleven months.</b> Trying to have a child for four years.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "Dates of ALL three; LAST PERIODS: which day?; first 72 HOURS?; pain in the SHOULDER; coughs BLOOD with it?; PERIODS painful, pain on sex/stool; wish for a CHILD; earlier drains, operations; smoking; ALTITUDE/flight/diving; family (lung cysts); kidney lumps, skin (tuberous sclerosis: LAM); hormones; pregnant?",
       "a": "<b>4 February, 19 August, yesterday: each time day 1 or 2; periods so bad since 17 that she faints; four years without a child; never smoked.</b>",
       "k": "key",
       "min": 1,
       "why": "Three times day 1 to 2. Chance would need thousands of women for that.",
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
       "t": "SHOCK first: pressure, neck veins, windpipe (tension!); breathing sounds right/left, tapping; oxygen; scars; belly lower: tender; skin; navel: bluish lump that bleeds?; pregnancy test",
       "a": "<b>Right: quiet, hollow; windpipe in the middle; pressure stable; two small scars; lower belly tender; test negative.</b>",
       "k": "key",
       "min": 1,
       "why": "Not a tension emergency. Time for thinking.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray standing",
       "tier": 1,
       "tat": 20,
       "a": "<b>Lung collapsed on the right, gap of 3 cm at the level of the hilum; a small round bulge on the diaphragm.</b>",
       "k": "key",
       "why": "A small bulge on the diaphragm: that's how a hole with liver behind it looks. Easily overlooked.",
       "sec": "invest"
      },
      {
       "t": "CT of the chest during the PERIOD",
       "tier": 2,
       "tat": 60,
       "a": "<b>No blisters at the tip; two holes in the right diaphragm; small nodules on it.</b>",
       "k": "key",
       "why": "No blisters: argues against the usual cause. In the middle of the cycle the picture might be empty.",
       "sec": "invest"
      },
      {
       "t": "Ultrasound of the pelvis",
       "tier": 1,
       "tat": 30,
       "a": "<b>Cyst of 4 cm on the left ovary, 'chocolate'; womb hardly movable.</b>",
       "k": "key",
       "why": "The same illness, one floor down.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, clotting, CRP",
       "tier": 1,
       "tat": 60,
       "a": "<b>10.4; normal; 6.</b>",
       "k": "key",
       "why": "No infection. Anaemic from heavy periods.",
       "sec": "invest"
      },
      {
       "t": "Camera into the chest (planned operation)",
       "tier": 3,
       "tat": 20160,
       "a": "<b>Brown-violet spots, four holes like a sieve in the diaphragm.</b>",
       "k": "key",
       "why": "Proof and treatment in the same sitting. Take a sample.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Tonight",
     "q": "Gap 3 cm, breathless, 93%, pressure stable. What do you do today?",
     "sec": "manage",
     "teach": "LIKE any other: STABLE + breathless + ≥ 2 cm: small DRAIN (or suck out up to 2.5 L), oxygen, pain: PARACETAMOL + IBUPROFEN. TENSION (pressure falls, windpipe away): NEEDLE at once. RECURRENCE: call the surgeon now, don't just drain. NOT home over the pass until lung is out; FLYING: 1–2 weeks after a normal X-ray; DIVING never.",
     "options": [
      {
       "t": "A small drain with ultrasound, oxygen, pain relief, and ring the chest surgeon today, because it's the third time",
       "ok": true,
       "why": "First air out. Then the question why.",
       "ref": "Thoracic endometriosis chapter, glance (manage the acute pneumothorax normally); BTS 2023 STANDARD"
      },
      {
       "t": "Only hormones, the hole closes by itself",
       "ok": false,
       "harm": 85,
       "pit": "delay",
       "why": "Tonight it's air she needs, not hormones."
      },
      {
       "t": "Home, come back on Monday",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "A breathless woman with 3 cm of air."
      },
      {
       "t": "Operation on the womb tonight",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The womb isn't what's making her breathless."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The question",
     "q": "Which question would've found it the first time?",
     "sec": "glance",
     "teach": "EVERY WOMAN with a collapsed lung: 'When did your last period begin?' CATAMENIAL: 24 h before to 72 h AFTER the start; RIGHT > 85–90%; 30–40 years; endometriosis, infertility. OTHER forms: BLOOD in the chest, COUGHS blood monthly, nodules, chest/shoulder PAIN monthly. DIFFERS: LAM (many cysts, both sides), blisters of the tall/smokers, TB.",
     "options": [
      {
       "t": "'When did your last period begin?', and the same for the two dates before",
       "ok": true,
       "why": "Five seconds, eleven months late.",
       "ref": "Thoracic endometriosis chapter, bt note (ask every woman with pneumothorax about timing with periods), glance"
      },
      {
       "t": "'Do you smoke?'",
       "ok": false,
       "harm": 35,
       "pit": "miss",
       "why": "Important, but it was asked three times."
      },
      {
       "t": "'Have you lifted something heavy?'",
       "ok": false,
       "harm": 45,
       "pit": "miss",
       "why": "It rarely has anything to do with that."
      },
      {
       "t": "'Are you stressed?'",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "She is now. But that doesn't make holes."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Close or quieten?",
     "q": "The surgeon wants to operate, the gynaecologist to give hormones. They're discussing it at your desk. What do you suggest?",
     "sec": "conflicts",
     "teach": "BOTH: 1. CAMERA operation: spots out, HOLES closed (stitch/mesh), lung stuck on (pleurodesis); best during the PERIOD (spots visible). 2. THEN HORMONES ≥ 6–12 months: DIENOGEST 2 mg daily, or pill WITHOUT a break, or GnRH injection + add-back (bones!). ONLY surgery: comes back in up to 1 in 3–2. ONLY hormones: holes stay.",
     "options": [
      {
       "t": "Both, one after the other: close the holes with the camera operation, then no periods with hormones for at least half a year",
       "ok": true,
       "why": "Mend the roof and turn off the rain.",
       "ref": "Thoracic endometriosis chapter, glance (VATS then continued suppression), pearls (surgery without hormones: recurrence)"
      },
      {
       "t": "Only the operation",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "The next month would eat the next hole."
      },
      {
       "t": "Only the pill with a monthly break",
       "ok": false,
       "harm": 70,
       "pit": "drug",
       "why": "In each break it bleeds again."
      },
      {
       "t": "Take out both ovaries at 34",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "She's 34, and she wants a child."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And the child?",
     "multi": true,
     "q": "'If I'm not to have a period, how am I supposed to have a child?' What do you tell her? Select all that apply.",
     "sec": "populations",
     "teach": "PLAN in TIME: operation → hormones ~6 months (lung heals) → stop → try, or IVF soon (34!). ON the way: ovary cyst operated sparingly; TUBES, partner's SPERM test now. PREGNANCY calms it: no period; breastfeeding too. RISK until then: each period. IRON: ferritin. TEAM: lung + gynae + fertility at ONE table.",
     "options": [
      {
       "t": "'First half a year of quiet for the lung, then we stop it and you try, soon with help if needed'",
       "ok": true,
       "why": "Two wishes, one after the other, not instead of each other.",
       "ref": "Thoracic endometriosis chapter, populations (fertility: balance suppression with planning)"
      },
      {
       "t": "'Pregnancy itself usually makes this illness go to sleep'",
       "ok": true,
       "why": "Nine months without a period: the best break.",
       "ref": "Thoracic endometriosis chapter, populations (pregnancy: usually quiescent)"
      },
      {
       "t": "'Your husband should have a sperm test now'",
       "ok": true,
       "why": "Half of the reasons are with him, and it costs nothing.",
       "ref": "Infertility work-up STANDARD (WHO)"
      },
      {
       "t": "'A child is no longer possible for you'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's not true, and hurts more than any drain."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Month nine",
     "q": "Nine months later: pain on the right again, air in the chest, a gap of 1 cm. She's taking dienogest. What do you ask first?",
     "sec": "scenarios",
     "teach": "RECURRENCE: 1. TABLETS really daily? Bleeding between? Vomiting, RIFAMPICIN, carbamazepine (weaken)? 2. HOLE overlooked/new: CT. 3. SMALL + well: observe, oxygen. THEN: GnRH injection instead; second operation with MESH over the whole diaphragm. PREGNANCY test! NOT blame. LAM thought of again.",
     "options": [
      {
       "t": "'Have you bled? Any tablets forgotten, any new medicines?', and then a CT of the diaphragm",
       "ok": true,
       "why": "She'd run out of them in the village for three weeks. It was as simple as that.",
       "ref": "Thoracic endometriosis chapter, scenarios (recurrence after VATS: check adherence to suppression)"
      },
      {
       "t": "'The hormones don't work, stop them'",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Then it'd go on every month."
      },
      {
       "t": "'Both lungs stuck on at once'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "On the left she's healthy."
      },
      {
       "t": "'It must be something psychological'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "The X-ray shows air, not nerves."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Compares two calendars.</b></li><li>Collapsed lung in a woman: 'When did your last period begin?' Day minus one to plus three, usually on the right.</li><li>Treat the lung today as usual. The third time belongs to the surgeon.</li><li>Close the holes AND quieten the periods for at least half a year.</li><li>The wish for a child belongs in the plan from the first day.</li></ul>"
  });

  add({
   "id": "three-weeks-after-the-raspberries-29f",
   "chapter": "cyclosporiasis",
   "chapterTitle": "Cyclosporiasis",
   "title": "Three weeks after the raspberries",
   "teaser": "She's a trekking guide, tough as leather, and she's sitting down on every second step. For three weeks water's been coming out of her, six times a day, stops for two days, comes back. Metronidazole: nothing. Ciprofloxacin: a little. 'Stool normal,' says the laboratory for the third time. You go down to the laboratory. Not to complain. To ask what they've been looking for.",
   "specialty": "Gut infection",
   "hue": 96,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Goes Down to the Lab",
   "diagnosis": "Cyclospora infection of the small gut",
   "patient": "Woman, 29 years, 50 kg",
   "setting": "Medical outpatient, Paro Hospital",
   "vitals": {
    "Temp": "37.3 °C",
    "Pulse": "98",
    "BP": "98/60",
    "SpO2": "97%",
    "RR": "16"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "A laboratory finds what it's asked about. 'Stool: worms and eggs' is one question. 'Stool: a tiny round thing that only shows up red with a special stain' is another. Between the two questions lay three weeks. And between the two medicines lies a whole world: what heals here is the cheapest tablet in the cupboard, which nobody thought of."
   },
   "objectives": [
    {
     "t": "Sort diarrhoea by its length: hours, days, weeks",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Ask the laboratory the right question",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Choose the right cheap tablet, and know who mustn't have it",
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
   "intro": "<p><b>Watery diarrhoea for three weeks, with breaks; dead tired, no appetite, 5 kg lost.</b> <b>Before that ten days in Kathmandu in May.</b> Two antibiotics without success.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when, breaks; water/blood/fat (floats, shiny); how often, at night; FEVER; WEIGHT; tired; WHERE, WHEN (May–August, Nepal), what: raspberries, salad, herbs, juice, WATER only chlorinated?; others ill; antibiotics already (C. difficile!); milk; HIV risk; TB contact; bowel illness in the family; pregnant, sulfa ALLERGY; thirst, urine",
       "a": "<b>Raspberry shake every day; drank water with chlorine tablets; two of her group have it too; no blood; no allergy; not pregnant.</b>",
       "k": "key",
       "min": 1,
       "why": "Chlorine kills bacteria, but this one laughs at it. And three from one group: one source.",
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
       "t": "DRY: tongue, skin fold, eyes, standing pressure; weight; belly; pale; swelling; nodes; mouth: white (HIV); skin; thyroid; anus",
       "a": "<b>Lying 98/60, standing 84/54, pulse +24; tongue dry; belly gurgles, soft; nothing else.</b>",
       "k": "key",
       "min": 1,
       "why": "The pressure falls on standing: she lacks salt and water. That comes first, before any germ.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Potassium, sodium, creatinine",
       "tier": 1,
       "tat": 60,
       "a": "<b>3.0; 133; 1.1.</b>",
       "k": "key",
       "why": "Three weeks of water: potassium goes too. That's partly why she's so tired.",
       "sec": "invest"
      },
      {
       "t": "Stool, 3 days, and SPECIAL stain (modified acid-fast): asked for by name",
       "tier": 1,
       "tat": 1440,
       "a": "<b>1st empty; 2nd round red balls of 8–10 µm, some pale, wrinkled.</b>",
       "k": "key",
       "why": "8–10: Cyclospora. 4–6 would be Cryptosporidium. Measuring makes the diagnosis.",
       "sec": "invest"
      },
      {
       "t": "Stool for Giardia (antigen)",
       "tier": 1,
       "tat": 60,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "The most common cause of long diarrhoea here. Rule it out.",
       "sec": "invest"
      },
      {
       "t": "HIV test",
       "tier": 1,
       "tat": 20,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "For each diarrhoea over four weeks or with weight loss. She'd need longer treatment.",
       "sec": "invest"
      },
      {
       "t": "Coeliac antibodies",
       "tier": 1,
       "tat": 2880,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "Weeks of diarrhoea sometimes only wake up an illness of the gut itself.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Sorted by time",
     "q": "Three weeks of water with breaks, tired, metronidazole without effect. What are you thinking of?",
     "sec": "glance",
     "teach": "< 7 DAYS: virus, bacteria. > 14 DAYS: PARASITE: GIARDIA (smells, floats; metronidazole/tinidazole helps), CYCLOSPORA (monsoon, TIRED, breaks), CRYPTOSPORIDIUM (HIV, children). > 4 WEEKS: + coeliac, sprue, inflammation, TB, HIV, thyroid, milk sugar, irritable bowel after infection. BLOOD/night/weight/> 50: camera.",
     "options": [
      {
       "t": "A parasite the usual test doesn't see: Cyclospora; ask for the special stain",
       "ok": true,
       "why": "May, Nepal, raspberries, chlorine, tired: five arrows, one target.",
       "ref": "Cyclosporiasis chapter, glance (prolonged relapsing diarrhoea, South Asia, pre-monsoon), pearls (routine O&P only: missed)"
      },
      {
       "t": "Irritable bowel",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "It doesn't take 5 kg and drop the pressure."
      },
      {
       "t": "Another round of metronidazole, higher",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "It doesn't work against this one."
      },
      {
       "t": "Food poisoning, it'll pass",
       "ok": false,
       "harm": 75,
       "pit": "delay",
       "why": "After three weeks it isn't simply passing."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "At the laboratory",
     "q": "What do you write on the form so that they can find it?",
     "sec": "invest",
     "teach": "WRITE: 'Diarrhoea 3 weeks, Nepal, HIV neg. Please CYCLOSPORA, CRYPTOSPORIDIUM, CYSTOISOSPORA: MODIFIED ACID-FAST + Giardia antigen.' THREE stools on 3 days (they come in waves). FRESH, < 2 h or in formalin. SIZE measured: 8–10 / 4–6 / 25 oval. UV light: glows BLUE. PCR panel if available. GO/RING: thank them.",
     "options": [
      {
       "t": "'Diarrhoea for 3 weeks after Nepal. Please modified acid-fast stain for Cyclospora and Cryptosporidium, three samples'",
       "ok": true,
       "why": "The technician beamed: 'At last somebody's telling me what I'm to look for!'",
       "ref": "Cyclosporiasis chapter, subtitle (specifically request it; modified acid-fast 8–10 µm), bt note (ask the laboratory)"
      },
      {
       "t": "'Stool please'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "You've already got three answers to that question."
      },
      {
       "t": "'Stool for everything'",
       "ok": false,
       "harm": 55,
       "pit": "miss",
       "why": "There's no stain called everything."
      },
      {
       "t": "'Blood test for parasites'",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It sits in the gut wall, not in the blood."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cheap tablet",
     "q": "Cyclospora proven, 50 kg, no allergy. What do you give?",
     "sec": "drugs",
     "teach": "CO-TRIMOXAZOLE 960 mg (160/800) × 2 DAILY, 7–10 DAYS. CHILDREN 5 mg/kg trimethoprim × 2: 20 kg: 100 mg = ~12 ml syrup (40/5 ml) × 2. HIV: longer + prevention. ALLERGY to sulfa: ciprofloxacin 500 × 2 (weaker) or nitazoxanide 500 × 2 for 7 days. RASH: STOP. LATE pregnancy/newborn, G6PD, kidney: ask. NOT metronidazole. Drink a lot.",
     "options": [
      {
       "t": "Co-trimoxazole 960 mg twice daily for seven to ten days",
       "ok": true,
       "why": "On the third day she ate a whole plate again.",
       "ref": "Cyclosporiasis chapter, glance and subtitle (160/800 mg twice daily for 7–10 days)"
      },
      {
       "t": "Co-trimoxazole 960 mg as a single dose",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "That's not enough. It comes back."
      },
      {
       "t": "Azithromycin 1 g",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It works against bacteria, not against this one."
      },
      {
       "t": "Albendazole for three days",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "It isn't a worm, so this doesn't touch it."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "And today?",
     "multi": true,
     "q": "Standing 84/54, potassium 3.0. What does she need today, even before the first tablet works? Select all that apply.",
     "sec": "manage",
     "teach": "ORS: 1 packet/LITRE: 75 ml/kg × 50 kg = 3.75 L in 4 h, then 200 ml after EACH stool. DRIP if she vomits/shock: saline + 20–40 mmol POTASSIUM/L, max 10 mmol/h; NEVER as a push. POTASSIUM tablets 40 mmol/day, bananas. EAT: rice, dal, egg, curd. LOPERAMIDE: 2 mg only without blood/fever, short. MILK less for 2 weeks. NO work for a few days.",
     "options": [
      {
       "t": "Nearly four litres of ORS in four hours, in small sips, then a glass after every stool",
       "ok": true,
       "why": "The salt pulls the water in. Water alone runs through.",
       "ref": "Cyclosporiasis chapter, manage (rehydration); WHO dehydration plan STANDARD"
      },
      {
       "t": "Potassium tablets for a few days, and check it again",
       "ok": true,
       "why": "Half of her tiredness was called 3.0.",
       "ref": "Cyclosporiasis chapter, invest (electrolytes); replacement STANDARD"
      },
      {
       "t": "Eat straight away what she fancies: rice, egg, dal",
       "ok": true,
       "why": "The gut heals through food, not through fasting.",
       "ref": "WHO diarrhoea care STANDARD"
      },
      {
       "t": "Potassium chloride 20 mmol quickly into the vein",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Pushed in quickly it stops the heart."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The next group",
     "q": "In June she's leading twelve people through the same valley. What does she tell them?",
     "sec": "pearls",
     "teach": "WATER: BOIL for 1 MINUTE (over 2,000 m: 3 MIN); FILTER ≤ 1 µm; CHLORINE/iodine doesn't kill CYCLOSPORA/Cryptosporidium. EAT: cooked, peeled, hot; NO salad, raspberries, fresh juice/ice, May–August. HANDS with soap (gel weak against it). NOT caught from person to person. BAG: ORS, co-trimoxazole after advice. DIARRHOEA > 7 days: test WITH the name.",
     "options": [
      {
       "t": "'Boil the water for three minutes up there, chlorine isn't enough. Nothing raw that you can't peel. And if it lasts longer than a week, name it to the doctor'",
       "ok": true,
       "why": "Twelve went, twelve came back, and no one sat down on the steps.",
       "ref": "Cyclosporiasis chapter, glance (boil water; chlorine does not reliably kill), pearls; altitude boiling STANDARD (CDC)"
      },
      {
       "t": "'Two chlorine tablets instead of one'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "This one survives even double the chlorine."
      },
      {
       "t": "'Everybody takes ciprofloxacin every day as prevention'",
       "ok": false,
       "harm": 75,
       "pit": "drug",
       "why": "It hardly protects from this one and breeds resistance."
      },
      {
       "t": "'Wash raspberries well'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "They're covered with a thousand little hairs that it holds on to."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Goes down to the lab.</b></li><li>Diarrhoea longer than two weeks: think of parasites. Dead tired, with breaks, before or during the monsoon: Cyclospora.</li><li>The normal stool test overlooks it. Ask for the modified acid-fast stain by name, three samples.</li><li>Co-trimoxazole 960 mg twice daily for seven to ten days. Metronidazole doesn't work.</li><li>Boil water. Chlorine doesn't kill it.</li></ul>"
  });
})();
