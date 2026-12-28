/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 17 (Dental), pages 414 to 431. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "ache", pg: "414–415", pdf: 437, t: "Toothache",
  one: ["Pain relief now, **dentist for the cause**. Swollen face, fever, **cannot open the mouth, cannot swallow, floor of the mouth hard: hospital at once.**"],
  b: [
    ["s", "From the tooth", ["Decay, gum disease or pocket, wisdom tooth coming or stuck, abscess", "Cracked, broken, worn tooth; lost filling; after taking a tooth out"]],
    ["s", "Not from the tooth", ["Soft tissue infection, food stuck, **sinus**"]],
    ["s", "Signs", ["Sharp, throbbing or constant; cannot touch or chew; bad taste or breath; no sleep", "Swelling, fever, headache. Can spread into **jaw and neck**"]],
    ["dose", "Treatment", [["Amoxicillin, **only if infected**", [["Adult", "250–500 mg every 8 hours, 5 days"]]], ["Paracetamol", [["As needed", "250–1000 mg"]]]]],
    ["s", "Also", ["Warm salt water, cold compress for swelling, **dentist or dental hygienist**"]]],
  cmp: [
    ["Antibiotic", "When infected", "The same: **not for pain alone**; only with fever, spreading swelling or weak immunity. The tooth must be opened or taken out", "Antibiotic without a dentist only delays", "same", ["adaab19"]],
    ["Pain relief", "Paracetamol", "**Ibuprofen 400 mg with paracetamol** works better than either", "Not with ulcer, bad kidneys, late pregnancy", "adds", ["adaab19"]],
    ["Spreading infection", "Cellulitis named", "**Ludwig’s angina**: floor of the mouth hard, tongue up, drools: airway first, IV antibiotic, surgeon", "", "adds", ["aware22"]],
    ["Pain in the left lower jaw on effort", "Not mentioned", "Heart: ECG", "", "adds", []]],
  rel: [["toothache", "Toothache"], ["pulpitis-periapical", "Inflamed pulp and abscess"], ["impacted-teeth-pericoronitis", "Wisdom tooth"], ["dental-caries", "Tooth decay"]] },
{ id: "teeth", pg: "415–417", pdf: 438, t: "Teething",
  one: ["From 5 to 8 months: sore gums, drools, chews. **High fever or a sick child is never “only teeth”.** No numbing gels."],
  b: [
    ["s", "Signs", ["Red sore gums, cross, sleeps badly, drools, rash around the mouth, **slightly** warm, diarrhoea (book)"]],
    ["s", "Do", ["Rub the gum with a clean finger in wet gauze; teething ring", "Paracetamol syrup 125 mg/5 mL when needed; clean the mouth; dental checks"]],
    ["red", "Gels with benzocaine or lidocaine", ["Dangerous for babies when swallowed"]],
    ["ref", "Come back", ["Fever, diarrhoea, anything unusual"]]],
  cmp: [
    ["Diarrhoea and fever", "Listed as signs, and also as a reason to come back", "**Teething does not cause fever of 38 °C or more, nor real diarrhoea**: look for ear, urine, blood infection, water loss", "", "diff", ["aapteeth"]],
    ["Paracetamol", "No dose", "**15 mg/kg**, at most 4 times a day", "8 kg: about 5 mL of 125 mg/5 mL", "adds", []]],
  flag: ["The book names diarrhoea both as a sign of teething and as “not typical of teething”. The second is right: look for another cause."],
  rel: [["tooth-development-anomalies", "Teeth: development"]] },
{ id: "bleed", pg: "417", pdf: 440, t: "Bleeding after a tooth is taken out",
  one: ["**Bite on a clean gauze for 30 to 45 minutes, without looking.** No rinsing or spitting for 24 hours. Goes on: dentist; blood thinner or bleeding disease?"],
  b: [
    ["do", "At home", ["Firm bite on gauze right over the hole; still bleeding: new gauze.", "Ice in a cloth on the cheek.", "**24 hours: no spitting, no rinsing, no smoking, no alcohol.**", "Head high; no heavy work, no bending.", "Not stopped: dental staff."]]],
  cmp: [
    ["Next step", "Dental staff", "**Tranexamic acid 5% on the gauze**, stitch, gelatine or cellulose sponge", "INR, platelets", "adds", ["sdcepac"]],
    ["Warfarin before the operation", "Not mentioned", "**Do not stop** when INR is under 4; stitch and pack", "A stroke is worse than a bleeding gum", "adds", ["sdcepac"]],
    ["Strong pain on day 2 to 4, empty hole, bad smell", "Not mentioned", "**Dry socket**: rinse, dressing, pain relief; no antibiotic", "", "adds", ["sdcepac"]]],
  rel: [["dental-emergency-procedures", "Dental emergencies"]] },
{ id: "thrush", pg: "418–420", pdf: 441, t: "Thrush (oral candidiasis)",
  one: ["White, **wipes off**, red below. Ask why: HIV, diabetes, steroid, antibiotic, denture. **Pain on swallowing: gullet, tablets.**"],
  b: [
    ["s", "Signs", ["Like cottage cheese on tongue, cheeks, palate; bleeds a little; burning, no taste, cotton feeling", "Cracks in the corners; red under the denture; baby drinks badly"]],
    ["s", "Risk", ["HIV, diabetes, steroid, antibiotic, denture, cancer treatment, poor care of the mouth"]],
    ["dose", "Treatment", [["Nystatin 100,000 IU/mL", [["By mouth", "Every 6 hours, 7–14 days"]]], ["Severe with weak immunity", [["Fluconazole", "150 mg a day, 7 days"], ["or itraconazole", "100–200 mg a day, 7 days"]]]]],
    ["s", "Prevention", ["Clean mouth and denture, little sugar, no needless antibiotic, own cup and spoon, yoghurt"]]],
  cmp: [
    ["Fluconazole", "150 mg a day, 7 days", "**100–200 mg a day, 7–14 days**; gullet 200–400 mg, 14–21 days", "", "same", ["idsacand"]],
    ["HIV", "Risk named", "**Offer the test to every adult without another reason**", "", "adds", ["idsacand"]],
    ["Baby and breast", "Not mentioned", "Treat **mother’s nipples and baby together**", "", "adds", []],
    ["Steroid inhaler", "Not mentioned", "Spacer, rinse the mouth after each use", "", "adds", ["gina"]]],
  rel: [["oral-candidiasis", "Candida in the mouth"]] },
{ id: "aph", pg: "420–421", pdf: 443, t: "Mouth ulcers (aphthae)",
  one: ["Small, round, painful, **yellow-white with a red edge**, gone in 1 to 2 weeks. **Longer than 2 weeks: refer, cancer until excluded.**"],
  b: [
    ["s", "Why", ["Injury, stress, hormones, virus, bacteria, sour or hot food, too little iron, folate, B vitamins; immune system"]],
    ["s", "Signs", ["Burns 1–2 days before; cheek, gum, tongue; pain on eating, bad breath, nodes, fever"]],
    ["s", "Do", ["Steroid or NSAID on the ulcer; vitamin B, C, zinc, folate, iron", "Mouthwash without alcohol, nothing sour or hot, less stress"]],
    ["red", "Steroid on the ulcer", ["**Not with a virus (herpes)**"]],
    ["ref", "Refer", ["Over **2 weeks**, fever, bad swallowing, swollen glands"]]],
  cmp: [
    ["Tests when they come back", "Supplements", "**Blood count, ferritin, folate, B12**; coeliac disease; HIV", "Give what is missing", "adds", []],
    ["With ulcers of genitals and red eyes", "Not mentioned", "**Behçet’s disease**: refer", "", "adds", []],
    ["Medicine as the cause", "Not mentioned", "**Methotrexate** (blood count today!), nicorandil", "", "adds", []]],
  rel: [["recurrent-aphthous-stomatitis", "Mouth ulcers that come back"], ["oral-lesions", "Changes in the mouth"]] },
{ id: "pre", pg: "422–425", pdf: 445, t: "Before cancer: white patch, red patch, stiff mouth (OSMF)",
  one: ["White patch that **does not wipe off** = leukoplakia. **Red velvet patch = the most dangerous.** Doma, betel nut: mouth opens less and less. All: stop the habit, sample, refer."],
  b: [
    ["tb", "Compare", ["", "Leukoplakia", "Erythroplakia", "Submucous fibrosis (OSMF)"], [
      ["Signs", "White or grey, flat or rough, **does not hurt**; the commonest. Thick with red parts: worse", "**Red velvet**, no injury; older people; rare", "**Mouth opens less**, white stiff mucosa, burns with spicy food, ulcers, dry; voice, swallowing"],
      ["Why", "Tobacco, alcohol, sharp teeth or denture, long inflammation", "The same", "**Betel nut and quid**, tobacco; spicy food, HPV, poor food, immune"],
      ["Do", "Vitamins A, C, B, iron; **refer**", "**Refer**", "Vitamins, iron; stop; exercises to open the mouth; **refer**"]]],
    ["s", "Also", ["Oral lichen planus counts too", "Look into your own mouth every month; regular dental check"]]],
  cmp: [
    ["Sample", "Refer", "**Biopsy of every** red patch, and white patch over 2 weeks after the cause is removed", "", "adds", ["whooral"]],
    ["Vitamins", "For all", "No proof that they prevent cancer. **High vitamin A: not in pregnancy, not in smokers (beta-carotene)**", "Stopping doma and tobacco is the treatment", "diff", ["whooral"]],
    ["Betel nut", "Cause", "WHO: causes cancer **even without tobacco**", "Doma is a habit of the whole family: ask everybody", "adds", ["whooral"]],
    ["How wide does the mouth open", "Not mentioned", "Measure between the front teeth at each visit; normal over 35 mm", "3 fingers", "adds", []]],
  flag: ["The book says 90% or more of red patches become cancer. Exactly: **in about 90% the first sample already shows cancer or severe change**. The action is the same: sample at once."],
  rel: [["oral-submucous-fibrosis", "OSMF"], ["oral-lesions", "Changes in the mouth"]] },
{ id: "cancer", pg: "425–426", pdf: 448, t: "Cancer of the mouth",
  one: ["**Ulcer, lump, white or red patch over 2 weeks = cancer until the sample says no.** Early it does not hurt. Look under the tongue. Feel the neck."],
  b: [
    ["s", "Risk", ["**Tobacco of any kind, much alcohol**, sun on the lips, HPV, weak immunity"]],
    ["s", "Signs", ["Ulcer over 2 weeks, patch, lump, **bleeds, first without pain**; loose tooth", "Mouth opens badly; chewing, swallowing, spicy food hard; nodes, thinner"]],
    ["s", "Kinds", ["90% squamous cell, about 5% verrucous (**warty**), few glandular"]],
    ["s", "Do", ["Relieve symptoms and **refer**; stop the habit, regular checks"]]],
  cmp: [
    ["How fast", "Refer", "NICE: seen by a specialist **within 2 weeks**", "Stage I: about 8 of 10 alive after 5 years; late: 3 to 4 of 10", "adds", ["nicelung"]],
    ["Antibiotic trial", "Not mentioned", "At most one, and **look again after 2 weeks yourself**", "", "adds", []],
    ["Lump in the neck", "Regional nodes", "Fine needle, not cutting", "", "adds", []]],
  flag: ["The book explains “verrucous” as a vascular malformation. It is a **wart-like form of squamous cancer** that grows slowly."],
  rel: [["oral-cancer", "Oral cancer"]] },
{ id: "trauma", pg: "426–428", pdf: 449, t: "Broken jaw and knocked-out tooth",
  one: ["**Adult tooth out: hold the crown, rinse, put it back NOW.** Not possible: milk. **Never put back a milk tooth.** Broken jaw: airway, bleeding, neck."],
  b: [
    ["tb", "Compare", ["", "Broken jaw", "Tooth knocked out (avulsion)"], [
      ["Signs", "Pain, part moves, bruise, **step in the bone or bite**, joint moves badly, bleeds, bad breathing or swallowing", "Mostly the front teeth; empty bleeding socket, torn lip"],
      ["Do", "Stop bleeding, pain relief, X-ray, stitch soft tissue; **jaw surgeon**", "**Dentist within 20–40 minutes**"]]],
    ["do", "Knocked-out tooth", ["Hold it by the crown, **do not touch or scrub the root**.", "Rinse with saline, put it back gently.", "Not possible: in the patient’s **cheek or under the tongue, in fresh milk**, or saline.", "Amoxicillin 250–500 mg every 8 hours, 5 days; ibuprofen 400 mg every 8 hours, 3–5 days.", "Soft food. Mouth guard for sport."]]],
  cmp: [
    ["Milk teeth", "**Not mentioned**", "**Never put back**: it hurts the adult tooth below", "Adult front teeth come from about 6 to 7 years", "adds", ["iadt20"]],
    ["Time", "20–40 minutes", "Best **within 15 minutes; over 60 minutes dry** the root cells are dead, but put it back all the same", "", "adds", ["iadt20"]],
    ["Best liquid", "Saliva, milk, saline", "**Milk**, special solution, saliva, saline; **water is the last choice**", "Saliva in the cheek: only when awake and not a small child", "same", ["iadt20"]],
    ["Then", "Refer", "Flexible splint about 2 weeks, tetanus, root treatment", "", "adds", ["iadt20"]],
    ["Tooth not found", "Not mentioned", "**Chest X-ray: is it in the lung?**", "", "adds", ["iadt20"]],
    ["Broken jaw through the gum", "Refer", "Open fracture: antibiotic; look for a second break, and at the neck", "Tongue falls back: pull the jaw forward, sit up", "adds", []]],
  rel: [["dental-trauma", "Injured teeth"], ["maxillofacial-fractures", "Fractures of the face"], ["mandibular-dislocation", "Dislocated jaw"]] },
{ id: "tmd", pg: "429–430", pdf: 452, t: "Jaw joint pain (TMD)",
  one: ["Pain in front of the ear, **clicks, worse on chewing**, grinds at night. Explain, rest, heat, exercises: mostly heals. **Over 50 with new headache: arteritis.**"],
  b: [
    ["s", "Why", ["Injury, grinding or clenching, worn joint, bad bite, arthritis, stress"]],
    ["s", "Signs", ["Jaw, ear, temple; also head, face, neck; moves less, stiff muscles, clicks, bad sleep"]],
    ["s", "Do", ["Reassure; warm towel, night guard, exercises, massage", "**Amitriptyline 25 mg at night for 1 month**; helps: 2–4 months more. Otherwise refer"]]],
  cmp: [
    ["First medicine", "Amitriptyline", "Often an NSAID for 1–2 weeks first; amitriptyline start **10 mg**", "Not in old people with heart disease, glaucoma, large prostate", "diff", []],
    ["Night guard", "Yes", "BMJ panel: rather **not**; best are **cognitive behavioural therapy, exercises, and jaw treatment by a therapist**", "For pain over 3 months. A guard still protects teeth that are ground down", "diff", ["bmjtmd"]],
    ["Splints that change the bite for ever, disc operation", "Not mentioned", "**Strongly against**; also no NSAID together with an opioid", "", "adds", ["bmjtmd"]],
    ["Mouth stays open", "Not mentioned", "Dislocated: thumbs on the lower back teeth, down and back", "", "adds", []]],
  rel: [["tmj-joint-disorders", "Jaw joint"]] },
{ id: "care", pg: "430–431", pdf: 453, t: "Pregnancy, children, daily care",
  one: ["**Fluoride paste twice a day, last at night; little sugar; dentist.** Dental treatment in pregnancy is safe and needed."],
  b: [
    ["s", "Pregnancy", ["Gums bleed and grow, a red lump on the gum, acid harms teeth, decay, loose teeth", "Look, explain, clean strictly, **check every 3 months**; fluoride or bicarbonate rinse"]],
    ["tb", "By age", ["Baby", "Child", "Adult"], [[
      "Wipe the gums after each feed. **Never sleep with the bottle.** First visit with the first tooth, at the latest at 1 year",
      "Brush from the **first tooth**. 0–3 years a **smear**, over 3 a **pea** of paste. Parents help. No sweet drinks, thumb, dummy, sippy cup",
      "Soft brush, new every 3 months; **twice a day 2–3 minutes**, paste **1500 ppm fluoride**; floss daily; little sugar between meals; no tobacco; water; check every 6 months"]]]],
  cmp: [
    ["Pregnancy: treatment", "Checks", "Filling, taking out, lidocaine, X-ray with a shield: **safe at any time**, most comfortable in months 4 to 6", "**No ibuprofen from week 20, no doxycycline**", "adds", ["acogoral"]],
    ["Child: fluoride", "Smear, pea", "The same, with **at least 1000 ppm**; varnish twice a year", "Spit, do not rinse", "adds", ["whooral"]],
    ["Vomiting", "Acid harms teeth", "Rinse with bicarbonate, **brush only after 30 minutes**", "", "adds", ["acogoral"]],
    ["Check-up", "Every 6 months", "By risk: every 3 to 24 months", "", "diff", ["nicedent"]]],
  rel: [["fluoride-dental-child", "Fluoride and children"], ["gingival-enlargement", "Gums that grow"], ["dental-caries", "Tooth decay"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg17", title: "Teeth and mouth: STG 2024, chapter 17", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Toothache, knocked-out tooth, mouth ulcers, thrush, early signs of mouth cancer and daily care, compared with international guidance",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["toothache", "dental-trauma", "oral-cancer", "oral-submucous-fibrosis"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Adult tooth knocked out</h4><p>Rinse, back in now, or milk.</p></div>
<div><h4>Milk tooth knocked out</h4><p>Never put back.</p></div>
<div><h4>Floor of the mouth hard, drools</h4><p>Airway in danger: hospital.</p></div>
<div><h4>Ulcer or patch over 2 weeks</h4><p>Cancer until the sample says no.</p></div>
<div><h4>Mouth opens less, betel nut</h4><p>OSMF: stop, refer.</p></div>
<div><h4>Bleeds after extraction</h4><p>Bite on gauze 30–45 minutes.</p></div>
<div><h4>White, wipes off</h4><p>Thrush: why? HIV, sugar.</p></div>
<div><h4>Baby, teeth, 39 °C</h4><p>Not the teeth: look further.</p></div>
</div>
${chart("Toothache or swollen face", [d("Cannot open the mouth or swallow, floor of the mouth hard, noisy breath, eye swollen shut, very ill?"), a, b([
 ["One of these", e("Airway, IV antibiotic, surgeon, now")],
 ["None", d("Swelling or fever?"), b([["Yes", s("Abscess: amoxicillin 5 days, pain relief, dentist today to drain or take out")], ["No", d("What kind of pain?"), b([["Short, cold or sweet", s("Decay: filling")], ["Throbs for long, at night", s("Pulp dying: pain relief, dentist; no antibiotic")], ["On biting", s("Crack or abscess")], ["Several upper teeth, blocked nose", s("Sinus")], ["Days after extraction", s("Dry socket")], ["On effort, left", e("ECG")]])]])]])])}` },
top("ache", "", drugs(["amoxicillin", "amoxicillin"], ["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"], ["metronidazole", "metronidazole"]) + calc("toothrx", "Calculator: toothache")),
top("teeth"),
top("bleed", "", drugs(["tranexamic_acid", "tranexamic acid"])),
top("thrush", "", drugs(["nystatin", "nystatin"], ["fluconazole", "fluconazole"])),
top("aph"),
top("pre", chart("Patch or ulcer in the mouth", [d("Does the white wipe off?"), a, b([["Yes", s("Thrush: treat, look for the reason")], ["No, or red, or an ulcer", d("A clear cause, such as a sharp tooth or a new denture?"), b([["Yes", s("Remove it, look again in 2 weeks"), a, d("Gone?"), b([["Gone", ok("Finished")], ["Still there", e("Sample")]])], ["No cause, red, hard, or lump in the neck", e("Refer now: sample")]])]]), a, s("All: stop tobacco, doma, alcohol")]), calc("osmfstage", "Calculator: stage of OSMF")),
top("cancer", "", calc("oralca", "Calculator: suspicion of mouth cancer")),
top("trauma", chart("Tooth knocked out", [s("Head injury, airway, bleeding first"), a, d("Milk tooth or adult tooth?"), a, b([["Milk tooth", ok("Do not put back. Dentist looks at the rest")], ["Adult tooth", s("Hold the crown, rinse a few seconds, put it in, bite on cloth"), a, d("Possible?"), b([["In place", s("Dentist now: splint about 2 weeks")], ["Not possible", e("In milk, dentist as fast as you can")]]), a, s("Antibiotic, tetanus, soft food, root treatment later")]])]), drugs(["amoxicillin", "amoxicillin"], ["ibuprofen", "ibuprofen"]) + calc("avulsion", "Calculator: knocked-out tooth")),
top("tmd", "", drugs(["amitriptyline", "amitriptyline"]) + calc("tmdcheck", "Tool: jaw joint")),
top("care", "", calc("cariesrisk", "Calculator: risk of tooth decay")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>Most sources were not read in full for this page; the list of references says what was read.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Leukoplakia or thrush?", "Thrush wipes off, leukoplakia does not.")}
${qa("Student", "Most dangerous patch in the mouth?", "The red one: erythroplakia.")}
${qa("Student", "Why hold the tooth by the crown?", "The cells on the root heal the tooth in. Touching kills them.")}
${qa("Student", "How much paste for a child of 2 years and of 5?", "2: a smear. 5: a pea.")}
${qa("Intern", "Throbbing tooth, no swelling, no fever. Amoxicillin?", "No. Pain relief and dentist.")}
${qa("Intern", "Child of 3, front tooth in the hand of the mother. Put back?", "No, milk tooth.")}
${qa("Intern", "Warfarin, INR 2.6, tooth must come out. Stop warfarin?", "No. Stitch, pack, tranexamic acid mouthwash.")}
${qa("Doctor", "Thrush in a man of 30, no medicine?", "HIV test, sugar.")}
${qa("Doctor", "Mouth ulcers and methotrexate?", "Blood count now: bone marrow in danger. Taken daily instead of weekly?")}
${qa("Doctor", "Week 14 of pregnancy, abscess of a molar?", "Treat now: lidocaine, take out or drain, amoxicillin. Waiting is the greater risk.")}
${qa("Case", "Boy of 12, football, upper front tooth out 10 minutes ago, brought in a paper.", O(["Unconscious? Neck? Other injuries?", "Hold the crown, rinse with saline.", "Put it back now, bite on gauze.", "Dentist today: splint.", "Amoxicillin by weight, tetanus, soft food.", "Root treatment within about 2 weeks if the root is closed."]))}
${qa("Case", "Man of 45, chews doma, mouth opens 2 fingers, white stiff cheeks, ulcer on the tongue edge for 6 weeks.", O(["OSMF, and the ulcer is cancer until excluded.", "Feel tongue and neck.", "Refer now for a sample.", "Stop doma and tobacco: offer real help.", "Measure the opening, exercises, food and iron."]))}
${qa("Case", "Man of 38, lower molar pain 5 days, now both sides under the jaw hard, tongue up, voice changed, 39 °C.", O(["Ludwig’s angina: sit up, oxygen, call anaesthesia and surgery.", "Do not lay flat.", "IV: benzylpenicillin + metronidazole, or co-amoxiclav.", "Airway, then drain and take the tooth out.", "Sugar, blood culture."]))}` },
refs("stg17", ["adaab19", "aware22", "aapteeth", "sdcepac", "idsacand", "gina", "whooral", "nicelung", "iadt20", "bmjtmd", "acogoral", "nicedent"])
]});
})();
