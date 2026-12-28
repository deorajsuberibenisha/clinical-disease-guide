/* Bhutan guidelines: Standard Guideline for Management of Postpartum Haemorrhage, 2nd edition 2016. Our own summary; pg = printed page, pdf = page in the PDF (printed + 6). Drawn as one full chapter: the topics below fill the sections that name them (top) */
(function () {
const topics = [
{ id: "prevent", pg: "3–6, 17–18", pdf: 10, t: "Preventing bleeding: the third stage of labour",
  one: ["**Oxytocin 10 units IM for every mother**, as soon as the baby is born and you are sure there is no second twin. Active management of this stage halves the risk of heavy bleeding."],
  b: [
    ["do", "Active management, step by step", ["Feel the abdomen: no second baby", "**Oxytocin 10 units IM**", "Left hand on the top of the uterus. Wait until it is firm", "Deliver the placenta by controlled cord traction, **only when the uterus is contracted**", "Note the time. Check the placenta and membranes are complete", "Check again that the uterus stays firm", "Estimate the blood loss. Over 500 mL: put in a drip", "Change gloves. Look carefully for tears, and repair them", "Feel the uterus once more before you leave the mother"]],
    ["dose", "Drugs to prevent bleeding", [
      ["Oxytocin", [["Every birth", "**10 units IM**"], ["High blood pressure or heart disease", "The guideline says 10 units IV as a bolus. **Read the warning below**"]], "Keep at 2–8 °C, away from light"],
      ["Methylergometrine (Methergin)", [["Only if there is no oxytocin", "IM; the guideline gives no dose here"]], "**Never** in high blood pressure or heart disease"],
      ["High-risk mother: oxytocin drip after birth", [["Mix", "40 units in normal saline or Ringer lactate"], ["Rate", "20–40 drops a minute for 4–6 hours"]], "The volume is not given here; other pages use 500 mL"],
      ["High-risk mother: misoprostol", [["Where available", "600 **micrograms** under the tongue"]], ""]]],
    ["s", "Who is at high risk?", ["Bleeding after birth, retained placenta or caesarean before", "Bleeding in this pregnancy", "Twins, or too much fluid around the baby", "Long labour", "Many births before (grand multipara), or a teenage mother", "Anaemia, fibroids, high blood pressure of pregnancy, diabetes of pregnancy", "Bleeding disorder, low platelets, liver disease"]],
    ["do", "High-risk mother: prepare before the birth", ["Plan the birth in a well-equipped hospital", "Large cannula (16–18 G)", "Full blood count on admission", "Cross-match 2 units"]],
    ["s", "Write down at the end of the third stage", ["General look, blood pressure, pulse, temperature", "Uterus, bladder, perineum", "Blood loss"]],
    ["s", "After bleeding: watch closely for 6 hours", ["Colour, pulse, blood pressure, temperature", "Feel the uterus again and again; look at the pad", "Keep the cannula in", "Call for help early"]]],
  cmp: [
    ["Main drug", "Oxytocin 10 units IM", "WHO 2025: oxytocin 10 units IM or IV, the first choice for all births", "No difference", "same", ["whopph25"]],
    ["If a drip is already in", "IM; IV bolus only in high blood pressure or heart disease", "WHO 2025: 10 units IV, **diluted and slow over 1–2 minutes**, is better than IM", "Never push it fast. A fast dose drops the blood pressure", "diff", ["whopph25"]],
    ["Ergometrine to prevent bleeding", "Allowed if there is no oxytocin", "WHO 2025: **not recommended** for prevention", "No oxytocin? Use misoprostol 400 or 600 micrograms by mouth instead", "diff", ["whopph25"]],
    ["When there is no reliable fridge", "Not covered", "WHO 2025: heat-stable carbetocin 100 micrograms IM or IV; if none, misoprostol 400 or 600 micrograms by mouth", "Oxytocin that has been warm may not work", "adds", ["whopph25"]],
    ["Clamping the cord", "Early clamping, to shorten the third stage", "WHO 2025: **do not** clamp before 1 minute, unless the baby must be moved at once for resuscitation", "Wait at least 1 minute", "diff", ["whopph25"]],
    ["Two drugs together in high risk", "Oxytocin drip plus misoprostol", "WHO 2025: use **only one** drug to prevent bleeding", "Give oxytocin well. Keep misoprostol for treatment", "diff", ["whopph25"]],
    ["Tranexamic acid to prevent bleeding", "Not covered", "WHO 2025: not recommended for prevention, at vaginal birth or caesarean", "Keep it for a mother who **is** bleeding", "adds", ["whopph25"]]],
  flag: ["Page 4 advises oxytocin 10 units as an **IV bolus** in heart disease. Page 47 of the same guideline warns that undiluted bolus oxytocin can cause **arrhythmia and cardiac arrest** when the blood pressure is low. Dilute it and give it slowly.", "Page 47 writes misoprostol doses in \"Mg\". The dose is in **micrograms**."] },

{ id: "recognise", pg: "7–8, 12, 15–16, 19–20", pdf: 13, t: "Is she bleeding too much? Measure it",
  one: ["**500 mL or more after birth is postpartum haemorrhage.** Estimates by eye are too low: 30–50% of cases are missed. Measure when you can, and trust the pulse."],
  b: [
    ["tb", "Three words to know", ["Name", "Meaning"], [
      ["Primary", "500 mL or more within 24 hours of birth"], ["Secondary", "Abnormal bleeding from 24 hours to 6 weeks. No volume is set"], ["Minor", "500–1000 mL, no shock"], ["Major", "**Over 1000 mL and still bleeding, or shock**"]]],
    ["s", "How to measure", ["**Best:** a drape with a marked pouch under the buttocks. Note the fluid and urine already in it", "Caesarean: marked suction bottle", "**Weigh** soaked items and take away the dry weight. 1 g = 1 mL", "Go on until the bleeding stops, usually 2–4 hours"]],
    ["tb", "By eye (pictures in the guideline)", ["What you see", "About"], [
      ["Lightly soiled sanitary towel", "30 mL"], ["Small swab 10 × 10 cm, soaked", "60 mL"], ["Sanitary towel, soaked", "100 mL"], ["Incontinence pad", "250 mL"], ["Large swab 45 × 45 cm, soaked", "350 mL"], ["Full kidney dish; pool 100 cm wide on the floor", "500 mL"], ["Blood spilling over the bed", "**1000 mL**"], ["Blood spilling from the bed to the floor", "**2000 mL**"]]],
    ["tb", "What the blood pressure tells you", ["Loss", "Blood pressure", "Signs"], [
      ["500–1000 mL (10–15%)", "**Normal**", "Palpitations, dizzy, fast pulse"], ["1000–1500 mL (15–25%)", "80–100 systolic", "Weak, sweating, fast pulse"], ["1500–2000 mL (25–35%)", "70–80 systolic", "Restless, pale, little urine"], ["2000–3000 mL (35–50%)", "50–70 systolic", "Collapse, gasping, no urine"]]],
    ["tb", "Early or late shock?", ["Early", "Late"], [
      ["Awake, anxious", "Confused or unconscious"], ["Fast pulse", "Weak pulse, 110 or more"], ["Slightly fast breathing", "Fast and shallow, 30 or more"], ["Pale, sweaty", "Very pale; cold, clammy skin"], ["Low blood pressure", "Very low blood pressure"], ["Urine 30 mL an hour or more", "Urine under 30 mL an hour"]]],
    ["red", "Do not be fooled", ["A healthy mother keeps a **normal blood pressure** until she has lost a lot", "She can die within **2–3 hours**", "A mother with anaemia gets into trouble with a smaller loss"]]],
  cmp: [
    ["When to start treatment", "500 mL", "WHO 2025: **300 mL with any** of: pulse over 100, systolic below 100, diastolic below 60, or pulse higher than systolic pressure (shock index over 1). Or 500 mL, whichever comes first", "Start at 300 mL if the pulse or pressure is abnormal", "diff", ["whopph25"]],
    ["Who needs measuring", "A marked drape for high-risk mothers; by eye for the others", "WHO 2025: measure in **every** birth. Drapes are more accurate than the eye; trays and jars are not proven", "Use a drape for every vaginal birth if you have them", "diff", ["whopph25"]],
    ["Most dangerous time", "Watch for 6 hours after bleeding", "WHO 2025: within 24 hours, **above all the first 2 hours**", "Do not leave her alone in the first 2 hours", "adds", ["whopph25"]]],
  flag: ["Two tables give different figures. Page 12 puts 1500–2000 mL at 25–35% of blood volume; page 19 at 30–40%. Both agree on the action.", "A soaked sanitary pad is 100 mL in the pictures (page 15) and 120 mL in the text (page 25)."] },

{ id: "first-steps", pg: "18–21, 23, 47–48", pdf: 24, t: "She is bleeding now: the first minutes",
  one: ["**Shout for help. Rub the uterus. Oxytocin. Two large drips. Then find the cause:** tone, tissue, trauma, thrombin. Do these together, not one after another."],
  b: [
    ["do", "All together", ["**Call the red alert team**", "Lay her flat. Keep her warm. Oxygen 8–10 L a minute by mask", "**Rub the uterus** until it is hard", "Two large cannulas (14–16 G). Take blood: count, group, clotting, **cross-match 4 units**", "**Oxytocin**, doses below", "Fluid fast: normal saline or Ringer lactate, warmed", "Catheter. An empty bladder helps the uterus contract. Aim for urine 30 mL an hour or more", "Is the placenta out, and complete?", "Look for tears of the vagina and cervix", "Keep measuring the loss. Start a fluid chart"]],
    ["tb", "Find the cause: the four Ts", ["Cause", "Clue", "Do"], [
      ["**Tone** (most common)", "Soft, large uterus", "Rub, drugs, compress"], ["**Tissue**", "Placenta not out, or a piece missing", "Remove it"], ["**Trauma**", "Bleeding, but the uterus is **hard**", "Find the tear and sew it. Think of rupture or inversion"], ["**Thrombin**", "Blood does not clot; bleeding from drip sites", "Fresh frozen plasma, platelets, cryoprecipitate"]]],
    ["dose", "Soft uterus: the drugs, in order", [
      ["1. Oxytocin", [["At once", "**10 units IM**"], ["And drip", "**40 units in 500 mL** normal saline, 40 drops a minute"]], "Do not push undiluted oxytocin into a vein if her pressure is low"],
      ["2. Ergometrine", [["IV", "**0.25 to 0.5 mg**, slowly"], ["Repeat", "0.25 mg if needed"]], "**Never** in high blood pressure, pre-eclampsia or heart disease. The hospital chart gives metoclopramide 10 mg IV with it"],
      ["3. Carboprost", [["IM", "**250 micrograms**"], ["Repeat", "After 15 minutes if needed"], ["Most", "**8 doses (2 mg) in all**"]], "Referral hospitals only. See the warning about the chart below"],
      ["If no carboprost: misoprostol", [["Rectum", "600–800 **micrograms**, once"]], "Expect shivering and fever"],
      ["Tranexamic acid", [["IV", "**1 g slowly, over 10 minutes**"], ["Repeat", "1 g after 30 minutes if still bleeding"]], "Give it early. See the comparison"]]],
    ["s", "Still bleeding?", ["**Squeeze:** bimanual compression or press on the aorta", "Condom tamponade", "Prepare theatre, or refer **now**", "Has she lost more than 1000 mL and is still bleeding? Move to theatre"]],
    ["red", "Do not wait", ["Do not wait for laboratory results before you give blood", "Senior staff must come. Deaths in Bhutan were linked to junior doctors calling too late"]]],
  cmp: [
    ["Tranexamic acid", "Only **after** oxytocin and other drugs fail, or for tears", "WHO 2025: part of the **first** treatment for every mother with this bleeding, within 3 hours of birth. 1 g over 10 minutes; again after 30 minutes, or if bleeding returns within 24 hours", "Give 1 g **with** the first drugs. Do not wait for them to fail", "diff", ["whopph25"]],
    ["Working as a bundle", "Steps in order, by cause", "WHO 2025: massage, oxytocic, tranexamic acid, IV fluids, examination, and escalation, given **together**", "Give one task to each person", "adds", ["whopph25"]],
    ["Oxytocin dose for treatment", "10 units IM, and 40 units in 500 mL", "WHO 2025: 10 units IV slowly over 1–2 minutes, or in a small drip over 5–10 minutes; then **10–20 units** over 4 hours. The evidence for any one regimen is limited", "Both are used. IV works faster than IM", "diff", ["whopph25"]],
    ["Misoprostol", "600–800 micrograms by rectum; 1000 on the chart", "WHO 2025: **800 micrograms under the tongue**, if IV oxytocin is missing or fails. No benefit when added to oxytocin", "800 micrograms under the tongue. Do not give 1000", "diff", ["whopph25"]],
    ["Carboprost limit", "2–3 doses (page 20) or 8 doses (page 47)", "Drug label: 250 micrograms, every 15–90 minutes, no more than 2 mg (8 doses)", "If 2–3 doses fail, call for theatre; do not just repeat", "same", ["carblabel"]]],
  flag: ["**Dangerous figure in the hospital flowchart (page 23).** It says carboprost \"1 mL, concentration 1 mg/mL, repeat up to 5 mL\". That is **1 mg a dose and 5 mg in all**. The text (pages 20 and 47), the drug list (page 79) and the drug label all say **250 micrograms a dose, 2 mg in all**. We use 250 micrograms. Read the strength on your ampoule.", "Carboprost can be repeated 2–3 times on page 20 and 8 times on page 47.", "Ergometrine is 0.5 mg on page 20 and 0.25 mg on page 23.", "The oxytocin drip is 40 units in 500 mL on page 20, and in **1 litre** on page 23. Page 47 writes \"40mg IU\"; it means units.", "Carboprost can cause severe spasm of the airways; the guideline does not say so. Avoid it in **asthma**."] },

{ id: "fluids", pg: "18–19, 57–61", pdf: 63, t: "Fluid and first blood",
  one: ["**Normal saline or Ringer lactate, fast, in minutes and not hours.** Loss over 1500 mL usually needs blood. Never use dextrose."],
  b: [
    ["tb", "How much?", ["Loss", "Give"], [
      ["500–1000 mL, no shock", "One 14 G cannula. Normal saline or Ringer lactate only"], ["Up to 1500 mL, bleeding stopped", "Usually crystalloid alone is enough"], ["Over 1500 mL", "**Usually needs red cells**"], ["Over 2000 mL, or shock in spite of fluid", "**Give blood now**"]]],
    ["s", "Rules", ["Up to **3.5 litres** of crystalloid while blood is on the way", "The guideline replaces each litre of blood with about 3.5 litres of fluid, because most of it leaves the veins", "More than 5 litres? Change from saline to Ringer lactate", "Warm the fluid. A cold mother bleeds more", "**No dextrose** (5% dextrose or dextrose saline) and **no colloid**"]],
    ["do", "Which blood?", ["Cross-matched blood is best", "None ready? Three units of **her own group**, or **O RhD negative**, whichever comes first", "Aim to give 2–4 units of red cells fast", "Use a blood warmer if you run it fast", "Decide from how she looks, not from the haemoglobin"]],
    ["tb", "Drip rate for 1 litre", ["Over", "10 drops/mL set", "20 drops/mL set"], [
      ["20 minutes", "Run it wide open", "Run it wide open"], ["4 hours", "40 a minute", "80 a minute"], ["6 hours", "28 a minute", "56 a minute"], ["8 hours", "20 a minute", "40 a minute"]]],
    ["p", "For any other rate", "mL to give, divided by minutes, times drops per mL = **drops a minute**."],
    ["do", "No vein? Cut-down (pages 62–63)", ["The last resort. Every medical officer should know it", "Sites: long saphenous vein at the ankle, cephalic vein at the wrist, or the elbow", "Clean, 1% lignocaine, cut 2–3 cm across the vein", "Free the vein. Tie the far end. Loop the near end", "Small V cut, pass a 14–16 G cannula, tie, close the skin", "The external jugular vein in the neck is another choice", "Take the cannula out within 5 days"]]],
  cmp: [
    ["Which fluid", "Normal saline or Ringer lactate; no colloid", "WHO 2025: isotonic crystalloid, not colloid", "No difference", "same", ["whopph25"]],
    ["How much fluid", "About 3.5 litres for each litre lost", "WHO 2025 gives no fixed volume and warns of **fluid overload**, above all in pre-eclampsia and heart disease", "Give fluid in steps, look again after each, and move to blood early", "diff", ["whopph25"]],
    ["When there is no vein", "Venous cut-down", "WHO's PPH guideline does not cover access", "If your hospital has an intraosseous needle and you are trained, it is faster than a cut-down", "adds", ["whopph25"]]],
  flag: ["Page 58 says no colloids; page 65 says \"crystalloid or colloid\". We follow page 58, and WHO agrees.", "Page 58 starts red cells at a loss **over 40%** of blood volume, but also at 1500 mL and at 2000 mL. Do not wait for 40%."] },

{ id: "placenta", pg: "21–22, 32–37", pdf: 38, t: "Placenta not out: manual removal",
  one: ["**Not out in 30 minutes is a retained placenta.** Empty the bladder and try cord traction once more. If it fails, remove it by hand. Bleeding heavily? Do not wait for 30 minutes."],
  b: [
    ["do", "First", ["Drip, haemoglobin, cross-match 2–3 units", "Empty the bladder. Try controlled cord traction again", "Fails? Gentle vaginal examination. If you feel the placenta coming through the cervix, hold it and draw it out while the other hand supports the uterus", "Still in? Manual removal, by an experienced person"]],
    ["dose", "Before manual removal", [
      ["Oxytocin", [["At once", "10 units IM"], ["Drip", "40 units in 500 mL normal saline, 40–60 drops a minute"]], ""],
      ["Antibiotic", [["Ampicillin", "1 g IV, after a skin test"], ["Metronidazole", "500 mg IV"]], "First dose **before** you start"],
      ["Pain relief", [["Pethidine", "1 mg/kg IM"]], "Anaesthesia is better if you have it"]]],
    ["do", "Removing it by hand", ["Lithotomy position, clean, full sterile technique. Two pairs of gloves on the hand that goes in", "Make a cone with your hand. Follow the cord through the cervix", "Let go of the cord. The **outside hand holds the top of the uterus** all the time", "Find the edge of the placenta. Palm towards the placenta. Separate it with a gentle sideways slicing movement", "Bring it out during a contraction. Do not pull hard", "Draw the membranes out slowly", "Go back once and feel for pieces", "Check that the placenta is complete", "Rub the uterus. Look for tears"]],
    ["s", "Afterwards", ["Oxytocin 40 units in 500 mL normal saline, 40–60 drops a minute, for 4–6 hours", "Pulse, pressure, breathing and bleeding every hour or more often", "Paracetamol for pain"]],
    ["dose", "Fever or chills later: treat as infection", [
      ["Ampicillin", [["IV", "2 g every 6 hours"]], ""], ["Gentamicin", [["IV", "5 mg/kg every 24 hours"]], ""], ["Metronidazole", [["IV", "500 mg every 8 hours"]], "All three, until 48 hours without fever. Still fever at 72 hours: refer"]]],
    ["red", "Stop if it will not separate", ["**A placenta that does not peel off may have grown into the uterus. Do not dig.** You can tear the uterus or start a flood", "Stable: **leave it in**, drip, catheter, keep her warm, and refer to a hospital that can operate"]],
    ["ref", "Do it only with a specialist and anaesthetist", ["Retained placenta more than once before", "Retained placenta after an earlier caesarean", "Collapse that needs long resuscitation", "**Exception:** if bleeding will kill her before she arrives, resuscitate and try where you are"]]],
  cmp: [
    ["When to act", "30 minutes", "WHO 2025: 30 minutes without bleeding, prepare for removal; at once if she bleeds", "No difference", "same", ["whopph25"]],
    ["Oxytocin while the placenta is in", "For everyone with a retained placenta", "WHO 2025: a uterotonic to **treat** a retained placenta only if she is **bleeding**", "Bleeding: give it. Not bleeding: do not lose time on it, prepare for removal", "diff", ["whopph25"]],
    ["Antibiotic", "Ampicillin and metronidazole", "WHO 2025: a preventive antibiotic for every manual removal", "Give it before you begin", "same", ["whopph25"]]],
  flag: ["The guideline gives three antibiotic plans for the same procedure: every 6 and 8 hours with no end (page 22), before the procedure (page 32), or at anaesthesia and **once more 6 hours later** (page 35). For prevention, a short course is meant; full courses are for infection.", "Pethidine is 100 mg on page 21–22, and 1 mg/kg on page 32. Use the weight.", "The drip runs at 20–40 drops a minute on page 21 and 40–60 on page 32."] },

{ id: "tears", pg: "22, 38–46", pdf: 44, t: "Hard uterus but still bleeding: tears",
  one: ["**A firm, empty uterus and heavy bleeding means a tear.** Get a good light and an assistant, look at the whole cervix and vagina, and sew from **above** the top of the tear."],
  b: [
    ["tb", "How deep is it?", ["Degree", "What is torn", "Where to repair"], [
      ["First", "Vaginal lining", "Often heals without stitches"], ["Second", "Down to, but not into, the anal sphincter", "Health centre can repair"], ["Third", "Anal sphincter", "**Theatre**"], ["Fourth", "Into the rectum", "**Theatre**"]]],
    ["do", "Cervix", ["Lithotomy, light, catheter, antiseptic", "An assistant pushes down on the uterus. The guideline calls this the secret of success", "Hold the cervix with ring forceps on both sides of the tear and look all the way round", "Sew with continuous 1/0 catgut or Vicryl, **starting at the top** of the tear", "Cannot reach the top? Clamp it with ring forceps. Open them partly after 4 hours, and take them out after 4 more hours"]],
    ["do", "First and second degree", ["**Always put a finger in the anus** first, and feel for the sphincter. Change gloves", "Local anaesthetic, below. Wait 2 minutes and test", "Vagina: continuous 2/0, starting 1 cm above the top of the tear", "Muscle: interrupted 2/0, not tight", "Skin: interrupted"]],
    ["dose", "Local anaesthetic", [
      ["Lignocaine 0.5%", [["Amount", "About 10 mL"], ["To make it", "2.5 mL of 2% lignocaine + 7.5 mL distilled water"]], "**Pull back the plunger every time.** Into a vein it can cause fits and death"],
      ["High or large tear", [["Pethidine", "1 mg/kg IM"]], ""]]],
    ["do", "Third and fourth degree, in theatre", ["Rectum: interrupted 3/0 or 4/0, 0.5 cm apart", "Cover it with the layer above", "Sphincter: find both ends with Allis clamps, 2–3 interrupted 2/0 stitches", "Feel again with a finger, change gloves, then close as a second degree tear"]],
    ["dose", "After a fourth degree tear", [
      ["Amoxicillin", [["By mouth", "500 mg 3 times a day, 5 days"]], ""], ["Metronidazole", [["By mouth", "400 mg 3 times a day, 5 days"]], "Liquid diet 48 hours, then soft food 3–4 days. **No enema or rectal examination for 2 weeks**"]]],
    ["s", "Blood under the skin (haematoma)", ["Strong pain, swelling, cannot pass urine", "Large or painful: open and drain it under anaesthesia, tie the vessel, close the space"]],
    ["ref", "At a health centre", ["First and second degree: repair with 2/0 catgut", "**Third and fourth degree: do not repair.** Pack with gauze, lay her on her side, catheter, ampicillin 1 g IV, and refer", "Packed the vagina? Take the pack out after 8–24 hours. Write it on the transfer form"]]],
  cmp: [
    ["Looking for tears", "In every mother after birth, and at once if the uterus is hard", "WHO 2025: examination of the genital tract is part of the first bundle", "No difference", "same", ["whopph25"]],
    ["Preventing tears", "Not covered", "WHO 2025: massage of the perineum, warm cloths, or guarding with the hand, as she prefers. **No routine episiotomy**", "Cut only when there is a reason", "adds", ["whopph25"]]],
  flag: ["For third and fourth degree tears, page 43 says to give an injection of \"1 mg/kg IM\" but **leaves out the name of the drug**. The other pages give pethidine at this dose.", "Page 45 allows diazepam 10 mg IV with pethidine for tears beside the urethra. Together they can stop her breathing: have oxygen, a bag and mask, and someone watching her."] },

{ id: "squeeze", pg: "47–52", pdf: 54, t: "Buying time: compression and condom tamponade",
  one: ["**Drugs not working? Use your hands.** Pressing on the aorta is easy to learn and stops most of the bleeding. Then the condom tamponade. Both buy time; they are not the end of treatment."],
  b: [
    ["do", "Press on the aorta", ["One hand in the groin: feel the femoral pulse", "Put the other **fist just at the navel** and press slowly back, down to the spine", "**The femoral pulse disappears: you are pressing hard enough**", "During transfer, the guideline says to let go for 1 minute every 15 minutes"]],
    ["do", "Two hands outside", ["Left hand behind the top of the uterus, as far down as you can", "Right hand flat between navel and pubic bone", "Press the hands together"]],
    ["do", "One hand inside", ["For severe bleeding when outside pressure fails, or after manual removal", "Sterile gloves. Fingers, or the whole fist, in front of the cervix", "The other hand presses the uterus down from outside"]],
    ["s", "Condom tamponade: you need", ["Sterile condom, 500 mL normal saline and a drip set", "Sterile thread, sponge forceps, two pairs of gloves, gauze, a urinary catheter"]],
    ["do", "Condom tamponade: how", ["Put the end of the drip tube inside the condom. **Tie the condom tightly** to the tube", "Run some saline to clear the air. Close the clamp", "Lithotomy, clean, urinary catheter. See the cervix", "Push the condom into the uterus with the sponge forceps", "Squeeze in **250–500 mL**. Stop when bleeding almost stops", "Clamp the tube and tape it to the thigh", "Pack gauze behind the cervix, or use a second filled condom in the vagina, to hold it", "Oxytocin 40 units in 500 mL normal saline, 20–40 drops a minute, for at least 6 hours"]],
    ["tb", "After the condom is in", ["If", "Do"], [
      ["Bleeding goes on", "**Transfer at once, with the condom in place**"], ["Bleeding stops", "Leave it 24–48 hours. Let it down slowly over 10–15 minutes. Antibiotics for 5 days"]]]],
  cmp: [
    ["Pressing on the aorta and the uterus", "Recommended, also for paramedical staff", "WHO 2025: both are recommended to hold the bleeding until proper care is ready", "No difference", "same", ["whopph25"]],
    ["When may you use a balloon?", "Also at health centres and at home births; no transfer needed if the bleeding stops", "WHO 2025: **only** if surgery and blood are quickly available, first treatment was given, tears and retained placenta are ruled out, staff are trained, and she can be watched closely", "At a small centre, use it as a bridge and **refer anyway**, even if the bleeding stops", "diff", ["whopph25"]],
    ["Packing the uterus with gauze", "Allowed, for 24 hours", "WHO 2025: **not recommended**, with plain gauze or with gauze that helps clotting", "Do not pack the uterus. Compress it, use a balloon, or operate", "diff", ["whopph25"]],
    ["Anti-shock garment", "Not covered", "WHO 2025: recommended while waiting for care or on the road", "Useful for long transfers, if your centre has one", "adds", ["whopph25"]]],
  flag: ["The equipment list on page 51 forgets the **condom** itself; it is in the tray list on page 78."] },

{ id: "surgery", pg: "53–56", pdf: 59, t: "When she needs an operation",
  one: ["**Decide early.** If squeezing the uterus with both hands stops the bleeding, a compression stitch will probably work. If it does not, do not lose time: hysterectomy saves her life."],
  b: [
    ["tb", "Choose", ["Operation", "Good for"], [
      ["Uterine artery ligation, with or without the ovarian artery", "First step; the easiest, above all at caesarean"], ["B-Lynch or modified B-Lynch stitch", "Soft uterus that stops bleeding when you squeeze it"], ["Square stitches", "Bleeding from one area of the wall"], ["Stitches under the placental bed", "Placenta praevia at caesarean"], ["Internal iliac artery ligation", "Expert hands. **Tie, do not cut**, the artery"], ["Hysterectomy", "Everything else failed, or she is getting worse"]]],
    ["do", "In theatre", ["Resuscitate **while** you operate. Do not wait until she is stable", "Examine under anaesthesia first: tears, pieces of placenta, rupture", "Squeeze the uterus with both hands while oxytocin runs. Does the bleeding stop? Try to save the uterus", "No, or she is crashing: quick subtotal hysterectomy", "After: intensive care or high-dependency unit"]],
    ["s", "Safety points", ["B-Lynch: keep the cervix open, and stay away from bladder, ureter and bowel", "Internal iliac: beware of the thin vein beneath it. Feel the pulses in the groin and foot before and after", "Every doctor who does caesareans must be able to do a hysterectomy"]],
    ["red", "Hysterectomy is needed early when", ["Bleeding is torrential, above all with placenta praevia", "The transfer to a bigger hospital would take too long", "The uterus is ruptured and cannot be repaired"]]],
  cmp: [
    ["When to operate", "When drugs and simple measures fail", "WHO 2025: the same. If ligation does not stop life-threatening bleeding, subtotal or total hysterectomy", "No difference", "same", ["whopph25"]],
    ["Blocking the artery by X-ray (embolization)", "Not covered", "WHO 2025: recommended if other measures fail **and** the resources exist", "Only for a stable mother, where the service exists", "adds", ["whopph25"]]] },

{ id: "massive", pg: "64–71", pdf: 70, t: "Massive bleeding: the transfusion protocol",
  one: ["**Four units in and still bleeding? Start the massive transfusion protocol.** One person phones the blood bank. Give red cells, plasma and platelets together, and keep her warm."],
  b: [
    ["s", "Start it when", ["4 units given in under 4 hours, still bleeding and unstable", "Loss about 2000–2500 mL and going on", "Signs that blood does not clot, or INR over 1.5", "Fast loss with: pressure down 20%, pulse over 110, confusion, chest pain, oxygen below 95% on oxygen, or no urine"]],
    ["do", "Do", ["The obstetrician or anaesthetist decides. **One named person** phones the blood bank: name, number, place", "Two 18 G drips or larger, catheter, ECG, oximeter. Warm the room and all fluids", "Send: cross-match, blood count, PT, aPTT, INR, fibrinogen, D-dimer, kidney function, **calcium**, potassium, magnesium", "Give the first cycle, below", "Repeat the tests every 30–60 minutes", "Write down vital signs every 10 minutes"]],
    ["tb", "What is in each cycle", ["Product", "Amount"], [
      ["Red cells", "6 units"], ["Fresh frozen plasma", "4 units (15 mL/kg)"], ["Platelets", "5 units"], ["Cryoprecipitate", "10 units if fibrinogen is below 1.5 g/L"]]],
    ["do", "Order of giving", ["2 red cells", "2 plasma", "5 platelets", "2–3 red cells", "2 plasma", "Repeat, then 10 cryoprecipitate"]],
    ["dose", "Drugs", [
      ["Tranexamic acid", [["IV", "1 g"]], "See the comparison for the repeat dose"],
      ["Calcium gluconate 10%", [["IV, slowly", "10 mL if calcium is below 1.1 mmol/L"]], ""],
      ["Vitamin K", [["Dose", "10 mg"]], "The guideline gives no route or speed"]]],
    ["tb", "Aim for", ["Test", "Target"], [
      ["Mean pressure", "About 60 mmHg; systolic 80–100. Higher if she has high blood pressure"], ["Haemoglobin", "Over 7 g/dL"], ["Platelets", "Over 50 × 10⁹/L"], ["INR; PT and aPTT", "Under 1.5; under 1.5 times normal"], ["Fibrinogen", "Over 1.5–2 g/L (2.5 in the chart)"], ["Calcium", "Over 1.1 mmol/L"], ["Temperature; pH", "Over 35 °C; over 7.2"], ["Lactate", "Under 2"]]],
    ["s", "No blood bank?", ["Keep a list of 3–4 **O negative donors** you can call", "Know the group of every mother before labour", "High-risk mother: 2–3 units ready"]]],
  cmp: [
    ["Fibrinogen target", "1.5–2 g/L; treat below 1 (page 69) or 1.5 (page 70)", "WHO 2025: **2 g/L or more**; below 2, about 8–10 units of cryoprecipitate", "Treat below 2 g/L. Low fibrinogen is an early danger sign", "diff", ["whopph25"]],
    ["What to give first when blood does not clot", "Plasma first; cryoprecipitate if that fails", "WHO 2025: fibrinogen or **cryoprecipitate before plasma**", "Ask for cryoprecipitate early if you have it", "diff", ["whopph25"]],
    ["Plasma before results", "Yes, if bleeding is uncontrolled; 1 plasma to 2 red cells", "WHO 2025: not before results **and** 4 units of red cells; if results are late, 1 plasma to 2 red cells", "After 4 units of red cells, do not wait for the laboratory", "diff", ["whopph25"]],
    ["Haemoglobin and platelets", "Over 7 g/dL and over 50", "WHO 2025: the same. One normal haemoglobin early on does not rule out a big loss", "Repeat the test", "same", ["whopph25"]],
    ["Tranexamic acid repeat", "1 g every 8 hours", "WHO 2025: 1 g, and **one** more after 30 minutes or if bleeding returns within 24 hours", "Follow the two-dose plan", "diff", ["whopph25"]]],
  flag: ["The start point is a loss over 2000 mL on page 66, and over 2500 mL on page 70. Start at the lower one.", "The second cycle has 6 units of red cells on page 67, and 4 on page 70.", "The chart on page 70 writes the platelet target as 50 × 10**⁶**; it must be 10**⁹**. It also writes calcium gluconate \"105\"; it means 10%.", "The table lists the start sign \"temperature below 96.5\"; this is Fahrenheit, about **35.8 °C**."] },

{ id: "health-centre", pg: "25–27", pdf: 31, t: "At a health centre or a home birth",
  one: ["**Call for help and transport first, then treat while you wait.** Rub the uterus, oxytocin 10 units IM, large drip, empty the bladder, press on the aorta."],
  b: [
    ["do", "At once", ["Call the emergency obstetric team and the next hospital. Ask what to do", "Lay her flat, no pillow. Keep her warm", "Rub the uterus", "**Oxytocin 10 units IM.** Repeat if needed", "Drip with a 16 or 18 G cannula. Take blood for cross-match in a plain tube to send with her", "Shock: 500 mL normal saline or Ringer lactate **within 30 minutes**. Stable: 40 drops a minute", "Empty the bladder", "Nothing to hand? Put the baby to the breast"]],
    ["tb", "Then, by cause", ["You find", "Do"], [
      ["Soft uterus", "Keep rubbing. Oxytocin again. Press on the uterus or aorta. Condom tamponade. **Refer urgently**"],
      ["Placenta in the vagina", "Lift it out. Check that it is complete"],
      ["Placenta will not come, she is stable", "**Leave it in.** Drip, catheter, warm, refer"],
      ["Hard uterus, small tear", "Sew first and second degree tears"],
      ["Hard uterus, deep tear", "Pack it, lay her on her side, catheter, ampicillin 1 g IV, refer"]]],
    ["s", "In shock", ["Keep the airway open", "Two drips. Raise the legs. Keep her warm", "Send her to a hospital that can operate, with an escort"]],
    ["s", "She is getting better when", ["Systolic pressure is 100 or more", "Pulse is below 100 and steady"]],
    ["s", "How much has she lost?", ["Tampon, soaked: 30 mL", "Pad, soaked: 120 mL", "Cloth, soaked: 500 mL"]],
    ["ref", "Bleeding days or weeks later", ["Drip with a large cannula", "Check temperature, pulse, pressure, breathing, size of the uterus, and the lochia", "Stabilise and **refer all** of them"]]],
  cmp: [
    ["Drug at a home birth without a nurse", "Not covered", "WHO 2025: misoprostol 400 or 600 micrograms by mouth, given by a community health worker, **to prevent** bleeding", "Ask your district whether this is allowed", "adds", ["whopph25"]],
    ["Bleeding and no IV oxytocin", "Oxytocin IM, repeated", "WHO 2025: misoprostol **800 micrograms under the tongue** is a valid choice, above all if she had IM oxytocin already", "If you hold misoprostol, use it while you wait for transport", "adds", ["whopph25"]],
    ["Tranexamic acid", "Not in the health centre kit", "WHO 2025: 1 g IV within 3 hours of birth", "The time runs from the **birth**. If transfer is long, ask whether you can give it before she leaves", "adds", ["whopph25"]]] },

{ id: "transfer", pg: "24, 28–31, 76–79", pdf: 34, t: "Sending her to a bigger hospital",
  one: ["**Stabilise, phone ahead, and keep treating on the road.** Never send her alone, and never stop the drip, the oxytocin or the compression."],
  b: [
    ["do", "Before she leaves", ["Phone the receiving hospital. Agree on the plan", "Two drips, taped and splinted. Oxytocin drip running. Catheter in", "Nothing to eat or drink", "Skilled escort, and a relative. **Relatives who can give blood should come too**", "Fill in the PPH transfer form. It replaces the referral letter"]],
    ["do", "On the road", ["Rub the uterus. Press on the aorta or uterus. Oxytocin 10 units IM again if needed", "Release the aorta 1 minute in every 15", "Oxygen and fluids running. Blankets", "Check colour, pulse, pressure, bleeding, and whether she answers you", "Getting worse? **Stop the vehicle and treat**, or turn to the nearest health facility"]],
    ["tb", "Where to?", ["She needs", "Send to"], [
      ["Care a district hospital can give", "Nearest district hospital"], ["An operation", "**Directly** to the nearest hospital with emergency obstetric surgery"], ["Specialist or intensive care", "Nearest referral hospital"]]],
    ["s", "Helicopter", ["Bleeding after birth is a reason to call it, if the road is long. Daylight and good weather only", "Before the flight: drip, catheter, oxytocin drip", "Have the **weights** of the patient, the attendant and the escort ready", "One attendant and one escort"]],
    ["s", "Transfer kit", ["Normal saline and Ringer lactate, 3 each; three drip sets; cannulas 16 and 18 G", "Oxytocin 4 ampoules, ampicillin 4 vials", "Gloves, syringes, tourniquet, plaster, scissors, splints", "From a district hospital: 2–3 units of blood in an ice box"]],
    ["s", "On arrival", ["Hand over to a named person, with the form", "Say what is **not** in the notes: packs left in, a condom in place, last drug and time"]]],
  cmp: [
    ["Formal plan for referral", "Yes, with a special form", "WHO 2025: recommended", "No difference", "same", ["whopph25"]],
    ["Holding the bleeding on the road", "Press on the aorta **and pack the vagina**", "WHO 2025: compression or an anti-shock garment. It advises against packing the **uterus**", "Pack the vagina only for a vaginal tear or to hold a balloon. Count the gauze and write it down", "diff", ["whopph25"]]] },

{ id: "secondary", pg: "12, 24, 27", pdf: 30, t: "Bleeding 24 hours to 6 weeks after birth",
  one: ["**Think of two causes: a piece of placenta, or infection.** Often both. Admit, take cultures, start antibiotics, scan, and empty the uterus after 6–8 hours of antibiotics."],
  b: [
    ["s", "Causes", ["Pieces of placenta or membrane", "Infection of the uterus", "Opening of a caesarean or rupture wound", "Dead tissue after obstructed labour", "Rare: a tumour of the placenta (trophoblastic disease), or a uterus that shrinks too slowly"]],
    ["do", "In hospital", ["Admit. Resuscitate. Give blood if she needs it", "Blood culture and high vaginal swab, **then** broad-spectrum antibiotics IV", "Ultrasound for pieces of placenta. Clotting tests", "Empty the uterus after **6–8 hours** of antibiotics", "Heavy bleeding? Do not wait: examine and empty under anaesthesia after resuscitation", "Antibiotics IV until the fever is gone, then by mouth for 5 days"]],
    ["dose", "Heavy bleeding while you arrange transfer", [
      ["Oxytocin", [["At once", "10 units IM"], ["Drip", "40 units in 500 mL normal saline, 20 drops a minute"]], ""],
      ["Methylergometrine", [["IV", "If needed; no dose is given on this page"]], "Not in high blood pressure or heart disease"]]],
    ["red", "Take care", ["The uterus is soft at this time and **easy to perforate**. A senior should do it", "Fever with a fast pulse or low pressure: treat as sepsis"]]],
  flag: ["The guideline says \"broad spectrum antibiotics\" but **names none** here. Its plan for infection after manual removal (page 37) is ampicillin 2 g every 6 hours + gentamicin 5 mg/kg once a day + metronidazole 500 mg every 8 hours.", "WHO's 2025 guideline covers the first 24 hours, so there is no comparison on this page."] },

{ id: "ready", pg: "13–14, 74–79", pdf: 19, t: "Be ready: team, tray and drills",
  one: ["**A checked tray, a named team and regular practice.** You will not have time to look for things."],
  b: [
    ["tb", "Two calls", ["Call", "Meaning"], [["**Red alert**", "Life in danger. Everyone on the list comes, on or off duty"], ["**Green alert**", "Urgent help from a few people"]]],
    ["tb", "Who is on the team", ["Level", "Team"], [
      ["Health centre", "Health assistant, nurse-midwife, health worker, caretaker"], ["District hospital", "Medical officer, clinical officer, nurses, laboratory, driver, ward staff"], ["Referral hospital", "Gynaecologist, senior nurse, anaesthetist, theatre, laboratory, blood bank, ward staff"]]],
    ["s", "Tray for every level", ["Normal saline and Ringer lactate, 2 each; two drip sets; cannulas 16 and 18 G, 2 each", "Catheters 14 and 16, urine bag, sterile gloves", "Condom tamponade set: 2 condoms, saline, tubing, thread, sponge holder", "Suture set, 2% lignocaine, pethidine 100 mg, ampicillin"]],
    ["s", "Add at a district hospital", ["Cervix set: 2 Sims speculums, 4 sponge or Green-Armytage forceps, catgut 1/0 and 2/0", "Blood giving set", "**Oxytocin 12 ampoules, methylergometrine 2 ampoules**"]],
    ["s", "Add at a referral hospital", ["Vacuum aspiration and evacuation sets", "Misoprostol 800 micrograms, tranexamic acid 1 g × 2, carboprost 250 micrograms (fridge)"]],
    ["s", "Practise", ["Referral hospital: every 4 months", "District hospital and larger health centres: every 3 months", "Include the laboratory, driver, blood bank and support staff", "Time it: team arrival out of hours, first drip, blood ready", "Talk about it afterwards. Keep a record"]],
    ["s", "Check", ["**Every day:** tray and drugs, in a log book", "Every month: the person in charge"]]],
  cmp: [
    ["Practice drills", "Every 3–4 months", "WHO 2025: simulation is recommended, in training and at work", "No difference", "same", ["whopph25"]],
    ["Tranexamic acid on the tray", "Referral hospitals only", "WHO 2025: part of the first treatment **everywhere**", "Ask for it on every tray that has a drip set", "diff", ["whopph25"]],
    ["Marked drapes on the tray", "Not on the list", "WHO 2025: measure every birth", "Add them", "adds", ["whopph25"]]] },

{ id: "after", pg: "72–73", pdf: 78, t: "Afterwards: talk, iron, and follow-up",
  one: ["Tell her what happened, before she goes home. See her to 6 weeks, then at **6 months and 1 year**. **No milk and no periods** after a big bleed: think of Sheehan syndrome."],
  b: [
    ["s", "A senior talks with her and the family", ["What happened and the likely cause", "What was done", "What may follow", "Bleeding does not harm her chance of another baby. But it may come back (15–30%), so the next birth must be in hospital"]],
    ["tb", "Sheehan syndrome (damaged pituitary; rare)", ["When", "Signs"], [
      ["First weeks", "**No milk**, in spite of good feeding"], ["Months", "**No periods**; loss of pubic and armpit hair; very tired"], ["Late", "Cold, puffy, slow, low blood pressure"]]],
    ["s", "Tests, if she has signs", ["Blood count, glucose, sodium and potassium", "Thyroid tests, cortisol, FSH, LH, prolactin", "Rarely, CT or MRI of the brain"]],
    ["s", "Treatment", ["Replace the missing hormones for life, with a specialist"]],
    ["red", "Low pressure, vomiting or low glucose after a big bleed", ["It can be lack of cortisol. Give the steroid **before** thyroid hormone; the other way round can cause a crisis"]]],
  cmp: [
    ["Iron after birth", "Not covered", "WHO 2025: iron by mouth, with or without folic acid, for 6–12 weeks where anaemia is common", "Check haemoglobin before she goes home, and give iron", "adds", ["whopph25"]],
    ["IV iron", "Not covered", "WHO 2025: if tablets cannot be used, or severe anaemia must be corrected fast. Staff must be able to treat anaphylaxis", "Watch her for 30 minutes after it", "adds", ["whopph25"]]],
  flag: ["Page 73 links Sheehan syndrome with Cushing disease and new type 1 diabetes. This is **not right**: the pituitary makes too little hormone, so cortisol is low, and she tends towards **low** glucose.", "The advice to give the steroid before thyroid hormone is ours; it is standard care but is not in the guideline."] }
];
const PDF = "pdf/bt/pph.pdf";
const P = (n, to) => `<a class="pg" href="${PDF}#page=${n + 6}" target="_blank" rel="noopener">original, page ${n}${to ? "–" + to : ""}</a>`;
const L = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`, O = a => `<ol>${a.map(x => `<li>${x}</li>`).join("")}</ol>`;
const { s, e, d, ok, a, b, chart } = F;
const oxy = dr("oxytocin", "oxytocin"), txa = dr("tranexamic_acid", "tranexamic acid"), miso = dr("misoprostol", "misoprostol"), carbo = dr("carboprost", "carboprost"), ergo = dr("methylergometrine", "ergometrine"), blood = dr("blood_products", "blood");
CDG_BT.chapter({
g: "pph", title: "Bleeding after birth (PPH): Bhutan national guideline 2016", pdf: PDF, topics, age: "Women after birth",
subtitle: "The whole Ministry of Health guideline in clear steps, compared point by point with WHO 2025, with flowcharts and questions",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["pph-preg", "retained-placenta", "placenta-accreta-spectrum", "postpartum-anaemia", "transfusion-adult", "transfusion-reactions", "dic-adult", "shock-adult", "puerperal-preg", "hypopituitarism"],
cmp: [
  ["Does treating early, as a bundle, work?", "Active prevention, then steps by cause", "E-MOTIVE trial, 210,132 vaginal births: marked drapes and one bundle cut severe bleeding, operation for bleeding or death from bleeding from 4.3% to 1.6%. Heavy bleeding was noticed in 93% of cases, against 51%", "Measuring and acting together saves more than any single drug", "adds", ["emotive"]],
  ["Fibrinogen during bleeding (United Kingdom)", "Target 1.5–2 g/L; 2.5 g/L in the chart", "RCOG 2016: keep it above 2 g/L, with cryoprecipitate", "Aim above 2 g/L", "diff", ["rcog52"]]
],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A healthy mother can bleed to death in 2 to 3 hours. <b>Call for help, rub the uterus, give ${oxy}, put in two large drips and find the cause, all at the same time.</b></p>
<div class="glance">
<div><h4>Prevent</h4><p>${oxy} <b>10 units IM</b> for every mother, after the baby is born and a second twin is excluded.</p></div>
<div><h4>PPH means</h4><p><b>500 mL or more</b>. Major: over 1000 mL and still bleeding, or shock.</p></div>
<div><h4>Four causes</h4><p><b>Tone</b> (soft uterus), <b>Tissue</b> (placenta), <b>Trauma</b> (tear), <b>Thrombin</b> (no clots).</p></div>
<div><h4>First drug</h4><p>${oxy} <b>10 units IM</b> and <b>40 units in 500 mL</b> saline, 40 drops a minute.</p></div>
<div><h4>Tranexamic acid</h4><p><b>1 g IV over 10 minutes</b>, within 3 hours of birth. Again after 30 minutes if still bleeding.</p></div>
<div><h4>Next drugs</h4><p>${ergo} <b>0.25 to 0.5 mg</b> IV slowly; ${carbo} <b>250 micrograms</b> IM; ${miso} if there is no carboprost.</p></div>
<div><h4>Use your hands</h4><p>Press on the aorta or squeeze the uterus. Then condom tamponade, 250 to 500 mL.</p></div>
<div><h4>Placenta not out</h4><p>30 minutes without bleeding, or <b>at once</b> if she bleeds.</p></div>
<div><h4>Blood</h4><p>Usually over 1500 mL lost. Four units in and still bleeding: massive transfusion protocol.</p></div>
</div>
${box("red", "Three dangers in the original", L([`<b>Carboprost in the hospital flowchart (page 23) is four times too strong:</b> 1 mg a dose. The right dose is <b>250 micrograms</b>, at most 2 mg in all.`, `<b>Undiluted ${oxy} pushed into a vein</b> can stop the heart in a mother with low pressure. Dilute it and give it slowly.`, `<b>${ergo} never</b> in high blood pressure, pre-eclampsia or heart disease. <b>Carboprost never</b> in asthma.`]))}` },
{ id: "burden", title: "Why it matters in Bhutan", html: `
<p>${P(1, 2)}. Bleeding after birth is the first cause of death of mothers in Bhutan. The guideline counts 234 deaths from 2001 to 2015.</p>
${tbl(["Cause of death", "Share"], [["<b>Bleeding after birth</b>", "<b>44%</b>"], ["Medical illness", "24%"], ["Sepsis", "13%"], ["High blood pressure of pregnancy", "8%"], ["Unknown, obstructed labour and other", "5%, 4% and 3%"]])}
<p>The numbers on the original chart add up to 101% because of rounding. We matched numbers and causes by the order of the chart legend.</p>
${L(["Most deaths were from a preventable kind of bleeding, and most happened after birth at <b>home</b>.", "The death reviews found that junior doctors treated too late, or called a senior too late.", "A healthy woman can die in <b>2 to 3 hours</b>. Survivors may be left with anaemia, infection, poor milk and tiredness."])}` },
{ id: "causes", title: "Causes and risk factors", html: `
<p>${P(8, 12)}</p>
${tbl(["Cause", "Who is at risk"], [
["<b>Tone</b><br>most cases, most deaths", "Many births, twins, too much fluid, a large baby, fibroids, long or very fast labour, infection, anaemia, general anaesthesia"],
["<b>Tissue</b>", "Placenta or membranes left inside. An earlier caesarean raises the risk of a placenta grown into the wall"],
["<b>Trauma</b>", "Forceps, vacuum or caesarean; very fast birth; large baby; episiotomy not closed at its top"],
["<b>Thrombin</b>", "Pre-eclampsia, HELLP, placental abruption, baby dead in the womb over 4 weeks, amniotic fluid embolism, sepsis, bleeding disorder, aspirin or heparin, dengue haemorrhagic fever, massive transfusion"]])}
<h3>Why the uterus stays soft</h3>
${L(["<b>Overstretched</b> muscle squeezes slowly and weakly.", "<b>After many births</b>, scar tissue replaces muscle.", "<b>Anaemia:</b> the muscle has too little oxygen to work.", "<b>PPH before:</b> it returns in 15 to 30%.", "<b>Placenta praevia:</b> the lower part of the uterus has little muscle.", "<b>Fibroid or left-over tissue</b> keeps the wall from closing."])}
<h3>What staff can change</h3>
${L(["Do not let labour go on and on. Treat dehydration.", "Caesarean loses about 600 to 1000 mL. Prefer spinal to general anaesthesia, which relaxes the uterus.", "<b>Never pull the cord while the uterus is soft.</b> It can tear the placenta, or turn the uterus inside out."])}
<h3>Rupture of the uterus</h3>
<p>About 1 in 400 to 1 in 4000 births. Risk 0.5% with a scar in the lower segment and 2.2% with an old classical scar. Higher after more than one caesarean, a T-shaped or vertical cut, infection after caesarean, or removal of fibroids. Without a scar: many births, or a baby too large for the pelvis.</p>
<h3>Uterus turned inside out (inversion)</h3>
<p>Rare and easy to miss. Usually from pulling on the cord before the uterus is firm, or a placenta at the top of the uterus. The guideline describes it but gives <b>no treatment steps</b>. Think of it when shock is worse than the visible bleeding or the uterus cannot be felt; push it back at once and call a senior.</p>` },
{ id: "physiology", title: "How the placenta separates", html: `
<p>${P(3)}</p>
${chart("Normal third stage", [s("Baby is born"), a, s("Uterus contracts and becomes smaller"), a, s("Placenta cannot shrink with it, so it peels off"), a, s("A clot behind the placenta helps to push it off"), a, s("Placenta and membranes come out"), a, ok("Muscle squeezes the open vessels shut. This, not clotting, is the main brake on bleeding")])}` },
{ top: "prevent", post: chart("Third stage: what to do for every birth", [s("Baby born. Dry the baby; put on the mother"), a, d("Second twin?"), a, b([["Yes", e("No oxytocin yet. Deliver the second baby first")], ["No", ok("Oxytocin 10 units IM")]]), a, s("Wait at least 1 minute, then clamp the cord (WHO)"), a, d("Uterus firm?"), a, b([["Firm", s("Controlled cord traction, other hand holds the uterus back")], ["Soft", e("Do not pull. Wait or rub")]]), a, s("Check placenta, uterus, tears and blood loss"), a, d("Bleeding too much?"), a, b([["Yes", e("Red alert. PPH steps")], ["No", ok("Watch closely, above all for 2 hours")]])]) },
{ top: "recognise", post: `<h3>Bedside tool</h3><div class="calc" data-calc="pphcheck"></div>` },
{ top: "first-steps", pre: chart("Bleeding after birth: hospital pathway", [
e("Red alert. Rub the uterus. Oxygen. Two drips. Bloods. Catheter"), a, e("Oxytocin 10 units IM, then 40 units in 500 mL. Tranexamic acid 1 g IV"), a, d("Is the placenta out and complete?"), a, b([["No", e("Tissue: cord traction, then manual removal")], ["Yes", s("Go on")]]), a, d("Is the uterus soft or hard?"), a, b([
["Soft", s("Tone: rub, ergometrine, carboprost or misoprostol"), s("Squeeze the uterus or press on the aorta"), s("Condom tamponade")],
["Hard", s("Trauma: look at cervix, vagina and perineum"), ok("Sew the tear"), e("No tear seen and shock: think of rupture")]]), a, d("Does the blood clot?"), a, b([["No", e("Thrombin: cryoprecipitate, plasma, platelets")], ["Yes", s("Go on")]]), a, d("Still bleeding, or over 1000 mL?"), a, b([["Yes", e("Theatre: stitch, tie vessels, hysterectomy"), s("No theatre: refer now, with compression")], ["No", ok("Oxytocin drip. Watch closely for at least 6 hours")]])]) },
{ id: "drugs", title: "The four drugs side by side", html: `
<p>${P(47, 48)}</p>
${tbl(["", "Oxytocin", "Ergometrine", "Misoprostol", "Carboprost"], [
["Choice", "First, always", "If oxytocin fails", "If carboprost is missing", "Referral hospitals"],
["Works in", "2 to 3 minutes IM", "6 to 7 minutes IM; 45 seconds IV", "Peak 13 to 42 minutes", "Not given"],
["Lasts", "Short: needs a drip", "2 to 4 hours", "Not given", "Not given"],
["Route", "IM, IV", "IM, IV", "Tablet or rectum", "IM; into the uterus by an obstetrician"],
["Dose to treat", "10 units IM + 40 units in 500 mL", "0.25 to 0.5 mg", "600 to 800 micrograms", "250 micrograms, every 15 minutes, most 2 mg"],
["Side effects", "Few", "Nausea, vomiting, headache, high pressure", "Shivering, fever", "Not given. Label: vomiting, diarrhoea, wheeze"],
["Never in", "—", "High blood pressure, heart disease", "—", "Asthma (label)"],
["Keep", "Fridge, 2 to 8 °C, dark", "Cold and dark", "Room temperature, dry", "Fridge"]])}
${box("amber", "Storage", "The table on page 48 says that oxytocin keeps 3 months at 30 °C. Page 4 says 2 to 8 °C. <b>Use the fridge</b>: warm oxytocin may not work.")}
<p>For the obstetrician, page 47 also allows 0.5 mg carboprost into the muscle of the uterus. It counts towards the limit of 2 mg.</p>` },
{ top: "fluids", post: `<h3>Setting up a drip safely</h3><p>${P(59, 61)}</p>${L(["Use a 16 or 18 G cannula. Run fluid through the tube first: no air.", "Clean the skin, tourniquet on, cannula in, <b>tourniquet off</b>, tape it well.", "Blood flows back: you are in the vein. Swelling: stop at once and use another site.", "Never use fluid that is cloudy, coloured, leaking or out of date. Use the oldest stock first.", "Store bottles cool, dry and out of the sun, not in the fridge."])}<h3>Cut-down pack</h3><p>2 small curved artery forceps, 1 dissecting forceps, scissors, scalpel and blade, needle holder, silk. Keep it sterile and ready. Take care of the nerve beside the vein at the ankle.</p>` },
{ top: "placenta", pre: chart("Placenta not out", [d("Is she bleeding or in shock?"), a, b([["Yes", e("Do not wait. Resuscitate and remove it now")], ["No", s("Up to 30 minutes: catheter, oxytocin, cord traction")]]), a, d("Out?"), a, b([["Yes", ok("Check that it is complete")], ["No", s("Drip, cross-match, antibiotic, pain relief"), s("Manual removal by an experienced person")]]), a, d("Does it peel off?"), a, b([["Peels off", ok("Remove. Feel for pieces. Oxytocin drip 4 to 6 hours")], ["Does not peel off", e("Stop. It may be grown in. Leave it and refer to a surgical hospital")]])]), post: `<h3>When manual removal goes wrong</h3><p>${P(36, 37)}</p>${tbl(["Problem", "Do"], [["Bleeding goes on", "Find out why: tear, piece left, soft uterus, rupture. Piece left: remove it, then squeeze the uterus for <b>10 to 20 minutes</b>. Oxytocin 10 units, or ergometrine 0.5 mg if her pressure is normal"], ["Fever or chills", "High vaginal swab, then the three antibiotics above"], ["Uterus torn", "Treat shock and operate at once. No theatre: urgent referral with a senior escort"], ["Sudden faint or cardiac arrest", "Stop, call for help, resuscitate"]])}` },
{ top: "tears", pre: chart("Hard uterus, still bleeding", [s("Light, assistant, lithotomy, empty bladder"), a, s("Look at the whole cervix, vagina and perineum. Finger in the anus"), a, b([["Cervix", s("Sew from above the top of the tear")], ["First or second degree", ok("Sew here")], ["Third or fourth degree", e("Theatre. Health centre: pack and refer")], ["Swelling and strong pain", s("Haematoma: open, tie the vessel, close")], ["Nothing seen, in shock", e("Think of rupture: operate")]])]), post: `<h3>Tears beside the urethra</h3><p>${P(45)}. They happen when the head is born looking up, and can bleed a lot. Put in a catheter first, then sew with 2/0 catgut under local anaesthetic.</p><h3>Problems later</h3><p>${P(45, 46)}</p>${tbl(["Problem", "Do"], [["Bleeding", "Tie bleeding points as you sew. Check that the uterus is not the source"], ["Cannot pass urine", "Third or fourth degree: catheter for a few days. Others: pass urine often"], ["Infection", "Take out stitches and let it heal open. Swab. Antibiotic for 5 to 7 days"], ["Late", "Narrow vagina, pain with sex, stiff cervix in the next labour, fistula to bladder or bowel"]])}` },
{ top: "squeeze", pre: chart("Drugs do not stop it", [e("Press on the aorta with a fist at the navel"), a, d("Femoral pulse gone?"), a, b([["Yes", ok("Pressure is right. Keep on")], ["No", s("Press harder, or move the fist")]]), a, s("Exclude tears and placenta left inside"), a, e("Condom tamponade 250 to 500 mL, with oxytocin drip"), a, d("Bleeding stopped?"), a, b([["Stopped", s("Leave 24 to 48 hours, antibiotics"), s("Small centre: refer anyway (WHO)")], ["Not stopped", e("Theatre or transfer now. Leave the condom in")]])]) },
{ top: "surgery", pre: chart("In theatre", [s("Keep resuscitating. Examine under anaesthesia"), a, d("Tear, tissue or rupture?"), a, b([["Yes", s("Repair or remove")], ["No, soft uterus", d("Squeeze it with both hands. Does bleeding stop?"), b([["Stops", ok("B-Lynch or other stitch; tie uterine arteries")], ["Does not stop", e("Tie vessels fast, or subtotal hysterectomy")]])]]), a, d("Still bleeding or getting worse?"), a, b([["Yes", e("Hysterectomy, without delay")], ["No", ok("ICU or high-dependency unit")]])]), post: `<h3>For the surgeon</h3><p>${P(53, 56)}</p>${L(["<b>Uterine arteries:</b> stitch below the uterine cut, taking 2 to 3 cm of muscle. No need to open the side wall.", "<b>Internal iliac artery:</b> open the peritoneum, move it inwards with the ureter, free the artery with a blunt right-angle clamp, tie twice with non-absorbable thread or Vicryl 1. Do not cut it.", "<b>Modified B-Lynch:</b> start about 3 cm below and 2 cm inside the edge of the lower segment, through to the back wall. Take the brace over the top 3 to 4 cm inside the corner. Hold the cervix open with forceps. Vicryl 1 below, chromic 2 above, straight needle.", "<b>Square stitches:</b> 7 to 8 around bleeding areas, chromic 1.", "<b>Bladder stuck to the scar:</b> deliver the baby and stop the bleeding first. The bladder can be opened and repaired."])}` },
{ top: "massive", pre: chart("Massive transfusion protocol", [d("4 units in under 4 hours and still unstable, about 2 L lost, or no clotting?"), a, e("Senior starts the protocol. One person phones the blood bank"), a, s("Bloods. Warm her. Warm all fluids"), a, e("Cycle: 6 red cells + 4 plasma + 5 platelets"), a, s("Fibrinogen low: 10 cryoprecipitate. Calcium low: calcium gluconate"), a, s("Repeat tests in 30 to 60 minutes"), a, d("Bleeding controlled?"), a, b([["No", e("Next cycle. Surgery at the same time")], ["Yes", ok("Stop. Tell the blood bank. Tests again after 2 hours")]])]), post: `<h3>When each product is needed</h3><p>${P(68, 69)}</p>${tbl(["Product", "Give when", "Dose", "Aim"], [["Plasma", "PT or aPTT over 1.5 times normal, or bleeding out of control", "15 mL/kg, about 4 units", "Under 1.5 times normal"], ["Platelets", "Under 50 × 10⁹/L", "5 units", "75 × 10⁹/L"], ["Cryoprecipitate", "Fibrinogen under 1 g/L after plasma. <b>WHO: under 2 g/L</b>", "1 pack for each 7.5 kg, about 10", "WHO: 2 g/L or more"]])}<p>Check again 30 to 60 minutes after each. Example: 60 kg needs about 900 mL of plasma or 8 packs of cryoprecipitate.</p><h3>Calculator</h3><div class="calc" data-calc="mtpcalc"></div>` },
{ top: "health-centre", pre: chart("Health centre or home", [e("Call the emergency team and transport first"), a, e("Rub the uterus. Oxytocin 10 units IM. Drip. Catheter"), a, d("What do you find?"), a, b([["Soft uterus", s("Oxytocin again. Press on the aorta"), s("Condom tamponade")], ["Placenta inside", s("In the vagina: lift it out"), e("Stuck: leave it in")], ["Tear", ok("First or second degree: sew"), e("Deeper: pack")]]), a, d("Bleeding stopped and she is stable?"), a, b([["No", e("Leave now. Treat on the road")], ["Yes", s("Call the hospital; refer if there is any doubt")]])]) },
{ top: "transfer", post: `<h3>What the transfer form asks</h3><p>${P(76)}</p>${L(["Name, age, address, husband or guardian, number of pregnancies and births", "Start of labour; date, time, place and type of birth; trained helper or not", "Retained placenta or operation on the uterus before", "Third stage managed actively or not; placenta out or not, time, complete or not", "Tears, and whether they were repaired", "Blood loss, blood group, haemoglobin", "Every drug <b>with its time</b>", "Reason for referral, escort, name, signature, date and time"])}` },
{ top: "secondary", pre: chart("Bleeding from 24 hours to 6 weeks", [s("Admit. Resuscitate. Cultures"), a, e("Start IV antibiotics"), a, s("Ultrasound"), a, d("Heavy bleeding?"), a, b([["Yes", e("Resuscitate, then empty the uterus now")], ["No", d("Tissue left?"), b([["Tissue left", s("Empty after 6 to 8 hours of antibiotics")], ["No tissue", ok("Go on with antibiotics; look for another cause")]])]]), a, ok("IV until no fever, then 5 days by mouth")]) },
{ top: "ready" },
{ top: "after" },
{ id: "medicines", title: "All medicines and doses", html: `
<p>Tap a name to open its drug card. Doses are for adults.</p>
${tbl(["Medicine", "For", "Dose", "Remember"], [
[dr("oxytocin", "Oxytocin"), "Prevent", "10 units IM", "After the last baby"],
[dr("oxytocin", "Oxytocin"), "Treat", "10 units IM + 40 units in 500 mL at 40 drops a minute", "No undiluted fast push"],
[dr("tranexamic_acid", "Tranexamic acid"), "Treat", "1 g IV over 10 minutes; once more after 30 minutes", "Within 3 hours of birth"],
[dr("methylergometrine", "Ergometrine"), "Treat", "0.25 to 0.5 mg IV slowly", "Never in high blood pressure or heart disease"],
[dr("metoclopramide", "Metoclopramide"), "With ergometrine", "10 mg IV", "Stops vomiting"],
[dr("carboprost", "Carboprost"), "Treat", "250 micrograms IM, every 15 minutes, most 2 mg", "Never in asthma, never IV"],
[dr("misoprostol", "Misoprostol"), "Prevent", "600 micrograms under the tongue", "WHO: 400 or 600 by mouth, instead of oxytocin"],
[dr("misoprostol", "Misoprostol"), "Treat", "600 to 800 micrograms by rectum", "WHO: 800 under the tongue"],
[dr("pethidine", "Pethidine"), "Pain", "1 mg/kg IM", "Watch breathing"],
["Lignocaine 0.5%", "Sewing", "About 10 mL", "Pull back before you inject"],
[dr("ampicillin", "Ampicillin") + " + " + dr("metronidazole", "metronidazole"), "Before manual removal", "1 g IV + 500 mg IV", "Ask about allergy"],
[dr("ampicillin", "Ampicillin") + " + " + dr("gentamicin", "gentamicin") + " + " + dr("metronidazole", "metronidazole"), "Infection", "2 g every 6 h + 5 mg/kg every 24 h + 500 mg every 8 h", "Until 48 hours without fever"],
[dr("amoxicillin", "Amoxicillin") + " + " + dr("metronidazole", "metronidazole"), "Fourth degree tear", "500 mg + 400 mg, 3 times a day, 5 days", "By mouth"],
[dr("calcium_gluconate", "Calcium gluconate 10%"), "Massive transfusion", "10 mL IV slowly", "Calcium under 1.1 mmol/L"],
[dr("vitamin_k", "Vitamin K"), "Severe bleeding", "10 mg", "No route given"]])}` },
{ id: "compare", title: "Bhutan compared with WHO 2025 and others", html: `
<p>The Bhutan guideline is from 2016 and was built on WHO 2012. WHO, FIGO and ICM changed much of their advice in 2025. Use the buttons to show only the differences.</p>
${box("amber", "Five changes that matter most", O(["<b>Act at 300 mL</b> if pulse or pressure is abnormal.", "<b>Tranexamic acid with the first drugs</b>, not after they fail.", "<b>Everything together</b>, as a bundle.", "<b>No gauze packing</b> of the uterus.", "<b>Do not clamp the cord</b> before 1 minute."]))}
<!--cmp-->` },
{ id: "flows", title: "The clock and the team", html: `
${tbl(["Time", "Do"], [["0 minutes", "Red alert. Rub the uterus. Oxytocin 10 units IM. Lay her flat, oxygen"], ["First minutes", "Two drips, bloods, fast warm fluid, tranexamic acid, catheter. Placenta? Tears?"], ["5 to 10 minutes", "Uterus still soft: ergometrine or the next drug. Squeeze"], ["15 minutes", "Carboprost again if needed. Call theatre"], ["30 minutes", "Second tranexamic acid. Condom tamponade in place, or theatre, or on the road"], ["Every 10 minutes", "Vital signs during massive transfusion"], ["After control", "Oxytocin drip, watch closely for 6 hours, haemoglobin"], ["3 hours after birth", "Tranexamic acid no longer advised after this"]])}
<p>The times up to 30 minutes are our own arrangement of the steps, to show the pace. The guideline gives no clock.</p>
${tbl(["Person", "Job"], [["Leader", "Stands at the foot of the bed, decides, thinks of the four Ts"], ["Hands on uterus", "Rubs or squeezes and does not let go"], ["Drips", "Two cannulas, bloods, fluids, blood"], ["Drugs", "Draws up, says the dose aloud, gives"], ["Writer", "Times, doses, blood loss, vital signs"], ["Runner", "Blood bank, theatre, family"]])}
<p>The jobs are our suggestion; the guideline asks for a named team.</p>` },
{ id: "images", title: "Images", html: `
${fig({ title: "Uterine balloon tamponade device", src: "images/uterine-balloon.png", mod: "Diagram of device", ctx: "Treatment of PPH from a soft uterus", loc: "Balloon inside the uterus", find: "A filled balloon presses on the wall", interp: "A condom filled with saline works in the same way", by: "AnwarSunrise", page: "https://commons.wikimedia.org/wiki/File:Balloon_medical_device_for_Tamponade_Treatment_of_uterine_postpartum_hemorrhage.png", lic: "CC0" })}
${tbl(["Picture in the original", "Page"], [["Blood loss by eye", P(15)], ["Hand removal of the placenta", P(33, 35)], ["Tears and stitches", P(38, 45)], ["Pressing on the aorta", P(49)], ["Squeezing the uterus", P(50)], ["Condom tamponade", P(51)], ["B-Lynch stitch", P(55)], ["Cut-down", P(62, 63)]])}` },
{ id: "qa", title: "Questions and answers", html: `
<h3>Prevention and recognition</h3>
${qa("Student", "Define primary and secondary PPH.", "Primary: 500 mL or more within 24 hours of birth. Secondary: abnormal bleeding from 24 hours to 6 weeks.")}
${qa("Student", "Name the four Ts.", "Tone, tissue, trauma and thrombin.")}
${qa("Student", "Which one is most common?", "Tone: a soft uterus.")}
${qa("Student", "What is the drug and dose to prevent PPH?", "Oxytocin 10 units IM, after the baby is born and a second twin is excluded.")}
${qa("Student", "Name the parts of active management of the third stage.", "Oxytocin, controlled cord traction with a firm uterus, and checks of the uterus, placenta, tears and blood loss.")}
${qa("Intern", "Why must you not pull the cord while the uterus is soft?", "It can tear the placenta or turn the uterus inside out.")}
${qa("Intern", "A mother has high blood pressure and there is no oxytocin. May she have ergometrine?", "No. Use misoprostol. WHO no longer advises ergometrine to prevent bleeding in anyone.")}
${qa("Intern", "Why is a normal blood pressure no comfort?", "A healthy mother keeps her pressure until she has lost about 1000 mL. The pulse rises earlier.")}
${qa("Doctor", "Loss 350 mL, pulse 112, pressure 105/70. Start treatment?", "Yes, by WHO 2025: 300 mL with a pulse over 100. The shock index is also over 1 (112 ÷ 105 = 1.07).")}
${qa("Student", "Dry cloths weigh 200 g and after use 950 g. How much blood?", "950 − 200 = 750 g, about 750 mL.")}
<h3>Treatment</h3>
${qa("Student", "What are the first actions?", "Call for help, rub the uterus, oxytocin, two large drips with bloods, oxygen, catheter, and look for the cause.")}
${qa("Intern", "What does a hard uterus with bleeding mean?", "A tear, until proved otherwise. Look at the cervix, vagina and perineum.")}
${qa("Intern", "What is the oxytocin drip?", "40 units in 500 mL normal saline at 40 drops a minute, after 10 units IM.")}
${qa("Doctor", "What is wrong with a fast IV push of oxytocin in shock?", "It drops the pressure and can cause arrhythmia or cardiac arrest.")}
${qa("Intern", "When is tranexamic acid given?", "WHO: with the first treatment, within 3 hours of birth. 1 g IV over 10 minutes, once more after 30 minutes if bleeding goes on.")}
${qa("Doctor", "Which drug is avoided in asthma, and which in pre-eclampsia?", "Carboprost in asthma. Ergometrine in pre-eclampsia.")}
${qa("Doctor", "The hospital chart says carboprost 1 mL of 1 mg/mL. Do you follow it?", "No. That is 1 mg, four times the dose. Give 250 micrograms IM; at most 8 doses, 2 mg.")}
${qa("Intern", "How do you know that you press hard enough on the aorta?", "The femoral pulse disappears.")}
${qa("Intern", "How much saline goes into the condom?", "250 to 500 mL. Stop when bleeding almost stops.")}
${qa("Doctor", "The condom is in and bleeding stops at a small centre. May she stay?", "The Bhutan guideline allows it. WHO wants surgery and blood quickly available, so refer her.")}
${qa("Doctor", "Which test in theatre tells you that a B-Lynch stitch may work?", "Squeeze the uterus with both hands. If bleeding stops, the stitch will probably work.")}
${qa("Doctor", "When is hysterectomy done?", "When other steps fail, when she is getting worse, or for a rupture that cannot be repaired. Decide early.")}
<h3>Placenta and tears</h3>
${qa("Student", "When is a placenta called retained?", "Not out 30 minutes after birth.")}
${qa("Intern", "What do you give before manual removal?", "Drip, cross-matched blood, oxytocin, ampicillin 1 g and metronidazole 500 mg IV, and pain relief or anaesthesia.")}
${qa("Doctor", "The placenta will not peel off. What now?", "Stop. It may have grown into the uterus. Leave it and refer to a hospital that can operate.")}
${qa("Student", "Name the four degrees of tear.", "First: vaginal lining. Second: muscle, not the sphincter. Third: anal sphincter. Fourth: into the rectum.")}
${qa("Intern", "Why start the stitch above the top of the tear?", "The cut vessel shrinks back above the visible end and goes on bleeding.")}
${qa("Intern", "How do you make 0.5% lignocaine from 2%?", "2.5 mL of 2% with 7.5 mL distilled water gives 10 mL.")}
${qa("Intern", "Care after a fourth degree repair?", "Amoxicillin 500 mg and metronidazole 400 mg three times a day for 5 days, liquid then soft food, no enema or rectal examination for 2 weeks.")}
<h3>Fluid and blood</h3>
${qa("Student", "Which fluids are used, and which are not?", "Normal saline or Ringer lactate. No dextrose and no colloid.")}
${qa("Intern", "No matched blood is ready. What do you give?", "Blood of her own group, or O RhD negative, whichever comes first.")}
${qa("Doctor", "What is in one cycle of the massive transfusion protocol?", "6 red cells, 4 plasma, 5 platelets; 10 cryoprecipitate if fibrinogen is low.")}
${qa("Doctor", "Name the lethal triad.", "Acidosis, cold and failed clotting.")}
${qa("Doctor", "Which fibrinogen level needs treatment?", "WHO: under 2 g/L. The Bhutan text waits until 1 g/L. Use 2.")}
${qa("Doctor", "Many units have been given and the ECG changes. Which salt do you check?", "Calcium, and potassium. Stored blood lowers calcium.")}
<h3>Cases</h3>
${qa("Case", "Health centre. Second baby, 20 minutes ago. Soft uterus, 700 mL lost, pulse 120, pressure 90/60. Your plan?", O(["Call transport and the hospital first.", "Rub the uterus. Oxytocin 10 units IM, again if needed.", "Two drips, 500 mL fast within 30 minutes. Catheter.", "Placenta complete? Tears?", "Press on the aorta. Condom tamponade if bleeding goes on.", "Refer with escort, form, drip and compression. Ask about tranexamic acid: the limit is 3 hours from birth."]))}
${qa("Case", "Forceps birth. The uterus is hard, but bright blood keeps coming. Your plan?", O(["Think of a tear.", "Light, assistant, lithotomy, catheter.", "Hold the cervix with ring forceps and look all the way round.", "Sew from above the top of the tear.", "Nothing found and shock: think of rupture. Theatre."]))}
${qa("Case", "Placenta still in after 35 minutes. No bleeding. One earlier caesarean. Your plan?", "Do not try at a small centre. The placenta may be grown into the scar. Drip, catheter, blood group, and send her to a hospital with a specialist and anaesthetist. If she bleeds heavily, resuscitate and try to save her life.")}
${qa("Case", "Day 9: fever 38.8 °C, foul discharge, moderate bleeding. Your plan?", "Secondary PPH with infection. Admit, cultures, IV antibiotics, ultrasound. Empty the uterus after 6 to 8 hours of antibiotics, sooner if bleeding is heavy.")}
${qa("Case", "Four months after a massive bleed: never had milk, no periods, very tired, low pressure. What is it?", "Sheehan syndrome. Check glucose, sodium, cortisol, thyroid tests, FSH, LH and prolactin. Give steroid before thyroid hormone.")}` },
{ id: "refs", title: "References and original PDF", html: `
<p><a class="btn primary" href="${PDF}" target="_blank" rel="noopener">Open the original guideline (PDF)</a></p>
<ol>
<li id="ref-1">Ministry of Health, Bhutan. Standard Guideline for Management of Postpartum Haemorrhage, 2nd edition. 2016. 87 pages. <a href="${PDF}" target="_blank" rel="noopener">PDF in this app, with outline</a>. <a href="https://moh.gov.bt/wp-content/uploads/2025/01/PPH-Guideline-2015.pdf" target="_blank" rel="noopener">Ministry website</a></li>
<li id="ref-2">WHO, FIGO, ICM. Consolidated guidelines for the prevention, diagnosis and treatment of postpartum haemorrhage. 2025. <a href="https://iris.who.int/server/api/core/bitstreams/88bf11a5-93b6-4d6b-bdaa-856b46c8ed3c/content" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-3">Gallos I, et al. Early detection and treatment of postpartum hemorrhage (E-MOTIVE). N Engl J Med 2023;389:11–21. <a href="https://doi.org/10.1056/NEJMoa2303966" target="_blank" rel="noopener">Open</a></li>
<li id="ref-4">Royal College of Obstetricians and Gynaecologists. Green-top Guideline 52: postpartum haemorrhage. 2016. Read only in part. <a href="https://ranzcog.edu.au/RANZCOG_SITE/media/RANZCOG-MEDIA/Women%27s%20Health/Statement%20and%20guidelines/Clinical-Obstetrics/RCOG-Prevention-and-Management-of-Postpartum-Haemorrhage-2016.pdf?ext=.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-5">Carboprost (Hemabate). US prescribing information. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d282998-ff0c-480a-bd80-155606ef0a65" target="_blank" rel="noopener">Open</a></li>
</ol>
<p class="foot">This is a summary in our own words. If it differs from the original, follow the original, except for the errors marked in each section.</p>` }
]});
})();
