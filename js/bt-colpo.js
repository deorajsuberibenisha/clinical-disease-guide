/* Bhutan guidelines: Practical guideline on colposcopy and treatment of cervical pre-cancer, first edition October 2024. Our own summary; pages are printed page numbers (PDF page = printed + 11) */
(function () {
const topics = [
{ id: "why", pg: "1–2, 9–10", pdf: 12, t: "From HPV to cancer, and Bhutan’s numbers",
  one: ["HPV that **stays** for years causes the cancer. Between lie 10 years and more in which it can be **seen and cured in one visit**."],
  b: [
    ["tb", "Bhutan", ["What", "Number"], [["New cases, 2019–2022", "19.5 per 100,000 women a year, the most common cancer of women"], ["Deaths", "7.8 per 100,000"], ["Tested in the flagship project", "91% of the women"], ["Treated when positive", "92%"], ["**Colposcopy finds CIN 2 and worse**", "only **67 of 100**; right in 74 of 100 healthy"], ["LEEP: edge still ill", "**36 of 100**"]]],
    ["s", "What the numbers teach", ["Take **2 to 4 biopsies**, also from a harmless looking white area", "Learn LEEP well, follow up every woman"]],
    ["s", "Step by step", ["HPV enters the deepest cells of the changing zone", "80 of 100 young women are free of it after 12–18 months", "It stays: its genes E6 and E7 take away the brake of the cell", "**LSIL** = CIN 1: only the lower third. **HSIL** = CIN 2, 3. Then through the basement membrane = cancer"]],
    ["s", "Who is in danger?", ["HPV **16: 55–60%** of the cancers, HPV 18: 10–15%", "Tobacco, HIV, weak immunity"]],
    ["s", "Goal 90-70-90 (2030)", ["90% of girls vaccinated by 15, 70% of women tested by 35 and again by 45, 90% of the ill treated"]]],
  flag: ["Picture 6 says that CIN 2 and 3 have ill cells “in the upper 2/3”. They begin at the **bottom** and reach up into the upper two thirds."],
  rel: [["cervical-cancer-adult", "Cancer of the cervix"]] },

{ id: "anatomy", pg: "2–8", pdf: 13, t: "Know the cervix: skin, border, transformation zone",
  one: ["Nearly all pre-cancer starts in the **transformation zone**, between the old and the new border of the two kinds of skin. **Find the whole border first.**"],
  b: [
    ["tb", "Two kinds of skin", ["", "Squamous (outside)", "Columnar (canal)"], [["Look", "Pale pink, smooth", "Red, like grapes: one layer, vessels shine through"], ["Lugol’s iodine", "**Brown to black** (sugar store)", "Stays as it is"], ["After menopause", "Thin, pale, small bleeding points", "Border goes up into the canal"]]],
    ["s", "Border (SCJ) and change", ["Birth: near the opening. Puberty, pregnancy: the red skin turns outside", "Acid of the vagina changes it into squamous skin (metaplasia), from outside to inside", "Between the first and the new border: **transformation zone**. Young, thin skin there catches HPV easily"]],
    ["tb", "Three types: **decide the treatment**", ["Type", "Where", "Seen"], [["**1**", "All outside", "Fully"], ["**2**", "Partly in the canal", "Fully, with help"], ["**3**", "Goes up into the canal", "**Not** to its end"]]],
    ["s", "Harmless, do not treat", ["Ectropion: red around the opening, more in pregnancy. No ulcer", "Nabothian cysts: small mucus balls", "Zone from birth (3–5% of young women): thin white lozenge towards front and back; biopsies if in doubt"]],
    ["s", "Vessels and nerves", ["Arteries at **3 and 9 o’clock**: no needle there", "The canal feels pain, the outside hardly"]]],
  rel: [["benign-cervical-lesions", "Harmless changes of the cervix"]] },

{ id: "talk", pg: "11–12, 21, 48–49", pdf: 22, t: "Whom, and how to talk with her",
  one: ["“**Pre-cancer is not cancer**” is the most important sentence. Written consent before."],
  b: [
    ["s", "Whom", ["Screening positive: HPV, cytology, VIA or VILI", "Cervix looks suspicious", "**Bleeding after sex, between periods, after menopause**; much bad-smelling discharge", "Control after treatment"]],
    ["s", "Before", ["Curtain, privacy, own language, time for questions", "Show the result, say what you do: look, perhaps small samples, perhaps treatment", "Rare: bleeding, infection", "Music or looking at the screen helps against fear"]],
    ["s", "After", ["What was seen, what comes next, **when the result comes**, in writing", "Bleeding, strong pain, pus, fever: come back"]]] },

{ id: "steps", pg: "13–15", pdf: 24, t: "Colposcopy step by step",
  one: ["**Salt water → acetic acid 5% → iodine**, each looked at in peace: about 15 minutes."],
  b: [
    ["do", "Before", ["Consent, instruments", "Ask: last period, **pregnant?** children, pill, hormones, infections, tobacco, HIV; allergy, blood thinner", "Blood pressure, pulse; empty bladder", "Lithotomy, screen; hands, gloves"]],
    ["do", "Look", ["Outside: growth, scar, discharge", "Speculum with gel or warm water; loose walls: condom or glove finger with cut end over it", "Swab if needed", "**Naked eye**: type of zone, white patch, warts, polyp, infection", "**Salt water, 1 minute**: green or blue light, vessels", "**Fresh 5% acetic acid, 1 minute**: white areas, whole border; again every 2–3 minutes", "**Lugol**: normal = brown; ill = yellow; also shows the vagina", "Biopsy from the worst place near the border", "Monsel’s paste, speculum out", "**Feel with both hands**: hard? womb, ovaries", "Write, draw, next date"]],
    ["s", "Drawing", ["Border = black line, white area = blue, biopsy = red X; photo in ePIS; DHIS-2"]]] },

{ id: "swede", pg: "15–20, 58–61", pdf: 26, t: "What you see: Swede score and warning signs",
  one: ["Five things, 0 to 2 points each. **5 or more: CIN 2 or worse is likely.** Odd vessels, ulcer, easy bleeding: think of **cancer**."],
  b: [
    ["tb", "Swede score", ["", "0", "1", "2"], [["White after acid", "None, see-through", "Milky", "**Dense, like oyster**"], ["Edge, surface", "Blurred", "Sharp, jagged, map-like, satellites", "Sharp and even, raised, cuffs"], ["Vessels", "Fine, regular", "None", "**Coarse, odd**"], ["Size", "Under 5 mm", "5–15 mm or 2 quarters", "Over 15 mm, 3–4 quarters, or into the canal"], ["Iodine", "Brown", "Weak, patchy yellow", "Clear yellow"]]],
    ["tb", "Points", ["Sum", "Likely"], [["0–4", "Normal, CIN 1"], ["5–6", "CIN 2, 3"], ["7–10", "CIN 3, perhaps cancer"]]],
    ["s", "High grade", ["**Ridge**: thick white wall at the border", "**Inner border**: a denser white patch in a thin one", "**Rag**: skin peels off when wiped", "White appears fast; coarse mosaic or dots"]],
    ["red", "Cancer?", ["Growth, ulcer, dead tissue", "Vessels like commas or corkscrews, bleed on touch", "Large, dull, dense white, raised", "**Biopsy now, no destroying treatment**"]],
    ["s", "Words of the IFCPC 2011", ["First: good view or not, and why; border seen fully, partly, not; type 1, 2, 3", "Normal; grade 1 (minor); grade 2 (major); not specific (white before acid, erosion, iodine); suspicion of invasion; others (warts, polyp, scar, endometriosis)", "Place by the clock, size in quarters"]]] },

{ id: "inflam", pg: "21–24", pdf: 32, t: "Inflammation that looks like pre-cancer",
  one: ["Treat the infection, look again. If still in doubt: biopsy."],
  b: [
    ["tb", "What is it?", ["Picture", "Likely"], [["Thick white, like cheese, itching", "Candida"], ["Foamy, greenish, itching; red points (strawberry, leopard)", "Trichomonas"], ["Red like beef, hurts when moved, pus", "Cervicitis: think of gonorrhoea, chlamydia (added)"], ["Pale, thin, bleeding points", "Atrophy after menopause"]]],
    ["s", "Difference", ["Inflammation does not keep to the transformation zone"]]] },

{ id: "biopsy", pg: "24–28", pdf: 35, t: "Biopsy and scraping of the canal (ECC)",
  one: ["**2 to 4 samples**, worst place first, back lip first. All in one pot; the canal in **its own pot**."],
  b: [
    ["do", "Punch biopsy", ["Best one week after the period; no creams 24 hours before", "Pregnant? Allergy? Blood thinner?", "Lidocaine spray", "**Back lip first** (blood runs down)", "Fixed jaw in the opening, push, close quickly", "Straight into 10% formalin", "Monsel’s 30–60 seconds"]],
    ["s", "ECC, with local anaesthetic, all around", ["Type 3 zone", "White goes into the canal", "AIS", "**Never in pregnancy** (added)"]],
    ["s", "Afterwards", ["Dark discharge 1–3 days, some blood up to a week, light cramps: normal", "No hard work for 8–24 hours", "No sex, tampon, douche **for 1 week**", "More blood than a period, bad smell, fever: come"]]],
  flag: ["Page 21 says no sex until bleeding stops, no tampon for **1 month**, no swimming for 2 weeks; page 27 says **1 week** for all. After a small biopsy one week is usual; one month belongs to LEEP."],
  cmp: [["Number", "2–4 biopsies", "ASCCP: 2–4 from each white area", "Never only one", "same", ["asccp19"]]] },

{ id: "choose", pg: "28–29, 36–38", pdf: 39, t: "Which treatment? Heat or LEEP",
  one: ["**Everything seen, type 1, no sign of cancer: heat is allowed.** Type 3, gland cells, or doubt: **LEEP**, so that the laboratory gets the tissue."],
  b: [
    ["tb", "Compare", ["", "Heat (thermocoagulation)", "LEEP"], [["How", "Destroys 4–7 mm", "Cuts out"], ["Tissue for the laboratory", "**No**: biopsy before", "Yes"], ["Zone", "1; 2 if the probe reaches all", "1, 2, 3"], ["**Not if**", "**Cancer or gland disease possible, border not seen**", "PID, under 3 months after birth, high blood pressure"], ["Place", "Everywhere, 2 minutes", "Equipped hospital"]]],
    ["s", "LEEP only if", ["CIN proved by biopsy", "The whole patch is seen; it goes **less than 1 cm** into the canal", "No pelvic infection, over 3 months after birth, blood pressure controlled"]],
    ["s", "LEEP for", ["CIN 2, 3; CIN 1 only if it stays **over 2 years**", "AIS, CGIN; gland cells in the ECC", "Again ill after heat", "HSIL with type 3 and nothing seen"]]],
  cmp: [["CIN 2 or 3, all seen", "Heat or LEEP", "ASCCP: rather cut out. WHO: both, heat where LEEP is not there", "In Bhutan heat reaches more women", "same", ["asccp19", "whocx21"]]] },

{ id: "leep", pg: "28–33, 50–51", pdf: 39, t: "LEEP step by step",
  one: ["Take the **whole zone in one piece**, from the side or from back to front, 1–2 mm outside the lesion. Mark **12 o’clock** with a thread."],
  b: [
    ["do", "Steps", ["Biopsy result, consent, pregnancy excluded", "**Insulated** speculum with suction; walls away", "2% lignocaine with adrenaline under the skin at **2, 4, 8, 10** o’clock, not 3 and 9", "Ground plate, suction on, **blend 45:45**", "Lugol, choose the loop", "Loop 1 mm above the skin: **switch on first, then touch**", "One slow pass, sideways or from back to front, **never front to back** (blood hides the view)", "Burn the edge around", "Ball 1–2 mm **above** the ground: spray. Touching only makes coal", "Monsel’s gauze; still bleeding: stitch", "Clean the back fornix", "Thread at 12, formalin **within 30 minutes**; several pieces: fix in place or label by the clock"]],
    ["tb", "Size", ["Type", "For"], [["1", "Zone outside: little of the canal"], ["2", "Lesion goes into the canal, upper end seen"], ["3", "End not seen, gland disease: **1.5–2 cm of the canal**, often short anaesthesia. Not possible: second small piece on top (top hat), its upper edge marked"]]],
    ["s", "Result and dangers", ["Cures up to 95 of 100 (consent form, page 50)", "Bleeding, infection (1.6%)", "Late: narrow cervix, **early birth** in a later pregnancy: take no more than needed"]]],
  flag: ["Page 29 sends **AIS** to LEEP. Others prefer the knife cone, because its edge is not burnt. If LEEP: one piece, type 3."],
  cmp: [["AIS", "LEEP", "ASCCP: one whole piece with a clear edge matters most, knife or loop", "Specialist centre", "diff", ["asccp19"]]] },

{ id: "heat", pg: "36–39", pdf: 47, t: "Heat step by step",
  one: ["**100 °C for 20 seconds**, overlapping, until the whole zone is covered."],
  b: [
    ["do", "Steps", ["All seen? No cancer, no gland disease? Consent", "Acetic acid or Lugol: draw the border in your mind", "**Biopsies first**", "Probe flat on the zone, not on the vagina", "Start, 100 °C, 20 seconds", "Next place, overlapping", "Switch off, **then** take away", "Clean the probe with alcohol"]],
    ["s", "No antibiotic needed", ["Watery discharge for 2–4 weeks is normal", "Rare: cramps, blood, infection, PID, narrow cervix, fainting"]]],
  cmp: [["Time", "20 seconds at 100 °C; the machine 100–120", "WHO 2019: at least 100 °C for 20–30 seconds", "Same", "same", ["whothermal"]]] },

{ id: "follow", pg: "33–36, 39", pdf: 44, t: "Follow-up: 25 years",
  one: ["**HPV test 12 months after the treatment, also if the edge was clear.** Two negative years, then every 5 years for at least 25."],
  b: [
    ["tb", "Who", ["Result", "Way"], [
      ["**HSIL treated**", "HPV at 12 months. Negative: again after 12 months; 2 negative → every 5 years, 25 years"],
      ["… HPV positive", "Colposcopy with biopsies or ECC. Again HSIL: **second LEEP**; not possible: womb out"],
      ["LSIL", "HPV yearly, 2 negative → every 5 years, 25 years"],
      ["HPV positive, colposcopy normal", "HPV yearly, 2 negative → every 5 years"]]],
    ["tb", "AIS (gland cells)", ["Edge or ECC", "Way"], [
      ["**Ill**", "Cut again until clear, **even if the womb will be taken out**"],
      ["Clear, no more children", "Womb out: preferred"],
      ["Clear, wants children", "HPV **and ECC every 6 months for 3 years**, then yearly for 3 years, then every 3 years. Anything abnormal: womb out after the births"]]]],
  flag: ["Picture 32: HSIL found **again** in a woman who wants children gets only “HPV test at 12 months”. The text on page 33 says second excision. HSIL that came back must not be left without a specialist decision.",
    "After removal of the womb for HSIL or AIS the vagina must still be controlled for 25 years (added)."],
  cmp: [["First control", "12 months", "ASCCP: **6 months**, then yearly, then every **3 years** for 25 years", "Bhutan’s way is simpler. HIV, edge ill or not sure to come: earlier", "diff", ["asccp19"]]],
  rel: [["cervical-screening-results", "Results of cervical screening"]] },

{ id: "lab", pg: "39–43", pdf: 50, t: "The sample and the report",
  one: ["Pot at least labelled with **name, number, place by the clock**, on the pot and not on the lid."],
  b: [
    ["s", "Form", ["Name, age, CID, phone", "Last period, hormones, HPV, cytology, colposcopy", "Biopsy, ECC or LEEP type; thread; name and BMHC number"]],
    ["s", "Pot", ["Wide, tight, unbreakable, enough 10% formalin; **never label before**", "Formalin: 100 mL concentrated + 900 mL water, date; gloves, mask, goggles, fresh air: it causes cancer"]],
    ["s", "Laboratory", ["LEEP: measure, ink if edges unclear, slices of 2–3 mm from 12 o’clock, all in", "**p16**: CIN 2 with p16 = HSIL, without = LSIL. Ki-67 in doubt", "Report: grade, **edges** (inner, outer, deep)", "Cancer: size, type, depth and width in mm, vessels; **call the doctor**"]]] },

{ id: "clean", pg: "52–57, 66–67", pdf: 63, t: "Cleaning, solutions, instruments",
  one: ["Chlorine 0.5% **10 minutes** → wash → autoclave."],
  b: [
    ["tb", "Clean", ["Thing", "How"], [["Speculum, forceps, curette", "Chlorine, wash, autoclave: 121–132 °C, open 20, packed 30 minutes"], ["Loops, balls", "Glutaraldehyde 2–4% 8–10 hours, or formaldehyde 10% 24 hours"], ["Heat probe", "Alcohol, water, dry, 120 °C"], ["Handpiece, tubes", "Plasma"], ["Table, machines", "Alcohol"], ["High-level disinfection only", "Glutaraldehyde 2%, 20 minutes, boiled water, use in 24 hours"]]],
    ["s", "Pack keeps", ["One wrap: 1 week in the cupboard, 2 days on the shelf. Two wraps: 3 and 2 weeks"]],
    ["dose", "Solutions", [
      ["Acetic acid 5%", [["Make", "5 mL glacial acid **into** 95 mL distilled water"], ["Keep", "**Today only**"]], "Undiluted it burns badly."],
      ["Lugol’s iodine", [["Make", "Potassium iodide 10 g in 100 mL water, then iodine 5 g, filter"], ["Keep", "1 month, brown bottle"]], "Iodine allergy: leave out (added)."],
      ["Monsel’s paste", [["Make", "Few grains ferrous sulfate in 10 mL sterile water, ferric sulfate 15 g, into glycerol starch 12 g; becomes hot; thickens in 2–3 weeks like mustard"], ["Keep", "6 months"]], "Shake; outside use only."]]],
    ["s", "Checklist once a year (pages 62–64)", ["Things there, hands, consent, privacy", "1 minute salt water, 1 minute acid, iodine", "Local anaesthetic, several biopsies, ECC apart", "LEEP: plate, setting, one piece, thread, form"]]] },

{ id: "sheet", pg: "65", pdf: 76, t: "Sheet for the woman after LEEP or heat",
  one: ["Watery discharge for 2–4 weeks is normal. **No sex for 1 month.** HPV test in 12 months."],
  b: [
    ["s", "Do", ["No sex, tampon, douche for one month", "Fetch the result after 4–6 weeks", "**HPV test in 12 months**"]],
    ["red", "Come back if", ["Fever over 2 days", "Strong belly pain over 4 hours", "Blood over 2 days, more than a period, or clots", "Bad-smelling pus"]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/colpo.pdf", 11);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "colpo", title: "Colposcopy and cervical pre-cancer: Bhutan guideline 2024", pdf: PDF, topics,
subtitle: "Colposcopy, Swede score, biopsy, heat treatment, LEEP, follow-up for 25 years",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["cervical-screening-results", "cervical-cancer-adult", "benign-cervical-lesions", "hiv-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">What happens after a positive HPV test. Whom to test and how often stands in <a href="#/bt/cascr">Cancer screening</a>. This page keeps the whole content of the guideline. Lines with “Added” are not in it.</p>
<div class="glance">
<div><h4>Order</h4><p>Salt water, acetic acid, iodine.</p></div>
<div><h4>First question</h4><p>Is the whole border seen? Type 1, 2, 3.</p></div>
<div><h4>Swede 5 or more</h4><p>High grade likely.</p></div>
<div><h4>Biopsy</h4><p>2 to 4.</p></div>
<div><h4>Heat</h4><p>All seen, no cancer. 100 °C, 20 seconds.</p></div>
<div><h4>LEEP</h4><p>CIN 2, 3, type 3. One piece.</p></div>
<div><h4>12 months</h4><p>HPV test for all.</p></div>
<div><h4>Pregnant</h4><p>No scraping, no treatment.</p></div>
</div>
${chart("From the positive test to the treatment", [s("HPV 16, 18; other type with abnormal cytology; bleeding; suspicious cervix"), a, s("Colposcopy: type of zone, Swede score, 2–4 biopsies"), a, d("Looks like cancer?"), b([["Yes", e("Biopsy, gynaecologic oncologist. No heat, no LEEP")], ["No", d("Biopsy"), b([["Normal, CIN 1", ok("HPV yearly. LEEP only after 2 years")], ["CIN 2, 3", d("All seen, probe reaches all?"), b([["Yes", s("Heat or LEEP")], ["No", e("LEEP type 2 or 3")]])], ["AIS", e("Type 3 excision in one piece, specialist")]])]]), a, ok("HPV after 12 months")])}` },
top("why"),
top("anatomy"),
top("talk"),
top("steps"),
top("swede", chart("Adding the points", [s("White + edge + vessels + size + iodine"), a, b([["0–4", ok("Low grade or normal: still biopsy a white area")], ["5–6", s("CIN 2, 3 likely")], ["7–10", e("CIN 3, perhaps cancer")]])])),
top("inflam", "", drugs(["metronidazole", "metronidazole"], ["clotrimazole", "clotrimazole"], ["fluconazole", "fluconazole"], ["azithromycin", "azithromycin"], ["ceftriaxone", "ceftriaxone"])),
top("biopsy"),
top("choose"),
top("leep"),
top("heat"),
top("follow", chart("After treatment of HSIL", [s("HPV test at 12 months, any edge"), a, b([["Negative", s("Again after 12 months"), a, ok("2 negative: every 5 years, 25 years")], ["Positive", s("Colposcopy, biopsies, ECC"), b([["No HSIL", s("HPV yearly until 2 negative")], ["HSIL", e("Second LEEP; not possible: womb out. Wants children: specialist")]])]])]) + chart("After LEEP for AIS", [d("Edge and ECC clear?"), b([["No", e("Cut again")], ["Yes", d("Wants children?"), b([["No", s("Womb out")], ["Yes", s("HPV + ECC every 6 months, 3 years"), b([["All negative", ok("Yearly 3 years, then every 3 years")], ["Abnormal", e("Womb out after the births")]])]])]])])),
top("lab"),
top("clean"),
top("sheet"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The guideline is new and follows WHO, IARC and the American ASCCP. The largest difference is the follow-up: Bhutan controls after 12 months and later every 5 years, ASCCP after 6 months and later every 3.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What is the transformation zone?", "The area between the first and the present border of the two kinds of skin. Nearly all pre-cancer begins there.")}
${qa("Student", "Why does normal skin turn brown with Lugol?", "It stores glycogen (sugar). Pre-cancer has none and turns yellow.")}
${qa("Student", "Why does pre-cancer turn white with acetic acid?", "Many large nuclei close together: the acid makes their protein dense for a short time.")}
${qa("Student", "CIN 1, 2, 3?", "How far the ill cells reach up: lower third, two thirds, whole skin.")}
${qa("Student", "Which HPV is the worst?", "Type 16, then 18.")}
${qa("Student", "Why no needle at 3 and 9 o’clock?", "The arteries run there.")}
${qa("Student", "A red ring around the opening in a woman of 20.", "Ectropion: normal.")}
${qa("Intern", "Which lip first?", "The back lip, because blood runs down.")}
${qa("Intern", "The acid was made yesterday.", "Throw it away. Fresh every day.")}
${qa("Intern", "White 1, edge 1, vessels 2, size 2, iodine 2.", "8 points: CIN 3, perhaps cancer. Several biopsies.")}
${qa("Intern", "Brown watery discharge 10 days after heat, no fever.", "Normal, up to 4 weeks.")}
${qa("Intern", "Where do you write the name, pot or lid?", "On the pot. Lids get mixed up.")}
${qa("Doctor", "HPV 16, colposcopy normal, zone type 3.", "The canal is not seen: ECC. Negative: HPV yearly. Remember, colposcopy misses one in three.")}
${qa("Doctor", "CIN 3 goes 5 mm into the canal, upper end seen. Heat?", "LEEP type 2. The probe may not reach the end.")}
${qa("Doctor", "LEEP: CIN 3, inner edge ill. Cut again now?", "By the guideline HPV test at 12 months. If it is positive with HSIL: again. Over 50, HIV or not sure to come: earlier, with the specialist.")}
${qa("Doctor", "CIN 2, p16 negative.", "Counts as LSIL: follow, do not cut.")}
${qa("Doctor", "Pregnant 16 weeks, HSIL in the smear.", "Colposcopy by an expert only to exclude cancer, biopsy only if cancer is possible, no ECC, treatment after the birth (3 months).")}
${qa("Case", "Woman, 38 years, HPV 16. White dense area at 12–3 o’clock, 12 mm, sharp even edge, coarse vessels, yellow. Border fully seen.", O(["White 2, edge 2, vessels 2, size 1, iodine 2 = 9", "3 biopsies near the border, lidocaine", "No heat today: cancer possible with 9 points", "CIN 3: LEEP type 1, thread at 12", "HPV at 12 months"]))}
${qa("Case", "During LEEP strong bleeding from the bed.", O(["Suction, find the point", "Ball just above it, spray", "Monsel’s gauze, press", "Stitch at 3 and 9 o’clock if it goes on", "Pulse, pressure, drip, haemoglobin; pack", "Watch before she goes home"]))}
${qa("Case", "Woman, 29 years, one child, wants more. LEEP shows AIS, edge clear.", O(["Explain: may come back in another place of the canal", "HPV and ECC every 6 months for 3 years", "Then yearly 3 years, then every 3 years", "Later pregnancy: danger of early birth, measure the cervix", "Womb out after the last birth"]))}` },
refs("colpo", ["asccp19", "whocx21", "whothermal"])
]});
})();
