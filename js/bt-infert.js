/* Bhutan guidelines: Infertility Prevention and Management Guideline, 2025. Our own summary; pages are printed page numbers (PDF page = printed + 9) */
(function () {
const topics = [
{ id: "what", pg: "iii, 1, 7", pdf: 10, t: "What infertility is",
  one: ["No pregnancy after **12 months** of regular sex without contraception; **6 months** when the woman is over 35."],
  b: [
    ["tb", "Words", ["Word", "Meaning"], [
      ["Primary", "The woman was never pregnant"],
      ["Secondary", "Pregnant before, now not"],
      ["Unexplained", "Woman 40 or younger, normal ovulation, tubes, womb and semen, sex often enough: about 15 in 100 couples"]]],
    ["tb", "Whose cause?", ["Partner", "Share"], [["Woman", "40%"], ["Man", "35%"], ["Both", "10–20%"], ["Not found", "The rest"]]],
    ["s", "How common", ["About **1 in 6** adults in the world at some time (17.5%); South Asia 10–30%", "Bhutan: no national number"]],
    ["s", "More than a medical problem", ["Blame, quarrels, violence, divorce, sadness and fear, mostly borne by the woman. Ask about it"]]] },

{ id: "female", pg: "1–3", pdf: 10, t: "Causes in the woman",
  one: ["**No ovulation (40%)** and **damaged tubes (25–35%)** are the two big ones."],
  b: [
    ["tb", "No ovulation: four groups (WHO)", ["Group", "Hormones", "Examples"], [
      ["**1. The brain does not drive**", "FSH low or low-normal, oestrogen low", "Strict diet, weight loss, hard sport, stress, tumour"],
      ["**2. Out of step**", "About normal", "**Polycystic ovary syndrome (PCOS)**; some ovulate now and then"],
      ["**3. The ovary fails**", "**FSH high**, oestrogen low", "Early menopause, ovary that does not answer"],
      ["**4. Prolactin high**", "FSH mostly normal", "Few or no periods; cycles can also be regular, without egg"]]],
    ["tb", "Other places", ["Where", "Share", "Causes"], [
      ["Tubes", "25–35%", "Gonorrhoea, chlamydia, mycoplasma, **tuberculosis**, unsafe abortion, sepsis after birth, surgery, appendicitis, endometriosis, born without or narrow"],
      ["Womb", "5–10%", "Septum, two-horned womb, fibroid in the cavity, scars inside (Asherman)"],
      ["Cervix", "3%", "Narrow after operation or injury, poor mucus"],
      ["Endometriosis", "10–15% of all women", "30–50% of those with it are infertile"],
      ["Rare", "", "Immune, chromosomes, weak second half of the cycle"]]]],
  rel: [["pcos-adult", "PCOS"], ["pid-adult", "Pelvic infection"], ["endometriosis-dysmenorrhoea", "Endometriosis"], ["hyperprolactinaemia", "High prolactin"]] },

{ id: "male", pg: "3–7", pdf: 12, t: "Causes in the man",
  one: ["Three questions: are sperms **made**? Can they **get out**? Do they **reach the vagina**?"],
  b: [
    ["tb", "Three groups", ["Problem", "Causes"], [
      ["**Not made**", "Testis not descended, mumps or other inflammation, operation, injury, radiation, **varicocele**, tumour, tuberculosis, syphilis, low hormones, overactive thyroid, diabetes"],
      ["**Blocked**", "Gonorrhoea, tuberculosis, accident, operation, born without vas"],
      ["**Not delivered**", "Weak erection, opening on the underside of the penis, tight foreskin, semen running back into the bladder"]]],
    ["s", "Medicines that disturb ejaculation", ["Tricyclic antidepressants, MAO inhibitors, phenothiazines, beta-blockers, thiazides, ganglion blockers"]],
    ["s", "Surroundings", ["Pesticides, solvents, phthalates; lead, mercury, cadmium; X-rays", "Heat: hot tubs, sauna, tight clothes"]],
    ["s", "Way of life", ["**Anabolic steroids**, opioids and other drugs, alcohol, tobacco, very fat or very thin, stress", "Lack of zinc, folate and antioxidant vitamins may play a part"]],
    ["red", "Added", ["**Testosterone** injections or gel stop sperm production. Never give them to a man who wants a child"]]],
  rel: [["male-infertility", "Male infertility"], ["hydrocele-varicocele", "Hydrocele and varicocele"], ["male-hypogonadism", "Low testosterone"]] },

{ id: "advice", pg: "8–9", pdf: 17, t: "What to tell every couple",
  one: ["**See them together.** Of 100 couples over 80 are pregnant after one year, over 90 after two."],
  b: [
    ["s", "How to work", ["Quiet room, time, no blame: it is the problem of two", "Explain how pregnancy comes about; agree on each test", "Offer counselling before, during and after, whatever the result"]],
    ["tb", "Advice", ["Topic", "Say"], [
      ["Sex", "**Every 2 to 3 days**, through the whole cycle"],
      ["**Folic acid**", "Start 2–3 months before, until 12 weeks. 400 microgram a day; 5 mg when at high risk (dose added)"],
      ["Tobacco", "Stop, both; smoke of others harms too"],
      ["Alcohol", "Booklet: at most 1–2 units once or twice a week"],
      ["Weight, woman", "BMI 30 or more without ovulation: lose. Under 19 with irregular or no periods: gain"],
      ["Weight, man", "BMI 30 or more lowers fertility"],
      ["Heat", "Keep the testes cool"]]],
    ["s", "Added", ["Check rubella vaccine, blood pressure, sugar, long-term medicines (valproate, methotrexate, isotretinoin) before pregnancy"]]],
  flag: ["Alcohol: most present advice for women who try to become pregnant is **none at all**."] },

{ id: "when", pg: "9–10", pdf: 18, t: "When to start the tests",
  one: ["The age of the woman and known risks decide: **12 months, 6 months or today**."],
  b: [
    ["tb", "Table 2", ["Start", "Who"], [
      ["After 12 months", "Woman under 35, no risk"],
      ["After 6 months", "Woman 35–40"],
      ["**At once**", "Woman **over 40**; few or no periods; chemotherapy, radiation, advanced endometriosis; known or suspected womb or tube disease"],
      ["**At once (man)**", "Operation of groin or testis, mumps as an adult, erection problem, chemotherapy or radiation, no child with another partner"]]],
    ["s", "Who", ["Every health worker: find the couple, first talk, refer", "General doctor: history, examination, basic tests", "Gynaecologist: the rest"]]] },

{ id: "history", pg: "11–12", pdf: 20, t: "History and examination",
  one: ["Ask both, each also alone. **Sex itself** is part of the history: sometimes this solves it."],
  b: [
    ["tb", "History", ["Woman", "Man"], [
      ["How long trying, earlier marriages, contraception", "Late puberty"],
      ["First period, regular?, amount, pain", "Mumps, injury, hernia or varicocele operation"],
      ["Pregnancies, births, abortions (month), living children, last one", "Gonorrhoea, burning urine"],
      ["Infection after birth or abortion, pelvic operation, pain", "Radiation, heat, chemicals"],
      ["Diabetes, thyroid, tuberculosis, syphilis, HIV", "The same"],
      ["Alcohol, tobacco, medicines", "The same; also anabolic steroids (added)"]]],
    ["s", "Sex, gently", ["How often, erection, ejaculation, pain, spasm of the vagina"]],
    ["tb", "Examination", ["Woman", "Man"], [
      ["BMI, thyroid", "BMI, thyroid, breast growth"],
      ["Acne, hair, deep voice", "Body hair, fat like in Cushing"],
      ["Breast stage; milk (added)", "Pressure lying and standing"],
      ["Pelvis: shape, infection, endometriosis", "Penis; testis: size, firmness, both down?"],
      ["", "**Varicocele: lying, standing, pressing**; both vasa felt (added)"]]]],
  flag: ["Page 12: “men with supine hypotension suffer from impotence”. Meant is a **fall of pressure on standing**, a sign of nerve damage, for example in diabetes."] },

{ id: "semen", pg: "13, 29–30", pdf: 22, t: "Semen analysis",
  one: ["**The first test, before any test of the woman.** One bad result is no diagnosis: repeat."],
  b: [
    ["do", "How to collect", ["2–5 days without ejaculation", "Masturbation into a clean, dry cup, best in the laboratory", "From home: within half an hour, at body warmth", "No alcohol for cleaning in this laboratory", "Fill in the national form (page 29)"]],
    ["tb", "Lower limits", ["What", "Booklet (page 30)", "WHO 2021"], [
      ["Volume", "1.4 mL", "1.4 mL"],
      ["Concentration", "15 million/mL", "**16 million/mL**"],
      ["Total number", "35–40 million", "**39 million**"],
      ["Moving, all", "42%", "42%"],
      ["Moving forward", "30%", "30%"],
      ["Alive", "54%", "54%"],
      ["Normal shape", "4%", "4%"],
      ["White cells", "Under 1 million/mL", "Under 1 million/mL"]]],
    ["tb", "Words", ["Word", "Meaning"], [
      ["Aspermia", "No semen comes"],
      ["**Azoospermia**", "Semen without sperm, also after spinning"],
      ["Oligozoospermia", "Too few"],
      ["Asthenozoospermia", "Too slow"],
      ["Teratozoospermia", "Too few of normal shape"],
      ["Necrozoospermia", "All dead"]]],
    ["s", "Abnormal", ["Repeat after **1 month**; after a treatment after **3 months** (sperms need 74 days, and 10–14 days for the way)"]],
    ["s", "What the limits mean (added)", ["95 of 100 men who became fathers lie above them. Below does not mean “cannot”, above does not mean “can”"]]],
  flag: ["Page 30: teratospermia is “abnormal morphology more than 4%”. It must read **normal forms less than 4%**; up to 96% abnormal forms is normal.",
    "Three limits for “too few”: under 15 million (page 30), 5–20 million (page 21), under 10 million (page 18). Use 16 million as the lower limit of normal."],
  cmp: [["Time without ejaculation", "2–5 days", "WHO 2021: 2–7 days", "Both fit", "same", ["whosemen"]],
    ["Limits", "15 million/mL, 35–40 million in all", "WHO 2021: 16 and 39 million", "Take the WHO numbers", "diff", ["whosemen"]]] },

{ id: "tests", pg: "13–15, 17", pdf: 22, t: "Tests of the woman, tests of the man",
  one: ["Woman: **does she ovulate, are the tubes open, is the womb normal?** Man: testis size, FSH, testosterone."],
  b: [
    ["s", "Both", ["HIV, hepatitis B and C, syphilis, with counselling"]],
    ["tb", "Woman", ["Question", "Test", "When"], [
      ["Ovulation?", "Progesterone, over **3 ng/mL** = yes; or ultrasound", "Day 21 of a 28-day cycle"],
      ["Irregular or no periods", "Thyroid; prolactin early morning; FSH and LH", "FSH, LH on **day 2**"],
      ["Tubes", "**HSG** (X-ray with contrast); also ultrasound with fluid", "**Day 7–9**"],
      ["HSG abnormal or unclear", "Laparoscopy with dye", "After the period"],
      ["Womb", "Ultrasound; hysteroscopy", ""],
      ["Pelvic tuberculosis?", "Piece of the lining of the womb", "Before insemination or IVF"],
      ["No first period ever, early ovary failure", "Chromosomes", ""]]],
    ["tb", "Egg reserve", ["Test", "Low"], [
      ["Age", "The best single guide"],
      ["Follicles on ultrasound", "4 or fewer"],
      ["FSH, day 2", "Over 8.9 IU/L"],
      ["AMH, over 35 years", "5.4 pmol/L or less"]]],
    ["tb", "Man (Table 3)", ["", "LH", "FSH", "Testosterone"], [
      ["Testis makes few", "High or normal", "**High**", "Low or normal"],
      ["**Blocked**", "Normal", "**Normal**", "Normal"],
      ["Brain does not drive", "Low", "**Low**", "Low"]]],
    ["s", "Man, further", ["Ultrasound of the scrotum when something is felt; prolactin", "Urine after ejaculation: sperms = runs back into the bladder", "Chromosomes: no or very few sperms", "Biopsy: no sperms but normal testes"]],
    ["s", "Added", ["Cycle not 28 days: progesterone **7 days before the next period**", "Pregnancy test before HSG; treat pelvic infection first; if tubes were dilated, doxycycline"]]],
  flag: ["Table 4 lists the test after sex (post-coital test) and in the same box says it is **not recommended**. Do not do it.",
    "Low egg reserve foretells how the ovary answers to IVF injections. It does **not** show that a woman cannot become pregnant by herself."],
  cmp: [["Testis biopsy", "Also for slow or misshapen sperm", "American guideline 2024: no routine biopsy to find the cause", "Leave it to the centre that can also freeze sperm", "diff", ["auamale"]]] },

{ id: "ovulation", pg: "16, 32, 34", pdf: 25, t: "Making ovulation happen",
  one: ["Only after **semen is known**, thyroid and prolactin are corrected and the pregnancy test is negative (last point added)."],
  b: [
    ["dose", "Medicines", [
      ["Clomiphene", [["Dose", "50 mg a day, up to 150 mg by response"], ["When", "5 days, from day 2 or 3"], ["How long", "At most 6 cycles; after **3** without pregnancy, or lining under 7 mm: letrozole"]]],
      ["Letrozole", [["Dose", "2.5–5 mg a day"], ["When", "5 days, the same days"]], "Added: up to 7.5 mg; never in pregnancy"],
      ["Metformin (PCOS)", [["Dose", "500 mg twice a day, with clomiphene"]]],
      ["hCG injection", [["Dose", "5,000–10,000 IU, muscle or under the skin"], ["When", "Follicle 18–20 mm"]]],
      ["FSH injection", [["When", "No answer to tablets; specialist, with ultrasound"]]]]],
    ["s", "Weight", ["Overweight: losing 5–10% can bring ovulation back"]],
    ["s", "Watch (form, page 32)", ["Ultrasound on days 2, 8, 12, 14: size of follicles, thickness of the lining"]],
    ["tb", "Side effects", ["Medicine", "What"], [
      ["Clomiphene (5–6%)", "Sickness, dizziness, rash, hair loss. **Trouble with sight: stop at once, not again**"],
      ["Letrozole", "Hot flushes, sweating, sickness, joint and muscle pain, cholesterol"],
      ["FSH", "Acne, headache, belly pain, overstimulation"],
      ["hCG", "Headache, breast pain, overstimulation, allergy"]]],
    ["red", "Overstimulation of the ovaries (signs added)", ["Swollen belly, vomiting, little urine, breathless, leg swelling or pain, some days after hCG: **hospital today**", "Three or more large follicles: no hCG, no sex or condom in this cycle, because of twins and more"]]],
  cmp: [["First tablet in PCOS", "**Clomiphene**, letrozole later", "WHO 2025: **letrozole** rather than clomiphene or metformin (conditional). Where letrozole is not allowed: clomiphene with metformin", "Letrozole first, where available; tell her it is made for breast cancer and used here outside its licence", "diff", ["whoinfert", "pcos23"]],
    ["Tablets fail in PCOS", "FSH injections", "WHO 2025: the same, before drilling the ovary; then IVF", "Same", "same", ["whoinfert"]]] },

{ id: "treat", pg: "16–17", pdf: 25, t: "Treating other causes in the woman",
  one: ["Treat the cause. **A tube filled with fluid comes out before IVF.**"],
  b: [
    ["tb", "By cause", ["Cause", "Treatment"], [
      ["**Tubes**", "Antibiotics for infection; operation for adhesions; IVF. Hydrosalpinx: remove first"],
      ["Womb", "Operation of a septum, fibroid in the cavity, scars"],
      ["Cervix", "Treat infection, insemination"],
      ["Underactive thyroid", "Thyroxine"],
      ["**High prolactin**", "Bromocriptine **2.5 mg** at bedtime, or **cabergoline** (read the warning); scan of the pituitary, visual fields; rarely surgery"],
      ["Endometriosis", "Operation, ovulation treatment, IVF"],
      ["Pelvic tuberculosis (added)", "Full <a href=\"#/bt/tb\">tuberculosis treatment</a> first"]]]],
  flag: ["**Danger. Cabergoline is printed as 2.5 mg twice weekly (page 16). The usual start is 0.25 mg twice weekly, ten times less**; it is raised slowly by the prolactin level, mostly up to 0.5–1 mg twice weekly. Do not copy the printed dose."],
  cmp: [["Septum of the womb", "Operate", "WHO 2025 has its own advice on the septum (not read here); trials found little proof that cutting it helps", "Decide with a specialist, not as a routine", "adds", ["whoinfert"]]] },

{ id: "men", pg: "18–19", pdf: 27, t: "Treating the man",
  one: ["Every treatment needs **3 months** to show. The sperm count decides the way."],
  b: [
    ["s", "All", ["Normal weight, no hot baths, no tight underwear, no tobacco, little alcohol, **no anabolic steroids**"]],
    ["tb", "By count", ["Count", "What to do"], [
      ["5–10 million/mL", "Insemination, 6 cycles; then IVF"],
      ["**Under 5**", "Testis size, FSH, testosterone. FSH low, testis normal: clomiphene 50 mg once a day (“once”), 3 months. FSH high, testis small: chromosomes. IVF with injection of one sperm (ICSI)"],
      ["**None, blocked**", "Testis normal (12.5–19 mL), FSH under 7.6, semen under 0.5–1 mL: operation or taking sperm out"],
      ["**None, not made**", "Testis small, FSH and LH high: chromosomes and Y test; sperm from the testis under the microscope, ICSI"]]],
    ["s", "Not available in Bhutan (2025)", ["IVF, ICSI, chromosome and Y tests, microscope operation on the testis"]],
    ["s", "Added", ["Varicocele that can be felt, bad semen, partner with good egg reserve: operation can help", "FSH, LH and testosterone all low: hCG and FSH injections work well; check prolactin and pituitary", "No sperm, vasa not felt: test for cystic fibrosis genes", "Hard lump in the testis: cancer until shown otherwise"]]],
  flag: ["Small volume with a blockage is only true when the ejaculatory ducts or the vasa are missing or closed. A blockage in the epididymis gives **normal** volume."],
  cmp: [["Varicocele", "Named as a cause, no treatment", "European guideline 2025: repair when felt, semen abnormal, no other cause, partner with good reserve. WHO 2025 has four recommendations", "Examine standing; refer", "adds", ["eaumale", "whoinfert"]]] },

{ id: "unexplained", pg: "19–20", pdf: 28, t: "Unexplained infertility",
  one: ["All normal is good news: **many still become pregnant by themselves.** First wait, then insemination with tablets."],
  b: [
    ["do", "Steps", ["Reassure, healthy food, movement, support for the mind", "Woman under 35: 1 year of trying in all", "**Insemination with clomiphene or letrozole**, up to 6 cycles", "Injections only in low dose, with ultrasound: danger of twins and overstimulation", "IVF not before insemination"]]],
  cmp: [["Order", "Wait, insemination with tablets **or injections**, then IVF", "WHO 2025: wait, then insemination with clomiphene or letrozole **rather than injections**", "Tablets; injections make more twins", "diff", ["whoinfert"]],
    ["IVF first?", "Probably not", "ESHRE 2023: the same", "Same", "same", ["eshreui"]]] },

{ id: "iui", pg: "21–22, 31, 33", pdf: 30, t: "Insemination (IUI)",
  one: ["Washed sperm of the **legal partner** into the womb, **36 hours after hCG**."],
  b: [
    ["s", "For whom", ["Semen a little bad: 5–20 million/mL, moving under 29%", "6 cycles of ovulation treatment without success", "Narrow cervix or poor mucus; ejaculation problem; unexplained", "At least one open tube (added)"]],
    ["do", "How", ["Semen analysis; forms filled in by the gynaecologist", "Wash: swim-up or density gradient", "Own room; bladder empty; on her back, legs up", "Speculum, clean the cervix with saline", "Thin tube with 0.5 mL sperm through the cervix, slowly; usually no clamp", "Lie 10–20 minutes", "Pregnancy test 1 week after the missed period"]],
    ["tb", "The two forms: plan of one cycle (specialist only)", ["", "Ovulation form", "IUI form"], [["Tablets, once a day for 5 days", "Clomiphene 100 mg or letrozole 2.5 mg", "Letrozole or clomiphene, day 2–6; dose left open"], ["HMG injection, day 7–9, if ticked", "75 IU once a day", "75 or 150 IU once a day"], ["Ultrasound of the follicles", "Day 2, 8, 12, 14", "Day 2, 8, 12, 14"]]],
    ["s", "How often", ["3 cycles, then speak about IVF"]]],
  flag: ["**Page 22: hydroxyprogesterone 250 mg into the muscle every week up to 10 weeks. Do not follow without a specialist.** The European agency had it taken off the market in 2024: not shown to work, and a possible higher risk of cancer in people exposed in the womb. This does not concern natural progesterone.",
    "The ovulation form prints the HMG dose as “75 IU/50”. What 50 means is not explained; ampoules hold 75 or 150 IU.",
    "Number of cycles: 3 on page 22, 6 on pages 18 and 20."],
  cmp: [["After insemination", "Hydroxyprogesterone weekly", "EMA 2024: suspended in Europe", "If support is wanted: natural progesterone in the vagina", "diff", ["ema17"]],
    ["Cycles", "3 or 6", "WHO 2025: best number not known, newer studies 3–6", "Fewer when she is over 38", "same", ["whoinfert"]]] },

{ id: "ivf", pg: "22–23", pdf: 31, t: "IVF and ICSI",
  one: ["**Not yet in Bhutan** when the guideline was printed. Know who needs it, so nobody loses years."],
  b: [
    ["s", "For whom", ["Tubes blocked or tied", "Endometriosis or insemination without success", "1–5 million sperms after washing; fewer: ICSI", "No eggs but a normal womb: donated eggs"]],
    ["do", "Steps", ["FSH or HMG injections, hCG", "Follicles 17–18 mm: eggs out through the vagina, ultrasound, short anaesthesia", "Eggs and sperm together overnight; ICSI: one sperm into one egg", "Embryo grows to blastocyst; the rest is frozen", "Into the womb; progesterone 8–10 weeks", "hCG after 12 days, ultrasound at 6–7 weeks"]],
    ["tb", "What to expect (booklet)", ["Result", ""], [["Pregnant per try", "30–35%"], ["Baby at home", "15%"], ["More than one child", "29–37%; triplets 2%"]]]],
  flag: ["“Usually 2 embryos.” Most centres now place **one**, because twins are the greatest danger of IVF. Success falls steeply after 40; one number for all ages misleads."] },

{ id: "recanal", pg: "23–24", pdf: 32, t: "Opening tubes or vas after sterilisation",
  one: ["For parents who **lost a child** or **married again**. Where IVF exists, the guideline prefers IVF."],
  b: [
    ["tb", "Not when", ["Man", "Woman"], [
      ["Pregnancy would endanger his wife", "Pregnancy would endanger her"],
      ["Partner cannot have children for good", "The same"],
      ["Both testes shrunken", "**Over 40**"],
      ["", "Less than 4 cm of tube left, fimbria removed, tubes damaged by infection"]]],
    ["s", "Added", ["Semen analysis of the partner first", "Danger afterwards: **pregnancy in the tube**. Late period or pain: ultrasound at once"]]],
  rel: [["permanent-contraception", "Sterilisation"]] },

{ id: "level", pg: "25–26", pdf: 34, t: "Which hospital does what",
  one: ["History, examination, advice and **treating infections: everywhere**. Insemination: JDWNRH, Mongar, Gelephu."],
  b: [
    ["tb", "Chapter 5", ["Service", "Where", "Who"], [
      ["History, examination, advice", "All hospitals and primary health centres", "Clinician; then refer"],
      ["Prevention, treating infections", "All levels", "Clinician"],
      ["Semen analysis", "Hospital with laboratory", "Laboratory"],
      ["Blood group, syphilis, tuberculosis, ultrasound", "Hospital", "Clinician"],
      ["Womb lining, operations, ovulation medicines", "Hospital with gynaecologist", "Gynaecologist"],
      ["Laparoscopy with dye", "Hospital with laparoscopy", "Gynaecologist"],
      ["**HSG**", "JDWNRH, Gelephu, Mongar", "Radiologist"],
      ["**Hormones**", "JDWNRH, both regional hospitals", "Laboratory"],
      ["**Insemination**", "JDWNRH, both regional hospitals", "Gynaecologist, trained laboratory"]]]] },

{ id: "prevent", pg: "27–28", pdf: 36, t: "Prevention",
  one: ["**Untreated sexual infection is the main preventable cause**, in both. Treat early, and the partner on the same day."],
  b: [
    ["tb", "What to do", ["Danger", "Prevention"], [
      ["Sexual infection", "Early treatment, **all partners at the same time**, condoms (added)"],
      ["Infection after birth", "Clean birth, take out the rest of the placenta, treat long-broken waters; ask about fever, pain, bad smell, bleeding"],
      ["Infection after miscarriage", "Quick emptying and antibiotics"],
      ["Tobacco, weight, heat, steroids", "Advice to young men and women"],
      ["Testis not down, mumps (added)", "Operation by 1 year of age; MMR vaccine"]]],
    ["s", "What untreated infection leads to", ["Pelvic infection, pregnancy in the tube, infertility, infected baby, abortion and stillbirth (syphilis)"]]],
  rel: [["sti-adult", "Sexual infections"]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/infert.pdf", 9);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const base = (...l) => `<p>In the medicine base: ${l.map(x => `<a href="#/fdb/${x[0]}">${x[1]}</a>`).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "infert", title: "Infertility: Bhutan 2025", pdf: PDF, topics,
subtitle: "Causes, tests, ovulation treatment, insemination, the man, prevention",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["infertility-adult", "male-infertility", "pcos-adult", "hyperprolactinaemia", "pid-adult", "sti-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">For every health worker who meets a couple without a child. “Added” means it is not in the guideline. Two printed doses are unsafe: <b>cabergoline</b> and <b>hydroxyprogesterone</b> (see there).</p>
<div class="glance">
<div><h4>When</h4><p>12 months; 6 when over 35; over 40 at once.</p></div>
<div><h4>First test</h4><p>Semen, before any test of the woman.</p></div>
<div><h4>Ovulation?</h4><p>Progesterone day 21, over 3 ng/mL.</p></div>
<div><h4>Tubes?</h4><p>HSG day 7–9.</p></div>
<div><h4>Advice</h4><p>Sex every 2–3 days, folic acid, no tobacco.</p></div>
<div><h4>No ovulation</h4><p>Letrozole or clomiphene, 5 days from day 2–3.</p></div>
<div><h4>Insemination</h4><p>JDWNRH, Mongar, Gelephu.</p></div>
<div><h4>Prevent</h4><p>Treat infections and the partner.</p></div>
</div>
${chart("The whole way", [s("Couple without pregnancy: see both together"), a, d("12 months, or 6 if she is over 35, or a known risk?"), b([["No", ok("Advice, folic acid, sex every 2–3 days, come back")], ["Yes", s("History, examination, infections; semen analysis first")]]), a, d("Semen normal?"), b([["No", s("Repeat after 1 month; then the man’s way")], ["Yes", s("Progesterone, thyroid, prolactin, FSH; ultrasound; HSG")]]), a, d("What is found?"), b([["No ovulation", s("Treat thyroid and prolactin, weight, letrozole or clomiphene")], ["Tubes blocked", s("Laparoscopy; operation or IVF abroad")], ["Womb", s("Hysteroscopy, operation")], ["Nothing", s("Wait, then insemination with tablets")]])])}` + calc("infertplan", "Plan the first tests") },
top("what"),
top("female"),
top("male"),
top("advice"),
top("when"),
top("history"),
top("semen", chart("Reading the result", [d("Any sperm?"), b([["None", e("Repeat with spinning; testis size, FSH, LH, testosterone")], ["Some", d("Concentration 16 million/mL or more, 30% moving forward, 4% normal shape?"), b([["Yes", ok("Normal: go on with the woman")], ["No", s("Way of life, medicines, varicocele; repeat after 1 month")]])]])]), calc("semencalc", "Read a semen result")),
top("tests"),
top("ovulation", chart("No ovulation", [s("Pregnancy test, semen known, thyroid and prolactin"), a, d("FSH on day 2"), b([["Low", s("Eat enough, less sport and stress; scan if headache or poor sight; injections by a specialist")], ["Normal, PCOS", s("Lose 5–10% if overweight"), a, s("Letrozole 2.5 mg (or clomiphene 50 mg), 5 days from day 2–3"), a, d("Ovulates?"), b([["Yes", ok("Go on, up to 6 cycles; not pregnant: HSG, insemination")], ["No", s("Raise the dose next cycle; then FSH by a specialist")]])], ["High", e("Ovary fails: hormone replacement for bones and heart; donated egg or adoption")]])]), drugs(["letrozole", "letrozole"], ["clomiphene", "clomiphene"], ["metformin", "metformin"], ["folic_acid", "folic acid"]) + calc("pcoscheck", "Is it PCOS?")),
top("treat", "", drugs(["doxycycline", "doxycycline"]) + base(["cabergoline", "cabergoline"], ["bromocriptine", "bromocriptine"])),
top("men", chart("No sperm in two samples", [s("Size of the testes, FSH, LH, testosterone"), a, b([["Normal size, FSH normal", s("Blocked: feel the vasa; operation or taking sperm out")], ["Small, FSH high", s("Not made: chromosomes, Y test; ICSI abroad, donor or adoption by law")], ["Small, all low", ok("Brain does not drive: injections can bring sperm back; scan the pituitary")]])])),
top("unexplained"),
top("iui"),
top("ivf"),
top("recanal"),
top("level"),
top("prevent"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>In November 2025, after this booklet, WHO brought out its first world guideline on infertility. The order of tests agrees. Different: letrozole comes first in PCOS, and tablets are preferred to injections for insemination.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Primary and secondary infertility?", "Primary: never pregnant. Secondary: was pregnant before.")}
${qa("Student", "Why is semen tested first?", "The man has a part in about half of all couples; the test is cheap and harmless, and it can spare the woman X-rays and operations.")}
${qa("Student", "Why wait 3 months after a treatment of the man?", "A sperm needs 74 days to grow and 10–14 days to travel.")}
${qa("Student", "Name the four groups without ovulation.", "Brain does not drive (FSH low); out of step (PCOS); ovary fails (FSH high); prolactin high.")}
${qa("Student", "FSH high, testes small: blocked or not made?", "Not made. In a blockage FSH and size are normal.")}
${qa("Intern", "Her cycle is 35 days. When do I take progesterone?", "Day 28: always 7 days before the next period. On day 21 it would be falsely low.")}
${qa("Intern", "When is HSG done, and what must I exclude?", "Day 7–9. Pregnancy, bleeding, active pelvic infection, contrast allergy.")}
${qa("Intern", "The lab writes 90% abnormal forms. Bad?", "No. 10% normal is well over the limit of 4%.")}
${qa("Intern", "A bodybuilder has no sperm; LH and FSH are very low.", "Think of testosterone or anabolic steroids. Stop; it mostly comes back in 6–12 months, sometimes later.")}
${qa("Doctor", "Which cabergoline dose do I write?", "0.25 mg twice a week, then by prolactin. Not 2.5 mg as printed. Exclude pregnancy, thyroid disease and medicines such as risperidone or metoclopramide first.")}
${qa("Doctor", "On clomiphene she sees flashes.", "Stop at once, eye examination, do not give it again. Letrozole is the other choice.")}
${qa("Doctor", "Why remove a hydrosalpinx before IVF?", "The fluid runs into the womb and hinders the embryo.")}
${qa("Doctor", "Five days after hCG: tight belly, vomiting, little urine.", "Overstimulation. Hospital: weight, blood count, kidneys, ultrasound, fluids with care, heparin to prevent clots. No diuretic at first, do not press on the ovaries.")}
${qa("Case", "She 24, he 27, trying for 7 months, periods regular, healthy.", O(["Too early for tests", "Sex every 2–3 days, folic acid, tobacco, weight", "Over 80 of 100 succeed within a year", "Come back at 12 months, earlier if periods change"]))}
${qa("Case", "She 38, 7 months, one operation for a burst appendix.", O(["Start today: over 35 and possible tube damage", "Semen, progesterone, thyroid, infections", "HSG early; if abnormal laparoscopy", "Tell her openly that time counts"]))}
${qa("Case", "She 27, BMI 31, 4 periods a year, hair on the chin. His semen is normal.", O(["PCOS likely; exclude pregnancy, thyroid, prolactin", "Sugar test", "Lose 5–10%, folic acid", "Letrozole 2.5 mg, 5 days from day 2–3 (after a period or one brought on by tablets), ultrasound", "Not pregnant after 3–6 cycles with ovulation: HSG, insemination"]))}
${qa("Case", "He 32, no sperm twice, mumps with swollen testes at 19, testes 6 mL, FSH 24.", O(["Not made, after mumps", "Chromosomes and Y test, testosterone", "No tablets help. ICSI with sperm from the testis abroad, or adoption", "Speak with both, more than once; look for sadness"]))}
${qa("Case", "She 30, secondary infertility, fever for 10 days after her last birth. HSG: both tubes blocked.", O(["Tube damage after infection; ask also about tuberculosis", "Semen of the husband", "Laparoscopy to confirm: spasm can look like a block", "IVF is the best way; operation only in mild damage", "Prevention for others: treat fever after birth on the first day"]))}` },
refs("infert", ["whoinfert", "pcos23", "whosemen", "auamale", "eaumale", "eshreui", "ema17"])
]});
})();
