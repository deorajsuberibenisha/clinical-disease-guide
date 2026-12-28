/* Bhutan guidelines: National Guideline for the Management of Child Abuse and Neglect in Health Facilities, first edition 2025. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(function () {
const topics = [
{ id: "why", pg: "1–3", pdf: 10, t: "Why it matters, and the principles",
  one: ["It is common and seldom reported. **Notice, treat, protect, write down, refer.** You do not have to prove who did it."],
  b: [
    ["tb", "Bhutan in numbers", ["What", "How many children"], [
      ["Physical violence, ever (2016 study)", "64%"],
      ["Emotional violence, ever", "47.4%"],
      ["Sexual violence, at least once", "12.8%"],
      ["Violent discipline in the last month, 1–14 years (2023 survey)", "82.2%"],
      ["Mothers and caregivers who think beating is necessary", "Almost 30%"],
      ["Physical and sexual abuse and teenage pregnancy seen by forensic medicine in Thimphu", "45 in 2019, 87 in 2024"]]],
    ["s", "Why health workers miss it", ["Signs are not known or not looked for", "The child does not come, because the service feels unfriendly", "Until 2025 there was no national guideline. Most of these children pass through the outpatient department"]],
    ["s", "What it does", ["Injury, disability, bowel complaints, infections, unwanted pregnancy, depression, fear, post-traumatic stress"]],
    ["s", "Four principles", ["**Best interest of the child** comes first; in the health facility a small committee decides: the person in charge and at least one more", "**No discrimination**: the same care for every child. Poor girls, children with disability and minorities are at higher risk and find it harder to get help", "**Taking part**: ask the child what they want. Small choices (which chair, who stays in the room) give back control", "**Growing ability**: explain at the child’s level and ask for agreement, even from a small child"]],
    ["s", "Based on", ["Convention on the Rights of the Child; Child Care and Protection Act of Bhutan 2011 and its rules of 2015"]]] },

{ id: "consent", pg: "4–5", pdf: 13, t: "Consent and assent",
  one: ["**Consent** comes from the parent or guardian, **assent** from the child. In danger to life: **treat first**. A suspected parent is not asked."],
  b: [
    ["tb", "Who must agree?", ["Who sent the child", "Needed", "If refused"], [
      ["Police, court, Attorney General", "Assent of the child", "Write it down and tell them. Only part allowed: examine that part and report"],
      ["School, PEMA Secretariat, an organisation", "Assent **and** consent of the guardian", "Tell the sender and refer back"],
      ["**You found it yourself**", "Assent **and** consent of the guardian", "In the child’s interest, report to PEMA or the police"]]],
    ["s", "Exceptions in all three", ["**16 years and older**: the child’s own assent is enough", "**The guardian is the suspect**: no consent from that person", "**Consent refused** (page 14): the safety of the child comes first; report", "**Emergency**: life-saving treatment needs no consent"]],
    ["s", "Explain to the guardian", ["Which services and choices there are, their use and their risks", "What is written down, who will see it, and where secrecy ends"]],
    ["s", "Explain to the child", ["What happens, step by step, in more than one way (words, pictures)", "“You can say stop at any time.” “You can have someone you trust with you.”", "Private, except when somebody is in danger"]]],
  flag: ["Page 5 says you “**may**” report (page 14: report “as appropriate”) when a child found in the hospital is refused further examination. Section 60 of the Child Care and Protection Act 2011 is stricter: any person who believes that a child is being abused **shall** inform the police or a child welfare officer. Report."] },

{ id: "kinds", pg: "6–9", pdf: 15, t: "Kinds of abuse, and who is at risk",
  one: ["A child is anyone **under 18**. What counts is the **harm**, not whether it was meant. Several kinds often come together."],
  b: [
    ["tb", "Four kinds", ["Kind", "Examples"], [
      ["Physical", "Hitting, shaking, torture"],
      ["Sexual", "With touch: intercourse, molesting. Without: threats, talk, showing the body or pornography. **Child marriage** too"],
      ["Emotional", "Insulting, constant blame, shaming, shutting out"],
      ["Neglect", "Food, home, health, school or affection not given although the family could"]]],
    ["tb", "What raises the risk", ["Level", "Look for"], [
      ["Child", "**Under 4 years**, disability, difficult behaviour, long illness"],
      ["Caregiver", "Mental illness, alcohol or drugs, abused as a child, little knowledge of children, very young or alone"],
      ["Family", "Weak bond, quarrels, separation, violence between the parents, early marriage"],
      ["Community", "Poverty, crowding, people moving often, easy alcohol and drugs"],
      ["Society", "Beating seen as normal, no social protection, disaster, weak law"]]],
    ["s", "Words", ["Guardian: has charge of the child at present. Caregiver: gives the daily care, also without legal duty", "Trusted adult: the person the child chooses"]]] },

{ id: "story", pg: "9–10", pdf: 18, t: "Warning signs in the story and behaviour",
  one: ["**Late, changing, or impossible story**: a baby who cannot roll does not fall off the bed by itself."],
  b: [
    ["red", "The story", ["Came late", "Does not fit the injury or the age", "Changes from one telling to the next"]],
    ["s", "Complaints", ["Vaginal discharge, above all with blood or pus", "“First period” without other signs of puberty", "Pain on passing stool, with or without blood", "Skin changes round the genitals or anus", "Headache, belly pain, fits without epilepsy, without a cause"]],
    ["s", "Behaviour", ["School results fall, will not go to school", "Sudden change; avoids a place or a person", "**Self-harm or attempted suicide**", "Sexual behaviour beyond the age; too friendly with certain adults"]],
    ["s", "Home", ["Broken family, parents working abroad, alcohol or drugs", "Children alone: older ones can harm younger ones"]],
    ["s", "The adult with the child", ["Cold, does not react to the child, above all to a baby", "Hostile, always blames this child", "Uses the child in a quarrel between adults"]]] },

{ id: "body", pg: "11–12", pdf: 20, t: "Warning signs on the body",
  one: ["Undress and look at **the whole child**. **Any bruise in a baby who does not yet move about** is suspicious."],
  b: [
    ["red", "Skin", ["Bruises in a child who does not walk or crawl", "Many, in groups, or of one shape (hand, belt, stick)", "On soft places: **ear, cheek, eye, buttocks**, belly", "Pinpoint bleeding without a blood disease", "Injuries of different stages", "**Burn** with the shape of a cigarette or iron, or where a child does not touch hot things by accident", "Human bite"]],
    ["red", "Bones", ["Break without a good story and without weak bones (brittle bone disease, rickets, preterm baby)", "Long bone in a **baby**, above all spiral", "Corner or bucket-handle break at the end of the bone", "**Ribs at the back**"]],
    ["s", "Genitals and anus", ["Tear at the back of the vaginal opening, many fissures", "Bad discharge, warts, ulcers, foreign body", "Pregnancy. The guideline adds that two minors may both have wanted it"]],
    ["s", "Neglect", ["Dirty for long although it could be helped (baby always in a soiled nappy)", "Clothes wrong for the weather, thin, does not grow", "Wounds and illness not treated, medicine not given"]],
    ["s", "Mind", ["Fear, shame, low self-worth, does not bond, slow development", "Withdrawn or aggressive, trouble with the law, bed-wetting again"]],
    ["s", "Added: the TEN-4-FACESp rule, child under 4 years with bruises", ["**T**runk, **E**ar, **N**eck; **4**: any bruise at 4 months or younger", "**F**renulum (inside the lip), **A**ngle of the jaw, **C**heek (soft part), **E**yelid, **S**ubconjunctiva (red in the white of the eye), **p**atterned", "One of these: examine for abuse. It finds about 96 of 100 abused children; it is a search tool, not a proof"]]],
  flag: ["A wide or slack anus (page 11) and reflex opening (page 45) are also seen in constipation, under sedation and in children who were not abused. **Never enough alone.**"],
  cmp: [
    ["Which bruises?", "Not mobile, clusters, same shape, soft places, ear, eye, buttocks", "NICE: the same list. TEN-4-FACESp (2021, 2,161 children): 96% sensitive, 87% specific", "Use both; the rule is easy to remember", "adds", ["nicecg89", "ten4"]]] },

{ id: "ask", pg: "13, 34", pdf: 22, t: "Ask for an explanation",
  one: ["Ask openly and without blame: **“I see this bruise. Can you tell me how it happened?”** Then decide: does it fit?"],
  b: [
    ["tb", "Does it fit?", ["Fits", "Does not fit"], [
      ["The injury is clearly described", "Impossible, thin or missing story"],
      ["Time and kind of injury match", "Does not match age, ability or illness of the child"],
      ["Behaviour: death in the family, divorce, new home or school", "Parents tell different stories, or it changes"],
      ["", "**“It is our custom”, “I was beaten too”** is never a good reason"]]],
    ["do", "Then", ["Fits: treat, and write down why it fits", "Does not fit: **suspect abuse**, go on with the full assessment"]],
    ["s", "Added", ["Do not accuse and do not question the adult like the police", "Think of illness that looks like abuse: bleeding disorder, blue birth spots over the back, brittle bones, impetigo looking like cigarette burns, coin rubbing or other healing marks. An illness does not exclude abuse"]]] },

{ id: "lives", pg: "57–60", pdf: 66, t: "First-line support: LIVES CC",
  one: ["The first treatment for **every** child: **L**isten, **I**nquire, **V**alidate, **E**nhance safety, **S**upport, **C**hild-friendly, **C**aregiver."],
  b: [
    ["tb", "The seven steps", ["Step", "What you do"], [
      ["**Listen**", "Sit at the child’s height, calm, slow; let the child draw or show; allow silence"],
      ["**Inquire**", "“Is there anything you need or worry about?” “Can you tell me more?” Repeat the child’s words"],
      ["**Validate**", "“I believe you.” “It is not your fault.” “I am glad you told me.”"],
      ["**Enhance safety**", "Can the suspect reach the child today? Make a plan with the child and a safe adult"],
      ["**Support**", "Mental health, social and legal help, other clinics"],
      ["**Child-friendly**", "Plain words, pictures, toys; first a light topic"],
      ["**Caregiver**", "Speak alone with the parent who did no harm: may be in shock, may be beaten too"]]],
    ["tb", "What helps against…", ["Feeling", "You can say"], [
      ["No hope", "“Many children feel like this. There are ways to feel better, and I will help.”"],
      ["No power", "“I tell you what comes next. Some things you decide.”"],
      ["Guilt, shame", "“You are not to blame for what another person did.”"],
      ["Fear", "“Right now you are safe here.”"],
      ["Anger", "“It is all right to be angry.”"]]],
    ["red", "Do not", ["Rush into the examination, force an answer, ask leading questions (“Did your uncle do it?”)", "Let the child tell it again and again", "Judge, belittle, pity, tell your own story", "Promise that nobody will hear of it (added)"]],
    ["red", "In danger now", ["The suspect lives with the child or can come in", "The caregiver cannot or will not protect, or threatens", "No food, home or care; drugs, severe mental illness, violence at home", "Abused before"]],
    ["s", "Tell the caregiver", ["What the examination is, what may come: bad sleep, anger, acting younger", "Which signs to watch, how to give the medicines"]]],
  cmp: [["First-line support", "LIVES CC", "WHO handbook 2022: the same steps", "Taken over from WHO", "same", ["whomalt22"]]] },

{ id: "exam", pg: "13–15", pdf: 22, t: "History and examination",
  one: ["Quiet room, child **alone** unless they want somebody. Write the child’s **own words in quotation marks**. Whole body, body map, photographs."],
  b: [
    ["s", "Why alone", ["Fear of revenge, guilt, shame, or the person in the room is the one"]],
    ["s", "Ask", ["What, when, where, who, how many, what kind of violence", "Told before? Abused before?", "Illness, disability, operations, mental health", "Girls after puberty: first and last period, pregnancy, contraception", "School, friends, home, alcohol and drugs, trouble between the parents"]],
    ["s", "After sexual abuse also", ["What happened to which part of the body; object, condom, ejaculation", "Force, weapon, alcohol or drugs, given or taken", "**Washed, changed clothes, passed stool since?** Where are the clothes?", "Discharge, burning urine, ulcers"]],
    ["s", "Look (checklist, pages 35–37)", ["**Growth**: weight, height, under 2 years also head; from 5 years BMI for age", "Appearance and mood before, during, after. **A normal look does not exclude abuse**", "Clean? Teeth? Clothes for the weather? Stains, tears", "Speech for the age; lost words", "Deformity, old breaks, limp; sight, hearing, memory", "Signs of long illness; under 5 years milestones", "Temperature, pulse, breath, pressure"]],
    ["tb", "Every injury", ["Write", ""], [["Kind", "Scrape, bruise, tear, cut, stab, bite, burn, break"], ["Place", "On the body map"], ["Number, size, shape, colour", "With a ruler in the photograph (added)"]]],
    ["s", "Added", ["Behind the ears, inside the lips, soles, scalp; belly and the back of the eyes in a small child", "Look at brothers and sisters too"]]],
  rel: [["child-abuse", "Child abuse and neglect"], ["headinjury-child", "Head injury in children"]] },

{ id: "tests", pg: "15, 26, 32", pdf: 24, t: "Investigations",
  one: ["Only what the child needs. **Under 2 years with suspected physical abuse: all bones; under 1 year also CT of the head** (added)."],
  b: [
    ["tb", "In the guideline", ["Test", "For"], [
      ["X-ray, all bones where useful", "Breaks, old and new; age"],
      ["Ultrasound, CT", "Belly, head, pregnancy"],
      ["Blood, urine", "Pregnancy, HIV, hepatitis B and C, syphilis, drugs, poison"],
      ["Swabs", "Gonorrhoea, trichomonas; sperm, acid phosphatase, DNA"]]],
    ["s", "Added: injuries", ["Full blood count, platelets, clotting before you call bruises abuse", "Liver enzymes (hidden belly injury), calcium, phosphate, alkaline phosphatase, vitamin D when bones are broken", "**Second set of bone X-rays after 11–14 days**: rib and corner breaks show when they heal", "Baby with vomiting, fits, sleepiness or a big head: CT now"]]],
  flag: ["The guideline only says “skeletal survey where relevant”. It gives no age and no second X-ray."],
  cmp: [
    ["X-rays", "“Where relevant”", "Royal College of Radiologists: all under 2 years; under 1 year also CT head; again after 11–14 days, at the latest 28", "Follow the clear rule; send if you cannot do it", "adds", ["rcrnai"]]] },

{ id: "treat", pg: "15–16", pdf: 24, t: "Medical treatment",
  one: ["Life first. After rape the clock runs: **HIV medicine within 72 hours, emergency contraception within 120 hours, the sooner the better.**"],
  b: [
    ["do", "Every child", ["ABC, stop bleeding, warm, pain relief", "Clean, sew, dress; tetanus vaccine (Td) if due, antibiotic if needed", "Treat what was neglected: hunger, anaemia, teeth, missed vaccines (list added)", "LIVES CC", "Not possible here: speak with child and guardian, send up"]],
    ["tb", "After sexual abuse", ["What", "Until when", "How"], [
      ["**HIV prevention (PEP)**", "**72 hours**", "28 days; first dose at once. <a href=\"#/bt/hiv\">HIV guideline</a>"],
      ["**Emergency contraception**", "**120 hours**", "Every girl who can become pregnant; first a pregnancy test (added). <a href=\"#/d/emergency-contraception\">How</a>"],
      ["Sexual infections", "At once or by test", "Gonorrhoea, chlamydia, syphilis, trichomonas"],
      ["Hepatitis B vaccine", "At once", "If not complete"],
      ["Tetanus", "At once", "With wounds"]]],
    ["s", "Pregnant child", ["Antenatal care; ending the pregnancy if asked for and possible by the rules"]],
    ["s", "Mind", ["Ask about sadness, fear, sleep, **wish to die**. Depression, anxiety, post-traumatic stress: psychiatrist"]]],
  flag: ["For sexual infections the guideline points to the national guideline of **2006**. Its medicines are out of date: gonorrhoea has since become resistant. Use the present Standard Treatment Guideline."],
  cmp: [
    ["HIV prevention", "Within 72 hours", "WHO 2017 and 2024: within 72 hours, 28 days, whole course given at the first visit", "Same time; do not make the child come back for tablets", "same", ["whocsa17", "whopep24"]],
    ["Emergency contraception", "Within 5 days", "WHO: within 5 days, as early as possible", "Same", "same", ["whocsa17"]],
    ["Vaccines", "Hepatitis B, tetanus", "WHO also HPV vaccine, by age and national plan", "Check the vaccine card for HPV", "adds", ["whocsa17"]]],
  rel: [["emergency-contraception", "Emergency contraception"], ["ptsd-adult", "Post-traumatic stress"]] },

{ id: "genital", pg: "38–46", pdf: 47, t: "Genital and anal examination",
  one: ["Once, by the most experienced person, the child in control. **Look, do not probe.** **A normal result is the rule and never excludes abuse.**"],
  b: [
    ["do", "How", ["Explain, offer a person of trust, ask which gender should examine", "Small child: on the lap of the safe adult. Older: on the back, knees bent", "Knee-chest position to confirm an unclear finding. It can shame or bring back the abuse: explain, reassure, stop when asked", "Part the labia gently, then light traction", "Write the position in which you saw it; use the clock face"]],
    ["red", "Not", ["**No finger** to judge the width of the vagina or the strength of the anus", "**No speculum or proctoscope as a routine before puberty.** Only for bleeding from inside, a deep wound or a foreign body: smallest size; anaesthesia (added)", "No force, never held down (added)"]],
    ["s", "Girls: look at", ["Hair (loose hair, stains), thighs (grip marks, bites), perineum", "Labia, clitoris, urethra, hollow behind the vaginal opening (most acute tears; added)", "Hymen: shape, fresh or healed injury; discharge, foreign body"]],
    ["s", "Boys: look at", ["Glans, urethra, shaft, scrotum: wounds, bites, discharge, scars; testes", "Buttocks: hand marks; anus: tears, warts, ulcers"]],
    ["tb", "Puberty (Tanner), boys", ["Stage", "Genitals", "Hair", "Testis"], [
      ["1", "Child", "None", "Under 4 mL"],
      ["2", "Scrotum and testes larger, skin red and thin", "Few, long", "4–8 mL"],
      ["3", "Penis longer", "Darker, curly", "9–12 mL"],
      ["4", "Penis thicker, scrotum darker", "Adult, not on the thighs", "13–15 mL"],
      ["5", "Adult", "Also on the thighs", "Over 15 mL"]]],
    ["s", "Girls", ["The same five stages by breast and hair, picture on page 40"]]],
  flag: ["Page 43 describes touching the edge of the hymen with a cotton bud, without an age limit. **Before puberty the hymen hurts at the lightest touch**: this and the balloon catheter are only for girls after puberty.",
    "The list of items asks for the “type” of hymen, also “absent”. Shape says nothing about abuse, and a hymen cannot show whether somebody “is a virgin”. WHO calls such testing wrong; never write it."],
  cmp: [
    ["Meaning of a normal finding", "Absence of signs does not exclude abuse", "Of 2,384 children sent for suspected sexual abuse 96% had a normal examination", "Say it in the report: “normal, does not exclude abuse”", "same", ["adams18", "heger02"]]] },

{ id: "terms", pg: "40–42, 63", pdf: 72, t: "Words for hymen findings",
  one: ["Use the same words as the court doctor. **Describe, do not interpret.**"],
  b: [
    ["tb", "Words", ["Word", "Meaning"], [
      ["Ring, crescent, fringed, sieve-like", "Normal shapes"],
      ["Cleft", "Angled gap, edges close together"],
      ["Notch", "V-shaped dent of the edge: shallow under half the width, deep over half"],
      ["Concavity", "Round, U-shaped dent"],
      ["Tear, shallow", "Under half the width"],
      ["Tear, middle", "Half the width"],
      ["Tear, deep", "Over half"],
      ["**Complete tear (transection)**", "Whole width, to the base"],
      ["With extension", "Through the base into the tissue round it"]]],
    ["s", "Added: what it means", ["Fresh tear, bruise, bleeding: injury, needs an explanation", "Healed complete tear in the lower half: strong sign, confirm in a second position and by a second examiner", "Shallow notch, bumps, tags, folds: **also in children never abused**", "Most injuries here heal in days, often without a trace"]]],
  flag: ["Page 42 calls a U-shaped dent a notch too, page 63 calls it a concavity. Write “V-shaped” or “U-shaped” and the depth."],
  cmp: [["Reading the finding", "Gives definitions, not their weight", "Expert consensus 2018: lists normal, unclear and trauma findings; unclear ones to be confirmed in other positions", "Send photographs to forensic medicine when in doubt", "adds", ["adams18"]]] },

{ id: "samples", pg: "47–52", pdf: 56, t: "Forensic samples",
  one: ["As early as possible. **Dry swabs, paper bags, never plastic**, label everything, 2–8 °C, **do not freeze**."],
  b: [
    ["do", "Before", ["Consent for each step; refusal with reason in the record", "Private room, gown, powder-free gloves", "Write: washed or changed clothes since?"]],
    ["tb", "What and how", ["Sample", "How"], [
      ["Dirt and fibres", "Child stands on clean white paper, about 1 × 1 m; fold it, paper envelope"],
      ["Clothes", "Undress on paper, behind a curtain; UV lamp shows stains; to the police"],
      ["Mouth", "2 swabs, inside of the cheeks and gums; if the police ask"],
      ["Nails", "Only when the child scratched: cut, scrape with a toothpick over paper"],
      ["Pubic hair", "Comb over paper; cut out matted hair"],
      ["Girl", "3 swabs: vulva, low vagina, high vagina or cervix. Each: smear on a slide, air dry, pack"],
      ["Anus", "Round it a moist swab, inside dry"],
      ["Penis", "Moist swab: tip, groove, under the foreskin"],
      ["Bite", "First a moist, then a dry swab"],
      ["Condom", "Swab inside and outside; keep it in a sterile urine pot"],
      ["Blood for drugs", "6 mL; skin cleaned with spirit, then distilled water; 2 mL each in grey and red tube"],
      ["Urine for drugs", "10–30 mL"],
      ["Who is the father?", "**Only with a letter of the court and a witness**: mother, child, man; EDTA 2 mL or 5–7 drops on filter paper, 1 hour drying; new gloves each time"]]],
    ["s", "Before puberty (added)", ["Outer swabs only; inner ones only when an examination in anaesthesia is needed anyway"]],
    ["s", "Kit (37 items, pages 47–48)", ["Gloves, gown, swabs, distilled water, slides, filter paper, grey, red and purple tubes, urine pot, paper bags and envelopes, comb, nail cutter, toothpicks, UV lamp, camera, labels, pregnancy test"]]],
  flag: ["Mouth swabs “if requested by the police” (page 49): traces in the mouth are gone within about a day. After contact with the mouth take them **at once**, before drinking, without waiting.",
    "Page 52 says “avoid freezing” and, for the journey, “dry ice packs”. Dry ice is −78 °C and freezes the sample: use ordinary **ice packs**."],
  cmp: [["Until when?", "“Promptly”, no limit", "American advice: forensic samples within 72 hours; in small children most traces are on clothes and bedding", "Ask for the clothes and the sheet of that night", "adds", ["aapcsa"]]] },

{ id: "custody", pg: "52–56", pdf: 61, t: "Storage, transport, forms",
  one: ["Every hand that takes the sample **signs, with date and time**. A gap can lose the case."],
  b: [
    ["do", "The way", ["At once 2–8 °C, there about 1 week", "Wrap, leak-proof box, cold box, ice packs", "Papers with it: custody form, test request", "Hand over to the driver: **both sign**", "Forensic Medicine at JDWNRH takes it from 9 to 15 o’clock, later the person on call. Both sign again", "No direct way: through the regional hospital"]],
    ["s", "Forms in the PDF", ["Consent page 21, assent page 22", "Physical abuse pages 23–26, sexual abuse pages 27–33", "Custody page 54, drugs and poison page 55, sperm page 56"]],
    ["s", "Drugs that can be asked for", ["Alcohol, amphetamine, morphine, cocaine, cannabis, tramadol, ketamine, sleeping tablets (also flunitrazepam), aconite, pesticides"]]] },

{ id: "report", pg: "16, 61–62", pdf: 70, t: "Injuries and the report for the court",
  one: ["Write what you **saw and heard**, by whom, when. “**The findings fit with…**”, never “was raped” or “was abused”."],
  b: [
    ["tb", "Name the injury correctly", ["Injury", "How to know it"], [
      ["Scrape (abrasion)", "Only the skin surface; line, print or graze"],
      ["Bruise (contusion)", "Blood under the skin; **may be away from the place of the blow**; can show the shape of the object"],
      ["Tear (laceration)", "**Blunt** force: ragged, bruised edge, strands across the wound"],
      ["Cut (incised)", "**Sharp**: longer than deep, clean edge, no strands"],
      ["Stab", "Deeper than long"],
      ["Chop", "Heavy blade: cut and crushed"],
      ["Break", "Bone"]]],
    ["s", "Trap", ["A blunt tear on the scalp looks like a cut: search for strands and hair that is not cut"]],
    ["s", "Six rules", ["Exact record", "Opinion only from examination and tests, not from hearsay", "“Signs suggest”, not “is”", "Stage of healing, possible cause: blow, holding, self-harm", "Sexual abuse: wounds, infection, foreign body, sperm speak for it; **their absence does not speak against it**", "Fatherhood test only by order of the court"]],
    ["s", "Records", ["Locked, only for those who need them, hidden in the electronic record; open for court and police"]]],
  flag: ["Pages 16 and 61 let you judge the age of a bruise by its colour (red and blue fresh, green and yellow old). **Reviews find no scientific basis for this.** Write the colour, not the age. In the same way a wound length does not give the exact width of the knife."],
  cmp: [["Age of a bruise", "By colour", "Child Protection Evidence review 2020: colour cannot tell the age", "Do not name a day in court", "diff", ["bruiserev"]]],
  rel: [["assault-medicolegal", "Assault: medico-legal"]] },

{ id: "refer", pg: "17–20", pdf: 26, t: "Who does what, referral, follow-up",
  one: ["**Emergency: 1098** (PEMA Secretariat). Police for a crime. **Do not send a child home to the suspect.**"],
  b: [
    ["tb", "Tasks", ["Who", "Does"], [
      ["**Health assistant, forensic focal person**", "Stabilise, consent, history and form, medical care; call the doctor. In agreement with the doctor: samples, report, referral"],
      ["**Medical officer**", "The same, prevention after rape, samples, **report for the court**, referral. Shares the responsibility for a case discussed by telephone"],
      ["**Specialist**", "The same, other departments without delay, forensic medicine"]]],
    ["tb", "Where", ["When", "To"], [
      ["Needs protection now", "**1098**, by telephone"],
      ["Older, not urgent", "PEMA Secretariat by email"],
      ["Crime", "Royal Bhutan Police, women and child unit where there is one"],
      ["Case manager", "PEMA Secretariat, RENEW, Nazhoen Lamtoen"]]],
    ["s", "The case manager looks after", ["Home, school, guardian, law, family"]],
    ["s", "Coming back", ["As the medical need is; after sexual abuse for infection and pregnancy", "Added, a plan: 2 weeks (wounds, tablets, pregnancy test, mood), 6 weeks and 3 months (HIV, syphilis, hepatitis B), each time: “Are you safe?”"]]],
  cmp: [["Unsafe home", "Refer by 1098", "NICE: when abuse is suspected, talk with the experienced colleague and refer at once", "No place to go at night: admit", "same", ["nicecg89"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/can.pdf", 9);
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "can", title: "Child abuse and neglect: Bhutan 2025", pdf: PDF, topics,
subtitle: "Recognise, listen, examine, treat, collect samples, write the report, protect",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["child-abuse", "assault-medicolegal", "emergency-contraception", "headinjury-child", "burns-child", "ptsd-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For everyone who sees children in a health post or hospital. “Added” means it is not in the guideline. Protection line: <b>1098</b>.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Story does not fit. Bruise in a baby who does not move about. Break in a baby.</p></div>
<div><h4>Say</h4><p>“I believe you. It is not your fault.”</p></div>
<div><h4>72 hours</h4><p>HIV prevention after rape.</p></div>
<div><h4>120 hours</h4><p>Emergency contraception.</p></div>
<div><h4>Samples</h4><p>Dry, in paper, 2–8 °C, signed at each step.</p></div>
<div><h4>Normal examination</h4><p>Does not exclude abuse.</p></div>
<div><h4>Consent</h4><p>Not from the suspect. Emergency: none needed.</p></div>
<div><h4>Report</h4><p>1098 or the police. Never home to the suspect.</p></div>
</div>
${chart("From suspicion to safety", [s("Injury, complaint or behaviour that worries you"), a, d("Life in danger?"), b([["Yes", e("Treat first, no consent needed")], ["No", s("Private room, child alone, LIVES CC")]]), a, d("Does the explanation fit?"), b([["Yes", ok("Treat, write down why")], ["No or unclear", s("Assent and consent, whole body, form, body map"), a, d("Sexual abuse possible?"), b([["Yes", e("Clock: 72 hours HIV, 120 hours pregnancy; samples before washing")], ["No", s("X-rays, blood by need")]]), a, d("Safe at home tonight?"), b([["No", e("1098, police; admit")], ["Yes", s("Refer to PEMA; case manager; date to come back")]])]])])}` },
top("why"),
top("consent", chart("May I examine?", [d("Life in danger?"), b([["Yes", e("Treat at once")], ["No", d("Does the child agree?"), b([["No", s("Do not force. Write it down, tell the sender; found here: report")], ["Yes", d("16 or older, sent by the police or court, or guardian is the suspect?"), b([["Yes", ok("Examine")], ["No", d("Guardian agrees?"), b([["Yes", ok("Examine")], ["No", e("Refer back, or if found here report to PEMA or police")]])]])]])]])])),
top("kinds"),
top("story"),
top("body", chart("Bruise in a child under 4", [d("4 months or younger, or does not move about?"), b([["Yes", e("Suspect abuse: X-rays, blood count, clotting, CT head under 1 year")], ["No", d("Trunk, ear, neck, frenulum, jaw angle, cheek, eyelid, eye, or a pattern?"), b([["Yes", e("Suspect abuse")], ["No", d("Shin, knee, forehead and a good story?"), b([["Yes", ok("Usual play")], ["No", s("Ask more, ask a colleague")]])]])]])])),
top("ask"),
top("lives"),
top("exam"),
top("tests"),
top("treat", chart("After sexual abuse: the clock", [s("Wounds, pain, LIVES CC"), a, d("How long ago?"), b([["Up to 72 hours", e("HIV prevention now, 28 days; samples"), a, s("Emergency contraception")], ["72–120 hours", s("Emergency contraception; no HIV prevention"), a, s("Samples: ask forensic medicine")], ["Over 5 days", s("Pregnancy test, HIV, syphilis, hepatitis B")]]), a, s("Always: infections, hepatitis B vaccine, tetanus, mood, safety")]), drugs(["ceftriaxone", "ceftriaxone"], ["azithromycin", "azithromycin"], ["doxycycline", "doxycycline"], ["metronidazole", "metronidazole"], ["paracetamol", "paracetamol"], ["dolutegravir", "dolutegravir"], ["tetanus_ig", "tetanus immunoglobulin"]) + base(["levonorgestrel", "levonorgestrel"])),
top("genital"),
top("terms"),
top("samples"),
top("custody"),
top("report"),
top("refer", chart("Whom do I call?", [d("In danger today?"), b([["Yes", e("1098 and police; keep the child here")], ["No", d("Which level are you?"), b([["Health assistant", s("Call the doctor; samples and report together")], ["Medical officer", s("Report, PEMA or police; specialist if needed")], ["Specialist", s("Other departments, forensic medicine")]])]]), a, ok("Case manager; date to come back")])),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The guideline follows the WHO handbook of 2022. It is weaker where it leaves out numbers: which child needs X-rays, how old a bruise is, until when samples are useful.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is the difference between consent and assent?", "Consent: legal permission from the guardian. Assent: the child agrees, in words of the child’s age. Both are asked for.")}
${qa("Student", "Must I be sure before I report?", "No. A reasonable suspicion is enough. Finding out is the work of police and child protection.")}
${qa("Student", "What does LIVES CC stand for?", "Listen, Inquire, Validate, Enhance safety, Support, Child-friendly environment, Caregiver support.")}
${qa("Student", "Tear or cut?", "Tear: blunt, ragged, strands in the depth. Cut: sharp, clean, longer than deep.")}
${qa("Student", "Why paper bags?", "Plastic keeps moisture in; mould and bacteria destroy the DNA.")}
${qa("Student", "Which breaks in a baby are most suspicious?", "Ribs at the back, corners of the long bones, any long bone before the baby walks.")}
${qa("Intern", "The mother says the bruises are green, so they are from last week, when he was with his father. Do I write that?", "Write her words in quotation marks, the colour, size and place. Not an age: colour cannot tell.")}
${qa("Intern", "The child says: “Promise you will tell nobody.”", "“I cannot promise that, because I want you to be safe. I will tell only the people who help you, and I will tell you first who they are.”")}
${qa("Intern", "The girl does not want the genital examination.", "Stop. Treat, give the prevention medicines, take clothes if she agrees, offer it later. Write it down. Medicines never depend on the examination.")}
${qa("Intern", "The police ask me to write whether she is a virgin.", "It cannot be seen by examination. Describe the findings and write that they neither prove nor exclude abuse.")}
${qa("Doctor", "Girl of 15, raped 4 days ago.", "Too late for HIV prevention, in time for emergency contraception (copper coil or ulipristal work best at this time). Pregnancy test, treat infections, hepatitis B vaccine, HIV test now and later, 1098 or police, look for the wish to die.")}
${qa("Doctor", "First X-rays of a baby of 5 months with bruised ears are normal.", "Not the end. CT head, blood tests, second set after 11–14 days; in a safe place until then.")}
${qa("Doctor", "The father refuses consent and he is the suspect.", "His consent is not needed. Assent of the child, other parent or the child welfare officer, record, report.")}
${qa("Doctor", "Vaginal discharge in a girl of 5: always abuse?", "No. Often irritation, worms, foreign body, streptococci. Gonorrhoea or syphilis after the newborn time: sexual contact nearly certain. Take a swab before the antibiotic.")}
${qa("Case", "Boy of 3 months, “rolled off the bed”. Bruise on the cheek, does not move his arm.", O(["He cannot roll: the story does not fit", "Pain relief, whole body, inside of the mouth, head size, soft spot", "All bones, CT head, blood count, clotting, liver enzymes, calcium", "Admit, senior doctor, 1098", "Look at brothers and sisters", "Second X-rays after 11–14 days"]))}
${qa("Case", "Girl of 13, health post, tells the health assistant that an uncle raped her last night. Nearest hospital 3 hours.", O(["“I believe you. It is not your fault.” Do not let her repeat it", "Call the doctor and 1098", "First dose of HIV prevention and emergency contraception now, if stocked", "Do not wash; night clothes in a paper bag; if his mouth or her mouth was involved, swab before drinking", "She goes with a safe adult; samples, form and custody paper travel along", "Hospital: examination once, infections, hepatitis B, tetanus, report", "Back after 2 weeks"]))}
${qa("Case", "Girl of 6, belly pain for the third time, tests normal, new bed-wetting, father abroad.", O(["Ask her alone: school, home, “Is there somebody you are afraid of?”", "Whole body, urine, growth", "Speak with the mother alone, also about her own safety", "Unclear: discuss with a colleague, come back in one week", "She tells something: write her words, 1098"]))}
${qa("Case", "Boy of 8, very thin, dirty wound for 3 weeks, stepmother drinks.", O(["Neglect", "Clean the wound, tetanus, food plan, vaccines, anaemia, teeth", "Admit when severely thin or not safe", "PEMA, case manager; help for the drinking", "Weight and wound again in one week"]))}` },
refs("can", ["whocsa17", "whomalt22", "whopep24", "nicecg89", "ten4", "bruiserev", "adams18", "heger02", "aapcsa", "rcrnai"])
]});
})();
