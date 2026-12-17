/* Clinical Quest cases, set 95 (17 Dec 2026, session 4df039a6): DISTRICT MEDICAL OFFICER band 3, set B.
   A vomiting baby (pyloric stenosis and the green-vomit emergencies), a child who fell from a tree,
   coughing blood after old TB, heavy menstrual bleeding, and late vitamin K deficiency bleeding.
   Every threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references.
   Laboratory values in the scenes are illustrative patient data chosen to sit on the correct side of the chapter's thresholds. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Pyloric stenosis and the vomiting baby ===================== */
  add({
    id: "pyloric-mongar-boy", chapter: "acute-abdomen-child", chapterTitle: "Acute Abdomen: Obstruction, Intussusception & Pyloric Stenosis — Children",
    title: "Hungry, and vomiting across the room", teaser: "A 5-week-old boy vomits forcefully after every feed, then wants to feed again. The vomit is milky, not green. Is this theatre tonight — or something to fix first?", specialty: "Paediatric surgery", hue: 25, level: 2, diff: 3, band: 3,
    badge: "Fix the Salts First", diagnosis: "Hypertrophic pyloric stenosis with hypochloraemic alkalosis",
    patient: "Boy, 5 weeks, 3.8 kg", setting: "District hospital, Mongar",
    vitals: { Pulse: "160", "Cap refill": "3 s", Weight: "3.8 kg", Vomit: "milky, projectile" }, start: 55, target: 76,
    decay: { grace: 70, every: 5, drop: 3, why: "Ongoing vomiting deepens his dehydration and alkalosis." },
    objectives: [
      { t: "Recognise pyloric stenosis and know it is urgent, not an emergency", stages: [3, 4] },
      { t: "Rehydrate and correct the electrolytes before surgery", stages: [5, 6] },
      { t: "Recognise the true emergencies: green vomit, intussusception, worm bolus", stages: [7, 8, 9] },
      { t: "Prepare a safe referral and check the groins", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "operate-alkalosis", t: "Operating on pyloric stenosis with uncorrected alkalosis." },
      { id: "feed-green", t: "Feeding a baby with green vomit." },
      { id: "deworm-obstruction", t: "Deworming during a worm obstruction." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>5-week-old boy (3.8 kg)</b> has <b>vomited forcefully after every feed</b> for 4 days. The vomit is <b>milky, not green</b>. He seems hungry straight afterwards.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Colour of the vomit", a: "<b>Milky curds; never green.</b>", k: "key", min: 1, why: "Green vomit means a surgical emergency; non-bilious projectile vomiting fits pyloric stenosis.", sec: "glance" },
        { t: "Feeding and hunger after vomiting", a: "<b>Wants to feed again straight away.</b>", k: "key", min: 1, why: "A hungry baby after vomiting is typical of pyloric stenosis.", sec: "presentation" },
        { t: "Wet nappies and stools", a: "Fewer wet nappies; small stools.", k: "ok", min: 1, why: "Fewer wet nappies show dehydration.", sec: "staging" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration", a: "<b>Sunken fontanelle; capillary refill 3 s.</b>", k: "key", min: 1, why: "He is dehydrated from repeated vomiting.", sec: "presentation" },
        { t: "Abdomen during a test feed", a: "<b>Visible peristalsis; an olive-sized mass right of the midline.</b>", k: "key", min: 1, why: "Peristalsis and a palpable 'olive' are classic signs.", sec: "presentation" },
        { t: "Groins and testes", a: "Normal.", k: "ok", min: 1, why: "Always check the groins and testes in a vomiting child.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Electrolytes and blood gas", tier: 2, tat: 60, a: "<b>Chloride 86, potassium 2.9, bicarbonate 36.</b>", k: "key", why: "Pyloric stenosis causes low chloride and potassium with a high bicarbonate.", sec: "invest" },
        { t: "Ultrasound of the pylorus", tier: 2, tat: 60, a: "<b>Muscle 4 mm thick, 18 mm long.</b>", k: "key", why: "Muscle 3 mm or more thick and 15 mm or more long confirms pyloric stenosis.", sec: "invest" },
        { t: "Capillary glucose", tier: 1, tat: 2, a: "3.8 mmol/L.", k: "ok", why: "Sick, fasting infants can become hypoglycaemic.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Projectile milky vomiting, a hungry baby, an olive mass, and a thick pylorus on ultrasound.", sec: "presentation",
        teach: "Pyloric stenosis: a baby of 2–8 weeks (boys more) with projectile non-bilious vomiting after feeds, hungry, poor weight gain; visible peristalsis and an olive-sized mass; low chloride and potassium with high bicarbonate.",
        options: [
          { t: "Hypertrophic pyloric stenosis", ok: true, why: "Age, non-bilious projectile vomiting, an olive mass and the ultrasound all fit.", ref: "Bhutan STG 2024 §12.4.5; chapter" },
          { t: "Gastro-oesophageal reflux", ok: false, harm: 15, why: "Reflux is effortless posseting in a thriving baby, not projectile vomiting with weight loss." },
          { t: "Gastroenteritis", ok: false, harm: 10, why: "There is no diarrhoea or fever, and there is an olive mass." },
          { t: "Malrotation with volvulus", ok: false, harm: 10, why: "Malrotation causes green vomiting; his vomit is milky." }
        ] },
      { type: "choose", tag: "Urgency", q: "The surgeon at the referral hospital asks: theatre tonight?", sec: "staging",
        teach: "Pyloric stenosis is urgent, not an emergency: rehydrate and correct the electrolytes first (often 24–48 hours). Operating with alkalosis risks post-anaesthetic apnoea.",
        options: [
          { t: "Not tonight: rehydrate and correct the alkalosis and potassium first", ok: true, why: "Surgery with uncorrected alkalosis risks apnoea after anaesthesia.", ref: "Chapter" },
          { t: "Yes, operate tonight before he gets worse", ok: false, harm: 25, pit: "operate-alkalosis", why: "Operating with alkalosis risks post-anaesthetic apnoea." },
          { t: "No surgery: it settles with feeds", ok: false, harm: 20, why: "Pyloromyotomy is the cure; it is done once the salts are corrected." },
          { t: "Keep feeding normally while waiting", ok: false, harm: 20, why: "Feeds stop; he has an NG tube and IV fluids." }
        ] },
      { type: "choose", tag: "Fluids", q: "He has passed urine after a bolus. Which maintenance fluid?", sec: "manage",
        teach: "Stop feeds; NG tube; rehydrate (shock bolus 10 mL/kg, or 20 mL/kg in severe dehydration per STG), then 0.9% saline with 5% dextrose and 20 mmol/L potassium chloride at about 1.5 times maintenance once urine is passed, checking electrolytes 6–12-hourly.",
        options: [
          { t: "0.9% saline + 5% dextrose with 20 mmol/L KCl at about 1.5 × maintenance; electrolytes 6–12-hourly", ok: true, why: "Saline replaces chloride, potassium corrects the low level, and dextrose prevents hypoglycaemia.", ref: "Chapter" },
          { t: "5% dextrose alone", ok: false, harm: 20, why: "Without saline and potassium the alkalosis does not correct." },
          { t: "Saline with 200 mmol/L KCl", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the potassium concentration." },
          { t: "Oral feeds and ORS", ok: false, harm: 20, why: "Feeds stop until after surgery; he vomits everything." }
        ] },
      { type: "choose", tag: "Ready?", q: "When is he ready for surgery?", sec: "manage",
        teach: "Surgery when chloride is normal (about 100 mmol/L or more), bicarbonate has fallen (under about 28 mmol/L) and potassium is normal. Pyloromyotomy cures it and feeds restart within hours.",
        options: [
          { t: "When chloride is about 100 or more, bicarbonate under about 28 and potassium normal", ok: true, why: "Corrected electrolytes make anaesthesia safe.", ref: "Chapter" },
          { t: "As soon as he stops vomiting", ok: false, harm: 15, why: "Readiness is judged by the electrolytes, not by vomiting (he is nil by mouth)." },
          { t: "When bicarbonate rises above 36", ok: false, harm: 20, pit: "operate-alkalosis", why: "A rising bicarbonate means worsening alkalosis." },
          { t: "After 2 weeks of IV fluids", ok: false, harm: 10, why: "Correction usually takes 24–48 hours." }
        ] },
      { type: "choose", tag: "Green vomit", q: "A different baby, 3 weeks old, has sudden green vomiting. His abdomen is soft.", sec: "scenarios",
        teach: "Green (bilious) vomiting in an infant is malrotation with volvulus until proven otherwise: the whole midgut can die within hours. Nil by mouth, NG tube, IV fluids, and urgent referral even if the abdomen is soft.",
        options: [
          { t: "Nil by mouth, NG tube, IV fluids, and urgent escorted referral even with a soft abdomen", ok: true, why: "Malrotation can look benign until the bowel dies.", ref: "Chapter" },
          { t: "Reassure: the abdomen is soft", ok: false, harm: 30, why: "A soft abdomen does not exclude volvulus." },
          { t: "Try feeds again in 2 hours", ok: false, harm: 25, pit: "feed-green", why: "Feeding a baby with green vomit risks aspiration and delays surgery." },
          { t: "Treat as gastroenteritis with ORS", ok: false, harm: 25, why: "Green vomit is a surgical emergency, not gastroenteritis." }
        ] },
      { type: "choose", tag: "Pale and floppy", q: "A 9-month-old 'with gastroenteritis' has bouts of screaming and is now pale and lethargic.", sec: "scenarios",
        teach: "Lethargy and pallor can be the only signs of intussusception: ultrasound. Image-guided enema reduction is first line if there is no peritonitis, perforation or uncorrected shock (it succeeds in about 80–90%).",
        options: [
          { t: "Think intussusception: ultrasound, and refer for enema reduction if there is no peritonitis", ok: true, why: "Episodic colic with a pale, quiet child between bouts is intussusception until proven otherwise.", ref: "Chapter" },
          { t: "Continue ORS for gastroenteritis", ok: false, harm: 25, why: "Calling intussusception gastroenteritis leads to gangrene." },
          { t: "Give loperamide", ok: false, harm: 25, why: "Antimotility drugs are harmful and miss the diagnosis." },
          { t: "Wait for redcurrant-jelly stool before acting", ok: false, harm: 20, why: "The full triad appears in only about a quarter." }
        ] },
      { type: "choose", tag: "Worms", q: "A school-age child is distended, vomiting and passing worms.", sec: "scenarios",
        teach: "Worm bolus: drip and suck (NG tube, IV fluids) usually works; deworm with albendazole only after the obstruction has settled; surgery for peritonitis, volvulus or failure.",
        options: [
          { t: "Drip and suck now; deworm only after the obstruction settles", ok: true, why: "Deworming during obstruction can worsen the bolus.", ref: "Chapter" },
          { t: "Albendazole now", ok: false, harm: 20, pit: "deworm-obstruction", why: "Deworming during obstruction can worsen it." },
          { t: "A laxative to push the worms out", ok: false, harm: 20, why: "Laxatives worsen an obstructed bowel." },
          { t: "Send home with albendazole", ok: false, harm: 25, pit: "deworm-obstruction", why: "An obstructed child needs admission and drip and suck." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "An 8 kg infant with obstruction is being referred. Which pre-referral antibiotics?", sec: "drugs",
        teach: "STG: ampicillin 25 mg/kg IV 6-hourly plus gentamicin 5 mg/kg IV daily (8 kg = 200 mg and 40 mg); add metronidazole 7.5 mg/kg 8-hourly for perforation or peritonitis. Refer with an escort, the NG tube on drainage and fluids running.",
        options: [
          { t: "Ampicillin 200 mg IV 6-hourly + gentamicin 40 mg IV daily", ok: true, why: "25 mg/kg and 5 mg/kg for 8 kg.", ref: "Bhutan STG 2024" },
          { t: "Gentamicin 400 mg", ok: false, harm: 30, pit: "dose-error", why: "That is ten times the gentamicin dose." },
          { t: "Oral amoxicillin", ok: false, harm: 15, why: "He is nil by mouth and needs IV antibiotics." },
          { t: "No antibiotics before referral", ok: false, harm: 10, why: "The STG gives antibiotics for obstruction with illness before referral." }
        ] },
      { type: "choose", tag: "Groin", q: "A preterm infant is irritable and vomiting, with a firm groin lump that no longer goes back.", sec: "manage",
        teach: "Incarcerated inguinal hernia (common in preterm infants): analgesia and gentle sustained reduction by an experienced clinician; repair within 24–72 hours. Failed reduction or signs of strangulation: emergency surgery.",
        options: [
          { t: "Analgesia and gentle sustained reduction; repair within 24–72 hours (surgery now if it fails)", ok: true, why: "Most incarcerated hernias reduce, and early repair prevents recurrence.", ref: "Chapter" },
          { t: "Leave it: hernias in babies are harmless", ok: false, harm: 25, why: "An incarcerated hernia can strangulate the bowel." },
          { t: "Transilluminate it and reassure", ok: false, harm: 15, why: "Transillumination does not exclude a hernia." },
          { t: "Forceful reduction without analgesia", ok: false, harm: 15, why: "Reduction is gentle and sustained, with analgesia." }
        ] }
    ],
    debrief: "<ul><li>Pyloric stenosis: 2–8 weeks, projectile non-bilious vomiting, hungry, olive mass; muscle ≥ 3 mm, length ≥ 15 mm.</li><li>Urgent, not an emergency: 0.9% saline + 5% dextrose + 20 mmol/L KCl at ~1.5 × maintenance; operate when Cl ≥ ~100, HCO₃ < ~28, K normal.</li><li>Green vomit = malrotation until proven otherwise, even with a soft abdomen. Pale, floppy, colic = intussusception.</li><li>Worm bolus: drip and suck, deworm later. Pre-referral: ampicillin 25 mg/kg + gentamicin 5 mg/kg. Always check the groins.</li></ul>"
  });

  /* ===================== 2. Child fallen from a tree ===================== */
  add({
    id: "trauma-tree-girl-tsirang", chapter: "trauma-child", chapterTitle: "Major Trauma — Children",
    title: "Fell from the fruit tree", teaser: "A 7-year-old fell 5 metres from a tree. Her blood pressure is 'normal' — but her heart rate is 150 and her hands are cold. Children compensate until they suddenly don't.", specialty: "Emergency surgery", hue: 15, level: 2, diff: 3, band: 3,
    badge: "Treat the Heart Rate", diagnosis: "Splenic injury with compensated haemorrhagic shock in a child",
    patient: "Girl, 7 years, 22 kg", setting: "District hospital, Tsirang",
    vitals: { Pulse: "150", "Cap refill": "4 s", BP: "88/54", GCS: "14" }, start: 45, target: 22,
    decay: { grace: 17, every: 4, drop: 4, why: "A bleeding child compensates, then collapses suddenly." },
    objectives: [
      { t: "Recognise compensated shock and get access", stages: [2, 3] },
      { t: "Give tranexamic acid and blood by weight and plan spleen care", stages: [4, 5, 6] },
      { t: "Image sensibly and check glucose", stages: [7, 10] },
      { t: "Protect an infant's airway and think of safeguarding", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "wait-bp", t: "Waiting for a low BP before treating shock." },
      { id: "adult-txa", t: "An adult tranexamic acid dose for a small child." },
      { id: "litres", t: "Litres of crystalloid instead of blood." },
      { id: "whole-ct", t: "Whole-body CT for every injured child." }
    ],
    intro: "<p>A <b>7-year-old girl (22 kg)</b> fell about <b>5 metres from a fruit tree</b> 2 hours ago. She is pale, quiet and thirsty.</p>",
    stages: [
      { type: "exam", q: "Primary survey.", hint: "Each step takes about 1 minute.", items: [
        { t: "Circulation: heart rate, capillary refill, BP", a: "<b>Heart rate 150, capillary refill 4 s, BP 88/54</b> (lowest normal for 7 years is about 84).", k: "key", min: 1, why: "Tachycardia and slow refill with a 'normal' BP is compensated shock.", sec: "presentation" },
        { t: "Abdomen", a: "<b>Tender left upper abdomen.</b>", k: "key", min: 1, why: "The spleen is exposed and injured with modest force in children.", sec: "overview" },
        { t: "Airway, breathing, disability", a: "Talking; RR 30; SpO₂ 96% on oxygen; GCS 14.", k: "ok", min: 1, why: "Airway and breathing are maintained; head injury is mild.", sec: "presentation" }
      ] },
      { type: "tests", q: "Bedside tests.", items: [
        { t: "Capillary glucose", tier: 1, tat: 2, a: "5.2 mmol/L.", k: "key", why: "Check glucose in every injured child: small glycogen stores.", sec: "invest" },
        { t: "eFAST ultrasound", tier: 2, tat: 10, a: "<b>Free fluid in the abdomen.</b>", k: "key", why: "eFAST is first-line; free fluid with shock suggests bleeding.", sec: "invest" },
        { t: "Whole-body CT", tier: 3, tat: 120, a: "Not here; not routine in children.", k: "low", why: "NICE advises targeted imaging, not routine whole-body CT, in under-16s.", sec: "invest" }
      ] },
      { type: "choose", tag: "Shock?", q: "Her BP is above the lower limit for her age. Is she in shock?", sec: "overview",
        teach: "Children compensate strongly: tachycardia, cold peripheries and slow capillary refill come before hypotension, which is a late, pre-arrest sign. A rising heart rate with a normal BP may already mean a quarter of the blood volume is lost.",
        options: [
          { t: "Yes: compensated haemorrhagic shock; low BP would be a late, pre-arrest sign", ok: true, why: "Heart rate 150 and refill 4 s mean shock despite the BP.", ref: "Bhutan STG 2024 §1.6; chapter" },
          { t: "No: her BP is normal for age", ok: false, harm: 30, pit: "wait-bp", why: "Waiting for hypotension means waiting for collapse." },
          { t: "She is just frightened", ok: false, harm: 25, why: "Fear does not cause slow capillary refill and free fluid." },
          { t: "Recheck in an hour", ok: false, harm: 25, pit: "wait-bp", why: "A bleeding child can decompensate within minutes." }
        ] },
      { type: "choose", tag: "Access", q: "Two attempts at an IV cannula fail.", sec: "scenarios",
        teach: "After two failed IV attempts, insert an intraosseous needle in the proximal tibia: fast and reliable, and all drugs and blood can be given.",
        options: [
          { t: "Intraosseous needle in the proximal tibia", ok: true, why: "IO access is fast and takes all drugs and blood.", ref: "NICE; chapter" },
          { t: "Keep trying IV for 30 minutes", ok: false, harm: 25, why: "Prolonged attempts delay resuscitation." },
          { t: "Give fluids by mouth", ok: false, harm: 25, why: "A shocked, possibly surgical child needs IV or IO access." },
          { t: "Wait for the transfer team", ok: false, harm: 30, why: "Access and treatment start now." }
        ] },
      { type: "choose", tag: "TXA", q: "Tranexamic acid for 22 kg, within 3 hours of injury?", sec: "drugs",
        teach: "Tranexamic acid 15 mg/kg (maximum 1 g) IV over 10 minutes within 3 hours of injury, then 2 mg/kg/h for 8 hours or until bleeding stops (22 kg = 330 mg, then 44 mg/h).",
        options: [
          { t: "330 mg IV over 10 minutes, then 44 mg/h", ok: true, why: "15 mg/kg and 2 mg/kg/h for 22 kg.", ref: "RCPCH 2012; chapter" },
          { t: "1 g, the adult dose", ok: false, harm: 20, pit: "adult-txa", why: "An adult dose overdoses a small child; use 15 mg/kg." },
          { t: "3.3 g", ok: false, harm: 30, pit: "adult-txa", why: "That is ten times the dose and above the 1 g maximum." },
          { t: "None after 2 hours", ok: false, harm: 15, why: "TXA is given within 3 hours; she is at 2 hours." }
        ] },
      { type: "choose", tag: "Fluids", q: "Which fluid for her shock?", sec: "manage",
        teach: "Blood in 10 mL/kg boluses (red cells and plasma 1:1 by weight), reassessing after each; crystalloid 10 mL/kg only if no blood is available. Avoid litres of crystalloid.",
        options: [
          { t: "Blood 10 mL/kg (220 mL), red cells and plasma 1:1, reassessing after each bolus", ok: true, why: "Blood replaces what she is losing; small boluses avoid overload.", ref: "NICE NG39" },
          { t: "2 litres of saline as fast as possible", ok: false, harm: 25, pit: "litres", why: "Litres of crystalloid dilute clotting factors, cool her and cause oedema." },
          { t: "5% dextrose", ok: false, harm: 25, why: "Dextrose does not resuscitate a bleeding child." },
          { t: "No fluids until surgery", ok: false, harm: 25, why: "She is shocked now and needs blood." }
        ] },
      { type: "choose", tag: "Spleen", q: "After blood she is stable: heart rate 118, refill 2 s.", sec: "manage",
        teach: "Spleen and liver injury in a stable child: non-operative care with observation, bed rest and repeat Hb in a unit that can operate; surgery if unstable despite blood. Involve a surgeon early and transfer.",
        options: [
          { t: "Non-operative care in a unit that can operate: observation, bed rest, repeat Hb; surgeon involved early", ok: true, why: "Most stable children with splenic injury avoid surgery.", ref: "Chapter; STG §1.6" },
          { t: "Splenectomy at once", ok: false, harm: 15, why: "Stable children are usually managed without surgery." },
          { t: "Discharge home now she is better", ok: false, harm: 25, why: "Splenic injuries can bleed again; she needs observation in a surgical unit." },
          { t: "Stop monitoring", ok: false, harm: 20, why: "Repeat Hb and observation detect re-bleeding." }
        ] },
      { type: "choose", tag: "Imaging", q: "Which imaging approach suits injured children?", sec: "invest",
        teach: "Chest X-ray and eFAST first; CT targeted to the head, neck or abdomen as indicated, with paediatric low-dose protocols; no routine whole-body CT in under-16s.",
        options: [
          { t: "Chest X-ray and eFAST first, then targeted CT as indicated", ok: true, why: "Targeted imaging limits radiation without missing injuries.", ref: "NICE" },
          { t: "Whole-body CT for every injured child", ok: false, harm: 10, pit: "whole-ct", why: "Whole-body CT adds radiation and rarely changes care in children." },
          { t: "No imaging at all", ok: false, harm: 15, why: "eFAST and chest X-ray guide care." },
          { t: "A negative FAST excludes spleen injury", ok: false, harm: 15, why: "A negative FAST does not exclude solid-organ injury." }
        ] },
      { type: "choose", tag: "Infant airway", q: "A different patient: an injured 6-month-old on a flat board has noisy breathing.", sec: "overview",
        teach: "Infants have a large occiput: lying flat flexes the neck. Pad under the shoulders to keep the airway neutral; jaw thrust; protect the neck.",
        options: [
          { t: "Pad under the shoulders to keep the airway neutral, and use a jaw thrust", ok: true, why: "The large occiput flexes an infant's neck and blocks the airway.", ref: "Chapter" },
          { t: "A pillow under the head", ok: false, harm: 20, why: "A pillow flexes the neck further." },
          { t: "Head tilt with force", ok: false, harm: 20, why: "Protect the neck; use a jaw thrust." },
          { t: "Sit the infant up", ok: false, harm: 15, why: "The spine must be protected after injury." }
        ] },
      { type: "choose", tag: "Story", q: "Another child's injuries do not fit the story, and the story keeps changing.", sec: "scenarios",
        teach: "Treat the child, then safeguard: full skin check, skeletal survey and eye examination as indicated, careful notes, and report to the child protection team or police as the law requires.",
        options: [
          { t: "Treat, then safeguard: full skin check, careful notes, and report as the law requires", ok: true, why: "Treat first, then protect: missed abuse can kill.", ref: "Chapter; CCPA 2011" },
          { t: "Accept the story", ok: false, harm: 25, why: "Injuries that do not fit the story need safeguarding." },
          { t: "Confront the parents in the ED", ok: false, harm: 15, why: "Treat and document calmly; report through the proper route." },
          { t: "Discharge quickly to avoid trouble", ok: false, harm: 30, why: "Returning a child to danger can be fatal." }
        ] },
      { type: "choose", tag: "Glucose", q: "An injured toddler's glucose is 2.4 mmol/L.", sec: "drugs",
        teach: "Check glucose in every injured child; treat glucose under 3 mmol/L with 10% dextrose 2 mL/kg. Hypoglycaemia mimics or worsens brain injury.",
        options: [
          { t: "10% dextrose 2 mL/kg, then recheck", ok: true, why: "Glucose under 3 mmol/L is treated at once in an injured child.", ref: "Chapter" },
          { t: "50% dextrose 50 mL", ok: false, harm: 25, why: "That is an adult regimen and dangerous for a toddler." },
          { t: "Ignore it until the injuries are treated", ok: false, harm: 20, why: "Hypoglycaemia worsens brain injury." },
          { t: "Oral sugar while lying flat", ok: false, harm: 15, why: "An injured, possibly drowsy child needs IV or IO dextrose." }
        ] }
    ],
    debrief: "<ul><li>Children compensate: tachycardia and slow refill = shock; low BP is a pre-arrest sign.</li><li>IV twice, then IO (proximal tibia).</li><li>TXA 15 mg/kg (max 1 g) over 10 min within 3 h, then 2 mg/kg/h (22 kg = 330 mg, 44 mg/h).</li><li>Blood 10 mL/kg boluses, red cells and plasma 1:1; not litres of crystalloid.</li><li>Stable spleen: non-operative care where surgery is possible. Chest X-ray + eFAST; no routine whole-body CT.</li><li>Infant airway: pad under the shoulders. Glucose under 3: 10% dextrose 2 mL/kg. Story does not fit: safeguard.</li></ul>"
  });

  /* ===================== 3. Haemoptysis after old TB ===================== */
  add({
    id: "haemoptysis-oldtb-karma", chapter: "haemoptysis-adult", chapterTitle: "Haemoptysis (Coughing Blood): Approach",
    title: "Half a cup of blood", teaser: "A farmer treated for TB eight years ago coughs up half a cup of bright red blood. Is the TB back, which side should he lie on, and when is it massive?", specialty: "Respiratory medicine", hue: 355, level: 2, diff: 3, band: 3,
    badge: "Bleeding Side Down", diagnosis: "Non-massive haemoptysis from an aspergilloma in an old TB cavity",
    patient: "Man, 45 years, farmer", setting: "District hospital ward",
    vitals: { Pulse: "92", BP: "128/80", RR: "20", SpO2: "95%" }, start: 55, target: 76,
    decay: { grace: 70, every: 5, drop: 3, why: "Recurrent bleeding can become massive." },
    objectives: [
      { t: "Confirm it is from the lung and grade the bleed", stages: [3, 4] },
      { t: "Find the cause, position him and give tranexamic acid", stages: [5, 6, 7] },
      { t: "Manage massive bleeding, test for TB and investigate smokers", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "side-up", t: "Lying the patient with the bleeding side up." },
      { id: "restart-tb", t: "Restarting TB drugs for bleeding from an old cavity without proof of TB." },
      { id: "no-xpert", t: "Calling blood-streaked sputum bronchitis without testing for TB." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>Karma, a <b>45-year-old farmer treated for TB 8 years ago</b>, has <b>coughed up about half a cup of bright red blood twice today</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cough or vomiting before the blood?", a: "<b>Coughed it up, frothy, bright red.</b>", k: "key", min: 1, why: "Blood after coughing, frothy and bright red, comes from the lung.", sec: "presentation" },
        { t: "Amount and frequency", a: "<b>About half a cup, twice today.</b>", k: "key", min: 1, why: "The amount grades the bleed.", sec: "glance" },
        { t: "Fever, night sweats, weight loss; smoking; anticoagulants", a: "No fever or weight loss; does not smoke; no blood thinners.", k: "ok", min: 1, why: "These point to TB, cancer or a bleeding problem.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nose and mouth", a: "No bleeding source.", k: "key", min: 1, why: "A nosebleed trickling back mimics haemoptysis.", sec: "ddx" },
        { t: "Breathing and SpO₂", a: "Not breathless; SpO₂ 95%; crackles at the right apex.", k: "ok", min: 1, why: "Breathing difficulty would make any bleed massive.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Old right upper-lobe cavity with a round mass inside.</b>", k: "key", why: "A chest X-ray is always done; a mass in an old cavity suggests an aspergilloma.", sec: "invest" },
        { t: "Sputum Xpert MTB/RIF", tier: 2, tat: 60, a: "<b>Negative.</b>", k: "key", why: "Sputum Xpert is mandatory in Bhutan for cough with haemoptysis.", sec: "invest" },
        { t: "FBC, platelets, clotting, group and cross-match", tier: 2, tat: 60, a: "Hb 12.6; platelets and clotting normal.", k: "ok", why: "Exclude anaemia and bleeding disorders.", sec: "invest" }
      ] },
      { type: "choose", tag: "Source", q: "Is this from the lung?", sec: "presentation",
        teach: "Haemoptysis: bright red, frothy, mixed with sputum, after coughing. Haematemesis: dark, coffee-ground, after vomiting. Pseudo-haemoptysis: from the nose or mouth.",
        options: [
          { t: "Yes: frothy bright red blood after coughing, with no nose or mouth source", ok: true, why: "These features mean true haemoptysis.", ref: "Merck" },
          { t: "No: it is from the stomach", ok: false, harm: 10, why: "Stomach blood is dark and follows vomiting." },
          { t: "No: it is from the nose", ok: false, harm: 10, why: "The nose and mouth show no source." },
          { t: "Cannot tell without a CT", ok: false, harm: 5, why: "The history and examination usually tell." }
        ] },
      { type: "choose", tag: "Grade", q: "Half a cup twice today, not breathless, BP normal. How severe?", sec: "glance",
        teach: "Massive haemoptysis: often over 200 mL in 24 hours (1 cup is about 200 mL), or any amount with breathing difficulty or low BP. It kills by drowning the other lung, not by blood loss.",
        options: [
          { t: "Non-massive: about 200 mL in total, with normal breathing and BP", ok: true, why: "He is not breathless and his BP is normal, so this is not yet massive.", ref: "Chapter" },
          { t: "Massive: any blood is massive", ok: false, harm: 5, why: "Massive means large volume or breathing or BP compromise." },
          { t: "Trivial: no action needed", ok: false, harm: 20, why: "Repeated half-cup bleeds need admission and a cause found." },
          { t: "Massive because he is a farmer", ok: false, harm: 5, why: "Occupation does not grade the bleed." }
        ] },
      { type: "choose", tag: "Cause", q: "Old cavity with a round mass; Xpert negative.", sec: "scenarios",
        teach: "Repeated bleeding after TB cure: think aspergilloma or bronchiectasis (CT, Aspergillus serology); do not restart TB drugs without proof of TB.",
        options: [
          { t: "Probable aspergilloma in the old cavity: CT and Aspergillus serology; no TB drugs without proof", ok: true, why: "A mass in an old cavity with a negative Xpert suggests aspergilloma.", ref: "Chapter" },
          { t: "Restart a full TB course now", ok: false, harm: 20, pit: "restart-tb", why: "TB drugs without proof of TB treat the wrong disease." },
          { t: "Lung cancer for certain", ok: false, harm: 10, why: "A round mass in an old cavity is typical of aspergilloma." },
          { t: "Just bronchitis", ok: false, harm: 15, why: "A cavity with a mass is not bronchitis." }
        ] },
      { type: "choose", tag: "Position", q: "The cavity is on the right. How should he lie?", sec: "manage",
        teach: "Lie the patient with the bleeding side down, to protect the good lung from flooding with blood.",
        options: [
          { t: "On his right side (bleeding side down)", ok: true, why: "Bleeding side down keeps blood out of the good left lung.", ref: "Merck" },
          { t: "On his left side", ok: false, harm: 25, pit: "side-up", why: "Bleeding side up floods the good lung." },
          { t: "Flat on his back", ok: false, harm: 10, why: "Bleeding side down protects the good lung." },
          { t: "Head down", ok: false, harm: 15, why: "Head-down does not protect the good lung." }
        ] },
      { type: "choose", tag: "TXA", q: "Which tranexamic acid treatment for non-massive haemoptysis?", sec: "drugs",
        teach: "Nebulised tranexamic acid 500 mg three times daily (5 mL of the 100 mg/mL injection via nebuliser) shortened bleeding in a trial (Wand 2018). IV 1 g slowly for massive bleeding.",
        options: [
          { t: "Nebulised tranexamic acid 500 mg (5 mL) three times daily", ok: true, why: "Inhaled TXA stopped non-massive bleeding faster in a trial.", ref: "Wand 2018" },
          { t: "Nebulised 5,000 mg (50 mL)", ok: false, harm: 25, pit: "dose-error", why: "That is ten times the dose." },
          { t: "Heparin to prevent clots", ok: false, harm: 30, why: "Anticoagulants worsen bleeding." },
          { t: "No treatment for bleeding", ok: false, harm: 10, why: "Tranexamic acid helps, alongside treating the cause." }
        ] },
      { type: "choose", tag: "Massive", q: "That night he coughs up a cupful more, is breathless and his BP falls to 94/60.", sec: "manage",
        teach: "Massive haemoptysis: call for help, oxygen, suction, bleeding side down, two large IV cannulas, cross-match and transfuse for shock, reverse anticoagulation, IV tranexamic acid 1 g slowly, and urgent escorted transfer with suction and airway kit.",
        options: [
          { t: "Call for help, oxygen, suction, bleeding side down, IV access, cross-match, IV TXA 1 g, urgent escorted transfer", ok: true, why: "Massive haemoptysis kills by drowning the good lung; protect it and transfer.", ref: "Merck; chapter" },
          { t: "Sit him upright and wait", ok: false, harm: 30, why: "Massive bleeding needs immediate action." },
          { t: "Codeine and observe", ok: false, harm: 25, why: "Cough suppression is for persistent cough in non-massive bleeding, not massive bleeding." },
          { t: "Transfer alone in the back of a car", ok: false, harm: 30, why: "He needs an escort with suction and airway kit." }
        ] },
      { type: "choose", tag: "TB test", q: "A different patient: a TB contact coughs up blood-streaked sputum.", sec: "pearls",
        teach: "Every patient with cough and haemoptysis is presumptive TB in Bhutan and needs sputum Xpert.",
        options: [
          { t: "Presumptive TB: sputum Xpert", ok: true, why: "Cough with haemoptysis needs a TB test in Bhutan.", ref: "Bhutan TB guideline" },
          { t: "'Just bronchitis': antibiotics only", ok: false, harm: 20, pit: "no-xpert", why: "Missing TB harms the patient and spreads infection." },
          { t: "Start TB treatment without testing", ok: false, harm: 15, why: "Test first; Xpert also detects rifampicin resistance." },
          { t: "Nothing: streaks are normal", ok: false, harm: 20, pit: "no-xpert", why: "Streaks in a TB contact need testing." }
        ] },
      { type: "choose", tag: "Smoker", q: "A 50-year-old heavy smoker with weight loss has haemoptysis; Xpert negative, X-ray unremarkable.", sec: "scenarios",
        teach: "A heavy smoker over 40 with a normal X-ray and negative Xpert needs CT and bronchoscopy for a central cancer.",
        options: [
          { t: "CT and bronchoscopy for a central lung cancer", ok: true, why: "A normal X-ray can miss a central cancer in a heavy smoker.", ref: "Chapter" },
          { t: "Reassure: the X-ray is normal", ok: false, harm: 25, why: "Normal X-ray, no further tests, misses central cancers." },
          { t: "Repeat the X-ray in a year", ok: false, harm: 20, why: "Delay worsens cancer outcomes." },
          { t: "Empirical TB treatment", ok: false, harm: 15, why: "Xpert is negative; investigate for cancer." }
        ] }
    ],
    debrief: "<ul><li>Lung blood: frothy, bright red, after coughing; check the nose and mouth.</li><li>Massive: over ~200 mL/24 h, or any amount with breathlessness or low BP.</li><li>Old cavity + mass + negative Xpert = probable aspergilloma: CT, serology; no TB drugs without proof.</li><li>Bleeding side down. Non-massive: nebulised TXA 500 mg TDS. Massive: oxygen, suction, IV TXA 1 g, blood, escorted transfer.</li><li>Cough + haemoptysis = Xpert. Smoker over 40 with normal X-ray: CT and bronchoscopy.</li></ul>"
  });

  /* ===================== 4. Heavy menstrual bleeding ===================== */
  add({
    id: "aub-fibroids-trashigang", chapter: "aub-adult", chapterTitle: "Abnormal Uterine Bleeding (AUB)",
    title: "Clots every month", teaser: "A 38-year-old has had heavy periods with clots for a year. Her Hb is 9.2 and her uterus is bulky. What do you check before any hormone, and what stops the bleeding?", specialty: "Gynaecology", hue: 320, level: 2, diff: 3, band: 3,
    badge: "Test Before Treating", diagnosis: "Heavy menstrual bleeding from fibroids with iron-deficiency anaemia",
    patient: "Woman, 38 years", setting: "District hospital, Trashigang",
    vitals: { Pulse: "94", BP: "116/74", Hb: "9.2 g/dL", Uterus: "bulky" }, start: 60, target: 76,
    decay: { grace: 70, every: 5, drop: 3, why: "Ongoing heavy bleeding worsens her anaemia." },
    objectives: [
      { t: "Test for pregnancy first and classify with PALM-COEIN", stages: [3, 4] },
      { t: "Treat heavy bleeding and the anaemia", stages: [5, 6] },
      { t: "Handle red flags: acute heavy bleeding, adolescents, postmenopausal and postcoital bleeding", stages: [7, 8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-preg-test", t: "Hormones without a pregnancy test." },
      { id: "no-pmb-referral", t: "Not referring postmenopausal bleeding." },
      { id: "dose-error", t: "A tenfold dose error." }
    ],
    intro: "<p>A <b>38-year-old woman</b> has had <b>heavy periods with clots for a year</b>. She feels tired climbing to her village.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern of bleeding", a: "<b>Regular but heavy, with clots</b>; no bleeding between periods or after sex.", k: "key", min: 1, why: "The pattern separates heavy menstrual bleeding from intermenstrual or postcoital bleeding.", sec: "presentation" },
        { t: "Bleeding since menarche, other bleeding, medicines", a: "Normal periods until a year ago; no other bleeding; no medicines.", k: "ok", min: 1, why: "Lifelong heavy bleeding suggests a bleeding disorder.", sec: "presentation" },
        { t: "Contraception and last period", a: "No contraception; last period 2 weeks ago.", k: "key", min: 1, why: "Pregnancy must be excluded first.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor and pulse", a: "Pale; pulse 94.", k: "ok", min: 1, why: "Anaemia symptoms guide urgency.", sec: "presentation" },
        { t: "Abdomen and bimanual", a: "<b>Bulky, irregular uterus.</b>", k: "key", min: 1, why: "A bulky uterus suggests fibroids.", sec: "presentation" },
        { t: "Speculum", a: "Normal cervix.", k: "ok", min: 1, why: "A speculum looks for cervical causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pregnancy test", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Test for pregnancy before any hormone.", sec: "glance" },
        { t: "FBC and ferritin", tier: 2, tat: 60, a: "<b>Hb 9.2</b>; low ferritin.", k: "key", why: "Heavy bleeding causes iron-deficiency anaemia.", sec: "invest" },
        { t: "Pelvic ultrasound", tier: 2, tat: 60, a: "<b>Two intramural fibroids.</b>", k: "key", why: "Ultrasound at district hospitals shows structural causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "What must come before any hormonal treatment?", sec: "pearls",
        teach: "Do a pregnancy test (and Hb) first: hormones without a pregnancy test can miss a pregnancy.",
        options: [
          { t: "A pregnancy test", ok: true, why: "Pregnancy complications can present as bleeding, and hormones must not be given blindly.", ref: "Chapter" },
          { t: "Start the combined pill straight away", ok: false, harm: 20, pit: "no-preg-test", why: "Hormones without a pregnancy test risk missing a pregnancy." },
          { t: "Hysterectomy referral first", ok: false, harm: 15, why: "Assessment and medical treatment come first." },
          { t: "Endometrial biopsy in everyone", ok: false, harm: 10, why: "Sampling is for age 45 or more, risk factors or postmenopausal bleeding." }
        ] },
      { type: "choose", tag: "Classify", q: "Using PALM-COEIN, what is the likely cause?", sec: "overview",
        teach: "PALM (structural): Polyp, Adenomyosis, Leiomyoma, Malignancy. COEIN (non-structural): Coagulopathy, Ovulatory dysfunction, Endometrial, Iatrogenic, Not yet classified.",
        options: [
          { t: "Leiomyoma (fibroids): a structural cause", ok: true, why: "A bulky uterus with fibroids on ultrasound is the L of PALM.", ref: "FIGO PALM-COEIN" },
          { t: "Ovulatory dysfunction", ok: false, harm: 5, why: "Her cycles are regular, and fibroids explain the bleeding." },
          { t: "Coagulopathy", ok: false, harm: 5, why: "No lifelong bleeding or other bleeding sites." },
          { t: "Malignancy, certain", ok: false, harm: 10, why: "Fibroids explain it; sampling is not needed at 38 without risk factors." }
        ] },
      { type: "choose", tag: "Treat", q: "Which treatment during her periods?", sec: "drugs",
        teach: "Chronic heavy menstrual bleeding: tranexamic acid 1 g three times daily during menses (up to 4 days) plus ibuprofen 400 mg three times daily; the combined pill, progestogens, LNG-IUS or DMPA are options; refer for LNG-IUS, myomectomy or hysterectomy depending on findings and wishes.",
        options: [
          { t: "Tranexamic acid 1 g TDS during menses (up to 4 days) + ibuprofen 400 mg TDS; refer for longer-term options", ok: true, why: "TXA and an NSAID during menses reduce heavy bleeding.", ref: "Chapter; Bhutan STG 2024 §11.10" },
          { t: "Tranexamic acid 10 g TDS", ok: false, harm: 25, pit: "dose-error", why: "That is ten times the dose." },
          { t: "Tranexamic acid every day all month", ok: false, harm: 10, why: "TXA is taken during menses only, up to 4 days." },
          { t: "No treatment: periods are normal", ok: false, harm: 15, why: "Heavy bleeding with Hb 9.2 needs treatment." }
        ] },
      { type: "choose", tag: "Anaemia", q: "Her Hb is 9.2 with low ferritin. What else?", sec: "drugs",
        teach: "Iron for anaemia: 60–120 mg elemental iron daily.",
        options: [
          { t: "Oral iron 60–120 mg elemental daily", ok: true, why: "Iron replaces what heavy bleeding has lost.", ref: "Chapter" },
          { t: "Blood transfusion now", ok: false, harm: 10, why: "She is stable with Hb 9.2; oral iron is enough." },
          { t: "No iron until the bleeding stops", ok: false, harm: 10, why: "Iron starts now alongside treatment of the bleeding." },
          { t: "Iron 600–1,200 mg elemental daily", ok: false, harm: 20, pit: "dose-error", why: "That is ten times the dose." }
        ] },
      { type: "choose", tag: "Acute", q: "A different woman: still bleeding heavily, Hb 5.", sec: "scenarios",
        teach: "Acute heavy bleeding: resuscitate and transfuse, tranexamic acid, high-dose progestogen (medroxyprogesterone 10–20 mg three times daily for 7 days) or the combined pill, gynaecology review, and D&C if failing.",
        options: [
          { t: "Resuscitate and transfuse, tranexamic acid, high-dose progestogen, gynaecology review", ok: true, why: "Hb 5 with ongoing bleeding needs blood and active control.", ref: "Chapter" },
          { t: "Oral iron and review in a month", ok: false, harm: 30, why: "Hb 5 with active bleeding is an emergency." },
          { t: "Ibuprofen alone", ok: false, harm: 20, why: "Acute heavy bleeding needs resuscitation and hormones." },
          { t: "Send home with advice", ok: false, harm: 30, why: "She needs admission and transfusion." }
        ] },
      { type: "choose", tag: "Adolescent", q: "A 15-year-old has had very heavy periods since her first period.", sec: "populations",
        teach: "Heavy bleeding from menarche: screen for von Willebrand disease; anovulatory cycles are common in adolescents.",
        options: [
          { t: "Screen for a bleeding disorder such as von Willebrand disease", ok: true, why: "Heavy bleeding since menarche suggests a coagulopathy.", ref: "Chapter" },
          { t: "Reassure: it is normal for teenagers", ok: false, harm: 15, why: "Very heavy bleeding since menarche needs screening." },
          { t: "Hysterectomy", ok: false, harm: 30, why: "Hysterectomy is never the answer for an adolescent." },
          { t: "Endometrial biopsy", ok: false, harm: 15, why: "Coagulopathy screening comes first." }
        ] },
      { type: "choose", tag: "Postmenopausal", q: "A 62-year-old has vaginal bleeding 10 years after her menopause.", sec: "pearls",
        teach: "Refer all postmenopausal bleeding for endometrial sampling: not referring misses cancer.",
        options: [
          { t: "Refer for assessment and endometrial sampling", ok: true, why: "Postmenopausal bleeding can be endometrial cancer.", ref: "Bhutan STG 2024 §11.10" },
          { t: "Reassure: it is hormonal", ok: false, harm: 25, pit: "no-pmb-referral", why: "Not referring postmenopausal bleeding misses cancer." },
          { t: "Start the combined pill", ok: false, harm: 20, why: "Hormones hide the cause and delay a cancer diagnosis." },
          { t: "Tranexamic acid and no referral", ok: false, harm: 20, pit: "no-pmb-referral", why: "All postmenopausal bleeding is referred." }
        ] },
      { type: "choose", tag: "Postcoital", q: "A 40-year-old has bleeding after sex.", sec: "ddx",
        teach: "Postcoital bleeding: speculum examination for cervical cancer or a polyp, and make sure cervical screening is up to date.",
        options: [
          { t: "Speculum examination for cervical cancer or a polyp; check her screening", ok: true, why: "Postcoital bleeding can be the first sign of cervical cancer.", ref: "Chapter" },
          { t: "Treat as heavy periods", ok: false, harm: 15, why: "Postcoital bleeding has different causes." },
          { t: "Reassure without examining", ok: false, harm: 25, why: "A speculum examination is needed." },
          { t: "Antibiotics only", ok: false, harm: 15, why: "Examine the cervix first; antibiotics do not find cancer." }
        ] }
    ],
    debrief: "<ul><li>Pregnancy test and Hb first; never hormones blindly.</li><li>PALM (polyp, adenomyosis, leiomyoma, malignancy) – COEIN.</li><li>HMB: TXA 1 g TDS during menses (up to 4 days) + ibuprofen 400 mg TDS; COC, progestogen, LNG-IUS; iron 60–120 mg elemental.</li><li>Acute heavy bleeding: transfuse, TXA, high-dose progestogen. Heavy since menarche: screen for von Willebrand.</li><li>Refer all postmenopausal bleeding; postcoital bleeding needs a speculum.</li></ul>"
  });

  /* ===================== 5. Late vitamin K deficiency bleeding ===================== */
  add({
    id: "vkdb-homebirth-6wk", chapter: "vitamin-k-deficiency-bleeding", chapterTitle: "Vitamin K deficiency bleeding in infants",
    title: "Born at home, bleeding at six weeks", teaser: "A 6-week-old breastfed baby born at home is drowsy, with a bulging fontanelle and oozing from her BCG site. She never had the vitamin K injection.", specialty: "Neonatology", hue: 50, level: 2, diff: 3, band: 3,
    badge: "Point One Millilitre", diagnosis: "Late vitamin K deficiency bleeding with intracranial haemorrhage",
    patient: "Girl, 6 weeks, 4 kg", setting: "District hospital",
    vitals: { Pulse: "170", Fontanelle: "bulging", Weight: "4 kg", Colour: "pale, jaundiced" }, start: 45, target: 76,
    decay: { grace: 70, every: 5, drop: 4, why: "Intracranial bleeding worsens while clotting stays uncorrected." },
    objectives: [
      { t: "Recognise late VKDB and give vitamin K at the right dose without waiting", stages: [3, 4, 5, 6] },
      { t: "Manage the intracranial bleed and look for cholestasis", stages: [7, 8] },
      { t: "Prevent VKDB and know the mimics", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "ten-mg", t: "Giving 1 mL (10 mg) instead of 0.1 mL." },
      { id: "wait-pt", t: "Waiting for the PT before giving vitamin K." },
      { id: "home-births", t: "Not checking home-born babies for vitamin K." }
    ],
    intro: "<p>A <b>6-week-old girl (4 kg)</b>, <b>born at home</b> and exclusively breastfed, is drowsy and has vomited. Her <b>fontanelle is bulging</b> and her BCG site is oozing.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vitamin K at birth", a: "<b>Born at home; no vitamin K injection.</b>", k: "key", min: 1, why: "Home births may miss the vitamin K injection.", sec: "glance" },
        { t: "Feeding and jaundice", a: "<b>Exclusively breastfed; yellow since birth.</b>", k: "key", min: 1, why: "Late VKDB is often a well, breastfed baby with prolonged jaundice.", sec: "presentation" },
        { t: "Mother's medicines in pregnancy", a: "None.", k: "ok", min: 1, why: "Maternal anticonvulsants or rifampicin cause early VKDB.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fontanelle and alertness", a: "<b>Bulging fontanelle; drowsy.</b>", k: "key", min: 1, why: "These suggest intracranial haemorrhage.", sec: "presentation" },
        { t: "Skin and injection sites", a: "<b>Oozing BCG site; a few bruises.</b>", k: "key", min: 1, why: "Bleeding from injection sites is typical of VKDB.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (vitamin K is given while these are sent).", items: [
        { t: "PT/INR and APTT", tier: 2, tat: 60, a: "<b>Both prolonged.</b>", k: "key", why: "A prolonged PT that corrects with vitamin K confirms VKDB.", sec: "invest" },
        { t: "Platelets and fibrinogen", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Normal platelets and fibrinogen separate VKDB from DIC.", sec: "invest" },
        { t: "Conjugated bilirubin and LFT", tier: 2, tat: 60, a: "Conjugated bilirubin raised.", k: "ok", why: "Cholestasis underlies some late VKDB.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "A home-born, breastfed 6-week-old without vitamin K, bleeding with a bulging fontanelle.", sec: "glance",
        teach: "Late VKDB (2–12 weeks) occurs in breastfed infants not given vitamin K and can cause intracranial haemorrhage.",
        options: [
          { t: "Late vitamin K deficiency bleeding with probable intracranial haemorrhage", ok: true, why: "Age, breastfeeding, no vitamin K and the bleeding pattern all fit.", ref: "Merck" },
          { t: "Meningitis only", ok: false, harm: 15, why: "Bleeding sites and a prolonged PT point to VKDB." },
          { t: "Haemophilia", ok: false, harm: 10, why: "Haemophilia gives a normal PT; hers is prolonged, and she is a girl." },
          { t: "Swallowed maternal blood", ok: false, harm: 15, why: "That occurs in well newborns, not a drowsy 6-week-old with a bulging fontanelle." }
        ] },
      { type: "choose", tag: "Treat now", q: "The PT result will take an hour. What now?", sec: "manage",
        teach: "Give vitamin K at once (1 mg IM, SC or slow IV); do not wait for the PT. Add fresh frozen plasma 10–15 mL/kg for severe bleeding or intracranial haemorrhage.",
        options: [
          { t: "Vitamin K 1 mg slowly IV now, plus fresh frozen plasma for the intracranial bleed", ok: true, why: "Vitamin K corrects the PT within hours; plasma acts faster for a severe bleed.", ref: "Merck; chapter" },
          { t: "Wait for the PT before giving vitamin K", ok: false, harm: 25, pit: "wait-pt", why: "Waiting delays treatment of an intracranial bleed." },
          { t: "Vitamin K 10 mg", ok: false, harm: 25, pit: "ten-mg", why: "That is ten times the dose." },
          { t: "Platelet transfusion only", ok: false, harm: 20, why: "Her platelets are normal; the problem is clotting factors." }
        ] },
      { type: "choose", tag: "Volume", q: "Bhutan's vitamin K is 10 mg/mL. How much is 1 mg?", sec: "glance",
        teach: "Phytomenadione 10 mg/mL: 1 mg is 0.1 mL; draw it up with a 1 mL syringe. Giving 1 mL (10 mg) is a tenfold overdose.",
        options: [
          { t: "0.1 mL, drawn up in a 1 mL syringe", ok: true, why: "1 mg ÷ 10 mg/mL = 0.1 mL.", ref: "Bhutan NEML 2025; chapter" },
          { t: "1 mL", ok: false, harm: 25, pit: "ten-mg", why: "1 mL is 10 mg, a tenfold overdose." },
          { t: "0.01 mL", ok: false, harm: 15, why: "That is a tenth of the dose." },
          { t: "10 mL", ok: false, harm: 30, pit: "ten-mg", why: "That is a hundredfold overdose." }
        ] },
      { type: "choose", tag: "Plasma", q: "Fresh frozen plasma at 10–15 mL/kg for 4 kg?", sec: "drugs",
        teach: "Fresh frozen plasma 10–15 mL/kg for severe bleeding or intracranial haemorrhage (4 kg = 40–60 mL).",
        options: [
          { t: "40–60 mL", ok: true, why: "10–15 mL/kg for 4 kg gives 40–60 mL.", ref: "Chapter (expert opinion)" },
          { t: "400–600 mL", ok: false, harm: 30, why: "That is ten times the volume and would overload her." },
          { t: "4–6 mL", ok: false, harm: 15, why: "That is a tenth of the volume." },
          { t: "None: vitamin K alone", ok: false, harm: 15, why: "With an intracranial bleed, plasma is added." }
        ] },
      { type: "choose", tag: "Brain", q: "CT confirms a subdural haemorrhage. She has a seizure.", sec: "manage",
        teach: "Intracranial haemorrhage: resuscitate, control seizures, and refer to neurosurgery.",
        options: [
          { t: "Resuscitate, treat the seizure, and refer urgently to neurosurgery", ok: true, why: "An intracranial bleed needs seizure control and neurosurgical care.", ref: "Chapter" },
          { t: "Observe on the ward", ok: false, harm: 25, why: "She needs active treatment and referral." },
          { t: "A lumbar puncture", ok: false, harm: 25, why: "An LP is dangerous with raised pressure and a bleed." },
          { t: "Heparin", ok: false, harm: 35, why: "Anticoagulants worsen bleeding." }
        ] },
      { type: "choose", tag: "Jaundice", q: "Her conjugated bilirubin is raised. Why does it matter?", sec: "manage",
        teach: "Investigate cholestasis in late VKDB: cholestatic infants absorb vitamin K poorly and may need repeated doses (see biliary atresia).",
        options: [
          { t: "Cholestasis may underlie the VKDB: investigate it (biliary atresia must be excluded)", ok: true, why: "Cholestasis reduces vitamin K absorption.", ref: "Chapter" },
          { t: "Normal breast-milk jaundice", ok: false, harm: 15, why: "A raised conjugated bilirubin is never normal." },
          { t: "Phototherapy will fix it", ok: false, harm: 15, why: "Phototherapy does not treat conjugated jaundice." },
          { t: "Stop breastfeeding", ok: false, harm: 15, why: "Investigate the cholestasis; breastfeeding continues." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "How is this prevented? Select all that apply.", sec: "populations",
        teach: "Vitamin K 1 mg IM at birth (0.5 mg if under 1.5 kg). Home-born babies need a catch-up dose at the first contact, such as the BCG visit.",
        options: [
          { t: "Vitamin K 1 mg IM at birth (0.5 mg if under 1.5 kg)", ok: true, why: "Prophylaxis at birth prevents VKDB.", ref: "Chapter" },
          { t: "Check home-born babies at the first visit and give a catch-up dose", ok: true, why: "Home births may miss the injection." },
          { t: "Ask about vitamin K at the BCG visit", ok: true, why: "Immunisation contacts are a chance to catch up." },
          { t: "Only formula-fed babies need it", ok: false, harm: 15, pit: "home-births", why: "Breastfed babies are at greater risk of late VKDB." }
        ] },
      { type: "choose", tag: "Mimic", q: "A boy has bleeding with a normal PT and a prolonged APTT.", sec: "ddx",
        teach: "Mimics: haemophilia (normal PT, prolonged APTT, male), sepsis with DIC (unwell, low platelets), thrombocytopenia, swallowed maternal blood, and non-accidental injury.",
        options: [
          { t: "Think haemophilia", ok: true, why: "A normal PT with a prolonged APTT in a boy suggests haemophilia.", ref: "Chapter" },
          { t: "VKDB", ok: false, harm: 10, why: "VKDB prolongs the PT; his PT is normal." },
          { t: "DIC", ok: false, harm: 10, why: "DIC gives low platelets and prolongs the PT too." },
          { t: "Normal", ok: false, harm: 15, why: "A prolonged APTT with bleeding is not normal." }
        ] }
    ],
    debrief: "<ul><li>Late VKDB: 2–12 weeks, breastfed, no vitamin K, often prolonged jaundice; can cause intracranial haemorrhage.</li><li>Give vitamin K 1 mg (0.1 mL of 10 mg/mL) now; do not wait for the PT. FFP 10–15 mL/kg for severe bleeding.</li><li>ICH: resuscitate, seizures, neurosurgery. Investigate cholestasis.</li><li>Prevent: 1 mg IM at birth (0.5 mg under 1.5 kg); catch-up for home births at the first visit.</li><li>Normal PT + long APTT in a boy = haemophilia.</li></ul>"
  });
})();
