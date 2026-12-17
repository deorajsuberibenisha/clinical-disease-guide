/* Clinical Quest cases, set 91 (17 Dec 2026, session 4df039a6): CONSULTANT band 6 — systems, resources and hard decisions.
   Mass casualty triage after a bus crash, transfer of a head-injured man by mountain road, a CPR decision with a family,
   and a consultant ward round on IV fluids.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Mass casualty incident: bus crash ===================== */
  add({
    id: "mci-bus-wangdue", chapter: "mass-casualty-triage", chapterTitle: "Mass casualty incidents and triage",
    title: "Thirty casualties, one district hospital", teaser: "A bus has gone off the highway. The first ambulances are 20 minutes away and your 40-bed hospital is about to be overwhelmed. Who do you treat first — and who leads?", specialty: "Emergency medicine", hue: 12, level: 3, diff: 5, band: 6,
    badge: "Incident Commander", diagnosis: "Mass casualty incident (road crash) — hospital response and START triage",
    patient: "About 30 casualties", setting: "District hospital on a mountain highway",
    vitals: { Casualties: "about 30", "First arrivals": "20 min", Beds: "40", Theatres: "1" }, start: 60, target: 10, decay: { grace: 5, every: 3, drop: 4, why: "Every minute lost before the plan is running means casualties arriving to chaos." },
    objectives: [
      { t: "Declare the incident and set up command, zones and tracking", stages: [1, 2] },
      { t: "Sieve casualties with START, including a child", stages: [3, 4, 5, 6, 7] },
      { t: "Limit treatment and tests during triage; re-triage often", stages: [8, 9, 10, 11] },
      { t: "Stand down safely and look after the staff", stages: [12] }
    ],
    pitfalls: [
      { id: "treat-first", t: "Treating the first arrivals instead of sorting everyone." },
      { id: "no-leader", t: "Every senior doctor working in the red zone, with no one leading." },
      { id: "over-triage", t: "Over-triage: walking or stable casualties placed in red." },
      { id: "no-retriage", t: "Treating a triage colour as permanent." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>The Health Help Centre (112) calls: a crowded <b>bus has rolled off the highway</b> 15 km away. Police estimate <b>about 30 injured</b>. The first ambulances will reach your <b>40-bed district hospital in 20 minutes</b>. You are the senior doctor on site.</p>",
    stages: [
      { type: "history", q: "Before anyone arrives: what do you find out?", hint: "Each step takes about 1 minute.", items: [
        { t: "Number and type of casualties expected", a: "<b>About 30</b>, mixed adults and children; several trapped.", k: "key", min: 1, why: "The number against your capacity decides whether this is a mass casualty incident.", sec: "glance" },
        { t: "Your own capacity right now", a: "ED has 6 patients; <b>1 theatre</b>, 2 doctors on duty, limited O-negative blood.", k: "key", min: 1, why: "An MCI is when patients exceed staff, beds, blood and theatres.", sec: "patho" },
        { t: "Regional support and air transfer", a: "Helicopter possible through 112 if the weather holds.", k: "ok", min: 1, why: "Regional support and transfer are requested early.", sec: "glance" },
        { t: "The bus company's name", a: "Not relevant now.", k: "low", min: 1, why: "It does not change the hospital response.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Declare", q: "What do you do first?", sec: "glance",
        teach: "Declare the incident early and activate the hospital MCI plan, with one incident commander. The Bhutan STG has no MCI section; district hospitals should have a written, drilled plan.",
        options: [
          { t: "Declare a mass casualty incident, activate the hospital plan, take command and call staff in by cascade", ok: true, why: "Thirty casualties will exceed a 40-bed hospital's staff, beds and theatre, so declare early.", ref: "Chapter (expert opinion)" },
          { t: "Wait until the first patients arrive, then decide", ok: false, harm: 20, why: "Declaring late loses the 20 minutes you have to call staff and clear space." },
          { t: "Go to the crash site yourself to help", ok: false, harm: 20, why: "The hospital needs its incident commander in place; the scene has its own teams." },
          { t: "Treat patients in order of arrival as usual", ok: false, harm: 25, pit: "treat-first", why: "First-come-first-served wastes resources on unsalvageable or minor cases." }
        ] },
      { type: "choose", tag: "Set up", multi: true, q: "Set up the hospital response. Select all that apply.", sec: "presentation",
        teach: "Hospital response: an experienced triage officer at the door, clear the ED, teams for red, yellow and green zones and a morgue area, a communications log, patient tracking, a family information point and a media officer. The commander stays free to lead.",
        options: [
          { t: "An experienced clinician as triage officer at the door", ok: true, why: "Accurate sorting at the door needs experience; errors either way cost lives.", ref: "Chapter (expert opinion)" },
          { t: "Clear the ED: discharge or transfer stable patients and open extra areas", ok: true, why: "Space and staff must be freed before the casualties arrive." },
          { t: "Red, yellow and green zones with assigned teams, and a morgue area", ok: true, why: "Zones by colour let teams work in parallel on the right patients." },
          { t: "Communications log, patient tracking tags, family information point", ok: true, why: "Tracking prevents lost patients, and a family point keeps relatives out of the ED." },
          { t: "All senior doctors into the red zone, including you", ok: false, harm: 15, pit: "no-leader", why: "With every senior treating, no one leads; the commander must stay free." }
        ] },
      { type: "choose", tag: "Sieve 1", q: "First casualty: a man walks in holding a bleeding forearm laceration.", sec: "flows",
        scene: "The first ambulance and a pick-up truck arrive together.",
        teach: "START sieve: can walk → green. Not breathing after the airway is opened → black. RR over 30, no radial pulse or capillary refill over 2 s, or cannot follow commands → red. Otherwise yellow.",
        options: [
          { t: "Green (minor)", ok: true, why: "He can walk, so START places him in green; pressure on the wound in the green area.", ref: "START (CHEMM)" },
          { t: "Red (immediate)", ok: false, harm: 10, pit: "over-triage", why: "Walking wounded are green; putting them in red floods the red zone." },
          { t: "Yellow (delayed)", ok: false, harm: 5, why: "Anyone who can walk is green in START." },
          { t: "Send him home", ok: false, harm: 10, why: "He needs wound care and tetanus in the green area, and re-triage later." }
        ] },
      { type: "choose", tag: "Sieve 2", q: "A woman on a stretcher is not breathing. You open her airway: still no breathing.", sec: "flows",
        teach: "In START, an adult who does not breathe after the airway is opened is black (dead or expectant). CPR on one patient would take a team away from many salvageable ones.",
        options: [
          { t: "Black (dead or expectant)", ok: true, why: "No breathing after opening the airway is black in START; the team moves on to salvageable patients.", ref: "START (CHEMM)" },
          { t: "Red: start full CPR now", ok: false, harm: 20, why: "In an MCI, CPR here takes staff from salvageable casualties." },
          { t: "Yellow", ok: false, harm: 10, why: "Not breathing after the airway is opened is never yellow." },
          { t: "Give 5 rescue breaths", ok: false, harm: 5, why: "Rescue breaths are the JumpSTART step for children with a pulse, not adults." }
        ] },
      { type: "choose", tag: "Sieve 3", q: "A young man cannot walk. He is breathing at 34 a minute and follows commands; radial pulse present.", sec: "flows",
        teach: "START red criteria: respiratory rate over 30, poor perfusion (no radial pulse or capillary refill over 2 s), or cannot follow commands. Any one is enough.",
        options: [
          { t: "Red (immediate)", ok: true, why: "A respiratory rate over 30 alone makes him red.", ref: "START (CHEMM)" },
          { t: "Yellow, because he follows commands", ok: false, harm: 20, why: "Following commands does not cancel a respiratory rate over 30." },
          { t: "Green", ok: false, harm: 25, why: "He cannot walk, so he cannot be green." },
          { t: "Black", ok: false, harm: 25, why: "He is breathing; black is only for no breathing after the airway is opened." }
        ] },
      { type: "choose", tag: "Sieve 4", q: "A woman cannot walk (deformed thigh). RR 22, radial pulse present, capillary refill under 2 s, follows commands.", sec: "flows",
        teach: "A casualty who cannot walk but has none of the red criteria is yellow: serious, but can wait. Yellow patients get analgesia, splints and regular re-triage.",
        options: [
          { t: "Yellow (delayed)", ok: true, why: "She cannot walk but has no red criteria, so she is yellow, with splint, analgesia and re-triage.", ref: "START (CHEMM)" },
          { t: "Red, because a femur fracture bleeds", ok: false, harm: 10, pit: "over-triage", why: "Her vital signs meet no red criterion now; re-triage will catch deterioration." },
          { t: "Green", ok: false, harm: 15, why: "She cannot walk, so she is not green." },
          { t: "Black", ok: false, harm: 30, why: "She is breathing and talking; black is wrong." }
        ] },
      { type: "choose", tag: "Child", q: "A 6-year-old boy is not breathing but has a pulse.", sec: "populations",
        teach: "JumpSTART for children: if a child is apnoeic but has a pulse, give 5 rescue breaths; if the child then breathes, he is red.",
        options: [
          { t: "Give 5 rescue breaths; if he breathes, tag red", ok: true, why: "JumpSTART gives a child with a pulse 5 rescue breaths before any black tag.", ref: "Chapter (JumpSTART, expert opinion)" },
          { t: "Black, as for an adult", ok: false, harm: 30, why: "Children with a pulse get 5 rescue breaths first (JumpSTART)." },
          { t: "Green, because children compensate", ok: false, harm: 30, why: "A child who is not breathing is never green." },
          { t: "Leave him for the paediatrician", ok: false, harm: 25, why: "Rescue breaths take seconds and decide his category now." }
        ] },
      { type: "choose", tag: "During triage", multi: true, q: "Which interventions belong in triage itself? Select all that apply.", sec: "manage",
        teach: "During triage only life-saving interventions: open the airway, a tourniquet or pressure for bleeding, and the recovery position. Everything else waits for the treatment zones.",
        options: [
          { t: "Open the airway", ok: true, why: "Opening the airway takes seconds and decides breathing or black.", ref: "START (CHEMM)" },
          { t: "Tourniquet or direct pressure for major bleeding", ok: true, why: "Stopping catastrophic bleeding is life-saving and quick." },
          { t: "Recovery position", ok: true, why: "It protects the airway of a casualty who cannot protect it." },
          { t: "Full secondary survey before moving on", ok: false, harm: 10, pit: "treat-first", why: "Treating during triage delays sorting everyone else." },
          { t: "Suture lacerations at the door", ok: false, harm: 10, why: "Wound care belongs in the green area, after sorting." }
        ] },
      { type: "choose", tag: "Red zone", q: "The red man (RR 34) has a tender abdomen and pulse 128, 1 hour after injury. Besides damage-control resuscitation?", sec: "drugs",
        teach: "Bleeding trauma: tranexamic acid 1 g IV over 10 minutes within 3 hours of injury, then 1 g over 8 hours. Red patients get ABCDE, damage-control resuscitation and theatre.",
        options: [
          { t: "Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours", ok: true, why: "He is within 3 hours of injury with signs of bleeding, so tranexamic acid is given.", ref: "Chapter (expert opinion); CRASH-2" },
          { t: "Tranexamic acid 10 g IV", ok: false, harm: 25, pit: "dose-error", why: "That is a tenfold error; the loading dose is 1 g." },
          { t: "Wait until he is 4 hours from injury", ok: false, harm: 15, why: "Tranexamic acid is given within 3 hours of injury; waiting loses the window." },
          { t: "No drugs until a CT is done", ok: false, harm: 20, why: "Bleeding treatment cannot wait for imaging in an MCI." }
        ] },
      { type: "choose", tag: "Tests", q: "The lab asks which tests to run for the 30 casualties.", sec: "invest",
        teach: "In an MCI, only tests that change immediate management: eFAST for chest and abdominal bleeding, and activate the blood bank (O-negative/O-positive stock).",
        options: [
          { t: "Only tests that change immediate management: eFAST for red patients and activate the blood bank", ok: true, why: "Minimal testing keeps staff and the lab free for the sickest.", ref: "Chapter (expert opinion)" },
          { t: "Full blood count, U&E and X-rays for everyone", ok: false, harm: 15, why: "Blanket tests swamp the lab and delay results for red patients." },
          { t: "CT for every casualty", ok: false, harm: 20, why: "Sending everyone to CT blocks the scanner and staff for those who need it." },
          { t: "No tests at all", ok: false, harm: 10, why: "eFAST and blood bank activation still change immediate care." }
        ] },
      { type: "choose", tag: "Re-triage", q: "An hour later, the yellow woman with the thigh fracture is now breathing at 32 and is confused.", sec: "complications",
        teach: "Triage is repeated: deterioration is missed without re-triage. She now meets red criteria (RR over 30, cannot follow commands).",
        options: [
          { t: "Re-triage her to red and move her to the red team", ok: true, why: "RR over 30 and new confusion are red criteria; re-triage catches deterioration.", ref: "Chapter" },
          { t: "Keep her yellow: her tag says yellow", ok: false, harm: 25, pit: "no-retriage", why: "A tag is not permanent; missing deterioration causes preventable deaths." },
          { t: "Give more morphine and leave her", ok: false, harm: 20, why: "New confusion with fast breathing needs red-zone assessment, not sedation." },
          { t: "Tag her black", ok: false, harm: 30, why: "She is breathing and salvageable." }
        ] },
      { type: "choose", tag: "Relatives", q: "Dozens of relatives crowd the ED doors.", sec: "scenarios",
        teach: "Relatives are directed to a family information point with security; tracking tags and the log let staff tell them where each patient is.",
        options: [
          { t: "Open the family information point with security, using the tracking log", ok: true, why: "A family point keeps the ED clear and gives families accurate news.", ref: "Chapter" },
          { t: "Let them into the ED to find their family", ok: false, harm: 15, why: "Crowds block the clinical areas and staff." },
          { t: "Lock the doors with no information", ok: false, harm: 10, why: "Families need information; a family point gives it safely." },
          { t: "Ask doctors to update each family in person now", ok: false, harm: 10, why: "That takes clinicians away from patients during the surge." }
        ] },
      { type: "choose", tag: "Afterwards", multi: true, q: "The last casualty is treated. What now? Select all that apply.", sec: "followup",
        teach: "After the incident: stand down, debrief, audit, update the plan, and give staff psychological support.",
        options: [
          { t: "Formal stand-down", ok: true, why: "Stand-down returns the hospital to normal running in an orderly way.", ref: "Chapter (expert opinion)" },
          { t: "Debrief and audit; update the MCI plan", ok: true, why: "Lessons from this incident improve the next response." },
          { t: "Psychological support for staff", ok: true, why: "Staff welfare matters after a traumatic incident." },
          { t: "No debrief: everyone is tired", ok: false, harm: 10, why: "Skipping the debrief loses lessons and leaves staff unsupported." }
        ] }
    ],
    debrief: "<ul><li>Declare early, one commander, staff by cascade; the commander stays free.</li><li>START: walk → green; no breath after airway → black; RR over 30, poor perfusion or no commands → red; else yellow. Children: 5 rescue breaths (JumpSTART).</li><li>Only life-saving actions during triage; minimal tests; re-triage often.</li><li>Tracking, a family point, then stand-down, debrief and staff support.</li></ul>"
  });

  /* ===================== 2. Safe transfer: head injury by road ===================== */
  add({
    id: "transfer-gcs7-tsirang", chapter: "safe-transfer", chapterTitle: "Safe referral and transfer of sick patients",
    title: "Five hours to the scanner", teaser: "A farmer with a head injury has a GCS of 7. CT and neurosurgery are five hours away by mountain road, and the helicopter is grounded by cloud. Is he ready to go?", specialty: "Critical care", hue: 205, level: 3, diff: 5, band: 6,
    badge: "Safe Hands on the Road", diagnosis: "Severe head injury needing inter-hospital transfer by road",
    patient: "Man, 45 years, 70 kg", setting: "District hospital, 5 hours by road from CT",
    vitals: { GCS: "7", Pulse: "96", BP: "132/80", SpO2: "93% on air" }, start: 55, target: 15, decay: { grace: 10, every: 4, drop: 4, why: "A comatose man with an unprotected airway worsens while the team delays." },
    objectives: [
      { t: "Make a senior transfer decision with an accepting team", stages: [3] },
      { t: "Stabilise ABCDE before leaving, including the airway", stages: [4, 5] },
      { t: "Plan oxygen, escort and communication", stages: [6, 7, 8] },
      { t: "Manage problems on the road and hand over", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "unsecured-airway", t: "Leaving with an unprotected airway at GCS 8 or less." },
      { id: "oxygen-short", t: "Too little oxygen for the journey." },
      { id: "junior-alone", t: "Sending the most junior staff alone." },
      { id: "no-call", t: "Leaving without phoning the receiving hospital." }
    ],
    intro: "<p>A <b>45-year-old farmer fell from a roof</b>. On arrival his <b>GCS is 7</b> and he has vomited once. CT and neurosurgery are at the national referral hospital, <b>5 hours by road</b>. The <b>helicopter is grounded</b> by cloud.</p>",
    stages: [
      { type: "history", q: "Ask the family and the team.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time and mechanism of injury", a: "Fell about 4 m, <b>1 hour ago</b>.", k: "key", min: 1, why: "Severe head injury needing CT is a reason for transfer.", sec: "overview" },
        { t: "Vomiting since the fall", a: "<b>Once</b>, in the ambulance.", k: "key", min: 1, why: "Vomiting raises aspiration risk on a winding road.", sec: "glance" },
        { t: "Medical history", a: "Well; no medicines.", k: "ok", min: 1, why: "Background goes into the SBAR handover.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway and GCS", a: "<b>GCS 7</b> (E1 V2 M4); snoring breathing.", k: "key", min: 1, why: "GCS 8 or less means the airway must be secured before leaving.", sec: "presentation" },
        { t: "Breathing and SpO₂", a: "<b>SpO₂ 93% on air</b>; chest clear, no pneumothorax.", k: "key", min: 1, why: "Hypoxia worsens a head injury; oxygen must last the journey.", sec: "populations" },
        { t: "Circulation", a: "Pulse 96, BP 132/80; no external bleeding.", k: "ok", min: 1, why: "Hypotension also worsens head injury.", sec: "presentation" },
        { t: "Temperature", a: "35.9 °C.", k: "ok", min: 1, why: "Keep warm: cold is a transport risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Bedside tests.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "<b>5.8 mmol/L.</b>", k: "key", why: "Check glucose before transfer; hypoglycaemia can mimic or worsen coma.", sec: "glance" },
        { t: "MRI of the brain", tier: 3, tat: 120, a: "Not available here.", k: "low", why: "Not available, and it would not change the need for transfer.", sec: "overview" }
      ] },
      { type: "choose", tag: "Decide", q: "Who decides, and who must agree, before he leaves?", sec: "glance",
        teach: "The decision to transfer a critically ill patient is made at senior or consultant level, and the receiving team must accept the patient before departure.",
        options: [
          { t: "You, as the senior doctor, decide; the receiving team accepts him before departure", ok: true, why: "Critical care transfers are senior decisions, and the receiving team must accept.", ref: "Wales 2024; Wishaw" },
          { t: "The ambulance driver decides when to go", ok: false, harm: 15, why: "Transfer of a critically ill patient is a senior clinical decision." },
          { t: "Send him without calling: they will see him on arrival", ok: false, harm: 20, pit: "no-call", why: "Without a call there may be no bed or team, and delays follow." },
          { t: "Keep him here: the helicopter is grounded", ok: false, harm: 20, why: "If the helicopter is grounded, transfer by road with stabilisation." }
        ] },
      { type: "choose", tag: "Airway", q: "GCS 7, snoring, vomited once. What about his airway before leaving?", sec: "presentation",
        teach: "Secure the airway before leaving if GCS is 8 or less or the airway is at risk; pass an NG tube if he is vomiting or ventilated. If no one can intubate safely: lateral position, suction, oxygen, and an escort with airway skills.",
        options: [
          { t: "Secure the airway (intubate, if skilled) and pass an NG tube before leaving", ok: true, why: "GCS 7 with vomiting on a winding 5-hour road makes airway loss and aspiration likely.", ref: "Chapter (expert opinion)" },
          { t: "Leave now and intubate if he gets worse on the way", ok: false, harm: 30, pit: "unsecured-airway", why: "Intubating in a moving ambulance is far harder; secure it before leaving." },
          { t: "Sit him upright for the journey", ok: false, harm: 15, why: "An unprotected airway needs securing, or the lateral position with suction if intubation is impossible." },
          { t: "No airway action: he is breathing", ok: false, harm: 25, pit: "unsecured-airway", why: "Snoring at GCS 7 is an airway at risk." }
        ] },
      { type: "choose", tag: "Before leaving", multi: true, q: "Complete the ABCDE checks. Select all that apply.", sec: "presentation",
        teach: "Before transfer: two IV cannulae, glucose check, spine immobilisation, keep warm, a urinary catheter for a long journey, and oxygen to the SpO₂ target. In head injury, avoid hypoxia and hypotension.",
        options: [
          { t: "Two IV cannulae", ok: true, why: "Two lines allow fluids and drugs if one fails on the road.", ref: "Chapter" },
          { t: "Spine immobilisation", ok: true, why: "A fall from a roof can injure the spine." },
          { t: "Keep him warm with blankets", ok: true, why: "Hypothermia is a common transfer adverse event." },
          { t: "Urinary catheter for the long journey", ok: true, why: "A catheter on a 5-hour journey allows fluid balance and avoids a full bladder." },
          { t: "Skip the checklist to leave sooner", ok: false, harm: 15, why: "Small problems become crises in a moving vehicle; complete the checklist first." }
        ] },
      { type: "choose", tag: "Oxygen", q: "He will need 10 L/min for 5 hours. How much oxygen must go with him?", sec: "invest",
        teach: "Oxygen for the journey = flow × minutes × 1.5: 10 L/min × 300 min × 1.5 = 4,500 L.",
        options: [
          { t: "4,500 L (10 × 300 × 1.5)", ok: true, why: "The 1.5 safety factor covers delays on a long mountain road.", ref: "Chapter (expert opinion)" },
          { t: "3,000 L (10 × 300)", ok: false, harm: 20, pit: "oxygen-short", why: "Without the 1.5 safety factor, any delay means oxygen runs out." },
          { t: "450 L", ok: false, harm: 30, pit: "oxygen-short", why: "That is a tenfold underestimate; it would run out within an hour." },
          { t: "One half-full cylinder is enough", ok: false, harm: 25, pit: "oxygen-short", why: "A half-empty cylinder is a classic cause of hypoxia on the way." }
        ] },
      { type: "choose", tag: "Escort", q: "Who goes with him?", sec: "conflicts",
        teach: "Match the escort to the patient's needs; a ventilated head injury needs someone with airway skills who sits where they can reach the airway.",
        options: [
          { t: "A clinician with airway skills, sitting within reach of the airway", ok: true, why: "He is intubated; only an escort with airway skills can manage a crisis.", ref: "Chapter (expert opinion)" },
          { t: "The most junior nurse, alone", ok: false, harm: 25, pit: "junior-alone", why: "The most junior staff alone cannot manage an airway crisis." },
          { t: "The driver only", ok: false, harm: 30, why: "A ventilated patient needs a skilled clinical escort." },
          { t: "A family member", ok: false, harm: 25, why: "Family cannot manage his airway or ventilation." }
        ] },
      { type: "choose", tag: "Phone", q: "Before departure you phone the receiving team. How do you hand over?", sec: "ddx",
        teach: "Use SBAR: Situation (who, what, why), Background, Assessment (vital signs and trends), Recommendation (what is needed, ETA). Send the letter, charts and results with him.",
        options: [
          { t: "SBAR: situation, background, assessment, recommendation with ETA; send letter, charts and results", ok: true, why: "A structured handover gives the receiving team what they need to prepare.", ref: "Wishaw; chapter" },
          { t: "A brief call: 'head injury coming'", ok: false, harm: 10, why: "Without trends and needs, the receiving team cannot prepare." },
          { t: "No documents: they will repeat everything", ok: false, harm: 10, why: "The letter, charts and results prevent repeated work and errors." },
          { t: "Call only after you arrive", ok: false, harm: 20, pit: "no-call", why: "Phone ahead before departure so a bed and team are ready." }
        ] },
      { type: "choose", tag: "On the road", multi: true, q: "Two hours in. What should be happening? Select all that apply.", sec: "manage",
        scene: "The road is winding and the ambulance is cold.",
        teach: "During transfer: observations every 15 minutes, recorded; stop the vehicle for procedures if needed; phone ahead if his condition changes.",
        options: [
          { t: "Observations every 15 minutes, written down", ok: true, why: "Regular recorded observations show trends early.", ref: "Chapter (expert opinion)" },
          { t: "Stop the vehicle for any procedure", ok: true, why: "Procedures are safer in a stationary vehicle." },
          { t: "Phone ahead if he changes", ok: true, why: "The receiving team can adjust its plan." },
          { t: "Stop monitoring once he looks settled", ok: false, harm: 15, why: "Monitoring continues: small problems become crises in transit." }
        ] },
      { type: "choose", tag: "Seizure", q: "He has a generalised seizure in the ambulance. What do you give?", sec: "drugs",
        teach: "Journey drugs: diazepam 10 mg IV or rectal for seizures; ondansetron 4 mg IV for vomiting; dextrose for hypoglycaemia (50% 50 mL in adults).",
        options: [
          { t: "Diazepam 10 mg IV, and check glucose", ok: true, why: "Diazepam 10 mg is the journey seizure dose; glucose is checked too.", ref: "Chapter" },
          { t: "Diazepam 100 mg IV", ok: false, harm: 30, why: "That is a tenfold overdose; the dose is 10 mg." },
          { t: "Ondansetron 4 mg", ok: false, harm: 10, why: "Ondansetron is for vomiting, not seizures." },
          { t: "Wait until arrival", ok: false, harm: 25, why: "A seizure in a head injury must be treated now." }
        ] },
      { type: "choose", tag: "Another patient", q: "A different patient: a pneumothorax from a crash is to be flown out by helicopter.", sec: "populations",
        teach: "Before flying, a pneumothorax must be drained; altitude lowers SpO₂.",
        options: [
          { t: "Insert a chest drain before the flight", ok: true, why: "An undrained pneumothorax can expand at altitude and become a tension.", ref: "Chapter (expert opinion)" },
          { t: "Fly first, drain on arrival", ok: false, harm: 25, why: "A pneumothorax must be drained before flying." },
          { t: "Give more oxygen instead of a drain", ok: false, harm: 20, why: "Oxygen does not prevent a pneumothorax expanding at altitude." },
          { t: "Cancel the transfer", ok: false, harm: 15, why: "He still needs the transfer: drain the pneumothorax first, then fly." }
        ] }
    ],
    debrief: "<ul><li>Senior decision; the receiving team accepts; phone ahead with SBAR.</li><li>Stabilise first: airway secured if GCS 8 or less, NG tube if vomiting, two cannulae, glucose, spine, warmth, catheter.</li><li>Oxygen = flow × minutes × 1.5 (10 L/min for 5 h = 4,500 L).</li><li>Escort with airway skills within reach; observations every 15 min; stop the vehicle for procedures.</li><li>Drain a pneumothorax before flying.</li></ul>"
  });

  /* ===================== 3. Resuscitation decision ===================== */
  add({
    id: "dnacpr-mongar-family", chapter: "resuscitation-decisions", chapterTitle: "Resuscitation decisions (CPR and DNACPR)",
    title: "They want everything done", teaser: "A frail man with spreading cancer has pneumonia. His sons want 'everything'. Would CPR help him — and what does a DNACPR decision really mean?", specialty: "Palliative care", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Honest Conversation", diagnosis: "CPR decision in advanced cancer with pneumonia",
    patient: "Man, 78 years", setting: "Regional referral hospital, medical ward",
    vitals: { Pulse: "104", BP: "102/64", RR: "24", SpO2: "91%" }, start: 60, target: 12, decay: { grace: 7, every: 4, drop: 3, why: "Without a decision, an arrest tonight would bring the default of CPR." },
    objectives: [
      { t: "Know the default and when CPR is unlikely to work", stages: [2, 3] },
      { t: "Discuss with the patient and family; respect a capable patient's choice", stages: [4, 5] },
      { t: "Keep treating: DNACPR is not 'do not treat'", stages: [6] },
      { t: "Document, communicate and review", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-treat", t: "Stopping antibiotics, fluids or symptom care because of DNACPR." },
      { id: "no-record", t: "An undocumented decision." },
      { id: "late", t: "Leaving the decision until the arrest." }
    ],
    intro: "<p>A <b>78-year-old man with metastatic prostate cancer</b>, frail and mostly bed-bound, is admitted with <b>pneumonia</b>. He is awake and can talk. His two sons tell the nurse they want <b>'everything done'</b>.</p>",
    stages: [
      { type: "history", q: "Find out.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ask him what matters to him", a: "<b>'I want to be comfortable, and I would like to die at home.'</b>", k: "key", min: 1, why: "The patient's wishes are central to the decision.", sec: "glance" },
        { t: "Check his capacity", a: "He understands, weighs and repeats back the information.", k: "key", min: 1, why: "A capable patient's refusal must be respected.", sec: "populations" },
        { t: "His illness and function", a: "Bone metastases, bed-bound for 2 months, weight loss.", k: "key", min: 1, why: "Advanced cancer and frailty make CPR unlikely to succeed.", sec: "overview" },
        { t: "His favourite food", a: "Ema datshi.", k: "low", min: 1, why: "Kind to know, but it does not inform the decision now.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "Crackles at the right base.", k: "key", why: "Pneumonia is treatable alongside a CPR decision.", sec: "drugs" },
        { t: "Pain", a: "Hip pain when moved.", k: "ok", why: "Symptoms need treating whatever the CPR decision.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Default", q: "No CPR decision has been recorded. If his heart stopped tonight, what would happen?", sec: "glance",
        teach: "Without a recorded decision, the presumption is to attempt CPR. That is why decisions should be made early, not at the arrest.",
        options: [
          { t: "The team would attempt CPR, because that is the default without a recorded decision", ok: true, why: "The presumption is to attempt CPR unless a decision is recorded.", ref: "BMA/RCUK/RCN 2016" },
          { t: "No CPR, because he has cancer", ok: false, harm: 15, why: "A diagnosis alone is not a decision; without one, CPR is attempted." },
          { t: "The nurse decides at the time", ok: false, harm: 15, pit: "late", why: "Decisions should be made early by a senior, not during an arrest." },
          { t: "The family decides at the time", ok: false, harm: 15, pit: "late", why: "Leaving it to the arrest means a rushed, uninformed choice." }
        ] },
      { type: "choose", tag: "Would it work?", q: "How likely is CPR to succeed for him?", sec: "patho",
        teach: "CPR is unlikely to succeed in advanced cancer, end-stage organ failure, multi-organ failure and frailty; survival after in-hospital CPR in advanced illness is very low.",
        options: [
          { t: "Very unlikely: advanced cancer and frailty mean very low survival after in-hospital CPR", ok: true, why: "Advanced cancer and frailty are the situations where CPR rarely succeeds.", ref: "Chapter (expert opinion)" },
          { t: "As likely as in anyone else", ok: false, harm: 10, why: "Survival after in-hospital CPR in advanced illness is very low." },
          { t: "Certain to succeed in hospital", ok: false, harm: 10, why: "CPR is not certain to succeed, least of all in advanced illness." },
          { t: "It cannot be judged at all", ok: false, harm: 5, why: "Advanced cancer and frailty allow a clear judgement that it is unlikely to work." }
        ] },
      { type: "choose", tag: "Family", q: "The sons insist on 'everything', including CPR.", sec: "conflicts",
        teach: "Clinicians are not obliged to give treatment that will not work. Explain the illness, the likely outcome of CPR and what care continues, and offer a second opinion.",
        options: [
          { t: "Explain the illness, why CPR would not work, and what care continues; offer a second opinion", ok: true, why: "Clinicians need not give futile treatment, but should explain and offer a second opinion.", ref: "Chapter (expert opinion); MDU" },
          { t: "Agree to CPR to avoid conflict", ok: false, harm: 15, why: "Clinicians are not obliged to give treatment that will not work." },
          { t: "Tell them it is not their business", ok: false, harm: 15, why: "Families usually expect to be consulted in Bhutan; explain with care." },
          { t: "Avoid the conversation", ok: false, harm: 15, pit: "late", why: "Avoiding it leaves the default of CPR and an unprepared family." }
        ] },
      { type: "choose", tag: "His wish", q: "He tells you clearly: 'I do not want my chest pressed if my heart stops.'", sec: "populations",
        teach: "Respect a refusal from a patient with capacity and record a DNACPR decision. If capacity is lacking, act in his best interests.",
        options: [
          { t: "Respect his refusal and record a DNACPR decision", ok: true, why: "A capable patient's refusal of CPR must be respected and recorded.", ref: "Chapter (expert opinion)" },
          { t: "Follow his sons' wishes instead", ok: false, harm: 20, why: "A capable patient's own refusal takes precedence." },
          { t: "Wait until he loses capacity, then ask the family", ok: false, harm: 15, why: "He can decide now; record it now." },
          { t: "Note it verbally to the nurse only", ok: false, harm: 15, pit: "no-record", why: "Undocumented decisions lead to CPR being given." }
        ] },
      { type: "choose", tag: "Treatment", multi: true, q: "DNACPR is recorded. What treatment continues? Select all that apply.", sec: "drugs",
        teach: "DNACPR means no CPR if the heart stops. It does not mean 'do not treat': antibiotics, fluids, oxygen and morphine for symptoms continue as appropriate. A ceiling of care (e.g. ward-based, no ICU) and comfort care are separate decisions.",
        options: [
          { t: "Antibiotics for the pneumonia", ok: true, why: "DNACPR does not stop treatment of a treatable infection.", ref: "Chapter" },
          { t: "Oxygen and fluids as appropriate", ok: true, why: "Supportive treatment continues after a DNACPR decision." },
          { t: "Morphine for pain and breathlessness", ok: true, why: "Symptom relief continues and matters most to him." },
          { t: "Stop all treatment now that he is DNACPR", ok: false, harm: 25, pit: "no-treat", why: "Confusing DNACPR with no treatment leads to undertreatment." }
        ] },
      { type: "choose", tag: "Record", q: "What must the note contain?", sec: "invest",
        teach: "Document who decided, who was involved, the reasons and a review date. Bhutan has no national DNACPR form; the senior doctor records it in the notes and it is communicated on transfer.",
        options: [
          { t: "Who decided, who was involved, the reasons, and a review date", ok: true, why: "Complete documentation lets every team act on the decision and review it.", ref: "Chapter; joint guidance" },
          { t: "Just 'DNR'", ok: false, harm: 10, pit: "no-record", why: "Without reasons, people involved and a review date, the decision is unsafe." },
          { t: "Nothing: Bhutan has no national form", ok: false, harm: 15, pit: "no-record", why: "Without a national form, the senior doctor records it in the notes." },
          { t: "Write it only on the nursing whiteboard", ok: false, harm: 10, why: "The decision belongs in the clinical notes and travels with transfers." }
        ] },
      { type: "choose", tag: "Review", q: "On day 4 his pneumonia has improved and he asks to go home.", sec: "followup",
        teach: "Review the decision when the patient improves or deteriorates, and communicate it on transfer or discharge. Many families in Bhutan prefer death at home.",
        options: [
          { t: "Review the decision with him, and send it with his discharge plan for home care", ok: true, why: "Decisions are reviewed on change and communicated when care moves.", ref: "Chapter; CQC" },
          { t: "Cancel the DNACPR automatically because he improved", ok: false, harm: 10, why: "Improvement triggers a review with him, not automatic cancellation." },
          { t: "Keep him in hospital until he dies", ok: false, harm: 15, why: "He wishes to go home; many prefer to die at home." },
          { t: "Discharge without telling the home team", ok: false, harm: 15, why: "The decision must be communicated when care is transferred." }
        ] }
    ],
    debrief: "<ul><li>Default without a recorded decision: attempt CPR — so decide early.</li><li>CPR rarely works in advanced cancer, organ failure or frailty; clinicians need not give futile treatment, but explain and offer a second opinion.</li><li>Respect a capable patient's refusal.</li><li>DNACPR is not 'do not treat': antibiotics, fluids, oxygen, morphine continue.</li><li>Record who, why, reasons and review date; communicate on transfer; review on change.</li></ul>"
  });

  /* ===================== 4. Consultant ward round: IV fluids ===================== */
  add({
    id: "fluids-round-trongsa", chapter: "iv-fluid-therapy", chapterTitle: "IV fluid therapy (adults and children)",
    title: "The fluid round", teaser: "Five patients, five drips — and one woman with a sodium of 124. A consultant ward round where every bag is a prescription.", specialty: "General medicine", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Five Rs", diagnosis: "IV fluid prescribing across a ward (NICE 5 Rs)",
    patient: "Five inpatients", setting: "District hospital, mixed ward",
    vitals: { Patients: "5 on IV fluids", "Lowest Na": "124", "Shocked": "1" }, start: 60, target: 72, decay: { grace: 67, every: 5, drop: 4, why: "The shocked man and the hyponatraemic woman worsen while the round stalls." },
    objectives: [
      { t: "Resuscitate with the right bolus in adults and children", stages: [3, 4] },
      { t: "Prescribe maintenance by weight, with the right fluid", stages: [5, 6, 7] },
      { t: "Recognise hyponatraemia and overload from fluids", stages: [8, 9] },
      { t: "Give potassium safely and reassess every day", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "three-litres", t: "'3 litres a day' for everyone, whatever their size." },
      { id: "hypotonic-child", t: "Hypotonic fluids in children." },
      { id: "kcl-bolus", t: "Undiluted or fast potassium chloride." },
      { id: "dextrose-resus", t: "5% dextrose for resuscitation." }
    ],
    intro: "<p>You lead the morning round. <b>Five patients are on IV fluids</b>, several on '3 litres a day' written days ago. One post-operative woman's sodium is <b>124</b>.</p>",
    stages: [
      { type: "history", q: "Review each patient's chart.", hint: "Each step takes about 1 minute.", items: [
        { t: "Can each patient drink?", a: "Two are now drinking well but still on drips.", k: "key", min: 1, why: "The first question: does the patient still need IV fluids at all?", sec: "flows" },
        { t: "Fluid balance charts and weights", a: "Charts incomplete for two patients.", k: "key", min: 1, why: "Everyone on IV fluids needs a fluid balance chart.", sec: "invest" },
        { t: "What fluid each patient is getting", a: "Post-op woman: <b>4 L of 5% dextrose in 24 h</b>.", k: "key", min: 1, why: "Hypotonic fluid in large volumes causes hyponatraemia.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "U&E and glucose for all on IV fluids", tier: 2, tat: 60, a: "Post-op woman <b>Na 124</b>; one man K 3.1.", k: "key", why: "U&E before starting and at least daily for everyone on IV fluids.", sec: "invest" },
        { t: "CT abdomen for everyone", tier: 3, tat: 120, a: "Not indicated.", k: "low", why: "Imaging does not guide fluid prescribing.", sec: "invest" }
      ] },
      { type: "choose", tag: "Five Rs", q: "Which framework guides every fluid prescription?", sec: "overview",
        teach: "NICE's 5 Rs: Resuscitation, Routine maintenance, Replacement, Redistribution, Reassessment. Choose the R, then prescribe type, volume and rate, and review within 24 hours.",
        options: [
          { t: "The 5 Rs: resuscitation, routine maintenance, replacement, redistribution, reassessment", ok: true, why: "Naming the R for each patient decides the type, volume and rate.", ref: "NICE CG174" },
          { t: "3 litres a day for everyone", ok: false, harm: 15, pit: "three-litres", why: "A fixed 3 L overloads small and frail patients; prescribe by weight." },
          { t: "Whatever was written on admission", ok: false, harm: 10, why: "Fluids are reviewed within 24 hours, not left running." },
          { t: "Keep everyone on IV until discharge", ok: false, harm: 10, why: "IV fluids stop as soon as oral intake is adequate." }
        ] },
      { type: "choose", tag: "Shocked adult", q: "A man with sepsis: BP 86/50, capillary refill 4 s, cold hands. What bolus?", sec: "glance",
        teach: "Adult resuscitation: 500 mL crystalloid (Ringer's lactate or 0.9% saline) over less than 15 minutes, then reassess. Hypovolaemia signs: SBP under 90, CRT over 2 s, cold peripheries, RR over 20, NEWS 5 or more.",
        options: [
          { t: "500 mL crystalloid (Ringer's lactate or 0.9% saline) quickly, then reassess", ok: true, why: "SBP under 90 with slow refill and cold hands means resuscitation with a 500 mL bolus.", ref: "NICE CG174" },
          { t: "500 mL 5% dextrose", ok: false, harm: 20, pit: "dextrose-resus", why: "5% dextrose is free water and is never used for resuscitation." },
          { t: "Maintenance at 80 mL/hour", ok: false, harm: 15, why: "He is shocked and needs a resuscitation bolus, not maintenance." },
          { t: "5 litres over 10 minutes", ok: false, harm: 25, why: "Give 500 mL and reassess; huge volumes cause overload." }
        ] },
      { type: "choose", tag: "Shocked child", q: "A 20 kg child with gastroenteritis is shocked. What bolus?", sec: "conflicts",
        teach: "Children: a 10 mL/kg bolus of isotonic crystalloid, then reassess (NICE NG29 replaced the old 20 mL/kg). Severe malnutrition uses a different protocol.",
        options: [
          { t: "200 mL (10 mL/kg) isotonic crystalloid, then reassess", ok: true, why: "NICE NG29 gives 10 mL/kg (200 mL for 20 kg) and reassessment.", ref: "NICE NG29" },
          { t: "2,000 mL", ok: false, harm: 30, why: "That is a tenfold overdose: 10 mL/kg for 20 kg is 200 mL." },
          { t: "200 mL of 0.18% saline", ok: false, harm: 20, pit: "hypotonic-child", why: "Hypotonic fluids in children cause hyponatraemic encephalopathy." },
          { t: "Oral fluids only", ok: false, harm: 20, why: "A shocked child needs an IV bolus." }
        ] },
      { type: "choose", tag: "Adult maintenance", q: "A 70 kg man is nil by mouth after surgery, not shocked. What maintenance?", sec: "manage",
        teach: "Adult maintenance: 25–30 mL/kg/day water with about 1 mmol/kg/day of sodium, potassium and chloride and 50–100 g glucose. Example for 70 kg: about 2 L/day of 5% dextrose/0.45% saline with 20 mmol KCl per litre.",
        options: [
          { t: "About 2 L/day (25–30 mL/kg) of 5% dextrose/0.45% saline with 20 mmol KCl per litre", ok: true, why: "25–30 mL/kg for 70 kg is 1,750–2,100 mL, with sodium, potassium and glucose.", ref: "NICE CG174" },
          { t: "3 L/day, because that is standard", ok: false, harm: 10, pit: "three-litres", why: "Maintenance is by weight, not a fixed 3 L." },
          { t: "2 L/day of 5% dextrose only", ok: false, harm: 15, why: "Dextrose alone gives no sodium or potassium and causes hyponatraemia." },
          { t: "200 mL/day", ok: false, harm: 20, why: "That is a tenfold underestimate of his daily needs." }
        ] },
      { type: "choose", tag: "Child maintenance", q: "A 25 kg child with meningitis needs maintenance fluid.", sec: "scenarios",
        teach: "Holliday–Segar: 100 mL/kg for the first 10 kg, 50 mL/kg for the next 10 kg, 20 mL/kg after that (25 kg = 1,000 + 500 + 100 = 1,600 mL/day). Use isotonic fluid with dextrose, and restrict to 50–80% if there is a risk of raised ADH (as in meningitis).",
        options: [
          { t: "Isotonic fluid with dextrose, restricted to 50–80% of 1,600 mL/day", ok: true, why: "Meningitis raises ADH risk, so isotonic fluid is restricted to 50–80%.", ref: "NICE NG29" },
          { t: "Full 1,600 mL/day of 0.18% saline", ok: false, harm: 25, pit: "hypotonic-child", why: "Hypotonic fluid with raised ADH risk causes hyponatraemia." },
          { t: "2,500 mL/day (100 mL/kg)", ok: false, harm: 20, why: "100 mL/kg applies only to the first 10 kg." },
          { t: "No fluids", ok: false, harm: 15, why: "He still needs fluid, restricted and isotonic." }
        ] },
      { type: "choose", tag: "Frail patient", q: "An 80-year-old woman (50 kg) with heart failure is nil by mouth.", sec: "populations",
        teach: "Older or frail patients and those with renal or cardiac disease: 20–25 mL/kg/day, with daily weights. Use ideal body weight in obesity.",
        options: [
          { t: "20–25 mL/kg/day (1,000–1,250 mL) with daily weights", ok: true, why: "Frail patients with heart failure need less fluid to avoid overload.", ref: "NICE CG174" },
          { t: "3 L/day", ok: false, harm: 20, pit: "three-litres", why: "3 L would overload a 50 kg woman with heart failure." },
          { t: "500 mL boluses until she looks pink", ok: false, harm: 20, why: "She is not shocked; boluses risk pulmonary oedema." },
          { t: "No weights needed", ok: false, harm: 10, why: "Daily weights detect fluid overload early." }
        ] },
      { type: "choose", tag: "Sodium 124", q: "The post-op woman had 4 L of 5% dextrose in 24 hours. Na 124.", sec: "complications",
        teach: "Large volumes of hypotonic fluid cause hyponatraemia: stop the hypotonic fluid and manage the sodium (see the sodium chapter).",
        options: [
          { t: "Stop the 5% dextrose: this is hyponatraemia from hypotonic fluid", ok: true, why: "Four litres of free water in 24 hours explains a sodium of 124.", ref: "NICE CG174" },
          { t: "Continue the same fluid and recheck next week", ok: false, harm: 25, why: "More hypotonic fluid will lower her sodium further." },
          { t: "Add more 5% dextrose for hydration", ok: false, harm: 30, why: "More free water worsens hyponatraemia." },
          { t: "It is a lab error; ignore it", ok: false, harm: 20, why: "Her fluid chart explains the result." }
        ] },
      { type: "choose", tag: "Overload", q: "A man on '3 L a day' now has ankle oedema, crackles and a raised JVP.", sec: "presentation",
        teach: "Overload signs: oedema, crackles, raised JVP, weight gain. Reduce or stop IV fluid and review; prescribe by weight.",
        options: [
          { t: "Fluid overload: stop or reduce the IV fluid and reassess", ok: true, why: "Oedema, crackles and a raised JVP are signs of overload from fixed volumes.", ref: "NICE CG174" },
          { t: "Give another litre: he looks puffy because he is dry", ok: false, harm: 25, why: "These are signs of overload; more fluid causes pulmonary oedema." },
          { t: "Ignore it: oedema is normal on a drip", ok: false, harm: 15, why: "Oedema with crackles is a complication, not normal." },
          { t: "Switch to 5% dextrose", ok: false, harm: 15, why: "Changing the fluid does not fix overload." }
        ] },
      { type: "choose", tag: "Potassium", q: "The man with K 3.1 needs potassium. How do you give it on a general ward?", sec: "manage",
        teach: "Potassium chloride 15% is added to bags only, never given undiluted or as a bolus: maximum 40 mmol/L peripherally, and no more than 10 mmol/h without cardiac monitoring.",
        options: [
          { t: "Added to a bag: no more than 40 mmol/L peripherally, at 10 mmol/h or less", ok: true, why: "Diluted, slow potassium is safe on a ward without cardiac monitoring.", ref: "Chapter (expert opinion); Bhutan NEML 2025" },
          { t: "20 mmol KCl as an IV push", ok: false, harm: 40, pit: "kcl-bolus", why: "Undiluted KCl as a bolus can stop the heart; never give it." },
          { t: "40 mmol in 100 mL over 30 minutes on the ward", ok: false, harm: 30, pit: "kcl-bolus", why: "That is far above 10 mmol/h without monitoring." },
          { t: "No potassium: 3.1 will correct itself", ok: false, harm: 10, why: "Missed hypokalaemia is a known complication of IV fluids." }
        ] },
      { type: "choose", tag: "Reassess", multi: true, q: "What happens every day for patients on IV fluids? Select all that apply.", sec: "followup",
        teach: "Reassess daily: clinical review, U&E, fluid balance and weight; stop IV fluids as soon as oral intake is adequate.",
        options: [
          { t: "Daily clinical review and U&E", ok: true, why: "Daily U&E catches hyponatraemia and hypokalaemia early.", ref: "NICE CG174" },
          { t: "Fluid balance chart for everyone on IV fluids", ok: true, why: "Balance charts show overload and losses." },
          { t: "Stop IV fluids once they can drink enough", ok: true, why: "The two patients drinking well no longer need drips." },
          { t: "Leave stable drips running for a week", ok: false, harm: 10, why: "Fluids are reviewed every day, not left running." }
        ] }
    ],
    debrief: "<ul><li>Name the R: resuscitation, maintenance, replacement, redistribution, reassessment.</li><li>Bolus: adults 500 mL crystalloid; children 10 mL/kg isotonic; never 5% dextrose.</li><li>Maintenance by weight: adults 25–30 mL/kg/day (frail 20–25); children Holliday–Segar, isotonic, restricted 50–80% with ADH risk.</li><li>Hypotonic fluid → hyponatraemia; fixed 3 L → overload.</li><li>KCl in bags only: 40 mmol/L, 10 mmol/h without monitoring. U&E daily; stop when drinking.</li></ul>"
  });
})();
