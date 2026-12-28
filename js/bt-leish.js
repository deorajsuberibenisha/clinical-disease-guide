/* Bhutan guidelines: National guideline for the prevention, diagnosis and management of leishmaniasis, second edition, April 2023. Our own summary; pages are printed page numbers (PDF page = printed + 10) */
(function () {
const topics = [
{ id: "situation", pg: "1–7", pdf: 13, t: "Leishmaniasis: what it is, and where in Bhutan",
  one: ["A parasite carried by the **sand fly**. About **3 cases a year** in Bhutan, spread thinly over 13 of 20 districts, nearly half of them in **Mongar**. Easily missed, deadly if missed."],
  b: [
    ["tb", "Four forms", ["Form", "Where in the body", "Short"], [["**VL**, visceral, kala-azar", "Spleen, liver, bone marrow", "Deadly without treatment"], ["**PKDL**, after kala-azar", "Skin: pale spots, nodules", "Not dangerous for the patient, but **spreads the parasite**"], ["**CL**, cutaneous", "Skin sore on open places", "Mildest, most common in the world"], ["**ML, MCL**, mucosal", "Nose, mouth, throat", "Destroys tissue, may block breathing"]]],
    ["tb", "Numbers", ["Where", "What"], [["World", "700,000 to 1 million new cases a year; 50,000–90,000 VL. Over 1 billion live at risk"], ["South-East Asia", "VL from over 50,000 (2007) to 1,577 (2021)"], ["Bhutan", "First case 1994 (Mongar). 47 cases 2005–2021, most of them VL. Under 1 per 10,000 in every district"], ["Goal", "Under 1 case per 10,000 in each district; under 1% die of VL"]]],
    ["s", "The parasite and the fly", ["Leishmania donovani; in this region man is the only known host", "Fly: Phlebotomus argentipes, probably; found up to 2,350 m", "The fly takes the round form (amastigote) with the blood; in 4–6 days the form with a tail (promastigote) is in its mouth; the next bite brings it into man", "In man it lives in macrophages, multiplies, bursts them and spreads"]],
    ["s", "Who falls ill?", ["Only **10–25%** of the infected", "Poverty, bad housing, hunger, weak immunity (HIV)", "Forest cutting, roads, dams, climate"]],
    ["s", "How it harms", ["Spleen, liver, marrow, bowel full of parasites", "Few white cells and platelets, anaemia; low albumin: oedema; low prothrombin: bleeding", "Death by **pneumonia, dysentery, tuberculosis**"]]],
  rel: [["kala-azar", "Kala-azar"], ["cutaneous-leishmaniasis", "Leishmaniasis of the skin"]] },

{ id: "suspect", pg: "8–9", pdf: 18, t: "Kala-azar: when to think of it",
  one: ["**Fever over 2 weeks and a big spleen**, in somebody who lives in or visited an endemic area, is kala-azar until tested."],
  b: [
    ["tb", "Definitions", ["Word", "Means"], [["Probable", "Endemic area + fever over 2 weeks **and/or** big spleen, big liver, anaemia, weight loss"], ["Confirmed", "Probable + blood test, parasite or PCR"], ["New", "Never had VL"], ["Relapse", "Was treated for VL before"]]],
    ["s", "Picture", ["2–6 months after the bite (10 days to over 1 year)", "Slowly: tired, fever, thin, full belly on the left", "Spleen firm, mostly not painful; liver and lymph nodes in some", "Late: **dark skin** (kala-azar = black fever), wasting, oedema, jaundice, ascites, diarrhoea", "Pregnancy: miscarriage, infected baby"]],
    ["s", "Without signs", ["Most infected people. The parasite may stay **for life** and wake up when immunity falls"]],
    ["s", "Blood", ["Anaemia (normal size), few neutrophils, eosinophils and platelets", "Liver values up, albumin down", "**Many neutrophils do not fit**: look for a bacterial infection"]],
    ["s", "Also think of", ["Malaria, tropical big spleen", "Amoebic liver abscess", "Lymphoma", "TB outside the lung", "Added: leukaemia, typhoid, brucellosis, cirrhosis"]],
    ["s", "Test everybody with VL for", ["**HIV, hepatitis B, hepatitis C, tuberculosis**"]]],
  rel: [["splenomegaly-approach", "Big spleen"], ["pancytopenia-aplastic", "Few cells in the blood"]] },

{ id: "confirm", pg: "9–11", pdf: 19, t: "Kala-azar: confirming it",
  one: ["First time: **rK39 rapid test**. Had it before: rK39 is useless, send for **PCR**. All cases get ELISA and PCR at RCDC, Thimphu."],
  b: [
    ["tb", "Tests", ["Test", "Good for", "Limits"], [
      ["**rK39 strip**", "First illness; every health centre", "Positive **for years** after cure; positive in healthy people of endemic areas; may be negative with HIV, immunosuppressants, severe hunger"],
      ["ELISA", "Serum, RCDC", "Antibodies too: the same limits"],
      ["**PCR**", "Marrow, spleen, blood, RCDC", "Relapse, HIV"],
      ["Microscope", "Leishman-Donovan bodies in marrow or spleen", "Marrow is **safer** than spleen"],
      ["Culture", "", "Not available in Bhutan; not needed for the treatment"]]],
    ["s", "Who does what?", ["Every health centre: suspect, **refer**", "Referral and district hospitals: test, treat", "Report: Vector-borne Disease Control Programme (form 1) **and** NEWARS (RCDC)"]],
    ["s", "Tests negative, but it looks like it", ["Look for another cause", "Strong suspicion: a specialist may start treatment"]]],
  flag: ["Annex 1 (page 42) says a positive strip needs no further test; pages 1 and 10 want ELISA and PCR **for all**. Follow pages 1 and 10, but do not delay a very ill patient for the result.",
    "Page 11 calls rK39 an “antigen test”. It finds **antibodies**; that is why it stays positive after cure.",
    "Page 11: no culture in Bhutan. The request form (page 52) still offers it."],
  cmp: [["First test", "rK39, then ELISA and PCR for all", "WHO: rK39 + clinical definition is enough to treat a first illness in South Asia", "Bhutan sends more, because cases are few", "adds", ["kalasea"]]] },

{ id: "treat", pg: "12–14", pdf: 22, t: "Kala-azar: treatment",
  one: ["First choice: **liposomal amphotericin B** by infusion. Second: miltefosine capsules for 28 days, **never in pregnancy**."],
  b: [
    ["dose", "First choice, one of these", [
      ["<a href=\"#/fdb/amphotericin-b\">Liposomal amphotericin B</a>", [["Way 1", "3 mg/kg once a day on days 1–5, 14 and 21 (together 21 mg/kg)"], ["Way 2", "10 mg/kg as one infusion, or divided in two"]], "Test dose; kidney values before and during."],
      ["<a href=\"#/fdb/amphotericin-b\">Amphotericin B deoxycholate</a>", [["Dose", "0.75–1 mg/kg once a day, 15 days"]], "Hard on the kidney. **Never mix up the two forms: the liposomal dose of the normal form kills.**"],
      ["<a href=\"#/fdb/miltefosine\">Miltefosine</a>, capsules", [["Under 25 kg", "50 mg once a day, 28 days"], ["From 25 kg", "100 mg a day, 28 days"], ["Under 12 years", "2.5 mg/kg a day in 2 doses, 28 days"]], "With food (added)."]]],
    ["dose", "Second choice", [
      ["Sodium stibogluconate", [["Dose", "20 mg/kg into vein or muscle once a day, 30 days"]], "Much resistance in India and Nepal."],
      ["<a href=\"#/fdb/paromomycin\">Paromomycin</a>, muscle", [["Dose", "15 mg/kg once a day, 21 days"]]]]],
    ["tb", "Watch for", ["Medicine", "Harm"], [
      ["Amphotericin B", "During infusion: fever, shaking, vomiting, low pressure. Later: **kidney, low potassium and magnesium**, anaemia"],
      ["Miltefosine", "Vomiting, diarrhoea; harm to the unborn child; liver, kidney; **eyes** in long treatment"],
      ["Stibogluconate", "Muscle pain, headache; liver, **pancreas; QT long**, bad rhythm; few blood cells"],
      ["Paromomycin", "Pain at the place, liver, **hearing**, kidney"]]],
    ["s", "Also part of the treatment", ["Food, anaemia, bleeding, every other infection", "Explain why every dose counts", "Start after confirmation; treat in hospital with a trained doctor"]],
    ["s", "Where to get it", ["Liposomal amphotericin B: National and Regional Referral Hospitals", "Miltefosine: Vector-borne Disease Control Programme", "The others: special order (Form II)"]]],
  cmp: [["Healthy adult or child", "3 mg/kg × 7 doses, or 10 mg/kg in one or two", "South-East Asia elimination programme: **10 mg/kg once**, cure over 95%; combinations second", "One infusion is simplest: nobody forgets doses", "same", ["kalasea"]],
    ["Miltefosine alone", "Preferred, 28 days", "No longer first choice in India, Nepal and Bangladesh: more relapses", "Only if amphotericin is not possible", "diff", ["kalasea"]],
    ["Miltefosine dose", "By weight, 2.5 mg/kg under 12 years", "WHO 2026: **allometric** dose (table by weight and height). FDA: 150 mg a day from 45 kg", "Children get too little with 2.5 mg/kg: ask for the table", "diff", ["whovl26", "impavido"]]] },

{ id: "special", pg: "14–15", pdf: 24, t: "Kala-azar: pregnancy, HIV, TB, sick organs, no success",
  one: ["Pregnant: **liposomal amphotericin B**. HIV: **amphotericin and miltefosine together**, more doses, long follow-up."],
  b: [
    ["tb", "Who gets what?", ["Situation", "Treatment"], [
      ["**Pregnant, breastfeeding**", "Liposomal amphotericin B. **No miltefosine, no stibogluconate**"],
      ["Kidney, liver, heart disease", "Liposomal amphotericin B, control often"],
      ["Tuberculosis too", "Both treatments, look for side effects closely"],
      ["**HIV**, other weak immunity", "Liposomal amphotericin B 5 mg/kg on days 1, 3, 5, 7, 9, 11 (30 mg/kg) **+ miltefosine 100 mg a day, 14 days**"],
      ["HIV, no miltefosine", "Liposomal amphotericin B 5 mg/kg on days 1–4, 8, 10, 17, 24 (40 mg/kg)"],
      ["Failure or relapse", "Another medicine than before, or both together"]]],
    ["s", "HIV", ["HIV treatment as soon as the patient can bear it", "VL that appears or gets worse after its start: treat VL", "PCR after the end. Positive: again, or a medicine to prevent relapse"]],
    ["s", "Miltefosine and women (added)", ["Pregnancy test before", "Contraception during and **5 months after**; vomiting makes the pill unsafe"]]],
  flag: ["**Serious error on page 14.** Age over 50 or under 1, kidney, liver or heart failure, long QT and allergy to antimonials are listed as reasons **against** liposomal amphotericin B, with normal amphotericin B instead. These are the reasons against **stibogluconate** (antimonial), and they are just the patients who **need** the liposomal form. Normal amphotericin harms a sick kidney much more. The same page says so a few lines later: with kidney disease liposomal amphotericin may be used.",
    "Miltefosine 100 mg with HIV is the adult dose. A small child needs another one: ask."],
  cmp: [["HIV with VL", "Amphotericin 30 mg/kg + miltefosine 14 days", "WHO 2022: the same (conditional advice, weak evidence); prevention of relapse after the first illness may be considered", "Ask the HIV specialist about prevention", "same", ["whovlhiv"]],
    ["Relapse without HIV", "Another medicine, or both", "WHO 2026 has its own advice for relapse in South-East Asia", "Ask the programme for the present regimen", "adds", ["whovl26"]]],
  rel: [["hiv-adult", "HIV"]] },

{ id: "vlfollow", pg: "15–17", pdf: 25, t: "Kala-azar: cure, relapse, follow-up",
  one: ["Look at the patient, not the test: **fever gone, spleen smaller, eats, gains weight**. Final cure is after 6 months, follow for 1 year."],
  b: [
    ["tb", "How fast?", ["What", "Gone after"], [["Fever", "About 2 weeks"], ["Big spleen", "A month or more"], ["Blood tests (antibody)", "Years: **do not repeat them**"]]],
    ["tb", "When to judge", ["Time", "Result", "Means"], [
      ["**End of treatment** (short one: day 15)", "Initial cure", "All doses + no fever + smaller spleen + appetite or weight"],
      ["", "Failure", "Signs stay or come back"],
      ["**6 months later**", "Final cure", "Still without signs"],
      ["Any time after", "Relapse", "Signs again **and parasite found**"],
      ["Both", "Lost, died", "Write the cause of death: VL, HIV, other disease, medicine, accident, unknown"]]],
    ["tb", "Words about the treatment", ["Word", "Means"], [["Completed", "All doses taken"], ["Stopped for medical reason", "Doctor’s decision: side effect, failure; or death"], ["Defaulter", "Known not to have finished"], ["Unknown", "Not written down. Not the same as defaulter"]]],
    ["s", "Come back", ["**1 year** at least; weak immunity longer, sometimes for life", "Relapse in India mostly after **6 to 10 months**", "Each visit: fever, spleen, weight, blood count, **skin** (PKDL)"]]] },

{ id: "pkdl", pg: "17–19", pdf: 27, t: "PKDL: skin spots after kala-azar",
  one: ["Pale spots or nodules, **feeling is normal**, 6 months to years after kala-azar. In 15 of 100 no kala-azar was known. Treat it: it feeds the epidemic."],
  b: [
    ["tb", "Definitions", ["Word", "Means"], [["Probable", "Endemic area, many pale spots, papules, plaques, nodules, feeling normal"], ["Confirmed", "The same + parasite or PCR from slit skin smear or biopsy"]]],
    ["tb", "Vitiligo, leprosy or PKDL?", ["", "Vitiligo", "Leprosy", "PKDL"], [
      ["Family", "Genetic", "Contact", "Contact with VL"], ["Place", "Face, hands, feet, middle of the back", "Anywhere", "**Not** hands, feet, middle of the back; sunny places"], ["Look", "White flat spots", "Spots, nodules, plaques", "Spots, nodules, plaques"], ["Both sides alike", "Mostly", "Lepromatous", "Yes"], ["Only one spot", "Possible", "Tuberculoid", "**No**"], ["**Numb, nerves**", "No", "**Yes**", "No"], ["Thick ear lobes", "No", "Yes", "Yes"], ["Eyebrows fall out", "No", "**Yes**", "No"], ["Skin smear", "Nothing", "Red rods (Ziehl-Neelsen)", "Leishmania (Giemsa)"]]],
    ["s", "rK39", ["Mostly positive, but may come from the old illness", "Can be negative with flat spots only"]],
    ["dose", "Treatment", [
      ["<a href=\"#/fdb/miltefosine\">Miltefosine</a>", [["Dose", "2.5 mg/kg a day, 12 weeks"]], "Eyes! Red or painful eye, sight worse: stop, eye doctor (added)."],
      ["Instead: amphotericin B deoxycholate", [["Dose", "1 mg/kg a day, 60–80 doses in 4 months"]]]]],
    ["s", "Cure", ["End: far fewer and smaller spots", "**12 months later**: nodules gone, nothing new, colour nearly back", "Follow for at least 12 months"]]],
  flag: ["Page 1 names **liposomal** amphotericin B as the second choice, page 19 the normal (deoxycholate) form with 60–80 doses. Page 1 fits WHO.",
    "Page 19 says 12 weeks for all, and then “some may need up to 12 weeks”.",
    "Page 17 first defines PKDL only after treated kala-azar, and then says that 15% never had it. A missing history does not exclude it."],
  cmp: [["Medicine", "Miltefosine for 12 weeks", "**WHO 2026**, South-East Asia: liposomal amphotericin B **20 mg/kg in 5 doses (days 1, 4, 8, 11, 15)**, alone or with miltefosine for 3 weeks", "Much shorter, no eye harm seen in the trial. Ask the programme which one to use", "diff", ["whovl26", "pkdltrial"]]],
  rel: [["leprosy", "Leprosy"], ["vitiligo", "Vitiligo"]] },

{ id: "cl", pg: "19–22", pdf: 29, t: "Skin sore: is it leishmaniasis?",
  one: ["A **painless sore with a hard edge** on open skin, for weeks, that does not heal with antibiotics. The parasite must be **seen or found by PCR**."],
  b: [
    ["s", "Course", ["Pink papule → nodule → **painless ulcer with a raised, hard border** and crust", "1–2 cm, sometimes over 6 cm; one or many; small ones around", "Cord of nodules along the lymph vessels, nodes", "Fever, pus: bacteria on top", "Heals in months to years with a sunken scar; may come back, also **in the nose or mouth**", "A simple fly bite itches and does not grow"]],
    ["s", "Weak immunity", ["HIV, steroids, transplant, biologicals, pregnancy", "Spread over the body, to the mucosa; a rare diffuse form covers a whole limb"]],
    ["s", "Also think of", ["Bacteria: impetigo, ecthyma; maggots", "Pyoderma gangrenosum, prurigo, lichen simplex", "**Skin TB, cancer**, sarcoid, fungus"]],
    ["tb", "Samples", ["What", "How"], [["Imprint, slit smear, needle", "Giemsa stain: nucleus **and kinetoplast**"], ["Biopsy from the raised edge", "Imprint, histology, PCR"], ["PCR", "RCDC"], ["Blood test", "Only helpful in mucosal disease"]]]],
  cmp: [["Species", "Not needed to start", "IDSA: find it by PCR, because some species go to the nose and mouth", "Travel to South America: always ask for the species", "diff", ["idsaleish"]]],
  rel: [["cutaneous-leishmaniasis", "Leishmaniasis of the skin"]] },

{ id: "cltreat", pg: "22–26", pdf: 32, t: "Skin sore: treatment",
  one: ["Few and small: **local treatment**. Many, large, on the face or joints, or weak immunity: **medicine for the whole body**."],
  b: [
    ["tb", "Simple or complex?", ["Simple", "Complex"], [["No mucosa", "Nodules under the skin; cord"], ["One or a few", "Over 4, of over 1 cm"], ["Under 1 cm", "One of 5 cm or more"], ["Local treatment possible", "Not possible: size, place"], ["Covered skin", "Face, ears, eyelids, lips; fingers, toes, joints, genitals"], ["Healthy immunity", "Weak immunity"], ["Heals by itself", "Local treatment failed; diffuse, disseminated, recidivans"]]],
    ["tb", "Local treatment", ["Way", "How"], [
      ["**Cold** (liquid nitrogen)", "10 seconds, 2–3 times freeze and thaw, with 1–2 mm healthy edge; weekly, up to 6 weeks. With injections: 1 time only"],
      ["**Heat**", "Local anaesthesia, 30 seconds each field, with 1–2 mm edge; 1 session, up to 3 (added: 50 °C)"],
      ["**Stibogluconate into the edge**", "0.5–2 mL of 100 mg/mL every 3–7 days, up to 3 weeks; with or without cold"],
      ["**Paromomycin** ointment", "Twice a day 10 days, pause 10, again 10. Cream 15%: once a day 20 days. Only on open sores, not with cold"]]],
    ["red", "Not here", ["Cold, heat: **eyelids, tip of the nose, lips, mucosa, cartilage, over nerves**", "Injection: **face**, many sores"]],
    ["dose", "Whole body", [
      ["Fluconazole", [["Dose", "200–400 mg once a day, 6 weeks"]], "With or without cold."],
      ["Ketoconazole", [["Dose", "600 mg once a day, 28 days"]], "See the warning below."],
      ["Stibogluconate", [["Dose", "20 mg/kg a day, 10–20 days"]], "ECG, lipase, liver."],
      ["Others", [["Dose", "As for kala-azar"]]]]],
    ["s", "Always", ["Clean the wound, treat bacteria", "Decide together with the patient: a small one may heal alone, but treating is wise"]],
    ["s", "Follow-up", ["First 2–3 weeks it may look **worse**", "4–6 weeks: less than half the size", "Look at 2–4 weeks, and at 45–90 days: cure = **skin closed**. No new smear if it heals", "Go on for 6–12 months. Relapse: sore again + parasite", "Pale or dark marks and scars after cold: tell before"]]],
  flag: ["**Page 23** lists “sores on nose, lips, close to the eyes” as a reason **for** local treatment. Page 25 forbids cold, heat and injections exactly there, and table 4 calls the face complex. It must read “**not** on nose, lips, near the eyes”.",
    "Exactly 4 sores fit neither “under 4” nor “over 4”; and simple means under 1 cm in table 4, under 4 cm below it. Decide by the place, the number and the patient.",
    "Ketoconazole tablets can destroy the liver and lengthen the QT time. Many countries no longer allow them for skin disease. Fluconazole is safer."],
  cmp: [["Simple or complex", "IDSA table, without the species", "IDSA adds: species with danger for nose and mouth = complex", "Matters for travellers", "diff", ["idsaleish"]]] },

{ id: "ml", pg: "26–28", pdf: 36, t: "Nose, mouth and throat (mucosal)",
  one: ["Blocked, bleeding nose with destroyed tissue: **biopsy and PCR**, then liposomal amphotericin B. A hoarse voice means danger for the airway."],
  b: [
    ["tb", "How bad?", ["Grade", "Sign"], [["Mild", "Only blocked nose"], ["Moderate", "Pain on swallowing, voice changed"], ["**Severe**", "**Hard to breathe**, voice nearly gone"]]],
    ["s", "Picture", ["Blood, crusts, pain, hole in the septum, deformed nose", "Cheek, palate, throat, larynx, windpipe, genitals", "With, or years after, a skin sore, often half treated; seldom alone", "Looks like **cancer** or granulomatous disease (added: Wegener, TB, leprosy)"]],
    ["s", "Find it", ["Biopsy for histology and PCR; negative does not exclude: repeat", "rK39 and ELISA may help"]],
    ["dose", "Treatment", [["Liposomal amphotericin B", [["Dose", "3 mg/kg a day into the vein, together 20–60 mg/kg"]], "Never only local treatment."], ["Instead", [["Dose", "Miltefosine or amphotericin B deoxycholate, doses as for kala-azar"]]]]],
    ["s", "Follow-up", ["Mouth, and **camera down to the larynx every 3 months for 1 year** or longer", "Relapse is common", "Repair by surgery only 1 year after complete healing"]]],
  cmp: [["Before the first dose", "Not mentioned", "IDSA: examine the larynx first; swelling at the start may close the airway: hospital, steroid ready", "Severe case: with ENT and anaesthesia", "adds", ["idsaleish"]]] },

{ id: "sae", pg: "28–29, 66–69", pdf: 38, t: "Serious side effects",
  one: ["Serious = death, danger to life, hospital, lasting damage, or malformed child. **Report each one.**"],
  b: [
    ["s", "Where", ["National or nearest regional pharmacovigilance centre, form for suspected reactions", "Patient card and case register", "WHO form (annex 14) for these medicines"]],
    ["s", "The form asks", ["Patient, centre, weight, HIV, pregnancy and month", "What, from when to when, how severe, how it ended", "Every medicine: dose, dates, what was changed, did it help?", "Tests; brand, **batch number**, expiry"]],
    ["s", "Remember", ["Severe (strong) is not the same as serious (result)"]]] },

{ id: "surveil", pg: "30–33", pdf: 40, t: "After a case: search around the house",
  one: ["One case → within **1 month** visit all houses within **100 m or 50 houses**. Then a camp each year for 3 years."],
  b: [
    ["do", "One case found", ["Hospital reports to the programme and NEWARS", "Team visits: fever over 2 weeks, big spleen, pale, spots, sores, nose; rK39; list (form 2)", "Sand fly search within **500 m**", "Fly found and infected here: spray within 500 m", "Yearly camp for up to 3 years: old patients for PKDL, neighbours, talk; doctor, skin doctor, laboratory"]],
    ["s", "Why not search everywhere?", ["300–400 houses for one case"]],
    ["tb", "Districts, judged each year", ["Name", "Means"], [["Endemic", "Whole cycle proved (fly + parasite + local case), and a local case in the last 10 years"], ["Doubtful", "Local case in 10 years but cycle not proved; or cycle proved and no case in 10 years"], ["Not endemic", "Older cases only; or at risk (fly, surroundings); or never a local case"]]],
    ["s", "Aims", ["VL and PKDL: trend, follow each patient, reach the goal", "CL: is **rising** in Bhutan; no goal, but scars and shame count"]]],
  cmp: [["Goal", "Under 1 per 10,000 in each district, under 1% die, by 2026", "The same in the regional plan; WHO map to 2030", "One case more counts in a small district", "same", ["kalasea"]]] },

{ id: "fly", pg: "34–38, 64–65", pdf: 44, t: "The sand fly, and how to keep it away",
  one: ["Tiny, weak flier: **25 m far, under 2 m high**. It rests in damp cracks of the ground floor and the cattle shed, and bites after dusk."],
  b: [
    ["tb", "Know the fly", ["What", "Fact"], [["Look", "2.5 mm, pale brown, hairy, hops"], ["Life", "Egg, 4 larvae, pupa, adult; breeds in dark damp soil 20–50 m from the house, under cattle troughs"], ["Season", "Monsoon and after; humidity 75–85%"], ["Bhutan", "6 Phlebotomus species. Not found in the southern plains, where malaria spraying is done"], ["Who bites", "Only the female"]]],
    ["s", "Protect yourself", ["**Net treated with insecticide**; the fly passes a normal net (added)", "Long sleeves and trousers after dusk; repellent; coil", "Fan at night"]],
    ["s", "House", ["Animals away from the house; dung and droppings away, clean weekly", "**Plaster the cracks up to 6 feet**", "Whitewash before, **not after**, spraying (6 months)", "Rubbish far away"]],
    ["s", "Tell the village", ["Fever over 2 weeks: come", "Medicine is free and works; finish it", "Why the spraying"]],
    ["tb", "Catch it (5 houses: the patient’s and 4 more)", ["Way", "When"], [["CDC light trap", "Whole night"], ["Oiled board 25 × 20 cm", "Whole night"], ["Resting on walls", "6–8 in the morning"], ["On cattle, on people", "7 to 12 at night"]]],
    ["s", "Light trap", ["Ask the family; place before dusk, near the ground or a wall, in sleeping rooms, sheds, forest edge; one inside, one outside", "Dry ice brings more; keep the battery dry", "Morning: tie the net, take it off, **then** disconnect", "Ethyl acetate 5 minutes, sort in damp air, 80% alcohol, label, charge"]]] },

{ id: "irs", pg: "37, 56–63", pdf: 68, t: "Spraying the houses",
  one: ["Only after a **confirmed local case and sand flies found**. All houses, ground floors, cattle sheds and hen houses within 500 m, 2 rounds in 2 years one after the other."],
  b: [
    ["s", "Before", ["Map, count houses, sheds, rooms", "Tell the date and why; **cover the food**", "No plaster or whitewash for 6 months after", "Outer walls and big poultry farms: no"]],
    ["tb", "What (WHO list)", ["Insecticide", "g per m²", "Works, months"], [["**Cyfluthrin 10% WP (used in Bhutan)**", "0.025", "3–5"], ["Alphacypermethrin", "0.03", "2–3"], ["Cypermethrin, permethrin", "0.5", "2–3"], ["Deltamethrin", "0.05", "2–3 or more"], ["Lambda-cyhalothrin", "0.025–0.05", "2–3"], ["DDT", "2", "3. **No longer used in Bhutan**"]]],
    ["s", "Mix", ["100 g in 8 litres, 125 g in 10 litres", "One 10-litre pump = **3 houses** (malaria: 5), because ground floor and shed are added", "Example: 30 houses ÷ 3 × 125 g = **1.25 kg** a round"]],
    ["s", "Team", ["3–5 sprayers and 1 supervisor; training just before", "3 pumps, 2 spare fan nozzles, 3 buckets, measuring cup, cloth, register, marker, tools", "Each: **gloves, goggles, cap, apron, boots, soap**"]],
    ["s", "Every evening", ["Rinse pump, filter, hose; dry the tank", "Nozzle with water and a soft brush, **never wire**", "Write houses done, locked, refused; amount used"]],
    ["red", "Poison", ["Locked, dry, aired store with a danger sign; no food near, no children", "Oldest first; expired only after a test by the programme", "Mix for one day only. **Never into a river, pond, well**: into a pit, covered", "Bags: never use again; give back to the supervisor", "No eating, drinking, smoking"]]],
  flag: ["Amount: 100 g of the 10% powder in 8 litres holds 10 g. With the usual 40 mL per m² this covers 200 m² and gives **0.05 g per m²**, twice the 0.025 g in the table. Ask the programme before you mix."] },

{ id: "rk39", pg: "42–44", pdf: 52, t: "How to do the rK39 test",
  one: ["One drop of blood, buffer, **read at exactly 10 minutes**. A faint line counts as positive."],
  b: [
    ["do", "Steps", ["Check the date; open the pouch only now (use within 1 hour)", "Clean the finger, new lancet, **do not squeeze**", "One drop on the pad at the bottom", "Strip into a tube, end down", "2–3 drops of buffer on the pad", "Read at **10 minutes**, not before, not later"]],
    ["tb", "Read", ["Lines", "Result"], [["Test + control", "**Positive**, also if faint"], ["Only control", "Negative: does not exclude VL"], ["No control line", "Invalid: repeat"]]],
    ["s", "Good and bad", ["Positive in 95–100% of patients with kala-azar, mostly in PKDL", "Not for relapse, not to prove cure", "HIV: may be negative. Skin leishmaniasis: may be false positive"]],
    ["s", "Store", ["20–30 °C, **never freeze**; heat spoils it"]]],
  flag: ["Page 43 wants the result at exactly 10 minutes, page 44 speaks of 10–20. Follow the leaflet in the box."] },

{ id: "samples", pg: "45–53", pdf: 55, t: "Taking and sending samples",
  one: ["Marrow first. **Spleen puncture only in a trained centre**, needle in for less than a second. Always with the RCDC form (page 52)."],
  b: [
    ["tb", "What to send to RCDC", ["Sample", "How", "Keep"], [["Serum (ELISA)", "3 mL blood in a plain tube, separate", "–20 °C"], ["Blood spots", "4 spots of 100 µL on Whatman paper, dry over 1 hour, zip bag", "Room"], ["Marrow, spleen (PCR)", "0.5 mL in EDTA, or paper", "2–8 °C, send soon"], ["Fluid from the sore (PCR)", "Clean, 0.7 mL salt water flat into the skin, draw back, sterile tube", "4 °C"], ["Any, over 2 hours on the way", "On ice, +4 °C; do not freeze and thaw", "Culture: room temperature, within 6–8 hours"]]],
    ["do", "Bone marrow", ["Hip, breastbone or shin (small child)", "Clean, local anaesthesia, needle with stylet until the resistance goes", "Suck, smear thin, 0.5 mL in EDTA", "Dry dressing, watch 1 hour"]],
    ["red", "Careful or not at all", ["Haemoglobin under 5, prothrombin over 5 seconds longer than control, platelets under 40,000", "Spleen: **also not** with bleeding, jaundice, pregnancy, or if it can hardly be felt"]],
    ["do", "Spleen (trained doctor only)", ["21-gauge needle, 5 mL syringe, 2–4 cm under the ribs, over the middle of the spleen, 45° upwards", "Plunger at 1 mL, **in and out the same way in under 1 second**", "Slide; the rest in EDTA", "Watch 12 hours: pulse and pressure every 30 minutes for 4 hours, then hourly for 6"]],
    ["do", "Slit skin smear", ["70% alcohol 3 minutes", "0.1–0.5 mL lignocaine with adrenaline; **finger and toe without**", "Pinch, take off the crust, wipe blood", "Scrape edge and centre firmly, 3 slides, half covered", "Dry, methanol 2 dips, Giemsa 1:20 for 20 minutes, rinse", "Read 20 minutes (1000 fields). Positive: **2 or more** with nucleus, kinetoplast and membrane"]],
    ["tb", "How many parasites (×10 eye, ×100 oil)", ["Grade", "Number"], [["6+", "Over 100 in a field"], ["5+", "10–100 in a field"], ["4+", "1–10 in a field"], ["3+", "1–10 in 10 fields"], ["2+", "1–10 in 100 fields"], ["1+", "1–10 in 1000 fields"], ["0", "None in 1000"]]]],
  flag: ["Page 47: the limits for haemoglobin, clotting and platelets stand under bone marrow. In WHO texts they belong to the **spleen** puncture. Keep them for both.",
    "Page 47: “jaundice, is pregnant **and** the spleen is barely palpable”. One of them is enough. And “midway between the edges of the **skin**” must be: of the **spleen**."] },

{ id: "forms", pg: "54–57", pdf: 64, t: "Forms",
  one: ["Four forms, all to the Vector-borne Disease Control Programme, Gelephu; plus NEWARS."],
  b: [["tb", "Which?", ["Form", "For"], [["1 Case (page 54)", "Patient, travel, fever, spleen, skin, HIV, rK39, parasites, treatment, **state at 12 months**"], ["2 Search (page 55)", "Everyone seen around the case"], ["3 Fly and spraying (page 56)", "Species, houses, sheds"], ["4 Daily spraying (page 57)", "Insecticide, rooms, locked, refused"]]]] }
];

const { PDF, P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/leish.pdf", 10);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}, <a href="#/fdb/amphotericin-b">amphotericin B</a>, <a href="#/fdb/miltefosine">miltefosine</a>, <a href="#/fdb/paromomycin">paromomycin</a>.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "leish", title: "Leishmaniasis (kala-azar): Bhutan guideline 2023", pdf: PDF, topics,
subtitle: "Kala-azar, PKDL, skin and mucosal leishmaniasis; tests, treatment, search around a case, sand fly control",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["kala-azar", "cutaneous-leishmaniasis", "splenomegaly-approach", "leprosy", "hiv-adult", "malaria-adult"],
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fever over 2 weeks with a big spleen, or a skin sore that does not heal: think of the sand fly. This page keeps the whole content of the 2023 guideline and compares it with WHO, including the <b>WHO update of July 2026</b>. Lines with “Added” are not in the booklet.</p>
<div class="glance">
<div><h4>Suspect</h4><p>Fever over 2 weeks, spleen, thin, pale.</p></div>
<div><h4>First illness</h4><p>rK39 strip, 10 minutes.</p></div>
<div><h4>Second illness</h4><p>PCR. The strip stays positive for years.</p></div>
<div><h4>Treat</h4><p>Liposomal amphotericin B.</p></div>
<div><h4>Pregnant</h4><p>Never miltefosine.</p></div>
<div><h4>Test also</h4><p>HIV, TB, hepatitis B and C.</p></div>
<div><h4>Follow</h4><p>1 year. Look at the skin.</p></div>
<div><h4>Report</h4><p>Programme and NEWARS; search 50 houses.</p></div>
</div>
${chart("Which form is it?", [d("What do you see?"), a, b([["Fever over 2 weeks, big spleen", e("Kala-azar? rK39, refer")], ["Many pale spots or nodules, feeling normal", s("PKDL? Slit skin smear, PCR")], ["Painless sore, hard edge", s("Skin form? Smear, biopsy, PCR")], ["Nose blocked, bleeding, hoarse", e("Mucosal form? ENT, biopsy, PCR")]]), a, s("All: HIV and TB test"), a, ok("Confirm, treat, report, follow for 1 year")])}` },
top("situation"),
top("suspect"),
top("confirm", chart("Kala-azar: from suspicion to diagnosis", [s("Endemic area + fever over 2 weeks, big spleen, weight loss"), a, d("Had leishmaniasis before?"), a, b([["No", s("rK39 or microscope"), b([["Positive", ok("Treat as NEW case. ELISA and PCR go to RCDC")], ["Negative", s("ELISA and PCR at RCDC"), b([["Positive", ok("NEW case")], ["Negative", s("Look for another cause")]])]])], ["Yes", s("ELISA and PCR at RCDC, not rK39"), b([["Positive", e("Treat as RELAPSE")], ["Negative", d("Still a strong suspicion?"), b([["Yes", e("Treat as RELAPSE")], ["No", s("Another cause")]])]])]]), a, s("Report every case: programme and NEWARS")])),
top("treat", chart("Kala-azar: choosing the medicine", [s("Confirmed. HIV test, pregnancy test, kidney, liver, potassium, ECG"), a, d("Which patient?"), a, b([["Healthy immunity", ok("Liposomal amphotericin B: 10 mg/kg once, or 3 mg/kg × 7")], ["Pregnant, breastfeeding", e("Liposomal amphotericin B. No miltefosine, no stibogluconate")], ["HIV", s("Liposomal amphotericin B 5 mg/kg × 6 + miltefosine 14 days")], ["Kidney, liver, heart disease", s("Liposomal amphotericin B, controls often")], ["Treated before", s("Another medicine, or both together")]]), a, d("Liposomal form not there?"), b([["Refer", ok("To a hospital that has it")], ["Cannot refer", s("Miltefosine 28 days, not in pregnancy")]])]), drugs(["fluconazole", "fluconazole"], ["paracetamol", "paracetamol"]) + calc("egfrcalc", "Calculator: kidney function")),
top("special"),
top("vlfollow", chart("After the treatment", [s("End of treatment, or day 15"), a, d("No fever, spleen smaller, eats or gains weight?"), a, b([["Yes", ok("Initial cure. Visit at 6 and 12 months")], ["No", e("Failure: other infection, HIV, TB? Change the medicine")]]), a, d("In the year after"), a, b([["Well", ok("6 months: final cure")], ["Fever, spleen again", e("PCR or parasite: relapse")], ["New skin spots", s("PKDL: smear, PCR")]])])),
top("pkdl"),
top("cl"),
top("cltreat", chart("Skin sore: local or whole body?", [s("Parasite found"), a, d("Nose, mouth or throat?"), b([["Yes", e("Mucosal: amphotericin")], ["No", d("Face, joint, genital, 5 cm or more, over 4, weak immunity?"), b([["Yes", e("Complex: whole body")], ["No", ok("Local: cold, heat, injection, paromomycin")]])]]), a, s("45–90 days: closed?"), b([["Yes", ok("Follow 6–12 months")], ["No", e("Whole body treatment; look again for cancer, TB")]])])),
top("ml"),
top("sae"),
top("surveil", chart("One case: what the district does", [s("Case reported"), a, s("Within 1 month: 100 m or 50 houses, people"), a, s("Within 500 m: sand flies, 5 houses"), a, d("Infected here, and flies found?"), b([["Yes", e("Spray all houses and sheds within 500 m; again next year")], ["No", s("Nets, cleaning, talk")]]), a, ok("Camp once a year for up to 3 years")])),
top("fly"),
top("irs"),
top("rk39"),
top("samples"),
top("forms"),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The 2023 guideline follows WHO closely for kala-azar. The large difference is new: in July 2026 WHO changed the treatment of PKDL to shorter regimens with liposomal amphotericin B.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "What carries leishmaniasis?", "The female sand fly, Phlebotomus.")}
${qa("Student", "Where in the body does the parasite live?", "In macrophages: spleen, liver, bone marrow.")}
${qa("Student", "What does kala-azar mean?", "Black fever: the skin turns dark late in the illness.")}
${qa("Student", "Why is rK39 no good in a relapse?", "It finds antibodies, and they stay for years after cure.")}
${qa("Student", "PKDL or leprosy: one quick test?", "Feeling. Leprosy is numb, PKDL is not.")}
${qa("Student", "Why must PKDL be treated if it does no harm?", "The skin is full of parasites. Flies take them to others.")}
${qa("Student", "Why does a normal mosquito net not help enough?", "The fly is so small that it slips through. The net must be treated with insecticide.")}
${qa("Intern", "The control line is missing.", "Invalid. Repeat with a new strip.")}
${qa("Intern", "Kala-azar and many neutrophils?", "Does not fit. Look for pneumonia, ear infection, sepsis.")}
${qa("Intern", "What do you check during amphotericin B?", "Temperature, pressure, potassium, magnesium, creatinine, blood count. Salt water before, if the heart allows.")}
${qa("Intern", "When will the fever go?", "In about 2 weeks. The spleen needs a month or more.")}
${qa("Intern", "Slit smear on a finger: which anaesthetic?", "Lignocaine without adrenaline.")}
${qa("Doctor", "Age 60, creatinine 180. Page 14 advises normal amphotericin.", "The list on page 14 is misplaced: it belongs to stibogluconate. Give the liposomal form with water and controls.")}
${qa("Doctor", "Three sores on the lip and nose tip. Freeze them?", "No. Page 23 is misprinted. Face and lips are complex: look into the nose, then treat the whole body with the specialist.")}
${qa("Doctor", "PKDL in 2026: 12 weeks of miltefosine?", "That is the 2023 text. WHO 2026 advises liposomal amphotericin B 20 mg/kg in 5 doses, alone or with 3 weeks of miltefosine. Ask the programme.")}
${qa("Doctor", "Miltefosine for week 7, now the eye is red and sees badly.", "Stop, eye doctor at once, report. Change to amphotericin.")}
${qa("Case", "Man, 30 years, Mongar, fever for 5 weeks, spleen 8 cm, Hb 7, platelets 60,000. Malaria negative.", O(["rK39; HIV, TB, hepatitis B and C", "Positive: refer; ELISA and PCR to RCDC", "Creatinine, potassium, liver, ECG", "Liposomal amphotericin B 10 mg/kg once, or 3 mg/kg × 7", "Report: form 1, NEWARS; 50 houses within a month", "Day 15, 6 months, 12 months"]))}
${qa("Case", "Woman, 24 years, 10 weeks pregnant, kala-azar.", O(["Liposomal amphotericin B", "No miltefosine, no stibogluconate", "Untreated she may lose the child, and her life", "Baby: examine for infection after birth"]))}
${qa("Case", "Man with HIV, CD4 60, treated for kala-azar 8 months ago. Fever and spleen again.", O(["rK39 says nothing: marrow and PCR", "Look for TB too", "Liposomal amphotericin B 5 mg/kg × 6 + miltefosine 14 days", "HIV treatment: does he take it, does it work?", "PCR at the end; prevention of relapse with the specialist"]))}
${qa("Case", "Boy, 12 years, painless sore of 2 cm on the forearm for 3 months, two courses of antibiotics.", O(["Hard raised edge: smear from the edge, biopsy, PCR", "Think of skin TB and fungus", "Look into nose and mouth", "One small sore away from the joint: cold weekly, or injection into the edge", "After 2–3 weeks it may look worse; closed by day 90?", "Follow for 6–12 months"]))}` },
refs("leish", ["kalasea", "whovl26", "whovlhiv", "pkdltrial", "idsaleish", "impavido"])
]});
})();
