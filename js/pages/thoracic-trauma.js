/* Chest trauma — NEW (batch N-148, 22 Dec 2026, session fac334e4). Sources (search summaries): Tintinalli summary (SESLHD — blunt thoracic injury 25% of injury deaths; evacuate large haemothorax; thoracotomy if > 1 L initially); RCEM Learning thoracic trauma (low SpO₂ early, hypotension late in tension; finger thoracostomy better than needle in peri-arrest; massive haemothorax > 1500 mL or one-third blood volume; eFAST to separate tamponade); LITFL ATOM-FC (airway, tension, open, massive haemothorax, flail, cardiac tamponade; massive haemothorax ongoing > 200 mL/h for 2–4 h; 3-sided dressing); FPHC consensus (frequencies: tension 0.4%, flail 2.2%, tamponade 0.08%); BJA Education 2022 PMC9596286 (C-ABCDE, bedside imaging); WSES-AAST 2025 guideline (exists — not read). Bhutan STG 2024 §1.5.2 chest injury read from stg-full.txt (three-sided occlusive dressing; immediate needle decompression; transfer all chest injuries to a centre with advanced airway and ventilation). Marked: drain sizes, analgesia choices (expert). */
registerPage({
id: "thoracic-trauma",
title: "Chest Trauma — Life-Threatening Injuries",
subtitle: "Chest injuries cause a quarter of trauma deaths, yet most patients need only oxygen, pain relief and a chest drain. The skill is finding and treating the six killers in the primary survey: airway injury, tension and open pneumothorax, massive haemothorax, flail chest and cardiac tamponade.",
age: "Adults and children", specs: ["surg","emerg","resp"],
keywords: ["chest trauma","thoracic trauma","chest injury","tension pneumothorax","open pneumothorax","sucking chest wound","massive haemothorax","flail chest","cardiac tamponade","chest drain","thoracostomy","pulmonary contusion"],
related: ["trauma-adult","rib-fractures","pneumothorax-adult","abdominal-trauma","oesophageal-perforation","shock-adult","oxygen-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Look for <b>ATOM-FC</b> in the primary survey: Airway injury, Tension pneumothorax, Open pneumothorax, Massive haemothorax, Flail chest, Cardiac tamponade.${r(1)} Tension pneumothorax is a clinical diagnosis — decompress without waiting for an X-ray; in a peri-arrest patient a finger thoracostomy beats a needle.${r(2)}</p>
<div class="glance">
<div><h4>Tension</h4><p>Decompress now.</p></div>
<div><h4>Open</h4><p>3-sided dressing, drain.</p></div>
<div><h4>Haemothorax</h4><p>> 1500 mL → theatre.</p></div>
<div><h4>Flail</h4><p>Analgesia, O₂, ventilate if failing.</p></div>
<div><h4>Tamponade</h4><p>Shock + big neck veins.</p></div>
<div><h4>Transfer</h4><p>All significant chest injuries (STG).</p></div>
</div>
${box("bt", "Bhutan note", `<p>STG §1.5.2: ABCDE, pain relief, oxygen, a three-sided occlusive dressing for sucking chest wounds, immediate needle decompression of a tension pneumothorax, and transfer of all patients with chest injuries to a centre with advanced airway and ventilation.${r(3)} Chest drains, CT and thoracic surgery are at JDWNRH and regional referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The six killers", html: `
${tbl(["Injury", "Signs", "Immediate action"], [["Tension pneumothorax", "Distress, low SpO₂, absent sounds one side, (late) hypotension, tracheal shift", "Needle (2nd ICS MCL or 4–5th ICS AAL) or finger thoracostomy, then drain"],["Open pneumothorax", "Sucking wound", "3-sided dressing; drain away from wound"],["Massive haemothorax", "Shock, dull side, > 1500 mL on drain", "Blood, drain, thoracotomy"],["Flail chest", "Paradoxical segment, ≥ 2 fractures in ≥ 3 ribs", "Analgesia, O₂, ventilation if failing"],["Cardiac tamponade", "Shock, raised JVP, muffled sounds; eFAST", "Pericardiocentesis/thoracotomy"],["Airway injury", "Stridor, subcutaneous air, large air leak", "Secure airway, expert help"]])}
` },

{ id: "patho", title: "Mechanisms", html: `
<p>Blunt injury causes 25% of trauma deaths; rib fractures bleed from intercostal vessels and bruise the lung (contusion worsens over 24–48 h).${r(1)} A one-way valve air leak turns a simple pneumothorax into tension.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Decompression", "STG: needle; RCEM: finger thoracostomy preferred in peri-arrest", "Needle if no skills/equipment; thoracostomy when trained"],["Thoracotomy threshold", "> 1500 mL initial (ATLS); > 1 L (Tintinalli); > 200 mL/h for 2–4 h", "> 1500 mL or ongoing > 200 mL/h → surgeon"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Chest pain, breathlessness, unequal chest movement and breath sounds, surgical emphysema, distended neck veins, hypotension (STG).${r(3)}</li><li>Low SpO₂ is an early sign of tension; hypotension is late.${r(2)}</li></ul>
` },

{ id: "ddx", title: "Distinguish", html: `
${tbl(["Shock + raised JVP", "Tension", "Tamponade"], [["Breath sounds", "Absent one side", "Equal"],["Trachea", "Shifted (late)", "Central"],["eFAST", "No lung sliding", "Pericardial fluid"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [["eFAST", "Pneumothorax, haemothorax, tamponade at the bedside"],["Chest X-ray", "After life-saving steps"],["CBC, cross-match", "All (STG)"],["ABG", "Ventilation in flail/contusion"],["CT chest", "Stable patients when needed (STG)"],["ECG, troponin", "Sternal fracture, blunt cardiac injury"]])}
` },

{ id: "staging", title: "Chest trauma tool", html: `
<p>Tick the findings and enter drain output: the tool names the likely life-threat and the action.</p>
<div class="calc" data-calc="chesttrauma"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>High-flow oxygen; xABCDE; two cannulas, blood.</li><li>Tension: decompress immediately, then chest drain.${r(2,3)}</li><li>Open: three-sided dressing, drain through a separate incision.${r(3)}</li><li>Haemothorax: large chest drain in the 4th–5th intercostal space, mid-axillary line; > 1500 mL at once or > 200 mL/h for 2–4 h → thoracotomy/transfer.${r(1,2)}</li><li>Flail/rib fractures: strong analgesia (paracetamol, morphine, nerve block), physiotherapy; ventilate if failing (see rib-fractures).</li><li>Tamponade: pericardiocentesis as a bridge; thoracotomy by a surgeon.</li><li>Transfer every significant chest injury with airway skills on board (STG).${r(3)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("morphine"), "Titrated analgesia"],[dr("paracetamol"), "Regular"],[dr("bupivacaine"), "Intercostal/serratus block"],[dr("tranexamic_acid"), "Bleeding within 3 h"],[dr("cefazolin"), "Single dose with drain insertion in penetrating injury " + LB.exp()]])}
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: flexible ribs — serious lung injury without fractures; fractures mean high energy.</li><li>Elderly: each extra rib fracture raises mortality (see rib-fractures).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Bus crash, SpO₂ 82%, absent sounds left, BP 70", "Decompress left now, then drain"],["Drain gives 1800 mL blood", "Clamp-off is wrong — call surgeon, blood, thoracotomy/transfer"],["Stab wound left chest, shock, raised JVP, equal air entry", "Tamponade — eFAST, surgeon, pericardiocentesis if arresting"],["Remote BHU, tension, no needle", "Use the largest cannula at 2nd ICS; transfer"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Retained haemothorax and empyema, pneumonia, ARDS after contusion, persistent air leak, chronic chest wall pain ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Chest X-ray after drain removal; physiotherapy; review for empyema signs ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest trauma", [F.s("O₂, xABCDE, eFAST"), F.a, F.b([["Tension", F.e("Decompress")], ["Open", F.e("3-sided dressing")], ["Blood > 1500 mL", F.e("Thoracotomy")], ["Tamponade", F.e("Pericardiocentesis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for X-ray in tension", "Arrest", "Clinical diagnosis"],["Fully sealing a sucking wound without drain", "Converts to tension", "3-sided dressing"],["Under-treating rib fracture pain", "Pneumonia, respiratory failure", "Multimodal analgesia"],["Transferring without airway skills", "Death en route", "Escort and drain first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the six chest killers.", "Airway, tension, open pneumothorax, massive haemothorax, flail chest, tamponade.")}
${qa("Intern/MO", "Massive haemothorax volume?", "> 1500 mL initially (or one-third blood volume).")}
${qa("Specialist", "Needle or finger thoracostomy in peri-arrest?", "Finger thoracostomy is more reliable.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Tintinalli summary (SESLHD); LITFL Chest injuries; FPHC consensus — via search summaries.</li>
<li id="ref-2">RCEM Learning, Thoracic trauma — via search summary.</li>
<li id="ref-3">Royal Government of Bhutan, Standard Treatment Guidelines 2024, §1.5.2 Chest injury.</li>
<li id="ref-4">Mistry RN, Moore JE. Management of blunt thoracic trauma. BJA Educ 2022 (PMC9596286) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["International sources", "<span class='warn'>Search summaries</span>", "RCEM, LITFL, BJA"],["Bhutan STG", "<span class='pass'>Read</span>", "§1.5.2"],["Antibiotic with drain", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "chesttrauma"]], "qc")}
` }
]
});
