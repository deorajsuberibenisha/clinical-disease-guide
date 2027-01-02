/* Regional nerve blocks in the emergency department — NEW (batch N-248, 22 Dec 2026). Related: hipfx-adult, local-anaesthetic-toxicity, wrist-fractures, rib-fractures, dental-emergency-procedures, procedural-sedation, acute-postoperative-pain, pain-assessment, compartment-adult, spinal-anaesthesia. Sources (search summaries): RCEM best practice — Fascia iliaca block in the ED (October 2025 update): FIB should be available and performed in EDs as part of routine pain management for hip fractures; evidence supportive but not conclusive; RCEM safety alert on FIB risks; RCT (PMC6604210): FIB may add little when pain already low after prehospital morphine. Maximum doses checked 2 Jan 2027: Bhutan formulary 2016 and 2022, RCEM Bier block guideline 2017, prilocaine 1% product sheet. Other blocks, landmarks and LAST management (AAGBI 2010/2020 lipid regimen) recalled, marked. Calculator: lamaxcalc. */
registerPage({
id: "emergency-nerve-blocks",
title: "Regional nerve blocks in the emergency department",
subtitle: "Regional anaesthesia gives excellent analgesia and reduces opioid use, especially in older adults. Common ED blocks: Fascia iliaca compartment block (FICB): hip or femoral neck and femoral shaft fractures. RCEM 2025: should be available and performed in EDs as part of routine hip fracture analgesia; evidence of benefit is supportive but not conclusive. Landmark (2 cm below the junction of the lateral and middle thirds of the inguinal ligament, \"double pop\") or ultrasound-guided; Femoral nerve block; PENG block (pericapsular nerve group: hip); Digital (ring) block: finger or toe injuries, nail procedures. Lidocaine with adrenaline is safe in healthy digits; Haematoma block: distal radius fracture reduction; Intravenous regional anaesthesia (Bier block, prilocaine): forearm fracture reduction; Serratus anterior or erector spinae plane blocks: rib fractures; Dental and facial blocks (inferior alveolar, infraorbital, supraorbital); Local anaesthetic maximum doses (approximate): Lidocaine 3 mg/kg plain (never above 200 mg), 7 mg/kg with adrenaline (never above 500 mg); Bupivacaine or levobupivacaine 2 mg/kg (2.5 with adrenaline), never above 150 mg; Prilocaine 6 mg/kg (never above 400 mg) for a nerve block or the skin, but only 3 mg/kg of plain 0.5% for a Bier block; Use lean body weight in obesity, and reduce doses in older, frail, hepatic or cardiac patients. Safety: Consent; check for allergy, anticoagulation (relative for superficial compressible sites), infection at site, and neurovascular status (document before the block: compartment syndrome risk); Aspirate before injecting and inject incrementally; Monitor for at least 30 minutes; Lipid emulsion available; LAST (local anaesthetic systemic toxicity): perioral tingling, tinnitus, agitation, seizures, arrhythmia, cardiac arrest. Stop injecting, call for help, manage the airway; Benzodiazepine for seizures; 20% lipid emulsion: 1.5 mL/kg bolus, then infusion 15 mL/kg/h (AAGBI); Prolonged CPR;",
age: "Adults", specs: ["emerg","ortho"],
keywords: ["fascia iliaca block","hip fracture nerve block ED","femoral nerve block","PENG block","digital ring block","haematoma block distal radius","Bier block prilocaine","serratus anterior plane block rib fractures","local anaesthetic maximum dose","lidocaine 3 mg/kg 7 mg/kg","LAST lipid emulsion","RCEM fascia iliaca"],
related: ["hipfx-adult","local-anaesthetic-toxicity","wrist-fractures","rib-fractures","dental-emergency-procedures","procedural-sedation","acute-postoperative-pain","pain-assessment","compartment-adult","spinal-anaesthesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Fascia iliaca block for every hip fracture in ED (RCEM); digital, haematoma and Bier blocks for common procedures; calculate the maximum local anaesthetic dose (lidocaine 3 mg/kg, never above 200 mg; with adrenaline 7 mg/kg, never above 500 mg; bupivacaine 2 mg/kg, never above 150 mg); document neurovascular status first; aspirate, inject slowly, monitor, and have lipid emulsion ready for LAST.${r(1,2,3,4)}</p>
<div class="glance">
<div><h4>Hip fracture</h4><p>FICB.</p></div>
<div><h4>Finger</h4><p>Digital block.</p></div>
<div><h4>Wrist</h4><p>Haematoma/Bier.</p></div>
<div><h4>Lidocaine</h4><p>Plain 3 mg/kg, max 200 mg. With adrenaline 7 mg/kg, max 500 mg.</p></div>
<div><h4>Bupivacaine</h4><p>2 mg/kg, max 150 mg.</p></div>
<div><h4>LAST</h4><p>20% lipid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Landmark fascia iliaca block needs only a blunt needle and bupivacaine/lidocaine — feasible in district hospitals for older adults with hip fractures before transfer; ensure lipid emulsion is stocked where blocks are done ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Opioid-sparing analgesia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sodium channel blockade interrupts nerve conduction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>FICB vs PENG for hip fracture; landmark vs ultrasound.${r(1,2)}</p>
<p><b>Plain lidocaine limit.</b> The Bhutan formulary gives 3 mg/kg (2016) and no more than 200 mg for an adult (2022).${r(4)} The United States label allows 4.5 mg/kg, up to 300 mg.${r(5)} This app uses the lower Bhutan limit: 3 mg/kg, never above 200 mg. The nerve block table in the 2022 formulary lists larger amounts for some big blocks; leave those to an anaesthetist.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain scores, neurovascular status, weight, comorbidity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Systemic analgesia vs regional technique.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight; coagulation if deep block on anticoagulants.</li></ul>
` },

{ id: "staging", title: "LA dose calculator", html: `
${tbl(["Drug", "Most per kg", "Never above", "60 kg adult"], [["Lidocaine plain", "3 mg/kg", "200 mg", "3 × 60 = 180 mg = 9 mL of 2%"],["Lidocaine with adrenaline", "7 mg/kg", "500 mg", "7 × 60 = 420 mg = 21 mL of 2%"],["Bupivacaine or levobupivacaine", "2 mg/kg (2.5 with adrenaline)", "150 mg", "2 × 60 = 120 mg = 24 mL of 0.5%"],["Prilocaine, nerve block or skin", "6 mg/kg", "400 mg", "6 × 60 = 360 mg = 36 mL of 1%"],["Prilocaine, Bier block only", "3 mg/kg of plain 0.5%", "240 mg (the RCEM table stops at 80 kg)", "3 × 60 = 180 mg = 36 mL of 0.5%"]])}
<p>Sources: lidocaine and bupivacaine ${r(4)}; prilocaine ${r(6,7,8)}. For a Bier block use a solution with no adrenaline and no preservative, and never bupivacaine. If there is no prilocaine, RCEM accepts plain 0.5% lidocaine 3 mg/kg, never above 200 mg (40 mL).${r(6)}</p>
<p>Enter weight and drug: the tool calculates the maximum safe volume.</p>
<div class="calc" data-calc="lamaxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Block with monitoring.${r(1)}</li><li>LAST protocol.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bupivacaine")}; lidocaine; prilocaine (Bier); ${dr("lipid_emulsion")}; ${dr("midazolam")} (LAST seizures).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: reduce opioid delirium.</li><li>Anticoagulated: superficial blocks acceptable.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hip fracture, 85, delirium risk", "FICB early"],["Tingling lips, then seizure after block", "LAST — stop, benzodiazepine, lipid"],["Tibial fracture, considering block", "Caution — may mask compartment syndrome"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>LAST, nerve injury, haematoma, infection, masked compartment syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess pain and neurovascular status.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Painful injury", [F.s("Block suitable?"), F.a, F.d("Within max dose, monitored?"), F.b([["Yes", F.e("Perform block, observe 30 min")], ["No", F.e("Systemic analgesia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Exceeding max dose", "LAST", "Calculate"],["No neuro check before", "Missed injury", "Document"],["No lipid available", "Death", "Stock it"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lidocaine max plain?", "3 mg/kg, never above 200 mg.")}
${qa("Intern/MO", "Hip fracture block?", "Fascia iliaca.")}
${qa("Specialist", "LAST lipid bolus?", "1.5 mL/kg 20%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCEM best practice: Fascia iliaca block in the ED (Oct 2025) (via search summary). <a href="https://rcem.ac.uk/wp-content/uploads/2025/12/RCEM-Best-Practice_FIB-in-ED_Oct2025update.pdf" target="_blank" rel="noopener">RCEM</a></li>
<li id="ref-2">Fascia iliaca block in the ED for hip fracture — RCT (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6604210/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">AAGBI. Management of severe local anaesthetic toxicity (recalled). <a href="https://anaesthetists.org/Home/Resources-publications/Guidelines/Management-of-severe-local-anaesthetic-toxicity" target="_blank" rel="noopener">AAGBI</a></li>
<li id="ref-4">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (lignocaine, bupivacaine: highest doses in mg) and 2016 edition (highest doses per kg).</li>
<li id="ref-5">Lidocaine hydrochloride injection, United States label. <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b2dd84e-cee8-4e58-d494-395a65a353a0" target="_blank" rel="noopener">DailyMed</a></li>
<li id="ref-6">Royal College of Emergency Medicine. Intravenous regional anaesthesia for distal forearm fractures (Bier's block), revised November 2017. <a href="https://rcem.ac.uk/wp-content/uploads/2024/04/Intravenous_Regional_Anaesthesia_for_Distal_Forearm_Fractures_Biers_Block_v1.pdf" target="_blank" rel="noopener">RCEM</a></li>
<li id="ref-7">Prilocaine hydrochloride 1% injection, United Kingdom product sheet (most for a healthy adult: 400 mg). <a href="https://www.medicines.org.uk/emc/product/870/smpc" target="_blank" rel="noopener">emc</a></li>
<li id="ref-8">Royal College of Emergency Medicine. Summary of complications with prilocaine for IVRA, 2017 (6 mg/kg; 400 mg). <a href="https://rcem.ac.uk/wp-content/uploads/2021/11/Summary_of_Complications_With_Prilocaine_for_IVRA_2017.pdf" target="_blank" rel="noopener">RCEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["FICB recommendation, evidence", "<span class='warn'>Search summary</span>", "RCEM 2025"],["Highest doses of lidocaine, bupivacaine and prilocaine", "<span class='pass'>Checked</span>", "Bhutan formulary, RCEM, product sheets; 2.5 mg/kg of bupivacaine with adrenaline is below the 3 mg/kg in the 2016 formulary"],["Block techniques, LAST", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lamaxcalc"]], "qc")}
` }
]
});
