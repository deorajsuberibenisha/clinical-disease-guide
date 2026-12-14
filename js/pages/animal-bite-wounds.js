/* Animal and human bite wounds (dog, cat, monkey, human, rodent) — wound care, antibiotics, rabies and tetanus — NEW (batch N-103, 14 Dec 2026).
   Related: rabies-adult, tetanus-adult, wounds, hand-injuries, ssti-adult, ssti-child, child-abuse, snakebite-adult, insect-stings.
   Sources read: Bhutan STG 2024 — no bite-wound section (rabies and snakebite covered elsewhere; burns/wound care general). Merck Manual
   Professional, Human and mammal bites (Jan 2025: hands/face/extremities, fight bites trap bacteria, cat teeth penetrate joints and
   tendons, wound cleaning is the most effective prevention, culture only infected wounds, debride, selective closure — leave open human
   bites, punctures, hand/foot/perineum/genital wounds, deep or inflamed wounds; facial dog bites in children closed with good results;
   delayed primary closure comparable; antibiotic prophylaxis for hand, cat, monkey bites; amoxicillin-clavulanate prophylaxis 3 days,
   treatment 5–7 days, ampicillin-sulbactam inpatients; rodent bites rarely infected; hand splinted in position of function, elevated;
   admission criteria; tetanus prophylaxis). Rabies PEP categories as in the existing rabies-adult chapter (WHO 2018 position).
   Marked: penicillin-allergy regimens, monkey herpes B, closure time cut-offs, Bhutan points (expert/local). No image used. */
registerPage({
id: "animal-bite-wounds",
title: "Animal and human bite wounds",
subtitle: "Dog bites are the commonest animal bites in Bhutan; cat, monkey, rat and human bites are also seen. Every bite needs immediate washing, assessment of rabies and tetanus risk, careful wound care and, for higher-risk wounds, a short course of co-amoxiclav. Hand bites and human 'fight bites' get infected most.",
age: "All ages (children most often bitten on the face)", specs: ["emerg", "surg", "id", "paeds"],
keywords: ["dog bite", "cat bite", "monkey bite", "human bite", "fight bite", "clenched fist injury", "rat bite", "animal bite", "bite wound", "Pasteurella", "Capnocytophaga", "rabies post-exposure prophylaxis", "category III exposure", "co-amoxiclav prophylaxis", "stray dogs"],
related: ["rabies-adult", "tetanus-adult", "wounds", "hand-injuries", "ssti-adult", "ssti-child", "child-abuse", "snakebite-adult", "insect-stings"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>Wash every bite with soap and running water for 15 minutes</b> — thorough cleaning is the most effective way to prevent infection (Merck) and rabies (WHO).${r(1)}${r(2)} Leave open human bites, punctures and hand, foot or genital wounds; facial dog bites can be closed (Merck).${r(1)} Give ${dr("coamoxiclav")} for 3 days to hand, cat, monkey, human and deep bites (Merck).${r(1)} Decide rabies PEP by exposure category, and check tetanus.</p>
<div class="glance">
<div><h4>Wash</h4><p>15 min soap and water.</p></div>
<div><h4>Leave open</h4><p>Hand, puncture, human.</p></div>
<div><h4>Prophylaxis</h4><p>Co-amoxiclav 3 days.</p></div>
<div><h4>Infected</h4><p>5–7 days; admit if hand.</p></div>
<div><h4>Rabies</h4><p>Category II/III → PEP.</p></div>
<div><h4>Tetanus</h4><p>Check every time.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The Bhutan STG 2024 has no separate bite-wound section; rabies PEP follows the national rabies guideline and the existing rabies-adult chapter ${r(3)}. Bhutan has many free-roaming dogs and rabies is endemic in southern dzongkhags bordering India ${LB.loc()}. Intradermal rabies vaccine and equine rabies immunoglobulin (${dr("erig")}) are given free at hospitals and BHUs designated for PEP ${LB.loc()}. ${dr("coamoxiclav")} and ${dr("doxycycline")} are on the NEML ${r(3)}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Types of bite", html: `
${tbl(["Biter", "Features (Merck)", "Main organisms"], [
["Dog", "Commonest; crush and tear; children's faces", "Pasteurella canis, staphylococci, streptococci, anaerobes, Capnocytophaga"],
["Cat", "Long thin teeth puncture joints and tendons — high infection risk", "Pasteurella multocida"],
["Monkey", "Treated as high risk; rabies; macaques carry herpes B " + LB.exp(), "Mixed oral flora"],
["Human (including fight bites)", "Clenched-fist injury over the knuckles; highest risk on the hand", "Eikenella corrodens, anaerobes, streptococci"],
["Rat, squirrel, rabbit", "Rarely infected", "Rat-bite fever (Streptobacillus) rare " + LB.exp()]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Bite to infection (Merck)", [F.e("Teeth inoculate oral flora + crush tissue"), F.a, F.b([["Puncture/hand", F.e("Small hole seals; bacteria trapped in joint or tendon sheath")], ["Fight bite", F.e("Wound moves away from deep injury when fist opens")]]), F.a, F.e("Cellulitis, abscess, septic arthritis, tenosynovitis, osteomyelitis")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "Common practice", "This guide"], [
["Prophylactic antibiotics", "Not routine; many give for hand, cat, monkey bites", "Given to all bites", "Hand, cat, monkey, human, deep, high-risk host only"],
["Primary closure", "Selected fresh, clean, low-risk wounds; face OK", "Avoided for all bites", "Close face and clean limb wounds; leave others open"],
["Waiting for dog observation", "—", "Delay PEP until dog dies", "Start PEP now; stop if dog well at 10 days (WHO)"]])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Which animal, owned or stray, provoked or not, vaccinated, available for observation; time since bite.</li>
<li>Wound: site, depth, crush, punctures; examine hand wounds in the position they were bitten (fist) (Merck) ${r(1)}.</li>
<li>Tendon, nerve, vessel and joint function; signs of infection.</li>
<li>Host: diabetes, asplenia, cirrhosis (Capnocytophaga sepsis), immunosuppression.</li>
<li>Rabies exposure category; tetanus and rabies vaccination history.</li>
<li>Children with repeated or unexplained bites — consider supervision and neglect.</li>
</ul>
` },

{ id: "ddx", title: "Wound categories (rabies, WHO)", html: `
${tbl(["Category", "Exposure", "PEP"], [
["I", "Touching, feeding, licks on intact skin", "None"],
["II", "Nibbling uncovered skin, minor scratch without bleeding", "Vaccine"],
["III", "Bite/scratch breaking skin, licks on broken skin or mucosa, bat contact", "Vaccine + rabies immunoglobulin"]])}
<p>See rabies-adult for schedules ${r(2)}.</p>
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "When"], [
["X-ray", "Hand bites, deep punctures (fracture, tooth fragment, joint air) (Merck)"],
["Wound culture", "Infected wounds only — not fresh ones (Merck)"],
["Blood culture", "Fever, sepsis, asplenia/cirrhosis"],
["HIV, hepatitis B/C", "Human bites with blood exposure " + LB.exp()]])}
` },

{ id: "staging", title: "Bite wound tool", html: `
<p>Choose the animal, site, rabies exposure category and risk factors: the tool gives wound closure, antibiotic, rabies and tetanus advice (Merck; WHO).</p>
<div class="calc" data-calc="bitewound"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Wound (Merck)</h4>
<ul>
<li>Wash with soap and running water 15 min; irrigate with plenty of saline under pressure; debride devitalised tissue ${r(1)}.</li>
<li>Close only fresh, clean, low-risk wounds; facial wounds can be closed (plastic surgery for large ones). Leave open: human bites, punctures, hand/foot/perineal/genital wounds, deep or inflamed wounds; consider delayed closure at 3–5 days ${LB.exp("timing")}.</li>
<li>Hand: splint in position of function, elevate, review in 24 h.</li>
</ul>
<h4>Antibiotics (Merck)</h4>
<ul>
<li>Prophylaxis: ${dr("coamoxiclav")} 3 days for hand, cat, monkey, human, deep/crush bites and high-risk hosts.</li>
<li>Infected: ${dr("coamoxiclav")} 5–7 days; severe/hand/human → admit, IV ${dr("ampicillin")}-sulbactam type cover (or ${dr("ceftriaxone")} + ${dr("metronidazole")} ${LB.exp()}), surgical review.</li>
<li>Penicillin allergy: ${dr("doxycycline")} or ${dr("cotrimoxazole")} plus ${dr("metronidazole")} ${LB.exp()}.</li>
</ul>
<h4>Rabies and tetanus</h4>
<ul>
<li>Rabies PEP by category: ${dr("rabies_vaccine")}; category III add ${dr("erig")} infiltrated into and around the wound (see rabies-adult) ${r(2)}.</li>
<li>Tetanus: ${dr("td_vaccine")}; ${dr("tetanus_ig")} if unvaccinated and dirty wound (see tetanus-adult).</li>
</ul>
<h4>Admit if (Merck)</h4>
<ul><li>Infected human bite or fight bite, moderate/severe infection, loss of function, deep structure damage, unable to follow up.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Dose (adult)", "Note"], [
[dr("coamoxiclav"), "625 mg three times daily (3 days prophylaxis; 5–7 days treatment)", "Children: 25 mg/kg amoxicillin component twice daily " + LB.exp()],
[dr("doxycycline") + " + " + dr("metronidazole"), "100 mg twice daily + 400 mg three times daily", "Penicillin allergy " + LB.exp()],
[dr("ampicillin"), "IV (with sulbactam where available)", "Inpatients (Merck)"],
[dr("rabies_vaccine"), "Per national schedule (intradermal)", "Category II and III"],
[dr("erig"), "40 IU/kg infiltrated", "Category III " + LB.exp()],
[dr("td_vaccine") + " / " + dr("tetanus_ig"), "0.5 mL IM / 250 IU IM", "Per tetanus status"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children", "Face and neck bites, more severe; close facial wounds; consider supervision"],
["Asplenia, cirrhosis, alcohol excess", "Capnocytophaga sepsis after dog bites — prophylaxis and low threshold to admit " + LB.exp()],
["Pregnancy", "Rabies PEP is safe and must not be withheld"],
["Immunosuppressed", "Rabies immunoglobulin for category II too; antibody check " + LB.exp()]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Stray dog bit a child's cheek, bleeding", "Wash, ERIG into wound, vaccine, close face, co-amoxiclav"],
["Cat bite to the hand 12 h ago, swollen", "Infected — X-ray, admit if spreading, antibiotics, splint"],
["Knuckle cut after a fight, 'hit a door'", "Fight bite — explore, leave open, co-amoxiclav; see hand-injuries"],
["Monkey scratched tourist at a temple", "Category III if skin broken — full PEP; consider herpes B advice"],
["Owner's vaccinated dog, minor nibble", "Category II — vaccine; may stop if dog healthy at 10 days"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Wound infection, abscess, cellulitis", "Merck"],
["Septic arthritis, tenosynovitis, osteomyelitis", "Merck"],
["Capnocytophaga sepsis", "Merck"],
["Rabies (fatal once symptomatic)", "WHO"],
["Tetanus", "Merck"],
["Scarring, psychological trauma in children", LB.exp()]])}` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Review high-risk and hand wounds at 24–48 h (Merck).</li><li>Complete the rabies vaccine schedule — missed doses are common ${LB.loc()}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bite wound", [F.s("Wash 15 min; assess"), F.a, F.d("Rabies category?"), F.a, F.b([["I", F.e("No PEP")], ["II", F.e("Vaccine")], ["III", F.e("Vaccine + RIG")]]), F.a, F.d("High-risk wound?"), F.a, F.b([["Yes", F.e("Leave open; co-amoxiclav 3 days")], ["No", F.e("Close if clean; no antibiotic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["No washing before referral", "Rabies and infection risk", "Wash at first contact"],
["Suturing a hand puncture", "Trapped infection", "Leave open"],
["Delaying PEP to watch the dog", "Rabies is fatal", "Start now"],
["RIG only intramuscularly", "Wound not protected", "Infiltrate into the wound"],
["Forgetting tetanus", "Preventable death", "Check every bite"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most important step to prevent infection after a bite?", "Thorough wound cleaning and irrigation (Merck).")}
${qa("Student", "Which bites have the highest infection risk?", "Cat bites and human bites to the hand (Merck).")}
${qa("Intern/MO", "How long is antibiotic prophylaxis?", "3 days of amoxicillin-clavulanate (Merck).")}
${qa("Intern/MO", "Rabies category III management?", "Wound washing, vaccine and rabies immunoglobulin infiltrated into the wound.")}
${qa("Specialist", "Which patients are at risk of Capnocytophaga sepsis?", "Asplenia, cirrhosis/alcohol misuse, immunosuppression.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Human and mammal bites (Jan 2025). <a href="https://www.merckmanuals.com/professional/injuries-poisoning/bites-and-stings/human-and-mammal-bites" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">World Health Organization. Rabies vaccines: WHO position paper, 2018 (exposure categories, PEP) — as summarised in the rabies-adult chapter.</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024; National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Searched</span>", "No bite section; drugs listed"],
["Merck human and mammal bites", "<span class='pass'>Read directly</span>", "Closure, antibiotics, admission"],
["WHO rabies categories", "<span class='pass'>Cross-checked</span>", "With rabies-adult chapter"],
["Allergy regimens, herpes B, timings, Bhutan rabies programme", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "bitewound"]], "qc")}` }
]
});
