/* Clinical Quest cases, set 81 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   severe alcoholic hepatitis, bear mauling, pyloric stenosis, cauda equina syndrome, serotonin syndrome.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references.
   File numbers 81-90 used by session f75a768b (71-80 = session 37d0f154, 91+ = session 4df039a6). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Severe alcoholic hepatitis ===================== */
  add({
    id: "alcoholic-hepatitis-ara-maddrey", chapter: "alcoholic-hepatitis", chapterTitle: "Alcoholic hepatitis",
    title: "Yellow after the ara", teaser: "A 46-year-old farmer who drank home-brewed ara every day until last week is yellow, feverish and tender under the ribs. Work out the Maddrey score, screen for infection first, then decide on steroids.", specialty: "Hepatology", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Maddrey Before Steroids", diagnosis: "Severe alcoholic hepatitis (Maddrey DF 53)",
    patient: "Man, 46, farmer, 60 kg", setting: "District hospital medical ward, Wangdue",
    vitals: { T: "37.9 °C", HR: "104", BP: "108/68", RR: "18" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise alcoholic hepatitis and score its severity", stages: [3, 4] },
      { t: "Screen for infection before prednisolone", stages: [5] },
      { t: "Use the day-7 Lille score to stop non-responders", stages: [6] }
    ],
    pitfalls: [
      { id: "unit-error", t: "Bilirubin entered in µmol/L instead of mg/dL." },
      { id: "steroid-sepsis", t: "Steroids started without an infection screen." },
      { id: "glucose-first", t: "Glucose before thiamine." },
      { id: "carry-on", t: "Continuing prednisolone in a non-responder." }
    ],
    intro: "<p>A 46-year-old farmer has been <b>yellow for three weeks</b>, with fever, poor appetite and <b>pain under the right ribs</b>. He drank <b>ara every day</b> for twenty years and stopped only last week when he felt too ill.</p>",
    stages: [
      { type: "history", q: "Take the history.", items: [
        { t: "Alcohol amount and last drink", a: "<b>About a bottle of ara a day for 20 years; last drink 6 days ago.</b>", k: "key", why: "Heavy drinking until recently plus new jaundice over weeks is the typical story (Merck).", sec: "presentation" },
        { t: "Withdrawal symptoms now", a: "Mild tremor in the first days, now settled; no hallucinations.", k: "ok", why: "Withdrawal must be managed, with care over benzodiazepine dose in liver failure.", sec: "manage" },
        { t: "Paracetamol, herbal or TB drugs", a: "<b>None.</b>", k: "key", why: "Drug-induced liver injury is the main alternative cause to rule out.", sec: "ddx" },
        { t: "Vomiting blood or black stool", a: "No.", k: "ok", why: "Active GI bleeding would change the steroid decision.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Abdomen", a: "<b>Tender, enlarged liver; mild ascites.</b>", k: "key", why: "Tender hepatomegaly is a core sign of alcoholic hepatitis.", sec: "presentation" },
        { t: "Chronic liver disease signs", a: "Spider naevi, palmar erythema.", k: "ok", why: "Fatty liver, hepatitis and cirrhosis often overlap.", sec: "presentation" },
        { t: "Mental state and flap", a: "Alert, oriented, no flap.", k: "ok", why: "No encephalopathy at present; watch for it daily.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Bilirubin, AST, ALT", tier: 2, tat: 90, a: "<b>Bilirubin 12 mg/dL (205 µmol/L); AST 210, ALT 85 U/L.</b>", k: "key", why: "AST:ALT 2.5 with AST under 300 fits alcohol, not viral hepatitis.", sec: "invest" },
        { t: "Prothrombin time", tier: 2, tat: 60, a: "<b>PT 22 s (control 13 s).</b>", k: "key", why: "PT and its control are needed for the Maddrey discriminant function.", sec: "invest" },
        { t: "Creatinine, sodium, glucose, FBC", tier: 2, tat: 60, a: "Creatinine 0.9 mg/dL; Na 133; WBC 14,000; platelets 110,000; MCV 104.", k: "ok", why: "Kidney function decides steroid safety; macrocytosis and high WBC are typical.", sec: "invest" },
        { t: "Ultrasound liver", tier: 2, tat: 120, a: "Bright, enlarged liver; small ascites; no abscess or duct dilatation.", k: "ok", why: "Excludes obstruction, abscess and tumour (Merck).", sec: "invest" },
        { t: "Liver biopsy", tier: 3, tat: 4320, a: "Not available and not needed.", k: "low", why: "The diagnosis is clinical with typical blood tests in this setting.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is this?", sec: "presentation",
        teach: "Suspect alcoholic hepatitis in a heavy drinker with new jaundice over weeks, fever, a tender liver and AST:ALT ≥ 2 with AST rarely above 300 (Merck). Viral hepatitis gives ALT often above 1000.",
        options: [
          { t: "Alcoholic hepatitis: heavy drinking, jaundice over weeks, tender liver, AST:ALT 2.5", ok: true, why: "Every feature matches the Merck description, and drug and viral causes are unlikely.", ref: "Merck: Alcoholic hepatitis" },
          { t: "Acute viral hepatitis — reassure and send home", ok: false, harm: 20, why: "ALT is only 85; viral hepatitis gives ALT often above 1000, and he is sick." },
          { t: "Obstructive jaundice — refer for surgery", ok: false, harm: 15, why: "Ultrasound shows no duct dilatation; this is liver inflammation, not obstruction." },
          { t: "Simple fatty liver — no treatment needed", ok: false, harm: 20, why: "Fatty liver does not cause fever, jaundice and tender hepatomegaly." }
        ] },
      { type: "choose", tag: "Severity", q: "Calculate the Maddrey discriminant function.", sec: "staging",
        teach: "Maddrey DF = 4.6 × (patient PT − control PT) + bilirubin in mg/dL. Here: 4.6 × (22 − 13) = 4.6 × 9 = 41.4; + 12 = 53.4. DF ≥ 32 (or MELD > 20) = severe, and he needs admission.",
        options: [
          { t: "DF = 4.6 × 9 + 12 = 53.4 → severe (≥ 32)", ok: true, why: "Correct arithmetic with bilirubin in mg/dL; a DF of 53 means severe disease with high early mortality.", ref: "Merck: Alcoholic hepatitis" },
          { t: "DF = 4.6 × 9 + 205 = 246", ok: false, harm: 20, pit: "unit-error", why: "Bilirubin must be in mg/dL, not µmol/L; the unit error makes the score meaningless." },
          { t: "DF = 9 + 12 = 21 → not severe, discharge", ok: false, harm: 35, why: "The PT difference must be multiplied by 4.6; sending home a DF of 53 risks death." },
          { t: "No score needed — treat everyone the same", ok: false, harm: 15, why: "The score decides who is severe and who may benefit from prednisolone." }
        ] },
      { type: "choose", tag: "Before steroids", q: "He is severe. What must happen before any prednisolone?", sec: "pearls", heal: 10,
        teach: "Steroids are considered only if there is no active infection, uncontrolled GI bleeding or kidney failure (Merck). Screen first: blood and urine cultures, ascitic tap for SBP, chest X-ray. Give thiamine before glucose; feed 35–40 kcal/kg/day (60 kg → 2100–2400 kcal) and 1.2–1.5 g/kg protein (72–90 g).",
        options: [
          { t: "Infection screen (cultures, ascitic tap, chest X-ray); IV thiamine before glucose; feed 2100–2400 kcal/day; stop alcohol", ok: true, why: "Infection kills patients on steroids, thiamine prevents Wernicke, and early feeding improves outcome.", ref: "Merck: Alcoholic hepatitis" },
          { t: "Start prednisolone now, screen later", ok: false, harm: 35, pit: "steroid-sepsis", why: "Steroids given into hidden SBP or pneumonia can cause fatal sepsis." },
          { t: "Dextrose drip first, thiamine tomorrow", ok: false, harm: 25, pit: "glucose-first", why: "Glucose before thiamine can precipitate Wernicke encephalopathy in a drinker." },
          { t: "Nil by mouth to rest the liver", ok: false, harm: 20, why: "Starving patients with alcoholic hepatitis worsens outcome; feed early." },
          { t: "Pentoxifylline instead of steroids", ok: false, harm: 15, why: "Pentoxifylline is not effective in alcoholic hepatitis (Merck)." }
        ] },
      { type: "choose", tag: "Day 7", scene: "<p>The screen was clear and he started <b>prednisolone 40 mg daily</b>. On <b>day 7</b> his bilirubin has barely moved and the <b>Lille score is 0.62</b>.</p>", q: "What now?", sec: "manage",
        teach: "Prednisolone 40 mg orally daily for 28 days, then taper. At day 7, Lille ≥ 0.45 means non-response — stop the steroid (Merck). Continue nutrition and abstinence support; transplant is not available in Bhutan.",
        options: [
          { t: "Lille 0.62 ≥ 0.45 → stop prednisolone; supportive care, nutrition, abstinence support; discuss prognosis", ok: true, why: "Non-responders gain no benefit and carry the infection risk, so the steroid stops at day 7.", ref: "Merck: Alcoholic hepatitis" },
          { t: "Continue to complete 28 days", ok: false, harm: 25, pit: "carry-on", why: "Continuing steroids in a non-responder adds infection with no benefit." },
          { t: "Increase prednisolone to 400 mg daily", ok: false, harm: 40, why: "A tenfold dose has no evidence and greatly raises the risk of sepsis and bleeding." },
          { t: "Disulfiram to keep him off alcohol", ok: false, harm: 20, why: "Disulfiram is avoided in liver disease; baclofen is the safer craving treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Clue:</b> heavy drinker, jaundice over weeks, tender liver, AST:ALT ≥ 2.</li>
      <li><b>Maddrey</b> = 4.6 × (PT − control) + bilirubin (mg/dL); ≥ 32 = severe.</li>
      <li><b>Before steroids:</b> exclude infection, GI bleeding and kidney failure.</li>
      <li><b>Prednisolone 40 mg × 28 days;</b> Lille ≥ 0.45 at day 7 → stop.</li>
      <li><b>Thiamine before glucose;</b> feed 35–40 kcal/kg; abstinence is the best treatment.</li></ul>`
  });

  /* ===================== 2. Bear mauling ===================== */
  add({
    id: "bear-maul-firewood-bumthang", chapter: "wild-animal-attacks", chapterTitle: "Wild animal attacks (bear, leopard, wild boar, yak)",
    title: "Bear in the firewood forest", teaser: "A 38-year-old woman was mauled by a Himalayan black bear while collecting firewood and was carried for five hours. Her scalp is torn and her forearm is shredded. Bleeding first, then the wounds, rabies and tetanus.", specialty: "Trauma", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Category III Every Time", diagnosis: "Bear mauling: scalp avulsion and forearm lacerations",
    patient: "Woman, 38, farmer, 55 kg", setting: "District hospital emergency, Bumthang",
    vitals: { HR: "118", BP: "100/64", RR: "22", SpO2: "97%" }, start: 45, target: 145,
    objectives: [
      { t: "Control bleeding and protect the airway first", stages: [3] },
      { t: "Clean, debride and close the right wounds", stages: [4] },
      { t: "Give category III rabies care and tetanus cover", stages: [5] }
    ],
    pitfalls: [
      { id: "no-rig", t: "Skipping rabies immunoglobulin for a wild animal." },
      { id: "dirty-closure", t: "Closing dirty or crushed wounds." },
      { id: "dose-error", t: "Antibiotic dose errors." }
    ],
    intro: "<p>A 38-year-old woman was attacked by a <b>bear</b> while collecting firewood. Neighbours carried her for <b>five hours</b>. Her <b>scalp is torn and bleeding</b> through a cloth, and her <b>left forearm</b> has deep claw wounds.</p>",
    stages: [
      { type: "history", q: "Ask (while the team starts the primary survey).", items: [
        { t: "Time and animal", a: "<b>Himalayan black bear, 5 hours ago.</b>", k: "key", why: "Bears injure the face, scalp, eyes and arms; delay raises infection risk.", sec: "presentation" },
        { t: "Rabies and tetanus vaccines", a: "<b>Never had rabies vaccine; tetanus status unknown.</b>", k: "key", why: "Decides rabies post-exposure care and tetanus cover.", sec: "presentation" },
        { t: "Other injuries, chest or abdominal pain", a: "Says she was knocked down; no chest or belly pain.", k: "ok", why: "Full exposure is needed because wounds are often multiple and hidden.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway and face", a: "<b>Talking clearly; scalp flap 12 cm, oozing heavily; eyelid intact.</b>", k: "key", why: "Facial injuries can threaten the airway, and scalp wounds bleed a lot.", sec: "presentation" },
        { t: "Eyes", a: "Both globes intact, vision normal.", k: "ok", why: "Claws can tear the eye; check before anything presses on the face.", sec: "ddx" },
        { t: "Forearm and hand", a: "<b>Deep crushed lacerations with soil; fingers move fully, sensation normal.</b>", k: "key", why: "Hand tendons and nerves must be checked; crushed wounds need delayed closure.", sec: "presentation" },
        { t: "Full exposure: chest and abdomen", a: "Bruises only; abdomen soft.", k: "ok", why: "Hidden penetrating wounds must be looked for in every mauling.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, group and crossmatch", tier: 2, tat: 45, a: "<b>Hb 9.8 g/dL; crossmatched 2 units.</b>", k: "key", why: "Blood loss from the scalp can be large.", sec: "invest" },
        { t: "X-ray forearm and skull", tier: 2, tat: 60, a: "No fractures; no foreign body.", k: "ok", why: "Looks for fractures under the wounds.", sec: "invest" },
        { t: "Wound swab before cleaning", tier: 2, tat: 2880, a: "Sent.", k: "low", why: "Culture is useful only in infected wounds; it must not delay care.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "What comes first?", sec: "manage", heal: 15,
        teach: "Primary survey first — bleeding and airway (facial injuries) kill. Press on the scalp, get IV access, give fluids, and send group and crossmatch. Only then turn to the wounds.",
        options: [
          { t: "Firm pressure on the scalp, two IV lines, fluids, check airway, crossmatch", ok: true, why: "Haemorrhage control and the airway come before any wound care.", ref: "Merck: Human and mammal bites; ATLS primary survey" },
          { t: "Start cleaning the forearm first", ok: false, harm: 20, why: "She is tachycardic and still bleeding; the primary survey comes first." },
          { t: "Give rabies vaccine and send her home", ok: false, harm: 40, why: "She is shocked and needs resuscitation and wound care." },
          { t: "Refer straight to Thimphu without stopping the bleeding", ok: false, harm: 30, why: "She may bleed out on a long road trip; stabilise first." }
        ] },
      { type: "choose", tag: "Wounds", q: "How do you manage the wounds?", sec: "manage",
        teach: "Irrigate with copious saline and debride dead tissue, conserving the face (Merck). Face and scalp: early primary repair after debridement (bear-maul series). Hand and crushed wounds: delayed closure (Merck).",
        options: [
          { t: "Copious saline irrigation; debride; repair the scalp primarily; leave the crushed forearm for delayed closure", ok: true, why: "The face and scalp heal well after early repair; crushed, soiled wounds must not be closed early.", ref: "Merck; bear-maul series" },
          { t: "Suture every wound tightly now without washing", ok: false, harm: 30, pit: "dirty-closure", why: "Closing dirty wounds traps soil and saliva and leads to abscess." },
          { t: "Leave the scalp open to heal on its own", ok: false, harm: 15, why: "Face and scalp wounds do better with early primary repair after debridement." },
          { t: "Pour neat antiseptic into the wounds instead of irrigating", ok: false, harm: 15, why: "Copious saline irrigation and debridement are what clean the wound." }
        ] },
      { type: "choose", tag: "Rabies & tetanus", q: "Rabies and tetanus?", sec: "pearls",
        teach: "Any wild-animal mauling with broken skin is category III: rabies vaccine plus rabies immunoglobulin (ERIG) infiltrated into the wounds. Tetanus: Td vaccine ± tetanus immunoglobulin. Give the first doses at the first facility.",
        options: [
          { t: "Category III: rabies vaccine + ERIG infiltrated into the wounds; Td ± tetanus immunoglobulin", ok: true, why: "A wild-animal mauling is category III, and she has no rabies or known tetanus immunity.", ref: "Wild animal attacks chapter; rabies-adult" },
          { t: "Rabies vaccine only — no immunoglobulin", ok: false, harm: 35, pit: "no-rig", why: "Skipping RIG for a wild animal risks rabies death." },
          { t: "Wait and see if the bear is caught", ok: false, harm: 40, pit: "no-rig", why: "A wild bear cannot be observed; delay can be fatal." },
          { t: "Tetanus only — bears don't carry rabies", ok: false, harm: 35, why: "Any wild mammal bite is a rabies exposure; she needs category III care." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics for these severe wounds?", sec: "drugs",
        teach: "Severe wounds: IV ceftriaxone 1–2 g daily + metronidazole 500 mg 8-hourly; milder wounds oral co-amoxiclav 625 mg three times daily for 5–7 days. Refer for plastics, give psychological support and report to forestry.",
        options: [
          { t: "IV ceftriaxone 1–2 g daily + metronidazole 500 mg 8-hourly; refer plastics; psychological support", ok: true, why: "Covers soil, claw and saliva organisms, with the doses given in the chapter.", ref: "Wild animal attacks chapter (expert opinion)" },
          { t: "Metronidazole 5 g IV 8-hourly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the dose is 500 mg 8-hourly." },
          { t: "No antibiotics — wounds were washed", ok: false, harm: 25, why: "Soiled, crushed mauling wounds need antibiotics." },
          { t: "Ceftriaxone 20 g IV daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the dose is 1–2 g daily." }
        ] }
    ],
    debrief: `<ul><li><b>Primary survey first:</b> bleeding and airway kill.</li>
      <li><b>Irrigate and debride;</b> face and scalp early repair; crushed hand/forearm delayed closure.</li>
      <li><b>Category III:</b> rabies vaccine + ERIG into the wounds; Td ± TIG.</li>
      <li><b>Severe wounds:</b> ceftriaxone 1–2 g daily + metronidazole 500 mg 8-hourly.</li>
      <li>Give first doses at the first facility and refer early.</li></ul>`
  });

  /* ===================== 3. Pyloric stenosis ===================== */
  add({
    id: "pyloric-hungry-firstborn", chapter: "pyloric-stenosis", chapterTitle: "Infantile Hypertrophic Pyloric Stenosis",
    title: "The hungry boy who vomits across the room", teaser: "A 4-week-old firstborn boy vomits every feed across the room, then cries to feed again. He is now dry and sleepy. Fluids and electrolytes first; theatre can wait.", specialty: "Paediatric surgery", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Fluids Before the Knife", diagnosis: "Infantile hypertrophic pyloric stenosis with severe dehydration",
    patient: "Boy, 4 weeks, 3.6 kg", setting: "District hospital paediatric ward, Samdrup Jongkhar",
    vitals: { HR: "176", RR: "40", CRT: "3 s", T: "36.8 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise pyloric stenosis and rule out bilious vomiting", stages: [3] },
      { t: "Resuscitate with the right bolus and NG tube", stages: [4] },
      { t: "Correct electrolytes before surgery", stages: [5] }
    ],
    pitfalls: [
      { id: "reflux", t: "Calling it reflux and changing the formula." },
      { id: "dose-error", t: "Fluid bolus errors." },
      { id: "rush", t: "Rushing to theatre with uncorrected electrolytes." }
    ],
    intro: "<p>A <b>4-week-old firstborn boy</b> has vomited after <b>every feed for five days</b>. The vomit <b>shoots out forcefully</b> and is milky, and he <b>cries to feed again</b> straight after. Today he is sleepy with few wet nappies.</p>",
    stages: [
      { type: "history", q: "Ask the mother.", items: [
        { t: "Colour of vomit", a: "<b>Milky, never green.</b>", k: "key", why: "Green (bilious) vomiting means malrotation until proven otherwise.", sec: "ddx" },
        { t: "Force and timing", a: "<b>Projectile, soon after each feed; hungry straight after.</b>", k: "key", why: "Projectile non-bilious vomiting with hunger is the classic picture (STG).", sec: "presentation" },
        { t: "Wet nappies and weight", a: "Two wet nappies today; clinic weight 3.9 kg at 2 weeks.", k: "ok", why: "Weight loss and dehydration are typical.", sec: "presentation" },
        { t: "Medicines given", a: "None.", k: "low", why: "Early macrolides are a risk factor.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hydration", a: "<b>Sunken fontanelle, dry mouth, CRT 3 s, lethargic.</b>", k: "key", why: "Signs of severe dehydration decide the STG bolus.", sec: "manage" },
        { t: "Abdomen during a test feed", a: "<b>Visible waves across the upper abdomen; firm olive mass right of the epigastrium.</b>", k: "key", why: "Visible peristalsis and an olive mass are the signs (Merck).", sec: "presentation" },
        { t: "Skin colour", a: "Mild jaundice.", k: "ok", why: "Jaundice occurs in up to 14%.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Electrolytes and blood gas", tier: 2, tat: 60, a: "<b>Na 132, K 2.9, Cl 84 mmol/L; HCO3 34; pH 7.52.</b>", k: "key", why: "Low chloride, low potassium and metabolic alkalosis come from vomiting acid.", sec: "invest" },
        { t: "Ultrasound pylorus", tier: 2, tat: 120, a: "<b>Pyloric muscle 4.5 mm, elongated pylorus.</b>", k: "key", why: "Muscle ≥ 3 mm with an elongated pylorus confirms it (Merck).", sec: "invest" },
        { t: "Abdominal X-ray", tier: 2, tat: 60, a: "Large gastric bubble; nothing else.", k: "low", why: "Adds little; ultrasound is the test.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is the diagnosis?", sec: "presentation",
        teach: "A hungry 3–6-week-old (often a firstborn boy) with projectile, non-green vomiting after every feed has pyloric stenosis until ultrasound says otherwise. Bloods: hypochloraemic hypokalaemic metabolic alkalosis. Green vomit = malrotation.",
        options: [
          { t: "Pyloric stenosis: projectile non-bilious vomiting, olive mass, muscle 4.5 mm, low Cl/K alkalosis", ok: true, why: "History, examination, ultrasound and blood gas all fit pyloric stenosis.", ref: "Bhutan STG §12.4.5; Merck" },
          { t: "Reflux — change the formula and review in 2 weeks", ok: false, harm: 30, pit: "reflux", why: "Projectile vomiting with hunger is not reflux; delay worsens the dehydration." },
          { t: "Gastroenteritis — ORS at home", ok: false, harm: 25, why: "No diarrhoea, olive mass and alkalosis; this baby needs admission." },
          { t: "Malrotation — straight to theatre", ok: false, harm: 15, why: "The vomit is not green, and the ultrasound shows a thick pylorus." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "He is severely dehydrated, 3.6 kg. What now?", sec: "manage", heal: 15,
        teach: "Bhutan STG §12.4.5: stop feeds, pass a nasogastric tube, and if severely dehydrated give normal saline 20 mL/kg as a bolus, then refer. 20 × 3.6 = 72 mL.",
        options: [
          { t: "Stop feeds, NG tube, normal saline 20 mL/kg = 72 mL bolus, reassess", ok: true, why: "The correct STG bolus for a 3.6 kg baby, with the stomach decompressed.", ref: "Bhutan STG §12.4.5" },
          { t: "Normal saline 720 mL bolus", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 20 mL/kg × 3.6 kg is 72 mL." },
          { t: "Keep feeding small amounts to keep him hydrated", ok: false, harm: 20, why: "Feeds are stopped; they are vomited and risk aspiration." },
          { t: "10% dextrose bolus 72 mL", ok: false, harm: 25, why: "Resuscitation uses normal saline; dextrose does not replace the salt lost." }
        ] },
      { type: "choose", tag: "Theatre?", q: "The surgeon at the referral hospital offers to operate tonight. Bloods: K 3.0, Cl 86, HCO3 33.", sec: "scenarios",
        teach: "Pyloric stenosis is not a surgical emergency — it is a fluid and electrolyte emergency. The baby must not go to theatre until chloride, potassium and bicarbonate are corrected (Merck). Potassium goes into the maintenance fluid, never as a push.",
        options: [
          { t: "Delay surgery; continue fluids with potassium in the maintenance fluid until chloride, potassium and bicarbonate are corrected", ok: true, why: "Operating with uncorrected alkalosis risks anaesthetic apnoea and arrest; correction comes first.", ref: "Merck: Hypertrophic pyloric stenosis" },
          { t: "Operate tonight — the sooner the better", ok: false, harm: 30, pit: "rush", why: "Rushing to theatre with uncorrected electrolytes is dangerous." },
          { t: "Give IV potassium chloride as a push to correct it fast", ok: false, harm: 45, why: "IV potassium push can stop the heart; potassium is added to maintenance fluid." },
          { t: "Start erythromycin to relax the pylorus", ok: false, harm: 15, why: "Early erythromycin is a risk factor; the cure is pyloromyotomy." }
        ] },
      { type: "choose", tag: "Next baby", scene: "<p>The next night a <b>3-week-old girl</b> arrives vomiting <b>bright green</b>.</p>", q: "How is she different?", sec: "ddx",
        teach: "Bilious (green) vomiting in a baby is malrotation with volvulus until proven otherwise — a true surgical emergency, unlike pyloric stenosis. Always ask the colour.",
        options: [
          { t: "Green vomit = malrotation/volvulus until proven otherwise — urgent surgical referral", ok: true, why: "Volvulus can kill the gut within hours; bilious vomiting is a surgical emergency.", ref: "Pyloric stenosis chapter: differential" },
          { t: "Same as pyloric stenosis — correct fluids over days, then refer", ok: false, harm: 35, why: "Green vomiting is not pyloric; waiting risks gut necrosis." },
          { t: "Reflux — thicken feeds", ok: false, harm: 30, why: "Missing bilious vomiting misses volvulus." },
          { t: "Give ondansetron and observe", ok: false, harm: 25, why: "An antiemetic hides a surgical emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Projectile, non-green, hungry, 3–6 weeks</b> = pyloric stenosis until ultrasound says otherwise.</li>
      <li><b>Bloods:</b> low Cl, low K, metabolic alkalosis.</li>
      <li><b>STG:</b> stop feeds, NG tube, NS 20 mL/kg if severely dehydrated (3.6 kg → 72 mL), refer.</li>
      <li><b>Correct electrolytes before pyloromyotomy</b> — it is not a surgical emergency.</li>
      <li><b>Green vomit</b> = malrotation, a true emergency.</li></ul>`
  });

  /* ===================== 4. Cauda equina syndrome ===================== */
  add({
    id: "cauda-equina-porter-retention", chapter: "cauda-equina-syndrome", chapterTitle: "Cauda Equina Syndrome",
    title: "Sciatica in both legs and no urine", teaser: "A 40-year-old porter has had back pain for a week. Now both legs hurt, he cannot pass urine, and he feels numb when he wipes. This is a same-day referral, not a painkiller.", specialty: "Neurosurgery", hue: 280, level: 3, diff: 3, band: 3,
    badge: "Ask About the Saddle", diagnosis: "Cauda equina syndrome from central lumbar disc herniation",
    patient: "Man, 40, porter", setting: "District hospital OPD, Trashigang",
    vitals: { HR: "92", BP: "138/86", T: "36.9 °C", Pain: "8/10" }, start: 50, target: 145,
    objectives: [
      { t: "Ask the red-flag questions and examine the saddle", stages: [3] },
      { t: "Catheterise and refer the same day for MRI and decompression", stages: [4] },
      { t: "Recognise incomplete CES and epidural abscess", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-ask", t: "Not asking about bladder and saddle." },
      { id: "wait", t: "Waiting for complete retention." },
      { id: "no-net", t: "No safety-net advice." }
    ],
    intro: "<p>A <b>40-year-old porter</b> hurt his back lifting a load a week ago. Since yesterday <b>both legs</b> have shooting pain, and this morning he <b>could not pass urine</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bladder and bowel", a: "<b>No urine since last night; no stool for 2 days.</b>", k: "key", why: "New urinary retention with back pain is cauda equina until MRI proves otherwise.", sec: "presentation" },
        { t: "Saddle sensation", a: "<b>Numb between the legs when wiping.</b>", k: "key", why: "Saddle numbness is the key sign; ask every back-pain patient.", sec: "presentation" },
        { t: "Fever, diabetes, weight loss, cancer", a: "None.", k: "ok", why: "Fever or immunosuppression points to an epidural abscess; cancer to a tumour.", sec: "presentation" },
        { t: "Erections", a: "Has not noticed.", k: "low", why: "Erectile dysfunction is part of the picture but rarely volunteered.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Saddle sensation and anal tone", a: "<b>Reduced pinprick in the saddle; reduced anal tone.</b>", k: "key", why: "Reduced anal tone and saddle sensory loss are lower motor neurone signs of CES.", sec: "presentation" },
        { t: "Legs: power and reflexes", a: "<b>Weak plantarflexion both sides; ankle reflexes absent.</b>", k: "key", why: "Bilateral weakness and reduced reflexes fit cauda equina compression.", sec: "presentation" },
        { t: "Abdomen", a: "Palpable tender bladder.", k: "ok", why: "Painless or painful retention must be relieved.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bladder catheter volume", tier: 1, tat: 15, a: "<b>Catheter drains 900 mL.</b>", k: "key", why: "Confirms retention and relieves it.", sec: "invest" },
        { t: "Blood count, CRP", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Makes an epidural abscess less likely.", sec: "invest" },
        { t: "Plain lumbar X-ray", tier: 2, tat: 60, a: "Normal.", k: "low", why: "An X-ray cannot show a disc; it must never delay MRI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is this?", sec: "presentation",
        teach: "Back pain plus saddle numbness, new urinary retention or incontinence, or weakness in both legs = cauda equina syndrome until an immediate MRI proves otherwise (Merck). Commonest cause: lumbar disc herniation.",
        options: [
          { t: "Cauda equina syndrome: retention, saddle numbness, reduced anal tone, both legs weak", ok: true, why: "These are the defining features of cauda equina compression.", ref: "Merck: Cauda equina syndrome" },
          { t: "Simple sciatica — NSAIDs and rest at home", ok: false, harm: 40, pit: "no-ask", why: "Simple sciatica affects one leg with normal bladder and saddle; sending him home risks permanent incontinence." },
          { t: "Urinary retention from prostate — urology OPD", ok: false, harm: 30, why: "Saddle numbness and leg weakness point to the nerves, not the prostate." },
          { t: "Spinal cord compression above the conus", ok: false, harm: 10, why: "Cord compression gives upper motor neurone signs; he has reduced tone and reflexes." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do now?", sec: "manage", heal: 15,
        teach: "Immediate MRI (CT myelography if no MRI), then immediate surgical decompression for sphincter dysfunction or leg weakness (Merck). In Bhutan MRI and spinal surgery are at the national referral hospital: same-day referral with the catheter in place.",
        options: [
          { t: "Keep the catheter in; same-day referral to JDWNRH for immediate MRI and decompression; analgesia", ok: true, why: "Early decompression gives better recovery; every hour of delay risks permanent deficits.", ref: "Merck; Bhutan note in chapter" },
          { t: "Book outpatient MRI in 6 weeks", ok: false, harm: 40, pit: "wait", why: "Delay leads to permanent incontinence and weakness." },
          { t: "X-ray is normal — discharge with diclofenac", ok: false, harm: 40, why: "A normal X-ray does not exclude a disc; this is an emergency." },
          { t: "Remove the catheter and see if he can void tomorrow", ok: false, harm: 25, why: "Retention must stay drained; waiting for more signs worsens outcome." }
        ] },
      { type: "choose", tag: "Incomplete", scene: "<p>A week later a <b>35-year-old woman</b> has sciatica and <b>new saddle numbness</b>, but she is <b>still passing urine normally</b>.</p>", q: "Does she need the same urgency?", sec: "scenarios",
        teach: "Back pain with saddle numbness but a working bladder is incomplete cauda equina — still an emergency MRI. Acting before complete retention gives the best outcome. Give every back-pain patient safety-net advice on bladder, bowel and saddle symptoms.",
        options: [
          { t: "Yes — incomplete CES: emergency MRI today; safety-net advice", ok: true, why: "Waiting for complete retention gives a worse outcome; early signs must be acted on.", ref: "Merck: Cauda equina syndrome" },
          { t: "No — wait until her bladder stops working", ok: false, harm: 35, pit: "wait", why: "Waiting for complete retention gives a worse outcome." },
          { t: "Physiotherapy and review in a month, no advice", ok: false, harm: 30, pit: "no-net", why: "Without safety-net advice she may return late with permanent damage." },
          { t: "Steroid injection into the back at the district hospital", ok: false, harm: 20, why: "She needs imaging and possible decompression, not an injection." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p>Another day: a <b>55-year-old diabetic</b> has <b>fever, back pain and new leg weakness</b>. CRP is high.</p>", q: "Most likely cause and plan?", sec: "scenarios",
        teach: "Fever or immunosuppression with back pain and leg weakness suggests a spinal epidural abscess — MRI, antibiotics and surgical drainage. Treat the cause of the cauda equina compression.",
        options: [
          { t: "Epidural abscess — urgent MRI, antibiotics after cultures, surgical drainage", ok: true, why: "An abscess compresses the roots and needs both drainage and antibiotics.", ref: "Merck: Cauda equina syndrome" },
          { t: "Diabetic neuropathy — improve sugar control", ok: false, harm: 35, why: "Fever plus new weakness is not neuropathy; the abscess will progress." },
          { t: "Muscle strain — paracetamol", ok: false, harm: 35, why: "Missing an epidural abscess risks paralysis and sepsis." },
          { t: "Antibiotics only, no imaging", ok: false, harm: 20, why: "The abscess must be imaged and usually drained." }
        ] }
    ],
    debrief: `<ul><li><b>Back pain + saddle numbness, new retention or both legs weak</b> = cauda equina until MRI proves otherwise.</li>
      <li><b>Signs:</b> reduced anal tone, saddle loss, reduced reflexes.</li>
      <li><b>Catheter in, same-day referral</b> for MRI and decompression.</li>
      <li><b>Incomplete CES</b> is still an emergency; safety-net every back-pain patient.</li>
      <li><b>Fever or diabetes:</b> think epidural abscess.</li></ul>`
  });

  /* ===================== 5. Serotonin syndrome ===================== */
  add({
    id: "serotonin-fluoxetine-tramadol", chapter: "serotonin-syndrome", chapterTitle: "Serotonin syndrome",
    title: "Fluoxetine, then tramadol", teaser: "A 45-year-old woman on fluoxetine was given tramadol and ondansetron for a painful knee. Six hours later she is agitated, sweating, shaking and hot. Find the clonus and stop the drugs.", specialty: "Toxicology", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Check the Ankles", diagnosis: "Serotonin syndrome (fluoxetine + tramadol + ondansetron)",
    patient: "Woman, 45, teacher", setting: "District hospital emergency, Gelephu",
    vitals: { T: "38.6 °C", HR: "124", BP: "152/92", RR: "22" }, start: 50, target: 145,
    objectives: [
      { t: "Diagnose with the Hunter criteria", stages: [3] },
      { t: "Stop serotonergic drugs, sedate and cool", stages: [4] },
      { t: "Escalate severe hyperthermia and prevent a repeat", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "antipyretic", t: "Antipyretics for the fever." },
      { id: "missed-clonus", t: "Missing clonus." },
      { id: "more-serotonin", t: "Adding another serotonergic drug." }
    ],
    intro: "<p>A 45-year-old teacher takes <b>fluoxetine</b> for depression. Yesterday a clinic gave her <b>tramadol</b> for knee pain and <b>ondansetron</b> for nausea. Six hours later she is <b>agitated, sweating, shaking</b> and has diarrhoea.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "All medicines and timing", a: "<b>Fluoxetine 20 mg daily for a year; tramadol and ondansetron started yesterday; symptoms 6 hours after the second tramadol dose.</b>", k: "key", why: "SSRI + tramadol is the commonest cause; onset is within 24 h, usually 6 h.", sec: "presentation" },
        { t: "Antipsychotic use", a: "None.", k: "ok", why: "Antipsychotics point to NMS, which starts slowly.", sec: "ddx" },
        { t: "Stimulants or alcohol withdrawal", a: "None.", k: "ok", why: "Sympathomimetic use and withdrawal are in the differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Ankle clonus and reflexes", a: "<b>Sustained ankle clonus; brisk reflexes, legs more than arms.</b>", k: "key", why: "Clonus is the key sign; hyperreflexia is lower-limb predominant.", sec: "presentation" },
        { t: "Skin", a: "<b>Sweating heavily.</b>", k: "key", why: "Sweating separates it from anticholinergic toxicity (dry skin).", sec: "ddx" },
        { t: "Tremor and agitation", a: "Coarse tremor; restless, startles easily.", k: "ok", why: "Mental, autonomic and neuromuscular signs together.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CK, creatinine, electrolytes", tier: 2, tat: 60, a: "<b>CK 900 U/L; creatinine normal; K 4.1.</b>", k: "key", why: "Looks for rhabdomyolysis and kidney injury.", sec: "invest" },
        { t: "Blood gas", tier: 2, tat: 30, a: "Mild metabolic acidosis.", k: "ok", why: "Acidosis is a complication in severe cases.", sec: "invest" },
        { t: "Serum serotonin level", tier: 3, tat: 4320, a: "Not available; not used.", k: "low", why: "The diagnosis is clinical, by Hunter criteria.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is the diagnosis?", sec: "presentation",
        teach: "Hunter criteria: a serotonergic drug plus spontaneous clonus; or inducible/ocular clonus with agitation or sweating; or tremor with hyperreflexia; or hypertonia, temperature > 38 °C and ocular/inducible clonus (Merck). About 85% sensitive, > 95% specific.",
        options: [
          { t: "Serotonin syndrome: SSRI + tramadol + ondansetron, clonus with agitation and sweating", ok: true, why: "She meets the Hunter criteria after a classic drug combination.", ref: "Merck: Serotonin syndrome" },
          { t: "Neuroleptic malignant syndrome", ok: false, harm: 15, why: "NMS follows an antipsychotic, starts slowly and has reduced reflexes." },
          { t: "Anticholinergic toxicity", ok: false, harm: 15, why: "Anticholinergic toxicity gives dry skin and no clonus." },
          { t: "Anxiety attack — reassure", ok: false, harm: 35, pit: "missed-clonus", why: "Missing clonus misses a toxicity that can progress to hyperthermia and death." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment now?", sec: "manage", heal: 15,
        teach: "Stop all serotonergic drugs. Diazepam or lorazepam for agitation. Cool the patient. Antipyretics do not work, because the heat comes from muscle. Ondansetron and metoclopramide add risk.",
        options: [
          { t: "Stop fluoxetine, tramadol and ondansetron; benzodiazepine for agitation; external cooling; monitor", ok: true, why: "Removing the drugs, sedating and cooling treats the cause and the heat from muscle.", ref: "Merck: Serotonin syndrome" },
          { t: "Paracetamol for the fever and continue her drugs", ok: false, harm: 30, pit: "antipyretic", why: "Antipyretics do not work on muscle heat, and continuing the drugs worsens it." },
          { t: "Metoclopramide for the nausea", ok: false, harm: 30, pit: "more-serotonin", why: "Metoclopramide is itself serotonergic and adds risk." },
          { t: "Cyproheptadine instead of stopping the drugs", ok: false, harm: 20, why: "Cyproheptadine has weak evidence and is not on the NEML; stopping the drugs comes first." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>Two hours later her temperature is <b>41 °C</b> and her legs are <b>rigid</b>.</p>", q: "What now?", sec: "scenarios",
        teach: "Severe hyperthermia with rigidity needs ICU, intubation and paralysis to stop muscle heat production. Complications: acidosis, rhabdomyolysis, seizures, AKI, DIC.",
        options: [
          { t: "ICU: sedation, intubation and paralysis, active cooling; watch CK, kidneys and clotting", ok: true, why: "Paralysis stops the muscle heat that drives severe hyperthermia.", ref: "Merck: Serotonin syndrome" },
          { t: "More paracetamol and a fan", ok: false, harm: 40, pit: "antipyretic", why: "Antipyretics fail; at 41 °C with rigidity she needs ICU." },
          { t: "Restart tramadol for the pain from rigidity", ok: false, harm: 45, pit: "more-serotonin", why: "Restarting a culprit drug fuels the toxicity." },
          { t: "Observe on the ward for 24 hours", ok: false, harm: 35, why: "Severe hyperthermia can cause DIC, AKI and death within hours." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>She recovers. Before discharge she asks about her depression and knee pain.</p>", q: "Discharge plan?", sec: "manage",
        teach: "Restart the antidepressant cautiously and avoid future combinations. Tramadol with SSRIs is a common cause in Bhutan, where tramadol is widely used. Record the reaction so the next prescriber sees it.",
        options: [
          { t: "Record the reaction; restart antidepressant cautiously; avoid tramadol and other serotonergic add-ons", ok: true, why: "This prevents a repeat combination the next time she has pain or nausea.", ref: "Serotonin syndrome chapter: follow-up" },
          { t: "Restart tramadol at half dose with fluoxetine", ok: false, harm: 30, pit: "more-serotonin", why: "Repeating the combination risks another episode." },
          { t: "Stop all antidepressants for life", ok: false, harm: 15, why: "Depression still needs treatment; restart cautiously." },
          { t: "Amitriptyline for the knee pain with fluoxetine", ok: false, harm: 25, pit: "more-serotonin", why: "Amitriptyline is also serotonergic." }
        ] }
    ],
    debrief: `<ul><li><b>Commonest cause:</b> SSRI + tramadol; onset within 24 h, usually 6 h.</li>
      <li><b>Hunter criteria</b> — check the ankles for clonus.</li>
      <li><b>Stop the drugs, benzodiazepine, cool;</b> antipyretics don't work.</li>
      <li><b>41 °C and rigid:</b> ICU, intubation, paralysis.</li>
      <li>Ondansetron, metoclopramide and amitriptyline add risk.</li></ul>`
  });
})();
