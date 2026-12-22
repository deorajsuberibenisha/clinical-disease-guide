/* Clinical Quest cases, set 293 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — emergency systems.
   A mass-casualty drill that falls apart (declare early, a commander who stays free, START at the door, tags and a
   log, family point, 112 support, yearly drills), a referral audit with oxygen running out and juniors sent alone
   (senior decision, acceptance, checklist, skilled escort, 15-minute observations, SBAR), a resuscitation audit (100–
   120/min, 5–6 cm, pauses under 10 s, no pulse check after a shock, adrenaline and amiodarone timing, no routine
   calcium or bicarbonate), a sepsis bundle audit (NEWS ≥5, antibiotic within the hour in the ED, noradrenaline not
   dopamine, full day-1 doses) and a trauma death review (TXA within 3 h, blood before saline, permissive BP, binder at
   the trochanters, warmth). Every finding, threshold and dose is taken from the named chapter. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. MCI plan ===================== */
  add({
    id: "hod-mci-drill-bus-40-commander-tags", chapter: "mass-casualty-triage", chapterTitle: "Mass casualty incidents and triage",
    title: "The drill that fell apart", teaser: "Your district hospital (40 beds) ran a mock bus-crash drill with 40 'casualties'. Every senior doctor rushed to the sickest patients, nobody was in charge, casualties were treated at the door instead of sorted, three 'patients' were lost, and relatives filled the emergency room. You must rewrite the mass casualty plan.", specialty: "Emergency medicine / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "The Commander Stays Free", diagnosis: "Failed mass casualty response: no command, no sorting, no tracking",
    patient: "A district hospital's mass casualty plan", setting: "District hospital",
    vitals: { Casualties: "40 (drill)", Beds: "40", "Lost patients": "3", Commander: "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Until the plan works, a real crash on the highway would cost lives." },
    objectives: [
      { t: "Command and declaration", stages: [3, 4] },
      { t: "Triage that sorts", stages: [5, 6] },
      { t: "Tracking, families and staff", stages: [7] }
    ],
    pitfalls: [
      { id: "nocommand", t: "No single leader, or the leader doing clinical work." },
      { id: "treat", t: "Treating during triage instead of sorting." }
    ],
    intro: "<p><b>A mass casualty drill that failed</b>: no commander, treatment at the door, lost patients.</p>",
    stages: [
      { type: "history", q: "Debrief the drill.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who declared the incident and when?", a: "<b>No formal declaration; extra staff called 50 minutes in.</b>", k: "key", min: 1, why: "Declaring early activates the plan and calls staff.", sec: "glance" },
        { t: "What happened at the door?", a: "<b>Each casualty was fully examined and treated at the entrance; queue outside.</b>", k: "key", min: 1, why: "Treating during triage delays sorting everyone else.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk the route.", hint: "Each step takes about 1 minute.", items: [
        { t: "Areas, tags and log", a: "<b>No marked red, yellow or green areas; no triage tags; no casualty log; relatives in the resuscitation room.</b>", k: "key", min: 1, why: "Zones, tags and a log prevent lost patients and chaos.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drill times", tier: 1, tat: 60, a: "<b>Median 22 minutes from arrival to triage colour; 3 casualties never logged.</b>", k: "key", why: "Measured times show where the plan fails.", sec: "glance" }
      ] },
      { type: "choose", tag: "Declare", q: "What is the first step in the new plan?", sec: "glance",
        teach: "Declare the incident early and activate the hospital plan; one leader (command). Coordinate with the Health Help Centre (112) and the national emergency operations system for helicopter and ambulance transfer.",
        options: [
          { t: "Declare a mass casualty incident early, activate the plan, call in staff and inform 112 for regional support", ok: true, why: "Early declaration mobilises staff and transport before the hospital is swamped.", ref: "WHO MC-IITT; mass-casualty-triage chapter" },
          { t: "Wait until the emergency room is full before declaring", ok: false, harm: 15, why: "Late declaration loses the time needed to prepare." },
          { t: "Let each doctor decide whether it is a major incident", ok: false, harm: 15, pit: "nocommand", why: "One leader declares; scattered decisions cause chaos." },
          { t: "Close the hospital gates", ok: false, harm: 15, why: "Casualties need to be received and sorted." }
        ] },
      { type: "choose", tag: "Command", q: "Where should the senior doctor in charge be?", sec: "pearls",
        teach: "Senior doctors all in the red zone means no leadership — the commander stays free of clinical work.",
        options: [
          { t: "A named incident commander who stays free of hands-on care and directs staff, beds and transfers", ok: true, why: "A free commander sees the whole picture and allocates resources.", ref: "mass-casualty-triage chapter (pearls)" },
          { t: "Every senior doctor in the red zone resuscitating", ok: false, harm: 20, pit: "nocommand", why: "With no one in charge, sorting and transfers stall." },
          { t: "The commander intubates the worst patient", ok: false, harm: 15, pit: "nocommand", why: "Clinical work takes the commander away from command." },
          { t: "No commander — teams self-organise", ok: false, harm: 15, pit: "nocommand", why: "Self-organising teams failed in the drill." }
        ] },
      { type: "choose", tag: "Sieve", q: "How should triage at the door work?", sec: "glance",
        teach: "Sieve into red (immediate), yellow (delayed), green (minor), black (dead/expectant): START uses walking, breathing, respiratory rate, perfusion and commands. During triage, only life-saving interventions: open airway, tourniquet/pressure, recovery position. Re-triage repeatedly.",
        options: [
          { t: "Rapid START sieve into red, yellow, green and black, with only life-saving actions at the door and repeated re-triage", ok: true, why: "Sorting first gets the right patient to the right care fastest.", ref: "START; WHO MC-IITT" },
          { t: "Full examination and treatment of each patient at the door", ok: false, harm: 20, pit: "treat", why: "That is why the queue formed outside." },
          { t: "First come, first served", ok: false, harm: 15, pit: "treat", why: "Arrival order ignores who is most at risk." },
          { t: "Triage once and never repeat", ok: false, harm: 10, why: "Patients change; re-triage is needed." }
        ] },
      { type: "choose", tag: "Areas", multi: true, q: "Zone plan — select all.", sec: "manage",
        teach: "Red: ABCDE, damage-control resuscitation, theatre. Yellow: analgesia, splints, re-triage. Green: separate area, first aid, tetanus. Transfer by priority and destination capability. TXA 1 g within 3 h for bleeding trauma.",
        options: [
          { t: "Red area for immediate resuscitation and theatre", ok: true, why: "The sickest need staff and theatre first.", ref: "mass-casualty-triage chapter" },
          { t: "Yellow area with analgesia, splints and regular re-triage", ok: true, why: "Delayed patients can deteriorate and need rechecking.", ref: "mass-casualty-triage chapter" },
          { t: "Separate green area for minor injuries, first aid and tetanus", ok: true, why: "Keeping walking wounded apart frees the emergency room.", ref: "mass-casualty-triage chapter" },
          { t: "Put all patients in one room for easy access", ok: false, harm: 15, pit: "treat", why: "Mixing all priorities recreates the chaos." }
        ] },
      { type: "choose", tag: "Tracking", q: "Families, tracking and staff — what else goes in the plan?", sec: "pearls",
        teach: "No patient tracking causes lost patients and distressed families — use tags and a log. Relatives crowd the ED: family information point, security. Staff welfare, debrief, psychological first aid. Drill the plan yearly.",
        options: [
          { t: "Triage tags and a casualty log, a family information point with security, staff debrief and a yearly drill", ok: true, why: "Tracking prevents lost patients; families and staff need support.", ref: "mass-casualty-triage chapter" },
          { t: "Let families search the wards for their relatives", ok: false, harm: 15, why: "This crowds clinical areas and distresses families." },
          { t: "No debrief — staff should move on", ok: false, harm: 10, why: "Debrief and psychological first aid protect staff." },
          { t: "Drill once every ten years", ok: false, harm: 10, why: "Plans need yearly drills to stay usable." }
        ] }
    ],
    debrief: `<ul><li><b>Declare early</b>, activate the plan, call staff and 112 for regional support.</li>
      <li><b>One commander who stays free</b> of hands-on care.</li>
      <li>START sieve: red, yellow, green, black; <b>only life-saving actions</b> during triage; re-triage often.</li>
      <li>Zones, tags and a log, family information point, staff debrief, yearly drill.</li></ul>`
  });

  /* ===================== 2. Transfer audit ===================== */
  add({
    id: "hod-transfer-audit-oxygen-junior-escort-sbar", chapter: "safe-transfer", chapterTitle: "Safe referral and transfer of sick patients",
    title: "The oxygen ran out at Dochula", teaser: "Three adverse events in three months on referrals to Thimphu: a COPD patient's oxygen ran out on the road, a GCS 7 head injury aspirated with only a junior nurse on board, and a woman with PPH arrived to find no bed because nobody phoned ahead. You review transfer practice.", specialty: "Emergency medicine / Leadership", hue: 230, level: 3, diff: 5, band: 7,
    badge: "Phone Ahead, Fill the Cylinder", diagnosis: "Unsafe inter-hospital transfers (no checklist, wrong escort, no acceptance)",
    patient: "A hospital's referral system", setting: "District hospital",
    vitals: { "Adverse events": "3 in 3 months", Checklist: "none", "Phone ahead": "rare", Escort: "most junior on duty" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every unsafe transfer risks death on a long mountain road." },
    objectives: [
      { t: "Decide and accept", stages: [3] },
      { t: "Stabilise and prepare", stages: [4, 5] },
      { t: "Escort, journey and audit", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "junior", t: "The wrong escort or an unprepared patient." },
      { id: "nocall", t: "No call to the receiving hospital." }
    ],
    intro: "<p><b>Three transfer disasters</b>: oxygen out, aspiration with a junior escort, no bed on arrival.</p>",
    stages: [
      { type: "history", q: "Review the three events.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who decided and who was told?", a: "<b>Junior doctors decided alone at night; the receiving hospital was phoned in 1 of 3.</b>", k: "key", min: 1, why: "Senior decision and acceptance by the receiving team are standards.", sec: "glance" },
        { t: "Preparation before leaving", a: "<b>Half-full oxygen cylinder for a 6-hour journey; head-injury airway not secured; no glucose check.</b>", k: "key", min: 1, why: "Secure the airway, take enough oxygen, check glucose before leaving.", sec: "glance" }
      ] },
      { type: "exam", q: "Inspect the ambulance.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment and seating", a: "<b>No portable suction; escort seat behind the stretcher, out of reach of the airway.</b>", k: "key", min: 1, why: "The escort must reach the airway; suction is essential.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Transfers in the last 6 months", tier: 1, tat: 60, a: "<b>64 transfers; checklist used in 0; observations recorded in 9.</b>", k: "key", why: "Audit shows a system failure, not bad luck.", sec: "manage" }
      ] },
      { type: "choose", tag: "Decide", q: "Who decides and what must happen before departure?", sec: "glance",
        teach: "The decision to transfer a critically ill patient should be made at senior/consultant level. Phone the receiving hospital before departure; the receiving team accepts.",
        options: [
          { t: "A senior decision, and the receiving team phoned and accepting before the patient leaves", ok: true, why: "Senior judgement and a confirmed bed prevent wasted or dangerous journeys.", ref: "Wales 2024; Wishaw" },
          { t: "Any doctor can send any patient without calling ahead", ok: false, harm: 20, pit: "nocall", why: "That led to the woman with PPH arriving with no bed." },
          { t: "Call the receiving hospital after arrival", ok: false, harm: 15, pit: "nocall", why: "Calling after arrival is too late to prepare." },
          { t: "Only transfer patients who are already stable", ok: false, harm: 15, why: "Critically ill patients often need transfer; they need stabilising, not refusing." }
        ] },
      { type: "choose", tag: "Prepare", multi: true, q: "Pre-departure checklist — select all.", sec: "scenarios",
        teach: "Stabilise ABCDE first; secure the airway before leaving (GCS 7 head injury 5 h by road: intubate if skilled, else lateral, suction, oxygen, escort with airway skills); take enough oxygen (calculate); check glucose; PPH: uterotonics, compression, blood, call ahead, fluids running.",
        options: [
          { t: "Secure the airway before leaving if GCS is low and someone is skilled", ok: true, why: "Nobody can intubate in a moving ambulance on a hairpin bend.", ref: "safe-transfer chapter" },
          { t: "Calculate oxygen for the whole journey with a reserve", ok: true, why: "A half-full cylinder ran out on the road.", ref: "safe-transfer chapter (pearls)" },
          { t: "Check glucose and send notes, results and drugs with the patient", ok: true, why: "Hypoglycaemia en route is preventable; the receiving team needs the record.", ref: "safe-transfer chapter" },
          { t: "Leave quickly and sort the airway on the way", ok: false, harm: 20, pit: "junior", why: "Airway crises on the road are often unmanageable." }
        ] },
      { type: "choose", tag: "Drugs", q: "Which drugs go in the transfer pack?", sec: "drugs",
        teach: "Transfer drugs: ondansetron 4 mg IV (vomiting), diazepam 10 mg IV/rectal (seizure), dextrose (10% 2–5 mL/kg children; 50% 50 mL adults), morphine titrated, midazolam for ventilated patients. Long winding roads mean vomiting, aspiration, hypothermia.",
        options: [
          { t: "Ondansetron, diazepam, dextrose, morphine and sedation for ventilated patients", ok: true, why: "These cover vomiting, seizures, hypoglycaemia, pain and sedation on long roads.", ref: "safe-transfer chapter" },
          { t: "No drugs — the receiving hospital will treat", ok: false, harm: 15, pit: "junior", why: "Hours of road travel need treatment on the way." },
          { t: "Only paracetamol", ok: false, harm: 10, why: "Seizures, vomiting and hypoglycaemia need specific drugs." },
          { t: "Diazepam 100 mg IV", ok: false, harm: 20, why: "That is tenfold the 10 mg diazepam dose." }
        ] },
      { type: "choose", tag: "Escort", q: "Who escorts and how is the journey run?", sec: "manage",
        teach: "Match the escort to the patient's needs; never send the most junior alone. Observations every 15 min, recorded; escort sits where they can reach the airway; stop the vehicle for procedures; phone ahead if condition changes; structured handover (SBAR).",
        options: [
          { t: "An escort with the right skills, sitting by the airway, 15-minute observations, phoning ahead if things change, and SBAR handover", ok: true, why: "Skilled escorts and monitoring catch problems early.", ref: "safe-transfer chapter; Wishaw" },
          { t: "The most junior staff member alone", ok: false, harm: 20, pit: "junior", why: "Juniors cannot manage crises alone on the road." },
          { t: "The driver monitors the patient", ok: false, harm: 20, pit: "junior", why: "The driver must concentrate on driving the road safely." },
          { t: "No observations until arrival", ok: false, harm: 15, why: "Deterioration goes unnoticed." }
        ] },
      { type: "choose", tag: "Audit", q: "How will you keep transfers safe?", sec: "manage",
        teach: "Audit transfers and adverse events. Weather grounds helicopter: road transfer with stabilisation and telephone advice. Coordinate through 112.",
        options: [
          { t: "Use a checklist for every transfer and audit adverse events every quarter, feeding back to staff", ok: true, why: "Checklists and audit make safety routine.", ref: "safe-transfer chapter" },
          { t: "Review only transfers where the patient died", ok: false, harm: 10, why: "Near-misses teach as much as deaths." },
          { t: "Stop all referrals", ok: false, harm: 20, why: "Patients need higher care; transfers must be safe, not stopped." },
          { t: "Rely on helicopters only", ok: false, harm: 10, why: "Weather often grounds helicopters; road transfers must be safe too." }
        ] }
    ],
    debrief: `<ul><li><b>Senior decision</b>; receiving team <b>accepts before departure</b> — phone ahead.</li>
      <li>Stabilise ABCDE; <b>secure the airway before leaving</b>; calculate oxygen; check glucose.</li>
      <li>Skilled escort by the airway; observations every 15 min; drugs for vomiting, seizures, hypoglycaemia, pain.</li>
      <li>SBAR handover; checklist every time; audit adverse events.</li></ul>`
  });

  /* ===================== 3. Resuscitation audit ===================== */
  add({
    id: "hod-cpr-audit-pauses-pulse-after-shock", chapter: "arrest-adult", chapterTitle: "Cardiac Arrest & Choking — Adults",
    title: "Long pauses and routine bicarbonate", teaser: "You review 12 in-hospital cardiac arrests. Compressions paused for 30–40 seconds for pulse checks and intubation, pulses were checked straight after shocks, calcium and bicarbonate were given in every arrest, and the OPD has no defibrillator. Only one patient survived.", specialty: "Emergency medicine / Leadership", hue: 355, level: 3, diff: 5, band: 7,
    badge: "Push Hard, Pause Short", diagnosis: "Poor-quality in-hospital resuscitation (pauses, sequence, routine drugs, no defibrillator)",
    patient: "A hospital resuscitation service", setting: "District hospital",
    vitals: { Arrests: "12", Survivors: "1", "Longest pause": "40 s", "OPD defibrillator": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each arrest with poor CPR and late shocks loses survivors." },
    objectives: [
      { t: "CPR quality", stages: [3, 4] },
      { t: "Shock and drug sequence", stages: [5, 6] },
      { t: "Equipment and training", stages: [7] }
    ],
    pitfalls: [
      { id: "pause", t: "Long or badly timed pauses in compressions." },
      { id: "drugs", t: "Routine or wrongly timed drugs." }
    ],
    intro: "<p><b>An arrest audit</b>: long pauses, pulse checks after shocks, routine calcium and bicarbonate.</p>",
    stages: [
      { type: "history", q: "Review the records.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pauses and pulse checks", a: "<b>Pulse checks 20–30 s; 40 s pause to intubate; pulse checked immediately after each shock.</b>", k: "key", min: 1, why: "Long pauses and checking after shocks lose coronary pressure.", sec: "pearls" },
        { t: "Drugs given", a: "<b>Calcium gluconate and sodium bicarbonate in all 12; adrenaline timing varied; amiodarone rarely.</b>", k: "key", min: 1, why: "Routine calcium and bicarbonate give no benefit.", sec: "drugs" }
      ] },
      { type: "exam", q: "Check the crash trolleys.", hint: "Each step takes about 1 minute.", items: [
        { t: "Defibrillator, airway, drugs", a: "<b>Defibrillator only in the ED; supraglottic airways absent; amiodarone expired on one trolley.</b>", k: "key", min: 1, why: "Early shocks need defibrillators where arrests happen.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Time to first shock in VF arrests", tier: 1, tat: 60, a: "<b>Median 9 minutes.</b>", k: "key", why: "Each minute without a shock costs survival.", sec: "glance" }
      ] },
      { type: "choose", tag: "Quality", multi: true, q: "CPR quality standards — select all.", sec: "staging",
        teach: "Rate 100–120/min; depth 5–6 cm on the lower half of the sternum; full recoil; 30:2 without an advanced airway; pauses as short as possible (pulse/rhythm check no more than 10 s); change compressor about every 2 minutes.",
        options: [
          { t: "100–120 compressions a minute at 5–6 cm with full recoil", ok: true, why: "Adequate rate and depth produce blood flow.", ref: "ERC 2025; AHA 2025" },
          { t: "Pulse or rhythm checks of no more than 10 seconds", ok: true, why: "There is no perfusion while you search.", ref: "ERC 2025" },
          { t: "Change the compressor about every 2 minutes", ok: true, why: "Fatigue makes compressions shallow.", ref: "ERC 2025; AHA 2025" },
          { t: "Pause compressions for 40 seconds to intubate", ok: false, harm: 15, pit: "pause", why: "Intubate only if skilled with a pause under 5 seconds; use bag-mask or a supraglottic airway first." }
        ] },
      { type: "choose", tag: "After shock", q: "What happens straight after a shock?", sec: "manage",
        teach: "VF/pVT: shock, then CPR for 2 minutes at once without checking the pulse; rhythm check after 2 minutes.",
        options: [
          { t: "Resume compressions immediately for 2 minutes, then check rhythm", ok: true, why: "The heart pumps poorly right after a shock; compressions restore coronary pressure.", ref: "ERC 2025; AHA 2025" },
          { t: "Check the pulse for 30 seconds", ok: false, harm: 15, pit: "pause", why: "Checking after a shock loses coronary pressure." },
          { t: "Shock again immediately three times every cycle", ok: false, harm: 10, pit: "pause", why: "Stacked shocks are only for witnessed, monitored VF." },
          { t: "Give calcium before restarting CPR", ok: false, harm: 15, pit: "drugs", why: "Drugs never delay CPR; calcium is not routine." }
        ] },
      { type: "choose", tag: "Drugs", q: "Drug timing in VF?", sec: "drugs",
        teach: "Adrenaline 1 mg IV/IO: non-shockable at once; shockable after the 3rd shock (ERC), then every 3–5 min. Amiodarone 300 mg after the 3rd shock (2 Bhutan ampoules of 150 mg/3 mL = 6 mL), 150 mg after the 5th. No routine calcium, bicarbonate, magnesium or steroids; no drugs down the tracheal tube.",
        options: [
          { t: "Adrenaline 1 mg and amiodarone 300 mg (two 3 mL ampoules) after the 3rd shock; adrenaline every 3–5 min; amiodarone 150 mg after the 5th", ok: true, why: "This is the ERC 2025 sequence; drugs come second to compressions and shocks.", ref: "ERC 2025" },
          { t: "Calcium and bicarbonate in every arrest", ok: false, harm: 15, pit: "drugs", why: "Neither improves survival routinely." },
          { t: "Adrenaline 10 mg", ok: false, harm: 20, pit: "drugs", why: "High-dose adrenaline brings no benefit; the dose is 1 mg." },
          { t: "Adrenaline down the tracheal tube", ok: false, harm: 10, pit: "drugs", why: "Tracheal drugs were removed in AHA 2025." }
        ] },
      { type: "choose", tag: "Calcium", q: "When IS calcium or bicarbonate indicated?", sec: "drugs",
        teach: "Calcium gluconate 10% 30 mL: only hyperkalaemia, hypocalcaemia or calcium-channel-blocker overdose. Sodium bicarbonate 50 mmol: hyperkalaemic arrest, tricyclic overdose. Magnesium 2 g: torsades, hypomagnesaemia.",
        options: [
          { t: "Calcium for hyperkalaemia, hypocalcaemia or calcium-channel-blocker overdose; bicarbonate for hyperkalaemic arrest or tricyclic overdose", ok: true, why: "These are the specific indications; otherwise they don't help.", ref: "ERC 2025; AHA 2025" },
          { t: "In every arrest lasting over 10 minutes", ok: false, harm: 15, pit: "drugs", why: "Duration is not an indication." },
          { t: "Never under any circumstances", ok: false, harm: 10, why: "They help in specific causes like hyperkalaemia." },
          { t: "Whenever the patient is acidotic", ok: false, harm: 10, pit: "drugs", why: "Routine bicarbonate for acidosis does not improve survival." }
        ] },
      { type: "choose", tag: "System", q: "Equipment and training plan?", sec: "scenarios",
        teach: "No defibrillator: high-quality CPR, call 112, adrenaline for non-shockable, arrange the nearest shock — survival from VF without a shock is very low. Supraglottic airway if intubation skills are rare. Adrenaline 1 mg/mL reaches BHU level.",
        options: [
          { t: "Defibrillators or AEDs where arrests happen including OPD, checked trolleys with supraglottic airways, and regular drills with feedback", ok: true, why: "Early shocks and practised teams save lives.", ref: "arrest-adult chapter" },
          { t: "Keep one defibrillator in the ED only", ok: false, harm: 15, why: "Time to first shock was 9 minutes; arrests happen everywhere." },
          { t: "Train only doctors", ok: false, harm: 10, why: "Nurses and all staff start CPR and shocks." },
          { t: "Check trolleys once a year", ok: false, harm: 10, why: "Expired drugs were found; checks must be frequent." }
        ] }
    ],
    debrief: `<ul><li>Compressions <b>100–120/min, 5–6 cm</b>, full recoil; checks <b>≤10 s</b>; swap every 2 min.</li>
      <li>After a shock: <b>straight back to CPR for 2 min</b> — no pulse check.</li>
      <li>VF: adrenaline 1 mg + amiodarone 300 mg after the 3rd shock; amiodarone 150 mg after the 5th. Non-shockable: adrenaline at once.</li>
      <li><b>No routine calcium, bicarbonate, magnesium or steroids</b>; defibrillators where arrests happen; drills.</li></ul>`
  });

  /* ===================== 4. Sepsis bundle audit ===================== */
  add({
    id: "hod-sepsis-bundle-news5-ed-antibiotic-norad", chapter: "sepsis-adult", chapterTitle: "Sepsis & Septic Shock — Adults",
    title: "Four hours to the first antibiotic", teaser: "An audit of 30 adults with septic shock shows NEWS was recorded in 8, the first antibiotic was given on the ward a median of 4 hours after arrival, dopamine was the first pressor in 12, noradrenaline was only started after the full 30 mL/kg, and ceftriaxone was halved on day 1 for 'AKI'. Mortality was 40%.", specialty: "Medicine / Emergency / Leadership", hue: 10, level: 3, diff: 5, band: 7,
    badge: "Antibiotic in the Emergency Room", diagnosis: "Delayed and incorrect sepsis care across the hospital",
    patient: "A hospital's sepsis pathway", setting: "Regional referral hospital",
    vitals: { "NEWS recorded": "8 of 30", "Time to antibiotic": "4 h (median)", "Dopamine first": "12", Mortality: "40%" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "Every hour of delay in septic shock costs lives." },
    objectives: [
      { t: "Screen and trigger", stages: [3] },
      { t: "The hour-1 bundle", stages: [4, 5] },
      { t: "Doses and review", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying antibiotics or vasopressors." },
      { id: "wrong", t: "Wrong pressor or under-dosing." }
    ],
    intro: "<p><b>A sepsis audit</b>: no NEWS, 4-hour antibiotic delays, dopamine first, halved doses.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Where and when antibiotics were given", a: "<b>Prescribed in the ED, given after transfer to the ward; median 4 hours.</b>", k: "key", min: 1, why: "Antibiotics are time-critical; the first dose belongs in the ED.", sec: "pearls" },
        { t: "Pressor choice and timing", a: "<b>Dopamine first in 12; noradrenaline only after the full 30 mL/kg in the rest.</b>", k: "key", min: 1, why: "Noradrenaline is first; don't wait for the full volume.", sec: "manage" }
      ] },
      { type: "exam", q: "Walk the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stock and charts", a: "<b>No ceftriaxone in the ED cupboard; NEWS charts not used; no blood-culture bottles at night.</b>", k: "key", min: 1, why: "Drugs, cultures and screening tools must be in the ED.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Lactate availability", tier: 2, tat: 30, a: "<b>Lactate available in the ED but measured in 6 of 30.</b>", k: "key", why: "Lactate is part of the bundle; capillary refill helps if unavailable.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Screen", q: "What trigger do you introduce?", sec: "glance",
        teach: "Any suspected infection: calculate NEWS. NEWS ≥5 → activate the 1-hour bundle (Bhutan Quick Guide 2025).",
        options: [
          { t: "NEWS for every suspected infection; NEWS 5 or more activates the hour-1 bundle", ok: true, why: "A clear trigger starts the bundle without waiting for a doctor's hunch.", ref: "Bhutan Quick Guide to Sepsis 2025" },
          { t: "Wait for hypotension before calling it sepsis", ok: false, harm: 15, pit: "delay", why: "Normal BP does not exclude shock." },
          { t: "Treat only after culture results", ok: false, harm: 20, pit: "delay", why: "Cultures take days; antibiotics are needed within the hour." },
          { t: "Screen only patients over 65", ok: false, harm: 10, why: "Sepsis affects all ages, so screening must too." }
        ] },
      { type: "choose", tag: "Bundle", multi: true, q: "Hour-1 bundle — select all.", sec: "manage",
        teach: "Lactate; blood cultures (2 sets); broad-spectrum antibiotic within 1 hour for septic shock (ceftriaxone 2 g IV for unknown community source); crystalloid 300–500 mL boluses up to 30 mL/kg in 3 h if hypotensive or lactate ≥4; noradrenaline if MAP <65 — don't wait for the full 30 mL/kg.",
        options: [
          { t: "Lactate and 2 sets of blood cultures, then ceftriaxone 2 g IV in the ED within the hour", ok: true, why: "Cultures first only if quick; the antibiotic in the ED, not the ward.", ref: "Bhutan Quick Guide 2025; SSC 2026" },
          { t: "Ringer's lactate 300–500 mL boluses, reassessing, up to 30 mL/kg in 3 hours", ok: true, why: "Boluses with reassessment give enough fluid without overload.", ref: "Bhutan Quick Guide 2025" },
          { t: "Noradrenaline if MAP stays under 65, without waiting for the full 30 mL/kg", ok: true, why: "Early pressor support prevents prolonged hypotension.", ref: "SSC 2026" },
          { t: "Maintenance fluids as resuscitation", ok: false, harm: 15, pit: "delay", why: "Fluids are a drug: boluses and reassessment, not maintenance." }
        ] },
      { type: "choose", tag: "Pressor", q: "Which first pressor and how?", sec: "manage",
        teach: "Noradrenaline first: start 0.05–0.1 µg/kg/min to MAP ≥65; single strength 4 mg/50 mL peripherally into a large vein above the antecubital fossa, hourly site checks; central line if over 0.5 µg/kg/min for 24 h. Dopamine is not recommended (more arrhythmias).",
        options: [
          { t: "Noradrenaline single strength (4 mg in 50 mL) peripherally into a large proximal vein, titrated to MAP 65", ok: true, why: "Noradrenaline is first line and can start peripherally while arranging more.", ref: "Bhutan Quick Guide 2025; SSC 2026" },
          { t: "Dopamine first", ok: false, harm: 15, pit: "wrong", why: "Dopamine causes more arrhythmias and is not recommended." },
          { t: "Wait for a central line before any pressor", ok: false, harm: 15, pit: "delay", why: "Peripheral noradrenaline avoids dangerous delay." },
          { t: "Noradrenaline 40 mg in 50 mL", ok: false, harm: 20, pit: "wrong", why: "Tenfold the single strength." }
        ] },
      { type: "choose", tag: "Doses", q: "A septic patient has AKI. What about day-1 antibiotic doses?", sec: "pearls",
        teach: "Give the full dose for the first 24 hours whatever the kidney function; adjust from day 2. Halving doses on day 1 for AKI is a mistake.",
        options: [
          { t: "Full doses for the first 24 hours, adjusting from day 2", ok: true, why: "Under-dosing on day 1 lets sepsis progress.", ref: "Bhutan Quick Guide 2025" },
          { t: "Halve all doses from the start", ok: false, harm: 20, pit: "wrong", why: "This was found in the audit and risks treatment failure." },
          { t: "No antibiotics until the kidneys recover", ok: false, harm: 25, pit: "delay", why: "Septic shock needs antibiotics within the hour." },
          { t: "Double the doses for a week", ok: false, harm: 15, pit: "wrong", why: "Doses are adjusted from day 2, not doubled." }
        ] },
      { type: "choose", tag: "Review", q: "What happens at 48–72 hours, and for PHCs?", sec: "manage",
        teach: "Review antibiotics at 48–72 h: de-escalate to the narrowest agent; switch to oral when improving. Source control within 6 hours. PHC with NEWS ≥5: fluids, ceftriaxone 2 g IV, oxygen, and refer within 1–2 hours.",
        options: [
          { t: "De-escalate by culture at 48–72 h, control the source within 6 h, and PHCs give ceftriaxone and fluids then refer within 1–2 hours", ok: true, why: "Review and source control finish the job; PHCs start the bundle before transfer.", ref: "Bhutan Quick Guide 2025" },
          { t: "Continue broad antibiotics for 2 weeks", ok: false, harm: 15, pit: "wrong", why: "De-escalate at 48–72 hours." },
          { t: "PHCs should refer without giving anything", ok: false, harm: 15, pit: "delay", why: "Starting fluids and ceftriaxone before transfer saves time." },
          { t: "Antibiotics alone; no need to drain abscesses", ok: false, harm: 15, why: "Antibiotics cannot cure an undrained abscess." }
        ] }
    ],
    debrief: `<ul><li><b>NEWS ≥5</b> → hour-1 bundle: lactate, 2 blood cultures, <b>antibiotic in the ED within 1 h</b> (ceftriaxone 2 g for unknown community source).</li>
      <li>Ringer's lactate 300–500 mL boluses to 30 mL/kg; <b>noradrenaline if MAP <65 without waiting</b> — peripheral single strength 4 mg/50 mL; no dopamine.</li>
      <li><b>Full day-1 doses</b> despite AKI; de-escalate at 48–72 h; source control within 6 h.</li>
      <li>PHC: fluids + ceftriaxone, refer within 1–2 h.</li></ul>`
  });

  /* ===================== 5. Trauma review ===================== */
  add({
    id: "hod-trauma-deaths-txa-3h-blood-binder", chapter: "trauma-adult", chapterTitle: "Major Trauma — Adults",
    title: "Three litres of saline and a binder at the waist", teaser: "You review four trauma deaths from highway crashes. Each received 3–4 litres of saline before any blood, tranexamic acid was given 5 hours after injury in one and not at all in two, a pelvic binder was placed at the iliac crests, and one patient arrived hypothermic after a long open-truck ride.", specialty: "Surgery / Emergency / Leadership", hue: 25, level: 3, diff: 5, band: 7,
    badge: "Blood Before Saline", diagnosis: "Preventable trauma deaths from bleeding: fluids, TXA, binder and warmth errors",
    patient: "A hospital trauma service", setting: "Regional referral hospital",
    vitals: { Deaths: "4", "Saline before blood": "3–4 L", "TXA within 3 h": "1 of 4", Binder: "at iliac crests" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Until practice changes, bleeding trauma patients will keep dying." },
    objectives: [
      { t: "Stop the bleeding", stages: [3, 4] },
      { t: "Resuscitate the right way", stages: [5, 6] },
      { t: "The system", stages: [7] }
    ],
    pitfalls: [
      { id: "saline", t: "Saline before blood or high BP targets in bleeding." },
      { id: "txa", t: "Tranexamic acid given late or not at all." }
    ],
    intro: "<p><b>Trauma deaths</b> with litres of saline, late TXA, a misplaced binder and hypothermia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time of injury and TXA", a: "<b>TXA given at 5 hours in one, not given in two, within 1 hour in one.</b>", k: "key", min: 1, why: "TXA works within 3 hours; late TXA increased bleeding deaths in CRASH-2.", sec: "manage" },
        { t: "Fluids and blood", a: "<b>3–4 L saline before any blood; BP pushed to 120 systolic.</b>", k: "key", min: 1, why: "Saline dilutes clotting factors; permissive BP is the target until bleeding is controlled.", sec: "manage" }
      ] },
      { type: "exam", q: "Inspect the trauma bay.", hint: "Each step takes about 1 minute.", items: [
        { t: "Binders, tourniquets, warmers", a: "<b>Binder instructions missing; no commercial tourniquet; fluid warmer broken.</b>", k: "key", min: 1, why: "Bleeding control and warmth need equipment at hand.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Blood bank response times", tier: 2, tat: 60, a: "<b>O-negative available in 10 minutes; plasma not stocked in the ED.</b>", k: "key", why: "Early blood and plasma are central to damage control.", sec: "manage" }
      ] },
      { type: "choose", tag: "TXA", q: "What TXA standard do you set?", sec: "manage",
        teach: "Tranexamic acid as soon as possible and within 3 hours: 1 g IV over 10 minutes, then 1 g over 8 hours. Do not start after 3 hours unless proven hyperfibrinolysis. Late TXA increased bleeding deaths in CRASH-2.",
        options: [
          { t: "TXA 1 g IV over 10 minutes then 1 g over 8 hours, as soon as possible and only within 3 hours of injury", ok: true, why: "Early TXA reduces bleeding deaths; after 3 hours it may harm.", ref: "CRASH-2; European guideline 2023; STG §1.5" },
          { t: "TXA whenever the patient arrives, even at 5 hours", ok: false, harm: 20, pit: "txa", why: "TXA after 3 hours increased bleeding deaths." },
          { t: "TXA 10 g bolus", ok: false, harm: 20, pit: "txa", why: "That is a tenfold overdose." },
          { t: "TXA only after CT confirms bleeding", ok: false, harm: 15, pit: "txa", why: "Waiting for CT loses the 3-hour window." }
        ] },
      { type: "choose", tag: "Bleeding control", multi: true, q: "Bleeding control standards — select all.", sec: "manage",
        teach: "Pressure, packing, a tourniquet for a limb, a pelvic binder over the greater trochanters, splint femur fractures, then damage-control surgery. Binder at the iliac crests fails to close the pelvis. Leave a tourniquet on until surgical control.",
        options: [
          { t: "Pelvic binder over the greater trochanters, not the iliac crests", ok: true, why: "Only at the trochanters does a binder close the pelvic ring.", ref: "NICE NG39; European guideline 2023" },
          { t: "Tourniquets for limb bleeding, left on until surgical control with the time noted", ok: true, why: "Releasing a tourniquet in shock can be fatal.", ref: "European guideline 2023" },
          { t: "Splint femoral fractures and go early to damage-control surgery", ok: true, why: "Splinting reduces bleeding; surgery stops it.", ref: "European guideline 2023" },
          { t: "Binder at waist level for comfort", ok: false, harm: 15, why: "That is the iliac-crest error found in the review." }
        ] },
      { type: "choose", tag: "Fluids", q: "What is the fluid and BP strategy?", sec: "manage",
        teach: "Restrict fluids: systolic BP 80–90 mmHg (MAP 50–60) until bleeding is controlled; with severe brain injury (GCS ≤8) keep MAP ≥80. Blood early: red cells and plasma 1:1 (NICE) or at least 1:2, with platelets in massive bleeding. Little or no saline.",
        options: [
          { t: "Early blood with plasma (about 1:1), little saline, and systolic 80–90 until bleeding is controlled (MAP ≥80 if GCS 8 or less)", ok: true, why: "Blood products restore clotting; permissive BP limits bleeding.", ref: "NICE NG39; European guideline 2023" },
          { t: "Saline until BP reaches 120 systolic", ok: false, harm: 20, pit: "saline", why: "Saline dilutes clotting factors and raises BP, increasing bleeding." },
          { t: "No fluids or blood at all", ok: false, harm: 20, pit: "saline", why: "Bleeding patients need blood." },
          { t: "Permissive hypotension in severe head injury too", ok: false, harm: 15, pit: "saline", why: "The injured brain needs MAP ≥80." }
        ] },
      { type: "choose", tag: "Warm", q: "The hypothermic patient — why does it matter?", sec: "pearls",
        teach: "Cold patients bleed more (coagulopathy). Keep warm: warmed fluids, blankets, a warm room. Long road transfers: secure the airway, decompress the chest, splint and bind, start TXA, warm, send blood.",
        options: [
          { t: "Cold worsens clotting; warm fluids, blankets and a warm room from arrival and during transfer", ok: true, why: "Hypothermia is part of the lethal cycle of bleeding.", ref: "European guideline 2023" },
          { t: "Cold reduces bleeding, so keep him cool", ok: false, harm: 15, why: "Cold causes coagulopathy and more bleeding." },
          { t: "Warming can wait until after surgery", ok: false, harm: 15, why: "Warming starts at once, from arrival onwards." },
          { t: "Only warm patients with burns", ok: false, harm: 10, why: "All trauma patients need warmth." }
        ] },
      { type: "choose", tag: "System", q: "What system changes?", sec: "glance",
        teach: "xABCDE: exsanguination first. STG: primary survey within 5 minutes, two 14–16 G cannulas, cross-match, TXA within 3 hours. TXA, ketamine, fentanyl, morphine are on the NEML. Decide destination and escort early for long transfers.",
        options: [
          { t: "xABCDE trauma protocol, TXA in the ED trolley, binders and tourniquets stocked, a working fluid warmer, early blood release, and trauma death review every quarter", ok: true, why: "Protocols, equipment and review prevent repeat deaths.", ref: "ATLS 11th ed.; STG §1.5" },
          { t: "Add more saline to the trolleys", ok: false, harm: 15, pit: "saline", why: "Saline is not the answer to bleeding." },
          { t: "Leave practice to each surgeon", ok: false, harm: 10, why: "A shared protocol is what changes outcomes." },
          { t: "Review only deaths of young patients", ok: false, harm: 10, why: "All trauma deaths teach lessons." }
        ] }
    ],
    debrief: `<ul><li><b>xABCDE</b>: pressure, tourniquet, <b>binder at the greater trochanters</b>, splint femurs, damage-control surgery.</li>
      <li><b>TXA 1 g over 10 min then 1 g over 8 h, within 3 h only</b> (CRASH-2).</li>
      <li><b>Blood and plasma early (≈1:1), little saline</b>; systolic 80–90 until controlled; MAP ≥80 with GCS ≤8.</li>
      <li>Keep warm; trauma protocol, stocked trolleys, quarterly death review.</li></ul>`
  });
})();
