/* Bhutan guidelines: National Family Planning Standard, fifth edition, June 2018. Our own summary; pages are printed page numbers (PDF page = printed + 3) */
(function () {
const topics = [
{ id: "scene", pg: "4–8", pdf: 7, t: "Family planning in Bhutan",
  one: ["**Free, voluntary, for everyone**, since 1974. The injection is the most used method; more men than women are sterilised."],
  b: [
    ["tb", "Methods used (survey 2010)", ["Method", "Of 100 couples"], [
      ["Any method", "**66**"], ["**Injection (DMPA)**", "**28.9**"], ["Vasectomy", "12.6"], ["Pill", "7.5"], ["Tubal ligation", "7.1"], ["Condom", "5.5"], ["Copper T", "3.7"]]],
    ["s", "Not yet reached", ["Married girls of 15–19: only 30% use a method, 27.4% want one and have none", "Children per woman: 2.8 in 2005, 1.9 in 2017"]],
    ["s", "National policy", ["Voluntary; the family decides its size", "Information on risks, spacing and limits for all", "Counselling on good and bad sides of each method", "Sterilisation for couples whose family is complete", "Infertility is part of it: <a href=\"#/bt/infert\">infertility guideline</a>"]],
    ["s", "Where", ["Condom, pill, injection, Copper T: every health facility", "Sterilisation: hospitals and health camps"]]] },

{ id: "rights", pg: "9–12", pdf: 12, t: "Rights of the client, needs of the provider",
  one: ["The client **chooses, may refuse and may stop** at any time."],
  b: [
    ["tb", "Ten rights", ["Right", "In practice"], [
      ["Information", "How well it works, how to use, side effects, danger signs, protection from infection"],
      ["Access", "All, whatever income, origin or place"],
      ["Choice", "Also to change, to stop, to choose the provider"],
      ["Safety", "Good products, clean instruments, screening, treatment of complications"],
      ["Privacy", "Nobody listens; ask before students are present"],
      ["Confidentiality", "No names, closed records"],
      ["Dignity", "Same respect for all"],
      ["Comfort", "Light, seat, toilet, short waiting"],
      ["Continuity", "Supply as long as wanted"],
      ["Opinion", "Praise and complaint are welcome"]]],
    ["s", "Providers need", ["Training by skill, refresher courses", "Steady supplies and equipment", "Supervisors who help instead of only checking"]]] },

{ id: "methods", pg: "13–19", pdf: 16, t: "All methods compared",
  one: ["Methods that need **no daily thought** work best in real life. Only **condoms** protect from infection."],
  b: [
    ["tb", "How well they protect in the first year", ["Method", "Used perfectly", "In real life", "Lasts"], [
      ["Implant (page 62)", "99.95%", "", "3 years"],
      ["**Vasectomy**", "99.9%", "99.85%", "For life; **safe only after 3 months**"],
      ["**Tubal ligation**", "99.5%", "99.5%", "For life, at once"],
      ["**Copper T 380A**", "99.4%", "99.2%", "10 years, at once"],
      ["**Injection**", "99.7%", "97%", "3 months"],
      ["**Pill**", "99.7%", "92%", "1 day"],
      ["**Male condom**", "98%", "85%", "Once"],
      ["Female condom", "95%", "79%", "Once"],
      ["Withdrawal", "96%", "81%", "Once"],
      ["Breastfeeding method", "Over 99%", "98%", "6 months"]]],
    ["tb", "Good and less good", ["Method", "Good", "Less good"], [
      ["Pill", "Regular, lighter, less painful periods; less cancer of womb and ovary", "Daily; not with rifampicin and some epilepsy medicines; clots, stroke (rare)"],
      ["Injection", "Private, no daily pill, good with breastfeeding, less anaemia", "Irregular or no bleeding, weight; **fertility returns after about 10 months**"],
      ["Copper T", "No hormones, long, fertility back at once", "Heavier, more painful periods for 3–6 months; needs a trained person"],
      ["Vasectomy", "Small, safer than the operation of the woman", "Second method for 3 months"],
      ["Tubal ligation", "At once, no hormones", "Operation; cannot be counted on to be undone"]]]],
  flag: ["Page 16 says the injection works within 24 hours; page 54 asks for a second method for 7 days when it is given later than day 7. **Follow page 54.**"] },

{ id: "counsel", pg: "20–26", pdf: 23, t: "Counselling",
  one: ["Start with: **“Do you already have a method in mind?”** Who gets the wished method stays with it longer."],
  b: [
    ["do", "GATHER", ["**G**reet: friendly, private", "**A**sk: children wanted? when? health, infection risk", "**T**ell: the methods that fit", "**H**elp to decide; the client decides", "**E**xplain how to use it; let the client repeat", "**R**eturn: date, and “come at any time”"]],
    ["s", "Or REDA", ["Rapport, Explore, Decide, Act"]],
    ["s", "Say for each method", ["How well, how it works, how to use, when to start", "Side effects and what to do; most fade in 3 months", "When fertility returns", "Wrong beliefs", "Danger signs; condoms against infection; the emergency pill"]],
    ["s", "Special", ["No decision yet: condoms, come back", "Method not suitable: help to find another", "Not in stock here: refer, give something for the time between", "Wants to stop: ask why, treat side effects, change; if pregnancy is wanted: folic acid (added)"]],
    ["s", "Consent", ["Temporary methods: spoken", "**Sterilisation: in writing**; in Bhutan **both husband and wife sign**. Read it aloud to those who cannot read"]]],
  flag: ["Page 24 sends you to chapters 14 and 15 for “age and number of children” before sterilisation. No such rule stands there."],
  cmp: [["Consent for sterilisation", "Client **and** spouse must sign", "WHO and other UN bodies: only the free, informed consent of the person concerned; no signature of a husband or wife", "Follow the Bhutan form; when the spouse is absent or violent, ask the hospital and offer a long-acting method now", "diff", ["whoster"]]] },

{ id: "assess", pg: "27–30", pdf: 30, t: "Assessment, and is she pregnant?",
  one: ["Few tests are needed. **Never refuse a method because a test cannot be done.** Six questions replace the pregnancy test."],
  b: [
    ["tb", "What must be examined?", ["Method", "Needed"], [
      ["Condom, breastfeeding method", "Nothing"],
      ["Pill, injection", "Blood pressure if possible"],
      ["**Copper T**", "**Pelvic examination, infection risk**; haemoglobin useful"],
      ["Tubal ligation", "Pelvis, pressure, pulse, temperature, heart, lungs, haemoglobin"],
      ["Vasectomy", "Genital examination"]]],
    ["s", "Ask", ["Children, last birth, breastfeeding, last period", "Heart, stroke, pressure, clots, diabetes, liver, breast cancer, fits, migraine, tuberculosis", "Operation soon with long bed rest", "Medicines; earlier methods; risk of infection"]],
    ["do", "Not pregnant if ONE answer is yes, and no signs", ["Last period began within 7 days?", "No sex since the last period or birth?", "Method used correctly all the time?", "Birth within 4 weeks?", "Baby under 6 months, breastfed, no period yet?", "Miscarriage or abortion within 7 days?"]],
    ["s", "All no", ["Pregnancy test. No test: condoms until the next period"]],
    ["s", "Test always when", ["Period late, odd bleeding, irregular, breastfeeding with bleeding, morning sickness"]]],
  flag: ["The breastfeeding question on page 30 also accepts **partly** breastfeeding. It is safe only when the baby is **fully or nearly fully** breastfed."] },

{ id: "mec", pg: "30–32, 44–47, 66", pdf: 33, t: "Which method with which illness?",
  one: ["WHO wheel: **1** use, **2** mostly use, **3** mostly not, **4 never**. The **Copper T** is allowed in nearly every illness."],
  b: [
    ["tb", "The four numbers", ["Number", "Where a specialist is", "In a health post"], [
      ["1, 2", "Use", "Use"], ["3", "Only when nothing else fits, with control", "Do not use, refer"], ["4", "Never", "Never"]]],
    ["tb", "Read from the WHO wheel 2015", ["Illness", "Pill", "Injection", "Copper T"], [
      ["Breastfeeding under 6 weeks", "**4**", "3", "1 within 48 hours; then 3 until 4 weeks"],
      ["Breastfeeding 6 weeks–6 months", "3", "1", "1"],
      ["Smoker, 35 or older", "3; from 15 a day **4**", "1", "1"],
      ["Pressure 140–159 / 90–99", "3", "2", "1"],
      ["**Pressure from 160/100**", "**4**", "3", "1"],
      ["**Migraine with aura**", "**4**", "2 to begin", "1"],
      ["Clot in the past", "**4**", "2", "1"],
      ["Clot now", "**4**", "3", "1"],
      ["Stroke, heart attack", "**4**", "3", "1"],
      ["Diabetes with damage, or over 20 years", "3–4", "3", "1"],
      ["**Breast cancer now**", "**4**", "**4**", "1"],
      ["Severe liver disease", "**4**", "3", "1"],
      ["**Rifampicin, phenytoin, carbamazepine**", "3", "1", "1"],
      ["Bleeding without known cause", "2", "3", "**4**"],
      ["Pelvic infection, gonorrhoea, chlamydia now", "1", "1", "**4** to insert"],
      ["Infection after birth or abortion", "1", "1", "**4**"],
      ["Fibroid that bends the cavity", "1", "1", "**4**"],
      ["Cervical cancer, waiting for treatment", "2", "2", "**4**"],
      ["Severe HIV illness, not well", "1", "1", "3"]]],
    ["s", "No obstacle to the pill", ["No children, any age, varicose veins, mild headache, thyroid, HIV, tuberculosis without rifampicin, endometriosis, fibroids, former pelvic infection, depression", "Most antibiotics do **not** weaken the pill"]]],
  flag: ["Page 45 lists pressure 140–159 and all raised blood fats as **never** for the pill. The WHO wheel in the same book gives 3 for this pressure, and page 45 itself allows raised fats without other risks (2).",
    "Page 46: “migraine with aura **and over 35**: no pill”. Migraine with aura is number 4 at **every** age."],
  cmp: [["Newest wheel", "WHO 2015, fifth edition", "WHO brought out the **sixth edition in November 2025**. New among others: injection already before 6 weeks of breastfeeding (3 became 2)", "Use the new list when it reaches your unit; the table above is the printed one", "adds", ["whomec25"]]] },

{ id: "condom", pg: "36–40", pdf: 39, t: "Condoms",
  one: ["The **only** method against pregnancy **and** infection. A new one each time, from the first touch."],
  b: [
    ["do", "Male condom", ["Check the date; open with the fingers, no teeth, no scissors", "On the stiff penis **before** any contact", "Pinch the tip, leave about 1 cm (½ inch) free, roll to the base", "After ejaculation withdraw at once, holding the rim", "Knot, paper, dustbin"]],
    ["do", "Female condom", ["Spread the lubricant; squat, sit, lie or raise one leg", "Squeeze the inner ring, push it up as far as it goes", "Outer ring stays outside; not twisted", "Guide the penis inside", "Twist the outer ring, pull out"]],
    ["s", "For", ["Rare sex, second method, 3 months after vasectomy, risk of infection"]],
    ["s", "Broken or slipped", ["**Emergency pill within 5 days**; think of <a href=\"#/bt/hiv\">HIV prevention within 72 hours</a>"]],
    ["s", "Keep", ["Cool, dark; not older than 5 years, not if the packet is open or the colour changed"]],
    ["s", "Not true", ["Makes weak or infertile, gets lost in the body, has holes for HIV, only for the unmarried"]],
    ["s", "How safe", ["Prevents 80–95% of HIV transmission when always used right", "Latex allergy: the only reason against", "Added: no oil or petroleum jelly on latex, never two at once"]]] },

{ id: "coc", pg: "41–44", pdf: 44, t: "The pill: what it is, when to start",
  one: ["21 white hormone tablets (30 µg ethinylestradiol, 150 µg levonorgestrel) and 7 red iron tablets. **One a day, same time, no gap.**"],
  b: [
    ["tb", "When to start", ["Situation", "Start", "Second method"], [
      ["Periods, **day 1–5**", "Today", "**None**"],
      ["Periods, later", "Today, if surely not pregnant", "**7 days**"],
      ["No periods", "Today, if surely not pregnant", "7 days"],
      ["**Breastfeeding**", "**After 6 months**", "By period, as above"],
      ["Not breastfeeding", "After 21 days; from 6 weeks no limit", "As above"],
      ["After abortion", "Before going home", "None within 7 days (added)"],
      ["From the injection", "When the next one is due", "None"],
      ["From the Copper T", "See the Copper T section", ""],
      ["After the emergency pill (levonorgestrel)", "The next day", "7 days"]]],
    ["s", "No need before", ["Pelvic or breast examination, blood test, Pap smear"]],
    ["s", "How it works", ["Stops ovulation, thickens the mucus, thins the lining"]],
    ["s", "Also good for", ["Heavy, painful, irregular periods, anaemia, acne, PCOS; less cancer of womb and ovary"]],
    ["s", "Supply", ["1 packet first, back 2–3 days before the end; then 3 packets", "Look after 3 months; pressure every year"]]],
  flag: ["Page 89 starts the pill **6 weeks** after birth when partly breastfeeding; page 47 says never under **6 months** for any breastfeeding. Keep to 6 months."] },

{ id: "missed", pg: "43, 48–50", pdf: 51, t: "The pill: side effects and missed pills",
  one: ["**1 or 2 missed: take it, no danger. 3 or more: take it, 7 days condoms**, perhaps the emergency pill."],
  b: [
    ["tb", "Missed hormone tablets", ["How many", "What to do"], [
      ["**1–2**, or packet 1–2 days late", "Take one at once, go on (two on one day are fine)"],
      ["**3 or more, week 1 or 2**, or packet 3 days late", "One at once, go on, **condoms 7 days**; sex in the last 5 days: emergency pill"],
      ["**3 or more, week 3**", "Finish the white ones, throw the red ones away, new packet next day; condoms 7 days; emergency pill as above"],
      ["Red tablets", "Throw away, go on"],
      ["Vomiting within 2 hours", "Take another"],
      ["Vomiting or diarrhoea over 2 days", "As for 3 missed"]]],
    ["tb", "Side effects", ["What", "Advice"], [
      ["Spotting", "Normal at first; same time each day"],
      ["Sickness", "With food or at bedtime"],
      ["Headache, tender breasts, weight", "Fades in 3 months; if not, change"],
      ["Skin yellow, gall bladder pain", "Stop, examine (added)"]]],
    ["red", "Come at once (list added)", ["Pain or swelling of one leg; chest pain, short breath", "Sudden worst headache, lost sight, weak arm, slurred speech", "First migraine with flashes"]]] },

{ id: "dmpa", pg: "51–57, 61", pdf: 54, t: "The injection (DMPA): who, when, late",
  one: ["**150 mg deep into the muscle every 12 weeks.** Up to 2 weeks early, up to **4 weeks late**."],
  b: [
    ["dose", "DMPA", [["DMPA", [["Dose", "150 mg into the muscle"], ["Again", "Every 3 months (12 weeks)"], ["Needle", "21–23 G, 2 mL auto-disable syringe"], ["After", "**Do not rub**"]], "NET-EN 200 mg every 2 months: planned in 2018"]]],
    ["tb", "When to start", ["Situation", "Start", "Second method"], [
      ["Periods, **day 1–7**", "Today", "**None**"],
      ["Later, or no periods", "Today, if surely not pregnant", "7 days"],
      ["**Breastfeeding**", "**From 6 weeks**", "None if fully breastfeeding without period"],
      ["Not breastfeeding, up to 21 days", "Today", "None"],
      ["Not breastfeeding, later", "Today, if surely not pregnant", "7 days"],
      ["After abortion", "Today", "None"],
      ["From another hormone", "Today", "None"],
      ["After the emergency pill", "Same day, or day 1–7 of the period", "7 days; back if no period"]]],
    ["tb", "Late?", ["How late", "What to do"], [
      ["Up to 4 weeks", "Inject, nothing more"],
      ["**Over 4 weeks**", "Not pregnant: inject, 7 days condoms; sex in the last 5 days: emergency pill"],
      ["Card lost", "Not pregnant: inject, 7 days condoms"]]],
    ["red", "Not for", ["Pregnancy; breast cancer, now or earlier", "Severe liver disease, stroke, heart attack", "Pressure 160/100 or more; diabetes with damage or over 20 years", "Bleeding without known cause", "Breastfeeding under 6 weeks"]],
    ["s", "Allowed", ["Smokers of any age, girls and women over 40, epilepsy, tuberculosis, HIV, sickle cell disease, fibroids"]]],
  flag: ["Page 61 tells a woman more than **2** weeks late to use condoms; page 56 says safe until **4** weeks. WHO: 4 weeks."],
  cmp: [
    ["Risk of HIV", "Number 2 for women at high risk", "WHO since 2019: number 1, no limit", "Do not refuse it for this reason; condoms too", "diff", ["whomec25"]],
    ["Breastfeeding under 6 weeks", "Not", "WHO 2025: allowed (2)", "If she would otherwise leave without a method, discuss it", "diff", ["whomec25"]],
    ["Brain tumour (meningioma)", "Not named", "American label, December 2025: rare meningioma, mostly after years of use", "Never with a known meningioma; new headache or trouble with sight: examine. The risk of one woman is low", "adds", ["fdadmpa"]],
    ["Given by herself", "Not named", "WHO supports the under-the-skin form for self-injection", "When it comes to Bhutan: fewer walks", "adds", ["whoself"]]] },

{ id: "dmpaside", pg: "56–61", pdf: 59, t: "The injection: side effects",
  one: ["**No period after some months is normal** (about 80%). Tell her before the first injection, then she stays with it."],
  b: [
    ["tb", "What to do", ["Problem", "First", "Then"], [
      ["No period", "Pregnant?", "Explain: blood does not collect. Not accepted: change. Pregnant: stop, the baby is not harmed"],
      ["Spotting (over 8 days)", "Infection, polyp, cancer, fibroid?", "Explain; mefenamic acid 5 days"],
      ["It troubles her", "", "One packet of the pill, or ibuprofen 5 days"],
      ["Heavy: over 8 days or twice as much", "Unfinished abortion?", "Treat the cause; Hb under 9 or pale: iron 1–3 months; else change"],
      ["Belly pain", "Pregnancy in the tube?", "Refer at once"],
      ["New or changed headache", "", "Refer"],
      ["Weight, sickness, breasts", "Pregnant? lump?", "Advice; lump: specialist"]]],
    ["s", "Each visit", ["Content? Headache? Infection? Weight, pressure; address; next date"]],
    ["red", "Doctor at once", ["Very heavy bleeding, severe headache, yellow eyes, signs of pregnancy"]],
    ["s", "Good to know", ["Fertility comes back about 10 months after the last dose", "Bones lose a little calcium and mostly recover. Under 18 and over 45: talk about it again every 2 years (last point added)"]]],
  flag: ["Ibuprofen **800 mg three times a day** (page 59, and page 77 for 7 days) is the highest dose there is. 400 mg three times is enough for most; with food, not with stomach ulcer, kidney disease or late pregnancy."] },

{ id: "implant", pg: "61–63", pdf: 64, t: "Implants",
  one: ["One small rod under the skin of the upper arm, **3 years**, the best protection of all. In 2018 **not yet in Bhutan’s programme**."],
  b: [
    ["tb", "Kinds", ["Name", "Rods", "Hormone"], [["Implanon, Nexplanon", "1", "Etonogestrel 68 mg, 3 years"], ["Jadelle, Sino-implant", "2", "Levonorgestrel 75 mg each, 5 years (years added)"]]],
    ["s", "Good", ["99.95%, nothing to remember, fertility back at once", "**Also under 6 weeks after birth with breastfeeding**", "Less anaemia"]],
    ["s", "Less good", ["Irregular bleeding or none, headache, acne, mood, weight; a small operation in and out"]]],
  flag: ["Page 61: Norplant has 6 rods and is no longer made."] },

{ id: "iud", pg: "64–69", pdf: 67, t: "Copper T: who and when",
  one: ["**10 years, no hormones, works at once, fertility back at once.** After birth: within **48 hours**, or after **4 weeks**, not between."],
  b: [
    ["tb", "When", ["Situation", "When"], [
      ["Periods, **day 1–12**", "Any day, no second method"],
      ["Later, or no periods", "If surely not pregnant"],
      ["**After birth**", "Within **48 hours**, best right after the placenta; at caesarean before closing the womb"],
      ["48 hours to 4 weeks", "**No**"],
      ["After 4 weeks", "If surely not pregnant"],
      ["After abortion, 1st or 2nd third", "At once, **not when infected**"],
      ["**Emergency**", "Within 5 days after sex"]]],
    ["red", "Not", ["Pregnancy; infection after birth or abortion; pelvic infection, gonorrhoea, chlamydia now", "Cavity bent by a fibroid; cancer of womb or cervix; tuberculosis of the pelvis", "Bleeding without known cause (from the wheel)"]],
    ["s", "Allowed", ["No children yet, unmarried, breastfeeding, high pressure, heart disease, stroke, diabetes, breast cancer, former pregnancy in the tube, epilepsy medicines"]],
    ["s", "Infection later", ["**Pelvic infection with a Copper T: treat, leave it in**; no better in 48–72 hours: take it out (time added)"]],
    ["s", "Not true", ["Wanders to heart or brain, makes infertile, causes cancer, disturbs sex"]],
    ["s", "Hormone coil (Mirena)", ["5 years; in Bhutan used for heavy bleeding"]]],
  flag: ["10 years on page 64, “up to 12 years” on page 65. WHO accepts 12 years for this type.",
    "Page 66 advises antibiotics before insertion in every heart valve disease. Present heart guidelines do not ask for this."],
  cmp: [["Pain at insertion", "Not named; tablets afterwards", "WHO 2025: an injection beside the cervix may be offered routinely where trained staff and medicine are available; misoprostol not routinely", "Offer it; ibuprofen beforehand", "adds", ["whospr25"]]] },

{ id: "iudin", pg: "68–72, 78–81", pdf: 71, t: "Copper T: putting in and taking out",
  one: ["**No touch, slow, once through the cervix, arms folded under 5 minutes, pull the tube back instead of pushing.**"],
  b: [
    ["do", "Prepare", ["Bladder empty, on her back, knees up", "Feel the womb: size, forwards or backwards, tender?", "Speculum, clean the cervix", "Hold the front lip, pull gently", "**Sound**: depth of the womb, 6–9 cm (lower limit added)"]],
    ["do", "Load, inside the packet", ["Date, packet whole", "Open half way; white rod into the tube", "Fold the arms through the plastic, slip them into the tube just far enough", "Blue ring to the measured depth, flat like the arms", "**Not longer than 5 minutes**"]],
    ["do", "Insert", ["Pull the clamp, slide in until the blue ring touches the cervix", "**Hold the white rod still, pull the tube back** to the grip: the arms open", "Rod out, then tube", "Threads 3–4 cm; clamp off, look for bleeding"]],
    ["do", "Take out", ["Speculum, hold the threads close to the cervix, steady gentle pull"]],
    ["s", "Tell her", ["Cramps for days: paracetamol or ibuprofen; spotting for months", "Feel for the threads after each period; never pull", "Check after the next period or at 3–6 weeks", "Menopause: out within one year after the last period"]],
    ["red", "Come at once", ["Threads gone, or hard plastic felt", "Pain, fever, bad discharge, above all in the first 20 days", "Period late"]]] },

{ id: "iudprob", pg: "73–77", pdf: 76, t: "Copper T: problems, changing to another method",
  one: ["**No threads: first ask “pregnant?”**, then look, then ultrasound."],
  b: [
    ["tb", "During insertion", ["Problem", "What to do"], [
      ["Faint, slow pulse", "Stop, legs up; go on when well and willing; atropine if the pulse stays slow (legs, atropine added)"],
      ["**Sudden pain, gives way, sound over 9 cm: hole?**", "Stop, take it out; lie, pulse and pressure every 15 minutes for 1 hour. Pressure low or severe pain: fluids, refer"]]],
    ["tb", "Later", ["Problem", "What to do"], [
      ["Heavy or long, under 3 months", "Exclude pregnancy, infection; ibuprofen, **no aspirin**; iron 1–3 months; look again in 3 months. Not accepted: take it out"],
      ["No period", "Pregnancy test, also in the tube; menopause?"],
      ["**Pain and odd bleeding**", "Tube pregnancy until excluded: refer"],
      ["Threads gone", "Speculum; not seen: specialist, ultrasound"],
      ["Partner feels the threads", "Still in place? Cut shorter"],
      ["**Pregnant with it**", "Tube pregnancy excluded: threads seen: take it out gently now, less danger of infection and miscarriage; not seen: specialist (added)"]]],
    ["tb", "Change to…", ["Method", "How"], [
      ["Pill (day 1–5), injection (day 1–7)", "Start, take the T out the same day"],
      ["Later, had sex since the period", "Start now, T out at the next period"],
      ["Later, no sex", "Start now; T out at the next period, or now with 7 days condoms"],
      ["Tubal ligation, day 1–7", "Out at the operation; later: leave until the next period"],
      ["Vasectomy", "Leave the T 3 months"]]]] },

{ id: "natural", pg: "82–86", pdf: 85, t: "Natural methods and breastfeeding",
  one: ["Breastfeeding protects 98% **only with three yes: no period, baby fully breastfed, under 6 months.**"],
  b: [
    ["do", "Breastfeeding method (LAM)", ["No period since the birth?", "Fully or nearly fully breastfed, **day and night** (over ¾ of feeds)?", "Baby under 6 months?", "**One no: another method today**"]],
    ["tb", "Knowing the fertile days", ["Method", "Rule"], [
      ["Temperature", "Every morning before getting up. Rises 0.2 °C after ovulation. No sex from day 1 until 3 days after the rise"],
      ["Mucus", "Wet, clear, stretches like egg white: fertile. Free again on the **4th day** after the last such day"],
      ["Calendar", "Shortest cycle **minus 18** = first, longest **minus 11** = last dangerous day (6–12 cycles)"],
      ["Both signs", "Wait for the later of the two"]]],
    ["s", "Example", ["Cycles 27 to 31 days: 27 − 18 = 9, 31 − 11 = 20. No sex without condom from day 9 to 20"]],
    ["s", "Not reliable", ["Cycles just begun or ending; after birth until 3 regular periods; after abortion until the next period; fever, vaginal infection, some medicines", "In real life up to 30 of 100 become pregnant"]],
    ["s", "Withdrawal", ["4% fail at best, 19% in real life. No cost, no protection from infection"]]],
  flag: ["Page 33: the egg lives 72 hours. It lives about **12–24 hours**; sperms live up to 5 days."] },

{ id: "postpartum", pg: "87–91", pdf: 90, t: "After birth",
  one: ["Talk about it **in pregnancy**, give the method **before she goes home**. The first egg can come after 45 days, **before the first period**."],
  b: [
    ["tb", "When can she start?", ["Method", "Breastfeeding", "Not breastfeeding"], [
      ["Condom, vasectomy of the partner", "At once", "At once"],
      ["**Copper T**", "**48 hours**, or after 4 weeks", "The same"],
      ["Tubal ligation", "See its section; later after 6 weeks", "The same"],
      ["Implant, progestogen-only pill", "At once", "At once"],
      ["**Injection**", "**6 weeks**", "At once"],
      ["**Pill**", "**6 months**", "**21 days**; with clot risks 6 weeks (added)"],
      ["Temperature, mucus", "When the mucus is as before; calendar after 3 periods", "The same"]]]],
  flag: ["Table 12.1 says “implants: under 6 weeks”. The figure on page 88 makes clear: **from birth on**."],
  cmp: [["Injection", "6 weeks", "WHO 2025: possible right after birth", "Ask for the newest national advice", "diff", ["whomec25"]]] },

{ id: "teen", pg: "92–96", pdf: 95, t: "Adolescents",
  one: ["**Married or not, in school or not: serve, do not preach, tell nobody.** A method plus a condom."],
  b: [
    ["s", "How", ["Private, friendly, no needless pelvic examination", "Peers teach best; boys and girls apart, 10–14 and 15–19 years", "A question box in school", "Sex education does **not** lead to earlier sex"]],
    ["tb", "Methods", ["Method", "Remark"], [
      ["Pill", "First choice in the booklet"], ["Condom", "Always as well"], ["**Emergency pill**", "Tell every young person that it exists"], ["Injection, Copper T", "Possible"]]],
    ["s", "Danger of early pregnancy", ["Unsafe abortion, high pressure, difficult birth, anaemia; small babies 30% more; end of school, forced marriage", "Pregnancy is a leading cause of death at this age"]],
    ["red", "Think of force", ["Very young, much older partner, afraid: ask alone. <a href=\"#/bt/can\">Child abuse guideline</a>. A partner under 18 can have legal consequences (page 95)"]]],
  cmp: [["First choice", "Pill", "American and British guidelines: long-acting methods first, Copper T or implant", "Offer them first; let her choose", "diff", ["usmec24"]]] },

{ id: "ec", pg: "97–105", pdf: 100, t: "Emergency contraception",
  one: ["**Within 5 days, the sooner the better. Copper T is the strongest**, then ulipristal, then levonorgestrel 1.5 mg."],
  b: [
    ["dose", "Choices", [
      ["Levonorgestrel", [["Dose", "**1.5 mg once** (or two of 0.75 mg together)"], ["Or", "0.75 mg, again after 12 hours"]]],
      ["Combined pill (Yuzpe)", [["Dose", "**4 white tablets, 4 more after 12 hours**"]], "When there is nothing else; sickness in half"],
      ["Copper T", [["When", "Within 5 days"]], "Stays as a method; not when infection is likely, as after rape"],
      ["Ulipristal", [["Dose", "30 mg once"]], "Best tablet from 72 to 120 hours; not in Bhutan in 2018"]]],
    ["s", "When", ["Rape; condom broken; no method; withdrawal failed", "3 or more pills missed; injection over 4 weeks late", "Copper T lost; in the 3 months after vasectomy", "No illness forbids it. Only a pregnancy makes it useless; it does the baby no harm"]],
    ["tb", "Vomited?", ["After", "Do"], [["Levonorgestrel or combined, within 2 hours", "Same dose again"], ["Ulipristal, within 3 hours", "Same dose again"], ["Later", "Nothing"]]],
    ["s", "Tell her", ["**It does not protect the next time**: condoms, and a method now. Pill or injection next day or same day, 7 days condoms", "Period comes a few days earlier or later; **over 1 week late: test**, with pain think of the tube", "Not an abortion; does not make infertile"]],
    ["s", "Added", ["Rifampicin, phenytoin, carbamazepine, efavirenz: Copper T, or levonorgestrel **3 mg**", "Over 70–80 kg levonorgestrel works less: Copper T or ulipristal", "After ulipristal wait 5 days before hormones"]]],
  flag: ["**Page 97: levonorgestrel “150 mg (two 0.75 mg tablets)”. It must be 1.5 mg.**",
    "“98%” and “99%” effective (pages 99, 102) do not mean that 99 of 100 pregnancies are prevented. Without anything perhaps 8 of 100 become pregnant after one time; with levonorgestrel 1–3.",
    "Page 102 writes that it stops the egg settling in the womb. Studies show: it **delays ovulation**. After ovulation it does not work."],
  cmp: [["Again in the same cycle", "Not as a routine, no harm", "WHO 2025: repeated use is number 1, no limit", "Give it each time it is needed, and talk about a steady method", "same", ["whomec25"]]] },

{ id: "vas", pg: "106–115", pdf: 109, t: "Vasectomy (NSV)",
  one: ["Ten minutes, local anaesthesia, home after 30 minutes. **Condoms for 3 months, then semen test.**"],
  b: [
    ["s", "Not (yet) when", ["Under pressure, asks much about reversal, will not sign", "Wait: infection, skin or sexual infection, uncontrolled diabetes, depression, mass in the scrotum, large hydrocele or varicocele", "Experienced surgeon: testis not down, filariasis, bleeding disease, hernia (repair together)"]],
    ["s", "Before", ["Six points: other methods exist; it is an operation; risks and benefits; no more children; for good; may say no until the last minute", "Genital examination, pulse, pressure; urine sugar and protein are good"]],
    ["do", "How", ["1% lidocaine", "Feel the vas, hold it with the ring forceps", "Pierce the skin with the pointed forceps, no cut", "Lift out, close the vas; other side", "No stitch, **no antibiotic**"]],
    ["s", "After", ["Tight support 48 hours, paracetamol 2–3 days, dry; work after 3 days", "Sex when comfortable, **with a second method for 3 months**; 20 ejaculations are not a reliable sign", "Day 3: wound. **3 months: semen test**"]],
    ["tb", "Complications (under 1%)", ["What", "Do"], [
      ["Faint", "Head low, atropine 0.6 mg slowly into the vein, postpone"],
      ["Fit (too much anaesthetic)", "Stop, oxygen, diazepam 5–10 mg over 2 minutes"],
      ["Artery cut", "Tie both ends"],
      ["Blood: small / large", "Support, painkiller / open, tie, antibiotic"],
      ["Infection", "Dressing, antibiotic; testis inflamed: admit"],
      ["Small painful lump later", "Ibuprofen"],
      ["Pregnancy", "Counsel; repeat if wished"]]],
    ["red", "Back at once", ["Over 38 °C, more swelling or pain, bleeding, pus, fainting"]],
    ["s", "Not true", ["It is not castration. Erection, strength and desire stay the same"]]] },

{ id: "tl", pg: "115–121", pdf: 118, t: "Tubal ligation: who and when",
  one: ["99.5%, for good. **Ask if a vasectomy is possible: it is safer.** Never decide in labour."],
  b: [
    ["tb", "When", ["Situation", "When"], [
      ["Between pregnancies", "Day 1–7 of the period, or when surely not pregnant"],
      ["**After birth**", "**Best within 48 hours**; else after 6 weeks"],
      ["Caesarean", "Together, if agreed long before"],
      ["Miscarriage", "Within 7 days, no infection"]]],
    ["tb", "Not now, first treat", ["Group", "What"], [
      ["Pregnancy and birth", "Pregnant; day 7–42; bleeding, fever, long-broken waters, severe pre-eclampsia, psychosis"],
      ["Infection", "Pelvic, sexual, skin of the belly, lungs, liver, whole body"],
      ["Other", "Hb **under 7**, clot, acute heart disease, gall bladder, cancer of the pelvis"]]],
    ["tb", "Only in a bigger hospital", ["Group", "What"], [
      ["Belly", "Fixed womb, hernia, endometriosis, torn womb, tuberculosis of the pelvis"],
      ["Body", "Pressure **160/100** or more, diabetes with damage, severe heart valve, liver or lung disease, overactive thyroid, bleeding disease"]]],
    ["s", "With care", ["Former pelvic infection, breast cancer, fibroid, pressure 140–159, former stroke or heart disease, epilepsy, underactive thyroid, very overweight"]],
    ["s", "After birth, also", ["Baby alive and well; mother sure of it; talked about in pregnancy"]]],
  flag: ["After birth the book gives four limits: 48 hours (117, 121), 72 hours (106, 126), 7 days (89, 124), 6 weeks (115). The WHO rule is **up to 7 days, then after 6 weeks**; sooner is easier.",
    "Pages 109 and 119 let a guardian agree for a mentally disabled person. Sterilisation without the person’s own will breaks the UN convention on the rights of persons with disabilities. Use a method that can be undone and ask for legal advice."] },

{ id: "tlop", pg: "121–126", pdf: 124, t: "Tubal ligation: operation and after",
  one: ["Local anaesthesia with light sedation is safest. **Follow the tube to its fringe** before you tie."],
  b: [
    ["dose", "Sedation (page 122)", [
      ["Diazepam", [["Dose", "10 mg by mouth, 45 minutes before (over 35 kg)"]]],
      ["Pethidine + promethazine + atropine", [["Dose", "25 mg + 12.5 mg + 0.6 mg into the vein"], ["Watch", "Every 5 minutes"]]],
      ["Lidocaine 1%", [["Dose", "10–20 mL into the skin, wait 1–2 minutes"]]]]],
    ["do", "Before", ["Written consent, haemoglobin, pregnancy excluded", "Fast 8 hours, bladder empty, jewellery off, somebody to go home with"]],
    ["s", "Ways", ["Mini-laparotomy or laparoscope with ring; after birth a small cut under the navel"]],
    ["s", "Why it fails", ["Already pregnant; round ligament tied instead of the tube; ring slipped; not closed fully; new opening"]],
    ["s", "Home when", ["Walks, speaks clearly, has eaten and passed urine, no fever"]],
    ["s", "After", ["Rest 1–2 days, normal work and sex after 1 week, wash after 2 days, painkiller 3 days", "Day 7: stitches"]],
    ["tb", "Complications", ["What", "Do"], [
      ["Bleeding under the tube", "Find and tie"],
      ["Bladder or bowel hurt", "Repair, experienced surgeon"],
      ["Collapse", "Resuscitate"],
      ["Wound infection, abscess", "Antibiotic, drain"],
      ["**Pregnant later**", "**Pregnancy in the tube until excluded**"]]],
    ["red", "Back at once", ["Fever, pus, belly pain, fainting, period missed"]]],
  flag: ["Lidocaine 20 mL of 1% is 200 mg. The limit without adrenaline is about **3 mg/kg**: at 45 kg only 13 mL.",
    "Diazepam, pethidine and promethazine together can stop breathing: oxygen, oximeter, bag and mask, naloxone ready.",
    "“No medicines for 24 hours before” must not mean tablets for epilepsy, heart, pressure or asthma. Ask the doctor who gives the anaesthesia. Clear drinks are allowed until 2 hours before in present rules."] },

{ id: "abortion", pg: "127–129", pdf: 130, t: "After miscarriage or abortion",
  one: ["She can be pregnant again **within a month** (added: from 2 weeks). Talk and give the method **before she leaves**, in the same ward."],
  b: [
    ["tb", "Start", ["Method", "When"], [
      ["Pill, injection, condom, implant", "The same day"],
      ["Copper T", "The same day, not when infected"],
      ["Tubal ligation", "Within 7 days, decision made freely"],
      ["Calendar", "After the next period"]]],
    ["s", "Why it goes wrong", ["Family planning sits in another room, nobody feels in charge", "She comes only once; staff punish by word or look", "She does not know how quickly she is fertile"]],
    ["s", "In the book", ["Abortion: end of pregnancy before 22 weeks"]]],
  rel: [["miscarriage-preg", "Miscarriage"], ["abortion-care", "Abortion care"]] },

{ id: "late", pg: "130–131", pdf: 133, t: "Near the menopause",
  one: ["Safe only after **12 months without bleeding**. Age alone forbids no method."],
  b: [
    ["tb", "Methods", ["Method", "Remark"], [
      ["Copper T", "Seldom falls out over 40; take it out within a year after the last period"],
      ["Injection", "Possible; bones a little thinner"],
      ["Pill", "Number 2 over 40; not when smoking, high pressure, migraine with aura"],
      ["Sterilisation", "Good; more illnesses to think of"],
      ["Natural", "Not reliable now"]]],
    ["s", "With hormones you cannot see it", ["Change to a method without hormones and wait 12 months"]],
    ["s", "Complaints", ["Slow deep breathing, lubricant, calcium, movement; strong hot flushes: <a href=\"#/d/menopause-adult\">menopause</a>"]]],
  flag: ["Page 131 suggests vitamin E 800 units a day against hot flushes. Little proof, and high doses for long can harm. Do not advise it."] },

{ id: "hiv", pg: "42, 82, 104, 131–132", pdf: 134, t: "With HIV or another infection",
  one: ["**Nearly every method is allowed.** Always condoms as well."],
  b: [
    ["tb", "What to watch", ["Method", "Other infection", "HIV"], [
      ["Copper T", "Do not insert with gonorrhoea, chlamydia, pus from the cervix, pelvic infection. Already in: leave it, treat", "Yes; not when severely ill"],
      ["Injection", "Yes", "Yes"],
      ["Pill", "Yes", "Yes; the book: not with ritonavir"],
      ["Sterilisation", "First treat", "Yes; wait when ill"],
      ["Emergency pill", "Yes", "Yes; efavirenz: see there"]]],
    ["s", "Added", ["Dolutegravir, the main HIV medicine today, does not disturb hormones", "Efavirenz weakens implants and the emergency pill, not the injection"]]],
  cmp: [["Hormones with HIV medicines", "Pill not with ritonavir", "WHO 2025 keeps a separate table by medicine; injection without limit with efavirenz", "Look up the medicine; the injection is the simplest", "adds", ["whomec25"]]] },

{ id: "program", pg: "133–146", pdf: 136, t: "Training, records, forms",
  one: ["Card for each client, **reminder file (tickler)** for the next date, report every month."],
  b: [
    ["tb", "What to count", ["Method", "Monthly", "Every 3 months", "Yearly"], [
      ["Condom", "Number given", "", ""],
      ["Pill, injection, Copper T", "New users", "Stopped, and why", "Users, failures"],
      ["Copper T also", "", "", "Threads gone, fallen out"],
      ["Sterilisation", "New", "", "Pregnancies"]]],
    ["s", "District", ["Months without stock, staff trained for the Copper T, visits, rate of use", "Health centre reports monthly, district every 3 months"]],
    ["s", "Training", ["Counselling, asepsis, Copper T, operations, complications, records; needs looked at every 3 years, effect every 5"]],
    ["s", "Forms in the PDF", ["Pill and injection card page 138, Copper T card page 140", "Consent: woman page 142, man page 144", "WHO wheel pages 32 and 146"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/fp.pdf", 3);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "fp", title: "Family planning: Bhutan 2018", pdf: PDF, topics,
subtitle: "Every method: who, when, how, side effects, what to do when it goes wrong",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["contraception-adult", "emergency-contraception", "intrauterine-contraception", "postpartum-contraception", "permanent-contraception", "hormonal-contraception-problems"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For health posts and hospitals. “Added” means it is not in the book. The book is from 2018; WHO renewed its rules in 2025, the differences are marked.</p>
<div class="glance">
<div><h4>Pill</h4><p>Day 1–5: works at once. Later: 7 days condoms.</p></div>
<div><h4>Injection</h4><p>Every 12 weeks; up to 4 weeks late.</p></div>
<div><h4>Copper T</h4><p>10 years. After birth within 48 hours or after 4 weeks.</p></div>
<div><h4>Emergency</h4><p>Levonorgestrel 1.5 mg or Copper T, within 5 days.</p></div>
<div><h4>Missed 3 pills</h4><p>Take one, 7 days condoms.</p></div>
<div><h4>Never the pill</h4><p>Migraine with aura, clot, stroke, 160/100, breast cancer, breastfeeding under 6 weeks.</p></div>
<div><h4>Vasectomy</h4><p>Safe after 3 months and a semen test.</p></div>
<div><h4>Breastfeeding</h4><p>No period, fully, under 6 months.</p></div>
</div>
${chart("Finding the method", [s("Private room: “Do you have a method in mind?”"), a, d("Surely not pregnant?"), b([["No", s("Test, or condoms until the next period")], ["Yes", d("More children wanted?"), b([["Never", s("Vasectomy, tubal ligation, or Copper T")], ["Not for years", s("Copper T, implant, injection")], ["Soon", s("Pill, condom")]])]]), a, d("Illness or medicine?"), b([["Yes", s("Look at the table: 1 and 2 use, 3 refer, 4 never")], ["No", ok("Give the wished method today")]]), a, s("Condoms too when infection is possible; date to come back")])}` + calc("contrachoice", "Which method fits?") },
top("scene"),
top("rights"),
top("methods"),
top("counsel"),
top("assess", chart("Can I be sure that she is not pregnant?", [d("One of the six questions: yes?"), b([["Yes", d("Signs of pregnancy?"), b([["No", ok("Start the method today")], ["Yes", s("Test")]])], ["No", d("Test possible?"), b([["Yes", s("Test; negative but sex in the last 3 weeks: start, test again after 3 weeks")], ["No", s("Condoms until the period comes")]])]])])),
top("mec"),
top("condom"),
top("coc", "", drugs(["coc", "combined pill"])),
top("missed", chart("Hormone tablets missed", [d("How many?"), b([["1 or 2", ok("Take one now, go on")], ["3 or more", s("Take one now, condoms 7 days"), a, d("Which week?"), b([["1 or 2", d("Sex in the last 5 days?"), b([["Yes", e("Emergency pill")], ["No", ok("Go on")]])], ["3", s("No red tablets: new packet next day; sex in the last 5 days: emergency pill")]])]])]), calc("pillcalc", "Check the pill")),
top("dmpa", chart("She comes for the next injection", [d("Weeks since the last one?"), b([["10–16", ok("Inject, next date in 12 weeks")], ["Under 10", s("Too early, new date")], ["Over 16", d("Surely not pregnant?"), b([["Yes", s("Inject, condoms 7 days; sex in the last 5 days: emergency pill")], ["No", e("Test; condoms, come back")]])]])]), drugs(["dmpa", "DMPA"])),
top("dmpaside", chart("Bleeding with the injection", [s("Examine; pregnancy test"), a, d("Cause found?"), b([["Yes", s("Treat it; injection can go on")], ["No", d("Heavy or pale?"), b([["Yes", s("Iron; ibuprofen or one packet of the pill if allowed; else change")], ["No", ok("Explain, it is harmless")]])]])]), drugs(["ibuprofen", "ibuprofen"])),
top("implant"),
top("iud", "", calc("iudcalc", "Copper T: may I insert?")),
top("iudin"),
top("iudprob", chart("The threads are gone", [d("Pregnancy test"), b([["Positive", e("Where? Tube pregnancy? Specialist")], ["Negative", s("Speculum, look into the canal"), a, d("Seen?"), b([["Yes", ok("Show her how to feel them")], ["No", s("Condoms; ultrasound"), a, b([["In the womb", ok("Can stay")], ["Not there", s("X-ray of the belly: outside the womb: laparoscopy; nowhere: fell out, new method")]])]])]])])),
top("natural"),
top("postpartum", "", calc("ppcontracalc", "After birth: what is possible today?")),
top("teen"),
top("ec", chart("Sex without protection", [d("How long ago?"), b([["Up to 5 days", s("Pregnant already? Forced? HIV danger (72 hours)?"), a, d("Copper T wanted and no infection likely?"), b([["Yes", ok("Copper T: best, stays 10 years")], ["No", s("Levonorgestrel 1.5 mg now; day 4–5 or over 70 kg better ulipristal, if there is any")]]), a, s("Method from now on, condoms 7 days")], ["Over 5 days", s("Test 3 weeks after the sex; method now if surely not pregnant")]]), a, e("Period over 1 week late: test")]), calc("eccalc", "Emergency contraception") + base(["levonorgestrel", "levonorgestrel"], ["ulipristal", "ulipristal"])),
top("vas"),
top("tl", "", calc("permcalc", "Sterilisation: ready?")),
top("tlop", "", drugs(["diazepam", "diazepam"], ["pethidine", "pethidine"], ["promethazine", "promethazine"], ["atropine", "atropine"], ["naloxone", "naloxone"])),
top("abortion"),
top("late"),
top("hiv"),
top("program"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The book rests on the WHO rules of 2015 and 2016. In November 2025 WHO published new editions. Most stays the same; the injection became freer, and pain at Copper T insertion is taken seriously.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Which method protects from infection?", "Only the condom, male or female.")}
${qa("Student", "What do the numbers 1 to 4 mean?", "1 no limit, 2 use mostly, 3 mostly not, 4 never.")}
${qa("Student", "The three conditions of the breastfeeding method?", "No period, fully or nearly fully breastfed day and night, baby under 6 months.")}
${qa("Student", "Shortest cycle 26, longest 30 days: which days are dangerous?", "26 − 18 = 8; 30 − 11 = 19. Day 8 to 19.")}
${qa("Student", "Why is the man still fertile after vasectomy?", "Sperms are stored beyond the cut. They need about 3 months to go.")}
${qa("Intern", "She starts the pill on day 9.", "Possible if she is surely not pregnant; condoms for 7 days.")}
${qa("Intern", "Injection 15 weeks ago.", "3 weeks late: inject, no test, no condoms needed.")}
${qa("Intern", "Tuberculosis, takes rifampicin, wants the pill.", "Number 3: the pill fails. Injection or Copper T.")}
${qa("Intern", "Copper T, now pelvic infection. Take it out?", "No. Treat, look again after 48–72 hours. Out only if she does not improve or wishes it.")}
${qa("Intern", "She vomited 1 hour after levonorgestrel.", "Give the dose again.")}
${qa("Intern", "14 months of injections, no period for 8 months, afraid.", "Exclude pregnancy, then: normal, blood does not collect, less anaemia.")}
${qa("Doctor", "Breast cancer two years ago, no more children for now.", "Copper T. Hormones are number 3, during the illness 4.")}
${qa("Doctor", "Sterilised 3 years ago, period 2 weeks late, pain on the left.", "Pregnancy in the tube until excluded: test, ultrasound, line, blood group. When she collapses: operate.")}
${qa("Doctor", "Can the pill hide a danger in a woman of 41 who smokes 10 a day?", "Yes: number 3 for smoking alone, with heart risk. Copper T, injection or implant, and help to stop smoking.")}
${qa("Case", "Woman of 28, second child 2 days ago, breastfeeds, lives a day’s walk away.", O(["Now is the time: 48 hours not over: Copper T, if no infection", "Or implant where available", "No pill until 6 months; injection from 6 weeks", "Breastfeeding method: explain the three conditions", "Condoms to take home, date with the vaccine of the baby"]))}
${qa("Case", "Girl of 17, condom broke last night.", O(["No blame, private", "Levonorgestrel 1.5 mg now, or Copper T", "Was it her will? How old is the partner? HIV danger: 72 hours", "Start a method today, 7 days condoms", "Test when the period is a week late"]))}
${qa("Case", "Woman of 36, pressure 165/105, wants the pill she always had.", O(["Measure again; stop the pill: number 4", "Copper T is best; injection 3", "Give condoms today, so that she does not go without", "Treat the pressure"]))}
${qa("Case", "During Copper T insertion she feels a sharp pain, the sound slides to 12 cm.", O(["Womb pierced: stop, everything out", "Pulse, pressure every 15 minutes, 1 hour", "Stable: antibiotics by hospital rule, watch, home with warning signs", "Pressure falls or belly hard: line, fluids, surgeon", "Other method now; try again after about 6 weeks"]))}
${qa("Case", "Man of 40, vasectomy yesterday, scrotum as big as an orange, painful.", O(["Bleeding", "Small and steady: lie, support, cold, paracetamol", "Large or growing: open, take out the clot, tie the vessel, antibiotic", "No aspirin", "Fever later: abscess"]))}` },
refs("fp", ["whomec25", "whospr25", "whoself", "usmec24", "fdadmpa", "whoster"])
]});
})();
