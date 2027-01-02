/* Pleural procedures: pleural aspiration and chest drain insertion — NEW (batch N-219, 22 Dec 2026). Related: pleural-effusion-adult, pneumothorax-adult, thoracic-trauma, rib-fractures, mesothelioma, lung-cancer-adult, tb-adult, local-anaesthetic-toxicity, procedural-sedation, informed-consent. Sources (search summaries): British Thoracic Society Clinical Statement on pleural procedures (Asciak et al., Thorax 2023;78 Suppl 3; PubMed 37433579; thorax.bmj.com 78/11/1143; BTS website and appendices for pleural aspiration (App 3) and intercostal drain insertion (App 4); CHEST education listing); BTS guideline for pleural disease 2023: image-guided thoracentesis should always be used (strong, consensus); perform above a rib to minimise neurovascular damage; clamp drain promptly in repetitive coughing or chest pain to avoid potentially fatal RPO; chest radiograph within a few hours to check drain position; volume drained over time specified (exact 1.5 L figure not confirmed in snippet). Safe triangle, fluid tests, drain sizes, anticoagulation, removal criteria recalled, marked. Calculator: pleuralcalc. */
registerPage({
id: "pleural-procedures",
title: "Pleural procedures: pleural aspiration and chest drain insertion",
subtitle: "Pleural procedures include diagnostic or therapeutic pleural aspiration (thoracentesis) and intercostal chest drain insertion (small-bore Seldinger 10–14 Fr for most effusions and pneumothoraces; large-bore for haemothorax and some trauma). They are guided by the BTS Clinical Statement on pleural procedures and the BTS pleural disease guideline (Thorax 2023). Key safety points: Use image (ultrasound) guidance for all pleural fluid procedures, immediately before or during the procedure; Insert in the \"safe triangle\" (anterior border of latissimus dorsi, lateral border of pectoralis major, line at the level of the nipple / 5th intercostal space, apex below the axilla), or at an ultrasound-marked site; Insert just above the upper border of a rib to avoid the neurovascular bundle; Get written consent, use aseptic technique, and give local anaesthetic (plain lidocaine, max 3 mg/kg and never above 200 mg); Check clotting where relevant. Hold anticoagulants for elective procedures when safe; warfarin to INR < 1.5. Note that urgent procedures (tension pneumothorax, haemothorax with instability) override this; Pleural aspiration: send fluid for protein, LDH, pH (on a blood gas analyser, in heparinised syringe), glucose, cytology, microscopy and culture (blood-culture bottles), and AFB/ADA where TB is possible. Limit therapeutic aspiration to about 1–1.5 L per session; stop if cough, chest tightness or vasovagal symptoms occur. Complications: pneumothorax, bleeding (intercostal artery), infection, organ puncture (liver or spleen when too low), vasovagal reaction, and re-expansion pulmonary oedema (RPO). For drains, clamp promptly if repetitive coughing or chest pain occurs (RPO risk) and drain large effusions in stages. Get a CXR within a few hours of insertion to confirm position. Never clamp a bubbling drain in pneumothorax. Secure the drain well. Daily review: swinging, bubbling, output and site. Remove when the lung is re-expanded, bubbling has stopped and output is low.",
age: "Adults (paediatric principles similar)", specs: ["resp","medicine","emerg"],
keywords: ["pleural aspiration","thoracentesis","chest drain","intercostal drain","Seldinger chest drain","safe triangle","ultrasound-guided pleural procedure","re-expansion pulmonary oedema","pleural fluid analysis","BTS pleural procedures 2023","chest tube complications","underwater seal drain"],
related: ["pleural-effusion-adult","pneumothorax-adult","rib-fractures","mesothelioma","lung-cancer-adult","tb-adult","local-anaesthetic-toxicity","procedural-sedation","informed-consent"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BTS 2023: always use ultrasound guidance for pleural fluid procedures; go above the rib; clamp the drain if cough or chest pain (re-expansion oedema); CXR within hours of drain insertion.${r(1,2)}</p>
<div class="glance">
<div><h4>Image</h4><p>Ultrasound always.</p></div>
<div><h4>Site</h4><p>Safe triangle.</p></div>
<div><h4>Rib</h4><p>Go above it.</p></div>
<div><h4>Volume</h4><p>≤ 1–1.5 L.</p></div>
<div><h4>RPO</h4><p>Clamp if cough/pain.</p></div>
<div><h4>CXR</h4><p>After drain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Point-of-care ultrasound is increasingly available in district hospitals — mark the site with ultrasound; TB pleural effusion is common, so send ADA and AFB culture ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most pleural procedure complications are preventable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Negative pleural pressure; rapid re-expansion of chronically collapsed lung can cause oedema.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exact volume limits; drain size for empyema.${r(1)}</p>
<p><b>Plain lidocaine limit.</b> The British pleural guidance allows 3 mg/kg, up to 250 mg.${r(4)} The Bhutan formulary stops at 200 mg.${r(3)} This app uses the lower limit: 3 mg/kg, never above 200 mg.</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications: symptomatic effusion, undiagnosed effusion, pneumothorax, empyema, haemothorax.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Loculated effusion, consolidation, raised hemidiaphragm, bulla (not pneumothorax).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Thoracic ultrasound; CXR/CT.</li><li>Fluid: protein, LDH, pH, glucose, cytology, MC&S, AFB/ADA.</li></ul>
` },

{ id: "staging", title: "Pleural tool", html: `
<p>Enter fluid results: the tool applies Light's criteria and pH guidance.</p>
<div class="calc" data-calc="pleuralcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Ultrasound-guided aspiration or drain.${r(1)}</li><li>Staged drainage, clamp for symptoms.</li><li>CXR, daily drain review.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Plain lidocaine into skin, rib edge and pleura: 3 mg/kg, never above 200 mg in total.${r(3)} 50 kg: 150 mg = 15 mL of 1% or 7.5 mL of 2%. 80 kg: 3 × 80 = 240 mg, so stop at 200 mg = 20 mL of 1% or 10 mL of 2%. See <a href="#/d/local-anaesthetic-toxicity">Local anaesthetic toxicity</a>.</p>
<p>${dr("morphine")}; ${dr("paracetamol")}; ${dr("atropine")} (vasovagal).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Anticoagulated: balance urgency vs bleeding.</li><li>Ventilated: positive pressure risk of tension.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cough after 1.2 L drained", "Stop/clamp — RPO risk"],["Pleural pH 7.1, parapneumonic", "Drain (complicated/empyema)"],["Haemothorax after drain, falling Hb", "Thoracic surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pneumothorax, haemorrhage, infection, organ injury, RPO, drain malposition.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review results; remove drain when criteria met.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pleural procedure planned", [F.s("Consent, ultrasound, check clotting"), F.a, F.d("Fluid or air?"), F.b([["Fluid", F.e("US-guided aspiration/drain, fluid tests")], ["Air", F.e("Aspiration or Seldinger drain per BTS")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Blind aspiration", "Organ puncture", "Ultrasound"],["Below the rib", "Intercostal artery bleed", "Above rib"],["Clamping bubbling drain", "Tension pneumothorax", "Never clamp"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Where do you insert relative to rib?", "Upper border of the lower rib.")}
${qa("Intern/MO", "Pleural pH measured how?", "Blood gas analyser, heparinised syringe.")}
${qa("Specialist", "When clamp a drain?", "Coughing/chest pain during drainage (RPO risk).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Asciak R, et al. BTS Clinical Statement on pleural procedures (Thorax 2023) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37433579/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">BTS. Guideline for pleural disease 2023 (via search summary). <a href="https://brit-thoracic.org.uk/document-library/guidelines/pleural-disease/bts-guideline-for-pleural-disease" target="_blank" rel="noopener">BTS</a></li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines Formulary 2022 (lignocaine: at most 200 mg plain, 500 mg with adrenaline) and 2016 edition (3 mg/kg plain).</li>
<li id="ref-4">Mounsey CA, et al. Local anesthetic use in pleural procedures: time to reconsider the guidelines? Chest 2025;168:839–842 (quotes the British limits). <a href="https://doi.org/10.1016/j.chest.2025.04.010" target="_blank" rel="noopener">doi</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Image guidance, above rib, RPO clamping, CXR", "<span class='warn'>Search summary</span>", "BTS 2023"],["Safe triangle, volume limit, fluid tests", "<span class='warn'>Recalled</span>", "Marked"],["Lidocaine limit", "<span class='pass'>Checked</span>", "Bhutan formulary; the British figure was read in a 2025 review, not in the statement itself"],["Calculator", "<span class='pass'>Tested</span>", "pleuralcalc"]], "qc")}
` }
]
});
