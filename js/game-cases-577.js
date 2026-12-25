/* Clinical Quest cases, set 577 (23 Dec 2026, session f75a768b): CONSULTANT band 6 — common Bhutan diseases: new.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  add({
   "id": "the-quiet-good-baby-7w",
   "chapter": "floppy-infant",
   "chapterTitle": "The floppy infant (infant hypotonia): approach",
   "title": "The quiet, good baby",
   "teaser": "'Such a good baby,' everyone says, 'he never kicks.' He looks at you, wide awake, with eyes that follow every movement. He'd like to smile with his whole body. Only the body doesn't join in. In the light of the lamp his tongue trembles like the surface of a lake.",
   "specialty": "Newborn and nerves",
   "hue": 198,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Sees the Tongue Tremble",
   "diagnosis": "Spinal muscular atrophy type 1",
   "patient": "Boy, 7 weeks, 4.1 kg",
   "setting": "Children's ward, JDWNRH",
   "vitals": {
    "Temp": "36.8 °C",
    "Pulse": "142",
    "BP": "76/44",
    "SpO2": "96%",
    "RR": "52"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Floppy isn't a diagnosis, it's a crossroads. One road leads to the head: there the child is sleepy, but pulls his leg away when tickled. The other leads to the nerve and muscle: there he's wide awake and still can't do it. And since a few years ago, something stands at the end of the second road that used to be missing: a treatment. It gets weaker with every week that passes."
   },
   "objectives": [
    {
     "t": "Rule out the three urgent, quickly treatable causes first",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Separate brain from nerve with three tests at the bedside",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Know why one test is urgent, and protect breathing and drinking until then",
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
   "intro": "<p><b>Moves his legs less and less since the third week; drinks slowly, chokes.</b> <b>Awake and interested.</b> Pregnancy and birth normal.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "SINCE when: birth, days, weeks?; before: did he kick in the womb?; birth: breathing, Apgar; drinks how long, chokes, sweats, voice weak; FEVER, sleepy; constipation, HONEY (botulism!); medicines of the mother; GRIP of the mother: can she let go of a hand quickly?; dead babies, floppy children, parents related; screening for thyroid",
       "a": "<b>Kicked well inside; from week three less; cry quieter; no honey; mother opens her fist at once; a brother of the father lost a child 'who fell asleep at five months'.</b>",
       "k": "key",
       "min": 1,
       "why": "At first strong, then weaker: something is dying off. A child 'who fell asleep': write that down.",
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
       "t": "Look, before touching: FROG legs?, chest sinks in while the belly rises?; LOOK: awake, follows?; pull up to sit: head hangs; over your hand: like a cloth; against GRAVITY: does he lift arm/leg when tickled?; REFLEXES; TONGUE at rest; face; lids, pupils; liver; heart; fontanelle; hips",
       "a": "<b>Frog position; follows and smiles; doesn't lift his legs at all, moves only the fingers and toes; no reflexes; tongue ripples at rest; bell-shaped chest, belly breathing.</b>",
       "k": "key",
       "min": 1,
       "why": "Awake + no lifting + no reflexes + tongue: the nerve cells in the spinal cord. Four findings, no machine.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Sugar, temperature, blood count, CRP, culture",
       "tier": 1,
       "tat": 30,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Blood infection and low sugar make every baby floppy. They come first, always.",
       "sec": "invest"
      },
      {
       "t": "Thyroid (TSH, T4)",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Sleepy, constipated, big tongue: easily healed. Never miss it.",
       "sec": "invest"
      },
      {
       "t": "CK",
       "tier": 1,
       "tat": 60,
       "a": "<b>210, slightly raised.</b>",
       "k": "key",
       "why": "In the thousands: muscle illness. Here nearly normal: nerve cell.",
       "sec": "invest"
      },
      {
       "t": "Gene test SMN1 (and number of SMN2 copies): send TODAY",
       "tier": 3,
       "tat": 10080,
       "a": "<b>SMN1 missing; two copies of SMN2.</b>",
       "k": "key",
       "why": "It finds 95 of 100. Nothing else is needed: no muscle sample.",
       "sec": "invest"
      },
      {
       "t": "Oxygen and CO2 at night, swallowing watched",
       "tier": 1,
       "tat": 720,
       "a": "<b>92% at times; CO2 slightly high; milk runs down the wrong way with thin feeds.</b>",
       "k": "key",
       "why": "The breathing is failing quietly. He can't complain.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Head or nerve?",
     "q": "Floppy. How do you find out within a minute where the fault is?",
     "sec": "glance",
     "teach": "FIRST: blood INFECTION, SUGAR, THYROID. THEN: LIFTS arm/leg against gravity + reflexes there + SLEEPY/strange face = BRAIN (Down, Prader-Willi: doesn't drink; lack of oxygen; metabolism: 12–24 h). DOESN'T lift + reflexes GONE + AWAKE = NERVE/MUSCLE. TONGUE ripples: SMA. MOTHER can't let go: myotonic dystrophy. HONEY, wide pupils: botulism.",
     "options": [
      {
       "t": "Tickle the sole, look at the reflexes and the tongue: he's awake, doesn't lift, no reflexes: nerve or muscle",
       "ok": true,
       "why": "A finger and a lamp are enough.",
       "ref": "Floppy infant chapter, glance (peripheral: no antigravity, absent reflexes, tongue fasciculation), subtitle"
      },
      {
       "t": "MRI of the head first",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "His head is the healthiest part of him."
      },
      {
       "t": "Wait until he's six months old, some are slow",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "At six months the cells are gone."
      },
      {
       "t": "Vitamin D",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "It doesn't do any harm, but it isn't this."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Why today?",
     "q": "The gene test costs money and has to go abroad. The houseman: 'It can wait until the next post on Friday week.' What do you say?",
     "sec": "pearls",
     "teach": "SMA 1 untreated: no sitting, most die/need ventilation before 2 YEARS. NERVE CELLS die for good: 90% in the first MONTHS. TREATMENT (gene ONCE: onasemnogene; NUSINERSEN in the back; RISDIPLAM syrup daily): the EARLIER, the more: before signs: many WALK. DAYS count. AT THE SAME TIME: letter to the referral committee, manufacturer's programmes.",
     "options": [
      {
       "t": "'No, today, with a phone call. Every week some of his nerve cells die that no treatment can bring back'",
       "ok": true,
       "why": "The courier left at four o'clock.",
       "ref": "Floppy infant chapter, pearls (late SMA test: lost treatment window), glance (test early for SMA)"
      },
      {
       "t": "'You're right, it's incurable anyway'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "That was true ten years ago."
      },
      {
       "t": "'First a muscle sample'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "An operation, and the answer doesn't get any better."
      },
      {
       "t": "'First physiotherapy for three months'",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Exercise doesn't stop nerve cells dying."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Until then",
     "multi": true,
     "q": "What does he need while everybody's waiting for the result? Select all that apply.",
     "sec": "manage",
     "teach": "BREATHING: watch at night, breathing MASK (BiPAP) early, suck out, cough help, lie flat/on the side rather than sitting (belly breathes!). DRINKING: 20–30 min max, thicker/tube through the nose BEFORE he chokes. PHYSIO, hips. VACCINES incl. flu. NO muscle relaxants/sedatives. FASTING short (4–6 h). LIVER + antibodies before gene therapy.",
     "options": [
      {
       "t": "Feed him by a tube through the nose as long as he chokes, small portions",
       "ok": true,
       "why": "A milk pneumonia would be the end.",
       "ref": "Floppy infant chapter, manage (feeding and respiratory support), complications (aspiration)"
      },
      {
       "t": "Watch oxygen and CO2 at night, and support his breathing with a small mask early",
       "ok": true,
       "why": "It isn't the end, it's a bridge.",
       "ref": "Floppy infant chapter, manage; SMA standards of care STANDARD (2018)"
      },
      {
       "t": "Suction, turning, breathing physiotherapy, all vaccines",
       "ok": true,
       "why": "His cough is as strong as a sigh.",
       "ref": "SMA standards of care STANDARD; Floppy infant chapter, complications"
      },
      {
       "t": "A sleeping syrup, so that he rests",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It would switch off his last breathing muscle."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The parents",
     "q": "The result is here. How do you talk with them?",
     "sec": "overview",
     "teach": "BOTH parents, quiet, 1 hour, no phone. NAME + 'you did nothing wrong'. BOTH carry it silently: 1 in 40–60 people. WITHOUT treatment; WITH treatment: honest: he'll live, perhaps sit; walking uncertain, as he already has signs. ACCESS: what's possible, how soon, who pays? NOT possible: palliative care is real care. SAME evening second visit. SIBLINGS.",
     "options": [
      {
       "t": "Together, slowly, with both possibilities: 'There's a treatment. It can keep him alive and perhaps let him sit. We're trying to get it. And whatever comes, he won't suffer'",
       "ok": true,
       "why": "The father asked: 'Does he feel that we're here?' Yes. All of it.",
       "ref": "Floppy infant chapter, glance (SMA is now treatable); breaking bad news STANDARD (SPIKES)"
      },
      {
       "t": "'Take him home and have another one'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "A sentence nobody ever forgets."
      },
      {
       "t": "'With the treatment he'll be completely healthy'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "A promise that can break them."
      },
      {
       "t": "Give them the paper, it's all on there",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Four letters and a number."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Next time",
     "q": "Two years on: he sits in a wheelchair and is the loudest at the table. The mother is expecting again. What do you offer?",
     "sec": "followup",
     "teach": "EACH further child 25%. OPTIONS: test in week 11–14 (placenta), or NONE, or test in the CORD blood on day 1: TREAT BEFORE signs: most develop almost normally. PARTNERS of siblings/uncles: carrier test. SCREENING of all newborns for SMA: one drop. HE: back (scoliosis), hips, lungs, weight, SCHOOL (clever!).",
     "options": [
      {
       "t": "'You may choose: a test during the pregnancy or right after the birth. If the child has it and is treated before the first signs, it'll probably walk'",
       "ok": true,
       "why": "This time you'll be faster than the illness.",
       "ref": "Floppy infant chapter, pearls (test early); recurrence and presymptomatic treatment STANDARD (NURTURE, SMA guideline)"
      },
      {
       "t": "'Lightning doesn't strike twice'",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "It's one in four, each time anew."
      },
      {
       "t": "'You must end the pregnancy'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That decision belongs only to her."
      },
      {
       "t": "'We'll wait until it gets floppy'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "The best window would be shut again."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Sees the tongue tremble.</b></li><li>Floppy baby: first infection, sugar and thyroid.</li><li>Sleepy but lifts his leg: brain. Wide awake, doesn't lift, no reflexes: nerve or muscle.</li><li>A rippling tongue: send the SMN1 gene test today. Every week costs nerve cells.</li><li>Protect breathing and drinking. The next child can be tested on the first day.</li></ul>"
  });

  add({
   "id": "three-pulls-no-more-26f",
   "chapter": "assisted-vaginal-birth",
   "chapterTitle": "Assisted vaginal birth (vacuum and forceps)",
   "title": "Three pulls, no more",
   "teaser": "She's been pushing for two hours. The baby's heartbeat drops with each contraction and takes its time to come back. On the trolley lies the vacuum cup. The theatre is forty minutes away. The young doctor has one hand on the cup and asks: 'May I?' Good question. It has seven parts.",
   "specialty": "Birth",
   "hue": 318,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Knows When to Stop",
   "diagnosis": "Prolonged second stage with a tired mother and a baby in distress: vacuum birth",
   "patient": "Woman, 26 years, 58 kg, first child, 39 weeks",
   "setting": "Labour room, Trashigang Hospital",
   "vitals": {
    "Temp": "37.4 °C",
    "Pulse": "104",
    "BP": "118/72",
    "SpO2": "98%",
    "RR": "20"
   },
   "start": 55,
   "target": 65,
   "decay": {
    "grace": 65,
    "every": 5,
    "drop": 3,
    "why": "Vacuum birth looks like strength, but it's geometry. If the head is deep enough and you know which way it's looking, three gentle pulls are enough. If not, no strength in the world helps. The masters aren't recognised by how hard they pull, but by how early they let go."
   },
   "objectives": [
    {
     "t": "Check seven conditions before the cup goes on",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Pull properly, and know the point at which to stop",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Examine mother and child afterwards for the hidden bleeds",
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
   "intro": "<p><b>Cervix fully open for two and a half hours, pushing for two; exhausted.</b> <b>Baby's heart 100 with contractions, slow to recover.</b> Waters clear until now, now green.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "FIRST child?, week (≥ 34, never < 32); how long fully open, how long pushing; WATERS, colour, fever; heartbeat curve; size of the child, sugar; bladder emptied when; pain relief; BLEEDING illness in the family/mother (haemophilia: no vacuum!); HIV, hepatitis; earlier caesarean; what does she want?",
       "a": "<b>39 weeks; no bleeding illness; no diabetes; last emptied six hours ago; 'I can't any more, please help me'.</b>",
       "k": "key",
       "min": 1,
       "why": "The bladder! Full, it blocks the way and tears.",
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
       "t": "BELLY: how many FIFTHS of the head can still be felt?; contractions; bladder; INSIDE: fully open?; LEADING BONE at which height (bone, not swelling!); which way does it look: small fontanelle WHERE?; bones overlapping; pelvis; waters; cord?",
       "a": "<b>Belly: nothing of the head left (0/5); fully open; bone 2 cm below the spines; small fontanelle front left; bones overlap a little; bladder full.</b>",
       "k": "key",
       "min": 1,
       "why": "0/5 and 2 cm below: deep. And you know the direction. That's what counts.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Baby's heart after every contraction",
       "tier": 1,
       "tat": 5,
       "a": "<b>90–100 for 60 seconds, then 130.</b>",
       "k": "key",
       "why": "It's getting tired. Not a catastrophe yet, but no time for forty minutes either.",
       "sec": "invest"
      },
      {
       "t": "Empty the bladder with a thin tube",
       "tier": 1,
       "tat": 3,
       "a": "<b>600 ml.</b>",
       "k": "key",
       "why": "The head slides down half a centimetre straight away.",
       "sec": "invest"
      },
      {
       "t": "Help fetched: second midwife, someone for the BABY, theatre warned",
       "tier": 1,
       "tat": 5,
       "a": "<b>All there; theatre ready in 40 minutes.</b>",
       "k": "key",
       "why": "Whoever tries it needs a plan for when it doesn't work.",
       "sec": "invest"
      },
      {
       "t": "Haemoglobin, blood group",
       "tier": 1,
       "tat": 20,
       "a": "<b>10.8; B positive; blood is available.</b>",
       "k": "key",
       "why": "After a long birth the womb likes to bleed.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "May I?",
     "q": "0/5, fully open, 2 cm below the spines, front left. Vacuum, forceps, caesarean, or wait?",
     "sec": "glance",
     "teach": "SEVEN: 1. HEAD ≤ 1/5 in the belly. 2. FULLY open. 3. WATERS broken. 4. BONE at/below the spines. 5. DIRECTION known. 6. BLADDER empty, pain relief. 7. YES from her + HELP + PLAN B. ONE missing: DON'T. NOT < 32 weeks (32–36 careful), not face/breech, not with bleeding illness. HEAD 2/5 + heart low: CAESAREAN.",
     "options": [
      {
       "t": "Vacuum now: all seven conditions are met; numb the pelvic floor, explain, start",
       "ok": true,
       "why": "Ten minutes instead of forty.",
       "ref": "Assisted birth chapter, glance (prerequisites), subtitle, bt note"
      },
      {
       "t": "Caesarean in 40 minutes",
       "ok": false,
       "harm": 60,
       "pit": "delay",
       "why": "With the head so deep it's harder and more dangerous for both."
      },
      {
       "t": "Let her push for another two hours",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "The baby is saying clearly that it can't."
      },
      {
       "t": "Press hard on the top of the belly",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It tears the womb and the liver, and doesn't help."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where and how?",
     "q": "Where does the cup go, and how do you pull?",
     "sec": "manage",
     "teach": "PLACE: middle of the cup 3 cm IN FRONT of the small fontanelle, on the midline: chin to chest. FEEL round it: no mother's skin caught. PRESSURE 0.2, then 0.8 kg/cm² (600 mmHg). PULL only WITH contraction + pushing, one finger on the cup, one on the head: first DOWN, then level, then up. Between: let go. NEVER twist, rock, lever. OXYTOCIN if contractions are weak.",
     "options": [
      {
       "t": "Just in front of the small fontanelle in the middle, pull only with the contraction, first downwards",
       "ok": true,
       "why": "She does the work, and you only steer.",
       "ref": "Assisted birth chapter, manage (correct application and traction), patho; placement STANDARD (WHO MCPC)"
      },
      {
       "t": "On the big fontanelle, that's easy to reach",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Then the head stretches and gets bigger."
      },
      {
       "t": "Pull without a break until it's there",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "Even between contractions? Vessels under the scalp tear."
      },
      {
       "t": "Turn it slowly with the cup",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "That grinds the scalp off. It turns by itself."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Pull three",
     "q": "Another delivery, a week later: after three proper pulls the head hasn't moved, the cup has come off twice. The colleague fetches the forceps. What do you say?",
     "sec": "pearls",
     "teach": "STOP: no progress with EVERY pull; not (nearly) born after 3 PULLS; cup OFF 2 ×; > 15–20 MINUTES. THEN: CAESAREAN (warned beforehand!). FORCEPS after vacuum: brain bleed × 2–3: only an expert, only if the head is already at the exit. SHOULDERS stuck afterwards: plan (McRoberts). STOPPING isn't defeat.",
     "options": [
      {
       "t": "'Stop. The head isn't coming. Caesarean now', and ring the theatre, which has been warned",
       "ok": true,
       "why": "The hardest sentence in the labour room, and the best.",
       "ref": "Assisted birth chapter, glance (abandon if no progress after 3 pulls), scenarios (cup detaches twice)"
      },
      {
       "t": "A fourth, harder pull",
       "ok": false,
       "harm": 95,
       "pit": "miss",
       "why": "That's where most of the bleeds in the baby's head come from."
      },
      {
       "t": "Forceps straight afterwards",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "One instrument after another multiplies the injuries."
      },
      {
       "t": "Vacuum again in half an hour",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Swollen, tired, and the direction's still the same."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Born!",
     "multi": true,
     "q": "Girl, 3,100 g, cries at once. What do you still do for the mother within the next hour? Select all that apply.",
     "sec": "followup",
     "teach": "OXYTOCIN 10 units, placenta, womb hard, BLOOD weighed. TEAR: finger in the ANUS while looking: muscle torn (1 in 25 vacuum, 1 in 10 forceps)? → theatre. ANTIBIOTIC ONCE within 6 h: CO-AMOXICLAV 1.2 g i.v.: halves infections. BLADDER: passes urine within 6 h? PAIN, clots, breastfeeding. TALK about it: 'What did you experience?'",
     "options": [
      {
       "t": "Look carefully for a tear, with a finger in the anus too",
       "ok": true,
       "why": "A torn ring muscle that nobody sees makes her incontinent for life.",
       "ref": "Assisted birth chapter, subtitle (examine for OASI), complications"
      },
      {
       "t": "A single dose of co-amoxiclav into the vein",
       "ok": true,
       "why": "It halves the infections after such births.",
       "ref": "Assisted birth chapter, glance (single-dose antibiotic, ANODE)"
      },
      {
       "t": "Check that she passes urine within six hours",
       "ok": true,
       "why": "A bladder overstretched overnight stays limp for a long time.",
       "ref": "Assisted birth chapter, subtitle (bladder care), complications (retention)"
      },
      {
       "t": "Antibiotics for ten days",
       "ok": false,
       "harm": 50,
       "pit": "drug",
       "why": "One dose is enough, more only breeds resistance."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The cap",
     "q": "Four hours later the midwife calls: 'Her head is so soft at the back, like dough, right down to the neck. She's pale and tired.' What do you do?",
     "sec": "complications",
     "teach": "SUBGALEAL bleed: SPONGY, crosses the seams, moves with position, EAR pushed out: 250 ml fit in there = ALL her blood (3.1 kg × 85 = 264 ml)! DIES in hours. NOW: vein, blood count, clotting, HEAD round every hour (+1 cm = 40 ml), SALINE 10 ml/kg = 31 ml, BLOOD O neg 10–20 ml/kg, VITAMIN K. DIFFERS: cephalhaematoma: ONE bone, tense, harmless; caput: at birth, gone in 2 days.",
     "options": [
      {
       "t": "Bleeding under the scalp: to the newborn ward at once, vein, 31 ml of saline, blood, head circumference every hour",
       "ok": true,
       "why": "The midwife's hand has saved a life.",
       "ref": "Assisted birth chapter, scenarios (boggy scalp swelling: subgaleal haemorrhage), glance (baby: subgaleal watch)"
      },
      {
       "t": "Normal swelling, gone the day after tomorrow",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Normal swelling doesn't wander to the neck and doesn't make pale."
      },
      {
       "t": "Prick it and suck it out",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "The pressure is all that's holding it back."
      },
      {
       "t": "A tight bandage and wait",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "It hides what you have to see."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Knows when to stop.</b></li><li>Seven conditions before the cup: head deep, fully open, waters gone, height, direction, bladder, consent with plan B.</li><li>Pull only with the contraction, near the small fontanelle, first downwards.</li><li>No progress after three pulls or the cup off twice: stop, caesarean.</li><li>Afterwards: look for a muscle tear, one dose of antibiotic, and feel the baby's scalp for hours.</li></ul>"
  });

  add({
   "id": "fourteen-tablets-in-a-tin-84f",
   "chapter": "polypharmacy-deprescribing",
   "chapterTitle": "Polypharmacy and deprescribing",
   "title": "Fourteen tablets in a tin",
   "teaser": "The daughter empties the biscuit tin on to the table: fourteen kinds, from three hospitals. She's been given a new one for dizziness. Before that one for swollen feet. Before that one for the pressure. If you lay them in the order in which they came, you can read them like a story. It begins with a single tablet.",
   "specialty": "Older people",
   "hue": 52,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Reads the Tin Backwards",
   "diagnosis": "Falls and confusion from too many medicines (a prescribing cascade)",
   "patient": "Woman, 84 years, 44 kg",
   "setting": "Medical outpatient, Regional referral hospital, Mongar",
   "vitals": {
    "Temp": "36.4 °C",
    "Pulse": "54",
    "BP": "132/70",
    "SpO2": "97%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Every tablet in this tin once had a good reason. Together they've become an illness. One made her feet swell, so she got a second; it made her dizzy, so she got a third; that one confused her. No one did anything wrong, and nobody looked at the whole. The best prescription today will have fewer lines than yesterday's."
   },
   "objectives": [
    {
     "t": "Make one true list out of three hospitals",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Recognise a chain in which each tablet treats the last",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Stop in the right order, slowly, one after the other",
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
   "intro": "<p><b>Three falls in two months, sleepy, forgets names, constipated.</b> <b>Fourteen medicines.</b> 'We take everything exactly as it's written.'</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "EVERYTHING on the table: tablets, drops, creams, herbs, from the shop; FOR WHAT, since WHEN, WHO?; really taken?; what bothers HER most, what's important to her?; falls: getting up, at night, turning; sleep, thirst, stool, urine; confused since when; eats; alone; ara; lying/standing",
       "a": "<b>'I'd like to walk to the temple by myself and recognise my great-granddaughter.' Falls when getting up at night. The confusion began after the dizziness tablets.</b>",
       "k": "key",
       "min": 1,
       "why": "Two goals. Each tablet must now show whether it helps towards them.",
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
       "t": "Pressure LYING, then after 1 + 3 minutes STANDING; pulse; thinking test; stand up from a chair, walk, turn; feet swollen; mouth dry; bladder, hard stool; weight; eyes; stiffness, trembling (medicines!)",
       "a": "<b>Lying 132/70, standing 92/54, dizzy; pulse 54; mouth dry; belly full of hard stool; steps small, arms swing little.</b>",
       "k": "key",
       "min": 1,
       "why": "40 points down when standing: at 3:00 on the way to the toilet that's the edge of the table.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Lay the tin in ORDER of date",
       "tier": 1,
       "tat": 20,
       "a": "<b>Amlodipine 10 → feet swell → furosemide → low potassium, dizzy → prochlorperazine → stiff, falls → amitriptyline 'for sleep' → confused, constipated → lactulose.</b>",
       "k": "key",
       "why": "That's called a cascade. It becomes visible as soon as somebody sorts by date.",
       "sec": "invest"
      },
      {
       "t": "Kidney with weight: creatinine 1.1",
       "tier": 1,
       "tat": 60,
       "a": "<b>(140 − 84) × 44 ÷ (72 × 1.1) × 0.85 = 26 ml/min.</b>",
       "k": "key",
       "why": "'1.1' looks good. At 84 years and 44 kg it means: a quarter of the power. Many doses are too high.",
       "sec": "invest"
      },
      {
       "t": "Sodium, potassium, HbA1c",
       "tier": 1,
       "tat": 1440,
       "a": "<b>129; 3.1; 5.9% on glibenclamide.</b>",
       "k": "key",
       "why": "5.9% with sugar tablets at 84: she's too LOW at night. That also makes her fall.",
       "sec": "invest"
      },
      {
       "t": "ECG",
       "tier": 1,
       "tat": 10,
       "a": "<b>Sinus rhythm 54, QT not prolonged.</b>",
       "k": "key",
       "why": "Amitriptyline and prochlorperazine can prolong it. The atenolol slows the pulse.",
       "sec": "invest"
      },
      {
       "t": "Blood count, B12, thyroid",
       "tier": 1,
       "tat": 1440,
       "a": "<b>Normal.</b>",
       "k": "key",
       "why": "Confusion has other causes, too. Look once.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Where does it begin?",
     "q": "The dizziness tablet, the water tablet, the sleeping tablet. Which one is at the beginning of the story?",
     "sec": "patho",
     "teach": "CASCADE: tablet A → side effect → taken for a new ILLNESS → tablet B. KNOWN chains: AMLODIPINE → swollen feet → furosemide → gout, falls. IBUPROFEN → pressure → more tablets. PROCHLORPERAZINE/metoclopramide → stiff → 'Parkinson'. Dementia tablet → urge → bladder tablet → confused. ENALAPRIL → cough syrup. RULE: every NEW complaint in the old: 'Which TABLET?'",
     "options": [
      {
       "t": "Amlodipine 10 mg: it made the feet swell, and each tablet after that treated the last",
       "ok": true,
       "why": "Pull out the first stone, and half the wall may go.",
       "ref": "Polypharmacy chapter, patho (prescribing cascades)"
      },
      {
       "t": "Lactulose",
       "ok": false,
       "harm": 50,
       "pit": "miss",
       "why": "It's the last link, and a harmless one."
      },
      {
       "t": "None, she just has many illnesses",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "At least three of them came out of the tin."
      },
      {
       "t": "The dementia",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It began two weeks after the dizziness tablet."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What goes first?",
     "q": "Fourteen tablets. Which ones do you change TODAY?",
     "sec": "manage",
     "teach": "FIRST what's DANGEROUS now: GLIBENCLAMIDE (sugar low; kidney): STOP. PROCHLORPERAZINE: STOP. IBUPROFEN: STOP. AMITRIPTYLINE 25: → 10 for 2 weeks → stop. AMLODIPINE 10 → 5, FUROSEMIDE out (sodium, potassium). SLOWLY (never abruptly): BETA-blocker, BENZODIAZEPINE (−10–25% every 2 weeks), stomach tablet, cortisone, antidepressant. ONE group per visit, look after 1–2 weeks.",
     "options": [
      {
       "t": "Stop glibenclamide, prochlorperazine, ibuprofen and furosemide, begin to reduce amitriptyline; the rest on the next visits",
       "ok": true,
       "why": "First what throws her over tonight.",
       "ref": "Polypharmacy chapter, glance (prioritise harm first; one at a time), ddx (sulfonylureas, anticholinergics, NSAIDs)"
      },
      {
       "t": "Stop all fourteen today",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "The heart races without atenolol, and you'll never know what helped."
      },
      {
       "t": "Stop nothing, they're from specialists",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "The specialists saw their organ. You see the woman."
      },
      {
       "t": "Add a tablet for memory",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "Number fifteen, to treat number eleven?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "What's missing?",
     "q": "She's broken her wrist twice. While you're crossing things out: is there something she OUGHT to have?",
     "sec": "drugs",
     "teach": "START as well as STOP: FRACTURE from a small fall: BONE protection: kidney 26: ALENDRONATE no (< 35): DENOSUMAB 60 mg half-yearly (calcium first!; never stop without a replacement) + vitamin D 800–1,000 units. PAIN: PARACETAMOL 500 mg × 3–4 (44 kg: max 2–3 g). VACCINES. EYES, hearing. ATRIAL fibrillation: blood thinner. STATIN with 84: ask about goals.",
     "options": [
      {
       "t": "Bone protection that suits her kidney, vitamin D, paracetamol instead of ibuprofen, vaccines",
       "ok": true,
       "why": "Deprescribing doesn't mean withholding.",
       "ref": "Polypharmacy chapter, drugs (START: bone protection after fragility fracture), glance; renal limits STANDARD"
      },
      {
       "t": "Alendronate 70 mg weekly without looking at the kidney",
       "ok": false,
       "harm": 65,
       "pit": "drug",
       "why": "At 26 ml/min it isn't suitable."
      },
      {
       "t": "Nothing, the shorter the better",
       "ok": false,
       "harm": 65,
       "pit": "miss",
       "why": "Two breaks are calling for one tablet more."
      },
      {
       "t": "Calcium 2 g a day",
       "ok": false,
       "harm": 60,
       "pit": "drug",
       "why": "Even more constipation, and hard on heart and kidney."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The daughter",
     "q": "'The professor in India prescribed that. You can't simply stop it!' What do you say?",
     "sec": "scenarios",
     "teach": "LISTEN: fear = love. EXPLAIN: 'The tablet was right THEN. Today your mother is lighter, older, her kidney weaker.' SHOW: pressure lying/standing. TRIAL: 'We'll leave it out for 4 weeks and MEASURE. It can come back any time.' RING/write to the professor. ONE list, ONE person who's in charge. NOT: 'It isn't worth it any more.'",
     "options": [
      {
       "t": "'It was right then. Now your mother weighs 44 kilos. Let's leave it out for four weeks and measure. If she needs it, she'll get it back. I'll write to the professor today'",
       "ok": true,
       "why": "A trial with a way back takes away the fear.",
       "ref": "Polypharmacy chapter, scenarios (specialist-started drug: communicate; patient fears), manage (agree changes)"
      },
      {
       "t": "'I'm the doctor here'",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "Then she secretly gives the tablets at home."
      },
      {
       "t": "'All right, then everything stays'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "And tonight she gets up at three."
      },
      {
       "t": "'At 84 it doesn't matter any more'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It matters to her: temple and great-granddaughter."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Six weeks later",
     "multi": true,
     "q": "Six medicines left. Standing pressure 122/68, sodium 138, she recognises everyone. How do you keep it that way? Select all that apply.",
     "sec": "followup",
     "teach": "LIST: ONE page: name, WHAT FOR, morning/evening, since when, WHO; in the booklet, at every visit. BOX for the week. TIN emptied: old ones back to the pharmacy. CHECK 2–6 weeks after EACH change: pressure standing, sugar, sleep, pain. YEARLY from 5 tablets. NEW tablet: 'Which one goes?' + END date. EACH new complaint: tablet?",
     "options": [
      {
       "t": "A single page with name, reason and time, which goes to every doctor",
       "ok": true,
       "why": "Three hospitals, one paper.",
       "ref": "Polypharmacy chapter, bt note (single up-to-date medicine list), manage (document)"
      },
      {
       "t": "Take the old tablets back to the pharmacy and use a weekly box",
       "ok": true,
       "why": "What's still in the tin gets taken one day.",
       "ref": "Polypharmacy chapter, populations (blister packs, simplified regimens)"
      },
      {
       "t": "With every new complaint ask first: 'Could it be a tablet?'",
       "ok": true,
       "why": "The sentence that would have prevented this whole story.",
       "ref": "Polypharmacy chapter, patho (prescribing cascades), followup"
      },
      {
       "t": "A sleeping tablet, because she wakes up without amitriptyline",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "That would be the first stone of the next wall."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Reads the tin backwards.</b></li><li>Lay all the medicines on the table, sorted by date: chains become visible.</li><li>Every new complaint in an older person: could it be a tablet?</li><li>First stop what's dangerous tonight. Then one after another, slowly, and measure.</li><li>Work out the kidney with age and weight. And add what's missing.</li></ul>"
  });

  add({
   "id": "the-powder-that-heals-everything-53f",
   "chapter": "long-term-steroid-therapy",
   "chapterTitle": "Long-term steroid (glucocorticoid) therapy — safe use",
   "title": "The powder that heals everything",
   "teaser": "Sixty paper sachets a month, from a man at the market, against knee pain. It works wonderfully: on the third day she danced. That was two years ago. Now her face is round as the full moon, her arms are thin, and she bruises if someone shakes her hand. 'It's purely herbal,' she says. 'I don't take any medicines.'",
   "specialty": "Hormones",
   "hue": 112,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Asks About the Sachet",
   "diagnosis": "Cortisone hidden in a 'herbal' powder, with sleeping adrenal glands",
   "patient": "Woman, 53 years, 71 kg, 152 cm",
   "setting": "Medical outpatient, Samtse General Hospital",
   "vitals": {
    "Temp": "36.5 °C",
    "Pulse": "82",
    "BP": "162/98",
    "SpO2": "98%",
    "RR": "14"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "No herb makes a knee dance in three days. If a powder can do everything, there's usually something inside that's not on the label: cortisone. It really does take away pain, and quietly takes payment: bones, muscles, skin, sugar. And the worst thing would be to forbid it to her today. Her own cortisone factory has been asleep for two years."
   },
   "objectives": [
    {
     "t": "Recognise hidden cortisone by the body, not the prescription",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "Understand why it mustn't be stopped abruptly",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Repair the damage and protect the village",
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
   "intro": "<p><b>Newly found high pressure and sugar, weak thighs, back pain since last week.</b> <b>Weight up by 14 kg in two years.</b> 'No medicines.'</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "'What do you take for pain, joints, skin, strength: powder, tea, balm, injection, from the market, by post?' Bring the SACHET; how much, how long, what if you FORGET it (weak, vomiting, pain all over?); back pain: sudden?; thirst; infections, TB contact; mood, sleep; period; seeing; stomach; creams; who else takes it?",
       "a": "<b>Two sachets a day; once without for three days: 'I was so weak, vomited, thought I was dying, then took it again'; back pain suddenly on lifting; husband and three neighbours take it too.</b>",
       "k": "key",
       "min": 1,
       "why": "Vomiting and weak after three days without: the proof of the sleeping gland, delivered by herself.",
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
       "t": "Face, neck fat, belly; arms/legs THIN; skin: thin, bruises, broad VIOLET stripes; stands up from squatting without hands?; spine: tap; pressure; feet; mouth: thrush; eyes: lens; lungs; hair; mood",
       "a": "<b>Moon face, neck pad, violet stripes over 1 cm; can't get up from squatting; first lumbar vertebra very sore when tapped; white patches in the mouth.</b>",
       "k": "key",
       "min": 1,
       "why": "Bruises, violet stripes, weak thighs: these three distinguish cortisone from ordinary overweight.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Cortisol at 8 in the morning, before the sachet",
       "tier": 1,
       "tat": 1440,
       "a": "<b>1.2 µg/dL (normal 7–25).</b>",
       "k": "key",
       "why": "Looks like too much cortisone, and has almost none of her own: it's coming from OUTSIDE.",
       "sec": "invest"
      },
      {
       "t": "Sachet to the drug laboratory",
       "tier": 2,
       "tat": 10080,
       "a": "<b>Dexamethasone about 0.75 mg and diclofenac per sachet.</b>",
       "k": "key",
       "why": "Two a day = 1.5 mg dexamethasone = 10 mg prednisolone. Plus diclofenac: stomach and kidney.",
       "sec": "invest"
      },
      {
       "t": "Sugar, HbA1c, potassium, kidney",
       "tier": 1,
       "tat": 60,
       "a": "<b>238; 8.4%; 3.6; 1.2.</b>",
       "k": "key",
       "why": "Cortisone sugar rises above all in the AFTERNOON.",
       "sec": "invest"
      },
      {
       "t": "X-ray of the spine",
       "tier": 1,
       "tat": 30,
       "a": "<b>First lumbar vertebra collapsed by a third.</b>",
       "k": "key",
       "why": "A broken bone from lifting a pot. The bill for two years.",
       "sec": "invest"
      },
      {
       "t": "TB (X-ray, sputum if coughing), hepatitis B, stool for worms",
       "tier": 1,
       "tat": 4320,
       "a": "<b>Clear; negative; Strongyloides larvae.</b>",
       "k": "key",
       "why": "Under cortisone the worm can kill. Ivermectin!",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'No medicines'",
     "q": "Round face, violet stripes, cortisol almost zero, no prescription. What do you think of?",
     "sec": "ddx",
     "teach": "LOOKS like too MUCH + own cortisol LOW = from OUTSIDE: powder, 'herbs', injections, strong skin/lightening CREAMS, joint injections, asthma sprays (+ HIV tablet ritonavir). OWN cortisol HIGH: tumour (pituitary, adrenal): dexamethasone test. ALWAYS ask 5 ×: swallow, rub, inject, spray, drink. MARKET powders: also diclofenac, sildenafil, glibenclamide.",
     "options": [
      {
       "t": "Cortisone from outside, probably in the 'herbal' powder: have the sachet brought and tested",
       "ok": true,
       "why": "Whoever only asks about 'medicines' gets an honest no.",
       "ref": "Long-term steroid chapter, bt note (unregistered preparations), presentation"
      },
      {
       "t": "Simply overweight",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "Overweight doesn't break vertebrae and doesn't make violet stripes."
      },
      {
       "t": "A tumour of the adrenal gland: CT",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Then her own cortisol would be high."
      },
      {
       "t": "Menopause",
       "ok": false,
       "harm": 75,
       "pit": "miss",
       "why": "It doesn't make thighs weak and cortisol zero."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Throw it away?",
     "q": "The daughter wants to throw all the sachets into the river tonight. What do you say?",
     "sec": "glance",
     "teach": "≥ 3–4 WEEKS more than ~5 mg prednisolone: own gland SLEEPS: STOPPING abruptly = pressure falls, vomiting, sugar low, DEATH. SO: throw the POWDER away, but REPLACE: 1.5 mg dexamethasone = 10 mg PREDNISOLONE in the morning. DOWN: 10 → 7.5 → 5 in 2–4 week steps, then HYDROCORTISONE 15–20 mg; cortisol at 8:00 > 10 µg/dL: stop. 6–12 MONTHS.",
     "options": [
      {
       "t": "'Yes, the powder goes. But in its place she gets prednisolone 10 mg every morning, starting tomorrow, and we'll reduce it over months'",
       "ok": true,
       "why": "The poison out, the crutch in.",
       "ref": "Long-term steroid chapter, glance (never stop suddenly), overview (equivalents), manage (taper); cortisol cut-off STANDARD (ESE/ES 2024)"
      },
      {
       "t": "'Yes, all into the river, fresh start'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "In three days she'd be lying in shock."
      },
      {
       "t": "'Go on taking it, it helps after all'",
       "ok": false,
       "harm": 90,
       "pit": "drug",
       "why": "The next vertebra is waiting."
      },
      {
       "t": "'Prednisolone 100 mg, and tomorrow nothing'",
       "ok": false,
       "harm": 95,
       "pit": "drug",
       "why": "Ten times too much, then nothing: both wrong."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Damage report",
     "multi": true,
     "q": "What do you treat at the same time? Select all that apply.",
     "sec": "manage",
     "teach": "WORM: IVERMECTIN 0.2 mg/kg = 71 × 0.2 = 14 → 15 mg, 2 days. BONE: break = ALENDRONATE 70 mg/week (kidney > 35, upright) + calcium/vitamin D. SUGAR: metformin 500 mg × 2; will fall as cortisone falls: check! PRESSURE. THRUSH: nystatin. PNEUMOCYSTIS only ≥ 20 mg. MUSCLE: stand up + sit down, protein. KNEE: exercise, paracetamol. EYES. VACCINES (no live ones ≥ 20 mg).",
     "options": [
      {
       "t": "Ivermectin 15 mg on two days against the worm larvae",
       "ok": true,
       "why": "Before it finds out how weak the defence is.",
       "ref": "Long-term steroid chapter, bt note (Strongyloides: empirical ivermectin), scenarios"
      },
      {
       "t": "Alendronate with calcium and vitamin D, because one vertebra has already broken",
       "ok": true,
       "why": "The first break calls the second, if nobody does anything.",
       "ref": "Long-term steroid chapter, manage (bone protection), drugs"
      },
      {
       "t": "Metformin, and check the sugar often: it'll fall as the cortisone falls",
       "ok": true,
       "why": "Otherwise the tablets are too strong one day.",
       "ref": "Long-term steroid chapter, ddx (steroid-induced diabetes), invest"
      },
      {
       "t": "Diclofenac tablets instead of the powder",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Half of the old poison under its proper name."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Fever at night",
     "q": "In the sixth week, now on 5 mg: 38.9 °C, vomits, can't keep the tablet down, 84/50. The village health worker rings. What do you say?",
     "sec": "scenarios",
     "teach": "ADRENAL CRISIS: gland still asleep. HYDROCORTISONE 100 mg into MUSCLE/vein AT ONCE, there; SALINE 1 litre fast; SUGAR; then 200 mg/24 h (50 × 4). THEN bring in, antibiotic. SICK-DAY rule: fever > 38: DOUBLE for 2–3 days; vomits twice: INJECTION. OPERATION/tooth: extra. CARD in the purse: 'Cortisone: never stop, emergency injection.'",
     "options": [
      {
       "t": "'Hydrocortisone 100 mg into the thigh now, then a litre of saline, then bring her here'",
       "ok": true,
       "why": "The injection costs less than the petrol, and saves a life.",
       "ref": "Long-term steroid chapter, scenarios (vomiting with fever: IM/IV hydrocortisone), manage (sick-day rules)"
      },
      {
       "t": "'Bring her here, we'll see'",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "Two hours by road at 84/50."
      },
      {
       "t": "'Paracetamol, and the tablet again tomorrow'",
       "ok": false,
       "harm": 100,
       "pit": "delay",
       "why": "By tomorrow it's too late."
      },
      {
       "t": "'Leave out the cortisone because of the infection'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "It's exactly what she's lacking."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The man at the market",
     "q": "Husband and three neighbours take the same powder. What do you do?",
     "sec": "followup",
     "teach": "TAKERS: visit all, DON'T tell them just to stop! 8:00 cortisol, pressure, sugar, prednisolone instead. REPORT: Bhutan Food and Drug Authority + DHO, with SACHET. RADIO/lama: 'Whoever takes it: come to us, DON'T stop alone.' TRADITIONAL physicians as partners: real remedies are tested. SELLER: authority, not you. LIST of warning signs: works against EVERYTHING, in 3 days.",
     "options": [
      {
       "t": "Look for all the takers today, change them over to prednisolone in a controlled way, and report the powder with the sachet to the drug authority",
       "ok": true,
       "why": "A ban without help would send four people into shock.",
       "ref": "Long-term steroid chapter, bt note, glance; reporting STANDARD (BFDA)"
      },
      {
       "t": "Announce on the radio: 'Stop at once!'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Well meant. It would be a mass emergency."
      },
      {
       "t": "Go to the market and shout at the man",
       "ok": false,
       "harm": 60,
       "pit": "miss",
       "why": "Tomorrow he'd be selling two villages further on."
      },
      {
       "t": "Nothing, it's her private business",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "Four neighbours, one river, next year forty."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Asks about the sachet.</b></li><li>Round face, bruises, violet stripes, weak thighs and a low morning cortisol: cortisone from outside.</li><li>'Purely herbal' and effective within three days: have it tested.</li><li>Never stop abruptly: replace it with prednisolone and reduce over months.</li><li>Fever or vomiting: more cortisone, not less. And find everybody else who takes it.</li></ul>"
  });

  add({
   "id": "the-lump-above-the-collarbone-10f",
   "chapter": "lymphadenopathy-child",
   "chapterTitle": "Lymphadenopathy in children: approach",
   "title": "The lump above the collarbone",
   "teaser": "All children have little lumps in their necks, says the leaflet, and it's right. Four doctors have quoted it. Four antibiotics. Nobody undid the top button of her school shirt. The fifth one does. The lump isn't at the neck. It's lying one floor lower, just above the collarbone.",
   "specialty": "Children and blood",
   "hue": 288,
   "level": 3,
   "diff": 5,
   "band": 6,
   "badge": "Undoes the Top Button",
   "diagnosis": "Hodgkin lymphoma with a large lump in the chest",
   "patient": "Girl, 10 years, 27 kg",
   "setting": "Children's clinic, JDWNRH",
   "vitals": {
    "Temp": "37.6 °C",
    "Pulse": "104",
    "BP": "100/62",
    "SpO2": "97%",
    "RR": "24"
   },
   "start": 55,
   "target": 69,
   "decay": {
    "grace": 69,
    "every": 5,
    "drop": 3,
    "why": "Lymph nodes are police stations. At the throat and groin there's always something going on, and small lumps there are part of childhood. But the station above the collarbone belongs to the chest and belly. If that one swells, it's rarely a cold. It's never a reason for another antibiotic, but always one for a picture and a sample."
   },
   "objectives": [
    {
     "t": "Know which lump may wait and which mustn't",
     "stages": [
      3,
      4
     ]
    },
    {
     "t": "See the chest before anyone puts her to sleep",
     "stages": [
      5,
      6
     ]
    },
    {
     "t": "Get the right sample, and never give cortisone before it",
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
   "intro": "<p><b>Lump on the left for ten weeks, slowly bigger, doesn't hurt.</b> <b>Itches all over, coughs when lying down, 3 kg lost.</b> Four courses of antibiotics without effect.</p>",
   "stages": [
    {
     "type": "history",
     "q": "Ask.",
     "hint": "Each step takes about 1 minute.",
     "items": [
      {
       "t": "WHERE exactly, how long, how fast; painful, red; FEVER, night SWEAT (change the shirt?), WEIGHT, ITCHING; COUGH, short of breath LYING, face swollen in the morning; TB contact, cat, tick; tooth, ear, scalp; medicines (phenytoin); HIV; travel; blue spots, bone pain; vaccines; cortisone already?",
       "a": "<b>Sweats through her pyjamas; sleeps on two pillows for two weeks; itching without a rash; no TB contact; no cat; no cortisone.</b>",
       "k": "key",
       "min": 1,
       "why": "Two pillows at ten years old: there's something lying on the windpipe.",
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
       "t": "ALL stations: neck, ABOVE the COLLARBONE, armpit, groin, elbow; size in cm, hard, rubbery, stuck, warm; liver, spleen; skin, scratch marks; pale; FACE/neck veins full?; breath sounds, NOISE; lie down only briefly; throat, teeth, scalp",
       "a": "<b>Left above the collarbone 3.5 cm, rubbery, stuck together, painless; neck veins full when lying; scratch marks; spleen not felt.</b>",
       "k": "key",
       "min": 1,
       "why": "Above the collarbone + bigger than 2 cm + ten weeks + stuck: four flags on one lump.",
       "sec": "presentation"
      }
     ]
    },
    {
     "type": "tests",
     "q": "Tests.",
     "items": [
      {
       "t": "Chest X-ray, standing",
       "tier": 1,
       "tat": 20,
       "a": "<b>The middle is more than a third as wide as the chest; windpipe pushed.</b>",
       "k": "key",
       "why": "The most important picture, before the sample, before any sleep. It costs five minutes.",
       "sec": "invest"
      },
      {
       "t": "Blood count, film, ESR, LDH, uric acid",
       "tier": 1,
       "tat": 60,
       "a": "<b>Hb 9.8; white cells 13,200, no blasts; ESR 88; uric acid normal.</b>",
       "k": "key",
       "why": "No blasts: rather not leukaemia. Always look BEFORE cortisone.",
       "sec": "invest"
      },
      {
       "t": "TB: GeneXpert from the lump, skin test/IGRA",
       "tier": 2,
       "tat": 1440,
       "a": "<b>Negative.</b>",
       "k": "key",
       "why": "TB is our most common long-lasting lump. It must be asked, and may answer no.",
       "sec": "invest"
      },
      {
       "t": "Whole node taken out, under LOCAL anaesthetic, half sitting",
       "tier": 2,
       "tat": 7200,
       "a": "<b>Large cells with two nuclei like owl's eyes: Hodgkin lymphoma.</b>",
       "k": "key",
       "why": "A whole node, not a thin needle: the pathologist needs the structure.",
       "sec": "invest"
      },
      {
       "t": "PET-CT or CT neck to pelvis",
       "tier": 3,
       "tat": 10080,
       "a": "<b>Neck and chest, nothing below the diaphragm.</b>",
       "k": "key",
       "why": "Stage 2 with a large lump and general signs.",
       "sec": "invest"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "One of many?",
     "q": "All children have lumps. Why not this one?",
     "sec": "glance",
     "teach": "WAIT 2–4 weeks: neck/groin, < 2 cm, soft, movable, after a cold, child well. NOW: ABOVE the COLLARBONE (up to 3 in 4 malignant); > 2 cm + GROWING; hard, stuck; > 4 WEEKS; everywhere; fever/sweat/weight; X-ray wide; blood count odd. ACUTE, red, tender: bacteria: CO-AMOXICLAV once, look in 48 h. VIOLET, painless, toddler: other mycobacteria. TB!",
     "options": [
      {
       "t": "Above the collarbone, 3.5 cm, ten weeks, stuck, weight lost: X-ray and blood count today, sample this week",
       "ok": true,
       "why": "Four flags. One alone would have been enough.",
       "ref": "Lymphadenopathy chapter, glance (red flags), subtitle (supraclavicular malignancy up to 75%)"
      },
      {
       "t": "A fifth antibiotic",
       "ok": false,
       "harm": 90,
       "pit": "delay",
       "why": "Four have already answered."
      },
      {
       "t": "Look again in three months",
       "ok": false,
       "harm": 95,
       "pit": "delay",
       "why": "It has grown every single week."
      },
      {
       "t": "TB tablets on suspicion",
       "ok": false,
       "harm": 80,
       "pit": "drug",
       "why": "Without a sample that hides everything for months."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Cortisone?",
     "q": "She coughs and breathes noisily when lying down. The night doctor: 'Dexamethasone, that takes the swelling down quickly.' What do you say?",
     "sec": "pearls",
     "teach": "CORTISONE BEFORE the sample: tumour melts, the sample's worthless, LEUKAEMIA half treated: worse chance of healing. ONLY when suffocating threatens and no sample is possible: with the CANCER centre on the phone, sample within 24–48 h. FIRST: SITTING up, oxygen, vein in the LEG, sample under LOCAL numbness. MORNING first slot.",
     "options": [
      {
       "t": "'Not before the sample, unless she's suffocating. Sit her up, oxygen, sample tomorrow at eight, and I'll ring the cancer specialist now'",
       "ok": true,
       "why": "One night of patience for the right diagnosis.",
       "ref": "Lymphadenopathy chapter, pearls (steroids before diagnosis: masks lymphoma), glance (avoid steroids)"
      },
      {
       "t": "'Yes, 10 mg at once'",
       "ok": false,
       "harm": 85,
       "pit": "drug",
       "why": "Tomorrow the pathologist would only see ruins."
      },
      {
       "t": "'Salbutamol, it sounds like asthma'",
       "ok": false,
       "harm": 80,
       "pit": "miss",
       "why": "The windpipe's being pushed from outside."
      },
      {
       "t": "'Lay her flat for a CT'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "Flat, the lump falls on to her windpipe."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "The anaesthetist",
     "q": "The surgeon wants to take the node out under a general anaesthetic, 'she's only ten'. What must the anaesthetist know?",
     "sec": "scenarios",
     "teach": "LARGE lump in the CHEST + anaesthetic = muscles slack → windpipe/heart CRUSHED: not even a tube helps: DEATH on the table. DANGER: noise, can't lie flat, neck veins full, windpipe < 50%, > 1/3 of chest. SO: LOCAL, half SITTING, breathing BY HERSELF, small KETAMINE dose at most, NO muscle relaxant. Smallest, most superficial node. PLAN: turn on her belly.",
     "options": [
      {
       "t": "'There's a big lump in her chest: no general anaesthetic, no relaxant. Local, half sitting, awake, with someone holding her hand'",
       "ok": true,
       "why": "The most dangerous thing about this lump was never the cancer.",
       "ref": "Lymphadenopathy chapter, scenarios (mediastinal mass on CXR: airway risk); anaesthesia STANDARD"
      },
      {
       "t": "'Nothing, only that she's got a cough'",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "It'd be the last sentence before the disaster."
      },
      {
       "t": "'Relax the muscles deeply, so that she lies quite still'",
       "ok": false,
       "harm": 100,
       "pit": "drug",
       "why": "Then she really would lie quite still."
      },
      {
       "t": "'Then no sample, just chemo'",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "Which chemo, against what?"
      }
     ]
    },
    {
     "type": "choose",
     "tag": "'Will I die?'",
     "q": "The result is here. Her mother wants you not to tell her anything. She asks you straight out: 'Will I die?' What do you do?",
     "sec": "overview",
     "teach": "FIRST with parents: 'What are you afraid of if she knows?' CHILDREN notice everything; not knowing = alone with it. TOGETHER, simple: 'The illness is called Hodgkin. It's a cancer. In more than 9 OUT OF 10 children it goes away with medicine.' HAIR, vomiting, school, 'not your fault, not contagious'. SHE may ask + decide small things. PLAY therapist.",
     "options": [
      {
       "t": "First listen to the mother, then tell the girl together: 'It's called Hodgkin. Strong medicines make more than nine out of ten children healthy again'",
       "ok": true,
       "why": "'And my hair?' That was her second question. Hair grows back.",
       "ref": "Honest talk with children STANDARD; Hodgkin outcome STANDARD (>90% in children); Lymphadenopathy chapter, overview"
      },
      {
       "t": "'No, no, it's only a cold'",
       "ok": false,
       "harm": 90,
       "pit": "miss",
       "why": "The hair will tell her otherwise."
      },
      {
       "t": "Tell her alone while the mother's in the toilet",
       "ok": false,
       "harm": 85,
       "pit": "miss",
       "why": "It breaks the family's trust in you."
      },
      {
       "t": "'Ask your mother'",
       "ok": false,
       "harm": 70,
       "pit": "miss",
       "why": "She's asked you. Because you know."
      }
     ]
    },
    {
     "type": "choose",
     "tag": "Four other lumps",
     "multi": true,
     "q": "Which of these children may you treat and watch without a sample? Select all that apply.",
     "sec": "ddx",
     "teach": "ACUTE one-sided, red, 3 cm, fever: CO-AMOXICLAV 7–10 days, 48 h check, soft: ultrasound, pus out. BOTH sides, tired, white throat, SPLEEN: GLANDULAR fever: no sport 3–4 weeks, NO amoxicillin (rash). ARMPIT + kitten scratch: CAT: goes in 2–4 months. FEVER ≥ 5 DAYS + red eyes + lips: KAWASAKI: heart! PALE + bone pain + spots: LEUKAEMIA: film TODAY.",
     "options": [
      {
       "t": "Boy, 4, since yesterday red, tender, 3 cm under the jaw, 38.6 °C: co-amoxiclav, look in 48 hours",
       "ok": true,
       "why": "Quick, red and painful is bacteria's handwriting.",
       "ref": "Lymphadenopathy chapter, glance (bacterial adenitis: co-amoxiclav)"
      },
      {
       "t": "Girl, 15, both sides of the neck, white throat, tired for two weeks, spleen felt: glandular fever, no contact sport",
       "ok": true,
       "why": "The virus heals itself. The spleen mustn't be hit.",
       "ref": "Lymphadenopathy chapter, ddx (EBV); spleen advice STANDARD"
      },
      {
       "t": "Boy, 6, pea-sized movable lumps on both sides of the neck for a year, well",
       "ok": true,
       "why": "They're part of childhood, like scraped knees.",
       "ref": "Lymphadenopathy chapter, overview (small nodes normal), glance"
      },
      {
       "t": "Girl, 5, lumps everywhere, pale, leg pain at night, blue spots: look in four weeks",
       "ok": false,
       "harm": 100,
       "pit": "miss",
       "why": "That's how leukaemia speaks. Blood count and film today."
      }
     ]
    }
   ],
   "debrief": "<ul><li><b>Undoes the top button.</b></li><li>A lump above the collarbone is never a cold: X-ray, blood count and sample.</li><li>Over 2 cm and growing, hard, stuck, over four weeks, fever or weight loss: look for the cause.</li><li>Chest X-ray before every anaesthetic. A large lump in the chest: local, sitting, awake.</li><li>No cortisone before the sample. And tell the child the truth: more than nine out of ten are healed.</li></ul>"
  });
})();
