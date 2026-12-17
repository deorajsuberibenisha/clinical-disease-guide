/* Clinical Quest cases, set 207 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   acute angle-closure glaucoma, slap eardrum perforation, fish bone in throat, strep tonsillitis in a child, Ménière disease.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Acute angle-closure glaucoma ===================== */
  add({
    id: "angle-closure-halos-vomiting", chapter: "glaucoma", chapterTitle: "Glaucoma — Open-Angle and Acute Angle-Closure",
    title: "Halos and vomiting at dawn", teaser: "A 62-year-old woman wakes with a painful red right eye, coloured halos and vomiting. The pupil is mid-dilated and the eye feels stony hard. It is not a migraine.", specialty: "Ophthalmology", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Stony-Hard Eye", diagnosis: "Acute angle-closure glaucoma",
    patient: "Woman, 62", setting: "District hospital emergency, Wangdue",
    vitals: { HR: "96", BP: "156/92", T: "36.7 °C", RR: "18" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise acute angle closure", stages: [3] },
      { t: "Lower the pressure now", stages: [4] },
      { t: "Avoid triggers; treat open-angle", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dilate", t: "Dilating the pupil in angle closure." },
      { id: "dose-error", t: "Acetazolamide dose errors." }
    ],
    intro: "<p>A 62-year-old woman woke with a <b>painful red right eye, blurred vision, coloured halos, headache and vomiting</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Halos, vomiting, blurred vision", a: "<b>Coloured halos around lights; vomited twice.</b>", k: "key", why: "Halos with pain and vomiting are classic acute angle closure.", sec: "presentation" },
        { t: "Recent drops or drugs", a: "Took a cold tablet last night.", k: "ok", why: "Attacks may follow pupil dilation from anticholinergic drugs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pupil and cornea", a: "<b>Hazy cornea; fixed mid-dilated pupil.</b>", k: "key", why: "Hazy cornea and mid-dilated fixed pupil mark angle closure.", sec: "presentation" },
        { t: "Feel the eye", a: "<b>Stony hard compared with the other eye.</b>", k: "key", why: "The STG describes a stony-hard eye in acute glaucoma.", sec: "overview" },
        { t: "Visual acuity", a: "Counting fingers right.", k: "ok", why: "Acuity is reduced in an attack.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Tonometry if available", tier: 2, tat: 15, a: "<b>IOP very high on the right.</b>", k: "key", why: "Raised IOP confirms the attack.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Acute angle closure: severe pain, red eye, blurred vision, coloured halos, headache, nausea/vomiting; hazy cornea, fixed mid-dilated pupil; eye hard to touch. Always examine the eyes with headache + vomiting.",
        options: [
          { t: "Acute angle-closure glaucoma", ok: true, why: "Pain, halos, vomiting, hazy cornea, mid-dilated pupil, hard eye.", ref: "Glaucoma chapter [3][4]" },
          { t: "Migraine", ok: false, harm: 30, why: "Migraine has a normal eye examination." },
          { t: "Conjunctivitis", ok: false, harm: 25, why: "Conjunctivitis has discharge with normal vision and pupil." },
          { t: "Anterior uveitis", ok: false, harm: 15, why: "Uveitis gives a small pupil and photophobia." }
        ] },
      { type: "choose", tag: "Lower IOP", q: "Immediate treatment?", sec: "manage", heal: 15,
        teach: "Timolol 0.5% 1 drop every 30 min × 2; pilocarpine 2–4% 1 drop every 15 min × 2 after IOP starts to fall; acetazolamide 500 mg orally (IV if vomiting), then 250 mg 6-hourly; analgesia, antiemetic; urgent ophthalmology.",
        options: [
          { t: "Timolol drops, acetazolamide 500 mg IV (vomiting), then pilocarpine; analgesia, antiemetic; urgent ophthalmology", ok: true, why: "These lower the pressure while laser is arranged.", ref: "Glaucoma chapter [3]" },
          { t: "Acetazolamide 5 g IV", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the loading dose is 500 mg." },
          { t: "Dilating drops to examine the fundus", ok: false, harm: 40, pit: "dilate", why: "Dilation worsens the angle block." },
          { t: "Antiemetic and send home", ok: false, harm: 35, why: "Angle closure blinds without urgent treatment." }
        ] },
      { type: "choose", tag: "Laser", q: "Definitive treatment?", sec: "manage",
        teach: "Urgent ophthalmology → laser peripheral iridotomy in both eyes.",
        options: [
          { t: "Laser peripheral iridotomy in both eyes", ok: true, why: "The other eye shares the narrow angle and is at risk.", ref: "Glaucoma chapter [3]" },
          { t: "Laser on the affected eye only", ok: false, harm: 20, why: "Both eyes need iridotomy to prevent a second attack." },
          { t: "Drops alone for life", ok: false, harm: 25, why: "Drops only bridge to laser iridotomy." },
          { t: "Cataract follow-up in 6 months", ok: false, harm: 30, why: "This is an emergency needing urgent laser." }
        ] },
      { type: "choose", tag: "Open-angle", scene: "<p>Her <b>brother, 65, diabetic</b>, has no symptoms but cupped discs and field loss at screening.</p>", q: "Plan?", sec: "manage",
        teach: "POAG: painless, gradual peripheral field loss. Lower IOP 20–40%: latanoprost 0.005% once at night or timolol 0.5%; laser trabeculoplasty; regular IOP, disc and field follow-up.",
        options: [
          { t: "Likely open-angle glaucoma — ophthalmology; latanoprost nightly; follow-up and adherence", ok: true, why: "Lowering IOP 20–40% slows permanent field loss.", ref: "Glaucoma chapter [2]" },
          { t: "No treatment because he has no pain", ok: false, harm: 30, why: "Open-angle glaucoma is painless until vision is lost." },
          { t: "Pilocarpine and acetazolamide as an emergency", ok: false, harm: 15, why: "This is chronic disease, not an acute attack." },
          { t: "Spectacles only", ok: false, harm: 25, why: "Glasses don't protect the optic nerve." }
        ] }
    ],
    debrief: `<ul><li><b>Painful red eye + halos + vomiting + mid-dilated pupil + hard eye</b> = angle closure.</li>
      <li><b>Timolol, acetazolamide 500 mg, then pilocarpine;</b> urgent ophthalmology.</li>
      <li><b>Never dilate;</b> laser iridotomy both eyes.</li>
      <li><b>POAG</b> is painless — screen and treat.</li></ul>`
  });

  /* ===================== 2. Slap eardrum perforation ===================== */
  add({
    id: "eardrum-slap-market-fight", chapter: "eardrum-perforation-barotrauma", chapterTitle: "Traumatic eardrum perforation and ear barotrauma",
    title: "Slapped at the market", teaser: "A 28-year-old man was slapped hard on the left ear in a market quarrel. Pain, blood, ringing and muffled hearing. Keep the ear dry — and write it down carefully.", specialty: "ENT", hue: 30, level: 3, diff: 2, band: 3,
    badge: "Dry Ear, Careful Notes", diagnosis: "Traumatic tympanic membrane perforation",
    patient: "Man, 28", setting: "District hospital emergency, Samtse",
    vitals: { HR: "88", BP: "128/80", T: "36.8 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Confirm the perforation safely", stages: [3] },
      { t: "Treat without harm", stages: [4] },
      { t: "Red flags and barotrauma", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "syringe", t: "Syringing a perforated ear." },
      { id: "ototoxic", t: "Aminoglycoside drops." }
    ],
    intro: "<p>A 28-year-old man was <b>slapped on the left ear</b> an hour ago. He has <b>pain, a little bleeding, ringing and muffled hearing</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism, who, when", a: "<b>Open-hand slap in a quarrel, 1 hour ago.</b>", k: "key", why: "Slap injuries may be medico-legal; document carefully.", sec: "overview" },
        { t: "Vertigo, facial weakness, clear fluid", a: "None.", k: "ok", why: "These red flags need same-day ENT.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Otoscopy", a: "<b>Slit-like perforation of the left drum; dried blood.</b>", k: "key", why: "Otoscopy confirms; suction blood gently, no syringing.", sec: "invest" },
        { t: "Tuning forks", a: "Rinne negative left; Weber to the left.", k: "ok", why: "Conductive loss fits a perforation.", sec: "invest" },
        { t: "Face", a: "Facial movement normal.", k: "ok", why: "Facial weakness is a red flag.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiometry", tier: 3, tat: 2880, a: "<b>Mild conductive loss left.</b>", k: "key", why: "Audiometry before and after treatment.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis and documentation?", sec: "overview",
        teach: "Slaps are the commonest cause of traumatic perforation. Document the injury carefully — it may be medico-legal (assault).",
        options: [
          { t: "Traumatic perforation; record the history, findings and drawing carefully", ok: true, why: "The note may be needed as medico-legal evidence.", ref: "Eardrum chapter; Bhutan note" },
          { t: "Otitis media with perforation", ok: false, harm: 15, why: "There is trauma and no prior discharge." },
          { t: "Wax impaction", ok: false, harm: 20, why: "The drum is torn on otoscopy." },
          { t: "No note needed for a slap", ok: false, harm: 15, why: "Assault injuries need careful documentation." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Keep the ear dry (petroleum-jelly cotton ball when bathing, no swimming); no routine drops; paracetamol or ibuprofen; no syringing; most heal in ~4 weeks.",
        options: [
          { t: "Keep dry, no swimming, simple analgesia, review; most heal in about 4 weeks", ok: true, why: "Small traumatic holes usually heal on their own.", ref: "Eardrum chapter [1][4]" },
          { t: "Syringe the blood out", ok: false, harm: 30, pit: "syringe", why: "No syringing: water enters the middle ear." },
          { t: "Gentamicin ear drops", ok: false, harm: 35, pit: "ototoxic", why: "Aminoglycoside drops are avoided with a perforation." },
          { t: "Neomycin–polymyxin drops", ok: false, harm: 30, pit: "ototoxic", why: "Neomycin and polymyxin drops are on the avoid list." }
        ] },
      { type: "choose", tag: "Day 3", scene: "<p>On day 3 he has <b>purulent discharge</b> after swimming in the river.</p>", q: "Now?", sec: "manage",
        teach: "Infection: quinolone drops (ciprofloxacin/ofloxacin) or amoxicillin 500 mg 8-hourly for 7 days. Hole open > 2 months → myringoplasty.",
        options: [
          { t: "Ciprofloxacin ear drops (or amoxicillin 500 mg 8-hourly 7 days); keep dry", ok: true, why: "Quinolone drops are safe with a perforation.", ref: "Eardrum chapter [1]" },
          { t: "Amoxicillin 5 g 8-hourly", ok: false, harm: 35, why: "Tenfold error: the dose is 500 mg 8-hourly." },
          { t: "Gentamicin drops", ok: false, harm: 35, pit: "ototoxic", why: "Aminoglycosides harm the inner ear through a hole." },
          { t: "Irrigate the pus", ok: false, harm: 25, pit: "syringe", why: "No syringing through a perforation." }
        ] },
      { type: "choose", tag: "Flight", scene: "<p>A <b>trekker with a cold</b> must fly out from Paro tomorrow; she had ear pain on the last flight.</p>", q: "Advice?", sec: "manage",
        teach: "Barotrauma: swallow, yawn, chew, Valsalva; nasal decongestant (oxymetazoline) 30–60 min before descent/ascent; myringotomy if severe.",
        options: [
          { t: "Decongestant spray 30–60 min before take-off and descent; swallow, chew, Valsalva", ok: true, why: "Opens the eustachian tube during pressure change.", ref: "Eardrum chapter [2]" },
          { t: "Sleep through the descent", ok: false, harm: 15, why: "Swallowing, chewing and Valsalva are the advised manoeuvres." },
          { t: "Antibiotics before flying", ok: false, harm: 15, why: "Barotrauma is a pressure problem, not infection." },
          { t: "Cotton plugs only", ok: false, harm: 10, why: "Plugs don't open the eustachian tube." }
        ] }
    ],
    debrief: `<ul><li><b>Slap → perforation:</b> otoscopy, tuning forks, careful medico-legal notes.</li>
      <li><b>Keep dry;</b> no syringing; no aminoglycoside drops.</li>
      <li><b>Infected:</b> quinolone drops or amoxicillin 500 mg 8-hourly.</li>
      <li><b>Vertigo, SNHL, facial weakness, CSF</b> → same-day ENT.</li></ul>`
  });

  /* ===================== 3. Fish bone in throat ===================== */
  add({
    id: "fish-bone-dried-fish-45", chapter: "fish-bone-throat", chapterTitle: "Fish or meat bone stuck in the throat",
    title: "Dried fish at dinner", teaser: "A 52-year-old man felt something stick while eating dried fish last night. Pricking pain on swallowing, but nothing visible in the throat. A normal exam doesn't exclude a bone.", specialty: "ENT", hue: 190, level: 3, diff: 2, band: 3,
    badge: "Not Seen, Over 40", diagnosis: "Suspected impacted fish bone",
    patient: "Man, 52", setting: "District hospital OPD, Zhemgang",
    vitals: { HR: "84", BP: "132/84", T: "36.9 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Look properly", stages: [3] },
      { t: "Image when needed", stages: [4] },
      { t: "Spot perforation", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "rice", t: "Swallowing rice to push the bone down." },
      { id: "no-ct", t: "Sending an older patient home without imaging." }
    ],
    intro: "<p>A 52-year-old man felt a <b>bone stick while eating dried fish</b> 14 hours ago. He has <b>pricking pain when he swallows</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Site of pain, drooling, chest pain", a: "<b>Pricking pain on the left of the throat; swallowing saliva; no chest pain.</b>", k: "key", why: "Drooling or chest pain suggests oesophageal impaction or perforation.", sec: "presentation" },
        { t: "Home remedies", a: "Tried swallowing a ball of rice.", k: "ok", why: "Swallowing rice is advised against.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Tonsils and tongue base under good light", a: "<b>No bone visible.</b>", k: "key", why: "Most bones lodge in the tonsil or tongue base.", sec: "overview" },
        { t: "Neck", a: "No swelling or crepitus.", k: "ok", why: "Neck swelling or crepitus suggests perforation.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Indirect laryngoscopy", tier: 2, tat: 15, a: "<b>Nothing seen in vallecula or piriform fossa.</b>", k: "key", why: "Laryngoscopy comes first.", sec: "invest" }
      ] },
      { type: "choose", tag: "Advice", q: "His wife asks about more rice balls.", sec: "overview",
        teach: "Don't swallow rice or bread to push the bone down. Visible bones are removed with forceps under good light.",
        options: [
          { t: "No more rice balls — they can push the bone deeper", ok: true, why: "The chapter advises against swallowing rice.", ref: "Fish bone chapter" },
          { t: "Yes, eat a large rice ball", ok: false, harm: 30, pit: "rice", why: "Swallowing rice is on the 'No' list." },
          { t: "Drink vinegar", ok: false, harm: 20, why: "Not in the advice: look properly and image when needed." },
          { t: "Make him vomit", ok: false, harm: 25, why: "Not advised: look for the bone and image if needed." }
        ] },
      { type: "choose", tag: "Image?", q: "Nothing seen, age 52, symptoms persist. Next?", sec: "overview", heal: 15,
        teach: "< 40 years within 24 h without findings may go home without imaging; ≥ 40 → urgent CT (non-contrast neck). Positive CT or persistent symptoms → endoscopy.",
        options: [
          { t: "Urgent non-contrast CT neck; endoscopy if positive", ok: true, why: "At 40 or older with nothing seen, CT is needed.", ref: "Fish bone chapter [1]" },
          { t: "Reassure and send home", ok: false, harm: 30, pit: "no-ct", why: "Over 40 with no findings needs urgent CT." },
          { t: "Plain advice to eat soft food for a week", ok: false, harm: 25, pit: "no-ct", why: "A sharp bone may perforate." },
          { t: "Antibiotics and review in a month", ok: false, harm: 25, why: "Find the bone first with CT, not antibiotics." }
        ] },
      { type: "choose", tag: "Young", scene: "<p>A <b>25-year-old</b> felt a bone 6 hours ago; tonsils and tongue base are normal; she is well.</p>", q: "Plan?", sec: "overview",
        teach: "Under 40 within 24 h without findings may go home without imaging, with clear return advice.",
        options: [
          { t: "Home without imaging, with clear return advice", ok: true, why: "The age-and-time rule allows home for under 40s.", ref: "Fish bone chapter [1]" },
          { t: "CT for everyone", ok: false, harm: 10, why: "Under 40 within 24 h without findings may go home." },
          { t: "Swallow rice", ok: false, harm: 25, pit: "rice", why: "Rice swallowing is not advised." },
          { t: "Admit for endoscopy", ok: false, harm: 10, why: "Not needed without findings or persistence." }
        ] },
      { type: "choose", tag: "Perforation", scene: "<p>Two days later he returns with <b>fever, neck swelling and crepitus</b>.</p>", q: "Now?", sec: "manage",
        teach: "Fever, neck swelling, crepitus = perforation/abscess. IV antibiotics (ceftriaxone + metronidazole) and surgery; chest pain or haematemesis → aorto-oesophageal fistula.",
        options: [
          { t: "Nil by mouth, IV ceftriaxone + metronidazole, urgent surgical referral", ok: true, why: "Perforation needs antibiotics and surgery.", ref: "Fish bone chapter" },
          { t: "Oral amoxicillin at home", ok: false, harm: 35, why: "Perforation with crepitus needs IV treatment and surgery." },
          { t: "Swallow rice to dislodge it", ok: false, harm: 35, pit: "rice", why: "Rice won't help a perforation." },
          { t: "Review in a week", ok: false, harm: 35, why: "Deep neck infection is an emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Most bones:</b> tonsil, tongue base — look with good light; remove if seen.</li>
      <li><b>Not seen:</b> &lt; 40 within 24 h may go home; ≥ 40 → urgent CT.</li>
      <li><b>No rice balls.</b></li>
      <li><b>Fever, neck swelling, crepitus</b> → perforation: IV ceftriaxone + metronidazole, surgery.</li></ul>`
  });

  /* ===================== 4. Strep tonsillitis in a child ===================== */
  add({
    id: "strep-throat-bumthang-24kg", chapter: "urti-child", chapterTitle: "Sore Throat, Tonsillitis and Sinusitis — Children",
    title: "Sore throat, no cough", teaser: "An 8-year-old (24 kg) in Bumthang has sudden fever, headache, vomiting and a very sore throat, with no cough. White patches and tender glands. Treat it properly — rheumatic fever is the reason.", specialty: "Paediatrics", hue: 15, level: 3, diff: 2, band: 3,
    badge: "Ten Days Matter", diagnosis: "Streptococcal tonsillitis",
    patient: "Boy, 8, 24 kg", setting: "District hospital paediatric OPD, Bumthang",
    vitals: { T: "39.0 °C", HR: "118", RR: "22", SpO2: "98%" }, start: 55, target: 145,
    objectives: [
      { t: "Separate strep from viral", stages: [3] },
      { t: "Dose the antibiotic right", stages: [4] },
      { t: "Avoid overtreatment; spot emergencies", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Penicillin dose errors." },
      { id: "airway", t: "Examining the throat in suspected epiglottitis." }
    ],
    intro: "<p>An 8-year-old boy (24 kg) has had <b>sudden fever, headache, vomiting and a very sore throat</b> since yesterday.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cough, runny nose", a: "<b>No cough or runny nose.</b>", k: "key", why: "No cough points to strep rather than a virus.", sec: "overview" },
        { t: "Drooling, voice change, noisy breathing", a: "None.", k: "ok", why: "These are danger signs for epiglottitis or quinsy.", sec: "presentation" },
        { t: "Rheumatic fever in the family", a: "An uncle has RHD.", k: "ok", why: "Strep throat can lead to rheumatic fever.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Throat", a: "<b>Red tonsils with white exudate; palatal petechiae.</b>", k: "key", why: "Exudate and petechiae support strep tonsillitis.", sec: "overview" },
        { t: "Neck nodes", a: "Tender anterior cervical nodes.", k: "ok", why: "Tender nodes are a strep feature.", sec: "overview" },
        { t: "Heart", a: "No murmur.", k: "ok", why: "Examine for a murmur in strep throat.", sec: "presentation" }
      ] },
      { type: "tests", q: "Score.", items: [
        { t: "FeverPAIN / McIsaac", tier: 1, tat: 5, a: "<b>FeverPAIN 4; McIsaac 5.</b>", k: "key", why: "High scores support streptococcal tonsillitis.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "overview",
        teach: "Strep tonsillitis mainly 3–15 years: sudden fever, sore throat, headache, abdominal pain, exudate, tender nodes, palatal petechiae, no cough.",
        options: [
          { t: "Streptococcal tonsillitis", ok: true, why: "Age 8, fever, exudate, tender nodes, no cough.", ref: "URTI child chapter" },
          { t: "Common cold", ok: false, harm: 15, why: "Colds have cough and runny nose." },
          { t: "Epiglottitis", ok: false, harm: 15, why: "No drooling, stridor or toxic look." },
          { t: "Diphtheria", ok: false, harm: 10, why: "No grey adherent membrane or bull neck." }
        ] },
      { type: "choose", tag: "Dose", q: "Antibiotic for 24 kg?", sec: "manage", heal: 15,
        teach: "Amoxicillin 50 mg/kg once daily (max 1 g) for 10 days: 24 kg × 50 = 1,200 mg → capped at 1 g. Or benzathine penicillin IM once: under 27 kg 600,000 units. STG alternative 15 mg/kg TDS.",
        options: [
          { t: "Amoxicillin 1 g once daily (50 mg/kg, max 1 g) for 10 days", ok: true, why: "24 × 50 = 1,200 mg, capped at the 1 g maximum.", ref: "URTI child chapter; STG §14.8" },
          { t: "Benzathine penicillin 6,000,000 units IM", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: under 27 kg the dose is 600,000 units." },
          { t: "Amoxicillin for 3 days", ok: false, harm: 25, why: "Strep tonsillitis needs 10 days of treatment." },
          { t: "Cough syrup and antihistamine", ok: false, harm: 20, why: "No antihistamines or cough syrups; strep needs antibiotics." }
        ] },
      { type: "choose", tag: "Sibling", scene: "<p>His <b>3-year-old sister</b> has a runny nose, cough and mild fever, playing happily.</p>", q: "Treatment?", sec: "manage",
        teach: "Colds and viral sore throats: paracetamol 15 mg/kg or ibuprofen 10 mg/kg, fluids, saline drops, honey over 1 year; no antibiotics, antihistamines or cough syrups; return advice.",
        options: [
          { t: "Paracetamol, fluids, saline drops, honey; no antibiotics; return advice", ok: true, why: "Cough and runny nose mean a virus that settles in a week.", ref: "URTI child chapter" },
          { t: "Amoxicillin as for her brother", ok: false, harm: 20, why: "Colds don't need antibiotics; strep is rare under 3." },
          { t: "Cough syrup", ok: false, harm: 15, why: "Cough syrups are not advised in children." },
          { t: "Antihistamine for the runny nose", ok: false, harm: 15, why: "No antihistamines for colds." }
        ] },
      { type: "choose", tag: "Airway", scene: "<p>An <b>unvaccinated 4-year-old</b> is sitting forward, drooling, with stridor and high fever.</p>", q: "Action?", sec: "presentation",
        teach: "Possible epiglottitis: keep calm on the parent's lap, do not lie down or examine the throat, call for airway help; IV ceftriaxone after the airway is secure.",
        options: [
          { t: "Keep on parent's lap, don't examine the throat, call senior anaesthetist and ENT", ok: true, why: "The chapter says: do not distress, lie down or examine the throat.", ref: "URTI child chapter" },
          { t: "Look in the throat with a tongue depressor", ok: false, harm: 40, pit: "airway", why: "Never examine the throat in suspected epiglottitis." },
          { t: "Lay her flat for a cannula", ok: false, harm: 35, pit: "airway", why: "Lying down can obstruct the airway." },
          { t: "Oral amoxicillin at home", ok: false, harm: 40, why: "Epiglottitis is an airway emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Fever, exudate, tender nodes, no cough, age 3–15</b> = strep.</li>
      <li><b>Amoxicillin 50 mg/kg once daily (max 1 g) × 10 days</b> or benzathine penicillin 600,000 units if &lt; 27 kg.</li>
      <li><b>Colds:</b> no antibiotics or syrups.</li>
      <li><b>Drooling + stridor:</b> don't examine the throat.</li></ul>`
  });

  /* ===================== 5. Ménière disease ===================== */
  add({
    id: "meniere-roaring-ear-spins", chapter: "meniere-disease", chapterTitle: "Ménière Disease",
    title: "Roaring ear and spinning", teaser: "A 48-year-old teacher has had three attacks of spinning lasting two to three hours, with a roaring, full right ear. Between attacks she feels fine. Timing sorts vertigo.", specialty: "ENT", hue: 160, level: 3, diff: 2, band: 3,
    badge: "Timing Sorts Vertigo", diagnosis: "Ménière disease",
    patient: "Woman, 48", setting: "District hospital ENT/medical OPD, Mongar",
    vitals: { HR: "76", BP: "124/78", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise Ménière disease", stages: [3] },
      { t: "Treat attacks; prevent with salt and diuretic", stages: [4, 5] },
      { t: "Separate other vertigo", stages: [6] }
    ],
    pitfalls: [
      { id: "no-mri", t: "Missing one-sided progressive hearing loss." },
      { id: "dose-error", t: "Diuretic dose errors." }
    ],
    intro: "<p>A 48-year-old teacher has had <b>three attacks of spinning lasting 2–3 hours</b> over two months, with <b>roaring and fullness in the right ear</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Duration of attacks", a: "<b>2–3 hours each, with vomiting.</b>", k: "key", why: "20 minutes to 12 hours fits Ménière disease.", sec: "overview" },
        { t: "Hearing, tinnitus, fullness", a: "Right ear muffled and roaring during attacks.", k: "ok", why: "Fluctuating low-tone loss with tinnitus and fullness.", sec: "presentation" },
        { t: "Headache, photophobia", a: "None.", k: "ok", why: "These point to vestibular migraine.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Ears and neurology between attacks", a: "<b>Drums normal; neurology normal.</b>", k: "key", why: "May be normal between attacks early on.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiogram", tier: 3, tat: 2880, a: "<b>Right low-frequency sensorineural loss.</b>", k: "key", why: "Low-frequency loss on an audiogram is part of the definition.", sec: "overview" },
        { t: "MRI", tier: 3, tat: 20160, a: "Referral requested.", k: "ok", why: "MRI excludes vestibular schwannoma.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Ménière disease = repeated spinning attacks of 20 minutes to 12 hours + low-frequency hearing loss on audiogram + tinnitus or fullness in that ear. Seconds-long vertigo on turning = BPPV; days-long = vestibular neuritis.",
        options: [
          { t: "Ménière disease (right)", ok: true, why: "Attacks of hours, low-tone loss, tinnitus and fullness.", ref: "Ménière chapter (NIDCD)" },
          { t: "BPPV", ok: false, harm: 15, why: "BPPV lasts seconds on turning the head." },
          { t: "Vestibular neuritis", ok: false, harm: 15, why: "Neuritis lasts days without hearing loss." },
          { t: "Stroke", ok: false, harm: 10, why: "Recurrent hours-long attacks with normal neurology fit Ménière." }
        ] },
      { type: "choose", tag: "Attack", q: "During an attack?", sec: "manage", heal: 15,
        teach: "Attack: lie still; promethazine or prochlorperazine orally/rectally every 6–8 h; ondansetron second line. Antiemetics and benzodiazepines do not prevent attacks.",
        options: [
          { t: "Lie still; promethazine every 6–8 hours; short-term only", ok: true, why: "Promethazine settles the vertigo and vomiting of an attack.", ref: "Ménière chapter (Merck)" },
          { t: "Daily diazepam long term to prevent attacks", ok: false, harm: 25, why: "Benzodiazepines don't prevent attacks." },
          { t: "Antibiotics", ok: false, harm: 15, why: "This is endolymphatic hydrops, not infection." },
          { t: "Epley manoeuvre", ok: false, harm: 10, why: "Epley treats BPPV, not Ménière disease." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention?", sec: "manage",
        teach: "Salt < 1.5–2 g/day; limit alcohol and caffeine; stop smoking. Diuretic: hydrochlorothiazide/triamterene 25/37.5 mg once daily (NEML: HCTZ 25 mg alone) or acetazolamide 250 mg twice daily. Refractory: intratympanic steroid or gentamicin.",
        options: [
          { t: "Salt under 1.5–2 g/day, less caffeine/alcohol, hydrochlorothiazide 25 mg once daily", ok: true, why: "Salt restriction and a diuretic reduce hydrops.", ref: "Ménière chapter (Merck; NIDCD)" },
          { t: "Hydrochlorothiazide 250 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the dose is 25 mg once daily." },
          { t: "High-salt diet to hold fluid", ok: false, harm: 25, why: "Salt worsens endolymph build-up." },
          { t: "Daily promethazine to prevent", ok: false, harm: 15, why: "Antiemetics don't prevent attacks." }
        ] },
      { type: "choose", tag: "Other ear", scene: "<p>A <b>55-year-old man</b> has <b>slowly worsening hearing in one ear</b> over a year, mild imbalance, no attacks.</p>", q: "Plan?", sec: "ddx",
        teach: "Progressive one-sided loss → vestibular schwannoma: MRI.",
        options: [
          { t: "Audiogram and MRI for possible vestibular schwannoma", ok: true, why: "Progressive one-sided loss needs MRI.", ref: "Ménière chapter (Merck)" },
          { t: "Label Ménière and start diuretic", ok: false, harm: 25, pit: "no-mri", why: "No attacks; progressive loss needs MRI first." },
          { t: "Wax drops only", ok: false, harm: 20, pit: "no-mri", why: "Unilateral progressive loss needs imaging." },
          { t: "Reassure — age-related", ok: false, harm: 25, pit: "no-mri", why: "Unexplained one-sided progressive loss needs MRI first." }
        ] }
    ],
    debrief: `<ul><li><b>Vertigo 20 min–12 h + low-tone loss + tinnitus/fullness</b> = Ménière.</li>
      <li><b>Attack:</b> promethazine; antiemetics don't prevent.</li>
      <li><b>Prevent:</b> salt &lt; 1.5–2 g/day + HCTZ 25 mg.</li>
      <li><b>Progressive one-sided loss</b> → MRI.</li></ul>`
  });
})();
