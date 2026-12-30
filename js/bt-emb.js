/* Bhutan guidelines: Emergency Medicine clinical guideline booklet, first edition 2018, 21 chapters, each its own PDF on the website of the Ministry. Topics: js/bt-emb-1.js to bt-emb-3.js. Our own summary; page numbers are those of each chapter. */
(function () {
const topics = window.CDG_EMB;
const U = "https://moh.gov.bt/wp-content/uploads/2025/01/Chapter-", SRC = Object.fromEntries(Object.entries({"1": "1-Clinical-Decision-Making", "2": "2-Emergency-Patient-Assessment", "3A": "3A-Adult-Resus", "3B": "3B-Neonatal-Resus", "3C": "3C-Pediatric-Resus", "4": "4-Respiratory-Emergencies", "5": "5-Cardiovascular-Emergencies", "6": "6-Approach-to-Patient-in-Shock", "7": "7-Orthopedic-Emergencies", "8A": "8A-Neonatal-Emergencies", "8B": "8B-Pediatric-Emergencies", "9": "9-OBSGYNE-Emergenciies", "10": "10-Environmental-Emergencies", "11": "11-Surgical-and-non-surgical-emergencies", "12": "12-ENT-Emergencies", "13": "13-Eye-Emergencies", "14": "14-Forensic-Emergencies", "15": "15-Dermatological-Emergencies", "16": "16-Psychiatric-Emerfgencies", "17": "17-Radiology-in-Emergencies", "18": "18-Dental-Emergencies", "19": "19-Practical-Anesthesia", "20": "20-Acute-Pain-Management-in-Emergency", "21": "21-Ambulance-and-Helicopter-services"}).map(([k, v]) => [k, U + v + ".pdf"]));
const { L, O, s, e, d, ok, a, b, chart, refs } = CDG_BT.kit(SRC["1"], 0);
const top = (id, pre, post) => ({ top: id, pre: pre || "", post: post || "" });
const go = (id, t) => `<a href="#/bt/emb/${id}">${t}</a>`;
CDG_BT.chapter({ g: "emb", title: "Emergency medicine: clinical guideline booklet", subtitle: "Every emergency from the first minute to the ambulance: adults, children, newborns, pregnancy", pdf: SRC["1"], src: SRC, topics,
updated: "28 December 2026", review: "December 2027", evidenceTo: "December 2026",
related: ["anaphylaxis-adult", "anaphylaxis-child"], keywords: "emergency medicine booklet casualty resuscitation CPR trauma poison burns shock newborn child ambulance helicopter 112 BEAR",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The booklet of 2018 has 21 chapters. All are written here in short steps. Where newer guidance has changed the treatment, a comparison stands under the topic.</p>
<div class="glance">
<div><h4>Help</h4><p>Ambulance, helicopter, advice: <b>112</b>. ${go("move", "How to call")}</p></div>
<div><h4>First 5 minutes</h4><p>Airway, breathing, circulation, brain, whole body. ${go("assess", "ABCDE")}</p></div>
<div><h4>No breath, no pulse</h4><p>${go("bls", "Adult")}, ${go("cbls", "child")}, ${go("nrp", "newborn")}</p></div>
<div><h4>Allergic shock</h4><p>Adrenaline <b>0.5 mg into the thigh</b>, child 0.01 mg/kg.</p></div>
</div>
<div class="btg bt-in"><h3>What is in front of you?</h3><div class="bt-tw"><table><thead><tr><th scope="col">Problem</th><th scope="col">Go to</th></tr></thead><tbody>
${[["Cannot breathe", ["breath", "Adult"], ["childresp", "Child"], ["neoresp", "Newborn"]], ["Chest pain, pulse wrong", ["chestpain", "Chest pain"], ["ecgread", "Read the ECG"], ["rhythm", "Too slow, too fast"]], ["Low pressure", ["shock", "Shock"], ["childshock", "Child in shock"]], ["Injury", ["trauma", "Chest, belly, pelvis"], ["head", "Head"], ["spine", "Spine"], ["ortho", "Bones"], ["burnw", "Burns, wounds"], ["fast", "FAST"]], ["Seizure", ["childfit", "Child"], ["eclamp", "Pregnant"], ["neohie", "Newborn"]], ["Poison, bite, height, cold", ["poison", "Poison"], ["sting", "Sting, snake"], ["mushalt", "Mushroom, height"], ["coldheat", "Cold, heat, drowning"]], ["Belly", ["belly", "Belly pain"], ["childdry", "Child with diarrhoea"]], ["Birth", ["labour", "Labour"], ["ppheb", "Bleeding after birth"], ["birth", "The baby"], ["earlypreg", "Early bleeding"]], ["Eye, ear, tooth, skin", ["eye", "Eye"], ["nose", "Ear, nose, throat"], ["teeth", "Tooth, jaw"], ["skin", "Skin"], ["skin2", "Bad drug rash, blisters"]], ["Mind, assault", ["mind", "Excited, suicidal"], ["forensic", "Sexual assault"]], ["Before you cut or pull", ["pain", "Pain"], ["sedate", "Ketamine"], ["block", "Local anaesthetic"]]].map(([n, ...l]) => `<tr><th scope="row">${n}</th><td>${l.map(x => go(x[0], x[1])).join(", ")}</td></tr>`).join("")}
</tbody></table></div></div>
${chart("The first five minutes", [s("Safe place, gloves, call for help"), a, d("Answers? Breathes? Pulse?"), a, b([["No pulse", e("Press the chest now, defibrillator")], ["Pulse, no breath", e("Bag and mask")], ["Both there", s("A, B, C, D, E: treat each before the next")]]), a, ok("Glucose, oxygen, line, monitor. Then the story, then 112")])}` },
...topics.map(t => ({ top: t.id })),
{ id: "compare", title: "Bhutan compared with international guidelines", html: `<p>The booklet is from 2018. The way of thinking still holds; the points below have changed since.</p><!--cmp-->` },
{ id: "qa", title: "Questions and answers", html: `
${qa("Student", "Why ABCDE in this order?", "What kills first is treated first: no air kills in minutes, bleeding in minutes to hours.")}
${qa("Student", "Why must a pneumothorax under tension not wait for the X-ray?", "The heart gets no blood back. Signs are enough: needle first.")}
${qa("Student", "1% lignocaine: how many mg in 10 mL?", "1% is 10 mg in 1 mL, so 100 mg.")}
${qa("Intern", "FAST shows no fluid but the pulse is 130. Is it safe?", "No. FAST needs at least 200 mL and does not see behind the belly. Look for chest, pelvis, thigh; repeat; CT if stable.")}
${qa("Intern", "Neck X-ray stops at C6. Good enough?", "No. It must show down to the top of T1. Pull the shoulders, swimmer’s view, or CT.")}
${qa("Intern", "Finger of a 50 kg person: how much without adrenaline?", "At most 2 mL on each side. The limit for the whole body would be 200 mg = 20 mL of 1%.")}
${qa("Doctor", "Adult, severe pain after a fracture, 54 kg: morphine?", "2 mg by vein every 5 minutes, until the pain is 3 or less. Stop with fewer than 10 breaths a minute or when sleepy. Splint at the same time.")}
${qa("Doctor", "Painful red skin and blisters, sore mouth, 12 days after starting carbamazepine.", "SJS or TEN. Stop it now and for ever, count the loose skin, SCORTEN, eyes, warm room, burns or intensive care.")}
${qa("Case", "Child of 8, front tooth in the hand, 20 minutes ago.", O(["Adult tooth: front ones come from about 6 to 7 years", "Hold the crown, rinse, push it back, bite on a cloth", "Cannot: into milk, dentist now", "Tetanus"]))}
${qa("Case", "Young man excited, shouts, sweats, 38.9 °C, pulse 140.", O(["This is the body until proved otherwise: glucose, oxygen, pressure, pupils", "Infection of the brain, withdrawal, poison, heat", "One calm voice, helpers", "Lorazepam or diazepam rather than two antipsychotics", "Cool, fluid, ECG, blood tests"]))}` },
{ ...refs("emb", [...new Set(topics.flatMap(t => (t.cmp || []).flatMap(c => c[5] || [])))]), html: "" }
]});
// every chapter is its own PDF, so the reference section lists them all
const p = CDG_BT.chapters.emb, r = p.sections[p.sections.length - 1], NAME = {"1": "Clinical decisions", "2": "Patient assessment", "3A": "Adult resuscitation", "3B": "Newborn resuscitation", "3C": "Child resuscitation", "4": "Breathing", "5": "Heart", "6": "Shock", "7": "Bones", "8A": "Newborns", "8B": "Children", "9": "Pregnancy and women", "10": "Environment and poisons", "11": "Surgical emergencies", "12": "Ear, nose, throat", "13": "Eye", "14": "Forensic", "15": "Skin", "16": "Psychiatry", "17": "X-ray and ultrasound", "18": "Teeth", "19": "Anaesthesia", "20": "Pain", "21": "Ambulance and helicopter"}, R = CDG_BTL.refs;
r.html = `<h3>The original, chapter by chapter</h3><ul>${Object.keys(SRC).map(k => `<li><a href="${SRC[k]}" target="_blank" rel="noopener">Chapter ${k}: ${NAME[k]} (PDF)</a></li>`).join("")}</ul><p>These PDFs open from the website of the Ministry of Health and need internet.</p><h3>References</h3><ol><li id="ref-1">Ministry of Health, Bhutan. Emergency Medicine clinical guideline booklet. First edition, 2018.</li>${[...new Set(topics.flatMap(t => (t.cmp || []).flatMap(c => c[5] || [])))].map((k, i) => `<li id="ref-${i + 2}">${R[k][2] || R[k][0]} <a href="${R[k][1]}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ol><p class="foot">This is a summary in our own words. If it differs from the original, follow the original, except for the errors marked in each section.</p>`;
})();
