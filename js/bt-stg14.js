/* Bhutan Standard Treatment Guidelines, 5th edition 2024, chapter 14 (Ear, nose, throat), pages 313 to 325. Our own summary; PDF page = printed + 23 */
(function () {
const topics = [
{ id: "exam", pg: "313–316", pdf: 336, t: "Questions and examination",
  one: ["**One side only = look harder.** One ear deaf, one nostril blocked or bleeding, hoarse over 2 weeks, lump in the neck: refer."],
  b: [
    ["tb", "What to look for", ["Part", "Look and ask", "Danger"], [
      ["**Nose**", "Nostril, wall between, bleeding, one or both sides. Comes and goes with sneezing and itching: allergy. Pressure in cheeks or forehead, light fever: sinusitis. Smell lost or bad", "One side blocked or bleeding, face pain or swelling, double sight: **tumour**"],
      ["**Ear**", "Light, outside, canal, discharge: wax, pus, blood, water. Noise with spinning and deafness: Ménière. Spinning on turning: BPPV", "**One side deaf.** Foul smell: **cholesteatoma**, maggots, foreign body. Noise like the **pulse on one side**: vessel tumour"],
      ["**Throat**", "How long hoarse? After a cold or shouting it goes away. Acid from the stomach? Anaemia, HIV show in the mouth", "**Hoarse over 2 weeks**: cancer of the larynx. Lump, slime, discomfort: cancer of the throat"],
      ["**Neck, face**", "Weight loss, night sweat: TB, lymphoma, HIV", "**Every lump**: doctor or ENT. Face not equal or swollen: refer"]]],
    ["red", "Two injuries that need a cut the same day", ["**Blood under the skin of the nose wall** (soft red swelling on both sides): otherwise the nose sinks in", "**Blood in the ear shell**: otherwise cauliflower ear"]]],
  cmp: [["Sudden deafness of one ear", "“Look further”", "**Emergency**: hearing test, steroid within days (best under 2 weeks)", "Do not call it wax without looking", "adds", ["aaossnhl"]], ["Hoarse", "Over 2 weeks: cancer?", "Look at the larynx at the latest after 4 weeks; at once with smoking, lump, blood, noisy breath", "", "diff", ["aaohoarse"]]],
  rel: [["sudden-sensorineural-hearing-loss", "Sudden deafness"], ["neck-lump-adult", "Lump in the neck"], ["vertigo-adult", "Spinning"], ["laryngeal-cancer", "Cancer of the larynx"]] },
{ id: "externa", pg: "316–317", pdf: 339, t: "Infected ear canal (otitis externa)",
  one: ["**Hurts when you pull the ear.** Clean it, drops, keep dry. Diabetes and terrible pain: infection of the skull bone."],
  b: [["s", "Why", ["Pseudomonas, Staphylococcus, skin disease, picking the ear"]], ["do", "Do", ["Clean under good light: suck, dry with cotton, take out wax or object.", "Chloramphenicol 1% ointment.", "Clean again after 1 to 2 days if not better.", "Severe: amoxicillin 500 mg 3 times a day, 7 to 10 days; allergy: co-trimoxazole.", "No water, no sticks in the ear."]]],
  cmp: [["Medicine", "Chloramphenicol; amoxicillin when severe", "**Drops** (ciprofloxacin, or acetic acid, with steroid) 7 days. Tablets only when it spreads", "Amoxicillin does not work on Pseudomonas", "diff", ["aaooe"]], ["Diabetes, old, weak immunity", "Not mentioned", "Pain at night, weak face: **necrotising**; ciprofloxacin for weeks, scan, refer", "", "adds", ["aaooe"]]],
  rel: [["otitis-adult", "Ear infection"]] },
{ id: "wax", pg: "317–318", pdf: 340, t: "Ear wax (impacted cerumen)",
  one: ["Deaf without pain. **Soften 5 to 7 days, then rinse with body-warm water.** Never with a hole in the drum or discharge before."],
  b: [["do", "Do", ["Warm (not hot) cooking oil, or hydrogen peroxide diluted by half, some drops for 5 to 7 days.", "Water at body heat, jet along the **roof** of the canal."]], ["red", "Do not rinse", ["**Discharge from this ear at any time before**"]]],
  cmp: [["More reasons not to rinse", "Discharge before", "Also: hole or operation, tube, **only hearing ear**, infected canal, object in it", "Cold or hot water makes them spin", "adds", ["aaowax"]]],
  rel: [["earwax-impaction", "Ear wax"]] },
{ id: "media", pg: "318–319", pdf: 341, t: "Middle ear infection (acute otitis media)",
  one: ["Child with fever holds the ear, cries. **Pain relief for all.** Amoxicillin by age and severity. **Swelling behind the ear: hospital.**"],
  b: [
    ["s", "Why", ["After a cold: virus 30 to 70%, bacteria 55% (pneumococcus, Haemophilus, Moraxella), both 15%"]],
    ["s", "Signs", ["Pain, fever, pus; small children: vomiting, diarrhoea, seizure. Bad smell: cholesteatoma"]],
    ["do", "Do", ["Dry with a twist of cotton or paper **3 times a day**; nothing else inside while it runs, no water.", "**Amoxicillin** 500 mg 3 times a day, child 15 mg/kg 3 times a day, **7 to 10 days**.", "or Co-trimoxazole: child 8 mg/kg trimethoprim a day in 2 doses.", "Salt water drops in the nose, paracetamol 3 days."]],
    ["ref", "Refer", ["Deaf; **red swelling behind the ear** (mastoiditis)", "Stiff neck; headache, squint, weak on one side (abscess in the head)"]]],
  cmp: [
    ["Who needs antibiotic", "All", "WHO: many do not. **Wait 2 to 3 days** over 2 years without severe signs; at once under 2 years with both ears, discharge, very ill", "Tell when to come back", "diff", ["aware22"]],
    ["Dose, child", "45 mg/kg a day", "**80 to 90 mg/kg a day**, 5 days", "", "diff", ["aware22"]],
    ["Discharge over 2 weeks", "Not separate", "Chronic: dry and **ciprofloxacin drops**, no tablets", "Test hearing; TB?", "adds", ["aware22"]]],
  flag: ["Co-trimoxazole for adults is printed as 160/800 mg **every 6 hours**. The usual is **every 12 hours**: probably a misprint."],
  rel: [["otitis-child", "Ear infection, children"], ["acute-mastoiditis", "Mastoiditis"], ["chronic-suppurative-otitis-media", "Ear that runs for long"]] },
{ id: "foreign", pg: "319–320, 322–323", pdf: 342, t: "Object in ear or nose (foreign body)",
  one: ["**Button battery: take out now, it burns within hours.** One try with a hook, child held well. No forceps for round things."],
  b: [
    ["tb", "Compare", ["Ear", "Nose"], [["Pain, itching", "**One nostril** runs, foul or bloody; bad breath"], ["**No water, no oil**: seeds swell", "Blunt hook behind it, pull"], ["Hook behind it, turn, pull", "Not possible: refer"]]],
    ["s", "Both", ["Wrap the child in a cloth", "Forceps push it deeper", "Not easy: refer, general anaesthesia"]]],
  cmp: [["Living insect in the ear", "Not mentioned", "**Kill it first** with oil or lidocaine, then take it out (drum must be whole)", "The exception to “no oil”", "adds", ["msdent"]], ["Nose", "Hook", "**Mother’s kiss**: blow into the mouth, other nostril closed", "Works in about 6 of 10, no pain", "adds", ["msdent"]], ["Battery", "Nose: emergency", "Also in the ear; **never rinse or drop** anything in", "Two magnets: also an emergency", "adds", ["msdent"]]],
  flag: ["The hook from a paper clip can tear the drum. Use a proper hook and light, or refer."],
  rel: [["ent-foreignbody", "Objects in ear, nose, throat"]] },
{ id: "bleed", pg: "320–322", pdf: 343, t: "Nose bleed (epistaxis)",
  one: ["**Sit, lean forward, pinch the soft part 10 minutes without looking.** Then pack. Blood down the throat, warfarin, shock: hospital."],
  b: [
    ["s", "Where and why", ["Mostly at the front (Little’s area); cold dry months", "Finger, dry skin, bent wall, tumour", "Blood disease, **high pressure**, liver, kidney, alcohol, aspirin, clopidogrel, warfarin"]],
    ["do", "Do", ["Sit up, head forward, measure pressure; do not blow.", "Front or back?", "**Pinch 10 minutes.**", "Gauze with Vaseline into the nose, cotton in front, 10 minutes.", "Still bleeding: refer.", "Pack: antibiotic (book), out after **2 to 3 days** at the latest."]],
    ["s", "Later", ["Treat high pressure. Vaseline in the nose against dry skin"]]],
  cmp: [["Before the pack", "Pinch", "Also **oxymetazoline** drops, tranexamic acid on cotton, **touch the vessel with silver nitrate** (one side only)", "", "adds", ["aaonose"]], ["Antibiotic with a pack", "Always", "Not for all; for weak immunity or long packs", "Watch for fever, rash, shock", "diff", ["aaonose"]], ["Boy of 10 to 20, one side, again and again", "Tumour named", "**Angiofibroma: never take a sample**", "ENT", "adds", ["aaonose"]]],
  rel: [["epistaxis-adult", "Nose bleed"], ["epistaxis-child", "Nose bleed, children"]] },
{ id: "throat", pg: "323–325", pdf: 346, t: "Sore throat (pharyngitis, tonsillitis)",
  one: ["Cough and cold: virus, no antibiotic. **Pus, fever, tender nodes, no cough: streptococcus.** Cannot open the mouth, drools: hospital."],
  b: [
    ["tb", "Compare", ["Virus", "Bacteria (streptococcus)"], [["Little fever, cold; red or normal, **no spots**", "**High fever**, ill, dry, big nodes in the neck, **pus on the tonsils**"], ["**No antibiotic**", "**Amoxicillin** 500 mg 3 times a day, child 15 mg/kg 3 times a day, 7 to 10 days"]]],
    ["s", "Both", ["Gargle: 1 teaspoon salt in a glass of warm water, 2 to 3 times a day", "Paracetamol or ibuprofen, drink. See again in 2 to 3 days"]],
    ["ref", "Refer", ["**Abscess** beside the tonsil or deep in the neck", "Tonsillitis **7 times in 1 year, 5 a year for 2 years, or 3 a year for 3 years**: take the tonsils out"]]],
  cmp: [
    ["Who gets antibiotic", "By the look", "**Centor**: fever, pus, tender front nodes, no cough. 0 to 2: none; 3 to 4: think of it, test", "", "adds", ["aware22"]],
    ["How long", "7 to 10 days", "5 days is enough where rheumatic fever is rare; **10 days** where it is common", "Rheumatic fever still exists in the Himalaya: 10 days", "same", ["aware22"]],
    ["Grey membrane; rash after amoxicillin", "Not mentioned", "**Diphtheria**; glandular fever (EBV)", "Look at the whole throat", "adds", ["whodiph"]]],
  rel: [["tonsillopharyngitis", "Sore throat"], ["peritonsillar-abscess", "Abscess beside the tonsil"], ["deep-neck-infection", "Deep neck infection"], ["epiglottitis", "Epiglottitis"]] }
];
const { P, L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit("pdf/bt/stg.pdf", 23);
const calc = (id, t) => `<h4>${t}</h4><div class="calc" data-calc="${id}"></div>`;
const drugs = (...l) => `<p>Medicines: ${l.map(x => dr(x[0], x[1])).join(", ")}.</p>`;
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
CDG_BT.chapter({ g: "stg14", title: "Ear, nose and throat: STG 2024, chapter 14", pdf: "pdf/bt/stg.pdf", topics,
subtitle: "Danger signs, ear infection, wax, objects, nose bleed and sore throat, compared with WHO and the American ENT guidelines",
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026", related: ["otitis-child", "epistaxis-adult", "tonsillopharyngitis", "ent-foreignbody"],
sections: [
{ id: "glance", title: "At a glance", html: `
<div class="glance">
<div><h4>Button battery</h4><p>Out now.</p></div>
<div><h4>Drools, noisy breath, sits forward</h4><p>Airway: do not look in the throat; hospital.</p></div>
<div><h4>Swelling behind the ear</h4><p>Mastoiditis: IV antibiotic, refer.</p></div>
<div><h4>One ear suddenly deaf</h4><p>Steroid within days.</p></div>
<div><h4>Nose bleeds</h4><p>Forward, pinch 10 minutes.</p></div>
<div><h4>Blow on nose or ear, soft swelling</h4><p>Empty the blood today.</p></div>
<div><h4>Hoarse over 2 weeks, lump in the neck</h4><p>Refer.</p></div>
<div><h4>Cough with sore throat</h4><p>Virus, no antibiotic.</p></div>
</div>
${chart("Painful ear", [e("Swelling behind the ear, weak face, stiff neck, very ill? Hospital"), a, d("Hurts when you pull the ear?"), a, b([
 ["Yes", d("Diabetes, terrible pain at night?"), b([["Yes", e("Necrotising infection: refer")], ["No", s("Canal infected: clean, drops, dry")]])],
 ["No", d("Drum"), b([["Red, bulging, or pus", s("Middle ear: pain relief, amoxicillin by age")], ["Normal", s("Teeth, jaw, throat, nodes, shingles; smoker: cancer of the throat")], ["Not seen", s("Wax or object: take out carefully")]])]])])}` },
top("exam"),
top("externa", "", drugs(["amoxicillin", "amoxicillin"], ["cotrimoxazole", "co-trimoxazole"], ["ciprofloxacin", "ciprofloxacin"])),
top("wax", "", calc("earwaxplan", "Calculator: ear wax")),
top("media", "", drugs(["amoxicillin", "amoxicillin"], ["coamoxiclav", "co-amoxiclav"], ["paracetamol", "paracetamol"], ["ceftriaxone", "ceftriaxone"])),
top("foreign"),
top("bleed", chart("Nose bleed", [e("Shock? Line, blood, group. Gloves, glasses"), a, s("Sit, forward, pinch the soft part 10 to 15 minutes, spit out"), a, d("Stopped?"), a, b([
 ["Stopped", ok("Vaseline, no picking, no hot drinks for a day; look at pressure and medicines")],
 ["Goes on", d("Do you see the point?"), b([["Seen", s("Numb it, silver nitrate, one side")], ["Not seen", s("Tranexamic acid or oxymetazoline on cotton, then pack")]]), a, d("Stopped now?"), b([["Stopped", s("Pack out after 2 to 3 days")], ["Blood in the throat", e("From behind: balloon, blood, INR, refer")]])]])]), drugs(["tranexamic_acid", "tranexamic acid"]) + calc("epistaxisplan", "Calculator: nose bleed")),
top("throat", chart("Sore throat", [e("Noisy breath, drools, cannot open the mouth, neck swollen? Airway, hospital"), a, d("Grey membrane?"), a, b([["Yes", e("Diphtheria: antitoxin, isolate, report")], ["No", s("Count: fever over 38, pus, tender nodes in front, no cough; under 15 years +1, over 45 years −1"), a, d("Points"), b([["0 to 2", ok("Virus: gargle, paracetamol")], ["3 or more", s("Test or amoxicillin, 10 days")]])]]), a, s("Not better in 3 days: abscess, glandular fever, HIV, gonorrhoea")]), drugs(["amoxicillin", "amoxicillin"], ["paracetamol", "paracetamol"], ["ibuprofen", "ibuprofen"]) + calc("centor", "Calculator: Centor points")),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The American ENT guidelines were not read in full for this page; the list of references says what was read.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Canal or middle ear: which hurts on pulling?", "The canal.")}
${qa("Student", "Where does the nose mostly bleed?", "At the front of the wall between, Little’s area.")}
${qa("Student", "The four Centor points?", "Fever, pus, tender front nodes, no cough.")}
${qa("Student", "Weber goes to the deaf ear?", "The sound is blocked (wax, fluid). To the good ear: the nerve is ill.")}
${qa("Intern", "Head back in a nose bleed?", "No. Blood runs into stomach and lung.")}
${qa("Intern", "Dry bean in the ear. Rinse?", "No, it swells. Hook, or refer.")}
${qa("Intern", "Child, one nostril stinks for 3 weeks?", "Object in the nose until excluded. Battery?")}
${qa("Intern", "Rash on amoxicillin for sore throat?", "Often glandular fever, not real allergy. No contact sport: the spleen.")}
${qa("Doctor", "Diabetic, 70, ear pain at night for weeks, face hangs?", "Necrotising infection of the canal. Culture, ESR, CT, ciprofloxacin, refer.")}
${qa("Doctor", "Adult, water behind the drum of one ear, lump in the neck?", "Look behind the nose: cancer of the nasopharynx.")}
${qa("Doctor", "Spinning for seconds when turning in bed?", "BPPV: Dix-Hallpike, then Epley. No long tablets.")}
${qa("Case", "3 years, 39 °C, cries at night, drum red and bulging, plays by day.", O(["Middle ear infection.", "Paracetamol or ibuprofen by weight.", "Not severe, over 2 years: wait 2 to 3 days with a plan, or amoxicillin.", "Amoxicillin 40 to 45 mg/kg twice a day, 5 days.", "Swelling behind the ear, sleepy: back at once.", "Hearing after 3 months."]))}
${qa("Case", "Man of 66, warfarin, nose bleeds for 1 hour, 178/96.", O(["Sit forward, pinch 15 minutes, line, INR, haemoglobin.", "Tranexamic acid on cotton, then pack.", "Pressure: calm and stop the bleeding first, no fast lowering.", "INR high: correct by the bleeding.", "Blood in the throat: balloon, refer."]))}
${qa("Case", "Woman of 19, sore throat 5 days, now one side, voice like a hot potato, mouth opens 2 cm.", O(["Abscess beside the tonsil.", "Airway safe?", "Needle or cut by ENT; pus proves it.", "Benzylpenicillin + metronidazole or co-amoxiclav IV.", "Neck swollen or chest pain: CT, deep infection."]))}` },
refs("stg14", ["aaossnhl", "aaohoarse", "aaooe", "aaowax", "aware22", "msdent", "aaonose", "whodiph"])
]});
})();
